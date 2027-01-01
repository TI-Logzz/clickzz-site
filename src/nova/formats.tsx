import { useEffect, useRef, useState, type ComponentType, type ReactNode, type RefObject } from 'react';
import { BarChart3, BookOpen, Check, ClipboardList, Flame, LayoutTemplate, MessageSquareText, PanelTopOpen, Presentation, Workflow, type LucideIcon } from 'lucide-react';
import { ANSWERS } from './data';
import { DeckDemo, EbookDemo, FormDemo, PageDemo, PopupDemo, QuizDemo } from './demos';
import { useLoop, wrap } from './kit';
import { Scene, type SceneId } from './scene';

type Props = { t: number };
const Rows = ({ rows, on }: { rows: [LucideIcon, string, string][]; /** Linha acesa agora. */ on: number }) => (
  <ul className="mt-7 grid gap-1.5 short:mt-4 short:gap-0">
    {rows.map(([Icon, title, text], i) => (
      <li key={title} className={`flex gap-3.5 rounded-2xl p-3.5 short:p-3 transition-colors duration-500 ${i === on ? 'bg-white/12' : ''}`}>
        <Icon className={`mt-0.5 size-5 shrink-0 transition-colors ${i === on ? 'text-lilac' : 'text-soft'}`} />
        <p className="leading-snug">
          <b className="text-[17px]">{title}</b>
          <span className={`mt-1 block text-soft ${i === on ? '' : 'snug:hidden short:hidden'}`}>{text}</span>
        </p>
      </li>
    ))}
  </ul>
);
const Points = ({ items }: { items: string[] }) => (
  <ul className="mt-7 grid gap-3 text-[17px] leading-snug">
    {items.map((t) => (
      <li key={t} className="flex gap-3">
        <Check className="mt-0.5 size-5 shrink-0 text-lilac" />
        {t}
      </li>
    ))}
  </ul>
);

const PageSide = ({ t }: Props) => (
  <Rows
    on={t < 2 ? 0 : t < 5 ? 1 : t < 7 ? 2 : 3}
    rows={[
      [MessageSquareText, 'Você pede conversando', '“Quero que pareça um filme, com o travesseiro flutuando à noite.”'],
      [LayoutTemplate, 'A IA monta a página inteira', 'Texto, imagens, animação e versão para celular.'],
      [Flame, 'O mapa de calor mostra o interesse', 'Onde as pessoas clicam e em que parte ficam mais tempo.'],
      [BarChart3, 'O analytics fecha a conta', 'Visitas, cliques por botão, compras e receita.'],
    ]}
  />
);
/** O mapa de caminhos do quiz: cada resposta leva a um resultado. */
const QuizSide = ({ t }: Props) => (
  <div aria-hidden className="mt-7 grid gap-2">
    {ANSWERS.map((a, i) => {
      const on = i === 0 && t >= 1;
      return (
        <div key={a.id} className={`grid grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] items-center transition-opacity duration-500 ${on || t < 1 ? '' : 'opacity-45'}`}>
          <span className={`rounded-xl border px-3.5 py-3 text-[15px] font-bold leading-tight ${on ? 'border-lilac bg-violet/40' : 'border-white/20'}`}>{a.label}</span>
          <i className={`h-0.5 transition-colors duration-500 ${on ? 'bg-lilac' : 'bg-white/25'}`} />
          <span className={`rounded-xl border px-3.5 py-3 text-[15px] leading-tight ${on && t >= 5 ? 'border-lilac bg-violet/40 font-bold' : 'border-white/20 text-soft'}`}>{a.fit}</span>
        </div>
      );
    })}
  </div>
);
/** As respostas chegando, inclusive a de quem parou no meio. */
const FormSide = ({ t }: Props) => (
  <div aria-hidden className="mt-7 overflow-hidden rounded-2xl border border-white/15 text-[15px]">
    {[
      ['Joana Ribeiro', t >= 6 ? 'Completo' : `Respondendo, ${Math.min(3, Math.floor(t / 2) + 1)} de 3`, t >= 6],
      ['Marcos Lima', 'Completo', true],
      ['Sem nome ainda', 'Parou na 2ª pergunta', false],
    ].map(([n, s, ok]) => (
      <p key={String(n)} className="flex items-center justify-between gap-4 border-b border-white/12 px-4 py-3.5 last:border-0">
        <b>{n}</b>
        <span className={ok ? 'text-[#8fe3b0]' : 'text-soft'}>{s}</span>
      </p>
    ))}
  </div>
);

type Format = {
  id: SceneId;
  icon: LucideIcon;
  name: string;
  title: string;
  text: string;
  Demo: ComponentType<Props>;
  steps: number;
  ms: number;
  side: ComponentType<Props>;
};
const FORMATS: Format[] = [
  {
    id: 'pagina',
    icon: LayoutTemplate,
    name: 'Página de venda',
    title: 'Páginas com cara de cinema, feitas em uma conversa.',
    text: 'Nada de modelo pronto igual ao de todo mundo. A IA cria a cena, escreve a oferta e anima cada parte.',
    Demo: PageDemo,
    steps: 8,
    ms: 2300,
    side: PageSide,
  },
  {
    id: 'quiz',
    icon: Workflow,
    name: 'Quiz',
    title: 'Perguntas que levam cada pessoa à oferta certa.',
    text: 'A pessoa responde tocando, vê um resultado feito para ela e chega ao preço já convencida.',
    Demo: QuizDemo,
    steps: 7,
    ms: 1700,
    side: QuizSide,
  },
  {
    id: 'popup',
    icon: PanelTopOpen,
    name: 'Exit Popup',
    title: 'Uma última conversa com quem ia embora.',
    text: 'O visitante faz menção de sair e o popup aparece com a resposta que faltava.',
    Demo: PopupDemo,
    steps: 7,
    ms: 1500,
    side: () => <Points items={['Funciona nas suas páginas e nos seus quizzes', 'Nasce com as cores e as fontes do projeto', 'Mostra quantas pessoas viram e quantas clicaram']} />,
  },
  {
    id: 'form',
    icon: ClipboardList,
    name: 'Formulário',
    title: 'Uma pergunta por tela, como em uma conversa.',
    text: 'Para mentorias, vagas, pesquisas e revendedores. Você recebe até as respostas de quem parou no meio.',
    Demo: FormDemo,
    steps: 9,
    ms: 1400,
    side: FormSide,
  },
  {
    id: 'ebook',
    icon: BookOpen,
    name: 'E-book',
    title: 'Um livro pronto para vender ou dar de brinde.',
    text: 'Você aprova o sumário e o texto. A IA cuida da capa, das imagens e da diagramação.',
    Demo: EbookDemo,
    steps: 6,
    ms: 1800,
    side: () => <Points items={['Capa, sumário e páginas numeradas', 'Texto aprovado por você antes de ir para o papel', 'Entregue em PDF, no formato A4']} />,
  },
  {
    id: 'palco',
    icon: Presentation,
    name: 'Apresentação',
    title: 'Slides de palco para lives, aulas e webinários.',
    text: 'Conte o tema e a oferta. A IA monta a sequência que prende a atenção e termina na venda.',
    Demo: DeckDemo,
    steps: 8,
    ms: 1700,
    side: () => <Points items={['Modo de apresentar em tela cheia, com as suas notas', 'Nova versão a partir de uma que já funcionou', 'Baixe em PDF ou em HTML animado']} />,
  },
];

function Card({ f, i }: { f: Format; i: number }) {
  const [ref, t] = useLoop(f.steps, f.ms, f.steps - 1);
  const { Demo, side: Side, icon: Icon } = f;
  return (
    <article
      id={`tipo-${f.id}`}
      ref={ref}
      className="relative isolate scroll-mt-14 overflow-hidden rounded-[28px] bg-deep text-ink shadow-[0_-8px_26px_-18px_#140b2673] lg:sticky lg:top-[126px] lg:grid lg:h-[max(520px,min(720px,calc(100svh-146px)))] lg:grid-rows-[minmax(0,1fr)] lg:grid-cols-[minmax(0,.62fr)_minmax(0,1fr)] lg:rounded-[36px]"
      style={{ marginTop: i ? undefined : 0 }}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_0%_100%,#8a4dff5c,transparent),radial-gradient(50%_60%_at_40%_0%,#dc4bff2e,transparent)]" />
      <div className="scene-side relative h-[350px] sm:h-[460px] lg:order-2 lg:h-full">
        <Scene id={f.id}>
          <Demo t={t} />
        </Scene>
      </div>
      <div className="flex min-h-0 flex-col justify-center px-6 pb-8 pt-2 sm:px-9 lg:py-8 lg:pl-11 lg:pr-4">
        <p className="flex items-center gap-2.5 text-lg font-bold text-lilac">
          <Icon className="size-5" />
          {f.name}
        </p>
        <h3 className="mt-3 text-[1.75rem] font-bold leading-[1.1] xl:text-[2.3rem] short:text-[1.75rem]">{f.title}</h3>
        <p className="mt-4 text-pretty text-[17px] leading-relaxed text-soft">{f.text}</p>
        <Side t={t} />
      </div>
    </article>
  );
}

/** Qual cartão está em exibição e se a lista está na tela. */
function useCurrent(list: RefObject<HTMLElement | null>) {
  const [at, setAt] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = list.current;
      if (!el) return;
      const { top, bottom } = el.getBoundingClientRect();
      // O próximo assume quando ocupa metade da tela.
      const shown = [...el.children].filter((c) => c.getBoundingClientRect().top < innerHeight / 2).length;
      setAt(Math.max(0, shown - 1));
      setOn(top <= 150 && bottom >= 260);
    };
    const ask = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', ask);
      removeEventListener('resize', ask);
    };
  }, [list]);
  return { at, on };
}

/** Faixa presa embaixo do menu, dizendo qual projeto está na tela. */
function NowShowing({ at: i, on, go }: { at: number; on: boolean; go: (i: number) => void }) {
  const { icon: Icon, name } = FORMATS[i]!;
  return (
    <div className={`fixed inset-x-0 top-[65px] z-40 border-b border-white/10 bg-night/95 text-ink backdrop-blur-md transition duration-300 ${!on ? 'invisible -translate-y-full opacity-0' : ''}`}>
      <div className={`${wrap} lg:hidden`}>
        <p className="flex h-12 items-center gap-2.5 text-lg font-bold">
          <Icon className="size-5 text-lilac" />
          <span key={i} className="swap">
            {name}
          </span>
          <span className="ml-auto text-[15px] font-medium tabular-nums text-soft">
            {i + 1} de {FORMATS.length}
          </span>
        </p>
        <div aria-hidden className="grid grid-cols-6 gap-1.5 pb-2.5">
          {FORMATS.map((f, n) => (
            <i key={f.id} className={`h-[3px] rounded-full transition-colors duration-500 ${n <= i ? 'bg-lilac' : 'bg-white/25'}`} />
          ))}
        </div>
      </div>
      <nav aria-label="Projeto em exibição" className={`${wrap} hidden grid-cols-6 gap-2 lg:grid`}>
        {FORMATS.map((f, n) => (
          <button key={f.id} type="button" aria-current={n === i ? 'true' : undefined} onClick={() => go(n)} className={`relative flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap text-[15px] transition-colors ${n === i ? 'font-bold text-ink' : 'font-medium text-soft hover:text-ink'}`}>
            <f.icon className={`size-[18px] shrink-0 ${n === i ? 'text-lilac' : ''}`} />
            {f.name}
            <span aria-hidden className={`absolute inset-x-0 bottom-0 h-[3px] rounded-full transition-colors duration-500 ${n === i ? 'bg-lilac' : ''}`} />
          </button>
        ))}
      </nav>
    </div>
  );
}

/** Os tipos de projeto. Em telas largas, um cartão cobre o outro conforme a rolagem. */
export function Formats(): ReactNode {
  const [hover, setHover] = useState(-1);
  const list = useRef<HTMLDivElement>(null);
  const { at, on } = useCurrent(list);
  // Cartão preso à rolagem já conta como "na tela" para o navegador, então a posição é somada à mão.
  const go = (i: number) => {
    const el = list.current;
    if (!el) return;
    const cards = [...el.children] as HTMLElement[];
    const before = cards.slice(0, i).reduce((sum, c) => sum + c.offsetHeight + parseFloat(getComputedStyle(el).rowGap), 0);
    scrollTo({ top: el.getBoundingClientRect().top + scrollY + before - 126 });
  };
  return (
    <section id="formatos" className="wash py-24 text-pen md:py-32">
      <div className={wrap}>
        <h2 className="max-w-3xl text-[2.05rem] font-bold leading-[1.08] sm:text-5xl">Seis tipos de projeto. Todos criados com IA.</h2>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-pensoft">Escolha o que quer criar, conte o que você vende e veja ficar pronto. Aqui, a mesma loja de travesseiros usa os seis.</p>
        <nav aria-label="Tipos de projeto" className="mt-9 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {FORMATS.map((f, i) => (
            <a key={f.id} href={`#tipo-${f.id}`} onClick={(e) => { e.preventDefault(); go(i); }} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(-1)} className={`flex min-h-14 items-center gap-2.5 rounded-2xl border px-4 text-[15px] font-bold leading-tight transition-colors ${hover === i ? 'border-[#6a22d8] bg-white text-[#6a22d8]' : 'border-pen/15'}`}>
              <f.icon className="size-5 shrink-0 text-[#6a22d8]" />
              {f.name}
            </a>
          ))}
        </nav>
        <div ref={list} className="mt-8 grid gap-5 lg:gap-[12vh]">
          {FORMATS.map((f, i) => (
            <Card key={f.id} f={f} i={i} />
          ))}
        </div>
      </div>
      <NowShowing at={at} on={on} go={go} />
    </section>
  );
}
