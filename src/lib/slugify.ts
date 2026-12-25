import { TR_LOCALE } from "@/data/constants";

const TURKISH_CHAR_MAP: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
};

// Escapes special regular expression characters so the separator can be used safely in a regex.
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function slugify(value: string): string {
  const separator = "-";
  return (
    value
      // Converts uppercase characters to lowercase using Turkish locale rules.
      .toLocaleLowerCase(TR_LOCALE)

      // Replaces Turkish-specific characters with their ASCII equivalents.
      .replace(/[çğıöşü]/g, (char) => TURKISH_CHAR_MAP[char]!)

      // Decomposes Unicode characters into base characters and combining marks.
      .normalize("NFD")

      // Removes combining diacritical marks.
      .replace(/[\u0300-\u036f]/g, "")

      // Replaces any sequence of non-ASCII-alphanumeric characters with the separator.
      .replace(/[^a-z0-9]+/g, separator)

      // Collapses consecutive occurrences of the separator into one.
      .replace(new RegExp(`${escapeRegExp(separator)}+`, "g"), separator)

      // Removes the separator from the beginning and end of the slug.
      .replace(new RegExp(`^${escapeRegExp(separator)}|${escapeRegExp(separator)}$`, "g"), "")
  );
}
