import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import words from '../../data/words.json';
import { Card } from './Card';
import { fill, MAIN_PRODUCTS } from './roster';

const w = words.ecosystem;
const TURN_MS = 10_000;
const wantsStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** "More from Zaions": the main products, one step every ten seconds unless held, hovered or focused. */
export function Postcards(): ReactNode {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  const [over, setOver] = useState(false);
  const total = MAIN_PRODUCTS.length;

  useEffect(() => {
    if (wantsStill()) setHeld(true);
  }, []);

  const show = (to: number) => {
    const index = (to + total) % total;
    const cards = track.current?.children;
    const card = cards?.[index] as HTMLElement | undefined;
    const first = cards?.[0] as HTMLElement | undefined;
    if (!card || !first) return;
    track.current?.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: wantsStill() ? 'auto' : 'smooth' });
    setAt(index);
  };
  const turn = useEffectEvent(() => {
    if (!document.hidden) show(at + 1);
  });
  useEffect(() => {
    if (held || over) return undefined;
    const timer = setInterval(turn, TURN_MS);
    return () => clearInterval(timer);
  }, [held, over]);

  return (
    <section
      className="lq-postcards"
      data-far=""
      aria-roledescription={w.carousel}
      aria-label={w.moreFromZaions}
      onPointerEnter={() => setOver(true)}
      onPointerLeave={() => setOver(false)}
      onFocus={() => setOver(true)}
      onBlur={() => setOver(false)}
    >
      <div className="container">
        <div className="lq-postcards__head">
          <div>
            <h2>{w.moreFromZaions}</h2>
            <p>{w.theTeamMakesOthers}</p>
          </div>
          <div className="lq-postcards__tools">
            <button type="button" onClick={() => show(at - 1)} aria-label={w.previous}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="lq-back"><path d="M9 5l7 7-7 7" /></svg>
            </button>
            <span>{fill(w.position, { at: at + 1, total })}</span>
            <button type="button" onClick={() => show(at + 1)} aria-label={w.next}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="lq-on"><path d="M9 5l7 7-7 7" /></svg>
            </button>
            <button type="button" onClick={() => setHeld(!held)} aria-label={held ? w.play : w.pause}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={held ? 'M8 5l11 7-11 7z' : 'M8 5v14M16 5v14'} /></svg>
            </button>
          </div>
        </div>
        <div className="lq-postcards__track" ref={track} tabIndex={0} role="group" aria-label={w.moreFromZaions} aria-live={held ? 'polite' : 'off'}>
          {MAIN_PRODUCTS.map((product, i) => (
            <div key={product.id} data-far="" role="group" aria-roledescription={w.slide} aria-label={fill(w.position, { at: i + 1, total })}>
              <Card product={product} />
            </div>
          ))}
        </div>
        <Link className="button button--secondary button--lg" to="/ecosystem/">
          {w.seeAll}
        </Link>
      </div>
    </section>
  );
}
