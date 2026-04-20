function timeConversion(s: string): string {
    // 07:05:45PM
    const [hour, minutes, rawSeconds] = s.split(':')
    const seconds = rawSeconds.slice(0, 2)
    const kind = rawSeconds.slice(2, 4);

    let parsedHour = hour;

    if (kind === 'PM' && Number(hour) + 12 < 24) {
        parsedHour = String(Number(hour) + 12)
    }

    if (kind === 'AM' && hour === '12') {
        parsedHour = '00'
    }

    return `${parsedHour}:${minutes}:${seconds.slice(0, 2)}`
}
