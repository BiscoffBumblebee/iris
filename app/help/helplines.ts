// Crisis & safety resources data moved to lib/helplines.ts (ADR-0018) so it is a
// pure, unit-testable module in the lib layer (dependency direction: app → lib).
// This re-export keeps existing `./helplines` imports working.
export * from "@/lib/helplines";
