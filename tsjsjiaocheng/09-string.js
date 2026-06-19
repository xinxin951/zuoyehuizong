"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("=========09_string=========");
// 1. 原始字符串字面量 & String 对象包装类型
var strLiteral = "hello world";
var strObject = new String("hello world");
console.log("(1) typeof strLiteral:", typeof strLiteral);
console.log("(2) typeof strObject:", typeof strObject);
console.log("(3) === 严格比较: ", strLiteral === strObject);
console.log("(4) == 宽松比较: ", strLiteral == strObject);
console.log("(5) valueOf 后比较", strLiteral === strObject.valueOf());
// 字符串长度
console.log("(6) length:", strLiteral.length);
var str = "hellosyxysyxysxy";
// charAt(索引) 获取指定下标字符
console.log("(7) charAt(8):", str.charAt(8));
// indexOf(子串) 查询子串起始下标，不存在返回 -1
console.log("(8) indexOf('syxy')", str.indexOf("syxy"));
// substring(起始,结束) 截取，结束下标不包含
console.log("(9) substring(5, 10)", str.substring(5, 10));
// slice 和 substring 用法基本一致，支持负数索引
console.log("(10) slice(5, 8)", str.slice(5, 10));
var str1 = "Apples are round, and apples are juicy.";
// split(分隔符, 保留数量) 分割为数组
var splitted = str1.split("p", 3);
console.log(splitted, "++++++++++++++++++");
var siteName = "sbxy";
// concat 字符串拼接
console.log("(11) concat ->", "asd".concat(siteName));
// replace 正则替换匹配内容
console.log("(12) replace: ", "qqq".replace(/(\w+)\s(\w+)/, "$2 $1"));
// toString 转字符串（本身已是字符串，等价自身）
console.log("(13) toString: ", siteName.toString());
// toUpperCase 全部转大写
console.log("(14) toUpperCase: ", siteName.toUpperCase());
