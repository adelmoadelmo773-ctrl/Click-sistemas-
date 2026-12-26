# Click Sistemas — Reels

Conteúdo em vídeo para [@click_sistemas01](https://instagram.com/click_sistemas01),
feito com [Remotion](https://remotion.dev). Cada Reel é código: 1080x1920, 30 fps,
narração sincronizada e as cores da marca num só arquivo.

## Rodar

```bash
npm install
npx remotion studio          # pré-visualizar e editar
npx remotion render Dia1-Planilha out/Dia1.mp4
```

Os IDs das composições estão em `src/Root.tsx` (`Dia1-Planilha` … `Dia7-Painel`).

## Onde mexer

| Para mudar | Arquivo |
|---|---|
| Cores da marca | `src/theme.ts` |
| Logo | `public/logo.png` |
| Texto de tela e ordem das cenas | `src/Reels.tsx` |
| Texto falado | `narracao/narracao.json` |
| Duração das falas (gerado) | `narracao/duracoes.json` → `src/vo.ts` |
| Roteiros e legendas | `content/` |

## Narração

Voz sintética local (Kokoro, `pm_alex`, pt-BR). Cada fala vira um MP3 em
`public/vo/`, e a cena dura exatamente o tempo dela — ver `src/vo.ts`.
Para regravar uma fala: edite `narracao/narracao.json`, sintetize de novo,
atualize `duracoes.json` e `src/vo.ts`, e renderize.

## Nota

`--browser-executable` só é necessário no contêiner onde isto foi feito.
Na sua máquina, renderize sem essa flag.
