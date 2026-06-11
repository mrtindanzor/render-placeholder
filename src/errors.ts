export class ValidationError extends Error {
	constructor(message = "Expected a string") {
		super(message);
	}
}
