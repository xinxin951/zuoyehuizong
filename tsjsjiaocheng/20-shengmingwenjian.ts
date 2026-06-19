/// <reference path="20-calc.d.ts" />

// 声明require，解决TS找不到require类型报错
declare function require(module: string): any;

// 加载第三方原生JS库
require("./20_calcThirdPartyJsLib.js");

console.log("=======20 声明文件========");

// 借助calc.d.ts的类型提示，正常new、调用方法
let obj = new Runoob.Calc();
console.log("100以内的和是：", obj.doSum(100));

console.log("=======20 声明文件========");