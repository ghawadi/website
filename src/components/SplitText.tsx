import type { ElementType } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { stripMarkers, tokenize } from '../lib/text';

type SplitTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  id?: string;
  /** Stagger between words, in seconds. */
  stagger?: number;
};

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * Masked, word-by-word heading reveal. Accented phrases are wrapped in *asterisks*
 * in the copy dictionary and render with the brand gradient.
 *
 * The viewport trigger lives on the unclipped wrapper; the individual words sit
 * inside overflow-hidden masks, so triggering them directly would never fire.
 */
export function SplitText({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  id,
  stagger = 0.045,
}: SplitTextProps) {
  const reduce = useReducedMotion();
  const lines = text.split('\n');
  let wordIndex = 0;

  const wordVariants: Variants = {
    hidden: reduce ? { opacity: 1 } : { y: '118%', rotate: 3, opacity: 0 },
    visible: (index: number) => ({
      y: '0%',
      rotate: 0,
      opacity: 1,
      transition: {
        delay: reduce ? 0 : delay + index * stagger,
        duration: reduce ? 0 : 0.9,
        ease: EASE_OUT,
      },
    }),
  };

  return (
    <Tag id={id} className={`split-text ${className}`} aria-label={stripMarkers(text).replace(/\n/g, ' ')}>
      <motion.span
        className="split-text-inner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {lines.map((line, lineIndex) => {
          const tokens = tokenize(line);
          return (
            <span className="split-line" key={lineIndex} aria-hidden="true">
              {tokens.map((token, tokenIndex) => {
                const currentIndex = wordIndex;
                wordIndex += 1;
                return (
                  <span key={`${tokenIndex}-${token.text}`}>
                    <span className="split-word-mask">
                      <motion.span
                        className={`split-word ${token.accent ? 'grad-text' : ''}`}
                        custom={currentIndex}
                        variants={wordVariants}
                      >
                        {token.text}
                      </motion.span>
                    </span>
                    {tokenIndex < tokens.length - 1 ? ' ' : null}
                  </span>
                );
              })}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}
