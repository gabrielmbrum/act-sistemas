"use client";

import { useEffect, useId, useState, type RefObject } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type BeamAnchor = "center" | "top" | "bottom" | "left" | "right";
export type BeamPathType = "quadratic" | "cubic" | "left-loop";

export interface AnimatedBeamProps {
  className?: string;
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
  delay?: number;
  duration?: number;
  startXOffset?: number;
  startYOffset?: number;
  endXOffset?: number;
  endYOffset?: number;
  fromAnchor?: BeamAnchor;
  toAnchor?: BeamAnchor;
  pathType?: BeamPathType;
  loopGutterX?: number;
  strokeDasharray?: string;
}

interface SvgDimensions {
  width: number;
  height: number;
}

interface BeamCoords {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

function getAnchorPoint(
  rect: DOMRect,
  containerRect: DOMRect,
  anchor: BeamAnchor,
  xOffset: number,
  yOffset: number
): { x: number; y: number } {
  const left = rect.left - containerRect.left;
  const top = rect.top - containerRect.top;

  switch (anchor) {
    case "top":
      return { x: left + rect.width / 2 + xOffset, y: top + yOffset };
    case "bottom":
      return {
        x: left + rect.width / 2 + xOffset,
        y: top + rect.height + yOffset,
      };
    case "left":
      return { x: left + xOffset, y: top + rect.height / 2 + yOffset };
    case "right":
      return {
        x: left + rect.width + xOffset,
        y: top + rect.height / 2 + yOffset,
      };
    case "center":
    default:
      return {
        x: left + rect.width / 2 + xOffset,
        y: top + rect.height / 2 + yOffset,
      };
  }
}

export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 4,
  delay = 0,
  pathColor = "#38244f",
  pathWidth = 2,
  pathOpacity = 0.45,
  gradientStartColor = "#f5a000",
  gradientStopColor = "#ffb92e",
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
  fromAnchor = "center",
  toAnchor = "center",
  pathType = "quadratic",
  loopGutterX = 14,
  strokeDasharray,
}: AnimatedBeamProps) {
  const id = useId();
  const [pathD, setPathD] = useState<string>("");
  const [svgDimensions, setSvgDimensions] = useState<SvgDimensions>({
    width: 0,
    height: 0,
  });
  const [coords, setCoords] = useState<BeamCoords>({
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
  });

  useEffect(() => {
    const updatePath = () => {
      const containerEl = containerRef.current;
      const fromEl = fromRef.current;
      const toEl = toRef.current;

      if (!containerEl || !fromEl || !toEl) return;

      const containerRect = containerEl.getBoundingClientRect();
      const rectA = fromEl.getBoundingClientRect();
      const rectB = toEl.getBoundingClientRect();

      const svgWidth = containerRect.width;
      const svgHeight = containerRect.height;
      setSvgDimensions({ width: svgWidth, height: svgHeight });

      const start = getAnchorPoint(
        rectA,
        containerRect,
        fromAnchor,
        startXOffset,
        startYOffset
      );
      const end = getAnchorPoint(
        rectB,
        containerRect,
        toAnchor,
        endXOffset,
        endYOffset
      );

      setCoords({
        startX: start.x,
        startY: start.y,
        endX: end.x,
        endY: end.y,
      });

      let d: string;

      if (pathType === "left-loop") {
        const gutterX = Math.max(8, loopGutterX);
        const radius = 16;
        const goingUp = end.y < start.y;
        const rY = goingUp ? -radius : radius;

        d = [
          `M ${start.x},${start.y}`,
          `L ${gutterX + radius},${start.y}`,
          `Q ${gutterX},${start.y} ${gutterX},${start.y + rY}`,
          `L ${gutterX},${end.y - rY}`,
          `Q ${gutterX},${end.y} ${gutterX + radius},${end.y}`,
          `L ${end.x},${end.y}`,
        ].join(" ");
      } else if (pathType === "cubic") {
        const midY = (start.y + end.y) / 2;
        d = `M ${start.x},${start.y} C ${start.x},${midY + curvature} ${end.x},${midY - curvature} ${end.x},${end.y}`;
      } else {
        const controlY = start.y - curvature;
        d = `M ${start.x},${start.y} Q ${(start.x + end.x) / 2},${controlY} ${end.x},${end.y}`;
      }

      setPathD(d);
    };

    const resizeObserver = new ResizeObserver(() => {
      updatePath();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    if (fromRef.current) {
      resizeObserver.observe(fromRef.current);
    }
    if (toRef.current) {
      resizeObserver.observe(toRef.current);
    }

    updatePath();
    window.addEventListener("resize", updatePath);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, [
    containerRef,
    fromRef,
    toRef,
    curvature,
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
    fromAnchor,
    toAnchor,
    pathType,
    loopGutterX,
  ]);

  const isVerticalDominant =
    pathType === "left-loop" ||
    Math.abs(coords.endY - coords.startY) >=
      Math.abs(coords.endX - coords.startX);

  const goingUp = coords.endY < coords.startY;
  const goingLeft = coords.endX < coords.startX;

  const gradientCoordinates = isVerticalDominant
    ? reverse || goingUp
      ? {
          x1: ["0%", "0%"],
          x2: ["0%", "0%"],
          y1: ["110%", "-10%"],
          y2: ["100%", "-20%"],
        }
      : {
          x1: ["0%", "0%"],
          x2: ["0%", "0%"],
          y1: ["-10%", "110%"],
          y2: ["-20%", "100%"],
        }
    : reverse || goingLeft
      ? {
          x1: ["110%", "-10%"],
          x2: ["100%", "-20%"],
          y1: ["0%", "0%"],
          y2: ["0%", "0%"],
        }
      : {
          x1: ["-10%", "110%"],
          x2: ["-20%", "100%"],
          y1: ["0%", "0%"],
          y2: ["0%", "0%"],
        };

  return (
    <svg
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none absolute top-0 left-0 transform-gpu stroke-2",
        className
      )}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
      aria-hidden="true"
    >
      <path
        d={pathD}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
        strokeDasharray={strokeDasharray}
      />
      <path
        d={pathD}
        strokeWidth={pathWidth}
        stroke={`url(#${id})`}
        strokeOpacity="1"
        strokeLinecap="round"
      />
      <defs>
        <motion.linearGradient
          className="transform-gpu"
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{
            x1: "0%",
            x2: "0%",
            y1: "0%",
            y2: "0%",
          }}
          animate={{
            x1: gradientCoordinates.x1,
            x2: gradientCoordinates.x2,
            y1: gradientCoordinates.y1,
            y2: gradientCoordinates.y2,
          }}
          transition={{
            delay,
            duration,
            ease: [0.16, 1, 0.3, 1],
            repeat: Infinity,
            repeatDelay: 0.4,
          }}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" />
          <stop stopColor={gradientStartColor} />
          <stop offset="32.5%" stopColor={gradientStopColor} />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
