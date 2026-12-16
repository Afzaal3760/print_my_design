import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeUpVariant, viewportConfig } from '../animations/scrollVariants';

export default function CtaBanner() {
  return (
    <section
      className="relative w-full py-10 sm:py-14 lg:py-24 bg-[#FFF9F6] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/hero-print-products.png')" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-white/75 backdrop-blur-[1px] lg:hidden pointer-events-none"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-md space-y-5"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <span className="inline-block rounded-full bg-[#FFF1E8] border border-[#F5D5C0]/60 px-4 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#111827]">
            LET&apos;S BRING YOUR IDEA TO LIFE
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111827] leading-[1.15]">
            Your Next Great Print Starts{' '}
            <span className="text-[#F97316]">Here.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
            Create something memorable with simple online tools and professional
            printing support.
          </p>

          <div className="pt-1">
            <a
              href="#start-designing"
              className="btn-orange-3d text-sm sm:text-base px-7 py-3.5"
            >
              Start Designing Now
              <ArrowRight className="w-4 h-4 btn-arrow" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <a
            href="#faq"
            className="group inline-flex items-center gap-3 pt-2 cursor-pointer"
          >
            <span className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#F97316] shadow-sm shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F97316] group-hover:text-white group-hover:shadow-[0_6px_18px_rgba(249,115,22,0.35)]">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#F97316]/25 animate-ping"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative w-4 h-4 transition-transform duration-300 group-hover:-rotate-12"
              >
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
              </svg>
            </span>
            <div className="text-xs sm:text-sm leading-snug transition-transform duration-300 group-hover:translate-x-1">
              <p className="font-semibold text-[#111827] group-hover:text-[#F97316] transition-colors">
                Have a question?
              </p>
              <p className="text-[#4B5563]">We&apos;re here to help.</p>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
