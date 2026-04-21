function formatString(firstIndexCharToRemove: number, s: string): string {
    let result = ""
    for (let i = 0; i < s.length; i++) {
        if (i === firstIndexCharToRemove || i === firstIndexCharToRemove + 1) {
            continue
        } else {
            result += s[i]
        }
    }

    return result;
}

function superReducedString(s: string): string {
    let hasDeletion = true;
    while (hasDeletion) {
        hasDeletion = false;
        if (s.length < 1) {
            break
        }

        for (let i = 1; i < s.length; i++) {
            if (s[i] === s[i - 1]) {
                s = formatString(i -1, s)
                hasDeletion = true
                break;
            }
        }
     }

    if (s.length > 0) {
        return s;
    } else {
        return "Empty String"
    }
}
