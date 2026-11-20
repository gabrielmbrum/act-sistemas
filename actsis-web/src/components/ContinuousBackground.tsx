"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export function ContinuousBackground() {
  const { scrollYProgress } = useScroll();

  // Efeito contínuo e suave de parallax ao longo de todo o site
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <div
      className="fixed inset-0 -z-50 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Imagem do Triângulo Roxo Contínua */}
      <motion.div
        style={{ y }}
        className="relative h-[115%] w-full will-change-transform"
      >
        <Image
          src="/images/triangle.jpg"
          alt="Fundo Act Sistemas"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Camadas de contraste translúcido para leitura perfeita dos textos em todas as seções */}
      <div className="absolute inset-0 bg-theme-bg/65 backdrop-blur-[0.5px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-theme-bg/75 via-transparent to-theme-bg/85" />
    </div>
  );
}

export default ContinuousBackground;
