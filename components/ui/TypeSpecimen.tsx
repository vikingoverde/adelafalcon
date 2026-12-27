"use client";

import localFont from "next/font/local";
import { useState } from "react";

/**
 * Adela's typeface Tuya (app/fonts/Tuya-Regular.woff2, from her Tuya-Regular.otf), the
 * hand-painted lettering of El universo de Rosalía. It has 71 characters: A–Z, a–z, the
 * Spanish accents and ñ, and ¡ ¿ — no digits or punctuation, so samples use letters only.
 * Loaded only where this component is used.
 */
const tuya = localFont({ src: "../../app/fonts/Tuya-Regular.woff2", display: "swap", preload: false });

const UPPER = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnñopqrstuvwxyz";
const EXTRAS = "ÁÉÍÓÚ áéíóú ¡ ¿";

export function TypeSpecimen() {
  const [text, setText] = useState("Escribe tu nombre");

  return (
    <div className="pb-4 md:col-start-2">
      <p className="text-micro uppercase">Typeface — Tuya Regular · 71 characters</p>

      <div className={tuya.className}>
        <p aria-hidden="true" className="mt-2 text-[clamp(4.5rem,11vw,9rem)] leading-none">
          Tuya
        </p>
        <div aria-hidden="true" className="mt-6 space-y-1 break-words text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">
          <p>{UPPER}</p>
          <p>{LOWER}</p>
          <p>{EXTRAS}</p>
        </div>
        <div aria-hidden="true" className="mt-10 space-y-2 text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95]">
          <p>Yo me transformo</p>
          <p className="md:pl-[18%]">Dios me guía</p>
        </div>
      </div>
      <p className="sr-only">
        Specimen of the typeface Tuya: the full alphabet in capitals and lowercase, the Spanish accents and ñ, ¡ and ¿,
        and the lyrics “Yo me transformo” and “Dios me guía” set in it.
      </p>

      <label className="mt-12 block">
        <span className="text-micro uppercase">Try it — type anything</span>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
          maxLength={60}
          className={`${tuya.className} mt-2 block w-full border-b border-red/40 bg-transparent pb-2 text-[clamp(2rem,5vw,3.75rem)] leading-tight text-red outline-none placeholder:text-red/40 focus:border-red`}
          placeholder="Escribe aquí"
        />
      </label>
    </div>
  );
}
