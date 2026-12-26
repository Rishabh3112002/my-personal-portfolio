import React, { useEffect } from "react";

const SITE_URL = "https://rishabhkathiravan.netlify.app/";

/**
 * Updates the document title, meta description, canonical URL and
 * Open Graph tags for the current page. Used by the SPA to keep
 * server-rendered meta from index.html in sync with the active page.
 */
function SEO({ title, description, path = "/" }) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector, attr, key, content) => {
      let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMeta('name="description"', "name", "description", description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", SITE_URL + path);

    setMeta('property="og:title"', "property", "og:title", title);
    setMeta('property="og:description"', "property", "og:description", description);
    setMeta('property="og:url"', "property", "og:url", SITE_URL + path);

    return () => {
      // Optionally restore default title on unmount
      document.title = "Rishabh Kathiravan | Software Developer & AI Engineer";
    };
  }, [title, description, path]);

  return null;
}

export default SEO;
