import type { Locale } from "../config";
import type { Translation } from "../types";
import { en } from "./en";
import { fa } from "./fa";

export const translations: Record<Locale, Translation> = {
  en,
  fa,
};
