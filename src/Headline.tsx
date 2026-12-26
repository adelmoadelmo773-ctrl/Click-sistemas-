import type React from 'react';
import {Interactive} from 'remotion';

const HeadlineInner = ({
  children,
  style,
}: {
  readonly children: React.ReactNode;
  readonly style: React.CSSProperties;
}) => (
  <h1
    style={{
      margin: 0,
      lineHeight: 1.05,
      letterSpacing: '-0.03em',
      ...style,
    }}
  >
    {children}
  </h1>
);

export const Headline = Interactive.create({
  Component: HeadlineInner,
  layout: 'none',
  schema: {
    ...Interactive.textSchema,
    ...Interactive.childrenSchema,
  },
});
