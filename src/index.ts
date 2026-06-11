import { ValidationError } from "./errors";
import { walkString, writeInPlace } from "./utils";

export function render(text: string, data: Record<string, string | number>) {
	if (typeof text !== "string") throw new ValidationError();
	if (typeof data !== "object")
		throw new ValidationError("Expected an object for 'data'");

	let textResults = text;
	let metadata = walkString(textResults);

	while (metadata) {
		textResults = writeInPlace(
			textResults,
			metadata.indices,
			data[metadata.key],
		);
		metadata = walkString(textResults);
	}
	return textResults;
}

render("Hello {{name}}", { name: "Ada" });
render("{{greeting}}, world", { greeting: "Hi" });
render("No placeholders here", {});
render("{{a}} {{b}}", { a: "1" });
render("Missing {{key}} test", {});
render("{{a}}{{b}}{{c}}", { a: "1", b: "2", c: "3" });
render("hello {{name}} world", { name: "Sam" });
render("{{greeting}} {{name}}", { greeting: "Good morning", name: "Ada" });
render("no placeholders here", {});
render("{{x}} {{y}} {{z}}", { x: "10", z: "30" });
render("price is {{price}} USD", {});
render("{{missing}} text", {});
render("{{a}}{{a}}{{b}}", { a: "X", b: "Y" });
render("{{invalid placeholders}}", { invalid: "should not matter" });
render("{{}} empty braces test", {});
render("coding is {{status}} ", { status: "fun" });
