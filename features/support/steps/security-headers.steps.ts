import { When, Then } from "@cucumber/cucumber";
import assert from "node:assert/strict";
import { buildSecurityHeaders, headerValue, parseCsp } from "@/lib/security-headers";
import type { IrisWorld } from "../world";

/**
 * Executable step definitions for features/security/security-headers.feature
 * (ADR-0018). Scope: the statically-checkable scenarios — header/response/config
 * assertions against the real `buildSecurityHeaders()` the app ships. Browser-
 * and runtime-driven scenarios are tagged (@deferred / @covered:ci-security) and
 * filtered out in cucumber.mjs; see the feature file for where each one lives.
 */

When("the browser loads any Iris route", function (this: IrisWorld) {
  // Production mode: the strict CSP the deployed app serves (no 'unsafe-eval').
  this.headers = buildSecurityHeaders({ supabaseUrl: this.supabaseOrigin, isDev: false });
});

// Then the response sends "Content-Security-Policy" containing "frame-ancestors 'none'"
Then(
  "the response sends {string} containing {string}",
  function (this: IrisWorld, name: string, substring: string) {
    const value = headerValue(this.headers, name);
    assert.ok(value !== undefined, `expected response to send a ${name} header`);
    assert.ok(
      value.includes(substring),
      `expected ${name} to contain "${substring}", got "${value}"`
    );
  }
);

// Then the response sends "X-Frame-Options: DENY"  (a single "Name: value" string)
Then("the response sends {string}", function (this: IrisWorld, header: string) {
  const idx = header.indexOf(":");
  assert.ok(idx > 0, `step header must be "Name: value", got "${header}"`);
  const name = header.slice(0, idx).trim();
  const expected = header.slice(idx + 1).trim();
  const actual = headerValue(this.headers, name);
  assert.ok(actual !== undefined, `expected response to send a ${name} header`);
  assert.equal(actual, expected, `expected ${name}: "${expected}", got "${actual}"`);
});

// And the response sends a "Permissions-Policy" that disables camera, microphone, and geolocation
Then(
  "the response sends a {string} that disables camera, microphone, and geolocation",
  function (this: IrisWorld, name: string) {
    const value = headerValue(this.headers, name);
    assert.ok(value !== undefined, `expected response to send a ${name} header`);
    for (const feature of ["camera", "microphone", "geolocation"]) {
      // A feature is disabled when its allowlist is empty: `feature=()`.
      assert.ok(
        new RegExp(`\\b${feature}=\\(\\)`).test(value),
        `expected ${name} to disable ${feature} with ${feature}=(), got "${value}"`
      );
    }
  }
);

// Then the "connect-src" directive allows only 'self' and the Supabase project origin
Then(
  "the {string} directive allows only 'self' and the Supabase project origin",
  function (this: IrisWorld, directive: string) {
    const csp = headerValue(this.headers, "Content-Security-Policy");
    assert.ok(csp !== undefined, "expected a Content-Security-Policy header");
    const tokens = parseCsp(csp)[directive];
    assert.ok(tokens !== undefined, `expected CSP to declare a ${directive} directive`);
    assert.deepEqual(
      tokens,
      ["'self'", this.supabaseOrigin],
      `expected ${directive} to allow only 'self' and ${this.supabaseOrigin}, got ${JSON.stringify(tokens)}`
    );
  }
);

// And the browser cannot send a request to any other origin
Then("the browser cannot send a request to any other origin", function (this: IrisWorld) {
  // Config-level proof of the control: the connect-src allowlist contains no
  // origin other than 'self' and Supabase, so the browser's CSP enforcement
  // blocks every other destination. (The live network block is a Playwright
  // concern — @deferred — but the policy that produces it is asserted here.)
  const csp = headerValue(this.headers, "Content-Security-Policy");
  assert.ok(csp !== undefined, "expected a Content-Security-Policy header");
  const connect = parseCsp(csp)["connect-src"] ?? [];
  const allowed = new Set(connect);
  allowed.delete("'self'");
  allowed.delete(this.supabaseOrigin);
  assert.equal(
    allowed.size,
    0,
    `connect-src must not allow any other origin; extra: ${JSON.stringify([...allowed])}`
  );
});
