/** Terminal animation timings, in ms. The CSS in globals.css (.typed, .line-in) reads them through variables. */

/** Time to type one character. */
export const CHAR_MS = 55;
/** Time between two printed output lines. */
export const LINE_MS = 60;
/** How long a finished command or session stays on screen before it starts over. */
export const HOLD_MS = 4500;
/** Pause before a command starts typing. */
export const TYPE_DELAY_MS = 150;

/** When a command typed after `delay` ms has finished typing. */
export function typedAt(command: string, delay = TYPE_DELAY_MS): number {
  return delay + command.length * CHAR_MS;
}
