function camelcase(s: string): number {
    let count = 0;

    for (let char of s) {
        if (char === char.toUpperCase()) {
            count++
        }
    }

    return count + 1
}
