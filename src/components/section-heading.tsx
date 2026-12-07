import type { ReactNode } from 'react';
import { MotionReveal } from './motion-reveal';

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function SectionHeading({ id, eyebrow, title, description, children }: SectionHeadingProps) {
  return <MotionReveal className="section-heading"><div><span className="eyebrow" dir="ltr">{eyebrow}</span><h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div>{children}</MotionReveal>;
}
