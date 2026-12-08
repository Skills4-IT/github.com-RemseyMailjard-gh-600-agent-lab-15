---
name: story-reviewen
description: Beoordeel een story-implementatie onafhankelijk en zonder wijzigingen voor de reviewer-agent.
user-invocable: false
---

# User story reviewen

- Vergelijk de daadwerkelijke wijzigingen met de volledige story, het goedgekeurde plan en de repository-instructies; beoordeel ook regressierisico's en testdekking.
- Controleer de aangeleverde resultaten van de gerichte tests en `npm run check`. Deze agent voert zelf geen commando's uit; ontbrekend bewijs is geen geslaagde check.
- Geef per concrete bevinding ernst, bestand en regel, effect en voorstel. Maak onderscheid tussen blokkerende tekortkomingen en niet-blokkerende opmerkingen.
- Eindig met precies een oordeel: `Goedkeuren`, `Aanpassen` of `Afwijzen`, plus eventuele ontbrekende bewijsstukken. Goedkeuren vereist geen openstaande blokkerende bevindingen en bewijs van geslaagde checks.
