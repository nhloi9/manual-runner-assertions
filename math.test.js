import {assertEqual} from './assertions.js';
import {sum} from './math.js';

// console.log('math.test.js is running');
test('addition', () => {
	if (1 + 1 !== 2) {
		throw new Error('Addition test failed');
	} else {
		// console.log('Addition test passed');
	}
});

test('subtraction', () => {
	if (2 - 1 !== 2) {
		throw new Error('Subtraction test failed');
	}
});

test('sum function', () => {
	const result = sum(2, 3);
	assertEqual(result, 5);
});
