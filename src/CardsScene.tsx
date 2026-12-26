import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop} from './Backdrop';
import {Card} from './Card';
import {Headline} from './Headline';
import {inter} from './fonts';
import {useLayout} from './layout';

const CardsSceneInner = ({
  title,
  accent,
}: {
  readonly title: string;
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
          justifyContent: 'center',
          gap: (portrait ? 56 : 76) * scale,
          padding,
          fontFamily: inter,
        }}
      >
        <Headline
          name="Section title"
          style={{
            fontFamily: inter,
            fontSize: 104 * scale,
            fontWeight: 800,
            color: '#ffffff',
            opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [0, 0.9 * fps], ['0px 50px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {title}
        </Headline>

        <div
          style={{
            display: 'flex',
            flexDirection: portrait ? 'column' : 'row',
            gap: (portrait ? 24 : 40) * scale,
            alignItems: 'stretch',
          }}
        >
          <Card
            name="Card 1"
            index="1"
            heading="É React"
            body="Componentes, props e estado — o que você já escreve todo dia."
            accent={accent}
            delayInFrames={0.4 * fps}
          />
          <Card
            name="Card 2"
            index="2"
            heading="Versionável"
            body="O vídeo é código: diff, pull request e histórico no Git."
            accent={accent}
            delayInFrames={0.7 * fps}
          />
          <Card
            name="Card 3"
            index="3"
            heading="Em escala"
            body="Troque os dados e renderize mil variações no servidor."
            accent={accent}
            delayInFrames={1 * fps}
          />
        </div>
      </div>
    </>
  );
};

export const CardsScene = Interactive.create({
  Component: CardsSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    title: {type: 'string', default: '', description: 'Section title'},
    accent: {type: 'color', default: '#4ade80', description: 'Accent color'},
  },
});
