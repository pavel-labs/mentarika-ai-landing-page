---
title: 'Interviewtraining nicht nur fürs Programmieren: QA, DevOps, Analysten und Produktmanager'
date: 2026-10-28
locale: de
summary: 'Was sechs verschiedene Rollen im Interview gefragt werden, je ein Übungsszenario pro Rolle und eine 20-Minuten-Routine, die für alle passt.'
---

Die meisten Interviewtipps sind für Softwareentwickler geschrieben. Aber QA-Engineers,
DevOps-Engineers, Analysten und Produktmanager durchlaufen dieselbe Art Interview: eine Frage,
dann eine Nachfrage zu deiner Antwort, dann noch eine, wenn die Antwort vage wird.

Hier findest du ein Übungsszenario pro Rolle und eine kurze Routine, die für jede davon
funktioniert. Nutze erfundene Daten. Füge nie echte Firmen- oder Kundendaten ins Training ein.

## Die Routine: 20 Minuten

1. **2 Minuten:** Wähle ein Szenario und sag, was eine gute Antwort enthalten muss.
2. **10 Minuten:** Antworte laut. Nenne deine Annahmen. Lass jemanden, Mensch oder
   KI-Interviewer, nachfragen.
3. **5 Minuten:** Vergleiche das Feedback mit dem, was du wirklich gesagt hast.
4. **3 Minuten:** Schreib eine schwache Antwort neu und wähle das nächste Szenario.

Mach dasselbe Szenario zweimal und ändere beim zweiten Mal eine Bedingung. So musst du neu
nachdenken, statt dich zu wiederholen.

## Softwareentwickler: ein Design, das sich unter dir ändert

Eine Bestell-API bekommt doppelte Anfragen, wenn das Netz neu sendet. Wie verhinderst du doppelte
Bestellungen? Wo speicherst du den Idempotenzschlüssel? Was passiert, wenn der Server zwischen
Speichern und Antworten abstürzt?

Erhöhe dann die Last oder füge eine Anforderung hinzu und prüfe, ob deine Antwort noch hält. Mehr:
[System Design allein üben](/de/blog/how-to-practice-system-design-alone).

## QA-Engineer: vom Symptom zu Tests

Die Zahlung klappt, aber die Bestellung bleibt „in Bearbeitung". Nenne die riskantesten Fälle,
welche Belege du sammelst, und einen kurzen Bugreport. Sag, welche Prüfung du vor dem Release
zuerst ausführst. Das ganze Szenario steht im [30-Minuten-Plan für QA](/de/blog/qa-interview-practice-plan).

## DevOps-Engineer: ein Release, das die Produktion kaputt gemacht hat

Nach einem Release verdoppelt sich die Fehlerrate, und die vorige Version liegt drei Deploys
zurück. Was prüfst du zuerst: das Deploy-Log, die Metriken, den Konfig-Diff? Wann rollst du
zurück, wann reparierst du nach vorn? Was änderst du in der Pipeline, damit es nicht wieder
passiert?

Eine gute Antwort trennt das Stoppen des Schadens von der Suche nach der Ursache.

## Business Analyst: eine vage Anfrage

Eine Führungskraft will „einen Bericht über überfällige Rechnungen". Welche Fragen stellst du,
bevor du etwas schreibst? Wer nutzt den Bericht, was gilt als „überfällig", welche Entscheidung
soll er stützen? Schreib dann eine User Story mit Akzeptanzkriterien, die man testen kann.

## Datenanalyst: eine Kennzahl hat sich bewegt

Die wöchentlichen Anmeldungen sind um 15 % gefallen. Bevor du erklärst warum, prüfe, ob der
Rückgang echt ist: Hat sich das Tracking geändert, betrifft es eine Plattform oder alle, ist die
Woche vergleichbar? Sag dann, nach welchen Merkmalen du die Daten aufteilst und welche SQL-Abfrage
du zuerst schreibst.

## Produktmanager: entscheiden, was gebaut wird

Du hast drei Wünsche: ein Feature für den größten Kunden, einen Bugfix, der viele nervt, und eine
Idee, die Anmeldungen steigern könnte. Wähle eins und verteidige es. Sag, an welcher Kennzahl du
erkennst, dass es funktioniert hat, und was du bewusst nicht baust.

## Prüfe das Feedback, nicht nur die Note

Eine Note ohne Belege bringt dir nichts bei. Gutes Feedback zeigt auf einen konkreten Satz von dir
und erklärt, was gefehlt hat. KI-Feedback kann auch falsch sein: Prüfe Fakten und Zahlen selbst und
lass ab und zu eine Kollegin einen Versuch anhören.

## Üben in Mentarika

Mentarika führt Interviews für alle sechs Rollen: Softwareentwickler (Frontend, Backend,
Algorithmen), QA, DevOps, Business Analyst, Datenanalyst und Produktmanager, auf Junior-, Middle-
oder Senior-Level. Der Interviewer fragt zu deinen Antworten nach, und der Bericht zitiert sie.
[Kostenlos starten](https://app.mentarika.app/?lang=de).
