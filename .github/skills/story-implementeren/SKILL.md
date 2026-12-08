---
name: story-implementeren
description: Implementeer een goedgekeurde user story met gerichte tests voor de implementer-agent.
user-invocable: false
---

# User story implementeren

- Controleer de story, het goedgekeurde plan, de toegestane bestanden en de meegegeven goedkeuringsbron voordat je wijzigingen maakt. Ontbreekt bewijs of wijkt de opdracht van het plan af, stop dan.
- Voeg bij de eerste implementatie gerichte tests toe en controleer dat ze voor de wijziging om de verwachte reden falen. Rapporteer het commando en de relevante uitvoer.
- Implementeer de kleinste wijziging die alle criteria dekt; behoud bestaand gedrag buiten de story.
- Herstel in een volgende ronde uitsluitend de concrete reviewbevindingen en mislukte checks binnen het goedgekeurde plan. Voeg indien nodig een regressietest toe; verwijder geen tests om een check groen te maken.
- Voer de gerichte tests en `npm run check` uit. Geef gewijzigde bestanden, testcommando's en resultaten, eventuele blokkades en nog niet opgeloste bevindingen terug. Meld ontbrekende tools of niet-uitgevoerde tests expliciet.
