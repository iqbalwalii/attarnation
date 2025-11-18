"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Fog background */}
      <video
        src="/images/fog.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black" />

      {/* Floating bottle (subtle parallax) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-64 h-64 mx-auto"
        >
          <Image
            src="/images/attar.png"
            alt="Attar Bottle"
            fill
            className="object-contain drop-shadow-[0_0_60px_rgba(255,255,255,0.15)]"
          />
        </motion.div>

        <h1 className="mt-10 text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-amber-300 to-rose-200 bg-clip-text text-transparent">
          Attarnation
        </h1>
        <p className="mt-4 text-gray-300 text-lg md:text-xl font-light">
          Essence of Elegance. Soul of the East.
        </p>
      </motion.div>
    </section>
  );
}
