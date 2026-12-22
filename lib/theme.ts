// Two themes: dark navy ("gray", the default) and light ("light"). Gray sets
// `.dark`, so every dark-mode style applies to it.
//
// Every visit opens dark. The light switch, the footer switch and the "D" key
// change it for that visit only; nothing is saved.
export type ThemePref = "light" | "gray";

export const THEMES: ThemePref[] = ["light", "gray"];
