import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { fadeUpVariant, viewportConfig } from '../animations/scrollVariants';

const EXPLORE_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Business Cards', href: '#products' },
  { label: 'Flyers & Brochures', href: '#products' },
  { label: 'Signs & Banners', href: '#products' },
];

const SUPPORT_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Artwork Guidelines', href: '#start-designing' },
  { label: 'Shipping', href: '#how-it-works' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-white border-t border-gray-100 relative overflow-hidden"
    >
      <motion.div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-12"
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              aria-label="Print My Design"
              className="inline-flex items-center"
            >
              <img
                src="/images/pmd-logo-light.svg"
                alt="Print My Design"
                className="h-8 lg:h-[42px] w-auto object-contain"
              />
            </a>

            <p className="text-sm text-[#4B5563] max-w-xs leading-relaxed">
              Your ideas deserve to be seen. Create,{' '}
              <span className="font-semibold text-[#111827]">
                customize and print with confidence.
              </span>
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              {[
                { label: 'Facebook', icon: 'f', hoverBg: 'hover:bg-[#1877F2]' },
                { label: 'Instagram', icon: 'ig', hoverBg: 'hover:bg-[#E4405F]' },
                { label: 'YouTube', icon: 'yt', hoverBg: 'hover:bg-[#FF0000]' },
                { label: 'LinkedIn', icon: 'in', hoverBg: 'hover:bg-[#0A66C2]' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#contact"
                  aria-label={social.label}
                  className={`w-9 h-9 rounded-full bg-[#FFF4EE] ${social.hoverBg} text-[#111827] hover:text-white flex items-center justify-center text-xs font-bold transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 hover:shadow-md`}
                >
                  {social.icon === 'f' && 'f'}
                  {social.icon === 'in' && 'in'}
                  {social.icon === 'ig' && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  )}
                  {social.icon === 'yt' && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Explore & Support Columns */}
          <div className="md:col-span-6 md:col-start-7 grid grid-cols-2 gap-6 md:gap-10">
            <div>
              <h3 className="text-base font-bold text-[#111827] mb-4">Explore</h3>
              <ul className="space-y-3">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`group flex items-center justify-between gap-2 text-sm text-[#374151] hover:text-[#F97316] transition-colors ${
                        link.bold ? 'font-semibold text-[#111827]' : ''
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight
                        className="w-3.5 h-3.5 text-[#F97316] transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#111827] mb-4">Support</h3>
              <ul className="space-y-3">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`group flex items-center justify-between gap-2 text-sm text-[#374151] hover:text-[#F97316] transition-colors ${
                        link.bold ? 'font-semibold text-[#111827]' : ''
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight
                        className="w-3.5 h-3.5 text-[#F97316] transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Copyright Bar with Peach & Orange Wave */}
      <div className="relative border-t border-[#F5E6DC] bg-[#FFFBF8]">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-xs sm:text-sm text-[#4B5563]">
            © 2026 Print My Design LLC. All Rights Reserved.
          </p>
        </div>

        {/* Decorative Wave SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <path
            d="M0,18 C220,70 420,90 680,78 C960,65 1180,35 1440,5 L1440,90 L0,90 Z"
            fill="#FDECE2"
            opacity="0.7"
          />
          <path
            d="M1100,90 C1240,72 1340,35 1440,0 L1440,90 Z"
            fill="#FB923C"
            opacity="0.85"
          />
          <path
            d="M1180,90 C1290,78 1370,45 1440,15 L1440,90 Z"
            fill="#F97316"
          />
        </svg>
      </div>
    </footer>
  );
}
