// src/pages/Contact.jsx
import { useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import Button from '../components/Button';
import FAQ from '../components/FAQ';
import SectionTitle from '../components/SectionTitle';
import { sendInquiry } from '../lib/sendInquiry';
import {
  contactCTA,
  contactFaqs,
  contactFormData,
  contactHeroData,
  contactInformation,
  contactIntroData,
  contactMethods,
  socialLinks,
} from '../data/contactData';

const ICON_MAP = {
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Users,
};

function renderIcon(iconName, className = 'h-5 w-5') {
  const IconComponent = ICON_MAP[iconName] || Globe;
  return <IconComponent className={className} aria-hidden="true" />;
}

function isValidHttpUrl(url) {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function buildInfoCards(info) {
  if (!info || typeof info !== 'object') return [];

  const entries = [
    { key: 'email', icon: 'Mail', item: info.email },
    { key: 'phone', icon: 'Phone', item: info.phone },
    { key: 'location', icon: 'MapPin', item: info.location },
    { key: 'officeHours', icon: 'Clock', item: info.officeHours },
  ];

  return entries
    .filter(({ item }) => item && item.status !== 'hidden' && item.value)
    .map(({ key, icon, item }) => ({
      key,
      icon,
      label: item.label,
      value: item.value,
      href: item.href || '',
      status: item.status || 'placeholder',
    }));
}

export default function Contact() {
  const formIdBase = useId();

  const [params] = useSearchParams();
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    service: contactFormData.fields.service.options.find((o) => o.value === params.get('topic'))?.value || '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submissionNotice, setSubmissionNotice] = useState(null);
  const [sending, setSending] = useState(false);

  const infoCards = buildInfoCards(contactInformation);
  const methods = Array.isArray(contactMethods) ? contactMethods : [];
  const formFields = contactFormData?.fields || {};
  const serviceOptions = Array.isArray(formFields.service?.options)
    ? formFields.service.options
    : [];
  const faqs = Array.isArray(contactFaqs) ? contactFaqs : [];
  const activeSocials = Array.isArray(socialLinks)
    ? socialLinks.filter((item) => item && item.enabled && isValidHttpUrl(item.url))
    : [];

  const handleFieldChange = (fieldName) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [fieldName]: nextValue }));
    setErrors((prev) => {
      if (!prev[fieldName]) return prev;
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
    if (submissionNotice) {
      setSubmissionNotice(null);
    }
  };

  const validateForm = () => {
    const validation = contactFormData?.validation || {};
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = validation.requiredField || 'This field is required.';
    }

    if (!values.email.trim()) {
      nextErrors.email = validation.requiredField || 'This field is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = validation.invalidEmail || 'Please enter a valid email address.';
    }

    if (!values.subject.trim()) {
      nextErrors.subject = validation.requiredField || 'This field is required.';
    }

    if (!values.service) {
      nextErrors.service = validation.serviceRequired || 'Please select a topic before submitting.';
    }

    if (!values.message.trim()) {
      nextErrors.message = validation.requiredField || 'This field is required.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message =
        validation.messageTooShort || 'Please include a short message so the team has context.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmissionNotice(null);
      return;
    }

    if (sending || event.currentTarget.elements.website.value) return;
    // No backend ships with this project. Set VITE_CONTACT_ENDPOINT to enable sending.
    setErrors({});
    setSending(true);
    const result = await sendInquiry(values);
    setSending(false);
    setSubmissionNotice(result);
    if (result.ok) setValues({ name: '', email: '', subject: '', service: '', message: '' });
  };

  const scrollToForm = (event) => {
    const formElement = document.getElementById(`${formIdBase}-form`);
    if (formElement) {
      event.preventDefault();
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full overflow-x-clip text-[#3F4143]">
      {/* A. Contact Hero Section */}
      <section className="border-b border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionTitle
              as="h1"
              eyebrow={contactHeroData.eyebrow}
              title={contactHeroData.heading}
              highlight={contactHeroData.highlight}
              subtitle={contactHeroData.description}
              alignment="left"
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {contactHeroData.primaryCta?.to ? (
                <Button
                  to={contactHeroData.primaryCta.to}
                  variant="primary"
                  size="lg"
                  rightIcon={ArrowRight}
                  onClick={scrollToForm}
                  className="w-full sm:w-auto"
                >
                  {contactHeroData.primaryCta.label}
                </Button>
              ) : null}

              {contactHeroData.secondaryCta?.to ? (
                <Button
                  to={contactHeroData.secondaryCta.to}
                  variant="outlineGreen"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {contactHeroData.secondaryCta.label}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* B. Contact Introduction */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <SectionTitle
                as="h2"
                eyebrow="Communication"
                title={contactIntroData.sectionTitle}
                subtitle={contactIntroData.subtitle}
                alignment="left"
              />
            </div>

            <div className="space-y-3 rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3F4143] sm:text-base">
                {contactIntroData.introduction}
              </p>
              <p className="border-t border-[#12658F]/10 pt-3 text-xs leading-relaxed text-[#3F4143] sm:text-sm">
                {contactIntroData.supportingDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Contact Information Cards & E. Contact Form */}
      <section className="border-y border-[#12658F]/10 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          {/* Contact Information & Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="text-xl font-bold text-[#12658F] sm:text-2xl">
                Contact Details
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3F4143]">
                Placeholder entries below indicate fields awaiting verified organization details.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {infoCards.map((card) => (
                <article
                  key={card.key}
                  className="rounded-2xl border border-[#12658F]/15 glass p-5 shadow-sm"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F9F8] text-[#12658F]">
                      {renderIcon(card.icon, 'h-5 w-5')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#12658F]">
                          {card.label}
                        </h3>
                        {card.status !== 'verified' ? (
                          <span className="rounded-full bg-[#F5F9F8] px-2 py-0.5 text-[11px] font-medium text-[#159879]">
                            Editable
                          </span>
                        ) : null}
                      </div>

                      {card.href && card.status === 'verified' ? (
                        <a
                          href={card.href}
                          className="mt-1 block break-all text-sm text-[#3F4143] hover:text-[#12658F] focus:outline-none focus-visible:underline"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="mt-1 break-words text-sm text-[#3F4143]">
                          {card.value}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {methods.length > 0 ? (
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#159879]">
                  Contact Channels
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {methods.map((method) => (
                    <article
                      key={method.id || method.title}
                      className="rounded-2xl border border-[#12658F]/15 glass p-4 shadow-sm"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F9F8] text-[#159879]">
                          {renderIcon(method.icon, 'h-4 w-4')}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-bold text-[#12658F]">
                            {method.title}
                          </h4>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#3F4143]">
                            {method.description}
                          </p>
                          {method.isAvailable && method.link ? (
                            <Button
                              to={method.link}
                              variant="text"
                              size="sm"
                              rightIcon={ArrowRight}
                              className="mt-2"
                            >
                              {method.value || 'Learn more'}
                            </Button>
                          ) : (
                            <p className="mt-1.5 text-xs font-medium text-[#3F4143]">
                              {method.value}
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : null}

            {/* F. Social Media Links (only rendered when enabled with valid URLs) */}
            {activeSocials.length > 0 ? (
              <div className="pt-2">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#12658F]">
                  Official Social Channels
                </h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {activeSocials.map((social) => (
                    <a
                      key={social.id || social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#12658F]/20 bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#12658F] transition-colors duration-200 hover:border-[#159879] hover:bg-[#159879] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F]"
                    >
                      {renderIcon(social.icon, 'h-4 w-4')}
                      <span>{social.platform}</span>
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div
              id={`${formIdBase}-form`}
              className="rounded-2xl border border-[#12658F]/15 glass p-6 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-bold text-[#12658F]">
                {contactFormData.heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3F4143]">
                {contactFormData.description}
              </p>

              {submissionNotice ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-[#12658F]/25 bg-[#F5F9F8] p-4 text-sm text-[#3F4143]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#159879]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#12658F]">
                      {submissionNotice.title}
                    </p>
                    <p className="mt-0.5">{submissionNotice.message}</p>
                  </div>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${formIdBase}-name`}
                      className="block text-sm font-semibold text-[#3F4143]"
                    >
                      {formFields.name?.label || 'Full Name'}
                    </label>
                    <input
                      id={`${formIdBase}-name`}
                      name="name"
                      maxLength={100}
                      type="text"
                      value={values.name}
                      onChange={handleFieldChange('name')}
                      placeholder={formFields.name?.placeholder || ''}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? `${formIdBase}-name-error` : undefined}
                      className="mt-1.5 w-full rounded-xl border border-[#12658F]/25 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#3F4143] transition-colors focus:border-[#12658F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F]"
                    />
                    {errors.name ? (
                      <p
                        id={`${formIdBase}-name-error`}
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#3F4143]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 text-[#159879]" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formIdBase}-email`}
                      className="block text-sm font-semibold text-[#3F4143]"
                    >
                      {formFields.email?.label || 'Email Address'}
                    </label>
                    <input
                      id={`${formIdBase}-email`}
                      name="email"
                      maxLength={254}
                      type="email"
                      value={values.email}
                      onChange={handleFieldChange('email')}
                      placeholder={formFields.email?.placeholder || ''}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? `${formIdBase}-email-error` : undefined}
                      className="mt-1.5 w-full rounded-xl border border-[#12658F]/25 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#3F4143] transition-colors focus:border-[#12658F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F]"
                    />
                    {errors.email ? (
                      <p
                        id={`${formIdBase}-email-error`}
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#3F4143]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 text-[#159879]" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${formIdBase}-subject`}
                      className="block text-sm font-semibold text-[#3F4143]"
                    >
                      {formFields.subject?.label || 'Subject'}
                    </label>
                    <input
                      id={`${formIdBase}-subject`}
                      name="subject"
                      maxLength={150}
                      type="text"
                      value={values.subject}
                      onChange={handleFieldChange('subject')}
                      placeholder={formFields.subject?.placeholder || ''}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? `${formIdBase}-subject-error` : undefined
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#12658F]/25 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#3F4143] transition-colors focus:border-[#12658F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F]"
                    />
                    {errors.subject ? (
                      <p
                        id={`${formIdBase}-subject-error`}
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#3F4143]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 text-[#159879]" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formIdBase}-service`}
                      className="block text-sm font-semibold text-[#3F4143]"
                    >
                      {formFields.service?.label || 'Topic / Service'}
                    </label>
                    <select
                      id={`${formIdBase}-service`}
                      name="service"
                      value={values.service}
                      onChange={handleFieldChange('service')}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={
                        errors.service ? `${formIdBase}-service-error` : undefined
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#12658F]/25 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#3F4143] transition-colors focus:border-[#12658F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F]"
                    >
                      <option value="">
                        {formFields.service?.placeholder || 'Select a topic'}
                      </option>
                      {serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.service ? (
                      <p
                        id={`${formIdBase}-service-error`}
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#3F4143]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 text-[#159879]" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${formIdBase}-message`}
                    className="block text-sm font-semibold text-[#3F4143]"
                  >
                    {formFields.message?.label || 'Message'}
                  </label>
                  <textarea
                    id={`${formIdBase}-message`}
                    name="message"
                      maxLength={2000}
                    rows={5}
                    value={values.message}
                    onChange={handleFieldChange('message')}
                    placeholder={formFields.message?.placeholder || ''}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? `${formIdBase}-message-error` : undefined}
                    className="mt-1.5 w-full rounded-xl border border-[#12658F]/25 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#3F4143] transition-colors focus:border-[#12658F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12658F]"
                  />
                  {errors.message ? (
                    <p
                      id={`${formIdBase}-message-error`}
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#3F4143]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 text-[#159879]" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  leftIcon={Send}
                  loading={sending}
                  className="w-full sm:w-auto"
                >
                  {contactFormData.submitLabel || 'Submit Inquiry'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* G. Frequently Asked Questions */}
      <FAQ
        title="Contact Questions"
        subtitle="Answers about reaching TECH IT COMMUNITY and navigating available routes."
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
              {contactCTA.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white sm:text-base">
              {contactCTA.description}
            </p>

            <div className="mt-7 flex justify-center">
              <Button
                to={contactCTA.to}
                variant="secondary"
                size="lg"
                rightIcon={ArrowRight}
                className="w-full sm:w-auto"
              >
                {contactCTA.buttonText}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}