type CompanionMemory = { hidden: boolean };
// Keep the existing key so the visitor's hidden preference survives this simplification.
const key = "jarvis-companion-v1";
let fallback: CompanionMemory = { hidden: false };
export function readMemory(): CompanionMemory {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "null");
    if (data) fallback = { hidden: data.hidden === true };
  } catch { /* Storage may be blocked; retain in-memory preferences. */ }
  return fallback;
}
export function writeMemory(memory: CompanionMemory) {
  fallback = memory;
  try { localStorage.setItem(key, JSON.stringify(memory)); } catch { /* In-memory fallback is enough. */ }
}
