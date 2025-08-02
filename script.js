const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const question = document.getElementById('question');
const buttons = document.getElementById('buttons');
const lotus = document.getElementById('lotus');
const lotusContainer = document.getElementById('lotus-container');
const bearContainer = document.getElementById('bear-container');

function showLotus() {
  lotus.classList.remove('wilt');
  lotus.classList.add('bloom');
  lotusContainer.classList.add('show');
  bearContainer.classList.remove('show');
}

function showBear() {
  lotus.classList.remove('bloom');
  lotus.classList.remove('wilt');
  lotusContainer.classList.remove('show');
  bearContainer.classList.add('show');
}

function askAgain() {
  question.textContent = "Do you love me?";
  buttons.style.display = 'block';
  lotus.classList.remove('bloom', 'wilt');
  lotusContainer.classList.remove('show');
  bearContainer.classList.remove('show');
}

yesBtn.addEventListener('click', () => {
  buttons.style.display = 'none';
  question.textContent = "I love you too 🌸";
  showLotus();
});

noBtn.addEventListener('click', () => {
  buttons.style.display = 'none';
  question.textContent = "";
  showBear();
  setTimeout(() => {
    askAgain();
  }, 1800); // Show bear for 1.8 seconds, then ask again
});

// On load, hide both animations
window.addEventListener('DOMContentLoaded', () => {
  lotusContainer.classList.remove('show');
  bearContainer.classList.remove('show');
});