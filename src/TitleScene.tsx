import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {Headline} from './Headline';
import {inter} from './fonts';
import {useLayout} from './layout';

const TitleSceneInner = ({
  eyebrow,
  title,
  subtitle,
  accent,
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {portrait, scale, padding} = useLayout();

  return (
    <>
      <Backdrop accent={accent} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding,
          fontFamily: inter,
        }}
      >
        <Interactive.Div
          name="Eyebrow"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20 * scale,
            fontSize: 40 * scale,
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: accent,
            marginBottom: 44 * scale,
            opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0, 0.8 * fps], ['-40px 0px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <div
            style={{
              width: 76 * scale,
              height: 6 * scale,
              borderRadius: 3,
              backgroundColor: accent,
            }}
          />
          {eyebrow}
        </Interactive.Div>

        <Headline
          name="Title"
          style={{
            fontFamily: inter,
            fontSize: 164 * scale,
            fontWeight: 800,
            color: '#ffffff',
            maxWidth: portrait ? undefined : 1480,
            opacity: interpolate(frame, [0.2 * fps, 1 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0.2 * fps, 1.2 * fps], ['0px 70px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {title}
        </Headline>

        <Interactive.Div
          name="Subtitle"
          style={{
            marginTop: 48 * scale,
            fontSize: 52 * scale,
            fontWeight: 400,
            lineHeight: 1.4,
            color: '#9aa4bf',
            maxWidth: portrait ? undefined : 1180,
            opacity: interpolate(frame, [0.6 * fps, 1.4 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0.6 * fps, 1.6 * fps], ['0px 44px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {subtitle}
        </Interactive.Div>
      </div>
    </>
  );
};

export const TitleScene = Interactive.create({
  Component: TitleSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    eyebrow: {type: 'string', default: '', description: 'Eyebrow'},
    title: {type: 'string', default: '', description: 'Title'},
    subtitle: {type: 'string', default: '', description: 'Subtitle'},
    accent: {type: 'color', default: '#4ade80', description: 'Accent color'},
  },
});
