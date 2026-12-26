// src/components/SectionTitle.jsx

const ALIGNMENT_STYLES = {
  left: {
    wrapper: 'text-left items-start',
    subtitle: 'mr-auto',
    accent: 'justify-start',
  },
  center: {
    wrapper: 'text-center items-center mx-auto',
    subtitle: 'mx-auto',
    accent: 'justify-center',
  },
  right: {
    wrapper: 'text-right items-end ml-auto',
    subtitle: 'ml-auto',
    accent: 'justify-end',
  },
};

const VARIANT_STYLES = {
  default: {
    eyebrow: 'text-[#159879]',
    eyebrowBar: 'bg-[#159879]',
    heading: 'text-[#12658F]',
    highlight: 'text-[#159879]',
    subtitle: 'text-[#3F4143]',
    barLeft: 'bg-[#12658F]',
    barRight: 'bg-[#159879]',
  },
  dark: {
    eyebrow: 'text-[#159879]',
    eyebrowBar: 'bg-[#159879]',
    heading: 'text-[#FFFFFF]',
    highlight: 'text-[#159879]',
    subtitle: 'text-white',
    barLeft: 'bg-[#FFFFFF]',
    barRight: 'bg-[#159879]',
  },
  surface: {
    eyebrow: 'text-[#159879]',
    eyebrowBar: 'bg-[#159879]',
    heading: 'text-[#12658F]',
    highlight: 'text-[#159879]',
    subtitle: 'text-[#3F4143]',
    barLeft: 'bg-[#12658F]',
    barRight: 'bg-[#159879]',
  },
};

const ALLOWED_HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

function renderHighlightedTitle(title, highlight, highlightClassName) {
  if (!title) return null;
  if (!highlight || typeof highlight !== 'string') return title;

  const trimmedHighlight = highlight.trim();
  if (!trimmedHighlight) return title;

  const matchIndex = title.indexOf(trimmedHighlight);
  if (matchIndex === -1) return title;

  const before = title.slice(0, matchIndex);
  const matched = title.slice(matchIndex, matchIndex + trimmedHighlight.length);
  const after = title.slice(matchIndex + trimmedHighlight.length);

  return (
    <>
      {before}
      <span className={highlightClassName}>{matched}</span>
      {after}
    </>
  );
}

export default function SectionTitle({
  eyebrow = '',
  title = '',
  highlight = '',
  subtitle = '',
  alignment = 'left',
  as = 'h2',
  showAccent = true,
  variant = 'default',
  className = '',
  titleClassName = '',
  subtitleClassName = '',
}) {
  const align = ALIGNMENT_STYLES[alignment] || ALIGNMENT_STYLES.left;
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.default;
  const HeadingTag = ALLOWED_HEADINGS.includes(as) ? as : 'h2';

  if (!eyebrow && !title && !subtitle) {
    return null;
  }

  return (
    <div
      className={`flex max-w-3xl flex-col ${align.wrapper} ${className}`.trim()}
    >
      {eyebrow ? (
        <div className="flex items-center gap-2">
          {alignment !== 'right' ? (
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.eyebrowBar}`}
            />
          ) : null}
          <p
            className={`text-xs font-semibold uppercase tracking-[0.16em] break-words ${styles.eyebrow}`}
          >
            {eyebrow}
          </p>
          {alignment === 'right' ? (
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.eyebrowBar}`}
            />
          ) : null}
        </div>
      ) : null}

      {title ? (
        <HeadingTag
          className={`mt-2.5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl xl:text-[2.65rem] break-words ${styles.heading} ${titleClassName}`.trim()}
        >
          {renderHighlightedTitle(title, highlight, styles.highlight)}
        </HeadingTag>
      ) : null}

      {showAccent ? (
        <div className={`mt-4 flex items-center gap-1.5 ${align.accent}`}>
          <span className={`h-1 w-10 rounded-full ${styles.barLeft}`} />
          <span className={`h-1 w-4 rounded-full ${styles.barRight}`} />
        </div>
      ) : null}

      {subtitle ? (
        <p
          className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base lg:text-lg break-words ${align.subtitle} ${styles.subtitle} ${subtitleClassName}`.trim()}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}