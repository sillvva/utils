import { pick } from "./pick";

describe("pick", () => {
	it("picks specified keys", () => {
		const obj = { a: 1, b: 2, c: 3 };
		expect(pick(obj, ["a", "c"] as const)).toEqual({ a: 1, c: 3 });
	});

	it("returns a new object and does not mutate the source", () => {
		const obj = { a: 1, b: 2 };
		const result = pick(obj, ["a"] as const);
		expect(result).toEqual({ a: 1 });
		expect(obj).toEqual({ a: 1, b: 2 });
		expect(result).not.toBe(obj);
	});

	it("returns an empty object for an empty keys list", () => {
		expect(pick({ a: 1 }, [] as const)).toEqual({});
	});

	it("ignores keys that are not present on the object", () => {
		const obj: Record<string, number> = { a: 1 };
		const result = pick(obj, ["a", "b"] as const);
		expect(result).toEqual({ a: 1 });
		expect("b" in result).toBe(false);
	});
});
