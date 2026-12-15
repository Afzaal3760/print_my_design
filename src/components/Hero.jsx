export default function Hero() {
  return (
    <section
      id="home"
      className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 flex items-center pt-24 pb-12 lg:pt-28 lg:pb-16"
    >
      <div className="max-w-[460px] space-y-6">
        <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[#1E1E1E] shadow-sm">
          YOUR IDEAS. BEAUTIFULLY PRINTED.
        </span>

        <h1 className="py-2 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-[#111827]">
          Make Your <span className="text-[#F97316]">Design</span>{' '}
          <span className="text-[#F97316]">Stand Out</span>. We&apos;ll Make
          It Print.
        </h1>

        <p className="text-base sm:text-lg text-[#4B5563] max-w-md  lg-line-height-5 ">
          From business cards to banners, create professional print materials
          with easy online design tools.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
          <a
            href="#start-designing"
            className="btn-orange-3d w-full sm:w-auto min-h-[44px] text-sm sm:text-base px-6 py-3 sm:px-7 sm:py-3.5 whitespace-nowrap"
          >
            Start Designing
            <span aria-hidden="true" className="btn-arrow">→</span>
          </a>

          <a
            href="#products"
            className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] rounded-full border border-[#1E1E1E]/40 bg-white/70 hover:bg-[#F97316] hover:text-white hover:border-[#F97316] hover:shadow-[0_8px_20px_-4px_rgba(249,115,22,0.45)] text-[#1E1E1E] text-sm sm:text-base font-semibold px-6 py-3 sm:px-7 sm:py-3.5 whitespace-nowrap transition-all duration-300"
          >
            Explore Products
          </a>
        </div>
      </div>
    </section>
  );
}
