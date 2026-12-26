// src/components/Header.jsx
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import logoFull from "../assets/images/logo/logo-full.jpg";
import Button from './Button';

const DEFAULT_NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Internships', to: '/internships' },
  { label: 'Consultation', to: '/consultation' },
  { label: 'Workshops', to: '/workshops' },
  { label: 'Contact', to: '/contact' },
];

export default function Header({
  organizationName = 'TECH IT COMMUNITY',
  navLinks = DEFAULT_NAV_LINKS,
  ctaLabel = 'Join Community',
  ctaTo = '/contact',
  className = '',
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setIsMobileMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const { pathname } = useLocation();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setIsMobileMenuOpen(false);
  }

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleToggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#12658F]/10 glass shadow-sm ${className}`.trim()}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* A. Organization Logo */}
        <Link
          to="/"
          onClick={handleCloseMenu}
          aria-label={`${organizationName} Home`}
          className="inline-flex shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
        >
          <img
            src={logoFull}
            alt={`${organizationName} logo`}
            className="h-9 w-auto object-contain sm:h-10 lg:h-11"
          />
        </Link>

        {/* B. Desktop & Large Tablet Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex xl:items-center xl:gap-1"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={Boolean(item.end)}
              className={({ isActive }) =>
                [
                  'relative rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]',
                  isActive
                    ? 'bg-[#F5F9F8] text-[#12658F] font-semibold'
                    : 'text-[#3F4143] hover:bg-[#F5F9F8] hover:text-[#159879]',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-0.5 h-0.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'bg-[#159879] opacity-100'
                        : 'bg-transparent opacity-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* C. Desktop Join Community CTA */}
        <div className="hidden xl:flex xl:shrink-0 xl:items-center">
          <Button
            to={ctaTo}
            variant="secondary"
            size="sm"
            rightIcon={ArrowRight}
            className="rounded-full whitespace-nowrap"
          >
            {ctaLabel}
          </Button>
        </div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          type="button"
          onClick={handleToggleMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#12658F]/15 bg-[#F5F9F8] text-[#12658F] transition-colors duration-200 hover:bg-[#12658F] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] xl:hidden cursor-pointer"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile & Tablet Collapsible Navigation */}
      <div
        id="mobile-navigation-drawer"
        inert={!isMobileMenuOpen}
        className={`grid overflow-x-hidden border-t border-[#12658F]/10 bg-white transition-[grid-template-rows] duration-300 ease-out xl:hidden ${
          isMobileMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col space-y-1 px-4 py-4 sm:px-6"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={Boolean(item.end)}
                onClick={handleCloseMenu}
                className={({ isActive }) =>
                  [
                    'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F] focus-visible:ring-inset',
                    isActive
                      ? 'bg-[#F5F9F8] text-[#12658F] font-semibold border-l-4 border-[#159879]'
                      : 'text-[#3F4143] hover:bg-[#F5F9F8] hover:text-[#159879]',
                  ].join(' ')
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}

            <div className="pt-3">
              <Button
                to={ctaTo}
                variant="secondary"
                size="md"
                fullWidth
                rightIcon={ArrowRight}
                onClick={handleCloseMenu}
                className="rounded-full"
              >
                {ctaLabel}
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}