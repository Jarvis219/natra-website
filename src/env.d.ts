/// <reference types="astro/client" />
declare namespace App {
  interface Locals {
    /** Page language: 'en' at the root, else the /<lang>/ prefix. */
    lang: string;
  }
}
declare module '*/i18n/engine.mjs' {
  export const LANGS: string[];
  export const OG_LOCALE: Record<string, string>;
  export function extract(html: string): string[];
  export function translate(html: string, lang: string, dict: Record<string, string>, path: string): { html: string; missing: string[] };
}
