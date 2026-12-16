import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  fadeUpVariant,
  staggerContainerVariant,
  viewportConfig,
} from '../animations/scrollVariants';

const STEPS = [
  {
    number: '01',
    numberColor: 'text-[#F97316]',
    title: 'Create Your Design',
    description:
      'Choose a template, upload your artwork or start with a blank canvas.',
    image: '/images/how-create-design.png',
  },
  {
    number: '02',
    numberColor: 'text-[#F97316]',
    title: 'Review Your Proof',
    description:
      'Check your final artwork, dimensions and print preview before approving.',
    image: '/images/how-review-proof.png',
  },
  {
    number: '03',
    numberColor: 'text-[#6366F1]',
    title: 'Print & Deliver',
    description:
      'Complete checkout and get your finished prints delivered.',
    image: '/images/how-print-deliver.png',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-10 sm:py-14 lg:py-24 bg-[#FFF9F6]">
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
              HOW IT WORKS
            </span>
            <span className="h-px w-8 bg-[#F5C6A5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827]">
            From Your Idea to Your Doorstep.
          </h2>

          <p className="text-sm sm:text-base text-[#4B5563]">
            A simple process that puts you in control at every step.
          </p>
        </motion.div>

        <motion.div
          className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 relative"
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              variants={fadeUpVariant}
              className="relative flex items-stretch"
            >
              <div className="group w-full rounded-3xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.05)] px-8 py-11 text-center flex flex-col items-center transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-[#F5D5C0] hover:shadow-[0_20px_45px_rgba(249,115,22,0.12)]">
                <span
                  className={`self-start text-sm font-bold ${step.numberColor}`}
                >
                  {step.number}
                </span>

                <img
                  src={step.image}
                  alt={step.title}
                  className="h-28 w-auto object-contain my-5 transition-transform duration-300 ease-out group-hover:scale-110"
                />

                <h3 className="text-xl font-bold text-[#111827] mt-1">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed max-w-[250px]">
                  {step.description}
                </p>
              </div>

              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-white border border-[#F5D5C0] text-[#F97316] shadow-sm absolute -right-8 lg:-right-9 top-1/2 -translate-y-1/2 z-10"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <a
            href="#start-designing"
            className="btn-orange-3d text-sm sm:text-base px-7 py-3.5"
          >
            Learn How It Works
            <ArrowRight className="w-4 h-4 btn-arrow" strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
