"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export function ContinuousBackground() {
  const { scrollYProgress } = useScroll();

  // Efeito contínuo e suave de parallax ao longo de todo o site
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <div
      className="fixed inset-0 -z-50 overflow-hidden pointer-events-none select-none bg-theme-bg"
      aria-hidden="true"
    >
      {/* Imagem do Triângulo Roxo Contínua com 10% de opacidade */}
      <motion.div
        style={{ y }}
        className="relative h-[115%] w-full will-change-transform opacity-10"
      >
        <Image
          src="/images/triangle.webp"
          alt="Fundo Act Sistemas"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
    </div>
  );
}

export default ContinuousBackground;
