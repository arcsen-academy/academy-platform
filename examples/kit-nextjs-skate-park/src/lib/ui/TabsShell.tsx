// src/lib/ui/TabsShell.tsx
'use client';

import { ReactNode, useState, KeyboardEvent } from 'react';

type TabsShellProps = {
  id: string;
  titles: string[];
  panels: ReactNode[];
  showAll?: boolean; // true in the Page builder: every panel visible
};

export default function TabsShell({ id, titles, panels, showAll = false }: TabsShellProps) {
  const [active, setActive] = useState(0);

  // Arrow keys move between tabs. In Arabic (rtl) the arrows are reversed.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const forward = (e.key === 'ArrowRight') !== rtl;
    const next = (active + (forward ? 1 : -1) + titles.length) % titles.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <section className="falcon-tabs">
      <div role="tablist" className="falcon-tabs__list" onKeyDown={onKeyDown}>
        {titles.map((title, i) => (
          <button
            key={i}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className="falcon-tabs__tab"
            onClick={() => setActive(i)}
          >
            {title}
          </button>
        ))}
      </div>

      {panels.map((panel, i) => (
        <div
          key={i}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          hidden={!showAll && i !== active}
          className="falcon-tabs__panel"
        >
          {showAll && <p className="falcon-tabs__edit-label">{titles[i]}</p>}
          {panel}
        </div>
      ))}
    </section>
  );
}
