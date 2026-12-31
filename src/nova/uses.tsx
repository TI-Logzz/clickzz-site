import { useState } from 'react';
import { USES } from './data';
import { media } from './film';
import { wrap } from './kit';

/** Qual projeto usar, escolhido pelo momento do cliente. */
export function Uses() {
  const [at, setAt] = useState(0);
  return (
    <section id="formatos" className="wash py-24 text-pen md:py-32">
      <div className={wrap}>
        <h2 className="max-w-3xl text-[2.05rem] font-bold leading-[1.08] sm:text-5xl">Escolha pelo momento do cliente, não pela ferramenta.</h2>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-pensoft">A mesma loja de travesseiros usa sete tipos de projeto. Cada um resolve um momento. Comece pelo que mais trava as suas vendas hoje.</p>
        <div className="mt-12 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="border-t border-pen/15">
            {USES.map((u, i) => {
              const open = i === at;
              return (
                <div key={u.tool} className="border-b border-pen/15">
                  <h3>
                    <button type="button" aria-expanded={open} aria-controls={`uso-${i}`} onClick={() => setAt(i)} className="group flex min-h-16 w-full cursor-pointer items-center justify-between gap-5 py-3.5 text-left">
                      <span className={`text-xl font-bold leading-tight transition-colors md:text-2xl ${open ? '' : 'text-pensoft group-hover:text-pen'}`}>{u.moment}</span>
                      <span className={`shrink-0 text-right text-[15px] font-bold ${open ? 'text-[#6a22d8]' : 'text-pensoft'}`}>{u.tool}</span>
                    </button>
                  </h3>
                  <div id={`uso-${i}`} hidden={!open} className="pb-6">
                    <img src={media(`${u.img}.webp`)} alt={u.alt} loading="lazy" className="swap mb-5 aspect-[4/3] w-full rounded-3xl object-cover lg:hidden" style={{ objectPosition: `${u.focus}% 50%` }} />
                    <p className="max-w-lg text-pretty text-lg leading-relaxed">{u.how}</p>
                    <p className="mt-2.5 max-w-lg text-pretty leading-relaxed text-pensoft">{u.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="relative hidden min-h-[620px] overflow-hidden rounded-3xl lg:block">
            {USES.map((u, i) => (
              <img key={u.tool} src={media(`${u.img}.webp`)} alt={i === at ? u.alt : ''} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === at ? '' : 'opacity-0'}`} style={{ objectPosition: `${u.focus}% 50%` }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
