import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {inter} from './fonts';
import {theme} from './theme';

/** Counts every frame, so it is kept apart from the rest of the scene. */
const Counting = ({
  to,
  unit,
  accent,
}: {
  readonly to: number;
  readonly unit: string;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 16,
        fontFamily: inter,
        color: accent,
        lineHeight: 1,
      }}
    >
      <span style={{fontSize: 240, fontWeight: 800, fontVariantNumeric: 'tabular-nums'}}>
        {Math.round(
          interpolate(frame, [0.3 * fps, 2 * fps], [0, to], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        )}
      </span>
      <span style={{fontSize: 96, fontWeight: 700}}>{unit}</span>
    </div>
  );
};

const CounterSceneInner = ({
  label,
  value,
  unit,
  caption,
  footnote,
  accent,
}: {
  readonly label: string;
  readonly value: number;
  readonly unit: string;
  readonly caption: string;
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
          gap: 28,
          padding: theme.padding,
          fontFamily: inter,
        }}
      >
        <Interactive.Div
          name="Label"
          style={{
            fontSize: 42,
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: theme.muted,
            opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {label}
        </Interactive.Div>

        <Counting to={value} unit={unit} accent={accent} />

        <Interactive.Div
          name="Caption"
          style={{
            fontSize: 54,
            fontWeight: 600,
            lineHeight: 1.3,
            color: theme.text,
            marginTop: 12,
            opacity: interpolate(frame, [1.4 * fps, 2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [1.4 * fps, 2.2 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {caption}
        </Interactive.Div>

        <Interactive.Div
          name="Footnote"
          style={{
            fontSize: 30,
            fontWeight: 400,
            color: theme.muted,
            marginTop: 20,
            opacity: interpolate(frame, [2 * fps, 2.6 * fps], [0, 0.85], {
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

export const CounterScene = Interactive.create({
  Component: CounterSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Label above'},
    value: {
      type: 'number',
      default: 0,
      min: 0,
      max: 100000,
      step: 1,
      integer: true,
      hiddenFromList: false,
      description: 'Target value',
    },
    unit: {type: 'string', default: '', description: 'Unit'},
    caption: {type: 'string', default: '', description: 'Caption'},
    footnote: {type: 'string', default: '', description: 'Footnote'},
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
