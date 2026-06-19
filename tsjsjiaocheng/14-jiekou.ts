export {};
console.log("====== 接口 =========");

// 1 基础接口：包含属性与方法
interface IPerson {
    firstName: string;
    lastName: string;
    sayHi: () => string;
}
let customer: IPerson = {
    firstName: "syxy",
    lastName: "shengbao",
    sayHi: (): string => "Helloasdad",
};
console.log(
    "(1) 基础接口: ",
    customer.firstName,
    customer.lastName,
    customer.sayHi()
);

// 2 接口中使用联合类型
interface RunOptions {
    program: string;
    commandline: string[] | string | (() => string);
}
let options: RunOptions = { program: "text1", commandline: "hellllll" };
console.log("(2) 联合类型: ", options.program, options.commandline);

options = { program: "text2", commandline: ["wewewsdfs", "asdadsadsa"] };
if (Array.isArray(options.commandline)) {
    console.log(
        "(2) 联合类型: ",
        options.program,
        options.commandline[0],
        options.commandline[1]
    );
}

options = { program: "text3", commandline: () => "text3" };
if (typeof options.commandline === "function") {
    let result = options.commandline();
    console.log("(2) 联合类型: ", options.program, result);
}

// 3 数字索引接口（约束数组）
interface NameList {
    [index: number]: string;
}
let names: NameList = ["qqqq", "www", "eeee"];
console.log("(3) 数组: ", names[0], names[1], names[2]);

// 4 字符串索引接口（约束对象字典）
interface ages {
    [index: string]: number;
}
let agelist: ages = {};
agelist["runoob"] = 15;
agelist["google"] = 18;
console.log("(4) 对象: ", agelist["runoob"], agelist["google"]);
// 5. 接口继承 extends
interface Person {
    age: number;
}
// Musian 继承 Person，同时新增自身字段 instrument
interface Musian extends Person {
    instrument: string;
}
// 实例化子类接口，必须同时包含父接口+子接口所有属性
let drummer: Musian = {
    age: 27,
    instrument: "drums"
};
console.log("(5) 接口继承: ", drummer.age, drummer.instrument);