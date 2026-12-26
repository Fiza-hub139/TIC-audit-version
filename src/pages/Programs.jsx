// src/pages/Programs.jsx
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  FolderKanban,
  Globe,
  Laptop,
  Layers,
  Layout,
  Lightbulb,
  Palette,
  PenTool,
  Route,
  Search,
  Server,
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
  featuredPrograms,
  learningCategories,
  learningProcess,
  mentorshipBenefits,
  programsCTA,
  programsFaqs,
  programsHeroData,
  programsIntroData,
} from '../data/programsData';

const ICON_MAP = {
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  FolderKanban,
  Globe,
  Laptop,
  Layers,
  Layout,
  Lightbulb,
  Palette,
  PenTool,
  Route,
  Search,
  Server,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
};

function renderIcon(iconName, className = 'h-5 w-5') {
  const IconComponent = ICON_MAP[iconName] || Compass;
  return <IconComponent className={className} aria-hidden="true" />;
}

export default function Programs() {
  const categories = Array.isArray(learningCategories) ? learningCategories : [];
  const programs = Array.isArray(featuredPrograms) ? featuredPrograms : [];
  const benefits = Array.isArray(mentorshipBenefits) ? mentorshipBenefits : [];
  const processSteps = Array.isArray(learningProcess) ? learningProcess : [];
  const faqs = Array.isArray(programsFaqs) ? programsFaqs : [];

  return (
    <div className="w-full overflow-x-clip text-[#3F4143]">
      {/* A. Programs Hero Section */}
      <section className="border-b border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-8">
            <SectionTitle
              as="h1"
              eyebrow={programsHeroData.eyebrow}
              title={programsHeroData.heading}
              highlight={programsHeroData.highlight}
              subtitle={programsHeroData.description}
              alignment="left"
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {programsHeroData.primaryCta?.to ? (
                <Button
                  to={programsHeroData.primaryCta.to}
                  variant="primary"
                  size="lg"
                  rightIcon={ArrowRight}
                  className="w-full sm:w-auto"
                >
                  {programsHeroData.primaryCta.label}
                </Button>
              ) : null}

              {programsHeroData.secondaryCta?.to ? (
                <Button
                  to={programsHeroData.secondaryCta.to}
                  variant="outlineGreen"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {programsHeroData.secondaryCta.label}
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
                    Draft Outlines
                  </p>
                  <p className="text-base font-bold text-[#12658F]">
                    Editable Learning Tracks
                  </p>
                </div>
              </div>

              <p className="mt-4 border-t border-[#F5F9F8] pt-4 text-sm leading-relaxed text-[#3F4143]">
                Listed tracks are proposed outlines for planning—confirm active
                cohorts, schedules, and availability through official channels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. Learning Introduction */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <SectionTitle
                as="h2"
                eyebrow="Curriculum Approach"
                title={programsIntroData.sectionTitle}
                subtitle={programsIntroData.subtitle}
                alignment="left"
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3F4143] sm:text-base">
                {programsIntroData.introduction}
              </p>
              <p className="border-t border-[#12658F]/10 pt-4 text-sm leading-relaxed text-[#3F4143]">
                {programsIntroData.supportingDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Learning Categories */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Proposed Tracks"
            title="Learning Categories"
            highlight="Categories"
            subtitle="Editable subject areas spanning foundations, engineering workflows, and design basics."
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const skills = Array.isArray(category.skills) ? category.skills : [];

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

                  {skills.length > 0 ? (
                    <ul className="mt-auto flex flex-wrap gap-1.5 border-t border-[#F5F9F8] pt-4">
                      {skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-lg bg-[#F5F9F8] px-2.5 py-1 text-xs font-medium text-[#3F4143]"
                        >
                          {skill}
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

      {/* D. Featured Learning Programs */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Proposed courses"
            title="Featured Learning Programs"
            highlight="Learning Programs"
            subtitle="Topics and levels for each course. Schedules are not yet confirmed."
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard
                key={program.id}
                title={program.title.replace(' (Sample Draft)', '')}
                image={`/images/course-${program.id}.svg`}
                description={program.description}
                icon={ICON_MAP[program.icon] || Layers}
                category={program.category}
                level={program.level}
                duration={program.duration}
                mode={program.mode}
                features={program.learningOutcomes}
                buttonText="View course"
                to="/contact?topic=learning-mentorship"
                featured={Boolean(program.featured)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* E. Mentorship Benefits */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Mentorship Value"
            title="Why Structured Guidance Matters"
            highlight="Structured Guidance"
            subtitle="Core learning habits emphasized across TECH IT COMMUNITY mentorship initiatives."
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

      {/* F. Learning Process */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Journey"
            title="Step-by-Step Learning Process"
            highlight="Learning Process"
            subtitle="A practical progression from exploring subjects to refining real builds."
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
        title="Programs & Mentorship FAQ"
        subtitle="Answers covering proposed tracks, prerequisites, formats, and inquiries."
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
              {programsCTA.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white sm:text-base">
              {programsCTA.description}
            </p>

            <div className="mt-7 flex justify-center">
              <Button
                to={programsCTA.to}
                variant="secondary"
                size="lg"
                rightIcon={ArrowRight}
                className="w-full sm:w-auto"
              >
                {programsCTA.buttonText}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}