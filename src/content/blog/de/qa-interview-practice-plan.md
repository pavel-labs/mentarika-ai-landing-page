---
title: 'Interviewtraining für QA: ein Plan für 30 Minuten'
date: 2026-10-27
locale: de
summary: 'Ein realistischer Bug, sechs kurze Schritte: Risiken klären, ein paar Tests entwerfen, die Ursache suchen, den Fehler melden, entscheiden, was automatisiert wird, und sich selbst auswerten.'
---

In QA-Interviews sollst du selten Definitionen aufsagen. Meist bekommst du eine kaputte Funktion,
und man schaut, was du damit machst: was du fragst, was du zuerst testest, wie du die Ursache
suchst und wie du sie dem Team erklärst.

Hier ist ein Plan für 30 Minuten, allein, mit einer Freundin oder in Mentarika. Nutze die ganze
Zeit einen erfundenen Bug:

> Ein Shop hat Rabattcodes eingeführt. Manchmal sieht die Kundin „Zahlung erfolgreich", aber die
> Bestellung bleibt „in Bearbeitung".

## Minute 0–4: zuerst fragen

Stell nur Fragen, die deinen Testplan ändern. Lassen sich zwei Codes kombinieren? Wann wird Ware
reserviert? Kann der Zahlungsanbieter seine Bestätigung zweimal schicken? Was bedeutet „in
Bearbeitung" für die Kundin, den Support und das Lager?

Nenne dann zwei, drei Annahmen laut. Zum Beispiel: Ein Rabatt macht den Betrag nie negativ, und
eine bezahlte Bestellung wird nie doppelt abgebucht. Sag, welche Fehler Geld kosten oder eine
Kundin ohne ihre Bestellung lassen. Die testest du zuerst.

## Minute 4–11: ein paar Testfälle

Wähle Fälle, die verschiedene Fehlerarten fangen:

- ein gültiger Code auf einem passenden Warenkorb: der Beleg zeigt denselben Betrag;
- ein abgelaufener Code: wird abgelehnt, Warenkorb und Betrag bleiben gleich;
- zwei Personen lösen gleichzeitig die letzte Einlösung eines begrenzten Codes ein;
- die Zahlung klappt, aber die Bestätigung kommt spät oder doppelt.

Jeder Fall braucht einen Ausgangszustand, eine Aktion und ein sichtbares Ergebnis. „Die API
testen" ist kein Fall. „Dieselbe Zahlungsbestätigung zweimal senden und prüfen, dass die
Bestellung nur einmal den Status wechselt" ist einer.

Dann entscheide: Wenn du zehn Minuten vor dem Release hättest, welchen Fall würdest du zuerst
ausführen, und warum?

## Minute 11–18: die Ursache finden

„Bezahlt, aber in Bearbeitung" ist ein Symptom. Liste mögliche Ursachen auf:

- der Anbieter hat die Zahlung angenommen, aber seine Bestätigung kam nie an;
- die Bestätigung kam an, aber die Signaturprüfung hat sie abgelehnt;
- das Update der Bestellung ist fehlgeschlagen;
- die Kundin sieht veraltete Daten.

Sag, was du in welcher Reihenfolge prüfst: den Status beim Anbieter, die Antwort auf seine
Bestätigung, den Zustand der Bestellung, was die Kundin sieht. Sag für jede Prüfung, welches
Ergebnis eine Ursache ausschließt. Trenne „was ich weiß" von „was ich noch prüfen muss".

Nutze erfundene Daten. Füge nie echte Kundendaten, Tokens oder Zahlungsdaten ins Training ein.

## Minute 18–23: den Bug melden

Gib einen kurzen Bugreport laut ab: was kaputt ist, wo, Vorbedingungen, die kürzesten Schritte,
erwartetes und tatsächliches Ergebnis, Belege. Schwere heißt, wie sehr es Kunden schadet;
Priorität heißt, wie schnell es behoben werden muss. Beides kann sich unterscheiden.

Schließ mit einer Übergabe: Ist der Bug reproduzierbar, gibt es einen Workaround, was ist noch
offen? Nenne keine Grundursache, bevor die Belege sie stützen.

## Minute 23–27: was automatisieren?

Wähle eine Prüfung, die sich lohnt, und sag, wo sie hingehört. Die doppelte Bestätigung passt in
einen API- oder Integrationstest. Ein kleiner UI-Test kann prüfen, was die Kundin sieht. Sag,
welche Testdaten er nutzt, woran er erkennt, dass er bestanden hat, und wie er aufräumt.

Wenn ein UI-Test wackelt, such den Grund, bevor du Wiederholungen einbaust: Timing, geteilte
Daten, fragile Selektoren.

## Minute 27–30: auswerten und wiederholen

Stell dir fünf Fragen:

1. Habe ich Unklares geklärt?
2. Habe ich zuerst das Riskanteste getestet?
3. Sieht man bei jedem Test, ob er bestanden hat?
4. Habe ich die Ursache mit Belegen gesucht, nicht geraten?
5. Kann ein Entwickler mit meinem Bugreport arbeiten?

Wiederhole dann deine schwächste Antwort einmal, mit einer Verbesserung.

Was sich mit dem Level ändert: Junior zeigt klare Fälle und reproduzierbare Reports. Middle
verbindet zusätzlich Services, Testebenen und Fehlersuche. Senior verteidigt Abwägungen beim
Release, das verbleibende Risiko und wie das Team es beobachtet.

## Übe es mit einem Interviewer

QA-Engineer ist eine der Rollen in Mentarika. Das Interview deckt Testdesign, API-Tests,
Fehlersuche, Automatisierung und Qualitätsstrategie ab, stellt Nachfragen zu deinen Antworten und
endet mit einem Bericht. [Kostenlos starten](https://app.mentarika.app/?lang=de).
