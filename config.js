/* =====================================================================
   config.js – den eneste filen du trenger å redigere
   ---------------------------------------------------------------------
   Rutenett: 15 kolonner × 10 rader.
     x = kolonne, 1–15, telt fra venstre
     y = rad,     1–10, telt ovenfra
   Hver luke har:
     start – hvor fotsporene begynner
     via   – valgfritt: mellompunkter i rekkefølge, f.eks. midt i en døråpning,
             så sporene ikke går gjennom vegger. Kan sløyfes helt.
     slutt – gjemmestedet
   Slå på rutenettet i testmodus og trykk på kartet for å lese av koordinater.
   Tekst etter // er notater til deg og vises aldri i appen.
   Kommaet etter hver } skal stå der, også etter den siste.
   ===================================================================== */
var KONFIG = {

  rutenett: { kolonner: 15, rader: 10 },

  dager: [

    // ── Luke 1 ──
    {
      dag: 1,
      start: { x: 7, y: 9 },
      via:   [ { x: 8, y: 8 }, { x: 9, y: 8 }, { x: 13, y: 8 } ],
      slutt: { x: 14, y: 7 },
    },

    // ── Luke 2 ──
    {
      dag: 2,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 6, y: 5 }, { x: 5, y: 5 } ],
      slutt: { x: 5, y: 2 },
    },

    // ── Luke 3 ──
    {
      dag: 3,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 7, y: 3 } ],
      slutt: { x: 6, y: 3 },
    },

    // ── Luke 4 ──
    {
      dag: 4,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 9, y: 5 } ],
      slutt: { x: 14, y: 3 },
    },

    // ── Luke 5 ──
    {
      dag: 5,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 } ],
      slutt: { x: 2, y: 7 },
    },

    // ── Luke 6 ──
    {
      dag: 6,
      start: { x: 12, y: 4 },
      via:   [ { x: 9, y: 5 }, { x: 8, y: 5 }, { x: 7, y: 7 } ],
      slutt: { x: 6, y: 9 },
    },

    // ── Luke 7 ──
    {
      dag: 7,
      start: { x: 7, y: 9 },
      via:   [ { x: 8, y: 8 }, { x: 9, y: 8 } ],
      slutt: { x: 11, y: 7 },
    },

    // ── Luke 8 ──
    {
      dag: 8,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 6, y: 5 }, { x: 5, y: 5 } ],
      slutt: { x: 2, y: 5 },
    },

    // ── Luke 9 ──
    {
      dag: 9,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 9, y: 5 }, { x: 10, y: 3 } ],
      slutt: { x: 11, y: 2 },
    },

    // ── Luke 10 ──
    {
      dag: 10,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 7, y: 3 } ],
      slutt: { x: 7, y: 2 },
    },

    // ── Luke 11 ──
    {
      dag: 11,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 } ],
      slutt: { x: 4, y: 9 },
    },

    // ── Luke 12 ──
    {
      dag: 12,
      start: { x: 7, y: 9 },
      via:   [ { x: 8, y: 8 }, { x: 9, y: 8 } ],
      slutt: { x: 11, y: 9 },
    },

    // ── Luke 13 ──
    {
      dag: 13,
      start: { x: 3, y: 4 },
      via:   [ { x: 5, y: 5 }, { x: 6, y: 5 } ],
      slutt: { x: 8, y: 9 },
    },

    // ── Luke 14 ──
    {
      dag: 14,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 9, y: 5 } ],
      slutt: { x: 11, y: 3 },
    },

    // ── Luke 15 ──
    {
      dag: 15,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 6, y: 5 }, { x: 5, y: 5 } ],
      slutt: { x: 3, y: 4 },
    },

    // ── Luke 16 ──
    {
      dag: 16,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 } ],
      slutt: { x: 5, y: 6 },
    },

    // ── Luke 17 ──
    {
      dag: 17,
      start: { x: 10, y: 4 },
      via:   [ { x: 13, y: 5 }, { x: 13, y: 7 } ],
      slutt: { x: 12, y: 9 },
    },

    // ── Luke 18 ──
    {
      dag: 18,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 7, y: 3 } ],
      slutt: { x: 8, y: 3 },
    },

    // ── Luke 19 ──
    {
      dag: 19,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 9, y: 5 } ],
      slutt: { x: 9, y: 2 },
    },

    // ── Luke 20 ──
    {
      dag: 20,
      start: { x: 2, y: 7 },
      via:   [ { x: 5, y: 7 }, { x: 6, y: 7 } ],
      slutt: { x: 7, y: 6 },
    },

    // ── Luke 21 ──
    {
      dag: 21,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 } ],
      slutt: { x: 2, y: 8 },
    },

    // ── Luke 22 ──
    {
      dag: 22,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 6, y: 5 }, { x: 5, y: 5 }, { x: 3, y: 5 } ],
      slutt: { x: 2, y: 2 },
    },

    // ── Luke 23 ──
    {
      dag: 23,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 9, y: 5 }, { x: 13, y: 4 } ],
      slutt: { x: 13, y: 2 },
    },

    // ── Luke 24 ──
    {
      dag: 24,
      start: { x: 7, y: 9 },
      via:   [ { x: 7, y: 5 }, { x: 9, y: 5 } ],
      slutt: { x: 14, y: 5 },
    },

  ],
};
