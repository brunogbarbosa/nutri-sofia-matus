import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento", detail: "Estratégia para perder gordura preservando massa muscular: o foco é a composição corporal, não só o número da balança.", Icon: LeafIcon },
  { title: "Saúde da mulher", detail: "Cuidado com a alimentação pensado para as fases e as demandas da vida da mulher, com equilíbrio e sem culpa.", Icon: LeafIcon },
  { title: "Performance feminina", detail: "Nutrição alinhada ao treino e à rotina, para sustentar energia, recuperação e evolução no seu ritmo.", Icon: MotionIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Resultados reais,<br /><em>sem extremismo.</em></h2>
          <p className={styles.note} data-reveal>Com a Sofia, cuidar da alimentação não significa viver contando calorias, cortando tudo o que você gosta ou recomeçando a dieta toda segunda-feira.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
