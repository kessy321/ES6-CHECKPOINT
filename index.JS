function findShort(str) {
    return Math.min(...str.split(" ").map(word => word.length));
}

// Test it
console.log(findShort("I am learning JavaScript")); // Output: 1
console.log(findShort("My code is fun"));           // Output: 2


// TODO: create UriBuilder object
class UriBuilder {
    constructor(url) {
        const [base, query] = url.split('?');
        this.base = base;
        this.params = {};

        if (query) {
            query.split('&').forEach(pair => {
                const [key, value] = pair.split('=');
                this.params[decodeURIComponent(key)] = decodeURIComponent(value);
            });
        }
    }

    build() {
        const query = Object.keys(this.params)
            .map(key => {
                const value = this.params[key];
                return Array.isArray(value)
                    ? value.map(v => `${encodeURIComponent(key)}=${encodeURIComponent(v)}`).join('&')
                    : `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
            })
            .filter(param => param.length > 0)
            .join('&');

        return query ? `${this.base}?${query}` : this.base;
    }
}




function findZombies(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const target = matrix[0][0];

    const result = Array.from({ length: rows }, () => Array(cols).fill(0));
    const stack = [[0, 0]];

    while (stack.length) {
        const [r, c] = stack.pop();

        if (
            r < 0 || c < 0 ||
            r >= rows || c >= cols ||
            result[r][c] === 1 ||
            matrix[r][c] !== target
        ) continue;

        result[r][c] = 1;

        stack.push([r + 1, c]);
        stack.push([r - 1, c]);
        stack.push([r, c + 1]);
        stack.push([r, c - 1]);
    }

    return result;
}





function litres(time) {
    return Math.floor(time * 0.5);
}



function openOrSenior(data) {
    return data.map(([age, handicap]) =>
        age >= 55 && handicap > 7 ? "Senior" : "Open"
    );
}






function solution(number) {
    if (number <= 0) return 0;

    let sum = 0;

    for (let i = 0; i < number; i++) {
        if (i % 3 === 0 || i % 5 === 0) {
            sum += i;
        }
    }

    return sum;
}


function isSquare(n) {
    return Number.isInteger(Math.sqrt(n));
}




function getCount(str) {
    let count = 0;
    let vowels = "aeiou";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}



function evenOrOdd(number) {
    return number % 2 === 0 ? "Even" : "Odd";
}
function getMiddle(s) {
    let mid = Math.floor(s.length / 2);

    if (s.length % 2 === 0) {
        return s[mid - 1] + s[mid];
    } else {
        return s[mid];
    }
}



function opposite(number) {
    return -number;
}



function accum(s) {
    return s
        .split('')
        .map((char, i) => char.toUpperCase() + char.toLowerCase().repeat(i))
        .join('-');
}


function solution(number) {
    if (number <= 0) return 0;

    let sum = 0;

    for (let i = 0; i < number; i++) {
        if (i % 3 === 0 || i % 5 === 0) {
            sum += i;
        }
    }

    return sum;
}



function countBits(n) {
    return n.toString(2).split('1').length - 1;
}