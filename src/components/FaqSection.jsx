import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  fadeUpVariant,
  scaleFadeVariant,
  staggerContainerVariant,
  viewportConfig,
} from '../animations/scrollVariants';

const FAQS = [
  {
    question: 'Can I upload my own artwork?',
    answer:
      'Yes. You can upload PNG, JPEG, WebP, GIF or SVG files through the online editor.',
  },
  {
    question: 'What resolution should my artwork be?',
    answer:
      'We recommend 300 DPI / PPI at the exact print dimensions for crisp, professional results.',
  },
  {
    question: 'Can I review my design before ordering?',
    answer:
      'Yes. You can review your print proof and layout preview before approving and placing your order.',
  },
  {
    question: 'Do you provide design templates?',
    answer:
      'Yes. We offer professionally designed templates across business cards, flyers, posters, stickers, and more.',
  },
  {
    question: 'Do you ship internationally?',
    answer:
      'Yes. We offer reliable shipping options with clear production timelines and tracking information.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <section id="faq" className="py-10 sm:py-14 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
              NEED A LITTLE HELP?
            </span>
            <span className="h-px w-8 bg-[#F5C6A5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827]">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Content */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Illustration */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            variants={scaleFadeVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <img
              src="/images/faq-illustration.png"
              alt="Frequently Asked Questions"
              className="w-72 sm:w-80 lg:w-96 h-auto object-contain transition-transform duration-300 hover:scale-105"
            />
          </motion.div>

          {/* Right Accordion */}
          <motion.div
            className="lg:col-span-7 space-y-3.5"
            variants={staggerContainerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.question}
                  variants={fadeUpVariant}
                  className={`rounded-2xl border transition-all duration-300 ease-out ${
                    isOpen
                      ? 'bg-[#FFF8F3] border-[#F5D5C0] shadow-[0_10px_28px_rgba(249,115,22,0.1)]'
                      : 'bg-white border-gray-100 shadow-[0_4px_16px_rgb(0,0,0,0.03)] hover:-translate-y-0.5 hover:border-[#F5D5C0] hover:shadow-[0_10px_24px_rgba(249,115,22,0.08)]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4.5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#F97316] text-white text-xs font-bold shrink-0">
                        ?
                      </span>
                      <span className="text-sm sm:text-base font-bold text-[#111827]">
                        {item.question}
                      </span>
                    </div>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`w-4 h-4 text-[#F97316] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-4 pl-16 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
