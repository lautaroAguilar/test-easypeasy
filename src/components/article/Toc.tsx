"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string; level?: 1 | 2 };

export default function Toc({
  items,
  label,
}: {
  items: TocItem[];
  label: string;
}) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);
    // La sección activa es la última cuyo inicio ya pasó el tercio superior de la pantalla.
    const update = () => {
      const line = window.innerHeight * 0.33;
      let current = els[0]?.id ?? "";
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav className="toc" aria-label={label}>
      <ol>
        {items.map((item) => (
          <li key={item.id} data-level={item.level ?? 1}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
