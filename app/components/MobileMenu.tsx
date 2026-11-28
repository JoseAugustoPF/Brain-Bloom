"use client";

import React, { useEffect, useState } from "react";

const navItems = [
  { number: "01", label: "Como funciona", href: "#trilha" },
  { number: "02", label: "Benefícios", href: "#beneficios" },
  { number: "03", label: "Mentores", href: "#mentores" },
  { number: "04", label: "Planos", href: "#planos" },
  { number: "05", label: "Dúvidas", href: "#faq" },
];

/**
 * Menu hambúrguer minimalista exibido no cabeçalho mobile.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 850) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className={`mobile-menu-wrap ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="mobile-menu-btn"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="mobile-menu-lines" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        className="mobile-menu-backdrop"
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />

      <div id="mobile-nav-drawer" className="mobile-menu-drawer" aria-hidden={!open}>
        <nav className="mobile-menu-list" aria-label="Menu mobile">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-menu-link"
              style={{ "--menu-i": index } as React.CSSProperties}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-menu-num">{item.number}</span>
              <span className="mobile-menu-label">{item.label}</span>
              <span className="mobile-menu-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
