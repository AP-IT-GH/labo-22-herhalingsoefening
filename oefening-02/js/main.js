const suits = ["♠", "♥", "♦", "♣"];
const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

const initialDeck = [];
for (const suit of suits) {
    for (const value of values) {
        initialDeck.push({ suit, value });
    }
}

let deck = [...initialDeck];
let stack = [];

function renderDeck() {
    // TODO: deckElement DOM element nog te selecteren!
    deckElement.innerHTML = "";
    const backsToShow = Math.min(deck.length, 5);
    for (let i = 0; i < backsToShow; i++) {
        const cardBack = document.createElement("div");
        cardBack.classList.add("card-back");
        cardBack.style.top = `${i * 4}px`;
        cardBack.style.left = `${i * 4}px`;
        deckElement.appendChild(cardBack);
    }
}

function renderStack() {

}