// src/pages/Consultation.jsx
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Lightbulb,
  MessageSquare,
  Search,
  Send,
  Users,
  Wrench,
} from 'lucide-react';
import Button from '../components/Button';
import FAQ from '../components/FAQ';
import SectionTitle from '../components/SectionTitle';
import {
  consultationBenefits,
  consultationCTA,
  consultationFaqs,
  consultationHeroData,
  consultationIntroData,
  consultationProcess,
  consultationServices,
} from '../data/consultationData';

const ICON_MAP = {
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Lightbulb,
  MessageSquare,
  Search,
  Send,
  Users,
  Wrench,
};

function renderIcon(iconName, className = 'h-5 w-5') {
  const IconComponent = ICON_MAP[iconName] || Compass;
  return <IconComponent className={className} aria-hidden="true" />;
}

export default function Consultation() {
  const services = Array.isArray(consultationServices) ? consultationServices : [];
  const benefits = Array.isArray(consultationBenefits) ? consultationBenefits : [];
  const processSteps = Array.isArray(consultationProcess) ? consultationProcess : [];
  const faqs = Array.isArray(consultationFaqs) ? consultationFaqs : [];

  return (
    <div className="w-full overflow-x-clip text-[#3F4143]">
      {/* A. Consultation Hero Section */}
      <section className="border-b border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-8">
            <SectionTitle
              as="h1"
              eyebrow={consultationHeroData.eyebrow}
              title={consultationHeroData.heading}
              highlight={consultationHeroData.highlight}
              subtitle={consultationHeroData.description}
              alignment="left"
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {consultationHeroData.primaryCta?.to ? (
                <Button
                  to={consultationHeroData.primaryCta.to}
                  variant="primary"
                  size="lg"
                  rightIcon={ArrowRight}
                  className="w-full sm:w-auto"
                >
                  {consultationHeroData.primaryCta.label}
                </Button>
              ) : null}

              {consultationHeroData.secondaryCta?.to ? (
                <Button
                  to={consultationHeroData.secondaryCta.to}
                  variant="outlineGreen"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {consultationHeroData.secondaryCta.label}
                </Button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#159879]/25 bg-[#F5F9F8] text-[#159879]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#159879]">
                    Advisory Scope
                  </p>
                  <p className="text-base font-bold text-[#12658F]">
                    Proposed Guidance Tracks
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-[#F5F9F8] pt-4 text-sm text-[#3F4143]">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#12658F]" aria-hidden="true" />
                  <span>Architecture &amp; scoping reviews</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#159879]" aria-hidden="true" />
                  <span>UI/UX and workflow feedback</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#12658F]" aria-hidden="true" />
                  <span>Editable intake — confirm terms on /contact</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* B. Consultation Introduction */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <SectionTitle
                as="h2"
                eyebrow="Overview"
                title={consultationIntroData.sectionTitle}
                subtitle={consultationIntroData.subtitle}
                alignment="left"
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3F4143] sm:text-base">
                {consultationIntroData.introduction}
              </p>
              <p className="border-t border-[#12658F]/10 pt-4 text-sm leading-relaxed text-[#3F4143]">
                {consultationIntroData.supportingDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Consultation Services */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Proposed Categories"
            title="Consultation Areas We Can Discuss"
            highlight="Consultation Areas"
            subtitle="Editable categories outlining where structured guidance may support students and project teams."
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const features = Array.isArray(service.features) ? service.features : [];

              return (
                <article
                  key={service.id || service.title}
                  className="group flex h-full flex-col rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#12658F]/40 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#12658F]/20 bg-[#F5F9F8] text-[#12658F] transition-colors duration-200 group-hover:bg-[#12658F] group-hover:text-[#FFFFFF]">
                    {renderIcon(service.icon, 'h-6 w-6')}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#12658F]">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#3F4143]">
                    {service.description}
                  </p>

                  {features.length > 0 ? (
                    <ul className="mt-4 space-y-2 border-t border-[#F5F9F8] pt-4 text-sm text-[#3F4143]">
                      {features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#159879]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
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

      {/* D. Consultation Benefits */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="Value"
            title="Why Request Project Consultation"
            highlight="Project Consultation"
            subtitle="Practical outcomes focused on clarity, planning, and repeatable engineering habits."
            alignment="center"
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                key={benefit.id || benefit.title}
                className="flex h-full flex-col rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:border-[#159879]/50 hover:bg-[#FFFFFF] hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#159879]/25 bg-[#FFFFFF] text-[#159879]">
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

      {/* E. Consultation Process */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            as="h2"
            eyebrow="How It Works"
            title="Step-by-Step Consultation Flow"
            highlight="Consultation Flow"
            subtitle="A transparent sequence from initial inquiry to organized project guidance."
            alignment="left"
            className="mb-10 sm:mb-12"
          />

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <li
                key={item.step || item.title}
                className="flex h-full flex-col rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm transition-all duration-200 hover:border-[#12658F]/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#12658F] text-sm font-bold text-[#FFFFFF]">
                    {item.step}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F9F8] text-[#159879]">
                    {renderIcon(item.icon, 'h-5 w-5')}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#12658F]">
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

      {/* F. Frequently Asked Questions */}
      <FAQ
        title="Consultation Questions"
        subtitle="Common questions about how project consultation inquiries are structured."
        faqs={faqs}
        variant="default"
      />

      {/* G. Final Call to Action */}
      <section className="bg-white/30 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#12658F]/15 banner px-6 py-10 text-center text-[#FFFFFF] shadow-sm sm:px-12 sm:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              TECH IT COMMUNITY
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              {consultationCTA.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white sm:text-base">
              {consultationCTA.description}
            </p>

            <div className="mt-7 flex justify-center">
              <Button
                to={consultationCTA.to}
                variant="secondary"
                size="lg"
                rightIcon={ArrowRight}
                className="w-full sm:w-auto"
              >
                {consultationCTA.buttonText}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}