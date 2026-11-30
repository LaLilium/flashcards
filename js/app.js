const question = document.querySelector('.question');
const answer = document.querySelector('.answer');
const checkButton = document.querySelector('.check');
const nextButton = document.querySelector('.next');
const wrongButton = document.querySelector('.wrong');
const rightButton = document.querySelector('.right');
const pileModeButton = document.querySelector('.pilemode');
const moduleSelect = document.querySelector('.module');
const pileList = document.querySelector('.pilelist');

const cards = {
	metabolism: metabolismCards,
	dtip: dtipCards,
	genetics: geneticsCards,
	essay: essayCards,
};

let currentCard = null;
let wrongPile = JSON.parse(localStorage.getItem('wrongPile') || '[]');
let pileMode = false;

function showPile() {
	pileList.innerHTML = wrongPile.length
		? wrongPile.map(q => `<li>${q}</li>`).join('')
		: '<li>Empty</li>';
}

function savePile() {
  localStorage.setItem('wrongPile', JSON.stringify(wrongPile));
  showPile();
}

function getPool() {
  const chosen = moduleSelect.value;
  let pool = chosen === 'all' ? Object.values(cards).flat() : cards[chosen];
  if (pileMode) pool = pool.filter(c => wrongPile.includes(c.question));
  return pool;
}

function getRandomCard() {
  const pool = getPool();
  answer.style.display = 'none';
  if (pool.length === 0) {
    question.innerHTML = '<h3>No cards here</h3>';
    currentCard = null;
    return;
  }
  currentCard = pool[Math.floor(Math.random() * pool.length)];
  question.innerHTML = `<h3>${currentCard.question}</h3>`;
  answer.innerHTML = `<h3>${currentCard.answer}</h3>`;
}

checkButton.addEventListener('click', () => {
  answer.style.display = 'block';
});

nextButton.addEventListener('click', getRandomCard);

wrongButton.addEventListener('click', () => {
  if (currentCard && !wrongPile.includes(currentCard.question)) {
    wrongPile.push(currentCard.question);
    savePile();
  }
  getRandomCard();
});

rightButton.addEventListener('click', () => {
  if (currentCard) {
    wrongPile = wrongPile.filter(q => q !== currentCard.question);
    savePile();
  }
  getRandomCard();
});

moduleSelect.addEventListener('change', getRandomCard);

pileModeButton.addEventListener('click', () => {
  pileMode = !pileMode;
  pileModeButton.textContent = pileMode ? 'Back to all cards' : 'Practise wrong pile';
  getRandomCard();
});

showPile();
getRandomCard();
