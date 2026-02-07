/**
 * Ontario Math Practice - Worksheet Generator
 * Generates grade-appropriate math worksheets for Grades 1-8
 */

// ============================================
// Topics Configuration by Grade
// ============================================

const gradeTopics = {
    1: [
        { id: 'addition', name: 'Addition (0-10)', icon: '➕' },
        { id: 'subtraction', name: 'Subtraction (0-10)', icon: '➖' },
        { id: 'counting', name: 'Counting & Numbers', icon: '🔢' },
        { id: 'comparing', name: 'Comparing Numbers', icon: '⚖️' },
        { id: 'patterns', name: 'Patterns & Sequences', icon: '🔄' },
        { id: 'shapes', name: 'Basic Shapes', icon: '🔷' },
        { id: 'mixed', name: 'Mixed Practice', icon: '🎲' }
    ],
    2: [
        { id: 'addition', name: 'Addition (0-20)', icon: '➕' },
        { id: 'subtraction', name: 'Subtraction (0-20)', icon: '➖' },
        { id: 'skip-counting', name: 'Skip Counting', icon: '🔢' },
        { id: 'place-value', name: 'Place Value', icon: '📊' },
        { id: 'money', name: 'Money & Coins', icon: '💰' },
        { id: 'time', name: 'Telling Time', icon: '🕐' },
        { id: 'mixed', name: 'Mixed Practice', icon: '🎲' }
    ],
    3: [
        { id: 'addition', name: 'Addition (0-100)', icon: '➕' },
        { id: 'subtraction', name: 'Subtraction (0-100)', icon: '➖' },
        { id: 'multiplication', name: 'Multiplication (×2 to ×5)', icon: '✖️' },
        { id: 'division-intro', name: 'Division Introduction', icon: '➗' },
        { id: 'fractions-intro', name: 'Fractions Introduction', icon: '½' },
        { id: 'measurement', name: 'Measurement', icon: '📏' },
        { id: 'mixed', name: 'Mixed Practice', icon: '🎲' }
    ],
    4: [
        { id: 'multiplication', name: 'Multiplication (×1 to ×12)', icon: '✖️' },
        { id: 'division', name: 'Division Facts', icon: '➗' },
        { id: 'multi-digit', name: 'Multi-digit Add/Subtract', icon: '🔢' },
        { id: 'fractions-compare', name: 'Comparing Fractions', icon: '½' },
        { id: 'area-perimeter', name: 'Area & Perimeter', icon: '📐' },
        { id: 'factors', name: 'Factors & Multiples', icon: '�' },
        { id: 'mixed', name: 'Mixed Practice', icon: '🎲' }
    ],
    5: [
        { id: 'fractions-basic', name: 'Fractions (Add/Subtract)', icon: '½' },
        { id: 'decimals', name: 'Decimals Basics', icon: '🔣' },
        { id: 'multiplication-large', name: 'Multi-digit Multiplication', icon: '✖️' },
        { id: 'division-long', name: 'Long Division', icon: '➗' },
        { id: 'volume', name: 'Volume & Capacity', icon: '📦' },
        { id: 'coordinates', name: 'Coordinate Grids', icon: '📍' },
        { id: 'mixed', name: 'Mixed Practice', icon: '🎲' }
    ],
    6: [
        { id: 'fractions-multiply', name: 'Fractions (Multiply/Divide)', icon: '½' },
        { id: 'decimals-operations', name: 'Decimal Operations', icon: '🔣' },
        { id: 'percentages', name: 'Percentages Intro', icon: '%' },
        { id: 'ratios-intro', name: 'Ratios Introduction', icon: '⚖️' },
        { id: 'angles', name: 'Angles & Triangles', icon: '📐' },
        { id: 'order-operations', name: 'Order of Operations', icon: '🔢' },
        { id: 'mixed', name: 'Mixed Practice', icon: '🎲' }
    ],
    7: [
        { id: 'integers', name: 'Integer Operations', icon: '±' },
        { id: 'order-operations', name: 'Order of Operations', icon: '📐' },
        { id: 'ratios', name: 'Ratios & Proportions', icon: '⚖️' },
        { id: 'percent-problems', name: 'Percent Problems', icon: '%' },
        { id: 'algebra-intro', name: 'Algebra Introduction', icon: '🔤' },
        { id: 'geometry', name: 'Geometry & Circles', icon: '⭕' },
        { id: 'mixed', name: 'Mixed Practice', icon: '🎲' }
    ],
    8: [
        { id: 'algebra', name: 'Basic Algebra', icon: '🔤' },
        { id: 'percentages-advanced', name: 'Percentages & Applications', icon: '%' },
        { id: 'exponents', name: 'Exponents & Powers', icon: '²' },
        { id: 'linear-relations', name: 'Linear Relations', icon: '📈' },
        { id: 'pythagorean', name: 'Pythagorean Theorem', icon: '📐' },
        { id: 'surface-area', name: 'Surface Area & Volume', icon: '📦' },
        { id: 'mixed', name: 'Mixed Practice', icon: '🎲' }
    ]
};

// ============================================
// DOM Elements
// ============================================

const gradeSelect = document.getElementById('grade-select');
const topicSelect = document.getElementById('topic-select');
const difficultySelect = document.getElementById('difficulty-select');
const generateBtn = document.getElementById('generate-btn');
const showAnswersBtn = document.getElementById('show-answers-btn');
const printBtn = document.getElementById('print-btn');
const answersText = document.getElementById('answers-btn-text');
const worksheetContainer = document.getElementById('worksheet-container');
const worksheetTitle = document.getElementById('worksheet-title');
const worksheetInfo = document.getElementById('worksheet-info');
const questionsGrid = document.getElementById('questions-grid');

let answersVisible = false;
let currentQuestions = [];

// Audio context for sound effects
let audioContext = null;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playCorrectSound() {
    initAudio();

    // Create a more realistic clap with two layered noise bursts
    const now = audioContext.currentTime;

    // Layer 1: High-frequency "crack" of the clap
    const crackBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.08, audioContext.sampleRate);
    const crackData = crackBuffer.getChannelData(0);
    for (let i = 0; i < crackData.length; i++) {
        crackData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / crackData.length, 3);
    }

    const crackNoise = audioContext.createBufferSource();
    crackNoise.buffer = crackBuffer;

    const crackFilter = audioContext.createBiquadFilter();
    crackFilter.type = 'highpass';
    crackFilter.frequency.value = 1500;

    const crackGain = audioContext.createGain();
    crackGain.gain.setValueAtTime(1.0, now);
    crackGain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);

    crackNoise.connect(crackFilter);
    crackFilter.connect(crackGain);
    crackGain.connect(audioContext.destination);

    // Layer 2: Mid-range "body" of the clap
    const bodyBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.12, audioContext.sampleRate);
    const bodyData = bodyBuffer.getChannelData(0);
    for (let i = 0; i < bodyData.length; i++) {
        bodyData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bodyData.length, 2);
    }

    const bodyNoise = audioContext.createBufferSource();
    bodyNoise.buffer = bodyBuffer;

    const bodyFilter = audioContext.createBiquadFilter();
    bodyFilter.type = 'bandpass';
    bodyFilter.frequency.value = 2000;
    bodyFilter.Q.value = 1.0;

    const bodyGain = audioContext.createGain();
    bodyGain.gain.setValueAtTime(0.6, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

    bodyNoise.connect(bodyFilter);
    bodyFilter.connect(bodyGain);
    bodyGain.connect(audioContext.destination);

    // Start both layers
    crackNoise.start(now);
    bodyNoise.start(now);
    crackNoise.stop(now + 0.08);
    bodyNoise.stop(now + 0.12);
}

function playWrongSound() {
    initAudio();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.1);
    oscillator.type = 'sawtooth';

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

// ============================================
// Initialize
// ============================================

function init() {
    updateTopics();
    gradeSelect.addEventListener('change', updateTopics);
    generateBtn.addEventListener('click', generateWorksheet);
    showAnswersBtn.addEventListener('click', toggleAnswers);
    printBtn.addEventListener('click', () => window.print());
}

function updateTopics() {
    const grade = gradeSelect.value;
    const topics = gradeTopics[grade];

    topicSelect.innerHTML = topics.map(topic =>
        `<option value="${topic.id}">${topic.icon} ${topic.name}</option>`
    ).join('');
}

// ============================================
// Question Generators by Grade
// ============================================

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Difficulty multipliers
const difficultyMultipliers = {
    easy: 0.5,
    medium: 1.0,
    difficult: 1.5
};

function getDifficultyRange(baseMin, baseMax, difficulty) {
    const mult = difficultyMultipliers[difficulty] || 1.0;
    return {
        min: Math.floor(baseMin * mult),
        max: Math.floor(baseMax * mult)
    };
}

// Grade 1 Questions
function generateGrade1Questions(topic, difficulty = 'medium') {
    const questions = [];
    const range = { easy: 5, medium: 10, difficult: 15 };
    const max = range[difficulty] || 10;
    const shapes = ['circle', 'square', 'triangle', 'rectangle'];

    for (let i = 0; i < 20; i++) {
        let question, answer;
        const mixedTopics = ['addition', 'subtraction', 'counting', 'comparing', 'patterns'];
        const effectiveTopic = topic === 'mixed' ? mixedTopics[randomInt(0, mixedTopics.length - 1)] : topic;

        switch (effectiveTopic) {
            case 'addition':
                const a1 = randomInt(0, max);
                const b1 = randomInt(0, max - a1);
                question = `${a1} + ${b1} = ___`;
                answer = a1 + b1;
                break;
            case 'subtraction':
                const minuend = randomInt(0, max);
                const subtrahend = randomInt(0, minuend);
                question = `${minuend} − ${subtrahend} = ___`;
                answer = minuend - subtrahend;
                break;
            case 'counting':
                const start = randomInt(1, max);
                question = `What comes after ${start}?`;
                answer = start + 1;
                break;
            case 'comparing':
                const num1 = randomInt(1, max);
                const num2 = randomInt(1, max);
                if (num1 === num2) {
                    question = `${num1} ___ ${num2} (use =, <, or >)`;
                    answer = '=';
                } else if (num1 > num2) {
                    question = `Which is greater: ${num1} or ${num2}?`;
                    answer = num1;
                } else {
                    question = `Which is smaller: ${num1} or ${num2}?`;
                    answer = num1;
                }
                break;
            case 'patterns':
                const patternStart = randomInt(1, 5);
                const step = randomInt(1, 3);
                question = `${patternStart}, ${patternStart + step}, ${patternStart + step * 2}, ___`;
                answer = patternStart + step * 3;
                break;
            case 'shapes':
                const sides = [0, 4, 3, 4];
                const shapeIdx = randomInt(0, 3);
                if (shapeIdx === 0) {
                    question = `A circle has ___ corners`;
                    answer = 0;
                } else {
                    question = `A ${shapes[shapeIdx]} has ___ sides`;
                    answer = sides[shapeIdx];
                }
                break;
        }
        questions.push({ question, answer });
    }
    return questions;
}

// Grade 2 Questions
function generateGrade2Questions(topic, difficulty = 'medium') {
    const questions = [];
    const range = { easy: 10, medium: 20, difficult: 30 };
    const max = range[difficulty] || 20;

    for (let i = 0; i < 20; i++) {
        let question, answer;
        const mixedTopics = ['addition', 'subtraction', 'skip-counting', 'place-value', 'money'];
        const effectiveTopic = topic === 'mixed' ? mixedTopics[randomInt(0, mixedTopics.length - 1)] : topic;

        switch (effectiveTopic) {
            case 'addition':
                const a = randomInt(0, max);
                const b = randomInt(0, max - a);
                question = `${a} + ${b} = ___`;
                answer = a + b;
                break;
            case 'subtraction':
                const minuend = randomInt(0, max);
                const subtrahend = randomInt(0, minuend);
                question = `${minuend} − ${subtrahend} = ___`;
                answer = minuend - subtrahend;
                break;
            case 'skip-counting':
                const skipBy = [2, 5, 10][randomInt(0, 2)];
                const startNum = skipBy * randomInt(1, difficulty === 'easy' ? 3 : difficulty === 'difficult' ? 8 : 5);
                question = `Count by ${skipBy}s: ${startNum}, ___, ${startNum + skipBy * 2}`;
                answer = startNum + skipBy;
                break;
            case 'place-value':
                const tens = randomInt(1, 9);
                const ones = randomInt(0, 9);
                const num = tens * 10 + ones;
                if (randomInt(0, 1)) {
                    question = `In ${num}, what digit is in the tens place?`;
                    answer = tens;
                } else {
                    question = `In ${num}, what digit is in the ones place?`;
                    answer = ones;
                }
                break;
            case 'money':
                const quarters = randomInt(0, 3);
                const dimes = randomInt(0, 5);
                const nickels = randomInt(0, 3);
                const total = quarters * 25 + dimes * 10 + nickels * 5;
                question = `${quarters} quarters + ${dimes} dimes + ${nickels} nickels = ___ cents`;
                answer = total;
                break;
            case 'time':
                const hour = randomInt(1, 12);
                const minutes = [0, 15, 30, 45][randomInt(0, 3)];
                const minStr = minutes === 0 ? '00' : minutes;
                question = `What time is it when the hour hand is on ${hour} and minute hand is on ${minutes === 0 ? 12 : minutes / 5}?`;
                answer = `${hour}:${minStr}`;
                break;
        }
        questions.push({ question, answer });
    }
    return questions;
}

// Grade 3 Questions
function generateGrade3Questions(topic, difficulty = 'medium') {
    const questions = [];
    const range = { easy: 50, medium: 100, difficult: 200 };
    const max = range[difficulty] || 100;
    const multRange = { easy: 3, medium: 5, difficult: 8 };
    const multMax = multRange[difficulty] || 5;

    for (let i = 0; i < 20; i++) {
        let question, answer;
        const mixedTopics = ['addition', 'subtraction', 'multiplication', 'division-intro', 'fractions-intro'];
        const effectiveTopic = topic === 'mixed' ? mixedTopics[randomInt(0, mixedTopics.length - 1)] : topic;

        switch (effectiveTopic) {
            case 'addition':
                const a = randomInt(10, max);
                const b = randomInt(10, Math.max(10, max - a));
                question = `${a} + ${b} = ___`;
                answer = a + b;
                break;
            case 'subtraction':
                const minuend = randomInt(20, max);
                const subtrahend = randomInt(10, minuend);
                question = `${minuend} − ${subtrahend} = ___`;
                answer = minuend - subtrahend;
                break;
            case 'multiplication':
                const mult1 = randomInt(2, multMax);
                const mult2 = randomInt(1, 10);
                question = `${mult1} × ${mult2} = ___`;
                answer = mult1 * mult2;
                break;
            case 'division-intro':
                const divisor = randomInt(2, multMax);
                const quotient = randomInt(1, 10);
                const dividend = divisor * quotient;
                question = `${dividend} ÷ ${divisor} = ___`;
                answer = quotient;
                break;
            case 'fractions-intro':
                const denom = [2, 3, 4][randomInt(0, 2)];
                const parts = randomInt(1, denom);
                question = `What fraction is ${parts} out of ${denom} equal parts?`;
                answer = `${parts}/${denom}`;
                break;
            case 'measurement':
                const units = ['cm', 'm', 'kg', 'L'];
                const unit = units[randomInt(0, 3)];
                const val1 = randomInt(1, 10);
                const val2 = randomInt(1, 10);
                question = `${val1} ${unit} + ${val2} ${unit} = ___ ${unit}`;
                answer = val1 + val2;
                break;
        }
        questions.push({ question, answer });
    }
    return questions;
}

// Grade 4 Questions
function generateGrade4Questions(topic, difficulty = 'medium') {
    const questions = [];
    const multRange = { easy: 8, medium: 12, difficult: 15 };
    const multMax = multRange[difficulty] || 12;
    const addRange = { easy: 300, medium: 500, difficult: 999 };
    const addMax = addRange[difficulty] || 500;

    for (let i = 0; i < 20; i++) {
        let question, answer;
        const mixedTopics = ['multiplication', 'division', 'multi-digit', 'fractions-compare', 'area-perimeter'];
        const effectiveTopic = topic === 'mixed' ? mixedTopics[randomInt(0, mixedTopics.length - 1)] : topic;

        switch (effectiveTopic) {
            case 'multiplication':
                const mult1 = randomInt(1, multMax);
                const mult2 = randomInt(1, multMax);
                question = `${mult1} × ${mult2} = ___`;
                answer = mult1 * mult2;
                break;
            case 'division':
                const divisor = randomInt(2, multMax);
                const quotient = randomInt(1, multMax);
                const dividend = divisor * quotient;
                question = `${dividend} ÷ ${divisor} = ___`;
                answer = quotient;
                break;
            case 'multi-digit':
                if (randomInt(0, 1)) {
                    const a = randomInt(100, addMax);
                    const b = randomInt(100, Math.min(addMax, 999 - a));
                    question = `${a} + ${b} = ___`;
                    answer = a + b;
                } else {
                    const minuend = randomInt(200, addMax);
                    const subtrahend = randomInt(100, minuend);
                    question = `${minuend} − ${subtrahend} = ___`;
                    answer = minuend - subtrahend;
                }
                break;
            case 'fractions-compare':
                const d1 = [2, 4, 8][randomInt(0, 2)];
                const d2 = d1;
                const n1 = randomInt(1, d1 - 1);
                const n2 = randomInt(1, d2 - 1);
                if (n1 === n2) {
                    question = `Compare: ${n1}/${d1} ___ ${n2}/${d2}`;
                    answer = '=';
                } else {
                    question = `Which is larger: ${n1}/${d1} or ${n2}/${d2}?`;
                    answer = n1 > n2 ? `${n1}/${d1}` : `${n2}/${d2}`;
                }
                break;
            case 'area-perimeter':
                const length = randomInt(2, 10);
                const width = randomInt(2, 10);
                if (randomInt(0, 1)) {
                    question = `Area of rectangle: length=${length}, width=${width}`;
                    answer = length * width;
                } else {
                    question = `Perimeter of rectangle: length=${length}, width=${width}`;
                    answer = 2 * (length + width);
                }
                break;
            case 'factors':
                const num = [12, 18, 24, 30, 36][randomInt(0, 4)];
                const factor = randomInt(2, 6);
                if (num % factor === 0) {
                    question = `Is ${factor} a factor of ${num}? (yes/no)`;
                    answer = 'yes';
                } else {
                    question = `Is ${factor} a factor of ${num}? (yes/no)`;
                    answer = 'no';
                }
                break;
        }
        questions.push({ question, answer });
    }
    return questions;
}

// Grade 5 Questions
function generateGrade5Questions(topic, difficulty = 'medium') {
    const questions = [];
    const decRange = { easy: 50, medium: 99, difficult: 150 };
    const decMax = decRange[difficulty] || 99;
    const multRange = { easy: { min: 10, max: 50 }, medium: { min: 10, max: 99 }, difficult: { min: 20, max: 150 } };
    const mult = multRange[difficulty] || multRange.medium;

    for (let i = 0; i < 20; i++) {
        let question, answer;
        const mixedTopics = ['fractions-basic', 'decimals', 'multiplication-large', 'division-long', 'volume'];
        const effectiveTopic = topic === 'mixed' ? mixedTopics[randomInt(0, mixedTopics.length - 1)] : topic;

        switch (effectiveTopic) {
            case 'fractions-basic':
                const denom = [2, 4, 5, 8, 10][randomInt(0, 4)];
                const num1 = randomInt(1, denom - 1);
                const num2 = randomInt(1, denom - num1);
                const isAdd = randomInt(0, 1);
                if (isAdd) {
                    question = `${num1}/${denom} + ${num2}/${denom} = ___`;
                    answer = `${num1 + num2}/${denom}`;
                } else {
                    const larger = Math.max(num1, num2);
                    const smaller = Math.min(num1, num2);
                    question = `${larger}/${denom} − ${smaller}/${denom} = ___`;
                    answer = `${larger - smaller}/${denom}`;
                }
                break;
            case 'decimals':
                const d1 = (randomInt(1, 99) / 10).toFixed(1);
                const d2 = (randomInt(1, 99) / 10).toFixed(1);
                if (randomInt(0, 1)) {
                    question = `${d1} + ${d2} = ___`;
                    answer = (parseFloat(d1) + parseFloat(d2)).toFixed(1);
                } else {
                    const larger = Math.max(parseFloat(d1), parseFloat(d2));
                    const smaller = Math.min(parseFloat(d1), parseFloat(d2));
                    question = `${larger.toFixed(1)} − ${smaller.toFixed(1)} = ___`;
                    answer = (larger - smaller).toFixed(1);
                }
                break;
            case 'multiplication-large':
                const m1 = randomInt(10, 99);
                const m2 = randomInt(2, 9);
                question = `${m1} × ${m2} = ___`;
                answer = m1 * m2;
                break;
            case 'division-long':
                const divisor = randomInt(2, 9);
                const quotient = randomInt(10, 50);
                const dividend = divisor * quotient;
                question = `${dividend} ÷ ${divisor} = ___`;
                answer = quotient;
                break;
            case 'volume':
                const l = randomInt(2, 8);
                const w = randomInt(2, 8);
                const h = randomInt(2, 8);
                question = `Volume of box: ${l}cm × ${w}cm × ${h}cm = ___ cm³`;
                answer = l * w * h;
                break;
            case 'coordinates':
                const x = randomInt(0, 10);
                const y = randomInt(0, 10);
                question = `Point at (${x}, ${y}): What is the x-coordinate?`;
                answer = x;
                break;
        }
        questions.push({ question, answer });
    }
    return questions;
}

// Grade 6 Questions
function generateGrade6Questions(topic, difficulty = 'medium') {
    const questions = [];
    const fracRange = { easy: 4, medium: 5, difficult: 8 };
    const fracMax = fracRange[difficulty] || 5;
    const pctOptions = { easy: [10, 25, 50], medium: [10, 20, 25, 50], difficult: [5, 10, 15, 20, 25, 30, 50, 75] };
    const percents = pctOptions[difficulty] || pctOptions.medium;

    for (let i = 0; i < 20; i++) {
        let question, answer;
        const mixedTopics = ['fractions-multiply', 'decimals-operations', 'percentages', 'ratios-intro', 'angles'];
        const effectiveTopic = topic === 'mixed' ? mixedTopics[randomInt(0, mixedTopics.length - 1)] : topic;

        switch (effectiveTopic) {
            case 'fractions-multiply':
                const num1 = randomInt(1, 5);
                const denom1 = randomInt(num1 + 1, 8);
                const num2 = randomInt(1, 5);
                const denom2 = randomInt(num2 + 1, 8);
                question = `${num1}/${denom1} × ${num2}/${denom2} = ___`;
                answer = `${num1 * num2}/${denom1 * denom2}`;
                break;
            case 'decimals-operations':
                const d1 = (randomInt(1, 99) / 10).toFixed(1);
                const d2 = randomInt(2, 9);
                if (randomInt(0, 1)) {
                    question = `${d1} × ${d2} = ___`;
                    answer = (parseFloat(d1) * d2).toFixed(1);
                } else {
                    question = `${(parseFloat(d1) * d2).toFixed(1)} ÷ ${d2} = ___`;
                    answer = d1;
                }
                break;
            case 'percentages':
                const percent = percents[randomInt(0, percents.length - 1)];
                const whole = randomInt(2, 10) * (100 / percent);
                question = `${percent}% of ${whole} = ___`;
                answer = (percent / 100) * whole;
                break;
            case 'ratios-intro':
                const r1 = randomInt(1, 5);
                const r2 = randomInt(1, 5);
                const mult = randomInt(2, 4);
                question = `Simplify ratio ${r1 * mult}:${r2 * mult}`;
                const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
                const g = gcd(r1 * mult, r2 * mult);
                answer = `${(r1 * mult) / g}:${(r2 * mult) / g}`;
                break;
            case 'angles':
                const angle1 = randomInt(30, 150);
                if (randomInt(0, 1)) {
                    question = `If one angle is ${angle1}°, its supplement is ___°`;
                    answer = 180 - angle1;
                } else {
                    const compAngle = randomInt(10, 80);
                    question = `If one angle is ${compAngle}°, its complement is ___°`;
                    answer = 90 - compAngle;
                }
                break;
            case 'order-operations':
                const a = randomInt(2, 10);
                const b = randomInt(2, 10);
                const c = randomInt(1, 5);
                const patterns = [
                    { q: `${a} + ${b} × ${c}`, ans: a + b * c },
                    { q: `(${a} + ${b}) × ${c}`, ans: (a + b) * c },
                ];
                const pattern = patterns[randomInt(0, 1)];
                question = `${pattern.q} = ___`;
                answer = pattern.ans;
                break;
        }
        questions.push({ question, answer });
    }
    return questions;
}

// Grade 7 Questions
function generateGrade7Questions(topic, difficulty = 'medium') {
    const questions = [];
    const intRange = { easy: 10, medium: 20, difficult: 50 };
    const intMax = intRange[difficulty] || 20;
    const numRange = { easy: 8, medium: 10, difficult: 15 };
    const numMax = numRange[difficulty] || 10;

    for (let i = 0; i < 20; i++) {
        let question, answer;
        const mixedTopics = ['integers', 'order-operations', 'ratios', 'percent-problems', 'algebra-intro'];
        const effectiveTopic = topic === 'mixed' ? mixedTopics[randomInt(0, mixedTopics.length - 1)] : topic;

        switch (effectiveTopic) {
            case 'integers':
                const int1 = randomInt(-intMax, intMax);
                const int2 = randomInt(-intMax, intMax);
                const ops = ['+', '−', '×'];
                const op = ops[randomInt(0, 2)];
                if (op === '+') {
                    question = `(${int1}) + (${int2}) = ___`;
                    answer = int1 + int2;
                } else if (op === '−') {
                    question = `(${int1}) − (${int2}) = ___`;
                    answer = int1 - int2;
                } else {
                    const small1 = randomInt(-10, 10);
                    const small2 = randomInt(-10, 10);
                    question = `(${small1}) × (${small2}) = ___`;
                    answer = small1 * small2;
                }
                break;
            case 'order-operations':
                const a = randomInt(2, numMax);
                const b = randomInt(2, numMax);
                const c = randomInt(1, 5);
                const patterns = [
                    { q: `${a} + ${b} × ${c}`, ans: a + b * c },
                    { q: `(${a} + ${b}) × ${c}`, ans: (a + b) * c },
                    { q: `${a * b} ÷ ${b} + ${c}`, ans: a + c },
                    { q: `${a} × ${b} − ${c}`, ans: a * b - c }
                ];
                const pattern = patterns[randomInt(0, 3)];
                question = `${pattern.q} = ___`;
                answer = pattern.ans;
                break;
            case 'ratios':
                const ratio1 = randomInt(1, numMax);
                const ratio2 = randomInt(1, numMax);
                const multiplier = randomInt(2, 5);
                question = `If ${ratio1}:${ratio2} = ${ratio1 * multiplier}:x, find x`;
                answer = ratio2 * multiplier;
                break;
            case 'percent-problems':
                const pct = [10, 15, 20, 25, 30][randomInt(0, 4)];
                const base = randomInt(2, 10) * 10;
                question = `What is ${pct}% of ${base}?`;
                answer = (pct / 100) * base;
                break;
            case 'algebra-intro':
                const coef = randomInt(2, 8);
                const xVal = randomInt(2, 10);
                question = `Solve: ${coef}x = ${coef * xVal}`;
                answer = `x = ${xVal}`;
                break;
            case 'geometry':
                const radius = randomInt(2, 10);
                if (randomInt(0, 1)) {
                    question = `Diameter of circle with radius ${radius}?`;
                    answer = radius * 2;
                } else {
                    question = `Radius of circle with diameter ${radius * 2}?`;
                    answer = radius;
                }
                break;
        }
        questions.push({ question, answer });
    }
    return questions;
}

// Grade 8 Questions
function generateGrade8Questions(topic, difficulty = 'medium') {
    const questions = [];
    const coefRange = { easy: 5, medium: 10, difficult: 15 };
    const coefMax = coefRange[difficulty] || 10;
    const pctOptions = { easy: [10, 20], medium: [10, 15, 20, 25], difficult: [5, 10, 15, 20, 25, 30, 35, 40] };
    const percents = pctOptions[difficulty] || pctOptions.medium;

    for (let i = 0; i < 20; i++) {
        let question, answer;
        const mixedTopics = ['algebra', 'percentages-advanced', 'exponents', 'linear-relations', 'pythagorean'];
        const effectiveTopic = topic === 'mixed' ? mixedTopics[randomInt(0, mixedTopics.length - 1)] : topic;

        switch (effectiveTopic) {
            case 'algebra':
                const coef = randomInt(2, coefMax);
                const xVal = randomInt(2, 10);
                const addVal = randomInt(1, 10);
                question = `Solve: ${coef}x + ${addVal} = ${coef * xVal + addVal}`;
                answer = `x = ${xVal}`;
                break;
            case 'percentages-advanced':
                const original = randomInt(2, 20) * 10;
                const percentChange = percents[randomInt(0, percents.length - 1)];
                if (randomInt(0, 1)) {
                    question = `Increase ${original} by ${percentChange}%`;
                    answer = original * (1 + percentChange / 100);
                } else {
                    question = `Decrease ${original} by ${percentChange}%`;
                    answer = original * (1 - percentChange / 100);
                }
                break;
            case 'exponents':
                const base = randomInt(2, 10);
                const expTypes = [
                    { q: `${base}² = ___`, ans: Math.pow(base, 2) },
                    { q: `${base}³ = ___`, ans: Math.pow(base, 3) },
                    { q: `√${base * base} = ___`, ans: base },
                    { q: `2⁴ = ___`, ans: 16 },
                    { q: `3³ = ___`, ans: 27 },
                    { q: `5² = ___`, ans: 25 }
                ];
                const expType = expTypes[randomInt(0, 5)];
                question = expType.q;
                answer = expType.ans;
                break;
            case 'linear-relations':
                const m = randomInt(1, 5);
                const b = randomInt(0, 10);
                const xInput = randomInt(1, 10);
                question = `y = ${m}x + ${b}. Find y when x = ${xInput}`;
                answer = m * xInput + b;
                break;
            case 'pythagorean':
                const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
                const triple = triples[randomInt(0, 3)];
                if (randomInt(0, 1)) {
                    question = `Right triangle: a=${triple[0]}, b=${triple[1]}, c=?`;
                    answer = triple[2];
                } else {
                    question = `Right triangle: a=${triple[0]}, c=${triple[2]}, b=?`;
                    answer = triple[1];
                }
                break;
            case 'surface-area':
                const side = randomInt(2, 8);
                question = `Surface area of cube with side ${side}?`;
                answer = 6 * side * side;
                break;
        }
        questions.push({ question, answer });
    }
    return questions;
}

// ============================================
// Worksheet Generation
// ============================================

function generateWorksheet() {
    const grade = parseInt(gradeSelect.value);
    const topic = topicSelect.value;
    const difficulty = difficultySelect.value;

    // Generate questions based on grade and difficulty
    const generators = {
        1: generateGrade1Questions,
        2: generateGrade2Questions,
        3: generateGrade3Questions,
        4: generateGrade4Questions,
        5: generateGrade5Questions,
        6: generateGrade6Questions,
        7: generateGrade7Questions,
        8: generateGrade8Questions
    };

    currentQuestions = generators[grade](topic, difficulty);

    // Update worksheet header
    const selectedTopic = gradeTopics[grade].find(t => t.id === topic);
    const difficultyLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
    worksheetTitle.textContent = `Grade ${grade} - ${selectedTopic.name}`;
    worksheetInfo.textContent = `20 Questions • ${difficultyLabel} • Ontario Curriculum`;

    // Render questions
    renderQuestions();

    // Show worksheet and enable buttons
    worksheetContainer.classList.remove('hidden');
    showAnswersBtn.disabled = false;
    printBtn.disabled = false;

    // Reset answers visibility
    answersVisible = false;
    updateAnswersButton();

    // Add animation
    worksheetContainer.style.animation = 'none';
    worksheetContainer.offsetHeight; // Trigger reflow
    worksheetContainer.style.animation = 'fadeIn 0.5s ease-out';
}

function renderQuestions() {
    questionsGrid.innerHTML = currentQuestions.map((q, index) => `
        <div class="question-card">
            <div class="question-number">${index + 1}</div>
            <div class="question-content">
                <div class="question-text">${q.question}</div>
                <div class="question-answer">
                    <span class="answer-label">Answer:</span>
                    <input type="text" class="answer-input" data-index="${index}" placeholder="Type answer..." autocomplete="off">
                    <span class="answer-result" data-index="${index}"></span>
                    <span class="answer-value ${answersVisible ? '' : 'hidden'}">${q.answer}</span>
                </div>
            </div>
        </div>
    `).join('');

    // Add event listeners for answer checking on Enter key press
    document.querySelectorAll('.answer-input').forEach(input => {
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                checkAnswer(event);
            }
        });
    });
}

function checkAnswer(event) {
    const input = event.target;
    const index = parseInt(input.dataset.index);
    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswer = String(currentQuestions[index].answer).trim().toLowerCase();
    const resultSpan = document.querySelector(`.answer-result[data-index="${index}"]`);

    // Track previous state to only play sound on state change
    const wasCorrect = input.classList.contains('correct');
    const wasIncorrect = input.classList.contains('incorrect');

    if (userAnswer === '') {
        resultSpan.textContent = '';
        resultSpan.className = 'answer-result';
        input.classList.remove('correct', 'incorrect');
    } else if (userAnswer === correctAnswer) {
        resultSpan.textContent = '✓';
        resultSpan.className = 'answer-result correct';
        input.classList.add('correct');
        input.classList.remove('incorrect');
        // Play sound only when newly correct
        if (!wasCorrect) {
            playCorrectSound();
        }
    } else {
        resultSpan.textContent = '✗';
        resultSpan.className = 'answer-result incorrect';
        input.classList.add('incorrect');
        input.classList.remove('correct');
        // Play sound when newly incorrect (first wrong answer or changed from correct)
        if (!wasIncorrect) {
            playWrongSound();
        }
    }

    updateScore();
}

function updateScore() {
    const correctCount = document.querySelectorAll('.answer-input.correct').length;
    const scoreElement = document.getElementById('current-score');
    scoreElement.textContent = correctCount;

    // Add visual feedback based on score
    if (correctCount === 20) {
        scoreElement.classList.add('perfect');
    } else {
        scoreElement.classList.remove('perfect');
    }
}

function toggleAnswers() {
    answersVisible = !answersVisible;
    updateAnswersButton();

    document.querySelectorAll('.answer-value').forEach(el => {
        el.classList.toggle('hidden', !answersVisible);
    });
}

function updateAnswersButton() {
    answersText.textContent = answersVisible ? 'Hide Answers' : 'Show Answers';
    showAnswersBtn.querySelector('.btn-icon').textContent = answersVisible ? '🙈' : '👁️';
}

// Add fade in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// Initialize the app
init();
