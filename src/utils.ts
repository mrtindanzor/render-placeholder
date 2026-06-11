import { ValidationError } from "./errors";
import type { MatchedMeta } from "./types";

const isMatchStart = (text: string) => text === "{";
const isMatchEnd = (text: string) => text === "}";

export function walkString(word: string) {
	if (typeof word !== "string") throw new ValidationError();

	let matchedMeta: MatchedMeta | null = null;
	let matchedKey: string | null = null;

	let startIndex: number | null = null;
	let endIndex: number | null = null;

	let startingBrace = "";
	let endingBrace = "";

	let wasStarting = false;
	let wasEnding = false;

	const reset = () => {
		wasEnding = false;
		wasStarting = false;

		startingBrace = "";
		endingBrace = "";

		startIndex = null;
		endIndex = null;

		matchedKey = "";
	};

	for (let currentIndex = 0; currentIndex < word.length; currentIndex++) {
		if (matchedMeta) break;

		const currentLetter = word[currentIndex];
		const nextLetter = word[currentIndex + 1];

		const matchesStart = isMatchStart(currentLetter);
		const matchesEnd = isMatchEnd(currentLetter);

		if (matchesStart) {
			startingBrace = `${startingBrace ?? ""}{`;
			if (!wasStarting) {
				wasStarting = true;
				startIndex = currentIndex;
			}

			if (startingBrace.length > 2) {
				reset();
				continue;
			}
		}

		if (matchesEnd) {
			endingBrace = `${endingBrace ?? ""}}`;
			if (!wasEnding) wasEnding = true;
			if (endingBrace.length > 1 && nextLetter === "}") {
				reset();
				continue;
			}

			if (wasEnding && endingBrace === "}}") {
				endIndex = currentIndex;
			}
		}

		if (!matchesEnd && !matchesStart && wasStarting) {
			if (currentLetter === " ") {
				if (!isMatchEnd(nextLetter)) reset();

				continue;
			}
			matchedKey = `${matchedKey ?? ""}${currentLetter}`;
		}

		if (wasEnding && (startIndex || startIndex === 0) && endIndex) {
			matchedMeta = {
				key: matchedKey ?? "",
				indices: [startIndex, endIndex],
			};
			reset();
		}
	}

	return matchedMeta;
}

export function writeInPlace(
	text: string,
	indices: MatchedMeta["indices"],
	data: string | number | undefined,
) {
	const [startIndex, endIndex] = indices;

	const starting = text.slice(0, startIndex);
	const ending = text.slice(endIndex + 1, text.length + 1);

	return `${starting}${data ?? ""}${ending}`.replaceAll(/( )+/g, " ");
}
