import Image from "next/image";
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
export default function Home() {
  return (
      <main className="min-h-screen bg-[#CDBE9F] text-[#211f1b]">
      <header className="sticky top-0 z-50 border-b border-[#ded4c0] bg-[#2B2216]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-18 w-18 items-center justify-center rounded-full  overflow-hidden">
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
                className="inline-block transition-all duration-600 hover:text-[#9b742e] hover:scale-115 text-[#CDBE9F]"
            >
              Nossa proposta
            </a>
            <a
                href="#planos"
               className="inline-block transition-all duration-600 hover:text-[#9b742e] hover:scale-120 text-[#CDBE9F]"
            >
              Planos
            </a>
          </div>

          <a
              href="#planos"
              className="inline-block rounded-full px-5 py-3 text-l font-medium transition-all duration-650 bg-[#CDBE9F] text-[#2B2216] hover:bg-[#C9A24B] hover:scale-110"
          >
            Conhecer a Horizonte
          </a>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-6 text-xs font-semibold tracking-[0.24em] text-[#2B2216]">
            EDUCAÇÃO · ESTRATÉGIA · TECNOLOGIA
          </p>

          <h1 className="max-w-2xl text-5xl font-medium leading-[1.08] tracking-tight md:text-7xl text-[#2B2216]">
            Sua próxima evolução começa com{" "}
            <span className="font-serif italic text-[#a17c3e]">
              estratégia.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#716a5d]">
            Aprenda a estruturar e otimizar farms digitais com conhecimento
            prático, organização e acompanhamento adequado ao seu nível.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#planos"
              className="rounded-full bg-[#a9813f] px-7 py-4 text-sm font-semibold text-[#2B2216] transition hover:bg-[#89672f]"
            >
              Explorar os planos ↗
            </a>

            <a
              href="#metodo"
              className="rounded-full border border-[#c9bda7] px-7 py-4 text-sm font-semibold transition hover:bg-[#eae1d1] text-[#2B2216]"
            >
              Conhecer a proposta
            </a>
          </div>

          <p className="mt-8 text-xs leading-6 text-[#8c8374]">
            Conhecimento, planejamento e acompanhamento.
            <br />
            Sem promessas de ganhos garantidos.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#2B2216] opacity-40 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl bg-[#2B2216] p-7 text-white shadow-2xl md:p-9">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs tracking-[0.22em] text-[#cbb58b]">
                  Horizonte Eventus
                </p>
                <h2 className="mt-2 text-xl font-medium">
                  Seu espaço de evolução
                </h2>
              </div>
              <span className="h-3 w-3 rounded-full bg-[#c4a15f] shadow-[0_0_18px_#c4a15f]" />
            </div>

            <p className="mt-7 text-xs tracking-[0.18em] text-[#a7a0b4]">
              UMA OPERAÇÃO MAIS ORGANIZADA
            </p>

            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b28d50]/20 text-xl text-[#d9bb80]">
                    ◈
                  </span>
                  <div>
                    <p className="font-medium">Conhecimento estruturado</p>
                    <p className="mt-1 text-sm text-[#aaa5b4]">
                      Conteúdos para acompanhar sua evolução
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b28d50]/20 text-xl text-[#d9bb80]">
                    ⌘
                  </span>
                  <div>
                    <p className="font-medium">Organização das farms</p>
                    <p className="mt-1 text-sm text-[#aaa5b4]">
                      Planejamento, custos e acompanhamento
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b28d50]/20 text-xl text-[#d9bb80]">
                    ↗
                  </span>
                  <div>
                    <p className="font-medium">Evolução com método</p>
                    <p className="mt-1 text-sm text-[#aaa5b4]">
                      Decisões orientadas por informações
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#aaa5b4]">
              <span>HORIZONTE · VISÃO DE FUTURO</span>
              <span className="text-[#d9bb80]">01 / 03</span>
            </div>
          </div>
        </div>
      </section>

      <section id="metodo" className="border-y border-[#ded4c0] bg-[#eee6d7]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#98743b]">
            NOSSA PROPOSTA
          </p>

          <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-tight md:text-5xl">
            Mais método. Mais organização. Mais clareza.
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="border-t border-[#c9bda7] pt-6"
              >
                <span className="text-sm text-[#a17c3e]">
                  {feature.number}
                </span>
                <h3 className="mt-5 text-2xl font-medium">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-[#716a5d]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="rounded-3xl bg-[#2B2216] px-7 py-12 text-center text-white md:px-16 md:py-16">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#d9bb80]">
            ENCONTRE SEU CAMINHO
          </p>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-medium md:text-5xl">
            Uma estrutura para cada etapa da sua jornada.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#c2bdca]">
            Conheça as opções de aprendizagem e acompanhamento que estamos
            preparando para a comunidade Horizonte.
          </p>
          <p className="mt-8 text-sm text-[#d9bb80]">
            Planos e inscrições em preparação.
          </p>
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
