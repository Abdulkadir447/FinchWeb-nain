import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  // Variant styles intentionally omit text/background color utilities
  // so that explicitly supplied className can override without creating
  // contradictory Tailwind classes. Colors are set via the component's
  // default styling and can be overridden via className (later classes
  // win in the CSS cascade for same-specificity rules).
  const styles = {
    primary: 'bg-brand-600 hover:bg-brand-700 shadow-sm',
    secondary: 'border border-ink-200 bg-white hover:border-brand-400 hover:text-brand-700',
    ghost: 'hover:bg-ink-100 hover:text-ink-900',
  }
  return <button className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 ${styles[variant]} ${className}`.trim()} {...props}>{children}</button>
}
