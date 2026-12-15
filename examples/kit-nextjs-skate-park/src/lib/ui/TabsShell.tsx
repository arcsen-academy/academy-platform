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
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const forward = (event.key === 'ArrowRight') !== rtl;
    const next = (active + (forward ? 1 : -1) + titles.length) % titles.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <section className="falcon-tabs">
      <div role="tablist" className="falcon-tabs__list" onKeyDown={onKeyDown}>
        {titles.map((title, index) => (
          <button
            key={index}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            className="falcon-tabs__tab"
            onClick={() => setActive(index)}
          >
            {title}
          </button>
        ))}
      </div>

      {panels.map((panel, index) => (
        <div
          key={index}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={!showAll && index !== active}
          className="falcon-tabs__panel"
        >
          {showAll && <p className="falcon-tabs__edit-label">{titles[index]}</p>}
          {panel}
        </div>
      ))}
    </section>
  );
}
