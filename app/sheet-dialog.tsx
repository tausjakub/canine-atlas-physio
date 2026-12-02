'use client';
// Labelled sheet / region handout: snapshots of the viewer with numbered
// structures and a key, shown over the app and printable from there.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Printer, X } from 'lucide-react';

const focusable =
  'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Modal overlay behaviour shared by the sheet and the quiz overlays: focus
 * moves into the overlay, Tab cycles inside it, Escape calls onClose (none:
 * Escape is ignored) and focus returns to the opener on close.
 */
export function useModal<T extends HTMLElement>(onClose?: () => void) {
  const ref = useRef<T>(null);
  // Read during the first render: an autoFocus input inside the overlay has
  // already taken focus by the time effects run.
  const [opener] = useState(() =>
    typeof document === 'undefined'
      ? null
      : (document.activeElement as HTMLElement | null),
  );
  useEffect(() => {
    const box = ref.current;
    if (box && !box.contains(document.activeElement))
      (box.querySelector<HTMLElement>(focusable) ?? box).focus();
    return () => opener?.focus?.();
  }, [opener]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose?.();
      const box = ref.current;
      if (e.key !== 'Tab' || !box) return;
      const items = [...box.querySelectorAll<HTMLElement>(focusable)].filter(
        (el) => el.getClientRects().length,
      );
      if (!items.length) return;
      const first = items[0],
        last = items[items.length - 1],
        at = document.activeElement;
      if (e.shiftKey ? at === first || !box.contains(at) : at === last) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  return ref;
}

/** Escape handler for quizzes: asks before dropping answers given this round. */
export const leaveIf =
  (busy: boolean, cs: boolean, close: () => void) => () => {
    if (
      !busy ||
      window.confirm(
        cs
          ? 'Opustit kvíz? Odpovědi z tohoto kola se ztratí.'
          : 'Leave the quiz? Answers from this round will be lost.',
      )
    )
      close();
  };

export type SheetFigure = {
  image: string;
  marks: { x: number; y: number; name: string; latin?: string }[];
};

export default function SheetDialog({
  title,
  figures,
  labels,
  onClose,
}: {
  title: string;
  figures: SheetFigure[];
  labels: {
    print: string;
    hideKey: string;
    showKey: string;
    close: string;
    note: string;
  };
  onClose: () => void;
}) {
  const [keyShown, setKeyShown] = useState(true);
  const box = useModal<HTMLDivElement>(onClose);
  return createPortal(
    <div className="sheet-backdrop">
      <div
        ref={box}
        tabIndex={-1}
        className="sheet-panel"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <header className="sheet-bar">
          <h2>{title}</h2>
          <div>
            <button onClick={() => setKeyShown((k) => !k)}>
              {keyShown ? labels.hideKey : labels.showKey}
            </button>
            <button onClick={() => window.print()}>
              <Printer size={15} /> {labels.print}
            </button>
            <button aria-label={labels.close} onClick={onClose}>
              <X size={16} />
            </button>
          </div>
        </header>
        {figures.map((f, k) => (
          <section key={k} className="sheet-figure">
            <figure>
              {/* oxlint-disable-next-line nextjs/no-img-element -- a canvas snapshot data URL */}
              <img src={f.image} alt="" />
              {f.marks.map((m, i) => (
                <b
                  key={i}
                  style={{ left: `${m.x * 100}%`, top: `${m.y * 100}%` }}
                >
                  {i + 1}
                </b>
              ))}
            </figure>
            {keyShown && (
              <ol>
                {f.marks.map((m, i) => (
                  <li key={i}>
                    {m.name}
                    {m.latin && <i> {m.latin}</i>}
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}
        <p className="sheet-note">{labels.note}</p>
      </div>
    </div>,
    document.body,
  );
}
