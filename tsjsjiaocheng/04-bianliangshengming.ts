export {};
console.log("====04 变量声明 =====");
// 1.命名规则，三种
let userName: string = "syxy";
let user_age: number = 18;
let $coursName: string = "ts";
console.log("(1) 命名规则 ->", userName, user_age, $coursName);

// 2.四种变量声明方式
console.log("(2) 变量声明的方式: +++++++++++");
let siteTitle: string = "百度";
let siteTitle2: string;
let siteTitle3 = "百度1"; // 一般不建议
let siteTitle4; // 非常不建议
console.log("(2) 变量声明的方式: ", siteTitle, siteTitle, siteTitle3, siteTitle4);

// 3.例子
console.log("(3) 综合例子: +++++++++++");
let studentLabel: string = "小红";
let score1: number = 88;
let score2: number = 90;
let sum = score1 + score2;
console.log("(3) 综合例子: ", studentLabel, score1, score2, sum);

//4.类型断言
console.log("(4). 类型断言++++++++++++++++++++++++++++++++");
let textValue: any = "123";
let assertedText: string = <string>textValue;
let assertedText2: string = textValue as string;
let realNumber: number = Number(assertedText2);
console.log("(4) 类型断言: ", assertedText, assertedText2, realNumber);
console.log("类型: ", typeof assertedText, typeof assertedText2, typeof realNumber);
//5.变量作用域
console.log("(5). 变量作用域++++++++++++++++++++++++++++++++");
let globalNum: number = 12;

class NumbersDemo {
    // 实例变量：必须new实例后访问
    numVal: number = 13;
    // 静态变量：属于类本身，直接类名.变量访问
    static staticNum: number = 1411;

    storeNum(): void {
        // 局部变量：仅当前函数内可用
        let localNum: number = 999;
        console.log("局部变量: ", localNum);
    }
}

// 全局变量：整个模块任意位置可访问
console.log("全局变量: ", globalNum);
// 静态变量，无需实例化
console.log("静态变量: ", NumbersDemo.staticNum);

// 创建类实例
let demo: NumbersDemo = new NumbersDemo();
// 实例变量，通过实例对象访问
console.log("实例变量: ", demo.numVal);
// 取消注释即可打印局部变量
// demo.storeNum();

console.log("===本章结束===============");