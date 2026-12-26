// src/components/ProgramCard.jsx
import React, { useId } from 'react';
import { CheckCircle2, Clock, Layers, Wifi } from 'lucide-react';
import DetailDialog from './DetailDialog';

function renderCardIcon(Icon) {
  if (!Icon) return <Layers className="h-6 w-6" aria-hidden="true" />;

  if (React.isValidElement(Icon)) {
    return React.cloneElement(Icon, {
      className: `h-6 w-6 ${Icon.props.className || ''}`.trim(),
      'aria-hidden': true,
    });
  }

  const IconComponent = Icon;
  return <IconComponent className="h-6 w-6" aria-hidden="true" />;
}

export default function ProgramCard({
  title = 'Program Title',
  description = '',
  icon,
  category = '',
  duration = '',
  level = '',
  mode = '',
  features = [],
  buttonText = 'Explore Program',
  to = '/programs',
  className = '',
  featured = false,
  image,
}) {
  const headingId = useId();
  if (duration.startsWith('[')) duration = '';
  if (mode.startsWith('[')) mode = '';
  const normalizedFeatures = Array.isArray(features)
    ? features.filter((item) => typeof item === 'string' && item.trim().length > 0)
    : [];

  const hasMetadata = Boolean(duration || level || mode);

  return (
    <article
      aria-labelledby={headingId}
      className={[
        'group glass lift reveal relative flex h-full flex-col overflow-hidden rounded-3xl p-6',
        featured
          ? 'border-2 border-[#159879] shadow-md hover:-translate-y-0.5 hover:shadow-lg'
          : 'border border-[#12658F]/15 shadow-sm hover:-translate-y-0.5 hover:border-[#12658F]/40 hover:shadow-md',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {image ? (
        <div className="-mx-6 -mt-6 mb-5 overflow-hidden bg-[#F5F9F8]">
          <img src={image} alt="" width="640" height="360" loading="lazy" className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
      ) : null}
      {/* Top Row: Icon Container & Category / Featured Badge */}
      <div className="flex items-start justify-between gap-3">
        <div
          className={[
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200',
            featured
              ? 'border-[#159879]/25 bg-[#F5F9F8] text-[#159879] group-hover:bg-[#159879] group-hover:text-[#FFFFFF]'
              : 'border-[#12658F]/20 bg-[#F5F9F8] text-[#12658F] group-hover:bg-[#12658F] group-hover:text-[#FFFFFF]',
          ].join(' ')}
        >
          {renderCardIcon(icon)}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {featured ? (
            <span className="inline-flex items-center rounded-full bg-[#159879] px-2.5 py-1 text-xs font-semibold tracking-wide text-[#FFFFFF]">
              Featured
            </span>
          ) : null}
          {category ? (
            <span className="inline-flex items-center rounded-full border border-[#12658F]/20 bg-[#F5F9F8] px-2.5 py-1 text-xs font-medium text-[#12658F]">
              {category}
            </span>
          ) : null}
        </div>
      </div>

      {/* Title & Description */}
      <div className="mt-5 space-y-2.5">
        <h3
          id={headingId}
          className="text-lg font-bold leading-snug tracking-tight text-[#12658F] sm:text-xl"
        >
          {title}
        </h3>
        {description ? (
          <p className="text-sm leading-relaxed text-[#3F4143] break-words">
            {description}
          </p>
        ) : null}
      </div>

      {/* Metadata Pills: Duration, Level, Mode */}
      {hasMetadata ? (
        <dl className="mt-4 flex flex-wrap gap-2 text-xs text-[#3F4143]">
          {duration ? (
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F9F8] px-2.5 py-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#12658F]" aria-hidden="true" />
              <dt className="sr-only">Duration</dt>
              <dd className="font-medium">{duration}</dd>
            </div>
          ) : null}
          {level ? (
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F9F8] px-2.5 py-1.5">
              <Layers className="h-3.5 w-3.5 shrink-0 text-[#159879]" aria-hidden="true" />
              <dt className="sr-only">Level</dt>
              <dd className="font-medium">{level}</dd>
            </div>
          ) : null}
          {mode ? (
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F9F8] px-2.5 py-1.5">
              <Wifi className="h-3.5 w-3.5 shrink-0 text-[#12658F]" aria-hidden="true" />
              <dt className="sr-only">Delivery mode</dt>
              <dd className="font-medium">{mode}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}

      {/* Features List */}
      {normalizedFeatures.length > 0 ? (
        <ul className="mt-5 space-y-2 border-t border-[#F5F9F8] pt-4 text-sm text-[#3F4143]">
          {normalizedFeatures.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#159879]"
                aria-hidden="true"
              />
              <span className="leading-snug break-words">{feature}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {/* Action Footer */}
      <div className="mt-auto pt-6">
        <DetailDialog label={buttonText} title={title} description={description} image={image} items={normalizedFeatures} to={to} action="Ask to join" />
      </div>
    </article>
  );
}