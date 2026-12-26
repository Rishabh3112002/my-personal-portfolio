import { useEffect, useRef, useState } from "react";
import "./SocialFab.css";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Rishabh3112002",
    icon: (
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.724-4.033-1.414-4.033-1.414-.546-1.387-1.333-1.757-1.333-1.757-1.086-.744.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.836 2.81 1.306 3.495.998.108-.776.418-1.305.762-1.606-2.665-.3-5.467-1.333-5.467-5.93 0-1.31.467-2.382 1.235-3.22-.135-.302-.54-1.522.105-3.176 0 0 1.005-.322 3.3 1.23.957-.267 1.983-.399 3.005-.404 1.02.005 2.048.137 3.005.404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.654.24 2.874.105 3.176.77.838 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.81 1.104.81 2.222v3.293c0 .322.218.694.825.577C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rishabhk31/",
    icon: (
      <path d="M19 0h-14c-2.762 0-5 2.238-5 5v14c0 2.762 2.238 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.762-2.238-5-5-5zm-11.75 19h-2.5v-10h2.5v10zm-1.25-11.213c-.813 0-1.25-.543-1.25-1.213 0-.687.438-1.213 1.271-1.213s1.25.526 1.264 1.213c0 .67-.438 1.213-1.264 1.213zm12.75 11.213h-2.5v-5.472c0-1.384-.495-2.329-1.736-2.329-.945 0-1.507.632-1.754 1.247-.091.222-.114.533-.114.846v5.708h-2.5v-10h2.5v1.362c.348-.538 1.041-1.295 2.543-1.295 1.857 0 3.261 1.207 3.261 3.807v6.126z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rishh.dev/",
    icon: (
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    ),
  },
  {
    label: "Email",
    href: "mailto:rishabh.kathiravan@gmail.com",
    icon: (
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13zm2.2.5L12 12.2 19.8 6H4.2zM4 8.1V18.5c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V8.1l-7.4 5.8a1 1 0 0 1-1.2 0L4 8.1z" />
    ),
  },
];

function SocialFab() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="social-fab" ref={rootRef}>
      <button
        ref={toggleRef}
        type="button"
        className="social-fab-toggle"
        aria-label={open ? "Close social links" : "Open social links"}
        aria-expanded={open}
        aria-controls="social-fab-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="social-fab-glyph" aria-hidden="true">
          <svg
            className="social-fab-glyph-icon social-fab-glyph-letter"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
          >
            <rect x="3" y="5.25" width="18" height="13.5" rx="2.25" />
            <path d="m4.4 7.2 7.6 5.7 7.6-5.7" />
          </svg>
          <svg
            className="social-fab-glyph-icon social-fab-glyph-open"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
          >
            <path d="M3.5 10.2 12 4l8.5 6.2v7.6a2.2 2.2 0 0 1-2.2 2.2H5.7a2.2 2.2 0 0 1-2.2-2.2v-7.6Z" />
            <path d="m3.5 10.2 8.5 6.2 8.5-6.2" />
          </svg>
        </span>
      </button>

      <ul
        id="social-fab-menu"
        className={`social-fab-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        {socialLinks.map(({ label, href, icon }) => {
          const isExternal = href.startsWith("http");
          return (
            <li key={label}>
              <a
                className="social-fab-link"
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={label}
                tabIndex={open ? 0 : -1}
              >
                <span className="social-fab-label" aria-hidden="true">
                  {label}
                </span>
                <svg
                  className="social-fab-icon"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                >
                  {icon}
                </svg>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default SocialFab;
