console.log("1) 程序从上而下进行执行");
console.log("先执行第一行");
console.log("再执行第二行");
console.log("\n2) 变量与类型");
// let: 可以重新赋值，适合"后续会变化"的数据
var age = 18;
age = 19;
console.log("age:", age);
// const: 声明后不能重新赋值，适合"不会变化"的数据
var PI = 3.14;
var studentName = "张三";
var isStudent = true;
console.log("姓名: " + studentName);
console.log("年龄: " + age);
console.log("是否是学生: " + isStudent);
console.log("\n3) 基本运算");
var a = 10;
var b = 20;
console.log("a * b = " + a * b);
console.log("\n4) 条件语句");
if (age >= 18) {
    console.log("已成年");
}
else {
    console.log("未成年");
}
console.log("\n5) 函数基础");
function add(x, y) {
    return x + y;
}
console.log("add(100, 2000) = " + add(100, 2000));
