import { motion } from "framer-motion";
import hero from "../assets/hero.webp";

function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-[#141312]">

      {/* Background */}
      <motion.img
        src={hero}
        alt="AUREON"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/10" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 md:px-10 lg:px-16">

        <div className="max-w-3xl">

          {/* ENGINEERED */}
          <motion.h1
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.1,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif text-5xl leading-[0.9] tracking-[-0.03em] text-[#F5F2ED] md:text-7xl lg:text-[6.2rem]"
          >
            Engineered
          </motion.h1>

          {/* BEYOND TOMORROW */}
          <motion.h1
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.1,
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif text-5xl leading-[0.9] tracking-[-0.03em] text-[#F5F2ED] md:text-7xl lg:text-[6.2rem]"
          >
            Beyond Tomorrow.
          </motion.h1>

        </div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1.5,
        }}
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 text-center"
      >
        <p className="text-[10px] uppercase tracking-[0.5em] text-[#C9A86A]">
          Scroll
        </p>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mt-2 text-lg text-[#C9A86A]"
        >
          ↓
        </motion.div>
      </motion.div>

    </section>
  );
}

export default Hero;