function miniMaxSum(arr: number[]): void {
    arr.sort()
    const min = arr[0] + arr[1] + arr[2] + arr[3]
    const max = arr[4] + arr[1] + arr[2] + arr[3]

    console.log(min, max)
}
