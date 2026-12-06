"use client";

import { createTheme, alpha } from "@mui/material/styles";

/**
 * Iris theme — built with a "transparency levels" colour approach.
 *
 * The idea (a general technique, not any third-party asset): instead of hand-
 * picking dozens of separate greys, we define a SMALL set of solid base colours
 * and derive every neutral — text, borders, dividers, hover fills — by laying
 * ONE base colour ("ink") over the background at different opacity levels.
 *
 * Why this suits Iris:
 *  - Fewer values to keep consistent -> a calmer, more coherent look.
 *  - The same ink works over any background (white cards, off-white page).
 *  - Easy to retune: change `BASE.ink` and every neutral shifts together.
 *
 * All values here are a STARTING palette chosen to feel calm and non-alarming
 * (trauma-informed). Every one is safe to tune — see BASE and EMPHASIS below.
 */

// 1) Base colours — the only solid colours we commit to.
const BASE = {
  ink: "#1E2233", // dark, slightly cool neutral. ALL greys come from this.
  brand: "#634B78", // deep muted violet (blend of dusty violet + plum) — primary actions.
  background: "#FAF9F7", // soft, barely-warm off-white page background.
  paper: "#FFFFFF", // cards / surfaces that sit above the page.
  // Semantic bases, kept muted so nothing feels alarming:
  success: "#3F7A5A",
  info: "#3E6B8C",
  warning: "#9A6B2F",
  error: "#B4453C",
} as const;

// 2) Emphasis = opacity levels applied to `ink`. This IS the approach.
const EMPHASIS = {
  high: 0.9, // primary text
  medium: 0.68, // secondary / supporting text (tuned up to clear AA 4.5:1 on the off-white page)
  disabled: 0.38, // disabled text
  inputOutline: 0.5, // FUNCTIONAL borders (form fields) — must stay visible (WCAG 3:1)
  border: 0.14, // decorative card borders
  divider: 0.1, // decorative hairline dividers
  hover: 0.04, // subtle hover fill
  selected: 0.08, // selected-row fill
} as const;

const theme = createTheme({
  // Render the theme as CSS variables -> avoids a flash of wrong colours in SSR.
  cssVariables: true,
  palette: {
    mode: "light",
    primary: { main: BASE.brand },
    success: { main: BASE.success },
    info: { main: BASE.info },
    warning: { main: BASE.warning },
    error: { main: BASE.error },
    background: {
      default: BASE.background,
      paper: BASE.paper,
    },
    // Neutrals, all derived from one ink colour at opacity levels:
    text: {
      primary: alpha(BASE.ink, EMPHASIS.high),
      secondary: alpha(BASE.ink, EMPHASIS.medium),
      disabled: alpha(BASE.ink, EMPHASIS.disabled),
    },
    divider: alpha(BASE.ink, EMPHASIS.divider),
    action: {
      hover: alpha(BASE.ink, EMPHASIS.hover),
      hoverOpacity: EMPHASIS.hover,
      selected: alpha(BASE.ink, EMPHASIS.selected),
      selectedOpacity: EMPHASIS.selected,
      disabled: alpha(BASE.ink, EMPHASIS.disabled),
      disabledBackground: alpha(BASE.ink, EMPHASIS.border),
    },
  },
  // Typography scale — made EXPLICIT so the hierarchy is reviewable and CI-
  // checkable (ADR-0019, UX check #3: scripts/ux/type-scale.mjs). These fontSize
  // values were seeded from MUI's default scale (so adding them was visually a
  // no-op at the time), but the theme now OWNS them: this block is the authoritative
  // type scale, not a mirror of MUI's defaults. It pins the descending order
  // (h1 ≥ h2 ≥ … ≥ h6, every heading ≥ body), where a regression fails the build.
  typography: {
    h1: { fontSize: "6rem" },
    h2: { fontSize: "3.75rem" },
    h3: { fontSize: "3rem" },
    h4: { fontSize: "2.125rem" },
    h5: { fontSize: "1.5rem" },
    h6: { fontSize: "1.25rem" },
    subtitle1: { fontSize: "1rem" },
    subtitle2: { fontSize: "0.875rem" },
    body1: { fontSize: "1rem" },
    body2: { fontSize: "0.875rem" },
    caption: { fontSize: "0.75rem" },
  },
  shape: {
    borderRadius: 10, // soft, rounded corners read as gentler than sharp ones.
  },
  components: {
    // Default component borders also use the ink-at-opacity approach.
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: {
          borderColor: alpha(BASE.ink, EMPHASIS.inputOutline),
        },
      },
    },
  },
});

export default theme;
