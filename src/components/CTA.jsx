import { motion } from "framer-motion";

function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#141312]">

      {/* Top Divider */}
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="h-px w-full bg-white/10" />
      </div>

      {/* CTA Content */}
      <div className="relative flex min-h-[75vh] items-center justify-center px-6 py-32 md:px-10 md:py-44">

        {/* Background Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <p className="select-none whitespace-nowrap font-serif text-[22vw] tracking-[-0.08em] text-white/[0.025]">
            AUREON
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="relative z-10 text-center">

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.8em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="text-xs uppercase text-[#C9A86A]"
          >
            The Future Is Electric
          </motion.p>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="mt-8 font-serif text-5xl leading-[0.95] tracking-[-0.04em] text-[#F5F2ED] md:text-7xl lg:text-8xl"
          >
            Ready to move
            <br />
            beyond?
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.35,
            }}
            viewport={{ once: true }}
            className="mx-auto mt-8 max-w-md text-sm leading-7 text-white/50 md:text-base"
          >
            Discover a new expression of electric performance,
            sculpted with purpose and engineered without compromise.
          </motion.p>

          {/* CTA Button */}
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
            }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="group mx-auto mt-10 flex w-fit items-center gap-5 border border-[#C9A86A]/60 px-8 py-4 text-xs uppercase tracking-[0.3em] text-[#F5F2ED] transition-all duration-500 hover:border-[#C9A86A] hover:bg-[#C9A86A] hover:text-[#141312]"
          >
            Discover AUREON

            <span className="transition-transform duration-500 group-hover:translate-x-2">
              →
            </span>
          </motion.a>

        </div>

      </div>

    </section>
  );
}

export default CTA;