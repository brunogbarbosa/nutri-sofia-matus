export const site = {
  name: "Sofia Matus",
  profession: "Nutricionista",
  title: "Sofia Matus | Nutricionista em Salvador e online",
  // TODO: confirmar o WhatsApp exato com a profissional antes de
  // divulgar. O perfil @sofiamatusnutri aponta os agendamentos para
  // linktr.ee/sofiamatusnutri, mas o número não pôde ser confirmado
  // seguindo o link; por isso os CTAs levam ao link da bio.
  // CRN-5 25807 consta na bio do Instagram. Endereço do consultório
  // não consta no perfil — confirmar antes de divulgar.
  contactUrl: "https://linktr.ee/sofiamatusnutri",
  instagram: "https://www.instagram.com/sofiamatusnutri/",
  instagramHandle: "@sofiamatusnutri",
  description:
    "Sofia Matus, nutricionista em Salvador e online (CRN-5 25807). Estratégias nutricionais para emagrecimento, saúde e performance feminina, personalizadas para a sua rotina e sem extremismos.",
};

export function bookingLink(
  // O formato (presencial/online) é combinado no agendamento pelo
  // link da bio enquanto o WhatsApp não é confirmado (ver TODO acima).
  _kind: "presencial" | "online" | "geral" = "geral",
) {
  return site.contactUrl;
}
