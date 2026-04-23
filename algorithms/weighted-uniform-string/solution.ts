export function weightedUniformStrings(s: string, queries: number[]): string[] {
    const weights = new Set();
    let previous = '';
    let currentValue = 0;

    for (let current of s) {
        const value = current.charCodeAt(0) - 'a'.charCodeAt(0) + 1;

        if (current === previous) {
            currentValue += value;
        } else {
            currentValue = value;
        }

        weights.add(currentValue);
        previous = current;
    }

    return queries.map(q => weights.has(q) ? "Yes" : "No");
}
