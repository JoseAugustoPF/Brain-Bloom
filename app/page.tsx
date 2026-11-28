import type React from "react";
import Image from "next/image";
import { BorderBeamCard, ScrollReveal } from "./components/MotionPrimitives";
import { Magnetic, Marquee, Parallax, ScrollHighlight, ScrollProgress, SmoothScroll, SplitHeading, WordRotator } from "./components/Animations";
import { MobileMenu } from "./components/MobileMenu";

// TODO: troque pelo link real de atendimento (WhatsApp, Discord, Instagram etc.).
const CONTACT_URL = "#planos";

const trail = [
  { number: "01", title: "Introdução aos IDLE's", detail: "Conheça as fazendas do momento." },
  { number: "02", title: "Manutenções e fiscalizações", detail: "Entenda como mantê-las AFK's" },
  { number: "03", title: "Colheita da Safra $", detail: "Comece a ver os crypto-frutos" },
];

const pains = [
  {
    number: "01",
    title: "Seu PC passa horas parado.",
    detail: "Enquanto você trabalha, estuda ou dorme, o computador fica ligado sem gerar nada além da conta de luz.",
  },
  {
    number: "02",
    title: "Você não sabe por onde começar.",
    detail: "São dezenas de jogos, tokens e configurações. Sem direção, é fácil perder tempo com o que não vale a pena.",
  },
  {
    number: "03",
    title: "E tem receio de cair em promessa.",
    detail: "O mercado está cheio de “renda fácil”. Você quer aprender com método, transparência e gente acompanhando de perto.",
  },
];

const benefits = [
  {
    icon: "◐",
    title: "Videoaulas estratégicas",
    detail: "Conteúdo direto ao ponto sobre eficiência e maximização de farm's, do básico às rotinas avançadas.",
  },
  {
    icon: "◇",
    title: "Plataforma IDLE labs",
    detail: "Os melhores jogos do momento já pré-selecionados, para você não perder tempo garimpando.",
  },
  {
    icon: "✦",
    title: "Suporte diário",
    detail: "Os mentores Miguel e Isaac acompanham suas dúvidas no dia a dia da operação.",
  },
  {
    icon: "◎",
    title: "Mentorias em grupo",
    detail: "Encontros semanais para trocar experiências, revisar estratégias e acompanhar o mercado.",
  },
  {
    icon: "↗",
    title: "Mentoria individual",
    detail: "Sessões de até 45 minutos com o mentor Paniagua para olhar a sua operação de perto.",
  },
  {
    icon: "☼",
    title: "Atualizações e lançamentos",
    detail: "Fique por dentro das novidades e dos próximos movimentos da Horizonte Eventus.",
  },
];

const mentors = [
  {
    initials: "P",
    name: "Paniagua",
    role: "Mentor principal",
    detail: "Conduz as mentorias individuais e os atendimentos sob demanda, ajudando cada aluno a estruturar e otimizar a própria operação.",
  },
  {
    initials: "MD",
    name: "Miguel Damasceno",
    role: "Mentor de suporte",
    detail: "Acompanha a rotina dos alunos no suporte diário, tirando dúvidas práticas de configuração, manutenção e acompanhamento.",
  },
  {
    initials: "ID",
    name: "Isaac Daniel",
    role: "Mentor de suporte",
    detail: "Atua lado a lado no suporte diário, garantindo que ninguém fique travado no caminho entre aprender e colocar em prática.",
  },
];

const commitments = [
  { title: "Transparência", detail: "Falamos de riscos, custos e resultados reais. Sem prints milagrosos." },
  { title: "Método", detail: "Uma trilha organizada, do primeiro contato à rotina de acompanhamento." },
  { title: "Acompanhamento", detail: "Gente de verdade ao seu lado, não apenas um amontoado de vídeos." },
];

const faqs = [
  {
    question: "Preciso entender de cripto ou jogos para começar?",
    answer:
      "Não. O plano Alvorada foi pensado justamente para quem está começando: ele apresenta o mercado de fazendas digitais e os principais jogos do momento desde o início.",
  },
  {
    question: "Vou ter ganhos garantidos?",
    answer:
      "Não. Nenhum mercado oferece ganho garantido e desconfie de quem promete isso. O que entregamos é conhecimento, planejamento e acompanhamento para você tomar decisões melhores e reduzir erros comuns.",
  },
  {
    question: "Qual a diferença entre os planos?",
    answer:
      "O Alvorada é a porta de entrada, com materiais introdutórios e videoaulas. O Zênite adiciona a plataforma IDLE labs, suporte diário e mentoria semanal em grupo. O Horizonte inclui tudo isso e mais duas mentorias individuais por semana, com prioridade no suporte.",
  },
  {
    question: "Como funcionam as mentorias individuais?",
    answer:
      "No plano Horizonte você tem acesso a duas mentorias individuais por semana, de até 45 minutos, com o mentor Paniagua. Para manter a qualidade do acompanhamento, o plano é limitado a 6 alunos.",
  },
  {
    question: "Posso começar por um plano e mudar depois?",
    answer:
      "Os planos são progressivos: cada um inclui tudo do anterior. Se tiver dúvida sobre qual escolher, fale com a equipe e ajudamos você a encontrar o melhor ponto de partida.",
  },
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
      <SmoothScroll />
      <ScrollProgress />
      <header className="site-header">
        <nav className="site-nav" aria-label="Navegação principal">
          <a className="brand" href="#inicio" aria-label="Horizonte Eventus, voltar ao início">
            <Image src="/assets/branding/Visual-HE/HORIZONTE_EVENTUS_IDENTIDADE_VISUAL_COMPLEMENTAR/04_SIMBOLO_ISOLADO/HE_H_SimboloIsolado_FundoEscuro_transparente.png" alt="" width={42} height={42} priority />
            <span>HORIZONTE <small>EVENTUS</small></span>
          </a>
          <div className="nav-links">
            <a href="#trilha">Como funciona</a>
            <a href="#beneficios">Benefícios</a>
            <a href="#mentores">Mentores</a>
            <a href="#planos">Planos</a>
            <a href="#faq">Dúvidas</a>
          </div>
          <div className="nav-cta-desktop">
            <Magnetic strength={0.25}><a className="nav-cta" href="#planos">Quero começar <Arrow /></a></Magnetic>
          </div>
          <MobileMenu />
        </nav>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <Parallax className="hero-orbits" speed={0.18} rotate={6}>
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        </Parallax>
        <div className="hero-inner">
          <div className="hero-kicker hero-load" style={{ "--load-delay": "0ms" } as React.CSSProperties}><span className="kicker-line" /> MENTORIA — ESTRATÉGIA — FARMING <span className="kicker-dot" /></div>
          <div className="hero-heading-wrap">
            <SplitHeading as="h1" id="hero-title" onLoad delay={120} text="Dê o primeiro passo|à um mercado *pouco*~*explorado.*" />
          </div>
          <div className="hero-lower">
            <div className="hero-intro hero-load" style={{ "--load-delay": "750ms" } as React.CSSProperties}>
              <p>Aprenda a extrair de maneira útil o potencial do seu PC que pode gerar uma renda extra no fim do mês.</p>
              <div className="hero-actions">
                <Magnetic><a className="button-primary" href="#planos">Explorar os planos <span className="arrow-down"><Arrow down /></span></a></Magnetic>
                <a className="button-text" href="#para-quem">Conhecer a proposta <Arrow /></a>
              </div>
              <ul className="hero-proof" aria-label="Diferenciais">
                <li><span aria-hidden="true">✦</span> 3 mentores acompanhando</li>
                <li><span aria-hidden="true">✦</span> Suporte diário</li>
                <li><span aria-hidden="true">✦</span> A partir de R$ 59,90</li>
              </ul>
              <span className="hero-note">Conhecimento, planejamento e acompanhamento.<br />Sem promessas de ganhos garantidos.</span>
            </div>
            <Parallax className="hero-emblem-parallax" speed={0.3}>
              <div className="hero-emblem hero-load-emblem" aria-hidden="true">
                <span className="emblem-ring emblem-ring-outer" />
                <span className="emblem-ring emblem-ring-inner" />
                <span className="emblem-core" />
              </div>
            </Parallax>
          </div>
          <div className="hero-bottom hero-load" style={{ "--load-delay": "1000ms" } as React.CSSProperties}>
            <span>HORIZONTE — EVENTUS</span>
            <span className="hero-bottom-rotator"><WordRotator words={["Aprender", "Organizar", "Evoluir"]} /></span>
            <span>DESÇA PARA EXPLORAR <b>↓</b></span>
          </div>
        </div>
      </section>

      <section className="statement" aria-label="Nossa proposta">
        <Marquee
          className="statement-marquee"
          speed={28}
          items={["O POTENCIAL ESTÁ AÍ.", <span key="s1" className="statement-star" aria-hidden="true">✳</span>, "APRENDA A EXPLORÁ-LO.", <span key="s2" className="statement-star" aria-hidden="true">✳</span>]}
        />
      </section>

      <section className="pain-section" id="para-quem" aria-labelledby="pain-title">
        <div className="section-container">
          <ScrollReveal className="section-heading">
            <span className="eyebrow section-eyebrow"><span className="eyebrow-square" /> PARA QUEM É</span>
            <SplitHeading id="pain-title" text="Você tem o equipamento.|*Falta o caminho.*" />
            <p>Se você se identifica com algum desses pontos, a Horizonte Eventus foi feita para você.</p>
          </ScrollReveal>
          <div className="pain-grid">
            {pains.map((pain, index) => (
              <ScrollReveal key={pain.number} delay={index * 100}>
                <article className="pain-card">
                  <span className="pain-number">{pain.number}</span>
                  <h3>{pain.title}</h3>
                  <p>{pain.detail}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="pain-answer">
            <span className="pain-answer-mark" aria-hidden="true">✳</span>
            <ScrollHighlight text="A Horizonte Eventus transforma esse potencial parado em uma *operação organizada,* com método, ferramentas e mentores acompanhando cada etapa." />
          </ScrollReveal>
        </div>
      </section>

      <section className="trail-section" id="trilha" aria-labelledby="trail-title">
        <div className="section-container trail-layout">
          <div className="trail-copy">
            <ScrollReveal>
              <span className="eyebrow section-eyebrow"><span className="eyebrow-square" /> HORIZONTE EVENTUS / A TRILHA</span>
              <SplitHeading id="trail-title" text="Trilha de *aprendizado.*" />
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

      <section className="benefits-section" id="beneficios" aria-labelledby="benefits-title">
        <div className="section-container">
          <ScrollReveal className="section-heading section-heading-split">
            <div>
              <span className="eyebrow section-eyebrow"><span className="eyebrow-square" /> O QUE VOCÊ RECEBE</span>
              <SplitHeading id="benefits-title" text="Tudo para sair do zero|*com segurança.*" />
            </div>
            <p>Conteúdo, ferramentas e pessoas reunidos em um só lugar, para você aprender mais rápido e errar menos.</p>
          </ScrollReveal>
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={benefit.title} delay={(index % 3) * 90}>
                <article className="benefit-card">
                  <span className="benefit-icon" aria-hidden="true">{benefit.icon}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.detail}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="section-cta">
            <Magnetic><a className="button-primary" href="#planos">Ver os planos <span className="arrow-down"><Arrow down /></span></a></Magnetic>
          </ScrollReveal>
        </div>
      </section>

      <section className="mentors-section" id="mentores" aria-labelledby="mentors-title">
        <div className="section-container">
          <ScrollReveal className="section-heading">
            <span className="eyebrow section-eyebrow"><span className="eyebrow-square" /> QUEM VAI TE ACOMPANHAR</span>
            <SplitHeading id="mentors-title" text="Mentores ao seu *lado.*" />
            <p>Você não aprende sozinho. Uma equipe dedicada acompanha sua evolução do primeiro acesso à rotina de colheita.</p>
          </ScrollReveal>
          <div className="mentors-grid">
            {mentors.map((mentor, index) => (
              <ScrollReveal key={mentor.name} delay={index * 100}>
                <article className="mentor-card">
                  <span className="mentor-avatar" aria-hidden="true">{mentor.initials}</span>
                  <span className="eyebrow mentor-role">{mentor.role}</span>
                  <h3>{mentor.name}</h3>
                  <p>{mentor.detail}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="tags-band" aria-hidden="true">
        <Marquee
          className="tags-marquee"
          speed={45}
          reverse
          items={["IDLE GAMES", "✦", "FARMING", "✦", "ESTRATÉGIA", "✦", "MENTORIA", "✦", "SUPORTE DIÁRIO", "✦", "IDLE LABS", "✦", "OPERAÇÃO AFK", "✦"]}
        />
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

      <section className="commitment-section" aria-labelledby="commitment-title">
        <div className="section-container commitment-layout">
          <ScrollReveal className="commitment-copy">
            <span className="eyebrow section-eyebrow"><span className="eyebrow-square" /> NOSSO COMPROMISSO</span>
            <SplitHeading id="commitment-title" text="Sem atalhos.|*Sem promessas vazias.*" />
          </ScrollReveal>
          <div className="commitment-list">
            {commitments.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 90}>
                <div className="commitment-item">
                  <span aria-hidden="true">✦</span>
                  <div><h3>{item.title}</h3><p>{item.detail}</p></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="section-container faq-layout">
          <ScrollReveal className="faq-copy">
            <span className="eyebrow section-eyebrow"><span className="eyebrow-square" /> DÚVIDAS FREQUENTES</span>
            <SplitHeading id="faq-title" text="Antes de *começar.*" />
            <p>Ainda ficou alguma dúvida? Fale com a nossa equipe e ajudamos você a escolher o melhor plano.</p>
            <a className="button-text button-text-dark" href={CONTACT_URL}>Falar com a equipe <Arrow /></a>
          </ScrollReveal>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}<span className="faq-icon" aria-hidden="true" /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta" id="contato" aria-labelledby="final-cta-title">
        <Parallax className="final-cta-orbit-wrap" speed={0.12} scale={0.15}>
          <div className="final-cta-orbit" aria-hidden="true" />
        </Parallax>
        <ScrollReveal className="section-container final-cta-inner">
          <span className="eyebrow section-eyebrow"><span className="eyebrow-square" /> SEU PRÓXIMO PASSO</span>
          <SplitHeading id="final-cta-title" text="O horizonte começa|com *uma decisão.*" />
          <p>Seu computador já tem o potencial. Agora é hora de aprender a explorá-lo com método e acompanhamento.</p>
          <div className="final-cta-actions">
            <Magnetic><a className="button-primary" href="#planos">Escolher meu plano <span className="arrow-down"><Arrow down /></span></a></Magnetic>
            <a className="button-text" href={CONTACT_URL}>Tirar dúvidas com a equipe <Arrow /></a>
          </div>
          <span className="hero-note">Planos a partir de R$ 59,90. Sem promessas de ganhos garantidos.</span>
        </ScrollReveal>
      </section>

      <footer className="site-footer">
        <div className="section-container footer-inner">
          <a href="#inicio" className="footer-brand">HORIZONTE <em>EVENTUS</em></a>
          <nav className="footer-links" aria-label="Rodapé">
            <a href="#trilha">Como funciona</a>
            <a href="#beneficios">Benefícios</a>
            <a href="#mentores">Mentores</a>
            <a href="#planos">Planos</a>
            <a href="#faq">Dúvidas</a>
          </nav>
          <span>© 2026 HORIZONTE EVENTUS</span>
        </div>
        <p className="section-container footer-disclaimer">Conteúdo educacional. Jogos e ativos digitais envolvem riscos e os resultados variam de pessoa para pessoa. A Horizonte Eventus não promete ganhos garantidos.</p>
      </footer>

      <a className="mobile-cta" href="#planos">Ver os planos <Arrow /></a>
    </main>
  );
}
