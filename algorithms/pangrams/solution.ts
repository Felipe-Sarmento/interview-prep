export function pangrams(s: string): string {
    const words = s.split(' ');
    const uniqueChar = new Set([...words].map(char => char.toLocaleLowerCase()).join(''));

    if (uniqueChar.size === 26) return 'pangram';
    else return 'not pangram';
}
