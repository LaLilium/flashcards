const question = document.querySelector('.question');
const answer = document.querySelector('.answer');
const checkButton = document.querySelector('.check');
const nextButton = document.querySelector('.next');
const wrongButton = document.querySelector('.wrong');
const rightButton = document.querySelector('.right');
const pileModeButton = document.querySelector('.pilemode');
const moduleSelect = document.querySelector('.module');
const pileList = document.querySelector('.pilelist');
const counter = document.querySelector('.counter');
const resetButton = document.querySelector('.resetprogress');

const cards = {
	metabolism: metabolismCards,
	dtip: dtipCards,
	genetics: geneticsCards,
	essay: essayCards,
};

let currentCard = null;
let wrongPile = JSON.parse(localStorage.getItem('wrongPile') || '[]');
let pileMode = false;
const seen = new Set();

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

function markSeen() {
	if (currentCard) seen.add(currentCard);
 }

function updateCounter() {
	const pool = getPool();
	if (pileMode) {
		counter.textContent = `Wrong pile: ${pool.length}`;
		return;
	}
	const done = pool.filter(c => seen.has(c)).length;
	counter.textContent = `Done: ${done} / ${pool.length}`;
}

function getRandomCard() {
	const pool = getPool();
	answer.style.display = 'none'
	updateCounter();
	const choices = pileMode ? pool : pool.filter(c => !seen.has(c));
	if (choices.length === 0) {
		question.innerHTML = pileMode ? '<h3>No cards here</h3>' : '<h3>All completed in this section!</h3>';
		currentCard = null;
		return;
}
	currentCard = choices[Math.floor(Math.random() * choices.length)];
	question.innerHTML = `<h3>${currentCard.question}</h3>`;
	answer.innerHTML = `<h3>${currentCard.answer}</h3>`;
}

checkButton.addEventListener('click', () => {
	answer.style.display = 'block';
});

nextButton.addEventListener('click', () => {
	markSeen();
	getRandomCard();
});

wrongButton.addEventListener('click', () => {
	markSeen();
	if (currentCard && !wrongPile.includes(currentCard.question)) {
    wrongPile.push(currentCard.question);
    savePile();
  }
	getRandomCard();
});

rightButton.addEventListener('click', () => {
	markSeen();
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

resetButton.addEventListener('click', () => {
        if (confirm('Reset progress for all cards?')) {
                seen.clear();
                getRandomCard();
        }
});

showPile();
getRandomCard();
