/**
 * JsonLd — render a schema.org JSON-LD block (ADR-0024) for AEO.
 *
 * The repo's security sink guard (scripts/ci-security-check.mjs, ADR-0017) forbids the
 * usual raw-HTML React escape hatch in app/lib/components/src. Instead we pass the
 * serialised JSON as a normal string child and Unicode-escape the characters that are
 * unsafe inside an HTML script element (less-than, greater-than, ampersand) plus the JS
 * line separators. After escaping, the string contains none of those characters, so
 * React's text escaping leaves it intact and the emitted JSON stays valid. No PII /
 * entry content is ever passed in (ADR-0001/0021).
 */

type JsonLdData = Record<string, unknown>;

// Built with new RegExp (not a /literal/) to avoid a TSX parser ambiguity around `<`.
const UNSAFE = new RegExp("[<>&\\u2028\\u2029]", "g");

function serialise(data: JsonLdData): string {
  return JSON.stringify(data).replace(
    UNSAFE,
    (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"),
  );
}

export default function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script type="application/ld+json" suppressHydrationWarning>
      {serialise(data)}
    </script>
  );
}
