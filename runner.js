import * as fs from 'fs';

(async () => {
	const testSuites = []; // track test suites
	const tests = []; // track all tests
	const currentTests = []; // track current file tests

	let numberPassedTestSuites = 0;
	let numberFailedTestSuites = 0;
	let numberPassedTests = 0;
	let numberFailedTests = 0;

	global.test = (name, fn) => {
		tests.push({name, fn});
		currentTests.push({name, fn});
	};
	console.log(process.argv);
	const filePath = process.argv[2] || process.cwd();
	const files = fs.readdirSync(filePath);
	const testedFiles = files.filter(
		(file) => file.endsWith('.spec.js') || file.endsWith('.test.js')
	);

	for (const file of testedFiles) {
		await import(`${filePath}/${file}`);

		console.log(`\nRunning test suite: ${file}`);

		let isTestSuitePassed = true;

		// Run tests immediately after importing the file
		for (const {name, fn} of currentTests) {
			try {
				await fn();
				numberPassedTests++;
				console.log(`Test passed: ${name}`);
			} catch (error) {
				isTestSuitePassed = false;
				numberFailedTests++;
				console.error(`Test failed: ${name}`);
				console.error(error);
			}
		}
		if (isTestSuitePassed) numberPassedTestSuites++;
		else numberFailedTestSuites++;
	}

	console.log('\nTest Summary:');
	console.log(`Total test suites: ${testedFiles.length}`);
	console.log(`Passed test suites: ${numberPassedTestSuites}`);
	console.log(`Failed test suites: ${numberFailedTestSuites}`);
	console.log(`Total tests: ${tests.length}`);
	console.log(`Passed tests: ${numberPassedTests}`);
	console.log(`Failed tests: ${numberFailedTests}`);
})();
