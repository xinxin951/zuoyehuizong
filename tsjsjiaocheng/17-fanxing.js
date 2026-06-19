console.log("=====泛型====");
// 1) 泛型函数 <T>
function identity(arg) {
    return arg;
}
console.log("(1) 泛型函数 ->", identity("Hello"));
console.log("(1) 泛型函数 ->", identity(123));
let pair = { first: "hhhhh", second: 5555 };
console.log("(2) 泛型接口 ->", pair.first, pair.second);
// 3) 泛型类
class Box {
    value;
    constructor(value) {
        this.value = value;
    }
    getValue() {
        return this.value;
    }
}
let stringBox = new Box("tststst");
console.log("(3) 泛型类 ->", stringBox.getValue());
function logLength(arg) {
    console.log("(4) 泛型约束 ->", arg.length);
}
logLength("Helloooooooooo");
// 5) 泛型默认值 T = string
function defaultValue(arg) {
    return arg;
}
console.log("(5) 泛型默认值 ->", defaultValue(1221213));
console.log("(5) 泛型默认值 ->", defaultValue("Hel"));
export {};
