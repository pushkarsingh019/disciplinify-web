import DOMPurify from "dompurify";

// Keep journal formatting. Media, embedded documents and inline styles
// are outside the journal format. Readers must also sanitize stored entries.
export function journalHtml(value) {
  return DOMPurify.sanitize(value, {
    ALLOWED_TAGS: [
      "p", "br", "em", "strong", "b", "i", "u", "s", "a", "blockquote",
      "h1", "h2", "h3", "h4", "h5", "h6", "ol", "ul", "li", "pre", "code",
      "span", "div",
    ],
    ALLOWED_ATTR: ["href", "rel", "class", "data-list"],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
  });
}
