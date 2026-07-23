


import { motion } from "framer-motion";
import side from "../assets/side.webp";
import headlight from "../assets/headlight.webp";
import wheel from "../assets/wheel.webp";
import cockpit from "../assets/cockpit.webp";

function Craftsmanship() {
  return (
    <section
      id="craftsmanship"
      className="overflow-hidden bg-[#141312] text-[#F5F2ED]"
    >

      {/* =========================================
          INTRO
      ========================================= */}

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44 lg:px-16">

        <div className="grid items-end gap-12 md:grid-cols-2">

          {/* Heading */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
          >
            <p className="mb-6 text-xs uppercase tracking-[0.5em] text-[#C9A86A]">
              Craftsmanship
            </p>

            <h2 className="font-serif text-5xl leading-[0.95] tracking-[-0.035em] md:text-7xl lg:text-8xl">
              Every Line
              <br />
              Has Purpose.
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="max-w-md text-sm leading-8 text-white/55 md:ml-auto md:text-base"
          >
            Every surface of the AUREON X1 is shaped with intention.
            From its sculpted silhouette to the smallest mechanical detail,
            form and function exist as one.
          </motion.p>

        </div>

      </div>


      
    {/* =========================================
    SIDE PROFILE — HORIZONTAL REVEAL
========================================= */}

<div className="px-6 md:px-10 lg:px-16">

  <div className="relative mx-auto max-w-[1400px] overflow-hidden">

    <motion.div
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      transition={{
        duration: 1.5,
        ease: [0.77, 0, 0.175, 1],
      }}
      viewport={{ once: true }}
      className="relative"
    >

      {/* Car Image */}
      <img
        src={side}
        alt="AUREON X1 Side Profile"
        className="h-[55vh] w-full object-cover md:h-[70vh]"
      />

      {/* Huge Editorial Text Behind the Car */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <h3 className="select-none whitespace-nowrap font-serif text-[18vw] leading-none tracking-[-0.06em] text-white/10 md:text-[14vw]">
          SCULPTED
        </h3>
      </div>

      {/* Visible Label */}
      <div className="absolute bottom-8 left-8 z-10 md:bottom-12 md:left-12">
        <p className="text-xs font-medium uppercase tracking-[0.45em] text-[#F5F2ED] drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] md:text-sm">
          Sculpted Form
        </p>
      </div>

    </motion.div>

  </div>

</div>
      {/* =========================================
          DETAIL SECTION
      ========================================= */}

      <div className="mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-44 lg:px-16">

        <div className="grid gap-20 md:grid-cols-2 md:gap-16">

          {/* HEADLIGHT */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="md:mt-20"
          >

            <div className="overflow-hidden">

              <motion.img
                src={headlight}
                alt="AUREON X1 Headlight"
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                transition={{
                  duration: 1.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true }}
                className="h-[55vh] w-full object-cover"
              />

            </div>

            <div className="mt-6 flex items-start justify-between">

              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[#C9A86A]">
                  01
                </p>

                <h3 className="mt-3 font-serif text-3xl md:text-4xl">
                  Sculpted by Light.
                </h3>
              </div>

              <p className="max-w-[180px] text-right text-xs leading-6 text-white/40">
                Precision illumination designed to define the AUREON identity.
              </p>

            </div>

          </motion.div>


          {/* WHEEL */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
          >

            <div className="overflow-hidden">

              <motion.img
                src={wheel}
                alt="AUREON X1 Wheel"
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                transition={{
                  duration: 1.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true }}
                className="h-[55vh] w-full object-cover"
              />

            </div>

            <div className="mt-6 flex items-start justify-between">

              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[#C9A86A]">
                  02
                </p>

                <h3 className="mt-3 font-serif text-3xl md:text-4xl">
                  Precision at Every Contact.
                </h3>
              </div>

              <p className="max-w-[180px] text-right text-xs leading-6 text-white/40">
                Engineered for control, balance, and effortless movement.
              </p>

            </div>

          </motion.div>

        </div>

      </div>


      {/* =========================================
          COCKPIT — FINAL REVEAL
      ========================================= */}

      <div className="relative px-6 pb-32 md:px-10 md:pb-44 lg:px-16">

        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            transition={{
              duration: 1.5,
              ease: [0.77, 0, 0.175, 1],
            }}
            viewport={{ once: true }}
            className="relative overflow-hidden"
          >

            <img
              src={cockpit}
              alt="AUREON X1 Cockpit"
              className="h-[65vh] w-full object-cover md:h-[80vh]"
            />

            {/* Cockpit Text */}
            <div className="absolute inset-0 flex items-end p-8 md:p-14 lg:p-20">

              <div>

                <p className="text-xs uppercase tracking-[0.4em] text-[#C9A86A]">
                  03 — Interior
                </p>

                <h3 className="mt-4 max-w-xl font-serif text-5xl leading-[0.95] md:text-7xl">
                  Where Driver
                  <br />
                  Meets Machine.
                </h3>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Craftsmanship;