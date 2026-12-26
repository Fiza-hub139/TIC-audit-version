// src/pages/Workshops.jsx
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Lightbulb,
  Palette,
  PenTool,
  Search,
  Send,
  Server,
  Share2,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';
import logoIcon from '../assets/images/logo/logo-icon.jpeg';
import Button from '../components/Button';
import FAQ from '../components/FAQ';
import ProgramCard from '../components/ProgramCard';
import SectionTitle from '../components/SectionTitle';
import {
  featuredWorkshops,
  workshopBenefits,
  workshopCategories,
  workshopProcess,
  workshopsCTA,
  workshopsFaqs,
  workshopsHeroData,
  workshopsIntroData,
} from '../data/workshopsData';

const ICON_MAP = {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Lightbulb,
  Palette,
  PenTool,
  Search,
  Send,
  Server,
  Share2,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
};

function renderIcon(iconName, className = 'h-5 w-5') {
  const IconComponent = ICON_MAP[iconName] || Compass;
  return <IconComponent className={className} aria-hidden="true" />;
}

export default function Workshops() {
  const categories = Array.isArray(workshopCategories) ? workshopCategories : [];
  const workshops = Array.isArray(featuredWorkshops) ? featuredWorkshops : [];
  const benefits = Array.isArray(workshopBenefits) ? workshopBenefits : [];
  const processSteps = Array.isArray(workshopProcess) ? workshopProcess : [];
  const faqs = Array.isArray(workshopsFaqs) ? workshopsFaqs : [];

  return (
    <div className="w-full overflow-x-clip text-[#3F4143]">
      {/* A. Workshops Hero Section */}
      <section className="border-b border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-8">
            <SectionTitle
              as="h1"
              eyebrow={workshopsHeroData.eyebrow}
              title={workshopsHeroData.heading}
              highlight={workshopsHeroData.highlight}
              subtitle={workshopsHeroData.description}
              alignment="left"
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {workshopsHeroData.primaryCta?.to ? (
                <Button
                  to={workshopsHeroData.primaryCta.to}
                  variant="primary"
                  size="lg"
                  rightIcon={ArrowRight}
                  className="w-full sm:w-auto"
                >
                  {workshopsHeroData.primaryCta.label}
                </Button>
              ) : null}

              {workshopsHeroData.secondaryCta?.to ? (
                <Button
                  to={workshopsHeroData.secondaryCta.to}
                  variant="outlineGreen"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {workshopsHeroData.secondaryCta.label}
                </Button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#159879]/25 bg-[#F5F9F8] p-1.5">
                  <img
                    src={logoIcon}
                    alt="TECH IT COMMUNITY emblem"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#159879]">
                    Session Concepts
                  </p>
                  <p className="text-base font-bold text-[#12658F]">
                    Editable Topic Catalog
                  </p>
                </div>
              </div>

              <p className="mt-4 border-t border-[#F5F9F8] pt-4 text-sm leading-relaxed text-[#3F4143]">
                Listed sessions are proposed workshop concepts—confirm dates,
                formats, fees, and registration directly with TECH IT COMMUNITY.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. Workshops Introduction */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <SectionTitle
                as="h2"
                eyebrow="Overview"
                title={workshopsIntroData.sectionTitle}
                subtitle={workshopsIntroData.subtitle}
                alignment="left"
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3F4143] sm:text-base">
                {workshopsIntroData.introduction}
              </p>
              <p className="border-t border-[#12658F]/10 pt-4 text-sm leading-relaxed text-[#3F4143]">
                {workshopsIntroData.supportingDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Workshop Categories */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Proposed Categories"
            title="Technical Workshop Categories"
            highlight="Workshop Categories"
            subtitle="Editable subject areas for potential sessions across engineering, design, and productivity."
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const topics = Array.isArray(category.topics) ? category.topics : [];

              return (
                <article
                  key={category.id || category.title}
                  className="group flex h-full flex-col rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#12658F]/40 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#12658F]/20 bg-[#F5F9F8] text-[#12658F] transition-colors duration-200 group-hover:bg-[#12658F] group-hover:text-[#FFFFFF]">
                      {renderIcon(category.icon, 'h-5 w-5')}
                    </div>

                    {category.categoryLabel ? (
                      <span className="rounded-full border border-[#159879]/25 bg-[#F5F9F8] px-2.5 py-1 text-xs font-medium text-[#159879]">
                        {category.categoryLabel}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#12658F]">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#3F4143]">
                    {category.description}
                  </p>

                  {topics.length > 0 ? (
                    <ul className="mt-auto flex flex-wrap gap-1.5 border-t border-[#F5F9F8] pt-4">
                      {topics.map((topic) => (
                        <li
                          key={topic}
                          className="rounded-lg bg-[#F5F9F8] px-2.5 py-1 text-xs font-medium text-[#3F4143]"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Featured Workshops */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Sample Concepts"
            title="Featured Workshop Outlines"
            highlight="Workshop Outlines"
            subtitle="Editable concept cards showing target levels, placeholder durations/modes, learning outcomes, and prerequisites."
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workshops.map((workshop) => {
              const prerequisites = Array.isArray(workshop.prerequisites)
                ? workshop.prerequisites
                : [];
              const outcomes = Array.isArray(workshop.learningOutcomes)
                ? workshop.learningOutcomes
                : [];

              return (
                <div key={workshop.id} className="flex h-full flex-col">
                  <ProgramCard
                    title={workshop.title.replace(' (Sample Draft)', '')}
                    image={`/images/ws-${workshop.id}.svg`}
                    description={workshop.description}
                    icon={ICON_MAP[workshop.icon] || Layers}
                    category={workshop.category}
                    level={workshop.level}
                    duration={workshop.duration}
                    mode={workshop.mode}
                    features={outcomes}
                    buttonText="View workshop"
                    to="/contact?topic=technical-workshops"
                    className={prerequisites.length > 0 ? 'rounded-b-none border-b-0' : ''}
                  />

                  {prerequisites.length > 0 ? (
                    <div className="rounded-b-2xl border border-t border-[#12658F]/15 bg-[#F5F9F8] px-6 py-3.5 text-xs text-[#3F4143]">
                      <span className="font-semibold text-[#12658F]">
                        Prerequisites:{' '}
                      </span>
                      <span>{prerequisites.join(' · ')}</span>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Workshop Benefits */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Session Value"
            title="Benefits of Technical Workshops"
            highlight="Technical Workshops"
            subtitle="Practical learning habits encouraged across hands-on community sessions."
            alignment="center"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                key={benefit.id || benefit.title}
                className="group flex h-full flex-col rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#159879]/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#159879]/25 bg-[#F5F9F8] text-[#159879] transition-colors duration-200 group-hover:bg-[#159879] group-hover:text-[#FFFFFF]">
                  {renderIcon(benefit.icon, 'h-5 w-5')}
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#12658F]">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#3F4143]">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. Workshop Participation Process */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Participation"
            title="How Workshop Inquiries Work"
            highlight="Work"
            subtitle="A clear five-step overview without guaranteed seats or fixed dates."
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((item) => (
              <li
                key={item.step || item.title}
                className="flex h-full flex-col rounded-2xl border border-[#12658F]/15 glass p-5 shadow-sm transition-all duration-200 hover:border-[#12658F]/40 hover:bg-[#FFFFFF] hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#12658F] text-sm font-bold text-[#FFFFFF]">
                    {item.step}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#159879]">
                    {renderIcon(item.icon, 'h-4 w-4')}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#12658F]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#3F4143]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* G. Frequently Asked Questions */}
      <FAQ
        title="Workshops FAQ"
        subtitle="Answers covering proposed sessions, prerequisites, formats, and confirmation needs."
        faqs={faqs}
        variant="subtle"
      />

      {/* H. Final Call to Action */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#12658F]/15 banner px-6 py-10 text-center text-[#FFFFFF] shadow-sm sm:px-12 sm:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              TECH IT COMMUNITY
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              {workshopsCTA.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white sm:text-base">
              {workshopsCTA.description}
            </p>

            <div className="mt-7 flex justify-center">
              <Button
                to={workshopsCTA.to}
                variant="secondary"
                size="lg"
                rightIcon={ArrowRight}
                className="w-full sm:w-auto"
              >
                {workshopsCTA.buttonText}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}