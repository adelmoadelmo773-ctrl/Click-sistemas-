import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {Headline} from './Headline';
import {inter} from './fonts';
import {theme} from './theme';

const HookSceneInner = ({
  kicker,
  line,
  accent,
}: {
  readonly kicker: string;
  readonly line: string;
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
          padding: theme.padding,
          fontFamily: inter,
        }}
      >
        <Interactive.Div
          name="Kicker"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontSize: 34,
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: accent,
            marginBottom: 40,
            opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div style={{width: 60, height: 5, borderRadius: 3, backgroundColor: accent}} />
          {kicker}
        </Interactive.Div>

        <Headline
          name="Hook"
          style={{
            fontFamily: inter,
            fontSize: 118,
            fontWeight: 800,
            color: theme.text,
            opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0, 0.9 * fps], ['0px 60px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {line}
        </Headline>
      </div>
    </>
  );
};

export const HookScene = Interactive.create({
  Component: HookSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    kicker: {type: 'string', default: '', description: 'Kicker'},
    line: {type: 'string', default: '', description: 'Hook line'},
    accent: {type: 'color', default: theme.accent, description: 'Accent color'},
  },
});
