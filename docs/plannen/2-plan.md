# Plan issue #2: goedkeuringsniveau op basis van het bedrag

## Doel

Bepaal voor iedere vergoeding het goedkeuringsniveau op basis van het uit te keren bedrag: boven € 250,00 `manager`, anders `teamleider`. Neem dit niveau op als `opbouw.goedkeuring`.

## Analyse

- `src/vergoeding/tarieven.js` bevat de tarieven en maxima per categorie; het hotelmaximum is € 250,00.
- `src/vergoeding/bereken.js` berekent en rondt het uit te keren bedrag af. Bedragscategorieën worden eerst afgetopt; kilometers hebben een afzonderlijk resultaatpad. Geen van beide paden bevat nu `goedkeuring`.
- De server geeft het resultaat van `berekenVergoeding` door. Het extra veld is dus ook zichtbaar in de bestaande API-respons.
- De vergelijking moet het daadwerkelijk geretourneerde bedrag op hele centen gebruiken, na toepassing van het eventuele maximum.

## Stappen

1. Laat een developer dit plan goedkeuren voordat de uitvoering begint.
2. Voeg in `test/vergoeding.test.js` tests toe voor de grens, aftopping, afronding en het kilometerpad zoals hieronder beschreven.
3. Exporteer in `src/vergoeding/tarieven.js` de constante `GOEDKEURING_DREMPEL` voor de goedkeuringsdrempel van € 250,00.
4. Gebruik in `src/vergoeding/bereken.js` die constante om na aftopping en afronding `manager` te kiezen bij een bedrag strikt boven de drempel en anders `teamleider`. Voeg `goedkeuring` toe aan `opbouw` in beide resultaatpaden, zonder bestaande velden of berekeningen te wijzigen.
5. Draai de gerichte tests en daarna `npm run check`. Beschrijf in de implementatie-PR de wijziging, testresultaten en aandachtspunten voor review, met verwijzing naar issue #2.

## Tests

Voeg met `node:test` en `node:assert/strict` ten minste deze controles toe:

- OV van € 250,00: `uitTeKeren` is 250 en `opbouw.goedkeuring` is `teamleider`.
- OV van € 250,01: `uitTeKeren` is 250,01 en `opbouw.goedkeuring` is `manager`.
- Hotel van € 300,00: `uitTeKeren` is 250, `opbouw.afgetopt` is `true` en `opbouw.goedkeuring` is `teamleider`.
- Opleiding van € 1.000,00: `uitTeKeren` is 1000 en `opbouw.goedkeuring` is `manager`.
- OV-bedragen die na afronding respectievelijk € 250,00 en € 250,01 opleveren: controleer dat het goedkeuringsniveau het afgeronde resultaat volgt.
- Een declaratie van 200 kilometer: `opbouw.vergoedeKilometers` is 150, `uitTeKeren` is 34,50 en `opbouw.goedkeuring` is `teamleider`. Door het huidige maximum van 150 kilometer en tarief van € 0,23 blijven kilometervergoedingen altijd onder de drempel.

Voer eerst `node --test test/vergoeding.test.js` uit; voer na implementatie ook `npm run check` uit voor lint en alle bestaande tests.

## Buiten scope

- Een daadwerkelijke goedkeuringsworkflow, gebruikersrollen, opslag of interfacewijzigingen.
- Wijzigingen aan andere vergoedingsregels, workflows, `package.json` of dependencies.
- Code- en testwijzigingen in deze planfase.

## Risico's en open vragen

- De API-respons krijgt een extra veld; controleer bij review of afnemers aanvullende velden accepteren.
- De interpretatie is dat de drempel geldt voor het afgeronde, daadwerkelijk uit te keren bedrag. Controleer dit bij de goedkeuring van het plan.
- Bestaande categorie-, afrondings- en kilometerregels blijven ongewijzigd; regressietests moeten dat bewaken.
