# Testovanie zliav v e-shopoch

JavaScriptový **bookmarklet** na overenie správnosti zliav v e-shopoch.

## Popis

Súbor `kontrola_zliav.js` je bookmarklet, ktorý po kliknutí zistí, či uvedená
zľava (v % alebo €) zodpovedá realite medzi pôvodnou a zľavnenou cenou.

## Spustenie

1. Otvorte správcu záložiek (`Ctrl + Shift + O` v Chrome) a vytvorte novú záložku.
2. Do poľa **URL** vložte **celý obsah** súboru `kontrola_zliav.js` – vrátane prefixu `javascript:`.
3. Uložte záložku (napr. `Kontrola zliav`).
4. Otvorte stránku produktu v e-shope a kliknite na záložku.
5. Zadajte zľavnenú cenu, pôvodnú cenu a uvedenú zľavu (napr. `7%` alebo `5 €`).
6. Skript zobrazí, či zľava **sedí** alebo **nesedí**.

## Poznámka

- Prefix `javascript:` patrí **len do záložky**.
- V konzole (F12) ho **odstráňte**, inak vznikne `SyntaxError`.
