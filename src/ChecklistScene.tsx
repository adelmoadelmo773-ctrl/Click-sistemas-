import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {inter} from './fonts';
import {theme} from './theme';

const Row = ({
  n,
  text,
  delayInFrames,
  accent,
}: {
  readonly n: string;
  readonly text: string;
  readonly delayInFrames: number;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - delayInFrames;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 26,
        padding: 34,
        borderRadius: 24,
        backgroundColor: theme.surface,
        border: `2px solid ${theme.border}`,
        opacity: interpolate(local, [0, 0.45 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        translate: interpolate(local, [0, 0.8 * fps], ['0px 40px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: 68,
          height: 68,
          borderRadius: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 34,
          fontWeight: 800,
          color: theme.bg,
          backgroundColor: accent,
          scale: interpolate(local, [0.2 * fps, 0.8 * fps], [0.3, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({damping: 12}),
            output: 'perceptual-scale',
          }),
        }}
      >
        {n}
      </div>
      <div style={{fontSize: 42, fontWeight: 500, lineHeight: 1.35, color: theme.text}}>{text}</div>
    </div>
  );
};

const ChecklistSceneInner = ({
  title,
  i1,
  i2,
  i3,
  accent,
}: {
  readonly title: string;
  readonly i1: string;
  readonly i2: string;
  readonly i3: string;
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
          gap: 46,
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

        <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
          <Row n="1" text={i1} delayInFrames={0.5 * fps} accent={accent} />
          <Row n="2" text={i2} delayInFrames={1.2 * fps} accent={accent} />
          <Row n="3" text={i3} delayInFrames={1.9 * fps} accent={accent} />
        </div>
      </div>
    </>
  );
};

export const ChecklistScene = Interactive.create({
  Component: ChecklistSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    title: {type: 'string', default: '', description: 'Title'},
    i1: {type: 'string', default: '', description: 'Item 1'},
    i2: {type: 'string', default: '', description: 'Item 2'},
    i3: {type: 'string', default: '', description: 'Item 3'},
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
