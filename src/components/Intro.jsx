import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import front from "../assets/front.webp";

function Intro() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Image subtle parallax
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1.08, 1, 1.05]
  );

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-3%", "3%"]
  );

  // Vision label
  const visionOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.2, 0.45],
    [0.2, 1, 1]
  );

  const visionY = useTransform(
    scrollYProgress,
    [0.05, 0.25],
    [30, 0]
  );

  // Main heading
  const headingOpacity = useTransform(
    scrollYProgress,
    [0.15, 0.35, 0.65],
    [0.25, 1, 1]
  );

  const headingY = useTransform(
    scrollYProgress,
    [0.15, 0.4],
    [50, 0]
  );

  // Description
  const descriptionOpacity = useTransform(
    scrollYProgress,
    [0.3, 0.55, 0.8],
    [0, 1, 1]
  );

  const descriptionY = useTransform(
    scrollYProgress,
    [0.3, 0.6],
    [40, 0]
  );

  return (
    <section
      ref={sectionRef}
      id="vision"
      className="relative bg-[#141312]"
    >

      {/* Full Screen Vision */}
      <div className="relative h-screen min-h-[700px] w-full overflow-hidden">

        {/* Image */}
        <motion.img
          src={front}
          alt="AUREON X1 Front View"
          style={{
            scale: imageScale,
            y: imageY,
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/15" />

        {/* Cinematic Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/60" />

        {/* OUR VISION */}
        <motion.p
          style={{
            opacity: visionOpacity,
            y: visionY,
          }}
          className="absolute left-1/2 top-[20%] z-10 -translate-x-1/2 text-center text-xs uppercase tracking-[0.55em] text-[#C9A86A] md:text-sm"
        >
          Our Vision
        </motion.p>

        {/* Main Heading */}
        <motion.h2
          style={{
            opacity: headingOpacity,
            y: headingY,
          }}
          className="absolute left-1/2 top-[29%] z-10 w-full -translate-x-1/2 px-6 text-center font-serif text-5xl leading-[0.95] tracking-[-0.035em] text-[#F5F2ED] md:text-7xl lg:text-8xl"
        >
          Designed
          <br />
          Without Compromise.
        </motion.h2>

        {/* Description */}
        <motion.p
          style={{
            opacity: descriptionOpacity,
            y: descriptionY,
          }}
          className="absolute bottom-[16%] left-1/2 z-10 w-full max-w-2xl -translate-x-1/2 px-6 text-center text-sm leading-7 text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] md:text-base md:leading-8"
        >
          AUREON is born from a pursuit of something beyond the ordinary —
          where timeless design meets intelligent engineering and pure
          electric performance.
        </motion.p>

        {/* Bottom Label */}
        <p className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.5em] text-white/60">
          AUREON X1
        </p>

      </div>

    </section>
  );
}

export default Intro;