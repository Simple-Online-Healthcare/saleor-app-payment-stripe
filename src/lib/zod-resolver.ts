import { zodResolver as hookFormZodResolver } from "@hookform/resolvers/zod";
import type { FieldValues, Resolver } from "react-hook-form";
import type { z } from "zod";

/** Typed wrapper: @hookform/resolvers v7 + Zod v4 inference is not always narrowed for `useForm`. */
export const zodResolver = <TFieldValues extends FieldValues>(
  schema: z.ZodTypeAny,
): Resolver<TFieldValues> =>
  // Zod v4 schema types and @hookform/resolvers generics do not align in TS yet.
  hookFormZodResolver(
    schema as Parameters<typeof hookFormZodResolver>[0],
  ) as Resolver<TFieldValues>;
