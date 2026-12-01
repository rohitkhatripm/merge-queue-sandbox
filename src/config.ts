export const NOTE = "config v1";

export interface Config {
  port: number;
  pageSize: number;
  country: string;
}

export const DEFAULTS: Config = { port: 8080, pageSize: 20, country: "DE" };

export function loadConfig(env: Record<string, string | undefined>): Config {
  return {
    port: Number(env.PORT ?? DEFAULTS.port),
    pageSize: Number(env.PAGE_SIZE ?? DEFAULTS.pageSize),
    country: env.COUNTRY ?? DEFAULTS.country,
  };
}
