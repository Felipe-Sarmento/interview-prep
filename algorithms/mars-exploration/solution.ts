export function marsExploration(s: string): number {
    let result = 0;

    for (let i = 0; i < s.length; i += 3) {
        if (s[i] !== 'S') {
            result++;
        }

        if (s[i + 1] !== 'O') {
            result++;
        }

        if (s[i + 2] !== 'S') {
            result++;
        }
    }

    return result;
}
