// Two themes: dark navy ("gray", the default) and light ("light"). Gray sets
// `.dark`, so every dark-mode style applies to it.
//
// A choice made with the footer switch or the "D" key is saved in localStorage
// and applied before first paint (app/layout.tsx); with none saved, the page opens dark.
export type ThemePref = "light" | "gray";

export const THEMES: ThemePref[] = ["light", "gray"];
