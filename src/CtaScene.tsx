import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {Headline} from './Headline';
import {inter} from './fonts';
import {theme} from './theme';

const CtaSceneInner = ({
  closing,
  cta,
  accent,
}: {
  readonly closing: string;
  readonly cta: string;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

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
          gap: 56,
          padding: theme.padding,
          textAlign: 'center',
          fontFamily: inter,
        }}
      >
        <Headline
          name="Closing line"
          style={{
            fontFamily: inter,
            fontSize: 86,
            fontWeight: 800,
            color: theme.text,
            opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            scale: interpolate(frame, [0, 1.1 * fps], [0.9, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              output: 'perceptual-scale',
            }),
          }}
        >
          {closing}
        </Headline>

        <Interactive.Div
          name="CTA"
          style={{
            fontSize: 44,
            fontWeight: 700,
            color: theme.bg,
            backgroundColor: accent,
            padding: '30px 56px',
            borderRadius: 999,
            lineHeight: 1.25,
            opacity: interpolate(frame, [0.7 * fps, 1.3 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0.7 * fps, 1.5 * fps], ['0px 34px', '0px 0px'], {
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

export const CtaScene = Interactive.create({
  Component: CtaSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    closing: {type: 'string', default: '', description: 'Closing line'},
    cta: {type: 'string', default: '', description: 'Call to action'},
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
