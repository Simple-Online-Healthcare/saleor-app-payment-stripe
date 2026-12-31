declare module "@t3-oss/env-nextjs" {
  import type { ZodType } from "zod";

  type EnvOptions<
    TServer extends Record<string, ZodType>,
    TClient extends Record<string, ZodType>,
  > = {
    isServer?: boolean;
    server: TServer;
    client: TClient;
    runtimeEnv: Record<string, string | number | boolean | undefined>;
    skipValidation?: boolean;
    emptyStringAsUndefined?: boolean;
  };

  export function createEnv<
    TServer extends Record<string, ZodType>,
    TClient extends Record<string, ZodType>,
  >(
    opts: EnvOptions<TServer, TClient>,
  ): Readonly<
    {
      [K in keyof TServer]: TServer[K] extends ZodType<infer O> ? O : never;
    } & {
      [K in keyof TClient]: TClient[K] extends ZodType<infer O> ? O : never;
    }
  >;
}
