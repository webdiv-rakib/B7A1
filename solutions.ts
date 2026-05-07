//  Problem -1
const filterEvenNumbers = (numbers: number[]): number[] => {
    return numbers.filter(num => num % 2 === 0);
};


// Problem -2
const reverseString = (str: string): string => {
    return str.split("").reverse().join("");
};


// Problem -3
type StringOrNumber = string | number;

const checkType = (val: StringOrNumber): string => {
    if (typeof val === "string") {
        return "String";
    } else {
        return "Number";
    }
};


// Problem -4
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
    return obj[key];
};



// Problem -5
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & { isRead: boolean } => {
    return {
        ...book,
        isRead: true
    };
};



// Problem -6
class Person {
    public name: string;
    public age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    public grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}



// Problem -7
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    return arr1.filter(value => arr2.includes(value));
};


