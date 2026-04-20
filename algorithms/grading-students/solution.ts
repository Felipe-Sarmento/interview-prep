function gradingStudents(grades: number[]): number[] {
    const result = [];

    for (const grade of grades) {
        let item = grade;

        if (grade >= 38) {
            let remainder = grade % 5;
            let nextMultiple = remainder === 0 ? grade : grade + (5 - remainder);

            if (nextMultiple - grade < 3) {
                item = nextMultiple;
            }
        }

        result.push(item);
    }

    return result;
}
