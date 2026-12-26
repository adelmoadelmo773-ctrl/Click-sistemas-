import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {inter} from './fonts';
import {theme} from './theme';

const W = 940;
const H = 460;
const PATH = `M 0 ${H * 0.12} C ${W * 0.3} ${H * 0.16}, ${W * 0.46} ${H * 0.52}, ${W * 0.62} ${H * 0.72} S ${W * 0.86} ${H * 0.94}, ${W} ${H * 0.96}`;
const LEN = 1400;

/** Draws the line and moves the dot; isolated so the scene text does not redraw. */
const Curve = ({accent}: {readonly accent: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = interpolate(frame, [0.4 * fps, 2.4 * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.5, 0, 0.5, 1),
  });

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{overflow: 'visible'}}>
      {[0.12, 0.37, 0.62, 0.87].map((y) => (
        <line
          key={y}
          x1={0}
          y1={H * y}
          x2={W}
          y2={H * y}
          stroke={theme.border}
          strokeWidth={2}
          strokeDasharray="8 14"
        />
      ))}
      <path
        d={PATH}
        fill="none"
        stroke={accent}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray={LEN}
        strokeDashoffset={LEN * (1 - progress)}
      />
      <circle
        r={18}
        fill={accent}
        style={{offsetPath: `path("${PATH}")`, offsetDistance: `${progress * 100}%`}}
      />
    </svg>
  );
};

const CurveSceneInner = ({
  title,
  startLabel,
  endLabel,
  footnote,
  accent,
}: {
  readonly title: string;
  readonly startLabel: string;
  readonly endLabel: string;
  readonly footnote: string;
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
          gap: 56,
          padding: theme.padding,
          fontFamily: inter,
        }}
      >
        <Interactive.Div
          name="Chart title"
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

        <Curve accent={accent} />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 34,
            fontWeight: 600,
            color: theme.muted,
          }}
        >
          <span>{startLabel}</span>
          <span>{endLabel}</span>
        </div>

        <Interactive.Div
          name="Footnote"
          style={{
            fontSize: 28,
            color: theme.muted,
            opacity: interpolate(frame, [2.2 * fps, 2.8 * fps], [0, 0.85], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {footnote}
        </Interactive.Div>
      </div>
    </>
  );
};

export const CurveScene = Interactive.create({
  Component: CurveSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    title: {type: 'string', default: '', description: 'Chart title'},
    startLabel: {type: 'string', default: '', description: 'Left axis label'},
    endLabel: {type: 'string', default: '', description: 'Right axis label'},
    footnote: {type: 'string', default: '', description: 'Footnote'},
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
