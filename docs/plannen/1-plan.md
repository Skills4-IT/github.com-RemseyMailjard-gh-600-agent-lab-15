# Plan BUG-101: kilometervergoeding

## Doel

Vergoed alle gereden kilometers tegen € 0,23 per kilometer, met maximaal 150 vergoede kilometers per declaratie.

## Aanpak

1. Reproduceer de ontbrekende kilometer met een regressietest voor de kilometervergoeding.
2. Controleer in dezelfde test het minimum en de grens van 150 kilometer.
3. Pas alleen de berekening van het aantal vergoede kilometers aan.
4. Voer `npm test` en `npm run check` uit.

## Bestanden

- `test/vergoeding.test.js`
- `src/vergoeding/bereken.js`

## Risico's

De bestaande code trekt één kilometer af. De tariefdefinitie noemt vergoeding per gereden kilometer, dus de aanname is dat een rit van één kilometer ook één kilometer vergoeding oplevert. Nul kilometer blijft nul; boven 150 kilometer blijft de vergoeding begrensd op 150.

## Tests

- Eerst `npm test` uitvoeren met de nieuwe regressietest en de verwachte fout vaststellen.
- Na de aanpassing `npm test` en `npm run check` uitvoeren.
