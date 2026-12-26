import { useCallback, useEffect, useRef, useState } from "react";
import "./Navbar.css";

const navItems = [
  { href: "#land", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#exp", label: "Work" },
  { href: "#education", label: "Education" },
  { href: "#skill", label: "Skills" },
  { href: "#proj", label: "Projects" },
  { href: "#contacts", label: "Say Hello!" },
];

function clearScrollLock(lock) {
  if (!lock) return;
  window.clearTimeout(lock.timeoutId);
  window.removeEventListener("scrollend", lock.onScrollEnd);
  window.removeEventListener("wheel", lock.cancelOnInput);
  window.removeEventListener("touchstart", lock.cancelOnInput);
  window.removeEventListener("keydown", lock.cancelOnInput);
}

function Navbar() {
  const [activeHref, setActiveHref] = useState("#land");
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const navRef = useRef(null);
  const navListRef = useRef(null);
  const menuToggleRef = useRef(null);
  const linkRefs = useRef(new Map());
  const clickLockRef = useRef(null);
  const resolveActiveRef = useRef(() => "#land");

  const updateIndicator = useCallback(() => {
    const link = linkRefs.current.get(activeHref);
    if (!link) return;

    const nextLeft = link.offsetLeft;
    const nextWidth = link.offsetWidth;
    setIndicator((prev) =>
      prev.left === nextLeft && prev.width === nextWidth
        ? prev
        : { left: nextLeft, width: nextWidth }
    );
  }, [activeHref]);

  // Keep the active link in view when the mobile nav scrolls horizontally.
  useEffect(() => {
    const list = navListRef.current;
    const link = linkRefs.current.get(activeHref);
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;

    const target =
      link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    list.scrollTo({
      left: Math.max(0, target),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [activeHref]);

  // Close the mobile dropdown when clicking outside or pressing Escape.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    updateIndicator();

    const handleResize = () => updateIndicator();
    window.addEventListener("resize", handleResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateIndicator).catch(() => {});
    }

    let observer;
    if (typeof ResizeObserver !== "undefined" && navListRef.current) {
      observer = new ResizeObserver(updateIndicator);
      observer.observe(navListRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      if (observer) observer.disconnect();
    };
  }, [updateIndicator]);

  // Scroll spy: highlight the section currently under the top of the viewport.
  useEffect(() => {
    const resolveActiveSection = () => {
      const headerOffset = window.innerWidth > 680 ? 96 : 88;
      const probe = window.scrollY + headerOffset + window.innerHeight * 0.25;
      let current = navItems[0].href;

      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.offsetTop <= probe) {
          current = item.href;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) {
        current = navItems[navItems.length - 1].href;
      }

      return current;
    };

    resolveActiveRef.current = resolveActiveSection;

    let frameId = null;
    const handleScroll = () => {
      if (clickLockRef.current) return;
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        setActiveHref(resolveActiveSection());
      });
    };

    const handleResize = () => {
      setActiveHref(resolveActiveSection());
      if (window.innerWidth > 680) setMenuOpen(false);
    };

    setActiveHref(resolveActiveSection());
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      if (clickLockRef.current) {
        clearScrollLock(clickLockRef.current);
        clickLockRef.current = null;
      }
    };
  }, []);

  const handleNavClick = (href) => {
    setActiveHref(href);
    setMenuOpen(false);

    clearScrollLock(clickLockRef.current);
    clickLockRef.current = null;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const finishNavigation = () => {
      const lock = clickLockRef.current;
      if (!lock || lock.onScrollEnd !== handleScrollEnd) return;
      clearScrollLock(lock);
      clickLockRef.current = null;
      setActiveHref(resolveActiveRef.current());
    };

    const handleScrollEnd = () => finishNavigation();

    const cancelOnInput = () => {
      const lock = clickLockRef.current;
      if (!lock || lock.onScrollEnd !== handleScrollEnd) return;
      clearScrollLock(lock);
      clickLockRef.current = null;
    };

    const timeoutId = window.setTimeout(finishNavigation, 2200);

    clickLockRef.current = {
      timeoutId,
      onScrollEnd: handleScrollEnd,
      cancelOnInput,
    };

    window.addEventListener("scrollend", handleScrollEnd, { once: true });
    window.addEventListener("wheel", cancelOnInput, {
      passive: true,
      once: true,
    });
    window.addEventListener("touchstart", cancelOnInput, {
      passive: true,
      once: true,
    });
    window.addEventListener("keydown", cancelOnInput, { once: true });
  };

  const activeItem =
    navItems.find((item) => item.href === activeHref) ?? navItems[0];

  return (
    <header className="site-header">
      <nav
        ref={navRef}
        className="site-nav site-container"
        aria-label="Main navigation"
      >
        <a
          href="#land"
          className="nav-brand"
          aria-label="Rishabh Kathiravan, back to top"
          onClick={() => handleNavClick("#land")}
        >
          RK<span aria-hidden="true">.</span>
        </a>
        <button
          ref={menuToggleRef}
          type="button"
          className="nav-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav-list"
          aria-label={`${activeItem.label}, ${
            menuOpen ? "close" : "open"
          } section menu`}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{activeItem.label}</span>
          <svg
            className={`nav-menu-chevron${menuOpen ? " is-open" : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <ul
          id="primary-nav-list"
          className={`nav-list${menuOpen ? " is-open" : ""}`}
          ref={navListRef}
        >
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href} className="nav-item">
                <a
                  ref={(node) => {
                    if (node) {
                      linkRefs.current.set(item.href, node);
                    } else {
                      linkRefs.current.delete(item.href);
                    }
                  }}
                  href={item.href}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
          <li
            className="nav-indicator"
            aria-hidden="true"
            style={{
              width: `${indicator.width}px`,
              transform: `translateX(${indicator.left}px)`,
              opacity: indicator.width > 0 ? 1 : 0,
            }}
          />
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
