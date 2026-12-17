import z from "zod";

export const calloutTypes = ["bilgi", "not", "önemli"] as const;

export const calloutTypeSchema = z.enum(calloutTypes).default("not");

export type TCallout = (typeof calloutTypes)[number];
