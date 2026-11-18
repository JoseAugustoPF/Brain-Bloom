import Image from "next/image";
import { BorderBeamCard, ScrollReveal } from "./components/MotionPrimitives";

const features = [
  {
    number: "01",
    title: "Aprenda",
    description:
      "Acesse conteúdos organizados para desenvolver suas habilidades e entender melhor as farms digitais.",
  },
  {
    number: "02",
    title: "Organize",
    description:
      "Estruture sua operação, acompanhe custos e mantenha suas informações em um só lugar.",
  },
  {
    number: "03",
    title: "Otimize",
    description:
      "Use dados, planejamento e acompanhamento para identificar oportunidades de melhoria.",
  },
];

const alvoradaItems = [
  "Introdução ao mercado de fazendas digitais",
  "Materiais introdutórios de apresentação aos principais jogos do momento",
  "Acesso à videoaulas com estratégias de eficiência e maximização de farm's",
];

const zeniteItems = [
  "Acesso à plataforma IDLE labs com todos os melhores jogos pré selecionados",
  "Acesso à suportes diários com os mentores Miguel e Isaac",
  "Atendimentos sob demanda e tira-dúvidas com o mentor Paniagua",
  "Acesso à uma mentoria semanal em grupo",
];

const horizonteItems = [
  "Acesso à duas mentorias individuais por semana de até 45 minutos com o mentor Paniagua",
  "Prioridade no suporte dos mentores Miguel Damasceno e Isaac Daniel",
  "Informações sobre atualizações e futuros lançamentos da Horizonte Eventus",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#CDBE9F] text-[#211f1b]">
      <header className="sticky top-0 z-50 border-b border-[#ded4c0] bg-[#2B2216]/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a
            href="#"
            className="group flex items-center gap-3 transition-transform duration-300 active:scale-[0.98]"
          >
            <span className="flex h-18 w-18 items-center justify-center overflow-hidden rounded-full transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/SímboloHE.png"
                alt="Horizonte Eventus"
                width={60}
                height={1}
                className="h-full w-full object-cover"
              />
            </span>
            <span>
              <span className="block text-xl font-bold tracking-[0.1em] text-[#EFE6D3]">
                HORIZONTE
              </span>
              <span className="block text-l tracking-[0.15em] text-[#C9A24B]">
                EVENTUS
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-l md:flex">
            <a
              href="#metodo"
              className="inline-block text-[#CDBE9F] transition-all duration-300 hover:scale-105 hover:text-[#C9A24B] active:scale-95"
            >
              Nossa proposta
            </a>
            <a
              href="#planos"
              className="inline-block text-[#CDBE9F] transition-all duration-300 hover:scale-105 hover:text-[#C9A24B] active:scale-95"
            >
              Planos
            </a>
          </div>

          <a
            href="#planos"
            className="inline-block rounded-full bg-[#CDBE9F] px-5 py-3 text-l font-medium text-[#2B2216] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#C9A24B] hover:shadow-lg active:scale-95"
          >
            Conhecer a Horizonte
          </a>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
        <ScrollReveal>
          <p className="mb-6 text-xs font-semibold tracking-[0.24em] text-[#2B2216]">
            MENTORIA - ESTRATÉGIA - FARMING
          </p>

          <h1 className="max-w-2xl text-5xl font-medium leading-[1.08] tracking-tight text-[#2B2216] md:text-7xl">
            Dê o primeiro passo à um mercado{" "}
            <span className="font-serif italic text-[#a17c3e]">
              pouco explorado.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#716a5d]">
            Aprenda a extrair de maneira útil o potencial do seu PC que pode
            gerar uma renda extra no fim do mês.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#planos"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#a9813f] px-7 py-4 text-sm font-semibold text-[#2B2216] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#89672f] hover:shadow-[0_10px_25px_-8px_rgba(43,34,22,0.45)] active:translate-y-0 active:scale-[0.97]"
            >
              <span>Explorar os planos</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 animate-arrow-down transition-transform duration-300 group-hover:translate-y-0.5"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </a>

            <a
              href="#metodo"
              className="rounded-full border border-[#c9bda7] px-7 py-4 text-sm font-semibold text-[#2B2216] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a17c3e] hover:bg-[#eae1d1] active:translate-y-0 active:scale-[0.97]"
            >
              Conhecer a proposta
            </a>
          </div>

          <p className="mt-8 text-xs leading-6 text-[#8c8374]">
            Conhecimento, planejamento e acompanhamento.
            <br />
            Sem promessas de ganhos garantidos.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={140} className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#2B2216] opacity-40 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl bg-[#2B2216] p-7 text-white shadow-2xl transition-transform duration-500 hover:-translate-y-1 md:p-9">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs tracking-[0.22em] text-[#cbb58b]">
                  Horizonte Eventus
                </p>
                <h2 className="mt-2 text-xl font-medium">
                  trilha de aprendizado
                </h2>
              </div>
              <span className="h-3 w-3 animate-pulse rounded-full bg-[#c4a15f] shadow-[0_0_18px_#c4a15f]" />
            </div>

            <p className="mt-7 text-xs tracking-[0.18em] text-[#a7a0b4]">
              ORGANIZAÇÃO OPERACIONAL
            </p>

            <div className="mt-4 space-y-3">
              <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c4a15f]/40 hover:bg-white/[0.08] active:scale-[0.99]">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b28d50]/20 text-xl text-[#d9bb80] transition-transform duration-300 group-hover:scale-110">
                    ◈
                  </span>
                  <div>
                    <p className="font-medium">Introdução aos IDLE&apos;s</p>
                    <p className="mt-1 text-sm text-[#aaa5b4]">
                      Conheça as fazendas do momento.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c4a15f]/40 hover:bg-white/[0.08] active:scale-[0.99]">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b28d50]/20 text-xl text-[#d9bb80] transition-transform duration-300 group-hover:scale-110">
                    ⌘
                  </span>
                  <div>
                    <p className="font-medium">Manutenções e fiscalizações</p>
                    <p className="mt-1 text-sm text-[#aaa5b4]">
                      Entenda como mantê-las AFK&apos;s
                    </p>
                  </div>
                </div>
              </div>

              <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c4a15f]/40 hover:bg-white/[0.08] active:scale-[0.99]">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b28d50]/20 text-xl text-[#d9bb80] transition-transform duration-300 group-hover:scale-110">
                    ↗
                  </span>
                  <div>
                    <p className="font-medium">Colheita da Safra $</p>
                    <p className="mt-1 text-sm text-[#aaa5b4]">
                      Comece a ver os crypto-frutos
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#aaa5b4]">
              <span>HORIZONTE - EVENTUS</span>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section id="metodo" className="border-y border-[#ded4c0] bg-[#eee6d7]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <ScrollReveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#98743b]">
              NOSSA PROPOSTA
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-tight md:text-5xl">
              Mais método. Mais organização. Mais clareza.
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.number} delay={index * 110}>
                <article className="group h-full border-t border-[#c9bda7] pt-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#a17c3e]">
                  <span className="inline-block text-sm text-[#a17c3e] transition-transform duration-300 group-hover:translate-x-1">
                    {feature.number}
                  </span>
                  <h3 className="mt-5 text-2xl font-medium transition-colors duration-300 group-hover:text-[#7c5c28]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-7 text-[#716a5d]">
                    {feature.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <ScrollReveal className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#98743b]">
            ENCONTRE SEU CAMINHO
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium tracking-tight text-[#2B2216] md:text-5xl">
            Uma estrutura para cada etapa da sua jornada.
          </h2>
        </ScrollReveal>

        <div className="grid items-stretch gap-7 lg:grid-cols-[1fr_1.12fr_0.92fr] lg:items-center">
          {/* Quadrado Esquerda: Alvorada */}
          <ScrollReveal delay={80} className="h-full">
            <article className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0B0B0C] p-7 text-white shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B]/35 active:scale-[0.99]">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#9d988c]">
                  PLANO 01
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                  Alvorada
                </h3>

                <p className="mt-4 text-3xl font-bold tracking-tight text-white">
                  R$59,90
                </p>

                <p className="mt-3 text-sm leading-6 text-[#b3aea3]">
                  Alvorada simboliza o início, o nascer, o despertar.
                </p>

                <div className="my-6 h-px bg-white/10" />

                <ul className="space-y-3 text-sm leading-6 text-[#ddd7cb]">
                  {alvoradaItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A24B]/70" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>

          {/* Quadrado Central: Zênite (maior + rastro dourado na borda) */}
          <ScrollReveal delay={160} className="h-full lg:-my-4">
            <BorderBeamCard radius={24} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-[#C9A24B]/30 bg-[#0B0B0C] p-8 text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] md:p-9">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium tracking-[0.2em] text-[#C9A24B]">
                      PLANO 02
                    </p>
                  </div>
                  <h3 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                    Zênite
                  </h3>

                  <p className="mt-4 text-4xl font-bold tracking-tight text-[#C9A24B]">
                    R$109,90
                  </p>

                  <p className="mt-3 text-sm leading-6 text-[#c5bfb2]">
                    Ascensão à um ponto mais alto da trajetória.
                  </p>

                  <div className="my-6 h-px bg-white/15" />

                  <p className="mb-3 text-sm font-medium text-[#C9A24B]">
                    Tudo do plano Alvorada +
                  </p>

                  <ul className="space-y-3 text-sm leading-6 text-[#ece6da]">
                    {zeniteItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A24B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </BorderBeamCard>
          </ScrollReveal>

          {/* Quadrado Direita: Horizonte (azul escuro elegante, refinado e mais esbelto) */}
          <ScrollReveal delay={240} className="h-full">
            <article className="group flex h-full flex-col justify-between rounded-3xl border border-[#2c4a70]/50 bg-gradient-to-b from-[#0D1B2E] to-[#08111E] p-7 text-white shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#4b79b3]/70 active:scale-[0.99]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#8fb3e0]">
                    PLANO 03
                  </p>
                  <span className="rounded-sm bg-[#8fb3e0]/15 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#cfe2fb]">
                    LIMITE de 6 alunos
                  </span>
                </div>

                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                  Horizonte
                </h3>

                <p className="mt-4 text-3xl font-bold tracking-tight text-white">
                  R$249,90
                </p>

                <p className="mt-3 text-sm leading-6 text-[#b3c5dc]">
                  Visão de possibilidades que expandem o horizonte.
                </p>

                <div className="my-6 h-px bg-[#8fb3e0]/15" />

                <p className="mb-3 text-sm font-medium text-[#8fb3e0]">
                  Tudo do plano Zênite +
                </p>

                <ul className="space-y-3 text-sm leading-6 text-[#dbe7f6]">
                  {horizonteItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8fb3e0]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      <footer className="border-t border-[#ded4c0]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-[#716a5d] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Horizonte Studio.</p>
          <p>Educação digital com estratégia e organização.</p>
        </div>
      </footer>
    </main>
  );
}
