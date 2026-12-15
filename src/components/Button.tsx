import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'dark';
  showArrow?: boolean;
};

export default function Button({ children, variant = 'primary', showArrow = true, className = '', ...props }: Props) {
  return (
    <button className={`button button--${variant} ${className}`} {...props}>
      {children}{showArrow && <ArrowUpRight size={18} />}
    </button>
  );
}