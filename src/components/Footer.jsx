// src/components/Footer.jsx
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Globe,
  Link2,
  Mail,
  MapPin,
  Phone,
  Share2,
  Video,
} from 'lucide-react';
import logoFull from '../assets/images/logo/logo-full.jpg';
import Button from './Button';

const DEFAULT_QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Learning & Mentorship', to: '/programs' },
  { label: 'Internships', to: '/internships' },
  { label: 'Project Consultation', to: '/consultation' },
  { label: 'Workshops', to: '/workshops' },
  { label: 'Contact', to: '/contact' },
];

const DEFAULT_SERVICES_LINKS = [
  { label: 'Learning & Mentorship', to: '/programs' },
  { label: 'Internship Opportunities', to: '/internships' },
  { label: 'Project Consultation', to: '/consultation' },
  { label: 'Technical Workshops', to: '/workshops' },
];

const SOCIAL_ICON_MAP = {
  linkedin: Link2,
  youtube: Video,
  website: Globe,
  social: Share2,
};

function resolveSocialItems(socialLinks) {
  if (!socialLinks) return [];

  if (Array.isArray(socialLinks)) {
    return socialLinks.filter(
      (item) => item && typeof item.url === 'string' && item.url.trim().length > 0
    );
  }

  if (typeof socialLinks === 'object') {
    return Object.entries(socialLinks)
      .filter(([, url]) => typeof url === 'string' && url.trim().length > 0)
      .map(([platform, url]) => ({
        key: platform,
        label: platform.charAt(0).toUpperCase() + platform.slice(1),
        url: url.trim(),
      }));
  }

  return [];
}

export default function Footer({
  organizationName = 'TECH IT COMMUNITY',
  tagline = 'Empowering Through Skills',
  description = 'An educational and technology-focused community supporting learners, builders, and future professionals.',
  ctaLabel = 'Join the Community',
  ctaTo = '/contact',
  quickLinks = DEFAULT_QUICK_LINKS,
  serviceLinks = DEFAULT_SERVICES_LINKS,
  contact = {
    email: '',
    phone: '',
    location: '',
  },
  socialLinks = {},
  className = '',
}) {
  const currentYear = new Date().getFullYear();

  const email = contact?.email?.trim() || '';
  const phone = contact?.phone?.trim() || '';
  const location = contact?.location?.trim() || '';

  const visibleSocials = resolveSocialItems(socialLinks);

  return (
    <footer
      className={`relative overflow-x-clip bg-[#12658F] text-[#FFFFFF] ${className}`.trim()}
    >
      <div
        className="h-1 w-full bg-[#159879]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* A. Organization Information */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-xl bg-[#FFFFFF] p-2.5 shadow-sm transition-transform duration-200 hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#159879] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12658F]"
              aria-label={`${organizationName} Home`}
            >
              <img
                src={logoFull}
                alt={`${organizationName} logo`}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-xs font-semibold uppercase tracking-widest text-white">
              {tagline}
            </p>

            <p className="text-sm leading-relaxed text-white">
              {description}
            </p>

            {ctaLabel && ctaTo ? (
              <div className="pt-1">
                <Button
                  to={ctaTo}
                  variant="secondary"
                  size="sm"
                  rightIcon={ArrowRight}
                  className="rounded-full"
                >
                  {ctaLabel}
                </Button>
              </div>
            ) : null}
          </div>

          {/* B. Quick Navigation */}
          <nav aria-label="Quick navigation">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#FFFFFF]">
              Quick Navigation
            </h2>
            <div className="mt-2 h-0.5 w-10 rounded-full bg-[#159879]" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={`${item.to}-${item.label}`}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-sm text-white transition-colors duration-200 hover:text-[#FFFFFF] focus:outline-none focus-visible:underline"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#159879]/70 transition-all duration-200 group-hover:scale-125 group-hover:bg-[#159879]"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* C. Learning & Services */}
          <nav aria-label="Learning and services">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#FFFFFF]">
              Learning &amp; Services
            </h2>
            <div className="mt-2 h-0.5 w-10 rounded-full bg-[#159879]" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={`${item.to}-${item.label}`}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-sm text-white transition-colors duration-200 hover:text-[#FFFFFF] focus:outline-none focus-visible:underline"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#159879]/70 transition-all duration-200 group-hover:scale-125 group-hover:bg-[#159879]"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* D & E. Contact Information & Social Media */}
          <div className="space-y-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#FFFFFF]">
                Contact Information
              </h2>
              <div className="mt-2 h-0.5 w-10 rounded-full bg-[#159879]" aria-hidden="true" />
              <ul className="mt-4 space-y-3 text-sm text-white">
                {!email && !phone && !location ? <li><Link to="/contact" className="underline">Use our contact page</Link></li> : null}
                {email ? (
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#159879]" aria-hidden="true" />
                  <a
                    href={`mailto:${email}`}
                    className="break-all transition-colors duration-200 hover:text-[#FFFFFF] focus:outline-none focus-visible:underline"
                  >
                    {email}
                  </a>
                </li>
                ) : null}
                {phone ? (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#159879]" aria-hidden="true" />
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                    className="transition-colors duration-200 hover:text-[#FFFFFF] focus:outline-none focus-visible:underline"
                  >
                    {phone}
                  </a>
                </li>
                ) : null}
                {location ? (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#159879]" aria-hidden="true" />
                  <span>{location}</span>
                </li>
                ) : null}
              </ul>
            </div>

            {visibleSocials.length > 0 ? (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  Connect
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {visibleSocials.map((item, index) => {
                    const key = (item.key || item.platform || item.label || String(index)).toLowerCase();
                    const IconComponent = SOCIAL_ICON_MAP[key] || Globe;

                    return (
                      <a
                        key={`${key}-${item.url}`}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label || key}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/10 text-[#FFFFFF] transition-all duration-200 hover:border-[#159879] hover:bg-[#159879] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#159879] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12658F]"
                      >
                        <IconComponent className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* F. Copyright Section */}
        <div className="mt-12 border-t border-[#FFFFFF]/15 pt-6 flex flex-col items-center justify-between gap-3 text-center text-xs sm:flex-row sm:text-left sm:text-sm text-white">
          <p>
            &copy; {currentYear} {organizationName}. All rights reserved.
          </p>
          <p className="text-white">{tagline}</p>
        </div>
      </div>
    </footer>
  );
}