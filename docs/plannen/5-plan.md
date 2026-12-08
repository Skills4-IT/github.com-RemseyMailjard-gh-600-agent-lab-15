# Plan issue #5

## Doel

Vergoed alle gereden kilometers tegen € 0,23 per kilometer, met een maximum van 150 vergoede kilometers per declaratie.

## Aanpak

Voeg vier gerichte regressietests toe voor 1, 10, 150 en 151 gereden kilometers, controleer eerst dat de tests op de huidige implementatie falen en corrigeer daarna de kilometertelling.

## Bestanden

- `test/vergoeding.test.js`
- `src/vergoeding/bereken.js`

## Risico's

Een wijziging van de grensberekening kan per ongeluk de bestaande limiet van 150 kilometer beïnvloeden. De tests controleren de ondergrens, normale gevallen en de bovengrens.

## Tests

- Draai de nieuwe gerichte regressietests vóór de fix.
- Draai na de fix `npm run check`.
