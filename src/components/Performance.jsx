import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import driving from "../assets/driving.webp";

function Performance() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Cinematic image movement
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1.08, 1, 1.05]
  );

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-4%", "4%"]
  );

  // Section title animation
  const titleY = useTransform(
    scrollYProgress,
    [0.05, 0.3],
    [50, 0]
  );

  const titleOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.3],
    [0, 1]
  );

  return (
    <section
      ref={sectionRef}
      id="performance"
      className="relative bg-[#141312]"
    >

      {/* Cinematic Driving Image */}
      <div className="relative h-screen min-h-[700px] w-full overflow-hidden">

        <motion.img
          src={driving}
          alt="AUREON X1 in motion"
          style={{
            scale: imageScale,
            y: imageY,
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/25" />

        {/* Cinematic Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#141312]" />

        {/* Performance Heading */}
        <motion.div
          style={{
            opacity: titleOpacity,
            y: titleY,
          }}
          className="absolute left-1/2 top-[15%] z-10 w-full -translate-x-1/2 px-6 text-center"
        >
          <p className="mb-5 text-xs uppercase tracking-[0.55em] text-[#C9A86A] md:text-sm">
            Performance
          </p>

          <h2 className="font-serif text-5xl leading-[0.95] tracking-[-0.035em] text-[#F5F2ED] md:text-7xl lg:text-8xl">
            Precision
            <br />
            In Motion.
          </h2>
        </motion.div>

        {/* Bottom Performance Stats */}
        <div className="absolute bottom-10 left-1/2 z-10 w-full max-w-6xl -translate-x-1/2 px-6 md:bottom-14">

          <div className="grid grid-cols-2 gap-y-8 border-t border-white/20 pt-8 md:grid-cols-4 md:gap-0">

            {/* 0–100 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="md:border-r md:border-white/20 md:px-8"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/50">
                0–100 km/h
              </p>

              <p className="mt-2 font-serif text-3xl text-[#F5F2ED] md:text-4xl">
                3.2s
              </p>
            </motion.div>

            {/* Top Speed */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="md:border-r md:border-white/20 md:px-8"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/50">
                Top Speed
              </p>

              <p className="mt-2 font-serif text-3xl text-[#F5F2ED] md:text-4xl">
                250 km/h
              </p>
            </motion.div>

            {/* Range */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="md:border-r md:border-white/20 md:px-8"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/50">
                Electric Range
              </p>

              <p className="mt-2 font-serif text-3xl text-[#F5F2ED] md:text-4xl">
                620 km
              </p>
            </motion.div>

            {/* Power */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="md:px-8"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/50">
                Peak Power
              </p>

              <p className="mt-2 font-serif text-3xl text-[#F5F2ED] md:text-4xl">
                480 HP
              </p>
            </motion.div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Performance;