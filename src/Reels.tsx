import { Audio } from "@remotion/media";
import { springTiming, TransitionSeries } from "@remotion/transitions";
import { Sequence } from "remotion";
import { slide } from "@remotion/transitions/slide";
import { ChecklistScene } from "./ChecklistScene";
import { CompareScene } from "./CompareScene";
import { CounterScene } from "./CounterScene";
import { CtaScene } from "./CtaScene";
import { CurveScene } from "./CurveScene";
import { DashboardScene } from "./DashboardScene";
import { FunnelScene } from "./FunnelScene";
import { HookScene } from "./HookScene";
import { StatementScene } from "./StatementScene";
import { TimelineScene } from "./TimelineScene";
import { BrandMark } from "./BrandMark";
import { theme } from "./theme";
import { beat, vo, VO_LEAD } from "./vo";

const A = theme.accent;
const BG = { backgroundColor: theme.bg };

/** Dia 1 — a planilha mais cara da empresa. 760 frames. */
export const Dia1Planilha = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="Hook"
        durationInFrames={beat("dia1-hook")}
      >
        <HookScene
          name="Hook"
          kicker="Click Sistemas"
          line="Sua planilha de clientes é de graça. O que ela custa, não."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia1-hook")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Problema"
        durationInFrames={beat("dia1-problema")}
      >
        <StatementScene
          name="Problema"
          body="Procurar um contato. Conferir se já foi atendido. Refazer um orçamento que sumiu."
          emphasis="Isso é tempo que ninguém mede."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia1-problema")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Número"
        durationInFrames={beat("dia1-numero")}
      >
        <CounterScene
          name="Número"
          label="Tempo perdido por vendedor"
          value={24}
          unit="h/mês"
          caption="Procurando o que já devia estar organizado."
          footnote="Estimativa ilustrativa, não dado de pesquisa."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia1-numero")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Virada"
        durationInFrames={beat("dia1-virada")}
      >
        <StatementScene
          name="Virada"
          body="A planilha não cobra mensalidade."
          emphasis="Cobra em hora de vendedor."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia1-virada")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence name="CTA" durationInFrames={beat("dia1-cta")}>
        <CtaScene
          name="CTA"
          closing="Dá pra sair disso."
          cta="Comenta PLANILHA"
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia1-cta")} />
        </Sequence>
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <BrandMark />
  </>
);

/** Dia 2 — a venda perdida às 14h12. 850 frames. */
export const Dia2Whatsapp = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="Hook"
        durationInFrames={beat("dia2-hook")}
      >
        <HookScene
          name="Hook"
          kicker="WhatsApp + CRM"
          line="A venda não foi perdida no preço. Foi perdida às 14h12."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia2-hook")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Problema"
        durationInFrames={beat("dia2-problema")}
      >
        <StatementScene
          name="Problema"
          body="A mensagem chegou. Ninguém viu. Duas horas depois o cliente já estava falando com outro."
          emphasis="Não é falta de esforço. É falta de fila."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia2-problema")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Linha do tempo"
        durationInFrames={beat("dia2-linha")}
      >
        <TimelineScene
          name="Linha do tempo"
          title="Um lead no WhatsApp, sem processo"
          t1="14h12"
          l1="A mensagem chega"
          t2="14h40"
          l2="Ninguém assumiu o atendimento"
          t3="16h05"
          l3="O cliente procura o concorrente"
          t4="18h00"
          l4="Alguém responde. Tarde."
          lostStep={3}
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia2-linha")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Curva"
        durationInFrames={beat("dia2-curva")}
      >
        <CurveScene
          name="Curva"
          title="A chance de resposta cai junto com o relógio"
          startLabel="Primeiro minuto"
          endLabel="Duas horas depois"
          footnote="Ilustração do conceito, não dado de pesquisa."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia2-curva")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence name="CTA" durationInFrames={beat("dia2-cta")}>
        <CtaScene
          name="CTA"
          closing="Resposta rápida é processo, não disciplina."
          cta="Chama no (47) 98455-6755"
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia2-cta")} />
        </Sequence>
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <BrandMark />
  </>
);

/** Dia 3 — seu funil não existe. 760 frames. */
export const Dia3Funil = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="Hook"
        durationInFrames={beat("dia3-hook")}
      >
        <HookScene
          name="Hook"
          kicker="Funil de vendas"
          line="Você não tem um funil. Você tem uma lista de pessoas."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia3-hook")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Problema"
        durationInFrames={beat("dia3-problema")}
      >
        <StatementScene
          name="Problema"
          body="Funil é saber em que etapa cada negociação está — e o que acontece depois dela."
          emphasis="Sem isso, lead quente espera na mesma fila do frio."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia3-problema")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Funil"
        durationInFrames={beat("dia3-funil")}
      >
        <FunnelScene
          name="Funil"
          title="O que um funil organiza"
          s1="Contato"
          s2="Qualificação"
          s3="Proposta"
          s4="Fechamento"
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia3-funil")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Virada"
        durationInFrames={beat("dia3-virada")}
      >
        <StatementScene
          name="Virada"
          body="Organizar não é burocracia."
          emphasis="É parar de tratar todo mundo igual."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia3-virada")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence name="CTA" durationInFrames={beat("dia3-cta")}>
        <CtaScene
          name="CTA"
          closing="Mostra isso na próxima reunião."
          cta="Salva esse Reel"
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia3-cta")} />
        </Sequence>
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <BrandMark />
  </>
);

/** Dia 4 — IA no atendimento. 660 frames. */
export const Dia4Ia = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="Hook"
        durationInFrames={beat("dia4-hook")}
      >
        <HookScene
          name="Hook"
          kicker="IA no atendimento"
          line="Todo mundo já foi maltratado por um robô. Não é disso que eu tô falando."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia4-hook")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Problema"
        durationInFrames={beat("dia4-problema")}
      >
        <StatementScene
          name="Problema"
          body="IA no atendimento não é um robô respondendo errado mais rápido."
          emphasis="É separar o repetitivo do que precisa de gente."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia4-problema")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Comparação"
        durationInFrames={beat("dia4-comparacao")}
      >
        <CompareScene
          name="Comparação"
          title="O que a IA deve e não deve fazer"
          leftHeading="Faz bem"
          l1="Triar o que chega"
          l2="Responder a dúvida repetida"
          l3="Puxar o histórico do cliente"
          rightHeading="Não deve fazer"
          r1="Fechar negociação sozinha"
          r2="Decidir exceção"
          r3="Fingir que é humano"
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia4-comparacao")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence name="CTA" durationInFrames={beat("dia4-cta")}>
        <CtaScene
          name="CTA"
          closing="IA boa te entrega a conversa pronta. Não te substitui."
          cta="Qual robô já te irritou?"
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia4-cta")} />
        </Sequence>
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <BrandMark />
  </>
);

/** Dia 5 — 3 sinais. 630 frames. */
export const Dia5Sinais = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="Hook"
        durationInFrames={beat("dia5-hook")}
      >
        <HookScene
          name="Hook"
          kicker="CRM"
          line="Se você respondeu sim pra dois, já passou da hora."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia5-hook")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Checklist"
        durationInFrames={beat("dia5-checklist")}
      >
        <ChecklistScene
          name="Checklist"
          title="3 sinais de que sua empresa já precisava de CRM"
          i1="Perguntam em que pé está o cliente X e ninguém sabe sem procurar."
          i2="Um vendedor sai da empresa e leva os contatos junto."
          i3="Você descobre que esqueceu um orçamento quando o cliente cobra."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia5-checklist")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Virada"
        durationInFrames={beat("dia5-virada")}
      >
        <StatementScene
          name="Virada"
          body="Nenhum desses é problema de esforço."
          emphasis="Todos são problema de sistema."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia5-virada")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence name="CTA" durationInFrames={beat("dia5-cta")}>
        <CtaScene
          name="CTA"
          closing="Alguém aí vive isso."
          cta="Marca essa pessoa"
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia5-cta")} />
        </Sequence>
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <BrandMark />
  </>
);

/** Dia 6 — as primeiras 24 horas. 630 frames. */
export const Dia6Lead24h = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="Hook"
        durationInFrames={beat("dia6-hook")}
      >
        <HookScene
          name="Hook"
          kicker="Gestão de leads"
          line="O lead não some em uma semana. Some no primeiro dia."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia6-hook")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Linha do tempo"
        durationInFrames={beat("dia6-linha")}
      >
        <TimelineScene
          name="Linha do tempo"
          title="As primeiras 24 horas de um lead"
          t1="0h"
          l1="O contato chega"
          t2="2h"
          l2="Alguém atende"
          t3="6h"
          l3="Nada foi registrado"
          t4="24h"
          l4="Ninguém lembra o que foi combinado"
          lostStep={3}
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia6-linha")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Virada"
        durationInFrames={beat("dia6-virada")}
      >
        <StatementScene
          name="Virada"
          body="Quando nada fica registrado, todo retorno começa do zero."
          emphasis="O cliente repete tudo. E percebe."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia6-virada")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence name="CTA" durationInFrames={beat("dia6-cta")}>
        <CtaScene
          name="CTA"
          closing="Não é correr mais. É não recomeçar."
          cta="Comenta 24H"
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia6-cta")} />
        </Sequence>
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <BrandMark />
  </>
);

/** Dia 7 — o painel da segunda-feira. 630 frames. */
export const Dia7Painel = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="Hook"
        durationInFrames={beat("dia7-hook")}
      >
        <HookScene
          name="Hook"
          kicker="Indicadores"
          line="Reunião de segunda sem esses 4 números é conversa, não gestão."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia7-hook")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Painel"
        durationInFrames={beat("dia7-painel")}
      >
        <DashboardScene
          name="Painel"
          title="O painel da segunda-feira"
          k1="Leads novos na semana"
          v1="27"
          k2="Parados há +7 dias"
          v2="9"
          k3="Conversão por etapa"
          v3="18%"
          k4="Ticket médio"
          v4="R$ 3,4k"
          footnote="Números ilustrativos."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia7-painel")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence
        name="Virada"
        durationInFrames={beat("dia7-virada")}
      >
        <StatementScene
          name="Virada"
          body="Se você precisa abrir cinco lugares pra achar isso..."
          emphasis="...o problema já está achado."
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia7-virada")} />
        </Sequence>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({
          config: { damping: 200 },
          durationInFrames: 20,
        })}
      />
      <TransitionSeries.Sequence name="CTA" durationInFrames={beat("dia7-cta")}>
        <CtaScene
          name="CTA"
          closing="Segunda-feira resolvida em um painel."
          cta="Salva pra segunda"
          accent={A}
          style={BG}
        />
        <Sequence from={VO_LEAD}>
          <Audio src={vo("dia7-cta")} />
        </Sequence>
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <BrandMark />
  </>
);
