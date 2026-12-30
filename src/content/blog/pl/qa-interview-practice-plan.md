---
title: 'Trening rozmowy rekrutacyjnej dla QA: plan na 30 minut'
date: 2026-10-27
locale: pl
summary: 'Jeden realistyczny błąd i sześć krótkich kroków: wyjaśnić ryzyko, zaprojektować kilka testów, znaleźć przyczynę, zgłosić defekt, wybrać, co automatyzować, i ocenić siebie.'
---

Na rozmowach dla QA rzadko trzeba recytować definicje. Zwykle dostajesz zepsutą funkcję, a
rekruter patrzy, co z nią zrobisz: o co zapytasz, co przetestujesz najpierw, jak będziesz szukać
przyczyny i jak wyjaśnisz ją zespołowi.

Oto plan na 30 minut – sam, z kimś albo w Mentarice. Przez cały czas używaj jednego wymyślonego
błędu:

> Sklep dodał kody rabatowe. Czasem klient widzi „płatność udana", ale zamówienie zostaje „w
> realizacji".

## Minuty 0–4: najpierw pytania

Zadawaj tylko pytania, które zmieniają plan testów. Czy można połączyć dwa kody? Kiedy towar jest
rezerwowany? Czy operator płatności może wysłać potwierdzenie dwa razy? Co znaczy „w realizacji"
dla klienta, dla wsparcia i dla magazynu?

Potem powiedz na głos dwa–trzy założenia. Na przykład: rabat nigdy nie robi kwoty ujemnej, a
opłacone zamówienie nigdy nie jest obciążane dwa razy. Powiedz, które awarie kosztują pieniądze
albo zostawiają klienta bez zamówienia. Te testujesz najpierw.

## Minuty 4–11: kilka przypadków testowych

Wybierz przypadki, które łapią różne rodzaje awarii:

- ważny kod na pasującym koszyku: paragon pokazuje tę samą kwotę;
- wygasły kod: nie działa, a koszyk i kwota się nie zmieniają;
- dwie osoby w tej samej chwili wykorzystują ostatnie użycie limitowanego kodu;
- płatność się udaje, ale potwierdzenie przychodzi późno albo dwa razy.

Każdy przypadek potrzebuje stanu początkowego, akcji i wyniku, który da się zobaczyć. „Przetestować
API" to nie przypadek. „Wysłać to samo potwierdzenie płatności dwa razy i sprawdzić, że status
zamówienia zmienił się tylko raz" – to jest przypadek.

Potem wybierz: gdybyś miał dziesięć minut przed wydaniem, który przypadek uruchomisz najpierw i
dlaczego?

## Minuty 11–18: znaleźć przyczynę

„Opłacone, ale w realizacji" to objaw. Wypisz możliwe przyczyny:

- operator przyjął płatność, ale jego potwierdzenie nie dotarło;
- potwierdzenie dotarło, ale odrzuciła je weryfikacja podpisu;
- aktualizacja zamówienia się nie powiodła;
- klient widzi na ekranie stare dane.

Powiedz, co sprawdzisz i w jakiej kolejności: status u operatora, odpowiedź na jego potwierdzenie,
stan zamówienia, to, co widzi klient. Przy każdym sprawdzeniu powiedz, jaki wynik wykluczy
przyczynę. Oddzielaj „co wiem" od „co muszę jeszcze sprawdzić".

Używaj wymyślonych danych. Nigdy nie wklejaj do treningu prawdziwych danych klientów, tokenów ani
danych płatniczych.

## Minuty 18–23: zgłosić błąd

Podaj na głos krótkie zgłoszenie: co jest zepsute, gdzie, warunki wstępne, najkrótsze kroki,
oczekiwany i faktyczny wynik, dowody. Waga to to, jak bardzo szkodzi klientom; priorytet – jak
szybko trzeba to naprawić. Mogą się różnić.

Zakończ przekazaniem: czy błąd się powtarza, czy jest obejście, co wciąż jest niewiadome. Nie
podawaj przyczyny źródłowej, zanim dowody jej nie potwierdzą.

## Minuty 23–27: co automatyzować

Wybierz jedno sprawdzenie, które warto zachować, i powiedz, gdzie powinno trafić. Podwójne
potwierdzenie pasuje do testu API albo integracyjnego. Mały test UI może sprawdzić to, co widzi
klient. Powiedz, jakich danych używa, skąd wie, że przeszedł, i jak po sobie sprząta.

Jeśli test UI raz przechodzi, a raz nie, najpierw szukaj przyczyny, zamiast dodawać ponowienia:
czasy, współdzielone dane, kruche selektory.

## Minuty 27–30: ocena i powtórka

Zadaj sobie pięć pytań:

1. Czy wyjaśniłem to, co było niejasne?
2. Czy najpierw przetestowałem to, co najbardziej ryzykowne?
3. Czy przy każdym teście widać, czy przeszedł?
4. Czy szukałem przyczyny na podstawie dowodów, a nie zgadywałem?
5. Czy programista poradzi sobie z moim zgłoszeniem?

Potem powtórz raz najsłabszą odpowiedź, z jedną poprawką.

Co zmienia się z poziomem: junior pokazuje jasne przypadki i powtarzalne zgłoszenia. Middle
dodatkowo łączy serwisy, poziomy testów i dochodzenie. Senior broni kompromisów przy wydaniu,
pozostałego ryzyka i tego, jak zespół będzie je obserwować.

## Przećwicz to z rekruterem

Inżynier QA to jedna z ról w Mentarice. Rozmowa obejmuje projektowanie testów, testy API, szukanie
błędów, automatyzację i strategię jakości, dopytuje o twoje odpowiedzi i kończy się raportem.
[Zacznij za darmo](https://app.mentarika.app/?lang=pl).
