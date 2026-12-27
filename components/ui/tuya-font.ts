import localFont from "next/font/local";

/**
 * Adela's hand-painted typeface Tuya (from her Tuya-Regular.otf). 71 characters: A–Z, a–z,
 * the Spanish accents and ñ, ¡ ¿ — no digits or punctuation. Only downloaded on pages that use it.
 */
export const tuya = localFont({ src: "../../app/fonts/Tuya-Regular.woff2", display: "swap", preload: false });

/** Anything written in Tuya is black (`ink`), like the name logo; the rest of the site stays red. */
export const tuyaText = `${tuya.className} text-ink`;
