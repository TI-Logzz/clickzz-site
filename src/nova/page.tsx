import { useState } from 'react';
import { ArrowDown, ArrowRight, Check, ChevronDown } from 'lucide-react';
import { APP, FAQ, LINKS, PLANS, SCENES, VERSUS, type Cycle } from './data';
import { Film, media } from './film';
import { brl, Title, useLoop, wrap } from './kit';
import { CatalogScreen, Phone, QuizScreen } from './phone';
import { Journey } from './journey';
import { Paths } from './paths';
import { Build } from './build';
import { Formats } from './formats';
import { Speed } from './speed';
import { AbTest } from './ab';
import { Insight } from './insight';
import { Coins } from './coins';

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-night/95 backdrop-blur-md">
      <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
        <a href="#topo" aria-label="Clickzz, início">
          <img src={media('logo.webp')} alt="Clickzz" className="h-7 w-auto" />
        </a>
        <nav aria-label="Principal" className="hidden whitespace-nowrap text-sm text-soft lg:flex lg:gap-4 xl:gap-8 xl:text-[15px]">
          {[
            ['#caminho', 'Como funciona'],
            ['#formatos', 'Projetos'],
            ['#criacao', 'Criação com IA'],
            ['#dados', 'Resultados'],
            ['#teste-ab', 'Teste A/B'],
            ['#planos', 'Planos'],
          ].map(([h, t]) => (
            <a key={h} href={h} className="hover:text-ink">
              {t}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <a href={LINKS.login} className="inline-flex min-h-11 items-center px-3 font-medium">
            Entrar
          </a>
          <a href={LINKS.signup} className="btn btn-main !min-h-11 whitespace-nowrap !px-4 text-[15px]">
            <span>
              Criar conta<span className="hidden sm:inline"> grátis</span>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}

/** Resumo do caminho no cartão do topo: o que acontece com um clique. */
const TRAIL = [
  [SCENES[0]!.when, 'Marina toca no anúncio'],
  [SCENES[1]!.when, 'O quiz descobre que ela dorme de lado'],
  [SCENES[2]!.when, 'A página mostra o travesseiro certo'],
  ['23h53', 'Pedido feito'],
];
function Hero() {
  const [ref, step] = useLoop(TRAIL.length + 2, 1500, TRAIL.length);
  return (
    <section id="topo" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-20 h-[56svh] lg:h-full">
        <Film id="clique" motion priority className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-night to-transparent lg:hidden" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_16%,var(--color-night)_50%)] lg:bg-[linear-gradient(90deg,#140b26e6_14%,#140b2699_40%,transparent_58%),linear-gradient(to_top,var(--color-night),transparent_30%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_0%_100%,#8a4dff73,transparent),radial-gradient(46%_50%_at_40%_0%,#3a7bff33,transparent),radial-gradient(40%_50%_at_66%_100%,#dc4bff3b,transparent)]" />
      <div ref={ref} className={`${wrap} grid flex-1 content-end gap-9 pb-12 pt-[42svh] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,.72fr)] lg:items-end lg:pb-16 lg:pt-28`}>
        <div>
          <h1 className="max-w-[41rem] text-[clamp(2.05rem,9vw,2.7rem)] font-bold leading-[1.06] md:text-[3rem] xl:text-[3.3rem]">
            Crie sozinho, em minutos, páginas e quizzes que transformam <span className="ink-grad">cliques em vendas</span>.
          </h1>
          <p className="mt-6 max-w-[34rem] text-pretty text-lg leading-relaxed text-[#ddd4ee]">
            Sem designer, sem programador e sem tela em branco. Você conta o que vende e a IA monta tudo. Depois, a Clickzz mostra onde cada visitante desistiu e corrige com você.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={LINKS.signup} className="btn btn-main text-lg">
              Criar meu primeiro projeto
            </a>
            <a href="#caminho" className="btn">
              Seguir um clique <ArrowDown className="size-5" />
            </a>
          </div>
          <p className="mt-5 text-[15px] text-soft">Grátis para começar. Planos a partir de R$&nbsp;97 por mês.</p>
        </div>
        <ol aria-label="Exemplo do caminho de um clique" className="w-full max-w-md rounded-3xl border border-white/15 bg-night/85 p-6 shadow-2xl lg:justify-self-end">
          {TRAIL.map(([when, what], i) => (
            <li key={when} className={`relative grid grid-cols-[14px_52px_minmax(0,1fr)] items-start gap-3 pb-4 transition-opacity duration-700 last:pb-0 ${i <= step ? '' : 'opacity-30'}`}>
              {i < TRAIL.length - 1 && <i aria-hidden className={`absolute bottom-[-6px] left-[6px] top-[18px] w-0.5 transition-colors duration-700 ${i < step ? 'bg-lilac' : 'bg-white/20'}`} />}
              <i aria-hidden className={`mt-[6px] size-3.5 rounded-full border-2 transition-colors duration-500 ${i <= step ? 'border-lilac bg-lilac' : 'border-white/40'}`} />
              <span className="tabular-nums text-soft">{when}</span>
              <b className="leading-snug">{what}</b>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** A tese: o clique é igual para todos; o destino, não. */
function Thesis() {
  return (
    <section className="wash overflow-x-clip py-24 text-pen md:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-20`}>
        <div>
          <h2 className="max-w-2xl text-[2.05rem] font-bold leading-[1.08] sm:text-5xl md:text-[3.4rem]">O clique custa igual para todo mundo. O que vem depois dele, não.</h2>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-pensoft">
            Você e o seu concorrente pagam para falar com a mesma pessoa. Um joga ela em uma lista de produtos. O outro pergunta o que ela precisa e responde na hora.
          </p>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-pensoft">
            Esse caminho entre o clique e a compra é a parte que você controla. <b className="text-pen">É ela que a Clickzz constrói, mede e melhora.</b>
          </p>
        </div>
        <div className="flex justify-center gap-4 sm:gap-8">
          {(
            [
              ['Onde o clique costuma cair', <CatalogScreen key="a" />],
              ['Onde ele cai com a Clickzz', <QuizScreen key="b" picked="lado" />],
            ] as const
          ).map(([t, screen], i) => (
            <figure key={t} className={`w-min ${i ? '' : 'pt-8 sm:pt-14'}`}>
              <div aria-hidden className="[zoom:.58] min-[430px]:[zoom:.68] sm:[zoom:.95]">
                <Phone className={i ? '!shadow-[0_40px_80px_-20px_#6a22d88c]' : '!shadow-none'}>{screen}</Phone>
              </div>
              <figcaption className={`mt-4 text-center text-[15px] font-bold leading-snug sm:text-base ${i ? 'text-[#6a22d8]' : 'text-pensoft'}`}>{t}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Versus() {
  return (
    <section className="wash py-24 text-pen md:py-32">
      <div className={wrap}>
        <h2 className="max-w-3xl text-[2.05rem] font-bold leading-[1.08] sm:text-5xl">Quem testa mais caminhos encontra o que vende.</h2>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-pensoft">Ninguém acerta a página na primeira. A diferença está no quanto custa, em tempo e dinheiro, tentar a segunda.</p>
        <div className="mt-12 grid gap-4 md:gap-0">
          <div aria-hidden className="hidden grid-cols-[.8fr_1.1fr_1.1fr] md:grid">
            <span />
            <p className="px-7 pb-4 text-xl font-bold text-pensoft">Por conta própria</p>
            <p className="rounded-t-3xl bg-[linear-gradient(110deg,#21124a,#4a1e8a)] px-7 pb-2 pt-6 text-xl font-bold text-ink">Com a Clickzz</p>
          </div>
          {VERSUS.map(([k, no, yes], i) => (
            <div key={k} className="grid overflow-hidden rounded-3xl border border-pen/15 md:grid-cols-[.8fr_1.1fr_1.1fr] md:overflow-visible md:rounded-none md:border-0">
              <h3 className="px-6 pt-5 text-xl font-bold md:border-t md:border-pen/15 md:px-0 md:py-6">{k}</h3>
              <p className="px-6 pb-5 pt-2 text-lg leading-snug text-pensoft md:border-t md:border-pen/15 md:px-7 md:py-6">
                <span className="sr-only">Por conta própria: </span>
                {no}
              </p>
              <p className={`flex gap-3 bg-[linear-gradient(110deg,#21124a,#4a1e8a)] px-6 py-5 text-lg font-medium leading-snug text-ink md:border-t md:border-white/15 md:px-7 md:py-6 ${i === VERSUS.length - 1 ? 'md:rounded-b-3xl' : ''}`}>
                <Check className="mt-0.5 size-5 shrink-0 text-lilac" />
                <span>
                  <span className="sr-only">Com a Clickzz: </span>
                  {yes}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** O que se liga à Clickzz, na ordem em que o cliente passa. */
function Connect() {
  return (
    <section id="integracoes" className="glow-core py-24 md:py-32">
      <div className={wrap}>
        <Title sub="A Clickzz cuida do meio do caminho e se liga ao que você já usa nas duas pontas.">Entra a sua oferta. Sai um cliente identificado.</Title>
        <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 lg:grid-cols-3 lg:gap-12">
          <div>
            <h3 className="text-2xl font-bold">Antes do clique</h3>
            <img src={media('brainzz.webp')} alt="Brainzz" className="mt-6 h-8 w-auto" />
            <p className="mt-4 text-lg leading-relaxed text-soft">Criou a oferta na Brainzz? Importe com um clique: argumentos, objeções e imagens já entram na página.</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">Durante a visita</h3>
            <p className="mt-6 text-lg font-bold leading-8">Meta, TikTok e Google Tag Manager</p>
            <p className="mt-4 text-lg leading-relaxed text-soft">Os seus pixels em cada projeto, no seu próprio domínio. O anúncio fica sabendo quem avançou e quem comprou.</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">Depois do sim</h3>
            <p className="mt-6 flex h-8 items-center gap-6">
              <img src={media('logzz.svg')} alt="Logzz" className="h-8 w-auto brightness-0 invert" />
              <img src={media('chatzz.webp')} alt="Chatzz" className="h-9 w-auto" />
            </p>
            <p className="mt-4 text-lg leading-relaxed text-soft">Vende pela Logzz? O botão da página leva ao seu checkout, e cada venda volta para a Clickzz com o valor. Os contatos seguem por webhook para a Chatzz ou para onde você quiser.</p>
          </div>
        </div>
        <div className="glass mt-14 grid gap-6 rounded-3xl p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
          <div>
            <h3 className="text-2xl font-bold leading-tight sm:text-3xl">Ou peça direto no Claude e no ChatGPT.</h3>
            <p className="mt-3 text-lg leading-relaxed text-soft">Conecte a sua conta uma vez e crie, ajuste e consulte os seus projetos conversando.</p>
            <a href={LINKS.mcp} className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold underline decoration-lilac underline-offset-4">
              Ver como conectar <ArrowRight className="size-4" />
            </a>
          </div>
          <div className="grid gap-3 text-[17px] leading-snug">
            <p className="max-w-[88%] justify-self-end rounded-2xl bg-ink px-4 py-3 text-pen">Em qual parte da página do travesseiro as pessoas mais desistem?</p>
            <p className="max-w-[88%] rounded-2xl bg-violet/35 px-4 py-3">Logo depois de “Como é feito”: de cada 100 visitantes, 74 chegam ali e 39 seguem. Quer que eu rode o diagnóstico?</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [cycle, setCycle] = useState<Cycle>('monthly');
  const k = cycle === 'monthly' ? 0 : 1;
  return (
    <section id="planos" className="glow py-24 md:py-32">
      {/* Links antigos para clickzz.com.br/#prices continuam chegando aos planos. */}
      <span id="prices" />
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Title sub="Os planos mudam em volume: quantos projetos ficam no ar, quantos contatos cabem e quantas moedas a IA tem para trabalhar.">Comece grátis. Cresça quando vender.</Title>
          <div role="group" aria-label="Ciclo de cobrança" className="flex rounded-2xl border border-line p-1">
            {(
              [
                ['monthly', 'Mensal'],
                ['yearly', 'Anual'],
              ] as const
            ).map(([c, t]) => (
              <button key={c} type="button" aria-pressed={c === cycle} onClick={() => setCycle(c)} className={`min-h-11 cursor-pointer rounded-xl px-5 font-bold ${c === cycle ? 'bg-ink text-pen' : 'text-soft'}`}>
                {t}
                {c === 'yearly' && <span className="ml-2 text-[13px] font-medium">até 40% menos</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PLANS.map((p) => {
            const main = p.name === 'Starter';
            const price = p[cycle];
            return (
              <article key={p.name} className={`flex flex-col rounded-3xl p-7 ${main ? 'bg-paper text-pen shadow-[0_40px_90px_-30px_#a03dffb3]' : 'glass'}`}>
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className={main ? 'text-pensoft' : 'text-soft'}>{p.tagline}</p>
                <p className="mt-7 text-5xl font-bold tracking-tight">{price ? brl(price) : 'R$ 0'}</p>
                <p className={`mt-1 min-h-6 text-[15px] ${main ? 'text-pensoft' : 'text-soft'}`}>{!price ? 'sem prazo para acabar' : k ? `por ano, ou ${brl(price / 12, 2)} por mês` : 'por mês'}</p>
                <ul className="mb-8 mt-7 grid gap-3">
                  {[p.coins[k]!, ...p.items].map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check className={`mt-0.5 size-5 shrink-0 ${main ? 'text-[#6a22d8]' : 'text-lilac'}`} />
                      {t}
                    </li>
                  ))}
                </ul>
                <a href={p.id ? `${APP}/checkout/plano?plan=${p.id}&cycle=${cycle}` : LINKS.signup} className={`btn mt-auto ${main ? 'btn-main' : 'btn-line'}`}>
                  {p.id ? `Assinar ${p.name}` : 'Criar conta grátis'}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <>
      <section className="glow-flip pb-24 pt-10 md:pb-32">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]`}>
          <h2 className="text-[2.05rem] font-bold leading-[1.08] sm:text-5xl">Perguntas frequentes</h2>
          <div className="border-t border-line">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-2xl pb-6 text-lg leading-relaxed text-soft">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="relative isolate flex min-h-[82svh] items-end overflow-hidden">
        <Film id="manha" motion className="absolute inset-0 -z-20" />
        <div aria-hidden className="absolute -inset-px -z-10 bg-[linear-gradient(to_top,var(--color-night)_8%,transparent_62%),linear-gradient(90deg,#140b26cc,#140b2659_46%,transparent_66%),radial-gradient(50%_70%_at_0%_100%,#8a4dff73,transparent)]" />
        <div className={`${wrap} pb-16 pt-40 md:pb-20`}>
          <h2 className="max-w-2xl text-[2.5rem] font-bold leading-[1.04] md:text-6xl">O clique você já paga. Falta o caminho.</h2>
          <a href={LINKS.signup} className="btn btn-main mt-9 text-lg">
            Criar meu primeiro projeto <ArrowRight className="size-5" />
          </a>
        </div>
      </section>
      <footer className="border-t border-line py-8">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[15px] text-soft`}>
          <img src={media('logo.webp')} alt="Clickzz" className="h-6 w-auto" />
          <p>© 2026 Clickzz. Todos os direitos reservados.</p>
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6">
            {[
              [LINKS.terms, 'Termos de uso'],
              [LINKS.privacy, 'Privacidade'],
              [LINKS.login, 'Entrar'],
            ].map(([h, t]) => (
              <a key={t} href={h} className="inline-flex min-h-11 items-center hover:text-ink">
                {t}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}

export function NovaPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Thesis />
        <Journey />
        <Paths />
        <Formats />
        <Build />
        <Speed />
        <Insight />
        <AbTest />
        <Versus />
        <Connect />
        <Pricing />
        <Coins />
        <Closing />
      </main>
    </>
  );
}
