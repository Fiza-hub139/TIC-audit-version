// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Cpu,
  FolderKanban,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Lightbulb,
  Network,
  PenTool,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';
import Button from '../components/Button';
import ProgramCard from '../components/ProgramCard';
import SectionTitle from '../components/SectionTitle';
import {
  aboutFocusAreasData,
  aboutIntroData,
  aboutWhyChooseUsData,
} from '../data/aboutData';
import {
  consultationBenefits,
  consultationHeroData,
  consultationIntroData,
} from '../data/consultationData';
import {
  internshipBenefits,
  internshipsHeroData,
  internshipsIntroData,
} from '../data/internshipsData';
import {
  featuredPrograms,
  programsIntroData,
} from '../data/programsData';
import {
  featuredWorkshops,
  workshopsHeroData,
  workshopsIntroData,
} from '../data/workshopsData';

const ICON_MAP = {
  BookOpen,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Cpu,
  FolderKanban,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Lightbulb,
  Network,
  PenTool,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
};

function renderIcon(iconName, className = 'h-5 w-5') {
  const IconComponent = ICON_MAP[iconName] || Compass;
  return <IconComponent className={className} aria-hidden="true" />;
}

export default function Home() {
  const focusAreas = Array.isArray(aboutFocusAreasData) ? aboutFocusAreasData : [];
  const whyChooseFeatures = Array.isArray(aboutWhyChooseUsData?.features)
    ? aboutWhyChooseUsData.features
    : [];
  const highlightedPrograms = Array.isArray(featuredPrograms)
    ? featuredPrograms.slice(0, 3)
    : [];
  const highlightedInternships = Array.isArray(internshipBenefits)
    ? internshipBenefits.slice(0, 4)
    : [];
  const highlightedWorkshops = Array.isArray(featuredWorkshops)
    ? featuredWorkshops.slice(0, 3)
    : [];
  const highlightedConsultationBenefits = Array.isArray(consultationBenefits)
    ? consultationBenefits.slice(0, 3)
    : [];

  return (
    <div className="w-full overflow-x-clip text-[#3F4143]">
      {/* A. Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-3 text-sm font-bold text-[#159879]">TECH IT COMMUNITY</p>
            <h1 className="text-4xl sm:text-6xl">Empowering Through Skills</h1>
            <p className="mt-5 text-lg">{aboutIntroData.mission}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/programs" variant="primary" size="lg" rightIcon={ArrowRight}>Explore courses</Button>
              <Button to="/internships" variant="outline" size="lg">View internships</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4" aria-hidden="true">
            <img src="/images/course-frontend-development.svg" alt="" className="col-span-2 aspect-video rounded-3xl object-cover shadow-2xl" />
            <img src="/images/intern-backend-development.svg" alt="" className="aspect-video rounded-2xl object-cover shadow-xl" />
            <img src="/images/course-ui-ux-design-fundamentals.svg" alt="" className="aspect-video rounded-2xl object-cover shadow-xl" />
          </div>
        </div>
      </section>

      {/* B. Organization Introduction */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <SectionTitle
                as="h2"
                eyebrow="About TECH IT COMMUNITY"
                title={aboutIntroData.sectionTitle}
                subtitle={aboutIntroData.subtitle}
                alignment="left"
              />
              <p className="mt-6 text-sm leading-relaxed text-[#3F4143] sm:text-base">
                {aboutIntroData.introduction}
              </p>
              <div className="mt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12658F] transition-colors duration-200 hover:text-[#159879] focus:outline-none focus-visible:underline"
                >
                  <span>Learn more about us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#159879]">
                Vision
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3F4143] sm:text-base">
                {aboutIntroData.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Our Core Services */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Core Services"
            title="Six Pillars of Community Support"
            highlight="Community Support"
            subtitle="Structured learning, practical exposure, and collaborative guidance across our main focus areas."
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
                      aria-label={`Explore ${area.title}`}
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

      {/* D. Featured Learning Programs */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              as="h2"
              eyebrow={programsIntroData.subtitle}
              title={programsIntroData.sectionTitle}
              subtitle={programsIntroData.subtitle}
              alignment="left"
            />
            <Button
              to="/programs"
              variant="outline"
              size="md"
              rightIcon={ArrowRight}
              className="w-full shrink-0 sm:w-auto"
            >
              Explore Programs
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {highlightedPrograms.map((program) => (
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
                buttonText="Explore Program"
                to={program.to || '/programs'}
                featured={Boolean(program.featured)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* E. Why Choose TECH IT COMMUNITY */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Approach"
            title={aboutWhyChooseUsData.heading}
            subtitle={aboutWhyChooseUsData.description}
            alignment="center"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {whyChooseFeatures.map((feature) => (
              <article
                key={feature.id || feature.title}
                className="flex h-full items-start gap-4 rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:border-[#159879]/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F9F8] text-[#159879]">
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

      {/* F. Internship Opportunities */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <SectionTitle
                as="h2"
                eyebrow={internshipsHeroData.eyebrow}
                title={internshipsIntroData.sectionTitle}
                subtitle={internshipsHeroData.description}
                alignment="left"
              />
              <div className="mt-6">
                <Button
                  to="/internships"
                  variant="secondary"
                  size="lg"
                  rightIcon={ArrowRight}
                  className="w-full sm:w-auto"
                >
                  Explore Internships
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {highlightedInternships.map((benefit) => (
                <article
                  key={benefit.id || benefit.title}
                  className="rounded-2xl border border-[#12658F]/15 glass p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#12658F]">
                    {renderIcon(benefit.icon, 'h-5 w-5')}
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#12658F]">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3F4143]">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G. Technical Workshops */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              as="h2"
              eyebrow={workshopsHeroData.eyebrow}
              title={workshopsIntroData.sectionTitle}
              subtitle={workshopsIntroData.description}
              alignment="left"
            />
            <Button
              to="/workshops"
              variant="outlineGreen"
              size="md"
              rightIcon={ArrowRight}
              className="w-full shrink-0 sm:w-auto"
            >
              Explore Workshops
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {highlightedWorkshops.map((workshop) => (
              <article
                key={workshop.id}
                className="flex h-full flex-col rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#159879]/40 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F9F8] text-[#159879]">
                    {renderIcon(workshop.icon, 'h-5 w-5')}
                  </div>
                  {workshop.level ? (
                    <span className="rounded-full border border-[#12658F]/20 bg-[#F5F9F8] px-2.5 py-1 text-xs font-medium text-[#12658F]">
                      {workshop.level}
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#159879]">
                  {workshop.category}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#12658F]">
                  {workshop.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3F4143]">
                  {workshop.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* H. Project Consultation */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#12658F]/15 bg-[#F5F9F8] p-6 shadow-sm sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <SectionTitle
                  as="h2"
                  eyebrow={consultationHeroData.eyebrow}
                  title={consultationIntroData.sectionTitle}
                  subtitle={consultationIntroData.introduction}
                  alignment="left"
                />
                <div className="mt-6">
                  <Button
                    to="/consultation"
                    variant="primary"
                    size="lg"
                    rightIcon={ArrowRight}
                    className="w-full sm:w-auto"
                  >
                    Explore Consultation
                  </Button>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-6">
                {highlightedConsultationBenefits.map((benefit) => (
                  <div
                    key={benefit.id || benefit.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#12658F]/15 glass p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#159879]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-[#12658F] sm:text-base">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#3F4143]">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. Community CTA Section */}
      <section className="pb-16 pt-2 sm:pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#12658F]/15 banner px-6 py-10 text-center text-[#FFFFFF] shadow-sm sm:px-12 sm:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Empowering Through Skills
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              Build, Learn, and Grow With TECH IT COMMUNITY
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white sm:text-base">
              Connect with our team to ask about current initiatives, workshop topics,
              internships, or project guidance.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                to="/contact"
                variant="secondary"
                size="lg"
                rightIcon={ArrowRight}
                className="w-full sm:w-auto"
              >
                Join Community
              </Button>
              <Button
                to="/contact"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}