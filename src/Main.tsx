import {springTiming, TransitionSeries} from '@remotion/transitions';
import {slide} from '@remotion/transitions/slide';
import {useVideoConfig} from 'remotion';
import {CardsScene} from './CardsScene';
import {OutroScene} from './OutroScene';
import {StatScene} from './StatScene';
import {TitleScene} from './TitleScene';

export const Main = () => {
  const {fps} = useVideoConfig();

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Intro" durationInFrames={3.5 * fps}>
        <TitleScene
          name="Intro"
          eyebrow="Remotion"
          title="Vídeo feito em código"
          subtitle="Cada cena deste vídeo é um componente React, renderizado quadro a quadro."
          accent="#4ade80"
          style={{backgroundColor: '#0b0f1a'}}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({direction: 'from-bottom'})}
        timing={springTiming({config: {damping: 200}, durationInFrames: 20})}
      />

      <TransitionSeries.Sequence name="Why" durationInFrames={5 * fps}>
        <CardsScene
          name="Why"
          title="Por que isso importa"
          accent="#4ade80"
          style={{backgroundColor: '#0b0f1a'}}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({direction: 'from-right'})}
        timing={springTiming({config: {damping: 200}, durationInFrames: 20})}
      />

      <TransitionSeries.Sequence name="Stat" durationInFrames={3.5 * fps}>
        <StatScene
          name="Stat"
          value={30}
          suffix=" fps"
          label="cada quadro desenhado por um componente React, não por uma linha do tempo"
          accent="#4ade80"
          style={{backgroundColor: '#0b0f1a'}}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({direction: 'from-bottom'})}
        timing={springTiming({config: {damping: 200}, durationInFrames: 20})}
      />

      <TransitionSeries.Sequence name="Outro" durationInFrames={3.5 * fps}>
        <OutroScene
          name="Outro"
          title="Agora é só trocar o conteúdo"
          cta="npm run dev"
          accent="#4ade80"
          style={{backgroundColor: '#0b0f1a'}}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
