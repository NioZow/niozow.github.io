/** Terminal animation timings, in ms. The CSS in globals.css (.typed, .line-in) reads them through variables. */

/** Time to type one character. */
export const CHAR_MS = 55;
/** Time between two printed output lines. */
export const LINE_MS = 60;
/**
 * One full turn of the red ring around Tux (components/mascot.tsx). Every
 * command and terminal session starts over once per turn, so the fastfetch
 * replays exactly when its avatar's ring comes back to the start.
 */
export const CYCLE_MS = 18000;
/** Pause before a command starts typing. */
export const TYPE_DELAY_MS = 150;

/** When a command typed after `delay` ms has finished typing. */
export function typedAt(command: string, delay = TYPE_DELAY_MS): number {
  return delay + command.length * CHAR_MS;
}
