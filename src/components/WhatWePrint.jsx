import { ArrowRight } from 'lucide-react';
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

        {/* 6-Card Grid */}
        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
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
              className="group min-h-0 md:min-h-[205px] rounded-2xl overflow-hidden bg-white flex flex-row items-stretch shadow-[0_6px_24px_rgb(0,0,0,0.06)] hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgb(249,115,22,0.14)] transition-all duration-300"
            >
              {/* Left 40% Text Column */}
              <div className="w-[40%] p-4 sm:p-5 lg:p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#111827] leading-snug">
                    {product.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFF1E8] text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>

              {/* Right 60% Image Column */}
              <div className="w-[60%] overflow-hidden">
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
            <span aria-hidden="true" className="btn-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
