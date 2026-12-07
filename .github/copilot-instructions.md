# Copilot-instructies: Veilig Verzekerd declaratiedesk

Oefenapp (GH-600 agent-lab) voor declaraties van medewerkers van de fictieve verzekeraar Veilig Verzekerd. Code, commentaar, foutmeldingen en documentatie zijn in het Nederlands.

## Stack
- Node.js 22 (zie `.nvmrc`), ES modules (`"type": "module"`), alleen ingebouwde modules zoals `node:http`.
- Geen frameworks en **geen nieuwe dependencies** (ook geen devDependencies).
- `src/server.js` (HTTP-routes), `src/declaraties/` (registratie, IBAN), `src/vergoeding/` (berekening, tarieven), `test/` (een testbestand per module).
- Domeinfouten zijn eigen `Error`-klassen (`DeclaratieFout`, `VergoedingFout`); de server vertaalt ze naar HTTP 400.

## Testen
- Draai `npm run check` (lint + `node --test`) en zorg dat het groen is voordat je klaar meldt.
- Tests gebruiken `node:test` en `node:assert/strict`.
- Een bug begint altijd met een falende test die de bug reproduceert; pas daarna de fix. Vermeld in de PR dat de test eerst faalde.
- Nieuw gedrag krijgt tests in het bijbehorende bestand in `test/`.

## Plannen
- Maak bij een issue eerst een plan in `docs/plannen/<issuenummer>-plan.md` (doel, aanpak, bestanden, risico's, tests).
- Begin pas met code als de taak daarom vraagt of het plan is goedgekeurd.

## Pull requests
Werk op een featurebranch en open een (draft-)PR. De beschrijving bevat:
- Het issue (`Closes #<nummer>`) en een samenvatting van wat en waarom.
- Welke test eerst faalde (bij bugs) en het resultaat van `npm run check`.
- Risico's, aannames en wat een mens moet controleren.

## Grenzen
- Wijzig `.github/workflows/`, `.github/hooks/`, `.github/agents/` en `package.json` alleen als de taak daar expliciet om vraagt.
- Push nooit naar `main`; werk via een branch en PR.
- Log nooit een IBAN, ook niet in foutmeldingen of als onderdeel van een volledig object (bijv. `JSON.stringify(declaratie)`). Maskeer of laat weg.
- Voeg geen geheimen of echte persoonsgegevens toe aan code, tests of documentatie.
