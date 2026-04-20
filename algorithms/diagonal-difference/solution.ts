function diagonalDifference(arr: number[][]): number {
    let firstDiagonal = 0
    let secondDiagonal = 0
    const size = arr.length

    for (let i = 0; i < size; i++) {
        firstDiagonal += arr[i][i]
        secondDiagonal += arr[i][size - i - 1]
    }

    return Math.abs(firstDiagonal - secondDiagonal);
}
