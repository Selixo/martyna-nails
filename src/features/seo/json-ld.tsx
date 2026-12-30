/** Renders schema.org data as a JSON-LD script. Server-only: adds no client JavaScript. */
export function JsonLd({ data }: { data: object }) {
  // "<" is escaped so that text inside the data can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inline; the content is our own escaped JSON
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
