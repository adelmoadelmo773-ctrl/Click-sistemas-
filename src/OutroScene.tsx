import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {Headline} from './Headline';
import {inter} from './fonts';
import {useLayout} from './layout';

const OutroSceneInner = ({
  title,
  cta,
  accent,
}: {
  readonly title: string;
  readonly cta: string;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {scale, padding} = useLayout();

  return (
    <>
      <Backdrop accent={accent} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 56 * scale,
          padding,
          textAlign: 'center',
        }}
      >
        <Headline
          name="Outro title"
          style={{
            fontFamily: inter,
            fontSize: 132 * scale,
            fontWeight: 800,
            color: '#ffffff',
            opacity: interpolate(frame, [0, 0.7 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            scale: interpolate(frame, [0, 1.2 * fps], [0.88, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              output: 'perceptual-scale',
            }),
          }}
        >
          {title}
        </Headline>

        <Interactive.Div
          name="CTA"
          style={{
            fontFamily: inter,
            fontSize: 44 * scale,
            fontWeight: 600,
            letterSpacing: '0.04em',
            color: '#0b0f1a',
            backgroundColor: accent,
            padding: `${30 * scale}px ${64 * scale}px`,
            borderRadius: 999,
            opacity: interpolate(frame, [0.6 * fps, 1.3 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0.6 * fps, 1.5 * fps], ['0px 36px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {cta}
        </Interactive.Div>
      </div>
    </>
  );
};

export const OutroScene = Interactive.create({
  Component: OutroSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    title: {type: 'string', default: '', description: 'Title'},
    cta: {type: 'string', default: '', description: 'Call to action'},
    accent: {type: 'color', default: '#4ade80', description: 'Accent color'},
  },
});
