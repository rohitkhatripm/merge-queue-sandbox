export const NOTE = "logger v1";

export type Level = "debug" | "info" | "warn" | "error";

const ORDER: Level[] = ["debug", "info", "warn", "error"];

export function makeLogger(min: Level, sink: (line: string) => void) {
  return (level: Level, msg: string): void => {
    if (ORDER.indexOf(level) >= ORDER.indexOf(min)) sink(`[${level}] ${msg}`);
  };
}
