import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#141312]/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8 md:px-10 lg:px-16">

        {/* AUREON Brand */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group relative"
        >
          <h1 className="font-serif text-4xl font-medium tracking-[0.25em] text-[#F5F2ED] transition-all duration-500 group-hover:text-[#C9A86A]">
            AUREON
          </h1>

          {/* Subtle Gold Accent */}
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#C9A86A] transition-all duration-500 group-hover:w-full" />
        </motion.a>

        {/* Navigation */}
        <nav className="hidden items-center gap-10 md:flex lg:gap-12">

          <a
            href="#vision"
            className="text-xs uppercase tracking-[0.25em] text-white/65 transition-all duration-300 hover:text-[#C9A86A]"
          >
            Vision
          </a>

          <a
            href="#performance"
            className="text-xs uppercase tracking-[0.25em] text-white/65 transition-all duration-300 hover:text-[#C9A86A]"
          >
            Performance
          </a>

          <a
            href="#craftsmanship"
            className="text-xs uppercase tracking-[0.25em] text-white/65 transition-all duration-300 hover:text-[#C9A86A]"
          >
            Craftsmanship
          </a>

        </nav>

      </div>
    </header>
  );
}

export default Navbar;