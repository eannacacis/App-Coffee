
// components/Header.tsx
"use client"
import { createElement, ReactElement, useEffect, useRef, useState } from "react";
import styles from "./Header.module.css";


export default function Header(): ReactElement {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const aboutBtnRef = useRef<HTMLAnchorElement | null>(null);
  const dropdownRef = useRef<HTMLUListElement | null>(null);

  // Fermer au clic à l'extérieur + touche Esc
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const t = e.target as Node;
      if (
        isAboutOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(t) &&
        aboutBtnRef.current &&
        !aboutBtnRef.current.contains(t)
      ) {
        setIsAboutOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setIsAboutOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isAboutOpen]);

  const onAboutClick = (e: React.MouseEvent) => {
    e.preventDefault();        // évite le scroll vers #about
    setIsAboutOpen((v) => !v); // toggle
  };

  const aboutLink = createElement(
    "a",
    {
      href: "#about",
      className: styles.link,
      ref: aboutBtnRef,
      onClick: onAboutClick,
      role: "button",
      "aria-haspopup": "true",
      "aria-expanded": isAboutOpen,
      "aria-controls": "about-submenu",
      tabIndex: 0,
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsAboutOpen((v) => !v);
        }
      },
    },
    "About"
  );

  const aboutDropdown = createElement(
    "ul",
    {
      id: "about-submenu",
      className: `${styles.dropdown} ${isAboutOpen ? styles.open : ""}`,
      ref: dropdownRef,
      role: "menu",
      "aria-label": "About submenu",
    },
    createElement(
      "li",
      { role: "none" },
      createElement("a", { href: "#team", role: "menuitem", className: styles.dropdownItem }, "Our Team")
    ),
    createElement(
      "li",
      { role: "none" },
      createElement("a", { href: "#story", role: "menuitem", className: styles.dropdownItem }, "Our Story")
    ),
    createElement(
      "li",
      { role: "none" },
      createElement("a", { href: "#careers", role: "menuitem", className: styles.dropdownItem }, "Careers")
    )
  );

  const nav = createElement(
    "nav",
    { className: styles.nav },
    createElement("a", { href: "#home", className: styles.link }, "Home"),
    createElement("div", { className: styles.dropdownGroup }, aboutLink, aboutDropdown),
    createElement("a", { href: "#services", className: styles.link }, "Services"),
    createElement("a", { href: "#contact", className: styles.link }, "Contact")
  );

  return createElement(
    "header",
    { className: styles.header },
    createElement("h1", { className: styles.title }, "Welcome to HAES Coffee ☕"),
    nav
  );
}