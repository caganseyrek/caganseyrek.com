import z from "zod";

export const codeBlockOptionsSchema = z
  .object({
    header: z
      .object({
        title: z.string().min(1),
        useCopyButton: z.boolean().optional(),
        useWrapButton: z.boolean().optional(),
      })
      .optional(),
    useLineNumbers: z.boolean().optional(),
    startingLineNumber: z.number().min(1).max(65_635).optional(),
    expandable: z.boolean().optional(),
    highlightLines: z
      .array(
        z.object({
          start: z.number().nonnegative().max(65_535),
          end: z.number().nonnegative().max(65_535),
        }),
      )
      .optional(),
    initialExpanded: z.boolean().optional(),
    initialWrapped: z.boolean().optional(),
  })
  .optional();

export type TCodeBlockOptions = z.infer<typeof codeBlockOptionsSchema>;
