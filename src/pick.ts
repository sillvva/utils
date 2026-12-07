/**
 * Creates a shallow copy of an object containing only the specified keys.
 *
 * Keys that are not own properties of `obj` are ignored.
 *
 * @typeParam T - The source object type.
 * @typeParam K - A readonly tuple/array of keys from `T` to pick.
 * @param obj - The source object.
 * @param keys - The keys to include in the resulting object.
 * @returns A new object with only the provided keys.
 *
 * @example
 * const user = { id: 1, name: "Jane", email: "jane@example.com" };
 * const partial = pick(user, ["id", "name"]);
 * // Result: { id: 1, name: "Jane" }
 */
export function pick<T extends object, K extends readonly (keyof T)[]>(obj: T, keys: K): Pick<T, K[number]> {
	const result: Partial<T> = {};
	for (const key of keys) {
		if (Object.prototype.hasOwnProperty.call(obj, key)) result[key] = obj[key];
	}
	return result as Pick<T, K[number]>;
}
