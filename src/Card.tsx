import type React from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {inter} from './fonts';
import {useLayout} from './layout';

const CardInner = ({
  index,
  heading,
  body,
  accent,
  delayInFrames,
  style,
}: {
  readonly index: string;
  readonly heading: string;
  readonly body: string;
  readonly accent: string;
  readonly delayInFrames: number;
  readonly style?: React.CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {portrait, scale} = useLayout();
  const local = frame - delayInFrames;

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        // Stacked cards in portrait read better with the badge beside the text.
        flexDirection: portrait ? 'row' : 'column',
        alignItems: portrait ? 'flex-start' : 'stretch',
        gap: 28 * scale,
        padding: (portrait ? 44 : 56) * scale,
        borderRadius: 32 * scale,
        backgroundColor: '#141a2b',
        border: `2px solid #222b45`,
        fontFamily: inter,
        opacity: interpolate(local, [0, 0.5 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        translate: interpolate(local, [0, 0.9 * fps], ['0px 70px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        ...style,
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: 86 * scale,
          height: 86 * scale,
          borderRadius: 24 * scale,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 42 * scale,
          fontWeight: 800,
          color: '#0b0f1a',
          backgroundColor: accent,
          scale: interpolate(local, [0.1 * fps, 0.8 * fps], [0.4, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({damping: 12}),
            output: 'perceptual-scale',
          }),
        }}
      >
        {index}
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 14 * scale}}>
        <div
          style={{
            fontSize: (portrait ? 50 : 56) * scale,
            fontWeight: 700,
            color: '#ffffff',
            lineHeight: 1.15,
          }}
        >
          {heading}
        </div>
        <div
          style={{
            fontSize: (portrait ? 34 : 36) * scale,
            fontWeight: 400,
            color: '#8e99b5',
            lineHeight: 1.45,
          }}
        >
          {body}
        </div>
      </div>
    </div>
  );
};

export const Card = Interactive.create({
  Component: CardInner,
  layout: 'none',
  schema: {
    ...Interactive.backgroundSchema,
    ...Interactive.borderRadiusSchema,
    index: {type: 'string', default: '1', description: 'Badge'},
    heading: {type: 'string', default: '', description: 'Heading'},
    body: {type: 'string', default: '', description: 'Body'},
    accent: {type: 'color', default: '#4ade80', description: 'Accent color'},
    delayInFrames: {
      type: 'number',
      default: 0,
      min: 0,
      max: 120,
      step: 1,
      integer: true,
      hiddenFromList: false,
      description: 'Entrance delay (frames)',
    },
  },
});
