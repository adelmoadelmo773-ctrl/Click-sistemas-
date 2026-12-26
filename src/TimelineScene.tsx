import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {inter} from './fonts';
import {theme} from './theme';

const Marker = ({
  time,
  label,
  delayInFrames,
  lost,
  accent,
}: {
  readonly time: string;
  readonly label: string;
  readonly delayInFrames: number;
  readonly lost: boolean;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - delayInFrames;
  const color = lost ? theme.warn : accent;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 28,
        opacity: interpolate(local, [0, 0.4 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        translate: interpolate(local, [0, 0.7 * fps], ['-30px 0px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div
        style={{
          flexShrink: 0,
          marginTop: 10,
          width: 30,
          height: 30,
          borderRadius: '50%',
          backgroundColor: color,
          boxShadow: `0 0 0 10px ${color}22`,
          scale: interpolate(local, [0.1 * fps, 0.6 * fps], [0.3, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({damping: 12}),
            output: 'perceptual-scale',
          }),
        }}
      />
      <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
        <div style={{fontSize: 36, fontWeight: 700, color}}>{time}</div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 500,
            lineHeight: 1.3,
            color: lost ? theme.muted : theme.text,
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

const TimelineSceneInner = ({
  title,
  t1,
  l1,
  t2,
  l2,
  t3,
  l3,
  t4,
  l4,
  lostStep,
  accent,
}: {
  readonly title: string;
  readonly t1: string;
  readonly l1: string;
  readonly t2: string;
  readonly l2: string;
  readonly t3: string;
  readonly l3: string;
  readonly t4: string;
  readonly l4: string;
  readonly lostStep: number;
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
          gap: 48,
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

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 40,
            borderLeft: `4px solid ${theme.border}`,
            paddingLeft: 34,
            marginLeft: 14,
          }}
        >
          <Marker time={t1} label={l1} delayInFrames={0.5 * fps} lost={lostStep === 1} accent={accent} />
          <Marker time={t2} label={l2} delayInFrames={1.1 * fps} lost={lostStep === 2} accent={accent} />
          <Marker time={t3} label={l3} delayInFrames={1.7 * fps} lost={lostStep === 3} accent={accent} />
          <Marker time={t4} label={l4} delayInFrames={2.3 * fps} lost={lostStep === 4} accent={accent} />
        </div>
      </div>
    </>
  );
};

export const TimelineScene = Interactive.create({
  Component: TimelineSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    title: {type: 'string', default: '', description: 'Title'},
    t1: {type: 'string', default: '', description: 'Step 1 time'},
    l1: {type: 'string', default: '', description: 'Step 1 label'},
    t2: {type: 'string', default: '', description: 'Step 2 time'},
    l2: {type: 'string', default: '', description: 'Step 2 label'},
    t3: {type: 'string', default: '', description: 'Step 3 time'},
    l3: {type: 'string', default: '', description: 'Step 3 label'},
    t4: {type: 'string', default: '', description: 'Step 4 time'},
    l4: {type: 'string', default: '', description: 'Step 4 label'},
    lostStep: {
      type: 'number',
      default: 0,
      min: 0,
      max: 4,
      step: 1,
      integer: true,
      hiddenFromList: false,
      description: 'Step marked as lost (0 = none)',
    },
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
