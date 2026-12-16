import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  fadeUpVariant,
  staggerContainerVariant,
  viewportConfig,
} from '../animations/scrollVariants';

const AUDIENCES = [
  {
    title: 'Businesses',
    description: 'Professional materials for growing brands.',
    image: '/images/audience-businesses.png',
  },
  {
    title: 'Churches',
    description: 'Print materials for your community.',
    image: '/images/audience-churches.png',
  },
  {
    title: 'Schools',
    description: 'Creative prints for learning and events',
    image: '/images/audience-schools.png',
  },
  {
    title: 'Teams',
    description: 'Show your team spirit with custom prints.',
    image: '/images/audience-teams.png',
  },
];

export default function MadeForEveryPurpose() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % AUDIENCES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="who-its-for" className="py-10 sm:py-14 lg:py-24 bg-white">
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
              MADE FOR EVERY PURPOSE
            </span>
            <span className="h-px w-8 bg-[#F5C6A5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827]">
            Printing That Works for Your Business.
          </h2>
        </motion.div>

        {/* Mobile Carousel (< sm) */}
        <div className="mt-10 sm:hidden">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {AUDIENCES.map((item) => (
                <div key={item.title} className="w-full shrink-0 px-1">
                  <a
                    href="#products"
                    className="group rounded-3xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.05)] px-7 py-10 text-center flex flex-col items-center justify-between"
                  >
                    <div className="flex flex-col items-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-24 w-24 object-contain mb-5"
                      />
                      <h3 className="text-lg font-bold text-[#111827]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4B5563] leading-relaxed max-w-[200px]">
                        {item.description}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFF1E8] text-[#F97316]">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous audience"
              onClick={() =>
                setActiveSlide(
                  (prev) => (prev - 1 + AUDIENCES.length) % AUDIENCES.length
                )
              }
              className="w-9 h-9 rounded-full bg-[#FFF1E8] text-[#F97316] flex items-center justify-center active:scale-95 focus:outline-none"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              aria-label="Next audience"
              onClick={() =>
                setActiveSlide((prev) => (prev + 1) % AUDIENCES.length)
              }
              className="w-9 h-9 rounded-full bg-[#FFF1E8] text-[#F97316] flex items-center justify-center active:scale-95 focus:outline-none"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <motion.div
          className="mt-14 hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-7"
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {AUDIENCES.map((item) => (
            <motion.a
              key={item.title}
              variants={fadeUpVariant}
              href="#products"
              className="group rounded-3xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.05)] px-7 py-11 text-center flex flex-col items-center justify-between transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-[#F5D5C0] hover:shadow-[0_20px_45px_rgba(249,115,22,0.12)]"
            >
              <div className="flex flex-col items-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-24 w-24 object-contain mb-6 transition-transform duration-300 ease-out group-hover:scale-110"
                />
                <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed max-w-[200px]">
                  {item.description}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFF1E8] text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
