import type { ReactNode } from 'react';
import { Check, ChevronRight, Menu, PackageCheck, ShoppingBag, X } from 'lucide-react';
import { ANSWERS, PRODUCT, QUESTION, type AnswerId, type ScreenId } from './data';
import { media } from './film';
import { brl } from './kit';

/** Celular desenhado em 270 px de largura. Para outro tamanho, use `zoom` na classe. */
export function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`w-[270px] shrink-0 rounded-[38px] bg-[#0b0614] p-[9px] shadow-[0_40px_90px_-20px_#05010fcc] ring-1 ring-white/20 ${className}`}>
      <div className="relative h-[534px] overflow-hidden rounded-[30px] bg-white text-[14px] leading-snug text-pen">{children}</div>
    </div>
  );
}

const Bar = ({ children }: { children?: ReactNode }) => (
  <div className="flex h-12 items-center justify-between border-b border-pen/10 px-4 text-[13px] font-bold">
    <span>{PRODUCT.shop}</span>
    {children ?? <Menu className="size-4 text-pensoft" />}
  </div>
);
const Button = ({ children }: { children: ReactNode }) => (
  <span className="flex h-11 items-center justify-center rounded-xl bg-[#6a22d8] font-bold text-white">{children}</span>
);

export function AdScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-4 pb-3 pt-5">
        <img src={media('travesseiro.webp')} alt="" className="size-9 rounded-full object-cover" />
        <p className="leading-tight">
          <b>{PRODUCT.shop}</b>
          <br />
          <span className="text-[12px] text-pensoft">Patrocinado</span>
        </p>
      </div>
      <p className="px-4 pb-3 text-[15px]">Acordou com o pescoço duro de novo? Talvez o travesseiro não seja da sua altura.</p>
      <img src={media('camada.webp')} alt="" className="min-h-0 w-full flex-1 object-cover" />
      <div className="tap relative flex items-center justify-between gap-3 bg-[#f1ebfc] px-4 py-4">
        <b className="text-[15px]">Descubra a sua altura</b>
        <ChevronRight className="size-5" />
      </div>
    </div>
  );
}

export function QuizScreen({ picked }: { picked?: AnswerId }) {
  return (
    <div className="flex h-full flex-col">
      <Bar />
      <div className="px-4 pt-4">
        <div className="h-1.5 rounded-full bg-[#ebe3f9]">
          <div className="h-full w-1/3 rounded-full bg-[#6a22d8]" />
        </div>
        <p className="mt-5 text-[21px] font-extrabold leading-tight tracking-tight">{QUESTION}</p>
        <p className="mt-1 text-pensoft">Isso define a altura certa para você.</p>
      </div>
      <div className="mt-4 grid gap-2.5 px-4">
        {ANSWERS.map((a) => (
          <div key={a.id} className={`relative flex items-center gap-3 overflow-hidden rounded-2xl border-2 pr-3 transition-colors duration-500 ${picked === a.id ? 'tap border-[#6a22d8] bg-[#f4edff]' : 'border-pen/10'}`}>
            <img src={media(`${a.id}.webp`)} alt="" className="h-[102px] w-[112px] object-cover" />
            <b className="text-[15px] leading-tight">{a.label}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PageScreen({ answer = 'lado' }: { answer?: AnswerId }) {
  const a = ANSWERS.find((x) => x.id === answer)!;
  return (
    <div className="flex h-full flex-col">
      <Bar>
        <ShoppingBag className="size-4 text-pensoft" />
      </Bar>
      <img src={media(`${a.id}.webp`)} alt="" className="h-[178px] w-full object-cover" />
      <div className="flex flex-1 flex-col px-4 pb-4 pt-4">
        <p className="text-[12.5px] font-bold text-[#6a22d8]">Para quem dorme {a.label.toLowerCase()}</p>
        <p className="mt-1 text-[20px] font-extrabold leading-[1.12] tracking-tight">{a.title}</p>
        <p className="mt-2 text-pensoft">{a.text}</p>
        <div className="mt-auto">
          <p className="mb-2.5 flex items-baseline justify-between gap-2">
            <span className="text-[13px]">{PRODUCT.name}</span>
            <b className="text-[16px]">{brl(PRODUCT.price, 2)}</b>
          </p>
          <Button>Quero o meu</Button>
        </div>
      </div>
    </div>
  );
}

export function PopupScreen() {
  return (
    <div className="relative h-full">
      <PageScreen />
      <div className="absolute inset-0 flex items-center bg-[#140b26b8] p-4">
        <div className="w-full overflow-hidden rounded-2xl bg-white">
          <div className="relative">
            <img src={media('travesseiro.webp')} alt="" className="h-28 w-full object-cover" />
            <X className="absolute right-3 top-3 size-5" />
          </div>
          <div className="p-4">
            <p className="text-[19px] font-extrabold leading-tight tracking-tight">Durma 30 noites antes de decidir.</p>
            <p className="mb-4 mt-2 text-pensoft">Não se adaptou? A gente busca na sua casa e devolve o dinheiro.</p>
            <Button>Quero testar</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrderScreen() {
  return (
    <div className="flex h-full flex-col">
      <Bar />
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-[#dff6e7] text-[#137a3f]">
          <PackageCheck className="size-8" />
        </span>
        <p className="mt-5 text-[21px] font-extrabold leading-tight tracking-tight">Pedido entregue</p>
        <p className="mt-2 text-pensoft">
          {PRODUCT.name}, {ANSWERS[0].fit.toLowerCase()}
        </p>
        <img src={media('travesseiro.webp')} alt="" className="mt-6 w-full rounded-2xl" />
      </div>
    </div>
  );
}

/** Para onde o clique costuma ir: uma lista igual para todo mundo. */
export function CatalogScreen() {
  return (
    <div className="flex h-full flex-col grayscale">
      <Bar />
      <p className="px-4 pt-4 text-[17px] font-bold">Travesseiros</p>
      <p className="px-4 text-pensoft">48 produtos</p>
      <div className="mt-3 grid grid-cols-2 gap-2.5 px-4">
        {['50 x 70 cm', '45 x 65 cm', 'Kit com 2', 'Kit com 4', 'Viagem', 'Infantil'].map((t) => (
          <div key={t} className="rounded-xl border border-pen/10 p-1.5">
            <img src={media('travesseiro.webp')} alt="" className="aspect-[4/3] w-full rounded-lg object-cover opacity-70" />
            <p className="px-1 pt-1.5 text-[12px] text-pensoft">Travesseiro {t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Screen({ id }: { id: ScreenId }) {
  if (id === 'ad') return <AdScreen />;
  if (id === 'quiz') return <QuizScreen picked="lado" />;
  if (id === 'page') return <PageScreen />;
  if (id === 'popup') return <PopupScreen />;
  return <OrderScreen />;
}

export const Done = () => <Check className="size-5 shrink-0 text-lilac" />;
