import {Composition, Folder} from 'remotion';
import {
  Dia1Planilha,
  Dia2Whatsapp,
  Dia3Funil,
  Dia4Ia,
  Dia5Sinais,
  Dia6Lead24h,
  Dia7Painel,
} from './Reels';
import {Card} from './Card';
import {CardsScene} from './CardsScene';
import {Headline} from './Headline';
import {Main} from './Main';
import {OutroScene} from './OutroScene';
import {StatScene} from './StatScene';
import {TitleScene} from './TitleScene';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 105 + 150 + 105 + 105 frames of scenes, minus 3 transitions of 20 frames each */}
      <Composition
        id="Main"
        component={Main}
        durationInFrames={405}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Same scenes, portrait frame: the layout helper restyles them for Reels. */}
      <Composition
        id="MainVertical"
        component={Main}
        durationInFrames={405}
        fps={30}
        width={1080}
        height={1920}
      />

      <Folder name="Reels-Semana-01">
        <Composition id="Dia1-Planilha" component={Dia1Planilha} durationInFrames={823} fps={30} width={1080} height={1920} />
        <Composition id="Dia2-Whatsapp" component={Dia2Whatsapp} durationInFrames={1214} fps={30} width={1080} height={1920} />
        <Composition id="Dia3-Funil" component={Dia3Funil} durationInFrames={749} fps={30} width={1080} height={1920} />
        <Composition id="Dia4-IA" component={Dia4Ia} durationInFrames={1062} fps={30} width={1080} height={1920} />
        <Composition id="Dia5-Sinais" component={Dia5Sinais} durationInFrames={798} fps={30} width={1080} height={1920} />
        <Composition id="Dia6-Lead24h" component={Dia6Lead24h} durationInFrames={803} fps={30} width={1080} height={1920} />
        <Composition id="Dia7-Painel" component={Dia7Painel} durationInFrames={825} fps={30} width={1080} height={1920} />
      </Folder>

      <Folder name="Scenes">
        <Composition
          id="TitleScene"
          component={TitleScene}
          durationInFrames={105}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            eyebrow: 'Remotion',
            title: 'Vídeo feito em código',
            subtitle: 'Cada cena deste vídeo é um componente React, renderizado quadro a quadro.',
            accent: '#4ade80',
            style: {backgroundColor: '#0b0f1a'},
          }}
        />
        <Composition
          id="CardsScene"
          component={CardsScene}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'Por que isso importa',
            accent: '#4ade80',
            style: {backgroundColor: '#0b0f1a'},
          }}
        />
        <Composition
          id="StatScene"
          component={StatScene}
          durationInFrames={105}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            value: 30,
            suffix: ' fps',
            label: 'cada quadro desenhado por um componente React, não por uma linha do tempo',
            accent: '#4ade80',
            style: {backgroundColor: '#0b0f1a'},
          }}
        />
        <Composition
          id="OutroScene"
          component={OutroScene}
          durationInFrames={105}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'Agora é só trocar o conteúdo',
            cta: 'npm run dev',
            accent: '#4ade80',
            style: {backgroundColor: '#0b0f1a'},
          }}
        />
      </Folder>

      <Folder name="Elements">
        <Composition
          id="Headline"
          component={Headline}
          durationInFrames={60}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            children: 'Vídeo feito em código',
            style: {
              fontSize: 164,
              fontWeight: 800,
              color: '#ffffff',
            },
          }}
        />
        <Composition
          id="Card"
          component={Card}
          durationInFrames={60}
          fps={30}
          width={720}
          height={720}
          defaultProps={{
            index: '1',
            heading: 'É React',
            body: 'Componentes, props e estado — o que você já escreve todo dia.',
            accent: '#4ade80',
            delayInFrames: 0,
          }}
        />
      </Folder>
    </>
  );
};
