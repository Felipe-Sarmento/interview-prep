export function hackerrankInString(s: string): string {
    const word = ['h', 'a', 'c', 'k', 'e', 'r', 'r', 'a', 'n', 'k'];
    let i = 0;

    for (const char of s) {
        if (char === word[i]) i++;
    }

    if (i === word.length) return 'YES';
    else return 'NO';
}
