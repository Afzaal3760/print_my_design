import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyPrintMyDesign from './components/WhyPrintMyDesign';
import WhatWePrint from './components/WhatWePrint';
import DesignYourWay from './components/DesignYourWay';
import MadeForEveryPurpose from './components/MadeForEveryPurpose';
import HowItWorks from './components/HowItWorks';
import PrintWithConfidence from './components/PrintWithConfidence';
import OurWork from './components/OurWork';
import CtaBanner from './components/CtaBanner';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageLoader />
      <div
        className="relative flex flex-col w-full bg-[#FDF2EC] bg-cover bg-center bg-no-repeat min-h-[560px] lg:min-h-[680px] xl:min-h-[740px]"
        style={{ backgroundImage: "url('/images/hero-print-products.png')" }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-white/75 backdrop-blur-[1px] lg:hidden pointer-events-none"
        />
        <Navbar />
        <div className="relative z-10 flex-1 flex flex-col">
          <Hero />
        </div>
      </div>
      <WhyPrintMyDesign />
      <WhatWePrint />
      <DesignYourWay />
      <MadeForEveryPurpose />
      <HowItWorks />
      <PrintWithConfidence />
      <OurWork />
      <CtaBanner />
      <FaqSection />
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
