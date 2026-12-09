// Contactformulier
const form = document.querySelector('.contact__form');
const submitModal = document.querySelector('.contact__modal');
const modalMessage = document.querySelector('.modal__message');

// --- API: https://raw.githubusercontent.com/JPLectorAP/thank-you-message-api/refs/heads/main/message.json


form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Vul de response waarde in van de API
    modalMessage.textContent = "";
    submitModal.style.display = "block";
});