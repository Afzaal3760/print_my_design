import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  fadeUpVariant,
  staggerContainerVariant,
  viewportConfig,
} from '../animations/scrollVariants';

const SHOWCASE = [
  {
    title: 'Brand Identity',
    subtitle: 'Business Cards & Stationery',
    image: '/images/work-brand-identity.png',
  },
  {
    title: 'Marketing Materials',
    subtitle: 'Flyers & Promotional Prints',
    image: '/images/work-marketing-materials.png',
  },
  {
    title: 'Custom Branding',
    subtitle: 'Stickers & Labels',
    image: '/images/work-custom-branding.png',
  },
  {
    title: 'Large Format',
    subtitle: 'Signs & Banners',
    image: '/images/work-large-format.png',
  },
];

export default function OurWork() {
  return (
    <section id="our-work" className="py-10 sm:py-14 lg:py-24 bg-[#FFF9F6]">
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
              MADE TO MAKE AN IMPRESSION
            </span>
            <span className="h-px w-8 bg-[#F5C6A5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827]">
            See What&apos;s Possible With{' '}
            <span className="text-[#F97316]">Print.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#4B5563]">
            A little inspiration for your next big idea.
          </p>
        </motion.div>

        <motion.div
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {SHOWCASE.map((item) => (
            <motion.a
              key={item.title}
              variants={fadeUpVariant}
              href="#our-work"
              className="group rounded-3xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.05)] overflow-hidden flex flex-col transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-[#F5D5C0] hover:shadow-[0_20px_45px_rgba(249,115,22,0.12)]"
            >
              {/* Visual Preview */}
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Footer */}
              <div className="p-6 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFF1E8] text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <a
            href="#our-work"
            className="btn-orange-3d text-sm sm:text-base px-7 py-3.5"
          >
            Explore Our Work
            <ArrowRight className="w-4 h-4 btn-arrow" strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
