---
title: 'Laut denken im Coding-Interview, ohne sich in eine Ecke zu reden'
date: 2026-09-02
locale: de
summary: 'Der Interviewer kann nur die Überlegungen bewerten, die er hört. Was du beim Lösen einer Aufgabe sagen solltest, damit es dir hilft statt alle zu verwirren.'
---

Jeder Interview-Ratgeber sagt dir, du sollst laut denken. Fast keiner sagt dir, was du sagen
sollst.

Also machen die Leute eins von zwei Dingen. Sie schweigen acht Minuten und tauchen mit halb
geschriebenem Code wieder auf, dem niemand folgen kann. Oder sie kommentieren jeden Tastendruck,
bis der Interviewer nicht mehr weiß, welche Idee die echte ist.

Beides kostet dich dasselbe: Der Interviewer kann nicht erkennen, ob du wusstest, was du tust.

## Was der Interviewer wirklich prüft

Die meisten technischen Interviewer beantworten drei Fragen:

- Hat die Person die Aufgabe verstanden, bevor sie Code geschrieben hat?
- Wusste sie bei der Wahl des Ansatzes, warum?
- Hat sie den Fehler gefunden, als etwas kaputtging, oder geraten?

Im fertigen Code sieht man nichts davon. Es steckt nur in dem, was du beim Arbeiten gesagt hast.
Deshalb zählt lautes Denken überhaupt.

## Vier Schritte, die du laut sagst

Du brauchst kein Skript, sondern vier Kontrollpunkte in dieser Reihenfolge.

1. **Aufgabe und Grenzen wiederholen.** Ein, zwei Sätze: was reinkommt, was rausgeht, was du
   annimmst. „Das Array ist sortiert, Zahlen können sich wiederholen, ich gebe Indizes zurück,
   keine Werte." Viele falsche Lösungen fallen genau hier auf.
2. **Optionen nennen, dann wählen.** Sag, welche zwei Ansätze du siehst und warum du einen
   nimmst. „Brute Force ist quadratisch. Eine Hash-Map braucht mehr Speicher, aber nur einen
   Durchlauf. Ich nehme die Map." Zehn Sekunden, und der Interviewer hört, dass du abwägst.
3. **Sag, was du tust, nicht was du tippst.** „Jetzt gehe ich das Array durch und prüfe, ob die
   passende Zahl schon in der Map ist" hilft. „Jetzt schreibe ich eine for-Schleife, i gleich
   null" ist Rauschen.
4. **An einem echten Beispiel prüfen.** Spiel eine kleine Eingabe von Hand und laut durch den
   Code, inklusive des Randfalls aus Schritt 1.

Die Regel ist einfach: Sprich über Entscheidungen, nicht über Tastendrücke.

## Wenn du feststeckst, sag genau wo

Schweigen wirkt wie Panik. Vages Murmeln auch. Hilfreich ist, genau zu sagen, wo das Problem ist.

Vergleiche „hm, ich weiß nicht, ob das klappt" mit „ich glaube, der Fehler sitzt da, wo das
Fenster kleiner wird: Es verliert das letzte gültige Element, ich will prüfen, ob die Bedingung
die Grenze einschließen muss".

In beiden Fällen steckst du fest. Aber im zweiten zeigst du, dass du einen Fehler eingrenzen
kannst, und der Interviewer kann leicht einen Hinweis geben. Festhängen und konkret sein ist viel
besser als festhängen und schweigen.

## Die Falle: sich eine richtige Antwort ausreden

Es gibt auch das umgekehrte Problem. Manche reden so nervös, dass sie einen funktionierenden
Ansatz aufgeben, sobald der Interviewer keine Miene verzieht.

Zwei Regeln helfen:

- Hast du in Schritt 2 einen Ansatz gewählt, führ ihn zu Ende, bevor du wechselst. Willst du
  wechseln, sag zuerst warum: „Das wird wegen der Duplikate kompliziert, ich will es mir noch
  einmal überlegen." Ein erklärter Wechsel wird ganz anders bewertet als ein stiller.
- Werte das Schweigen des Interviewers als neutral. Meist macht er sich nur Notizen.

## So übst du

Das lernst du nicht, indem du Lösungen liest. Du musst es sagen, während jemand zuhört und
unterbricht, denn das Schwierige ist, die Struktur zu halten, während man dir Fragen stellt.

Genau dafür ist Mentarika da: ein Interviewer, der die nächste Frage stellt, merkt, wenn du
Schritt 1 übersprungen hast, und dir hinterher sagt, wo deine Erklärung nicht mehr überzeugt hat.
Für den Code selbst gibt es eigene Coding-Aufgaben mit versteckten Tests.
[Kostenlos ausprobieren](https://app.mentarika.app/?lang=de).
