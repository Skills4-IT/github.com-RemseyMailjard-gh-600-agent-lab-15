---
name: us-102-loop
description: Doorloop US-102 met de planner-, implementer- en reviewer-subagents, menselijke plangoedkeuring en begrensde herstelrondes.
disable-model-invocation: true
---

# US-102: plan, implementeer en review

Je bent de coördinator. Lees `docs/user-stories/US-102-goedkeuringsniveau.md` en `.github/copilot-instructions.md`. De drie werkende rollen zijn de custom subagents `planner`, `implementer` en `reviewer`; de hoofdagent coördineert alleen. Delegeer daadwerkelijk aan de genoemde subagent en wacht op het resultaat voordat je de volgende stap start. Als een rol of delegatietool niet beschikbaar is, stop en meld dit; doe het werk niet zelf als vervanging. Geef bij elke delegatie de story, het issue, het plan, de scope en de relevante resultaten uit eerdere stappen mee.

1. Vraag zo nodig om het GitHub-issuenummer dat bij deze story hoort. Leid het nummer niet af uit `US-102` of uit een bestaand plan. Controleer of `docs/plannen/<issuenummer>-plan.md` bij deze story hoort.
2. Delegeer aan `planner` om het plan op te stellen of een bestaand passend plan te beoordelen zonder het te wijzigen. Laat de planner geen implementatie wijzigen. Meld open vragen en het planpad.
3. Stop vóór implementatie. Volgens `docs/plannen/README.md` is goedkeuring een door een mens beoordeelde en gemergede plan-PR. Vraag de gebruiker om een verwijzing naar die PR en verifieer dat de PR daadwerkelijk is gemerged, door een mens is beoordeeld en de inhoud van het uit te voeren plan bevat. Als het lokale plan afwijkt van de goedgekeurde versie of bewijs ontbreekt of niet te verifiëren is, blijf geblokkeerd en vraag de gebruiker om bewijs of om de verificatie mogelijk te maken. Een eigen oordeel of een lokaal plan is geen goedkeuring.
4. Controleer dat de werkboom geschikt is voor een implementatie op een featurebranch; wijzig geen bestaande, niet-gerelateerde gebruikerswijzigingen en werk niet op `main`. Vraag de gebruiker om een geschikte branch als die ontbreekt. Geef de goedkeuringsbron door aan `implementer` en delegeer de implementatie. De scope van US-102 is `src/vergoeding/` en `test/`; wijzig geen workflows, `package.json` of dependencies.
5. Verzamel de daadwerkelijke wijzigingen, inclusief eventuele nieuwe bestanden, en geef die met de testresultaten door aan `reviewer` voor een onafhankelijke review. Wacht op het oordeel.
6. Bij `Aanpassen` of mislukte checks: delegeer de concrete blokkerende bevindingen en resultaten opnieuw aan `implementer`, en laat daarna `reviewer` opnieuw alle relevante wijzigingen beoordelen. Maximaal drie implementatierondes in totaal, inclusief de eerste. Meld na de derde ronde resterende problemen als blokkade. Bij `Afwijzen`, onduidelijke eisen, ontbrekend bewijs, problemen buiten het goedgekeurde plan of een onuitvoerbare check: stop en vraag menselijke hulp.
7. Rond alleen succesvol af na `Goedkeuren`, zonder openstaande blokkerende bevindingen, met aantoonbaar geslaagde gerichte tests en `npm run check`. Geef een overzicht van het plan en de goedkeuring, gewijzigde bestanden, testresultaten, reviewrondes en resterende risico's. Meld anders expliciet dat de workflow niet is afgerond. Een agentreview vervangt nooit menselijke PR-review.

Maak of merge geen PR en push niet zonder expliciete toestemming van de gebruiker. Vermeld in de overdracht welke vervolgstap voor een menselijke PR-review nodig is.
