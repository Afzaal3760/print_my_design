import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  fadeUpVariant,
  staggerContainerVariant,
  viewportConfig,
} from '../animations/scrollVariants';

const PRODUCTS = [
  {
    title: 'Business Cards',
    description: 'Make every introduction memorable.',
    image: '/images/card-business-cards.png',
  },
  {
    title: 'Flyers & Brochures',
    description: 'Share your message with impact.',
    image: '/images/card-flyers-brochures.png',
  },
  {
    title: 'Stickers & Labels',
    description: 'Give your brand a personal touch.',
    image: '/images/card-stickers-labels.png',
  },
  {
    title: 'Posters & Wall Art',
    description: 'Turn your designs into displays.',
    image: '/images/card-posters-wall-art.png',
  },
  {
    title: 'Invitations & Stationery',
    description: 'Make every occasion special.',
    image: '/images/card-invitations-stationery.png',
  },
  {
    title: 'Signs & Banners',
    description: 'Get noticed from every distance.',
    image: '/images/card-signs-banners.png',
  },
];

export default function WhatWePrint() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PRODUCTS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="products" className="py-10 sm:py-14 lg:py-20 bg-white">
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
            <span className="inline-block rounded-full bg-[#FFF1E8] px-4 py-1 text-xs font-semibold tracking-wider uppercase text-[#111827]">
              WHAT WE PRINT
            </span>
            <span className="h-px w-8 bg-[#F5C6A5]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827]">
            Everything You Need to Make an Impression.
          </h2>

          <p className="text-sm sm:text-base text-[#4B5563]">
            From everyday essentials to large-format displays, find the right
            print products for your next project.
          </p>
        </motion.div>

        {/* Mobile Carousel (< md) */}
        <div className="mt-10 md:hidden">
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {PRODUCTS.map((product) => (
                <div key={product.title} className="w-full shrink-0 px-1">
                  <a
                    href="#start-designing"
                    className="group rounded-2xl overflow-hidden bg-white border border-[#FDE8D8]/70 flex flex-row items-stretch shadow-[0_10px_28px_-6px_rgba(249,115,22,0.12),0_4px_12px_rgba(17,24,39,0.03)]"
                  >
                    <div className="w-[40%] p-4 flex flex-col justify-center">
                      <h3 className="text-base font-bold text-[#111827] leading-snug tracking-tight">
                        {product.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#4B5563] leading-snug line-clamp-2">
                        {product.description}
                      </p>
                      <span className="mt-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFF1E8] text-[#F97316] shadow-[0_4px_14px_rgba(249,115,22,0.22)] shrink-0">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="w-[60%] overflow-hidden bg-gradient-to-br from-[#FFF7F2] via-[#FFEDE2] to-[#FFE2D1]">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous product"
              onClick={() =>
                setActiveSlide(
                  (prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length
                )
              }
              className="w-9 h-9 rounded-full bg-[#FFF1E8] text-[#F97316] flex items-center justify-center active:scale-95 focus:outline-none"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              aria-label="Next product"
              onClick={() =>
                setActiveSlide((prev) => (prev + 1) % PRODUCTS.length)
              }
              className="w-9 h-9 rounded-full bg-[#FFF1E8] text-[#F97316] flex items-center justify-center active:scale-95 focus:outline-none"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 6-Card Grid (Desktop & Tablet) */}
        <motion.div
          className="mt-12 hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {PRODUCTS.map((product) => (
            <motion.a
              key={product.title}
              variants={fadeUpVariant}
              href="#start-designing"
              className="group min-h-0 md:min-h-[205px] rounded-2xl overflow-hidden bg-white border border-[#FDE8D8]/70 flex flex-row items-stretch shadow-[0_10px_28px_-6px_rgba(249,115,22,0.12),0_4px_12px_rgba(17,24,39,0.03)] hover:-translate-y-1 hover:shadow-[0_16px_36px_-6px_rgba(249,115,22,0.18),0_6px_16px_rgba(17,24,39,0.04)] transition-all duration-300"
            >
              {/* Left 40% Text Column */}
              <div className="w-[40%] p-4 sm:p-5 lg:p-6 flex flex-col justify-center">
                <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug tracking-tight">
                  {product.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-snug line-clamp-2">
                  {product.description}
                </p>

                <span className="mt-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFF1E8] text-[#F97316] shadow-[0_4px_14px_rgba(249,115,22,0.22)] group-hover:bg-[#F97316] group-hover:text-white group-hover:shadow-[0_6px_18px_rgba(249,115,22,0.32)] transition-all duration-300 shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>

              {/* Right 60% Image Column */}
              <div className="w-[60%] overflow-hidden bg-gradient-to-br from-[#FFF7F2] via-[#FFEDE2] to-[#FFE2D1]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <a
            href="#products"
            className="btn-orange-3d text-sm sm:text-base px-7 py-3.5"
          >
            Explore All Products
            <ArrowRight className="w-4 h-4 btn-arrow" strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
