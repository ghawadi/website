import { useApp } from '../context/AppContext';
import { Reveal } from './Reveal';
import { SplitText } from './SplitText';

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  titleId?: string;
  align?: 'start' | 'center';
  className?: string;
};

export function SectionHeading({
  label,
  title,
  description,
  titleId,
  align = 'start',
  className = '',
}: SectionHeadingProps) {
  const { lang } = useApp();

  return (
    <div className={`section-heading ${align === 'center' ? 'is-center' : ''} ${className}`}>
      <Reveal>
        <p className="section-label">
          <span className="section-label-line" aria-hidden="true" />
          <span>{label}</span>
        </p>
      </Reveal>
      <SplitText
        key={`${lang}-${title}`}
        as="h2"
        id={titleId}
        text={title}
        className="section-title"
        delay={0.06}
      />
      {description ? (
        <Reveal delay={0.16} className="section-desc-wrap">
          <p className="section-desc">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
