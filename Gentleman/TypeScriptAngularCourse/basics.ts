// Javascript => Typescript
// Javascript tiene tipos ?
// Si, dinámico

/*
function suma(a, b) {
    return a + b;
}

// suma => function(a, b) => any
// suma => function(number, number) => number
// V8 Engine

// suma => function(string, number) => string
const a = suma(1, 2); // 3
const b = suma("a", 2); // "a2"
*/

// Tipado Estricto
/*
function suma(a: number, b: number): number {
    return a + b;
}
    */

// Typescript
// cuando desarrollamos

// bundler =>
// transpilacion => transformacion de lenguaje de alto nivel a alto nivel
// uglify -
// minificacion
// tree shaking

// primitivos - string / boolean / number
// Array<number>
// Observable<string>
// let a: number[] = [1];

// Es un crimen utilizar JS

// Una interfaz es un contrato que no se puede romper
interface User {
    name: string;
    getName: () => string;
    setName: (name: string) => void;
}
interface Alumno extends User {
    legajo: string;
}

/*
const user: User = { 
    name: "John" 
};
*/

class UserClass {
   private name: string;

    constructor(name: string) {
        this.name = name;
    }

    getName() {
        return this.name;
    }

    setName(name: string) {
        this.name = name;
    }
}

const user: User = {
    name: "John",
    getName: () => {
        return "Pepe";
    },
    setName: (name: string) => {},
};

const userClass: UserClass = new UserClass("John");

interface Alumno {
    legajo: string
}

type UserType = User & Alumno;

const userAlias: UserType = {
    name: "Pepe",
    setName: (name: string) => {},
    getName: () => {
        return "Pepe";
    },
    legajo: "123"
}