'use client';

import { useRef, useState, useSyncExternalStore, type ReactNode, type TouchEvent } from 'react';
import LineIcon from '@/components/blocks/LineIcon';
import styles from './AudienceDeck.module.css';

type Card = { key: string; name: string; tilt: string; background?: string; content: ReactNode };
const subscribe = () => () => {};
const arrow = 'grid size-11 place-items-center border-2 border-text bg-surface text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-action-text';

export default function AudienceDeck({ cards, variant = 'audience' }: { cards: Card[]; variant?: 'audience' | 'steps' }) {
  const steps = variant === 'steps';
  const List = steps ? 'ol' : 'ul';
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const enabled = ready && cards.length > 1;
  const [active, setActive] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(0);

  function turn(direction: number) {
    setActive((index) => (index + direction + cards.length) % cards.length);
  }

  function swipeEnd(event: TouchEvent<HTMLUListElement | HTMLOListElement>) {
    const from = start.current;
    start.current = null;
    const to = event.changedTouches[0];
    if (!enabled || !from || !to) return;
    const dx = to.clientX - from.x;
    const dy = to.clientY - from.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    suppressClick.current = Date.now() + 350;
    turn(dx < 0 ? 1 : -1);
  }

  return (
    <>
      <List
        aria-label={steps ? 'Project steps' : 'Business types'}
        data-deck-kind={variant}
        data-deck={enabled ? 'ready' : undefined}
        className={styles.deck + (steps
          ? ' mt-12 flex flex-wrap justify-center gap-8 max-md:mt-7 max-md:gap-5'
          : ' site-wrap mt-12 grid max-w-[1120px] gap-8 max-md:mt-7 max-md:gap-5 min-[720px]:grid-cols-2 min-[1060px]:grid-cols-3')}
        onTouchStart={(event) => {
          const point = event.touches[0];
          start.current = enabled && event.touches.length === 1 && window.matchMedia('(width < 720px)').matches && point
            ? { x: point.clientX, y: point.clientY }
            : null;
        }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={swipeEnd}
        onClickCapture={(event) => {
          if (event.detail > 0 && Date.now() < suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        {cards.map((card, index) => (
          <li key={card.key} data-current={index === active} className={steps ? "lift rvt relative flex-[0_1_300px] px-6 py-7 shadow-[0_12px_22px_rgb(0_0_0/0.12)]" : "lift rvt"} style={{ rotate: card.tilt, background: card.background }}>
            {card.content}
          </li>
        ))}
      </List>
      {enabled && (
        <div className="site-wrap mt-6 flex items-center justify-center gap-4 min-[720px]:hidden">
          <button type="button" className={arrow} aria-label={steps ? "Previous step" : "Previous business type"} onClick={() => turn(-1)}>
            <LineIcon name="arrowRight" className="size-4 rotate-180" />
          </button>
          <div className="text-center">
            <p aria-live="polite" aria-atomic="true" className="mono-label text-label">
              <span className="sr-only">{cards[active]?.name}, {steps ? "step" : "card"} </span>{active + 1} / {cards.length}
            </p>
            <p aria-hidden="true" className="hand text-lg leading-tight text-muted">{steps ? "swipe through the steps" : "swipe to see more"}</p>
          </div>
          <button type="button" className={arrow + ' bg-yellow'} aria-label={steps ? "Next step" : "Next business type"} onClick={() => turn(1)}>
            <LineIcon name="arrowRight" className="size-4" />
          </button>
        </div>
      )}
    </>
  );
}
