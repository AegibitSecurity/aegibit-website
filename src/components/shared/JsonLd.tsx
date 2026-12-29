/**
 * Renders one JSON-LD block. Server component, no client JavaScript.
 *
 * The "<" escape stops a string value that happens to contain
 * "</script>" from closing the tag early. Every value passed in today
 * comes from our own content files, so this is defence in depth.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
