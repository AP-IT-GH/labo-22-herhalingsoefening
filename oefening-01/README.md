# Oefening 01 - De Sandwich Club

Zo hoort de afgewerkte site te werken:

![Demo van de werkende site](./screenshots/demo.gif)

*De wachttijd is in deze demo ingekort. In je eigen versie telt de timer af van een willekeurig getal tussen 10 en 30.*

## Waarover gaat deze oefening?

De Sandwich Club is de website van een broodjeszaak. Een bezoeker stelt er zijn eigen broodje samen: hij kiest een
broodje, een saus en een beleg, plaatst zijn bestelling en ziet hoelang het duurt voor ze klaar is. Op de
contactpagina kan hij een bericht achterlaten en krijgt hij een bedankje te zien.

De site bestaat uit twee pagina's:

- `index.html`: de landingspagina, het broodje samenstellen en de bestelling plaatsen
- `contact.html`: het contactformulier met een modal window als bevestiging

Dit is een herhalingsoefening. Je gebruikt er in één opdracht zowat alles wat je dit semester gezien hebt: HTML-structuur,
CSS-opmaak met flexbox en custom properties, DOM-manipulatie, event listeners en een fetch naar een API.

## Wat krijg je al?

De startcode is niet leeg:

- de volledige HTML van beide pagina's, met alle classes en data-attributen die je nodig hebt
- alle afbeeldingen in `assets/images/`
- het grootste deel van de opmaak in `css/style.css`, inclusief de kleuren als custom properties
- `js/index.js` en `js/contact.js` met comments die aangeven wat je waar schrijft

Jij vult aan wat ontbreekt: een stuk styling en alle JavaScript.

## Aan de slag

1. Maak via **Use this template** je eigen repository en clone ze lokaal.
2. Open de map in je editor en start Live Server op `oefening-01/index.html`.
3. Werk de onderdelen hieronder één voor één af en vink de taken af terwijl je vordert.
4. Vergelijk je resultaat met de screenshots bij elk onderdeel en met de demo bovenaan.

---

## Header

Alle componenten voor de header zijn reeds aanwezig maar de styling ontbreekt nog alsook het linken werkt nog niet. Zorg
ervoor dat er gelinkt kan worden naar de home- en contact-pagina. Het winkelmandje hoeft niet te werken. Voeg de nodige
styling toe in `style.css` om onderstaand resultaat te bekomen.

![Header](./screenshots/header.png)

### HTML

- [ ] Zorg ervoor dat wanneer er op 'CONTACT' wordt geklikt er genavigeerd wordt naar de contact.html pagina.
- [ ] Zorg ervoor dat wanneer er op het huisje wordt geklikt er genavigeerd wordt naar de index.html pagina.
- [ ] Zorg ervoor dat het linken werkt op beide pagina's.

### Styling

- [ ] Zorg ervoor dat alle `li` elementen op een rij komen te staan.
- [ ] Plaats de `li` elementen rechts in de 'parent' container.
- [ ] Centreer alle `li` elementen verticaal in de 'parent' container.
- [ ] Zorg ervoor dat alle `li` elementen `30px` van elkaar verwijderd zijn.
- [ ] Positioneer het huisje met behulp van class `nav__item-home` links in de 'parent' container.

---

## Sandwich samenstellen 

De gebruiker van de website moet een keuze van broodje, saus en beleg maken alvorens hij zijn bestelling kan plaatsen.
Voer de volgende logica uit in `index.js`.

![Order](./screenshots/broodje-samenstellen.png)

### 1. Styling

- [ ] Zorg ervoor dat elke `<button>` met `class="order__card"` een gestreepte, grijze border heeft met een radius van
  `25px`.
- [ ] Maak een class genaamd `.active` aan in je `style.css` file.
- [ ] Voorzie `.active` van de nodige stijlregels om te tonen dat een vakje geselecteerd is.
  Gebruik hiervoor `--color-yelow-primary` als kleur voor de border en `--color-yelow-primary-10` als
  achtergrondkleur.

![selected](./screenshots/kies-je-broodje.png)

### 2. JavaScript

- [ ] Selecteer alle buttons met behulp van `.card__broodje`, `.card__saus` en `.card__beleg`, en sla deze op in
  variabelen.
- [ ] Voeg een event listener toe op alle geselecteerde buttons. De event listener luistert naar een 'click' event.
- [ ] Zorg ervoor dat wanneer er op een button geklikt wordt, deze de `.active` class krijgt.  
  Verwijder de `.active` class bij de andere buttons die zich in dezelfde rij bevinden, zodat er telkens maar één
  button actief kan zijn.  
  Wanneer de gebruiker nogmaals op een actieve button klikt wordt `.active` opnieuw verwijderd.

> Hint: klik je soms op een `<img>` of `<p>` i.p.v. de `<button>`, gebruik dan de volgende code:
>
>```js
>function getButton(clickedElement) {
>    const button = clickedElement.target.closest('.card__broodje');
>}
>```

- [ ] Zorg ervoor dat wanneer er op een button geklikt wordt, de bijhorende waarde wordt weggeschreven in een variabele.
  Elke button draagt die waarde in het data-attribuut `data-value`, dat je uitleest met `dataset`:

```js
const value = button.dataset.value;
```

> Haal de waarde dus niet uit de zichtbare tekst van `<span class="card__text">`. Meer uitleg vind je bij
> [Data-attributen](https://webtechnologie.programmeren-ap.be/javascript/events/data-attributen).

---

## Sandwich bestellen

In `<section class="cooking">` zie je twee containers:

- `.cooking__message-waiting` (zichtbaar bij start)
- `.cooking__message-done` (zichtbaar na bestellen)

![Interactie bestel](./screenshots/interactie-bestel-default.png)

*Nog geen bestelling geplaatst.*

![Interactie bestel](./screenshots/interactie-bestel.png)

*Bestelling geplaatst.*

### Selecties

- [ ] Selecteer de bestel button → variabele `bestelBtn`.
- [ ] Selecteer de containers `.cooking__message-waiting` en `.cooking__message-done`.
- [ ] Selecteer alle `<span>` elementen binnen `.cooking__message-done`.  
  Het `<span>` element met class `cooking__span-timer` sla je op als `spanTimer`.

### Indien broodje, saus of beleg **niet** gekozen is

- [ ] Toon een alert: "Maak eerst een keuze van broodje, saus en beleg!".
- [ ] Zet `.cooking__message-done` op `none` en `.cooking__message-waiting` op `flex`.

### Indien de bestelling wél correct is

- [ ] Vul de tekst in van de geselecteerde `<span>` elementen.
- [ ] Gebruik `randomNumber()` om een random `timerValue` te verkrijgen tussen 10 en 30.
- [ ] Zet `.cooking__message-done` op `flex` en `.cooking__message-waiting` op `none`.

---

## Contactformulier – API

Wanneer het formulier op de contact pagina wordt ingevuld wordt er een modal window getoond.  
In deze modal staat een bedanktbericht dat opgehaald wordt via onderstaande API:

```https://raw.githubusercontent.com/JPLectorAP/thank-you-message-api/refs/heads/main/message.json```

![Modal window Form](./screenshots/interactie-form.png)

- [ ] Maak een GET request naar de API.
- [ ] Parse de response naar een JavaScript Object.
- [ ] Vul de waarde (Quote) van de response in de variabele `modalFact`.
