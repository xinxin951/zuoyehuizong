export {};
console.log("===06循环语句===");

// 1. for循环:适合已知循环次数的循环
let total: number = 0;
for (let i: number = 1; i <= 3; i++) {
    total += i;
}
console.log("(1) for循环 ->", total);

// 2. while循环: 先判断，再执行
let count: number = 2;
while (count > 0) {
    console.log("(2) while循环 ->", count);
    count--;
}

// 3. do-while循环: 先执行一次，再判断
let num: number = 0;
do {
    console.log("(3) do-while循环 ->", num);
    num++;
} while (num < 2);

// 4. for-in和for-of: for-in遍历对象键，for-of遍历数组元素
let user = { name: "sada", age: 20 };
for (let key in user) {
    // 核心修复：key as keyof typeof user
    console.log("(4) for-in ->", key, user[key as keyof typeof user]);
}

let courseList: string[] = ["Java", "Python", "C++"];
for (let course of courseList) {
    console.log("(4) for-of ->", course);
}

// 5. forEach, every, some 数组遍历方法
let numList: number[] = [-1, 2, -3, -4, -5];
numList.forEach((item) => {
    console.log("(5) forEach ->", item);
});

// every：所有元素满足条件才返回true
let everyResult: boolean = numList.every((item) => item > 0);
console.log("(5) every ->", everyResult);

// some：存在任意一个满足条件就返回true
let someResult: boolean = numList.some((item) => {
    return item > 3;
});
console.log("(5) some ->", someResult);

// 6. break和continue 循环控制
for (let n: number = 1; n <= 5; n++) {
    if (n === 2) {
        continue; // 跳过本次循环，直接进入下一轮
    }
    if (n === 4) {
        break; // 直接终止整个循环
    }
    console.log("(6) break和continue ->", n);
}

console.log("======本章结束==========");