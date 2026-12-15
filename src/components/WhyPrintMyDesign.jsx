import { motion } from 'framer-motion';
import {
  fadeUpVariant,
  staggerContainerVariant,
  viewportConfig,
} from '../animations/scrollVariants';

const FEATURES = [
  {
    title: 'Design Your Way',
    description: 'Create online using easy-to-use design tools.',
    image: '/images/why-design-your-way.png',
  },
  {
    title: 'Approve First',
    description: 'Review your print proof before placing an order.',
    image: '/images/why-approve-first.png',
  },
  {
    title: 'Delivered to You',
    description: 'Clear production timelines and shipping information.',
    image: '/images/why-delivered-to-you.png',
  },
];

export default function WhyPrintMyDesign() {
  return (
    <section className="py-10 sm:py-14 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto space-y-4"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <span className="inline-block rounded-full bg-[#FFF1E8] px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#111827]">
            WHY PRINT MY DESIGN.
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827] leading-tight">
            Better Design. Better Printing. A Smoother Experience.
          </h2>
        </motion.div>

        <motion.div
          className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9"
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeUpVariant}
              className="group rounded-3xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.05)] px-8 py-12 text-center flex flex-col items-center transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-[#F5D5C0] hover:shadow-[0_20px_45px_rgba(249,115,22,0.12)]"
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="h-24 w-24 object-contain mb-6 transition-transform duration-300 ease-out group-hover:scale-110"
              />
              <h3 className="text-xl font-bold text-[#111827] mb-2.5">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[260px]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
