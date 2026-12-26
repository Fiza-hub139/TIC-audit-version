// src/pages/Internships.jsx
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Compass,
  FileSearch,
  FileText,
  FolderKanban,
  Globe,
  Layers,
  Layout,
  MessageSquare,
  Palette,
  PenTool,
  Search,
  Send,
  Server,
  Share2,
  TrendingUp,
  Users,
} from 'lucide-react';
import logoIcon from '../assets/images/logo/logo-icon.jpeg';
import Button from '../components/Button';
import DetailDialog from '../components/DetailDialog';
import FAQ from '../components/FAQ';
import SectionTitle from '../components/SectionTitle';
import {
  internshipBenefits,
  internshipDepartments,
  internshipEligibility,
  internshipFaqs,
  internshipProcess,
  internshipsCTA,
  internshipsHeroData,
  internshipsIntroData,
} from '../data/internshipsData';

const ICON_MAP = {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Compass,
  FileSearch,
  FileText,
  FolderKanban,
  Globe,
  Layers,
  Layout,
  MessageSquare,
  Palette,
  PenTool,
  Search,
  Send,
  Server,
  Share2,
  TrendingUp,
  Users,
};

function renderIcon(iconName, className = 'h-5 w-5') {
  const IconComponent = ICON_MAP[iconName] || Compass;
  return <IconComponent className={className} aria-hidden="true" />;
}

export default function Internships() {
  const benefits = Array.isArray(internshipBenefits) ? internshipBenefits : [];
  const departments = Array.isArray(internshipDepartments)
    ? internshipDepartments
    : [];
  const eligibilityCriteria = Array.isArray(internshipEligibility?.criteria)
    ? internshipEligibility.criteria
    : [];
  const eligibilityPreparation = Array.isArray(internshipEligibility?.preparation)
    ? internshipEligibility.preparation
    : [];
  const processSteps = Array.isArray(internshipProcess) ? internshipProcess : [];
  const faqs = Array.isArray(internshipFaqs) ? internshipFaqs : [];

  return (
    <div className="w-full overflow-x-clip text-[#3F4143]">
      {/* A. Internships Hero Section */}
      <section className="border-b border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-8">
            <SectionTitle
              as="h1"
              eyebrow={internshipsHeroData.eyebrow}
              title={internshipsHeroData.heading}
              highlight={internshipsHeroData.highlight}
              subtitle={internshipsHeroData.description}
              alignment="left"
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {internshipsHeroData.primaryCta?.to ? (
                <Button
                  to={internshipsHeroData.primaryCta.to}
                  variant="primary"
                  size="lg"
                  rightIcon={ArrowRight}
                  className="w-full sm:w-auto"
                >
                  {internshipsHeroData.primaryCta.label}
                </Button>
              ) : null}

              {internshipsHeroData.secondaryCta?.to ? (
                <Button
                  to={internshipsHeroData.secondaryCta.to}
                  variant="outlineGreen"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {internshipsHeroData.secondaryCta.label}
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
                    Cohort Status
                  </p>
                  <p className="text-base font-bold text-[#12658F]">
                    Proposed Pathways Only
                  </p>
                </div>
              </div>

              <p className="mt-4 border-t border-[#F5F9F8] pt-4 text-sm leading-relaxed text-[#3F4143]">
                Tracks below illustrate potential learning areas rather than active
                vacancies, fixed durations, or guaranteed stipends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. Internship Introduction */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <SectionTitle
                as="h2"
                eyebrow="Overview"
                title={internshipsIntroData.sectionTitle}
                subtitle={internshipsIntroData.subtitle}
                alignment="left"
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3F4143] sm:text-base">
                {internshipsIntroData.introduction}
              </p>
              <p className="border-t border-[#12658F]/10 pt-4 text-sm leading-relaxed text-[#3F4143]">
                {internshipsIntroData.supportingDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Internship Benefits */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Potential Outcomes"
            title="What Internships Aim to Support"
            highlight="Support"
            subtitle="Editable learning outcomes representing possible areas of growth—not guaranteed results."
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

      {/* D. Internship Departments */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Proposed Tracks"
            title="Internship Department Categories"
            highlight="Department Categories"
            subtitle="Illustrative categories for future planning. Confirm active openings directly with TECH IT COMMUNITY."
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {departments.map((dept) => {
              const skills = Array.isArray(dept.skills) ? dept.skills : [];

              return (
                <article key={dept.id} className="glass lift reveal group flex h-full flex-col overflow-hidden rounded-3xl border">
                  <img src={`/images/intern-${dept.id}.svg`} alt="" width="640" height="360" loading="lazy" className="aspect-video w-full object-cover" />
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <p className="text-xs font-semibold text-[#159879]">TECH IT COMMUNITY, {dept.categoryLabel}</p>
                    <h3 className="text-lg">{dept.title}</h3>
                    <p className="text-sm">{dept.description}</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {skills.map((skill) => <li key={skill} className="rounded-full bg-[#12658F]/10 px-2.5 py-1 text-xs">{skill}</li>)}
                    </ul>
                    <div className="mt-auto">
                      <DetailDialog label="View details" title={dept.title} description={dept.description} image={`/images/intern-${dept.id}.svg`} items={skills} to="/contact?topic=internship-opportunities" action="Ask about applying" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Eligibility Section */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Baseline Guidance"
            title={internshipEligibility.heading}
            subtitle={internshipEligibility.description}
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#12658F]">
                General Eligibility Criteria
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#3F4143]">
                {eligibilityCriteria.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#159879]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-[#159879]/20 glass p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#159879]">
                Skills &amp; Preparation Notes
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#3F4143]">
                {eligibilityPreparation.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Compass
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#12658F]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* F. Application Process */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Process"
            title="How Applications Are Reviewed"
            highlight="Reviewed"
            subtitle="Editable step-by-step overview without fixed review timelines or selection guarantees."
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
        title="Internship Questions"
        subtitle="Key clarifications regarding proposed tracks, policies, and confirmation requirements."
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
              {internshipsCTA.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white sm:text-base">
              {internshipsCTA.description}
            </p>

            <div className="mt-7 flex justify-center">
              <Button
                to={internshipsCTA.to}
                variant="secondary"
                size="lg"
                rightIcon={ArrowRight}
                className="w-full sm:w-auto"
              >
                {internshipsCTA.buttonText}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}