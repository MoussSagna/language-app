let counter = 0;

/** Identifiant local unique, suffisant pour des clés de liste. */
export function createId(prefix = "id"): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}
