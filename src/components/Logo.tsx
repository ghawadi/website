import type { MouseEvent as ReactMouseEvent } from 'react';
import logoMark from '../../brand/logo-mark.svg';
import { scrollToTop } from '../lib/smoothScroll';

type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className = '' }: LogoMarkProps) {
  return <img src={logoMark} alt="" className={`logo-mark ${className}`} draggable={false} aria-hidden="true" />;
}

type BrandProps = {
  className?: string;
  label: string;
  onClick?: () => void;
};

/** Brand lockup for header, menu and footer: mark + Ghawadi + غوادي. */
export function Brand({ className = '', label, onClick }: BrandProps) {
  const handleClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (onClick) {
      onClick();
      return;
    }
    scrollToTop();
  };

  return (
    <a href="#top" className={`brand ${className}`} aria-label={label} onClick={handleClick} dir="ltr">
      <span className="brand-mark">
        <LogoMark />
      </span>
      <span className="brand-word">
        <span className="brand-name">Ghawadi</span>
        <span className="brand-native" lang="ar">
          غوادي
        </span>
      </span>
    </a>
  );
}
