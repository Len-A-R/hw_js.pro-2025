const fs = require('fs');
const readline = require('readline');
const path = require('path');
const { clean } = require('semver');

//убираем из текста все символы, кроме букв и пробелов
function cleanText(text) {
    return text
        .toLowerCase()
        .match(/[a-zа-яё]+/gi) || [];
}

//подсчитываем количество вхождений каждого слова
function countWords(words) {
    return words.reduce((acc, word) => {
        acc[word] = (acc[word] || 0) + 1;
        return acc;
    }, {});
}

async function processFile(inputFilePath, outputFilePath) {
    console.log(`Чтение файла: ${inputFilePath}`);
    const fileStream = fs.createReadStream(inputFilePath);
    const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    const allWords = [];
    for await (const line of rl) {
        console.log(`Обработка строки: ${line}`);
        const words = cleanText(line);
        allWords.push(...words);
    }
    console.log(`Слова: ${allWords}`)
    
    const wordCounts = countWords(allWords);
    const sortedWords = Object.keys(wordCounts).sort();
    
    console.log(`Отсортированные слова: ${sortedWords}`);
    const result = sortedWords.map(word => wordCounts[word]);

    fs.writeFileSync(outputFilePath, JSON.stringify(result, null, 2));
    console.log(`Результат записан в файл: ${outputFilePath}`);
}

const inputFilePath = process.argv[2];
const outputFilePath = process.argv[3] || '.index.json';

if (!inputFilePath) {
    console.error('Укажите путь входному файлу.');
    process.exit(1);
}

processFile(inputFilePath, outputFilePath);

