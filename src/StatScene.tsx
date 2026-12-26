import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {inter} from './fonts';
import {useLayout} from './layout';

/** The counting number re-renders every frame, so it lives on its own. */
const CountingNumber = ({
  to,
  suffix,
  accent,
}: {
  readonly to: number;
  readonly suffix: string;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {scale} = useLayout();

  const value = interpolate(frame, [0.2 * fps, 1.8 * fps], [0, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        fontFamily: inter,
        fontSize: 300 * scale,
        fontWeight: 800,
        letterSpacing: '-0.05em',
        lineHeight: 1,
        color: accent,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {Math.round(value)}
      {suffix}
    </div>
  );
};

const StatSceneInner = ({
  value,
  suffix,
  label,
  accent,
}: {
  readonly value: number;
  readonly suffix: string;
  readonly label: string;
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
          alignItems: 'center',
          justifyContent: 'center',
          gap: (portrait ? 100 : 48) * scale,
          padding,
          textAlign: 'center',
        }}
      >
        <CountingNumber to={value} suffix={suffix} accent={accent} />
        <Interactive.Div
          name="Stat label"
          style={{
            fontFamily: inter,
            fontSize: 60 * scale,
            fontWeight: 600,
            color: '#ffffff',
            lineHeight: 1.3,
            opacity: interpolate(frame, [0.8 * fps, 1.6 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0.8 * fps, 1.8 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {label}
        </Interactive.Div>
      </div>
    </>
  );
};

export const StatScene = Interactive.create({
  Component: StatSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    value: {
      type: 'number',
      default: 100,
      min: 0,
      max: 100000,
      step: 1,
      integer: true,
      hiddenFromList: false,
      description: 'Target value',
    },
    suffix: {type: 'string', default: '%', description: 'Suffix'},
    label: {type: 'string', default: '', description: 'Label'},
    accent: {type: 'color', default: '#4ade80', description: 'Accent color'},
  },
});
