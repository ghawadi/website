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
  /** Scene number for the cinema slate (e.g. "02"). Omit to hide the slate. */
  scene?: string;
};

export function SectionHeading({
  label,
  title,
  description,
  titleId,
  align = 'start',
  className = '',
  scene,
}: SectionHeadingProps) {
  const { lang, t } = useApp();

  return (
    <div className={`section-heading ${align === 'center' ? 'is-center' : ''} ${className}`}>
      <div className="section-heading-top">
        <Reveal>
          <p className="section-label">
            <span className="section-label-line" aria-hidden="true" />
            <span>{label}</span>
          </p>
        </Reveal>
        {scene ? (
          <Reveal delay={0.06}>
            <span className="scene-slate" aria-hidden="true">
              <i className="scene-slate-dot" />
              <span>
                {t.film.scene} {scene}
              </span>
              <em />
              <span>{t.film.take}</span>
            </span>
          </Reveal>
        ) : null}
      </div>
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
