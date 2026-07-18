/**
 * Identity tagged-template so shader source lives in `.ts` files as
 * `glsl`...`` — editors with a GLSL extension highlight it, and we avoid a
 * bundler loader (nothing to configure under Turbopack). It only concatenates.
 */
export function glsl(strings: TemplateStringsArray, ...values: unknown[]): string {
  return strings.reduce(
    (acc, str, i) => acc + str + (i < values.length ? String(values[i]) : ""),
    "",
  );
}
