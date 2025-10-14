const testimonials = [
	{
		name: 'Cherise G 1',
		photoUrl:
			'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=880&q=80',
		text: 'This is simply unbelievable! I would be lost without Apple. The very best. Not able to tell you how happy I am with Apple.',
	},
	{
		name: 'Rosetta Q 2',
		photoUrl:
			'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=880&q=80',
		text: 'I would also like to say thank you to all your staff. Wow what great service, I love it! Apple impressed me on multiple levels.',
	},
	{
		name: 'Constantine V 3',
		photoUrl:
			'https://images.unsplash.com/photo-1628157588553-5eeea00af15c?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=880&q=80',
		text: 'Thank you for making it painless, pleasant and most of all hassle free! I wish I would have thought of it first. The very best.',
	},
];

const imgEl = document.querySelector('img');
const textEl = document.querySelector('.text');
const usernameEl = document.querySelector('.username');

let index = 0;
let interval;

const showNextSlide = () => {
	imgEl.src = testimonials[index].photoUrl;
	imgEl.alt = testimonials[index].name;
	textEl.textContent = testimonials[index].text;
	usernameEl.textContent = testimonials[index].name;
};

const changeSlide = () => {
	if (imgEl && textEl && usernameEl) {
		showNextSlide();
	}
	index++;
	index = (index + testimonials.length) % testimonials.length;
};

const resetInterval = () => {
	clearInterval(interval);
	interval = setInterval(changeSlide, 2000);
};

resetInterval();

window.addEventListener('keydown', e => {
	if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
		e.key === 'ArrowLeft' ? index-- : index++;
		index = (index + testimonials.length) % testimonials.length;
	}
	showNextSlide();

	resetInterval();
});
