import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: "Who It's For", href: '#who-its-for' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Contact', href: '#contact' },
];

const QUICK_SEARCHES = [
  'Business Cards',
  'Flyers & Brochures',
  'Stickers & Labels',
  'Posters & Wall Art',
  'Signs & Banners',
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartQty, setCartQty] = useState(1);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 lg:px-8 pb-2 transition-all duration-300 ease-out ${
          scrolled ? 'pt-3' : 'pt-5'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto max-w-[1440px] rounded-full border px-5 sm:px-8 flex items-center justify-between transition-all duration-300 ease-out ${
            scrolled
              ? 'bg-white/85 backdrop-blur-xl border-white/80 shadow-[0_10px_30px_rgba(17,24,39,0.08)] py-2'
              : 'bg-white/30 backdrop-blur-md border-white/40 shadow-sm py-2.5'
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            aria-label="Print My Design"
            className="inline-flex items-center shrink-0"
          >
            <img
              src="/images/pmd-logo-light.svg"
              alt="Print My Design"
              className="h-8 lg:h-[42px] w-auto object-contain"
            />
          </a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#1F2937]">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`relative py-1 transition-colors ${
                      isActive
                        ? 'text-[#F97316] font-semibold'
                        : 'hover:text-[#F97316]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#F97316]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Actions: Search + Cart + CTA */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              aria-label="Open search"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setCartOpen(false);
                setMobileOpen(false);
              }}
              className="p-2 text-[#1F2937] hover:text-[#F97316] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            <button
              type="button"
              aria-label={`Shopping cart with ${cartQty} item`}
              onClick={() => {
                setCartOpen(true);
                setSearchOpen(false);
                setMobileOpen(false);
              }}
              className="relative p-2 text-[#1F2937] hover:text-[#F97316] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
              >
                <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
              </svg>
              <span className="absolute top-0.5 right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#F97316] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                {cartQty}
              </span>
            </button>

            <a
              href="#start-designing"
              className="hidden sm:inline-flex btn-orange-3d text-xs sm:text-sm px-5 py-2.5"
            >
              Start Your Design
              <ArrowRight className="w-4 h-4 btn-arrow" strokeWidth={1.8} aria-hidden="true" />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => {
                setMobileOpen(true);
                setSearchOpen(false);
                setCartOpen(false);
              }}
              className="lg:hidden p-2 text-[#1F2937] hover:text-[#F97316] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Search Bar Overlay */}
        {searchOpen && (
          <div className="mx-auto max-w-xl mt-3 rounded-2xl bg-white border border-gray-100 shadow-2xl p-4">
            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3.5 py-2.5 focus-within:border-[#F97316]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-4 h-4 text-gray-400 shrink-0"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search business cards, flyers, banners..."
                className="w-full text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="text-xs font-semibold text-gray-400 hover:text-[#111827] px-1"
              >
                ✕
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_SEARCHES.map((item) => (
                <a
                  key={item}
                  href="#products"
                  onClick={() => setSearchOpen(false)}
                  className="text-xs font-medium bg-[#FFF4EE] text-[#111827] hover:bg-[#F97316] hover:text-white px-3 py-1.5 rounded-full transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        />
        <aside
          aria-label="Mobile Navigation"
          className={`absolute inset-y-0 right-0 w-72 bg-white shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-gray-100">
              <img
                src="/images/pmd-logo-light.svg"
                alt="Print My Design"
                className="h-8 w-auto object-contain"
              />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-gray-500 hover:text-[#111827]"
              >
                ✕
              </button>
            </div>

            <nav className="mt-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-[#1F2937] hover:bg-[#FFF4EE] hover:text-[#F97316] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3">
            <a
              href="#products"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center rounded-full border border-[#1E1E1E]/40 bg-white hover:bg-[#F97316] hover:text-white hover:border-[#F97316] text-[#1E1E1E] text-sm font-semibold px-5 py-3 transition-all duration-300"
            >
              Explore Products
            </a>
            <a
              href="#start-designing"
              onClick={() => setMobileOpen(false)}
              className="w-full btn-orange-3d text-sm px-5 py-3"
            >
              Start Your Design
              <ArrowRight className="w-4 h-4 btn-arrow" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>

      {/* Cart Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
          cartOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setCartOpen(false)}
          className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        />
        <aside
          aria-label="Shopping Cart"
          className={`absolute inset-y-0 right-0 w-80 sm:w-96 bg-white shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-out ${
            cartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h2 className="text-lg font-bold text-[#111827]">
                Your Cart ({cartQty})
              </h2>
              <button
                type="button"
                aria-label="Close cart"
                onClick={() => setCartOpen(false)}
                className="p-2 text-gray-500 hover:text-[#111827]"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-gray-100 bg-[#FFF9F6] p-4 flex items-center gap-4">
              <img
                src="/images/card-business-cards.png"
                alt="Custom Business Cards"
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-[#111827] truncate">
                  Custom Business Cards
                </h3>
                <p className="text-xs text-[#4B5563]">500 pcs • Matte Finish</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#F97316]">
                    ${(29 * cartQty).toFixed(2)}
                  </span>
                  <div className="flex items-center gap-2 bg-white rounded-full border border-gray-200 px-2 py-0.5">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setCartQty((q) => Math.max(1, q - 1))}
                      className="text-xs font-bold text-gray-600 hover:text-[#F97316] px-1"
                    >
                      −
                    </button>
                    <span className="text-xs font-semibold text-[#111827]">
                      {cartQty}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setCartQty((q) => q + 1)}
                      className="text-xs font-bold text-gray-600 hover:text-[#F97316] px-1"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4B5563]">Subtotal</span>
              <span className="font-bold text-[#111827]">
                ${(29 * cartQty).toFixed(2)}
              </span>
            </div>
            <a
              href="#start-designing"
              onClick={() => setCartOpen(false)}
              className="w-full btn-orange-3d text-sm px-5 py-3"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4 btn-arrow" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
