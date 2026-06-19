"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("====04 变量声明 =====");
// 1.命名规则，三种
var userName = "syxy";
var user_age = 18;
var $coursName = "ts";
console.log("(1) 命名规则 ->", userName, user_age, $coursName);
// 2.四种变量声明方式
console.log("(2) 变量声明的方式: +++++++++++");
var siteTitle = "百度";
var siteTitle2;
var siteTitle3 = "百度1"; // 一般不建议
var siteTitle4; // 非常不建议
console.log("(2) 变量声明的方式: ", siteTitle, siteTitle, siteTitle3, siteTitle4);
// 3.例子
console.log("(3) 综合例子: +++++++++++");
var studentLabel = "小红";
var score1 = 88;
var score2 = 90;
var sum = score1 + score2;
console.log("(3) 综合例子: ", studentLabel, score1, score2, sum);
//4.类型断言
console.log("(4). 类型断言++++++++++++++++++++++++++++++++");
var textValue = "123";
var assertedText = textValue;
var assertedText2 = textValue;
var realNumber = Number(assertedText2);
console.log("(4) 类型断言: ", assertedText, assertedText2, realNumber);
console.log("类型: ", typeof assertedText, typeof assertedText2, typeof realNumber);
//5.变量作用域
console.log("(5). 变量作用域++++++++++++++++++++++++++++++++");
var globalNum = 12;
var NumbersDemo = /** @class */ (function () {
    function NumbersDemo() {
        // 实例变量：必须new实例后访问
        this.numVal = 13;
    }
    NumbersDemo.prototype.storeNum = function () {
        // 局部变量：仅当前函数内可用
        var localNum = 999;
        console.log("局部变量: ", localNum);
    };
    // 静态变量：属于类本身，直接类名.变量访问
    NumbersDemo.staticNum = 1411;
    return NumbersDemo;
}());
// 全局变量：整个模块任意位置可访问
console.log("全局变量: ", globalNum);
// 静态变量，无需实例化
console.log("静态变量: ", NumbersDemo.staticNum);
// 创建类实例
var demo = new NumbersDemo();
// 实例变量，通过实例对象访问
console.log("实例变量: ", demo.numVal);
// 取消注释即可打印局部变量
// demo.storeNum();
console.log("===本章结束===============");
