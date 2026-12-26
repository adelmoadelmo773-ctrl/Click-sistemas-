import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {inter} from './fonts';
import {theme} from './theme';

const Stage = ({
  label,
  widthPct,
  delayInFrames,
  accent,
}: {
  readonly label: string;
  readonly widthPct: number;
  readonly delayInFrames: number;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - delayInFrames;

  return (
    <div
      style={{
        alignSelf: 'center',
        width: `${widthPct}%`,
        padding: '30px 36px',
        borderRadius: 20,
        backgroundColor: theme.surface,
        border: `2px solid ${accent}55`,
        fontFamily: inter,
        fontSize: 44,
        fontWeight: 700,
        color: theme.text,
        textAlign: 'center',
        opacity: interpolate(local, [0, 0.45 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        scale: interpolate(local, [0, 0.8 * fps], [0.86, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          output: 'perceptual-scale',
        }),
      }}
    >
      {label}
    </div>
  );
};

const FunnelSceneInner = ({
  title,
  s1,
  s2,
  s3,
  s4,
  accent,
}: {
  readonly title: string;
  readonly s1: string;
  readonly s2: string;
  readonly s3: string;
  readonly s4: string;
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
          justifyContent: 'center',
          gap: 52,
          padding: theme.padding,
          fontFamily: inter,
        }}
      >
        <Interactive.Div
          name="Title"
          style={{
            fontSize: 58,
            fontWeight: 700,
            lineHeight: 1.25,
            color: theme.text,
            opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {title}
        </Interactive.Div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
          <Stage label={s1} widthPct={100} delayInFrames={0.5 * fps} accent={accent} />
          <Stage label={s2} widthPct={86} delayInFrames={1 * fps} accent={accent} />
          <Stage label={s3} widthPct={72} delayInFrames={1.5 * fps} accent={accent} />
          <Stage label={s4} widthPct={58} delayInFrames={2 * fps} accent={accent} />
        </div>
      </div>
    </>
  );
};

export const FunnelScene = Interactive.create({
  Component: FunnelSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    title: {type: 'string', default: '', description: 'Title'},
    s1: {type: 'string', default: '', description: 'Stage 1'},
    s2: {type: 'string', default: '', description: 'Stage 2'},
    s3: {type: 'string', default: '', description: 'Stage 3'},
    s4: {type: 'string', default: '', description: 'Stage 4'},
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
