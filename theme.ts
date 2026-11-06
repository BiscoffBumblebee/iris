"use client";

import { createTheme } from "@mui/material/styles";

// Iris theme. `cssVariables` lets MUI render its theme as CSS variables, which
// avoids a flash of unstyled/wrong colours during server-side rendering in the
// Next.js App Router. Keep this deliberately minimal for MVP #1 — colours and
// typography can be refined once the recognition flow screens exist.
const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
  },
});

export default theme;
