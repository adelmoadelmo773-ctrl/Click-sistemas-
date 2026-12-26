import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {inter} from './fonts';
import {theme} from './theme';

/** A plain beat of copy between the hook and the chart. */
const StatementSceneInner = ({
  body,
  emphasis,
  accent,
}: {
  readonly body: string;
  readonly emphasis: string;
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
          name="Body"
          style={{
            fontSize: 62,
            fontWeight: 500,
            lineHeight: 1.35,
            color: theme.text,
            opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0, 0.9 * fps], ['0px 44px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {body}
        </Interactive.Div>

        <Interactive.Div
          name="Emphasis"
          style={{
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.3,
            color: accent,
            opacity: interpolate(frame, [0.8 * fps, 1.4 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0.8 * fps, 1.6 * fps], ['0px 34px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {emphasis}
        </Interactive.Div>
      </div>
    </>
  );
};

export const StatementScene = Interactive.create({
  Component: StatementSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    body: {type: 'string', default: '', description: 'Body'},
    emphasis: {type: 'string', default: '', description: 'Emphasis line'},
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
