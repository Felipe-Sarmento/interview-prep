function plusMinus(arr: number[]): void {
    let amountOfPositive = 0;
    let amountOfNegative = 0;
    let amountOfZero = 0;
    const length = arr.length

    for (const item of arr) {
        if (item > 0) {
            amountOfPositive++
        } else if (item < 0) {
            amountOfNegative++
        } else {
            amountOfZero++;
        }
    }

    console.log((amountOfPositive / length).toFixed(6))
    console.log((amountOfNegative / length).toFixed(6))
    console.log((amountOfZero / length).toFixed(6))
}
