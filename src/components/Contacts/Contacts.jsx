import { useRef, useState } from "react";
import "./Contacts.css";

const REQUEST_TIMEOUT_MS = 8000;

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [errorField, setErrorField] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const submittingRef = useRef(false);

  const validateEmail = (value) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(value).trim().toLowerCase());
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submittingRef.current) return;

    setErrorMessage("");
    setErrorField("");
    setSuccessMessage("");

    if (!name.trim()) {
      setErrorMessage("Please enter your name.");
      setErrorField("name");
      return;
    }

    if (!validateEmail(email)) {
      setErrorMessage("Please enter a valid email address.");
      setErrorField("email");
      return;
    }

    const data = {
      name: name.trim(),
      email: email.trim(),
    };

    submittingRef.current = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS
    );

    try {
      const response = await fetch(
        "https://email-server-lp4z.onrender.com/api/url/update",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
          signal: controller.signal,
        }
      );

      if (response.ok) {
        setSuccessMessage("I will get back to you soon. Thank you!");
        setName("");
        setEmail("");
      } else {
        setErrorMessage("Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage(
        error.name === "AbortError"
          ? "The server took too long to respond. Please try again."
          : "We couldn't reach the server. Please try again."
      );
    } finally {
      window.clearTimeout(timeoutId);
      submittingRef.current = false;
    }
  };

  return (
    <section id="contacts" className="contact-main section" aria-labelledby="contact-title">
      <div className="site-container">
        <header className="section-header">
          <h2 id="contact-title" className="section-title">
            Contact
          </h2>
        </header>

        <div className="contact-container">
          <div className="contact-left">
            <p className="contact-desc">
              Let&apos;s turn ideas into reality! Whether it&apos;s a project, a
              partnership, or just a chat, I&apos;m excited to hear from you.
              Fill out the form or reach out through my socials, and I&apos;ll
              get back to you!
            </p>

            <div className="contact-icons">
              <a
                className="contact-icon-link"
                href="https://github.com/Rishabh3112002"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <svg
                  className="contact-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.724-4.033-1.414-4.033-1.414-.546-1.387-1.333-1.757-1.333-1.757-1.086-.744.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.836 2.81 1.306 3.495.998.108-.776.418-1.305.762-1.606-2.665-.3-5.467-1.333-5.467-5.93 0-1.31.467-2.382 1.235-3.22-.135-.302-.54-1.522.105-3.176 0 0 1.005-.322 3.3 1.23.957-.267 1.983-.399 3.005-.404 1.02.005 2.048.137 3.005.404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.654.24 2.874.105 3.176.77.838 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.81 1.104.81 2.222v3.293c0 .322.218.694.825.577C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <a
                className="contact-icon-link"
                href="https://www.linkedin.com/in/rishabhk31/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg
                  className="contact-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M19 0h-14c-2.762 0-5 2.238-5 5v14c0 2.762 2.238 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.762-2.238-5-5-5zm-11.75 19h-2.5v-10h2.5v10zm-1.25-11.213c-.813 0-1.25-.543-1.25-1.213 0-.687.438-1.213 1.271-1.213s1.25.526 1.264 1.213c0 .67-.438 1.213-1.264 1.213zm12.75 11.213h-2.5v-5.472c0-1.384-.495-2.329-1.736-2.329-.945 0-1.507.632-1.754 1.247-.091.222-.114.533-.114.846v5.708h-2.5v-10h2.5v1.362c.348-.538 1.041-1.295 2.543-1.295 1.857 0 3.261 1.207 3.261 3.807v6.126z" />
                </svg>
              </a>
              <a
                className="contact-icon-link"
                href="https://www.instagram.com/rishh.dev/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg
                  className="contact-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="contact-right">
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorField === "name") {
                      setErrorMessage("");
                      setErrorField("");
                    }
                  }}
                  aria-invalid={errorField === "name"}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorField === "email") {
                      setErrorMessage("");
                      setErrorField("");
                    }
                  }}
                  aria-invalid={errorField === "email"}
                  required
                />
              </div>

              <button type="submit" className="submit-btn">
                Send
              </button>

              <div className="form-status" role="status" aria-live="polite">
                {successMessage && (
                  <p className="success-message">{successMessage}</p>
                )}
              </div>
              <div className="form-status" role="alert">
                {errorMessage && <p className="error-message">{errorMessage}</p>}
              </div>
            </form>
          </div>
        </div>

        <footer className="site-footer">
          <p>
            &copy; {new Date().getFullYear()} Rishabh Kathiravan
          </p>
        </footer>
      </div>
    </section>
  );
}

export default ContactForm;
