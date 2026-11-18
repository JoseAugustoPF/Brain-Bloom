import Image from "next/image";
import { BorderBeamCard, ScrollReveal } from "./components/MotionPrimitives";

const trail = [
  { number: "01", title: "Introdução aos IDLE's", detail: "Conheça as fazendas do momento." },
  { number: "02", title: "Manutenções e fiscalizações", detail: "Entenda como mantê-las AFK's" },
  { number: "03", title: "Colheita da Safra $", detail: "Comece a ver os crypto-frutos" },
];

const plans = [
  {
    number: "01",
    name: "Alvorada",
    price: "59,90",
    description: "Alvorada simboliza o início, o nascer, o despertar.",
    items: [
      "Introdução ao mercado de fazendas digitais",
      "Materiais introdutórios de apresentação aos principais jogos do momento",
      "Acesso à videoaulas com estratégias de eficiência e maximização de farm's",
    ],
  },
  {
    number: "02",
    name: "Zênite",
    price: "109,90",
    description: "Ascensão à um ponto mais alto da trajetória.",
    includes: "Tudo do plano Alvorada +",
    items: [
      "Acesso à plataforma IDLE labs com todos os melhores jogos pré selecionados",
      "Acesso à suportes diários com os mentores Miguel e Isaac",
      "Atendimentos sob demanda e tira-dúvidas com o mentor Paniagua",
      "Acesso à uma mentoria semanal em grupo",
    ],
  },
  {
    number: "03",
    name: "Horizonte",
    price: "249,90",
    description: "Visão de possibilidades que expandem o horizonte.",
    includes: "Tudo do plano Zênite +",
    limit: "LIMITE de 6 alunos",
    items: [
      "Acesso à duas mentorias individuais por semana de até 45 minutos com o mentor Paniagua",
      "Prioridade no suporte dos mentores Miguel Damasceno e Isaac Daniel",
      "Informações sobre atualizações e futuros lançamentos da Horizonte Eventus",
    ],
  },
];

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {down ? <><path d="M12 4v16" /><path d="m5 13 7 7 7-7" /></> : <><path d="M4 12h16" /><path d="m13 5 7 7-7 7" /></>}
    </svg>
  );
}

function PlanCard({ plan, featured = false, horizon = false }: { plan: typeof plans[number]; featured?: boolean; horizon?: boolean }) {
  return (
    <article className={`plan-card ${featured ? "plan-card-featured" : ""} ${horizon ? "plan-card-horizon" : ""}`}>
      <div className="plan-card-top">
        <span className="eyebrow">PLANO / {plan.number}</span>
        {plan.limit && <span className="plan-limit">{plan.limit}</span>}
      </div>
      <div className="plan-card-name-wrap">
        <h3>{plan.name}</h3>
        <span className="plan-sun" aria-hidden="true" />
      </div>
      <p className="plan-description">{plan.description}</p>
      <p className="plan-price"><span>R$</span>{plan.price}</p>
      <div className="plan-divider" />
      {plan.includes && <p className="plan-includes">{plan.includes}</p>}
      <ul className="plan-list">
        {plan.items.map((item) => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}
      </ul>
      <div className="plan-card-bottom"><span>HORIZONTE EVENTUS</span><span aria-hidden="true">✦</span></div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <nav className="site-nav" aria-label="Navegação principal">
          <a className="brand" href="#inicio" aria-label="Horizonte Eventus, voltar ao início">
            <Image src="/assets/branding/Visual-HE/HORIZONTE_EVENTUS_IDENTIDADE_VISUAL_COMPLEMENTAR/04_SIMBOLO_ISOLADO/HE_H_SimboloIsolado_FundoEscuro_transparente.png" alt="" width={42} height={42} priority />
            <span>HORIZONTE <small>EVENTUS</small></span>
          </a>
          <div className="nav-links"><a href="#trilha">A trilha</a><a href="#planos">Os planos</a></div>
          <a className="nav-cta" href="#planos">Explorar planos <Arrow /></a>
        </nav>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-kicker"><span className="kicker-line" /> MENTORIA — ESTRATÉGIA — FARMING <span className="kicker-dot" /></div>
          <ScrollReveal className="hero-heading-wrap">
            <h1 id="hero-title">Dê o primeiro passo<br />à um mercado <em>pouco<br className="hero-desktop-break" /> explorado.</em></h1>
          </ScrollReveal>
          <div className="hero-lower">
            <ScrollReveal delay={120} className="hero-intro">
              <p>Aprenda a extrair de maneira útil o potencial do seu PC que pode gerar uma renda extra no fim do mês.</p>
              <div className="hero-actions">
                <a className="button-primary" href="#planos">Explorar os planos <span className="arrow-down"><Arrow down /></span></a>
                <a className="button-text" href="#trilha">Conhecer a proposta <Arrow /></a>
              </div>
              <span className="hero-note">Conhecimento, planejamento e acompanhamento.<br />Sem promessas de ganhos garantidos.</span>
            </ScrollReveal>
            <div className="hero-emblem" aria-hidden="true">
              <span className="emblem-ring emblem-ring-outer" />
              <span className="emblem-ring emblem-ring-inner" />
              <span className="emblem-core" />
            </div>
          </div>
          <div className="hero-bottom"><span>HORIZONTE — EVENTUS</span><span>DESÇA PARA EXPLORAR <b>↓</b></span></div>
        </div>
      </section>

      <section className="statement" aria-label="Nossa proposta">
        <div className="statement-inner"><span>O POTENCIAL ESTÁ AÍ.</span><span className="statement-star">✳</span><span>APRENDA A EXPLORÁ-LO.</span></div>
      </section>

      <section className="trail-section" id="trilha" aria-labelledby="trail-title">
        <div className="section-container trail-layout">
          <div className="trail-copy">
            <ScrollReveal>
              <span className="eyebrow section-eyebrow"><span className="eyebrow-square" /> HORIZONTE EVENTUS / A TRILHA</span>
              <h2 id="trail-title">Trilha de <em>aprendizado.</em></h2>
              <p>Uma introdução organizada ao universo das fazendas digitais, do primeiro contato à rotina de acompanhamento.</p>
              <div className="trail-copy-rule"><span>ORGANIZAÇÃO OPERACIONAL</span><span>↓</span></div>
            </ScrollReveal>
          </div>
          <div className="trail-steps">
            {trail.map((step, index) => (
              <ScrollReveal key={step.number} delay={index * 100}>
                <article className="trail-step">
                  <span className="trail-number">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.detail}</p></div>
                  <span className="trail-arrow" aria-hidden="true">↗</span>
                </article>
              </ScrollReveal>
            ))}
            <div className="trail-foot"><span>HORIZONTE - EVENTUS</span><span>APRENDER / ORGANIZAR / EVOLUIR</span></div>
          </div>
        </div>
      </section>

      <section className="plans-section" id="planos" aria-labelledby="plans-title">
        <div className="section-container">
          <ScrollReveal className="plans-heading">
            <div><span className="eyebrow section-eyebrow"><span className="eyebrow-square" /> OS PLANOS</span><h2 id="plans-title">Escolha seu<br /><em>próximo passo.</em></h2></div>
            <p>Três formas de começar e aprofundar sua trajetória com a Horizonte Eventus.</p>
          </ScrollReveal>
          <div className="plans-grid">
            <ScrollReveal delay={50} className="plan-reveal"><PlanCard plan={plans[0]} /></ScrollReveal>
            <ScrollReveal delay={130} className="plan-reveal plan-reveal-featured"><BorderBeamCard radius={24} className="plan-beam"><PlanCard plan={plans[1]} featured /></BorderBeamCard></ScrollReveal>
            <ScrollReveal delay={210} className="plan-reveal"><PlanCard plan={plans[2]} horizon /></ScrollReveal>
          </div>
          <p className="plans-note">Conhecimento, planejamento e acompanhamento. Sem promessas de ganhos garantidos.</p>
        </div>
      </section>

      <footer className="site-footer"><div className="section-container footer-inner"><a href="#inicio" className="footer-brand">HORIZONTE <em>EVENTUS</em></a><span>MENTORIA · ESTRATÉGIA · FARMING</span><span>© 2026 HORIZONTE EVENTUS</span></div></footer>
    </main>
  );
}
