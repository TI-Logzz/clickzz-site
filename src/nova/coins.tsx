import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { COIN_COSTS, COIN_FREE, COIN_LEDGER, COIN_PACKS } from "./data";
import { Film } from "./film";
import { brl, Title, useLoop, wrap } from "./kit";

/** Leva o número exibido até o alvo, contando. */
function useCount(to: number) {
  const [shown, setShown] = useState(to),
    now = useRef(to);
  useEffect(() => {
    const from = now.current,
      start = performance.now();
    if (from === to) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      now.current = to;
      setShown(to);
      return;
    }
    let raf = requestAnimationFrame(function tick(t) {
      const k = Math.min(1, (t - start) / 800);
      now.current = from + (to - from) * (1 - (1 - k) ** 3);
      setShown(now.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return Math.round(shown);
}

const LAST = COIN_LEDGER.length - 1,
  LEFT = COIN_LEDGER.reduce((s, [, v]) => s + v, 0);
function Ledger() {
  // Os passos a mais seguram o saldo final na tela antes de recomeçar.
  const [ref, tick] = useLoop(COIN_LEDGER.length + 3, 1500, LAST);
  const step = Math.min(tick, LAST);
  const shown = useCount(COIN_LEDGER.slice(0, step + 1).reduce((s, [, v]) => s + v, 0));
  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Exemplo: das 50 moedas do Starter, o caminho da Marina usa ${50 - LEFT}. Sobram ${LEFT}.`}
      className="mt-10"
    >
      <div aria-hidden>
        <p className="text-soft">O caminho da Marina com as moedas do Starter</p>
        <p className="mt-1 flex items-baseline gap-3 text-6xl font-bold tabular-nums tracking-tight sm:text-7xl">
          <span className="ink-grad">{shown}</span>
          <span className="text-xl font-medium tracking-normal text-soft">
            {step === LAST ? "moedas de sobra" : "moedas"}
          </span>
        </p>
        <ul className="mt-5 border-t border-white/15 text-lg">
          {COIN_LEDGER.map(([k, v], i) => (
            <li
              key={k}
              className={`flex justify-between gap-5 border-b border-white/15 py-3 transition-opacity duration-500 ${i <= step ? "" : "opacity-30"}`}
            >
              <span className={i ? "" : "text-soft"}>{k}</span>
              <b className={`tabular-nums ${v > 0 ? "text-[#a9c6ff]" : ""}`}>
                {v > 0 ? "+" : "−"}
                {Math.abs(v)}
              </b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Coins() {
  return (
    <section id="moedas" className="glow-core overflow-x-clip py-24 md:py-32">
      <div className={wrap}>
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-16">
          <Film
            id="moeda"
            motion
            className="relative mx-auto aspect-square w-full max-w-[340px] mix-blend-screen sm:max-w-md lg:max-w-none"
          />
          <div>
            <Title sub="Quando a IA escreve, desenha ou analisa, ela consome modelos como Claude e GPT. As moedas pagam isso, e o custo aparece antes de você confirmar.">
              Só a IA gasta moedas. O resto já vem no plano.
            </Title>
            <Ledger />
          </div>
        </div>
        <div className="mt-16 grid gap-12 border-t border-white/15 pt-12 md:mt-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,.9fr)] lg:gap-14">
          <div>
            <h3 className="text-2xl font-bold">Quanto custa, em moedas</h3>
            <dl className="mt-4">
              {COIN_COSTS.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between gap-5 border-b border-white/15 py-3 text-[17px] last:border-0"
                >
                  <dt>{k}</dt>
                  <dd className="shrink-0 font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="text-2xl font-bold">Não gasta moedas</h3>
            <ul className="mt-6 grid gap-4 text-[17px]">
              {COIN_FREE.map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-lilac" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold">Precisou de mais?</h3>
            <dl className="mt-4">
              {COIN_PACKS.map(([n, price]) => (
                <div
                  key={n}
                  className="flex items-baseline justify-between gap-5 border-b border-white/15 py-3 text-[17px]"
                >
                  <dt>
                    <b className="text-xl">{n}</b> moedas
                  </dt>
                  <dd className="font-bold">{brl(price)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 leading-relaxed text-soft">Moeda comprada à parte não expira.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
