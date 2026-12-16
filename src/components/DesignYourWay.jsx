import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  fadeUpVariant,
  staggerContainerVariant,
  viewportConfig,
} from '../animations/scrollVariants';

const OPTIONS = [
  {
    title: 'Choose a Template',
    description: 'Start with professionally designed layouts.',
    icon: '/images/why-approve-first-small.png',
  },
  {
    title: 'Upload Your Artwork',
    description: 'Bring your existing design and customize it.',
    icon: '/images/how-create-design-small.png',
  },
  {
    title: 'Recreate From a Photo',
    description: 'Turn an existing printed design into an editable layout.',
    icon: '/images/confidence-300dpi-small.png',
  },
];

export default function DesignYourWay() {
  return (
    <section
      id="start-designing"
      className="relative w-full py-10 sm:py-14 lg:py-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/artwork-laptop-editor.png')" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-white/75 backdrop-blur-[1px] lg:hidden pointer-events-none"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-lg space-y-5"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#111827]">
            YOUR DESIGN. YOUR WAY.
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold tracking-tight text-[#111827] leading-[1.14]">
            Start From Scratch or Bring Your Own Artwork.
          </h2>

          <p className="text-sm text-[#4B5563] leading-relaxed">
            Whether you have an existing design or a fresh idea, getting started
            is simple. Use our free online editor, upload your artwork or turn
            an existing printed piece into a new design.
          </p>

          <motion.div
            className="space-y-2.5 pt-2"
            variants={staggerContainerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {OPTIONS.map((item) => (
              <motion.a
                key={item.title}
                variants={fadeUpVariant}
                href="#start-designing"
                className="group flex items-center justify-between gap-3 rounded-xl bg-white/95 border border-white shadow-sm px-4 py-3 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-9 h-9 object-contain shrink-0"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#111827] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4B5563] leading-snug mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#FFF1E8] text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white transition-colors shrink-0">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </motion.a>
            ))}
          </motion.div>

          <div className="pt-2">
            <a
              href="#start-designing"
              className="btn-orange-3d text-sm px-6 py-3"
            >
              Start Creating Now
              <ArrowRight className="w-4 h-4 btn-arrow" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
