function caesarCipher(s: string, k: number): string {
    let result = ''

    const lowerAlphabetStart = 'a'.charCodeAt(0);
    const lowerAlphabetEnding = 'z'.charCodeAt(0);
    const upperAlphabetStart = 'A'.charCodeAt(0);
    const upperAlphabetEnding = 'Z'.charCodeAt(0);

    for (const char of s) {
        let finalCode = char.charCodeAt(0);

        if (
            !(
                (finalCode >= upperAlphabetStart && finalCode <= upperAlphabetEnding) ||
                (finalCode >= lowerAlphabetStart && finalCode <= lowerAlphabetEnding)
            )
        ) {
            result += String.fromCharCode(finalCode)
            continue
        }

        const isUpperCase = char.toUpperCase() === char ? true : false

        const start = isUpperCase ? upperAlphabetStart : lowerAlphabetStart

        finalCode = start + ((finalCode - start + k) % 26)

        result += String.fromCharCode(finalCode)
    }

    return result;
}
