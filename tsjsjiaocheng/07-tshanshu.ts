export {};
console.log("======07 函数 =========");

// 1. 普通具名函数
function add(x: number, y: number): number {
    return x + y;
}
console.log("(1) 普通函数 ->", add(2, 5));

// 2. 匿名函数（函数表达式）
let greet = function (name: string): string {
    return "你好，" + name;
};
console.log("(2) 匿名函数 ->", greet("syxy"));

// 3. 可选参数：参数名后加 ?
// 原代码缺少 ? 会报错，已修正 lastName?: string
function buildName(firstName: string, lastName?: string): string {
    if (lastName) {
        return firstName + " " + lastName;
    }
    return firstName;
}
console.log("(3) 可选参数 ->", buildName("syxy"));
console.log("(3) 可选参数 ->", buildName("syxy", "2005"));

// 4. 默认参数
function sayHello(name: string = "同学"): string {
    return "你好：" + name;
}
console.log("(4) 默认参数 ->", sayHello());

function calculate_discount(price: number, rate: number = 0.5) {
    let discount = price * rate;
    console.log("(4) 计算结果 ->", discount);
}
calculate_discount(1000);
calculate_discount(1000, 0.3);

// 5. 剩余参数 ...rest
function totalScore(...scores: number[]): number {
    let total: number = 0;
    for (let score of scores) {
        total += score;
    }
    return total;
}
console.log("(5) 剩余参数 ->", totalScore(80, 80, 666));

// 6. 构造函数 new Function
let myFunction = new Function("a", "b", "return a * b");
console.log("(6) 构造函数 ->", myFunction(2, 20));
// 7. 递归函数：阶乘计算
function factorial(num: number): number {
    if (num <= 0) {
        return 1;
    }
    return num * factorial(num - 1);
}
console.log("(7) 递归函数 -> ", factorial(10));

// 8. 箭头函数（修复原代码语法错误，不能写 = =>）
// 多行箭头函数
let foo = (x: number): number => {
    return x * 7;
};
console.log("(8) 箭头函数 ->", foo(10));

// 单行简写箭头函数（省略return与大括号）
let foo1 = (x: number): number => 10 + x;
console.log("(8) 箭头函数 ->", foo1(10));

// 9. 自调用函数 IIFE
(function (): void {
    console.log("(9) 自调用函数 -> helooooooooo");
})();

// 10. 函数重载 show
// 重载签名（仅用于TS类型校验，不参与运行）
function show(value: string): void;
function show(x: number, y: number): void;
// 实现签名（兼容所有重载参数）
function show(a: any, b?: any): void {
    console.log("(10) 函数重载 ->", a, b);
}
show("hellotststs");
show(10, 20);

// 函数重载 disp
function disp(s1: string): void;
function disp(n1: number, s1: string): void;
function disp(x: any, y?: any): void {
    console.log(x);
    console.log(y);
}
disp("abc");
disp(1, "xyz");

console.log("========本章结束=================");