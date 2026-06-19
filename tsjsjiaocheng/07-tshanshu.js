"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("======07 函数 =========");
// 1. 普通具名函数
function add(x, y) {
    return x + y;
}
console.log("(1) 普通函数 ->", add(2, 5));
// 2. 匿名函数（函数表达式）
var greet = function (name) {
    return "你好，" + name;
};
console.log("(2) 匿名函数 ->", greet("syxy"));
// 3. 可选参数：参数名后加 ?
// 原代码缺少 ? 会报错，已修正 lastName?: string
function buildName(firstName, lastName) {
    if (lastName) {
        return firstName + " " + lastName;
    }
    return firstName;
}
console.log("(3) 可选参数 ->", buildName("syxy"));
console.log("(3) 可选参数 ->", buildName("syxy", "2005"));
// 4. 默认参数
function sayHello(name) {
    if (name === void 0) { name = "同学"; }
    return "你好：" + name;
}
console.log("(4) 默认参数 ->", sayHello());
function calculate_discount(price, rate) {
    if (rate === void 0) { rate = 0.5; }
    var discount = price * rate;
    console.log("(4) 计算结果 ->", discount);
}
calculate_discount(1000);
calculate_discount(1000, 0.3);
// 5. 剩余参数 ...rest
function totalScore() {
    var scores = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        scores[_i] = arguments[_i];
    }
    var total = 0;
    for (var _a = 0, scores_1 = scores; _a < scores_1.length; _a++) {
        var score = scores_1[_a];
        total += score;
    }
    return total;
}
console.log("(5) 剩余参数 ->", totalScore(80, 80, 666));
// 6. 构造函数 new Function
var myFunction = new Function("a", "b", "return a * b");
console.log("(6) 构造函数 ->", myFunction(2, 20));
// 7. 递归函数：阶乘计算
function factorial(num) {
    if (num <= 0) {
        return 1;
    }
    return num * factorial(num - 1);
}
console.log("(7) 递归函数 -> ", factorial(10));
// 8. 箭头函数（修复原代码语法错误，不能写 = =>）
// 多行箭头函数
var foo = function (x) {
    return x * 7;
};
console.log("(8) 箭头函数 ->", foo(10));
// 单行简写箭头函数（省略return与大括号）
var foo1 = function (x) { return 10 + x; };
console.log("(8) 箭头函数 ->", foo1(10));
// 9. 自调用函数 IIFE
(function () {
    console.log("(9) 自调用函数 -> helooooooooo");
})();
// 实现签名（兼容所有重载参数）
function show(a, b) {
    console.log("(10) 函数重载 ->", a, b);
}
show("hellotststs");
show(10, 20);
function disp(x, y) {
    console.log(x);
    console.log(y);
}
disp("abc");
disp(1, "xyz");
console.log("========本章结束=================");
