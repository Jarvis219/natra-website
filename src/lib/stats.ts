// The game in numbers, counted from the data instead of typed into the pages (they drift when content is added).
import chapters from '../data/chapters.json';
import { LANGUAGES } from '../config';

type Named = { en?: string } | string | null | undefined;
const named = (v: Named) => (typeof v === 'string' ? v : v?.en ?? '').trim() !== '';

/** Story chapters C01…C20 (the prologue and epilogue are not counted). */
export const CHAPTER_COUNT = chapters.filter((c) => /^C\d+$/.test(c.id)).length;
/** Chapter bosses, the prologue's included. */
export const BOSS_COUNT = chapters.filter((c) => named(c.boss as Named)).length;
/** Languages the game and the site ship in. */
export const LANGUAGE_COUNT = LANGUAGES.filter((l) => l.ready).length;
