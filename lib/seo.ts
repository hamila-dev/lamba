import type { Metadata } from "next";
import { env } from "./env";

/** hreflang alternates for a localised marketing path ("" for home, "/pricing", ...). */
export function alternates(locale: string, path: string): Metadata["alternates"] {
  const url = (l: string) => `${env.publicBaseUrl}/${l}${path}`;
  return {
    canonical: url(locale),
    languages: { "fr-TN": url("fr"), "ar-TN": url("ar"), en: url("en"), "x-default": url("fr") },
  };
}
