import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="bg-[#0D0C0B] text-[#F5F2ED]">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24 lg:px-16">

        <div className="grid gap-16 md:grid-cols-2">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl tracking-[0.2em] md:text-5xl">
              AUREON
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/40">
              Engineered beyond tomorrow.
              <br />
              Designed without compromise.
            </p>
          </motion.div>

          
          
        </div>

        {/* Divider */}
        <div className="my-16 h-px w-full bg-white/10" />

        {/* Bottom */}
        <div className="flex flex-col gap-5 text-[10px] uppercase tracking-[0.25em] text-white/30 md:flex-row md:items-center md:justify-between">

          <p>
            © 2026 AUREON. All rights reserved.
          </p>

          <p>
            Electric. Intelligent. AUREON.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;