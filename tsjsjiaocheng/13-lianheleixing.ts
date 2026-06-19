export {};
console.log("==========联合类型==========");

// 1. 变量使用联合类型 string | number
let val: string | number;
val = "hello world";
console.log("(1) 字符串为: " + val);
val = 123456;
console.log("(2) 数字为: " + val);
// val = true; 会报错，boolean不在联合类型范围内

// 2. 联合类型作为函数参数 string | string[]
function disp(name: string | string[]): void {
    if (typeof name === "string") {
        console.log("(2) 字符串参数: ", name);
    } else {
        for (let i = 0; i < name.length; i++) {
            console.log("(2) 数组参数: ", name[i]);
        }
    }
}
disp("syxy");
disp(["Runoob", "Google", "Taobao11111"]);

// 3. 联合类型数组：只能纯数字数组 或 纯字符串数组
let arr: number[] | string[];
arr = [1, 2, 3, 4];
console.log("(3) 数字数组为: ", arr);
arr = ["asdad", "asdadasasdad", "qweqeqwdad"];
console.log("(3) 字符串数组为: ", arr);

console.log("==========本章结束==========");