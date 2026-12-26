import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {inter} from './fonts';
import {theme} from './theme';

const Item = ({
  text,
  delayInFrames,
  good,
  accent,
}: {
  readonly text: string;
  readonly delayInFrames: number;
  readonly good: boolean;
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
        gap: 16,
        fontSize: 36,
        fontWeight: 500,
        lineHeight: 1.3,
        color: good ? theme.text : theme.muted,
        opacity: interpolate(local, [0, 0.4 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        translate: interpolate(local, [0, 0.7 * fps], ['0px 24px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <span style={{color: good ? accent : theme.warn, fontWeight: 800, flexShrink: 0}}>
        {good ? '✓' : '✕'}
      </span>
      {text}
    </div>
  );
};

const Column = ({
  heading,
  a,
  b,
  c,
  good,
  startDelay,
  accent,
}: {
  readonly heading: string;
  readonly a: string;
  readonly b: string;
  readonly c: string;
  readonly good: boolean;
  readonly startDelay: number;
  readonly accent: string;
}) => {
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 26,
        padding: 36,
        borderRadius: 26,
        backgroundColor: theme.surface,
        border: `2px solid ${theme.border}`,
      }}
    >
      <div
        style={{
          fontSize: 38,
          fontWeight: 800,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          color: good ? accent : theme.warn,
        }}
      >
        {heading}
      </div>
      <Item text={a} delayInFrames={startDelay} good={good} accent={accent} />
      <Item text={b} delayInFrames={startDelay + 0.35 * fps} good={good} accent={accent} />
      <Item text={c} delayInFrames={startDelay + 0.7 * fps} good={good} accent={accent} />
    </div>
  );
};

const CompareSceneInner = ({
  title,
  leftHeading,
  l1,
  l2,
  l3,
  rightHeading,
  r1,
  r2,
  r3,
  accent,
}: {
  readonly title: string;
  readonly leftHeading: string;
  readonly l1: string;
  readonly l2: string;
  readonly l3: string;
  readonly rightHeading: string;
  readonly r1: string;
  readonly r2: string;
  readonly r3: string;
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
          gap: 44,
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

        <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
          <Column
            heading={leftHeading}
            a={l1}
            b={l2}
            c={l3}
            good
            startDelay={0.5 * fps}
            accent={accent}
          />
          <Column
            heading={rightHeading}
            a={r1}
            b={r2}
            c={r3}
            good={false}
            startDelay={1.8 * fps}
            accent={accent}
          />
        </div>
      </div>
    </>
  );
};

export const CompareScene = Interactive.create({
  Component: CompareSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    title: {type: 'string', default: '', description: 'Title'},
    leftHeading: {type: 'string', default: '', description: 'Left column heading'},
    l1: {type: 'string', default: '', description: 'Left item 1'},
    l2: {type: 'string', default: '', description: 'Left item 2'},
    l3: {type: 'string', default: '', description: 'Left item 3'},
    rightHeading: {type: 'string', default: '', description: 'Right column heading'},
    r1: {type: 'string', default: '', description: 'Right item 1'},
    r2: {type: 'string', default: '', description: 'Right item 2'},
    r3: {type: 'string', default: '', description: 'Right item 3'},
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
