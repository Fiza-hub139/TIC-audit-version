// src/pages/About.jsx
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  Lightbulb,
  Network,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';
import logoIcon from '../assets/images/logo/logo-icon.jpeg';
import Button from '../components/Button';
import TeamSection from '../components/TeamSection';
import SectionTitle from '../components/SectionTitle';
import {
  aboutCtaData,
  aboutFocusAreasData,
  aboutHeroData,
  aboutIntroData,
  aboutValuesData,
  aboutWhyChooseUsData,
} from '../data/aboutData';

const ICON_MAP = {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  Lightbulb,
  Network,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
};

function renderIcon(iconName, className = 'h-5 w-5') {
  const IconComponent = ICON_MAP[iconName] || Compass;
  return <IconComponent className={className} aria-hidden="true" />;
}

export default function About() {
  const focusAreas = Array.isArray(aboutFocusAreasData) ? aboutFocusAreasData : [];
  const coreValues = Array.isArray(aboutValuesData) ? aboutValuesData : [];
  const whyChooseFeatures = Array.isArray(aboutWhyChooseUsData?.features)
    ? aboutWhyChooseUsData.features
    : [];

  return (
    <div className="w-full overflow-x-clip text-[#3F4143]">
      {/* A. About Hero Section */}
      <section className="border-b border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-8">
            <SectionTitle
              as="h1"
              eyebrow={aboutHeroData.eyebrow}
              title={aboutHeroData.heading}
              highlight={aboutHeroData.highlight}
              subtitle={aboutHeroData.description}
              alignment="left"
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {aboutHeroData.primaryCta?.to ? (
                <Button
                  to={aboutHeroData.primaryCta.to}
                  variant="primary"
                  size="lg"
                  rightIcon={ArrowRight}
                  className="w-full sm:w-auto"
                >
                  {aboutHeroData.primaryCta.label}
                </Button>
              ) : null}

              {aboutHeroData.secondaryCta?.to ? (
                <Button
                  to={aboutHeroData.secondaryCta.to}
                  variant="outlineGreen"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {aboutHeroData.secondaryCta.label}
                </Button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#12658F]/15 bg-[#F5F9F8] p-1.5">
                  <img
                    src={logoIcon}
                    alt="TECH IT COMMUNITY mark"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#159879]">
                    Organization Identity
                  </p>
                  <p className="mt-1 text-base font-bold text-[#12658F]">
                    TECH IT COMMUNITY
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-[#F5F9F8] pt-4 text-sm leading-relaxed text-[#3F4143]">
                Structured learning tracks, workshops, internships, and consultation
                pathways built around clear fundamentals.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Organization Introduction */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-6">
              <SectionTitle
                as="h2"
                eyebrow="Overview"
                title={aboutIntroData.sectionTitle}
                subtitle={aboutIntroData.subtitle}
                alignment="left"
              />
              <p className="mt-6 text-base leading-relaxed text-[#3F4143]">
                {aboutIntroData.introduction}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
              <article className="rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm">
                <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-[#12658F]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#12658F]" aria-hidden="true" />
                  <span>Mission</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#3F4143] sm:text-base">
                  {aboutIntroData.mission}
                </p>
              </article>

              <article className="rounded-2xl border border-[#159879]/20 glass p-6 shadow-sm">
                <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-[#159879]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#159879]" aria-hidden="true" />
                  <span>Vision</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#3F4143] sm:text-base">
                  {aboutIntroData.vision}
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* C. Our Core Values */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Core Values"
            title="Principles That Guide Our Community"
            highlight="Principles"
            subtitle="Shared habits that shape how learners, mentors, and collaborators work together."
            alignment="center"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value) => (
              <article
                key={value.id || value.title}
                className="group flex h-full flex-col rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#159879]/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#159879]/20 bg-[#F5F9F8] text-[#159879] transition-colors duration-200 group-hover:bg-[#159879] group-hover:text-[#FFFFFF]">
                  {renderIcon(value.icon, 'h-5 w-5')}
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#12658F]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3F4143]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Our Focus Areas */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Focus Areas"
            title="How We Support Skill Development"
            highlight="Skill Development"
            subtitle="Explore the primary pathways connecting education, practice, and community support."
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area) => (
              <article
                key={area.id || area.title}
                className="group flex h-full flex-col rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#12658F]/40 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#12658F]/20 bg-[#F5F9F8] text-[#12658F] transition-colors duration-200 group-hover:bg-[#12658F] group-hover:text-[#FFFFFF]">
                  {renderIcon(area.icon, 'h-6 w-6')}
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#12658F]">
                  {area.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#3F4143]">
                  {area.description}
                </p>

                {area.to ? (
                  <div className="mt-auto pt-5">
                    <Link
                      to={area.to}
                      aria-label={`Learn more about ${area.title}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#159879] transition-colors duration-200 hover:text-[#12658F] focus:outline-none focus-visible:underline"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Why Choose Us */}
      <section className="border-t border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Approach"
            title={aboutWhyChooseUsData.heading}
            subtitle={aboutWhyChooseUsData.description}
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {whyChooseFeatures.map((feature) => (
              <article
                key={feature.id || feature.title}
                className="flex h-full items-start gap-4 rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:border-[#159879]/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F9F8] text-[#12658F]">
                  {renderIcon(feature.icon, 'h-5 w-5')}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#12658F] sm:text-lg">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3F4143]">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />

      {/* F. Call to Action */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#12658F]/15 banner px-6 py-10 text-center text-[#FFFFFF] shadow-sm sm:px-12 sm:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              TECH IT COMMUNITY
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              {aboutCtaData.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white sm:text-base">
              {aboutCtaData.description}
            </p>

            <div className="mt-7 flex justify-center">
              <Button
                to={aboutCtaData.to}
                variant="secondary"
                size="lg"
                rightIcon={ArrowRight}
                className="w-full sm:w-auto"
              >
                {aboutCtaData.buttonText}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}