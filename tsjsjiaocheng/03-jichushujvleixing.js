"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("======03 基础类型 ==========");
// 1 基础类型：string | number | boolean
var studentName = "小王";
var age = 18;
var isStudent = true;
console.log("(1) 基础类型：", studentName, age, isStudent);
// 2 数组：两种写法
var scores = [80, 90, 100];
var tags = ["前端", "Java", "Python"];
console.log("(2) 数组：", scores, tags);
// 3 元组：固定长度 + 固定位置类型
var userInfo = ["小李", 60];
console.log("(3) 元组：", userInfo);
// 4 枚举：用可读名称代替魔法数字
var Level;
(function (Level) {
    Level[Level["Low"] = 0] = "Low";
    Level[Level["Mid"] = 1] = "Mid";
    Level[Level["High"] = 2] = "High";
})(Level || (Level = {}));
var currentLevel = Level.Mid;
console.log("(4) 枚举：", currentLevel, Level[currentLevel]);
// 5 联合类型：一个变量允许多个类型定义
var id;
id = "asdada";
console.log("(5) 联合类型(字符串):", id);
id = 999;
console.log("(5) 联合类型(数字):", id);
// 6: any和unknown对比
var looseValue = "avcc";
console.log("(6) any 初始 ->: ", looseValue);
looseValue = 123;
console.log("(6) any 赋值数字 ->: ", looseValue);
var safeValue = "hello";
if (typeof safeValue === "string") {
    console.log("(6) unknown 长度: ", safeValue.length);
}
// 7 void 空，函数只做事，不返回结果
function printLine(text) {
    console.log("(7) void函数", text);
}
;
printLine("hello world");
// 8 null和undefined：常见于“暂时没有值”
var nickName = undefined;
var remark = null;
console.log("(8) undefined: ", nickName);
console.log("(9) null:", remark);
// 9 object: 对象
var teacher = {
    name: "asda",
    course: "ts"
};
console.log("teacher", teacher);
// 10 类型断言：告诉编译器你比它更清楚变量真实类型
var maybeText = "hello world";
var textLength = maybeText.length;
console.log("(10) 类型断言：", textLength);
// 11 字面量类型：变量值只能限定几个固定选项
var resultText;
resultText = "pass";
console.log("(11) 字面量类型：", resultText);
// 12 never 类型：函数永远不会正常返回结果（抛出错误/死循环）
function fail(message) {
    throw new Error(message);
}
console.log("(12) never --- fail 函数已定义，调用后会直接报错");
function JudgeResult(score) {
    return score >= 60 ? "通过" : "挂科";
}
var stu = {
    name: "小王as",
    score: 80
};
console.log("(13) \u7EFC\u5408\u6848\u4F8B\uFF1A".concat(stu.name, "\u7684\u6210\u7EE9").concat(stu.score, "\uFF0C").concat(JudgeResult(stu.score)));
