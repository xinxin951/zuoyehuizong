console.log("====== 接口 =========");
let customer = {
    firstName: "syxy",
    lastName: "shengbao",
    sayHi: () => "Helloasdad",
};
console.log("(1) 基础接口: ", customer.firstName, customer.lastName, customer.sayHi());
let options = { program: "text1", commandline: "hellllll" };
console.log("(2) 联合类型: ", options.program, options.commandline);
options = { program: "text2", commandline: ["wewewsdfs", "asdadsadsa"] };
if (Array.isArray(options.commandline)) {
    console.log("(2) 联合类型: ", options.program, options.commandline[0], options.commandline[1]);
}
options = { program: "text3", commandline: () => "text3" };
if (typeof options.commandline === "function") {
    let result = options.commandline();
    console.log("(2) 联合类型: ", options.program, result);
}
let names = ["qqqq", "www", "eeee"];
console.log("(3) 数组: ", names[0], names[1], names[2]);
let agelist = {};
agelist["runoob"] = 15;
agelist["google"] = 18;
console.log("(4) 对象: ", agelist["runoob"], agelist["google"]);
// 实例化子类接口，必须同时包含父接口+子接口所有属性
let drummer = {
    age: 27,
    instrument: "drums"
};
console.log("(5) 接口继承: ", drummer.age, drummer.instrument);
export {};
