function minimumNumber(n: number, password: string): number {
    let mininum = 0;

    let hasDigit = false;
    let hasUpperCase = false;
    let hasLowerCase = false;
    let hasSpecial = false;

    for (const char of password) {
        if ("0123456789".includes(char)) {
            hasDigit = true
        }

        else if ("ABCDEFGHIJKLMNOPQRSTUVWXYZ".includes((char))) {
            hasUpperCase = true
        }

        else if ("abcdefghijklmnopqrstuvwxyz".includes(char)) {
            hasLowerCase = true
        }

        else if ("!@#$%^&*()-+".includes(char)) {
            hasSpecial = true
        }
    }


    if (!hasDigit) mininum++
    if (!hasUpperCase) mininum++
    if (!hasLowerCase) mininum++
    if (!hasSpecial) mininum++


    return Math.max(mininum, 6 - n)
}
