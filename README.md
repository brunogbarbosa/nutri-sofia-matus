# Sofia Matus — Nutricionista em Salvador e online

Site institucional de Sofia Matus (@sofiamatusnutri), nutricionista em
Salvador (BA) e online, CRN-5 25807 (consta na bio do Instagram).
Focos do perfil: estratégias nutricionais para emagrecimento, saúde e
performance feminina, com estratégias personalizadas e sem
extremismos; consulta isolada ou programa de acompanhamento.
Endereço do consultório não consta no perfil — não foi inventado.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta cacau profundo, vinho/malva, dourado e marfim quente (das fotos
dela: blusa marrom, parede vinho, sofá claro e folhagem) e monograma
SM. Nav sem sombra/gradiente escuro no hero.

## Contato e pendências

- **WhatsApp NÃO confirmado:** o perfil aponta os agendamentos para
  linktr.ee/sofiamatusnutri, mas o número exato não pôde ser
  confirmado seguindo o link. Os CTAs levam ao link da bio (ver TODO
  em `lib/site.ts`).
- Pendências antes de divulgar: confirmar com a profissional o
  WhatsApp, o endereço do atendimento presencial em Salvador,
  horários e detalhes do acompanhamento. Nenhum desses dados foi
  inventado.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
