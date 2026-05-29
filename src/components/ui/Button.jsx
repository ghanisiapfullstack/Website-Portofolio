import { forwardRef } from 'react';

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap';

const sizeStyles = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
};

const variantStyles = {
  primary:
    'bg-accent text-white shadow-soft hover:-translate-y-0.5 hover:shadow-lift hover:bg-[#6d28d9] active:translate-y-0',
  outline:
    'border border-hairline text-ink bg-white hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-soft active:translate-y-0',
  ghost:
    'text-ink hover:text-accent hover:bg-accent/5',
};

const Button = forwardRef(function Button(
  {
    as: Tag = 'button',
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...props
  },
  ref
) {
  const classes = [
    baseStyles,
    sizeStyles[size] ?? sizeStyles.md,
    variantStyles[variant] ?? variantStyles.primary,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref} className={classes} {...props}>
      {children}
    </Tag>
  );
});

export default Button;
