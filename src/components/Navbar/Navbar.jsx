import { useCallback, useEffect, useRef, useState } from "react";
import "./Navbar.css";

const navItems = [
  { href: "#land", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#exp", label: "Work" },
  { href: "#skill", label: "Skills" },
  { href: "#proj", label: "Projects" },
  { href: "#contacts", label: "Say Hello!" },
];

function Navbar() {
  const [activeHref, setActiveHref] = useState("#land");
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const navListRef = useRef(null);
  const linkRefs = useRef(new Map());
  const clickLockRef = useRef(null);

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
      const headerOffset = window.innerWidth > 560 ? 96 : 88;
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

    let frameId = null;
    const handleScroll = () => {
      if (clickLockRef.current) return;
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        setActiveHref(resolveActiveSection());
      });
    };

    const handleResize = () => setActiveHref(resolveActiveSection());

    setActiveHref(resolveActiveSection());
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      if (clickLockRef.current) window.clearTimeout(clickLockRef.current);
    };
  }, []);

  const handleNavClick = (href) => {
    setActiveHref(href);

    if (clickLockRef.current) {
      window.clearTimeout(clickLockRef.current);
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      clickLockRef.current = null;
      return;
    }

    clickLockRef.current = window.setTimeout(() => {
      clickLockRef.current = null;
      const probe =
        window.scrollY +
        (window.innerWidth > 560 ? 96 : 88) +
        window.innerHeight * 0.25;
      let current = navItems[0].href;
      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.offsetTop <= probe) current = item.href;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        current = navItems[navItems.length - 1].href;
      }
      setActiveHref(current);
    }, 850);
  };

  return (
    <header className="site-header">
      <nav className="site-nav site-container" aria-label="Main navigation">
        <a
          href="#land"
          className="nav-brand"
          aria-label="Rishabh Kathiravan, back to top"
          onClick={() => handleNavClick("#land")}
        >
          RK<span aria-hidden="true">.</span>
        </a>
        <ul className="nav-list" ref={navListRef}>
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
