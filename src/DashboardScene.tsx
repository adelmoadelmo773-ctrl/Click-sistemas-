import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {inter} from './fonts';
import {theme} from './theme';

const SPARK = 'M 0 40 L 30 32 L 60 36 L 90 22 L 120 26 L 150 10';
const SPARK_LEN = 200;

const Kpi = ({
  label,
  value,
  delayInFrames,
  accent,
}: {
  readonly label: string;
  readonly value: string;
  readonly delayInFrames: number;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - delayInFrames;

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        padding: 30,
        borderRadius: 24,
        backgroundColor: theme.surface,
        border: `2px solid ${theme.border}`,
        opacity: interpolate(local, [0, 0.4 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        translate: interpolate(local, [0, 0.75 * fps], ['0px 34px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div style={{fontSize: 27, fontWeight: 600, color: theme.muted, lineHeight: 1.25}}>
        {label}
      </div>
      <div style={{fontSize: 56, fontWeight: 800, color: theme.text, lineHeight: 1}}>{value}</div>
      <svg width={150} height={50} viewBox="0 0 150 50" style={{marginTop: 4}}>
        <path
          d={SPARK}
          fill="none"
          stroke={accent}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={SPARK_LEN}
          strokeDashoffset={interpolate(local, [0.3 * fps, 1.1 * fps], [SPARK_LEN, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.4, 0, 0.2, 1),
          })}
        />
      </svg>
    </div>
  );
};

const DashboardSceneInner = ({
  title,
  k1,
  v1,
  k2,
  v2,
  k3,
  v3,
  k4,
  v4,
  footnote,
  accent,
}: {
  readonly title: string;
  readonly k1: string;
  readonly v1: string;
  readonly k2: string;
  readonly v2: string;
  readonly k3: string;
  readonly v3: string;
  readonly k4: string;
  readonly v4: string;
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
          gap: 40,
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
          <div style={{display: 'flex', gap: 22}}>
            <Kpi label={k1} value={v1} delayInFrames={0.5 * fps} accent={accent} />
            <Kpi label={k2} value={v2} delayInFrames={0.9 * fps} accent={accent} />
          </div>
          <div style={{display: 'flex', gap: 22}}>
            <Kpi label={k3} value={v3} delayInFrames={1.3 * fps} accent={accent} />
            <Kpi label={k4} value={v4} delayInFrames={1.7 * fps} accent={accent} />
          </div>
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

export const DashboardScene = Interactive.create({
  Component: DashboardSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    title: {type: 'string', default: '', description: 'Title'},
    k1: {type: 'string', default: '', description: 'KPI 1 label'},
    v1: {type: 'string', default: '', description: 'KPI 1 value'},
    k2: {type: 'string', default: '', description: 'KPI 2 label'},
    v2: {type: 'string', default: '', description: 'KPI 2 value'},
    k3: {type: 'string', default: '', description: 'KPI 3 label'},
    v3: {type: 'string', default: '', description: 'KPI 3 value'},
    k4: {type: 'string', default: '', description: 'KPI 4 label'},
    v4: {type: 'string', default: '', description: 'KPI 4 value'},
    footnote: {type: 'string', default: '', description: 'Footnote'},
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
