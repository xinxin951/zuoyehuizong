"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("=== 08 number ===");
var num1 = 123;
var num2 = 0.123;
var num3 = -123;
console.log("(1) num1: ", num1, num2, num3);
// Number 内置常量
console.log("(2) Max_value: ", Number.MAX_VALUE);
console.log("(3) Min_value: ", Number.MIN_VALUE);
console.log("(4) NaN: ", Number.NaN);
console.log("(5) Infinity: ", Number.POSITIVE_INFINITY);
console.log("(6) -Infinity: ", Number.NEGATIVE_INFINITY);
// NaN 示例：无法转为数字的字符串
var notANumber = Number("syxy");
console.log("(7) notANumber: ", notANumber);
console.log("(8) isNaN: ", isNaN(notANumber));
var n = 188.1236666;
// toFixed(n)：保留 n 位小数，返回字符串
console.log("(9) toFixed: ", n.toFixed(3));
// toExponential(n)：科学计数法，保留 n 位小数
console.log("(10) toExponential: ", n.toExponential(3));
// toPrecision(n)：总共保留 n 位有效数字
console.log("(11) toPrecision: ", n.toPrecision(6));
// 转为普通字符串
console.log("(12) toString: ", n.toString());
// 本地格式化数字字符串（带千位分隔符）
console.log("(13) toLocaleString: ", n.toLocaleString());
// 返回数字原始值
console.log("(14) valueOf: ", n.valueOf());
