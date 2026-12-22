// Данные из условия
const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

// Средний балл: сумма делится на количество
function calculateAverage(data) {
    let sum = 0;
    for (const student of data) {
        sum += student.score;
    }
    return sum / data.length; // делим на количество студентов
}

// Лучший студент: ищем самый большой балл
function findTopStudent(data) {
    let best = data[0]; // пока лучший первый
    for (const student of data) {
        if (student.score > best.score) { // нашли балл выше
            best = student;
        }
    }
    return best.name;
}

// Не сдали: имена тех, у кого балл ниже проходного
function filterFailed(data, passScore) {
    let names = [];
    for (const student of data) {
        if (student.score < passScore) { // ровно 60 - сдал
            names.push(student.name);
        }
    }
    return names;
}

// Буквенная оценка: A, B или C
function addLetterGrade(data) {
    let result = [];
    for (const student of data) {
        let letter = "C"; // сначала всем C
        if (student.score >= 75) letter = "B";
        if (student.score >= 90) letter = "A"; // A проверяем последней, она заменит B
        result.push({ name: student.name, score: student.score, letter: letter });
    }
    return result;
}

// Вызов всех функций
console.log("Средний балл:", calculateAverage(grades));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Не сдали:", filterFailed(grades, 60));
console.log("С буквами:", addLetterGrade(grades));
