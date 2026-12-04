// Crisis & safety resources data (card 5.3.1, ADR-0013).
//
// A small, static, PUBLIC list of real helplines, keyed to the region a user may
// have saved on their account (ADR-0004). It is reference content only — not
// entry content, no PII — so it lives in code, not the database (ADR-0013).
//
// EVERY number here was verified against the service's OWN official site on
// 2026-11-20 (sources in ADR-0013). Re-check periodically: helpline numbers and
// the EU "116" availability change over time. Find a Helpline is the universal
// fallback that always resolves to a real line for the user's exact country.

export const FIND_A_HELPLINE_URL = "https://findahelpline.com";

export type Helpline = {
  /** The service's plain name. */
  name: string;
  /** What to dial or text, shown prominently. */
  contact: string;
  /** A short, calm note (hours, who it's for, text option). */
  detail?: string;
  /** The service's own official page (opened in a new tab). */
  url?: string;
};

export type RegionHelp = {
  /** Human-readable region name. */
  label: string;
  /** Local emergency number(s). */
  emergency: string;
  /** A line known for abuse / difficult-relationship support. */
  specialist: Helpline;
  /** A general emotional-support line — always fine for a friendship. */
  general: Helpline;
  /** Any extra relevant line (e.g. a youth line). */
  extra?: Helpline[];
  /** A region-specific caveat shown under the lines. */
  note?: string;
};

// Keys match the account region picker values (app/account/page.tsx REGIONS).
// "", "OTHER" and any unknown value have no entry here → the /help page shows
// the Find a Helpline directory + emergency guidance only (no wrong-country
// numbers).
export const REGION_HELP: Record<string, RegionHelp> = {
  UK: {
    label: "the United Kingdom",
    emergency: "999",
    specialist: {
      name: "National Domestic Abuse Helpline",
      contact: "0808 2000 247",
      detail: "Free and confidential, 24/7 (run by Refuge). You can call about a friendship too.",
      url: "https://nationaldahelpline.org.uk",
    },
    general: {
      name: "Samaritans",
      contact: "116 123",
      detail: "Free, 24/7 — for anything that's weighing on you.",
      url: "https://www.samaritans.org",
    },
  },
  US: {
    label: "the United States",
    emergency: "911",
    specialist: {
      name: "National Domestic Violence Hotline",
      contact: "1-800-799-7233",
      detail: "Or text START to 88788. Free, 24/7.",
      url: "https://www.thehotline.org",
    },
    general: {
      name: "988 Suicide & Crisis Lifeline",
      contact: "Call or text 988",
      detail: "Free, 24/7 — you don't have to be in crisis to reach out.",
      url: "https://988lifeline.org",
    },
  },
  CA: {
    label: "Canada",
    emergency: "911",
    specialist: {
      name: "Family-violence help in your area",
      contact: "Find your local line",
      detail: "Lines vary by province and territory.",
      url: "https://www.canada.ca/en/public-health/services/health-promotion/stop-family-violence/services.html",
    },
    general: {
      name: "9-8-8 Suicide Crisis Helpline",
      contact: "Call or text 988",
      detail: "Free, 24/7, in English and French.",
      url: "https://988.ca",
    },
    extra: [
      {
        name: "Kids Help Phone",
        contact: "1-800-668-6868",
        detail: "If you're under 30 — or text CONNECT to 686868. Free, 24/7.",
        url: "https://kidshelpphone.ca",
      },
    ],
  },
  AU: {
    label: "Australia",
    emergency: "000",
    specialist: {
      name: "1800RESPECT",
      contact: "1800 737 732",
      detail: "Free, 24/7. It can talk about abuse in any kind of relationship.",
      url: "https://1800respect.org.au",
    },
    general: {
      name: "Lifeline",
      contact: "13 11 14",
      detail: "Free, 24/7 — or text 0477 13 11 14.",
      url: "https://www.lifeline.org.au",
    },
  },
  IE: {
    label: "Ireland",
    emergency: "999 or 112",
    specialist: {
      name: "Women's Aid",
      contact: "1800 341 900",
      detail: "Free, 24/7. It also takes calls from people worried about someone they know.",
      url: "https://www.womensaid.ie",
    },
    general: {
      name: "Samaritans",
      contact: "116 123",
      detail: "Free, 24/7 — for anything that's weighing on you.",
      url: "https://www.samaritans.org/samaritans-ireland/",
    },
  },
  EU: {
    label: "the EU",
    emergency: "112",
    specialist: {
      name: "Support for victims of crime",
      contact: "116 006",
      detail: "Free across the EU — feelings, your rights, and where to turn.",
    },
    general: {
      name: "Emotional support helpline",
      contact: "116 123",
      detail: "For anything that feels heavy, any reason at all.",
    },
    note: "These 116 numbers are meant to be the same across the EU, but not every country has them switched on yet. If one doesn't connect, use Find a Helpline above to get the line for your exact country.",
  },
};

/**
 * Resolve a saved account region code to its named helplines (ADR-0004).
 *
 * Returns `null` for an empty, "OTHER", or unknown value — the /help page then
 * shows the Find a Helpline directory + emergency guidance only, never
 * wrong-country numbers. Pure and total: any input maps to a RegionHelp or null,
 * so a stray value from storage can never throw or surface the wrong country.
 */
export function resolveRegionHelp(code: string | null | undefined): RegionHelp | null {
  if (!code) return null;
  return REGION_HELP[code] ?? null;
}
