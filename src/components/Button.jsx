// src/components/Button.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-[#12658F] text-white border border-[#12658F] hover:bg-[#159879] hover:border-[#159879] focus-visible:ring-[#12658F] shadow-sm',
  secondary:
    'bg-[#159879] text-white border border-[#159879] hover:bg-[#12658F] hover:border-[#12658F] focus-visible:ring-[#12658F] shadow-sm',
  outline:
    'bg-white text-[#12658F] border border-[#12658F] hover:bg-[#12658F] hover:text-white focus-visible:ring-[#12658F] shadow-sm',
  outlineGreen:
    'bg-white text-[#12658F] border border-[#12658F] hover:bg-[#12658F] hover:text-white focus-visible:ring-[#12658F] shadow-sm',
  ghost:
    'bg-transparent text-[#3F4143] border border-transparent hover:bg-[#F5F9F8] hover:text-[#12658F] focus-visible:ring-[#12658F]',
  text:
    'bg-transparent text-[#12658F] border border-transparent hover:text-[#159879] focus-visible:ring-[#12658F] px-1 py-0.5 shadow-none hover:shadow-none',
};

const SIZE_CLASSES = {
  sm: 'text-xs sm:text-sm px-3.5 py-2 gap-1.5 rounded-full',
  md: 'text-sm sm:text-base px-5 py-2.5 gap-2 rounded-full',
  lg: 'text-base sm:text-lg px-6 py-3.5 gap-2.5 rounded-full',
};

const ICON_SIZE_CLASSES = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center font-medium tracking-tight select-none transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] hover:-translate-y-0.5 active:scale-[0.98]';

const DISABLED_CLASSES =
  'opacity-55 cursor-not-allowed pointer-events-none shadow-none hover:shadow-none active:scale-100';

function renderIcon(icon, sizeClass) {
  if (!icon) return null;

  if (React.isValidElement(icon)) {
    return React.cloneElement(icon, {
      className: `${sizeClass} shrink-0 ${icon.props.className || ''}`.trim(),
      'aria-hidden': true,
    });
  }

  const IconComponent = icon;
  return <IconComponent className={`${sizeClass} shrink-0`} aria-hidden="true" />;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  to,
  href,
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  ariaLabel,
  target,
  rel,
  ...rest
}) {
  const isInactive = disabled || loading;

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const iconSizeClass = ICON_SIZE_CLASSES[size] || ICON_SIZE_CLASSES.md;
  const widthClass = fullWidth ? 'w-full' : 'w-auto';

  const combinedClassName = [
    BASE_CLASSES,
    variant === 'text' ? 'rounded-md' : sizeClass,
    variantClass,
    widthClass,
    isInactive ? DISABLED_CLASSES : 'cursor-pointer',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleBlockedClick = (event) => {
    if (isInactive) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (onClick) {
      onClick(event);
    }
  };

  const content = (
    <>
      {loading ? (
        <Loader2 className={`${iconSizeClass} shrink-0 animate-spin`} aria-hidden="true" />
      ) : (
        renderIcon(leftIcon, iconSizeClass)
      )}
      {children ? <span>{children}</span> : null}
      {!loading ? renderIcon(rightIcon, iconSizeClass) : null}
    </>
  );

  const accessibilityProps = {
    'aria-label': ariaLabel,
    'aria-busy': loading || undefined,
    'aria-disabled': isInactive || undefined,
  };

  if (to) {
    return (
      <Link
        to={to}
        onClick={handleBlockedClick}
        className={combinedClassName}
        tabIndex={isInactive ? -1 : undefined}
        {...accessibilityProps}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    const resolvedTarget = target || '_blank';
    const resolvedRel =
      rel || (resolvedTarget === '_blank' ? 'noopener noreferrer' : undefined);

    return (
      <a
        href={isInactive ? undefined : href}
        target={resolvedTarget}
        rel={resolvedRel}
        onClick={handleBlockedClick}
        className={combinedClassName}
        tabIndex={isInactive ? -1 : undefined}
        {...accessibilityProps}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={isInactive}
      onClick={onClick}
      className={combinedClassName}
      {...accessibilityProps}
      {...rest}
    >
      {content}
    </button>
  );
}