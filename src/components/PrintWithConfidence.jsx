import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  fadeUpVariant,
  staggerContainerVariant,
  viewportConfig,
} from '../animations/scrollVariants';

const GUIDELINES = [
  {
    title: '300 DPI / PPI',
    description: 'Recommended image resolution for standard print products.',
    image: '/images/confidence-300dpi.png',
  },
  {
    title: 'Bleed & Safe Area',
    description: 'Correct margins to protect artwork during trimming.',
    image: '/images/confidence-bleed-safe-area.png',
  },
  {
    title: 'Exact Dimensions',
    description: 'Artwork matched to your selected product size.',
    image: '/images/confidence-exact-dimensions.png',
  },
  {
    title: 'File Validation',
    description: 'Resolution and layout checks before printing',
    image: '/images/confidence-file-validation.png',
  },
];

export default function PrintWithConfidence() {
  return (
    <section className="py-10 sm:py-14 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto space-y-3"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#F5C6A5]" />
            <span className="inline-block rounded-full bg-[#FFF1E8] px-4 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#111827]">
              PRINT WITH CONFIDENCE
            </span>
            <span className="h-px w-8 bg-[#F5C6A5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827]">
            Great Prints Start With Print-Ready Artwork.
          </h2>

          <p className="text-sm sm:text-base text-[#4B5563]">
            Get your artwork prepared with the right dimensions, resolution and
            finishing requirements for a clean, professional result.
          </p>
        </motion.div>

        <motion.div
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {GUIDELINES.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUpVariant}
              className="group rounded-3xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.05)] px-7 py-11 text-center flex flex-col items-center transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-[#F5D5C0] hover:shadow-[0_20px_45px_rgba(249,115,22,0.12)]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-24 w-24 object-contain mb-6 transition-transform duration-300 ease-out group-hover:scale-110"
              />
              <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed max-w-[220px]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <a
            href="#start-designing"
            className="btn-orange-3d text-sm sm:text-base px-7 py-3.5"
          >
            View Artwork Guidelines
            <ArrowRight className="w-4 h-4 btn-arrow" strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
