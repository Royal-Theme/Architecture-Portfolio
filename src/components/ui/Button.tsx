import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-sans font-medium tracking-widest uppercase text-xs transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400';

  const variants = {
    primary:
      'bg-stone-900 text-cream-50 hover:bg-stone-800 dark:bg-cream-50 dark:text-stone-900 dark:hover:bg-cream-200',
    outline:
      'border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-cream-50 dark:border-stone-300 dark:text-stone-100 dark:hover:bg-stone-100 dark:hover:text-stone-900',
    ghost:
      'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100',
    gold: 'bg-gold-600 text-white hover:bg-gold-700 dark:bg-gold-500 dark:hover:bg-gold-600',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-8 py-3.5',
    lg: 'px-10 py-4 text-xs',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
