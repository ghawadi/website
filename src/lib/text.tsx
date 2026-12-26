import type { ReactNode } from 'react';

export type Segment = { text: string; accent: boolean };

export type WordToken = {
  text: string;
  accent: boolean;
  /** True when this is the first word of a new explicit line. */
  breakBefore: boolean;
};

/** Splits copy marked with *accent* into plain and accented segments. */
export function parseSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  const pattern = /\*([^*]+)\*/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > cursor) {
      segments.push({ text: input.slice(cursor, match.index), accent: false });
    }
    segments.push({ text: match[1], accent: true });
    cursor = match.index + match[0].length;
  }

  if (cursor < input.length) {
    segments.push({ text: input.slice(cursor), accent: false });
  }

  return segments;
}

/** Converts *accent* markup into word tokens for staggered animations. */
export function tokenize(input: string): WordToken[] {
  const tokens: WordToken[] = [];
  const lines = input.split('\n');

  lines.forEach((line, lineIndex) => {
    let firstInLine = true;
    for (const segment of parseSegments(line)) {
      const words = segment.text.split(/\s+/).filter(Boolean);
      for (const word of words) {
        tokens.push({
          text: word,
          accent: segment.accent,
          breakBefore: lineIndex > 0 && firstInLine,
        });
        firstInLine = false;
      }
    }
  });

  return tokens;
}

/** Removes the lightweight *accent* markers for aria labels and metadata. */
export function stripMarkers(input: string): string {
  return input.replace(/\*/g, '');
}

/** Renders inline copy with accented phrases, preserving explicit line breaks. */
export function renderRich(input: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const lines = input.split('\n');

  lines.forEach((line, lineIndex) => {
    if (lineIndex > 0) nodes.push(<br key={`br-${lineIndex}`} />);
    parseSegments(line).forEach((segment, segmentIndex) => {
      if (segment.accent) {
        nodes.push(
          <span key={`${lineIndex}-${segmentIndex}`} className="grad-text">
            {segment.text}
          </span>,
        );
      } else {
        nodes.push(<span key={`${lineIndex}-${segmentIndex}`}>{segment.text}</span>);
      }
    });
  });

  return nodes;
}
