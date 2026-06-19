"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("===06循环语句===");
// 1. for循环:适合已知循环次数的循环
var total = 0;
for (var i = 1; i <= 3; i++) {
    total += i;
}
console.log("(1) for循环 ->", total);
// 2. while循环: 先判断，再执行
var count = 2;
while (count > 0) {
    console.log("(2) while循环 ->", count);
    count--;
}
// 3. do-while循环: 先执行一次，再判断
var num = 0;
do {
    console.log("(3) do-while循环 ->", num);
    num++;
} while (num < 2);
// 4. for-in和for-of: for-in遍历对象键，for-of遍历数组元素
var user = { name: "sada", age: 20 };
for (var key in user) {
    // 核心修复：key as keyof typeof user
    console.log("(4) for-in ->", key, user[key]);
}
var courseList = ["Java", "Python", "C++"];
for (var _i = 0, courseList_1 = courseList; _i < courseList_1.length; _i++) {
    var course = courseList_1[_i];
    console.log("(4) for-of ->", course);
}
// 5. forEach, every, some 数组遍历方法
var numList = [-1, 2, -3, -4, -5];
numList.forEach(function (item) {
    console.log("(5) forEach ->", item);
});
// every：所有元素满足条件才返回true
var everyResult = numList.every(function (item) { return item > 0; });
console.log("(5) every ->", everyResult);
// some：存在任意一个满足条件就返回true
var someResult = numList.some(function (item) {
    return item > 3;
});
console.log("(5) some ->", someResult);
// 6. break和continue 循环控制
for (var n = 1; n <= 5; n++) {
    if (n === 2) {
        continue; // 跳过本次循环，直接进入下一轮
    }
    if (n === 4) {
        break; // 直接终止整个循环
    }
    console.log("(6) break和continue ->", n);
}
console.log("======本章结束==========");
