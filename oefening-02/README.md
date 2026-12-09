# Oefening 02 - Kaartenstapel

Bouw een interactieve kaartenstapel. Links ligt een deck van 52 speelkaarten (met de rug naar boven), rechts komen de
getrokken kaarten op een stapel (vanaf nu de stack genoemd) terecht. Met drie knoppen kan je een kaart trekken, het
resterende deck schudden en het spel resetten.

![Eindresultaat](./screenshots/kaartenstapel.png)

*Het eindresultaat na vijf getrokken kaarten uit een geschud deck.*

## Leerdoelen

* Je werkt met arrays en array-methodes (`push`, `shift`, `sort`, `forEach`).
* Je kopieert een array met de spread operator en begrijpt waarom een kopie nodig is.
* Je bouwt DOM-elementen op met de pure DOM API in plaats van met `innerHTML`.
* Je bindt event listeners en brengt gedeelde logica onder in één functie.

## Regels

> * Je past enkel de JavaScript aan in het bestand `./js/main.js`.
> * Het is niet toegestaan om iets aan te passen aan de HTML- of CSS-bestanden.
> * Je bouwt kaarten en kaartruggen op met de pure DOM API (`createElement`, `appendChild`, `classList`, `dataset`, …)
>   in plaats van `innerHTML`. Je **mag** wel `element.innerHTML = ""` gebruiken om een container leeg te maken vóór je
>   opnieuw rendert.
> * De constante `initialDeck` mag nooit veranderen. Werk daarom altijd op een **kopie** (spread operator) wanneer je
>   `deck` opbouwt uit `initialDeck`. Op die kopie mag je daarna gewoon array-methodes zoals `push`, `shift` en `sort`
>   gebruiken.
> * Herhaal geen identieke logica in meerdere event listeners. Stappen die na élke actie moeten gebeuren (opnieuw
>   renderen, status bijwerken, …) breng je onder in **één gedeelde functie** die je vanuit elke listener aanroept, in
>   plaats van ze drie keer te kopiëren.
> * Baseer je op de onderstaande beschrijving én de screenshot.

## Technische analyse

1. **Selecteer de DOM-elementen** `.btn-draw`, `.btn-shuffle`, `.btn-reset`, `.status`, `.deck` en `.stack`.
2. **Trek kaart** (`.btn-draw`): de bovenste kaart van het deck verhuist naar de stack. Wanneer het deck leeg is, wordt
   de knop `disabled`.
3. **Schud resterende deck** (`.btn-shuffle`): schud enkel de kaarten die nog in het deck zitten via
   `deck.sort(() => Math.random() - 0.5)`. De constante `initialDeck` mag hierbij **niet** veranderen.
4. **Reset** (`.btn-reset`): `deck = [...initialDeck]` en `stack = []`. Zonder de spread zouden `deck` en `initialDeck`
   naar dezelfde array verwijzen, en zou trekken of schudden ook `initialDeck` wijzigen. Na een reset ligt het deck
   opnieuw in **exact de oorspronkelijke volgorde**. Zorg ook dat de trekknop weer actief wordt en dat de status
   correct wordt weergegeven (zie punt 5).
5. **Status** (`.status`): toon na elke actie een actuele statustekst met het aantal kaarten in het deck en het aantal
   getrokken kaarten, bv. `Kaarten in deck: 47 — getrokken: 5`.
6. **Rendering**: na elke actie render je deck en stack volledig opnieuw.
    * Maak de container eerst leeg, bv. met `.innerHTML = ""` (dit is de enige toegelaten `innerHTML`-toepassing).
    * Bouw vervolgens elk element op met de pure DOM API.
    * **Deck** (`.deck`): roep de bestaande `renderDeck` functie aan.
    * **Stack** (`.stack`): de kaarten worden in de volgorde van `stack` weergegeven, waarbij de laatst getrokken kaart
      bovenaan ligt. Render elke getrokken kaart als een `<div>` met class `card` die de waarde en het symbool toont
      (bv. `Q♥`). Kaarten met ♥ of ♦ krijgen daarnaast de class `card--red`, kaarten met ♠ of ♣ de class
      `card--black`. Verschuif elke kaart verticaal via de CSS-property `top` zodat ze gestapeld lijken.
    * **Lege stapel**: wanneer er nog geen kaarten getrokken zijn, toon je in `.stack` een `<p>` met class
      `empty-message` en de tekst `Nog geen kaarten getrokken.`
