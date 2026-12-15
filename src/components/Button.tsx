import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type SharedProps = {
  children: ReactNode;
  variant?: 'primary' | 'dark';
  showArrow?: boolean;
  className?: string;
};

type Props = SharedProps & (
  | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: never })
);

export default function Button({ children, variant = 'primary', showArrow = true, className = '', ...props }: Props) {
  const classes = `button button--${variant} ${className}`;
  const content = <>{children}{showArrow && <ArrowUpRight size={18} />}</>;

  if ('href' in props && props.href) {
    return <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>{content}</a>;
  }

  return <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>{content}</button>;
}
