const celsiusEl = document.querySelector('#celsius');
const fahrenheitEl = document.querySelector('#fahrenheit');
const kelvinEl = document.querySelector('#kelvin');

const checkTemp = e => {
	const currentValue = +e.target.value;

	if (e.target.id === 'celsius') {
		fahrenheitEl.value = (currentValue * 1.8 + 32).toFixed(2);
		kelvinEl.value = (currentValue + 273.32).toFixed(2);
	} else if (e.target.id === 'fahrenheit') {
		celsiusEl.value = ((currentValue - 32) / 1.8).toFixed(2);
		kelvinEl.value = ((currentValue - 32) / 1.8 + 273.32).toFixed(2);
	} else {
		celsiusEl.value = (currentValue - 273.32).toFixed(2);
		fahrenheitEl.value = ((currentValue - 273.32) * 1.8 + 32).toFixed(2);
	}
};

[celsiusEl, fahrenheitEl, kelvinEl].forEach(el => {
	el.addEventListener('change', e => checkTemp(e));
});
