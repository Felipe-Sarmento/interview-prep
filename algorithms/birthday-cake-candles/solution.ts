function birthdayCakeCandles(candles: number[]): number {
    const freq = new Map();
    let tallest = 0;

    for (const item of candles) {
        if (item > tallest) {
            tallest = item
        }

        const hasInMap = freq.get(item);

        if (!hasInMap) {
            freq.set(item, 1)
        } else {
            freq.set(item, hasInMap + 1)
        }
    }

    return freq.get(tallest)
}
