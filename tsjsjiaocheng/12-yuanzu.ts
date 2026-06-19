export {};
console.log("============12元组============");

// 1. 声明元组：固定长度、每个下标固定类型
let mytuple: [number, string] = [42, "hello"];
console.log("(1) mytuple: ", mytuple);

// 2. 通过下标访问元组元素
let mytuple2: [number, string, boolean] = [55, "asdads", true];
console.log("(2) mytuple2: ", mytuple2[0], mytuple2[1], mytuple2[2]);

// 3. 更新元组指定下标元素
console.log("(3) mytuple2更新前:", mytuple2[0]);
mytuple2[0] = 989898;
console.log("(3) mytuple2更新后:", mytuple2[0]);

// 4. 元组内置数组方法(push/pop/length)
let mytuple3: [number, string, boolean] = [4221, "hesadadllo", false];
console.log("(4) mytuple3: ", mytuple3.length);
mytuple3.push("qwqwqw");
console.log("(4) mytuple3 push之后: ", mytuple3);
let lastEle = mytuple3.pop();
console.log("(4) mytuple pop之后: ", mytuple3, lastEle);

// 5. 元组解构赋值
let a: [number, string, boolean] = [1, "helloadsdsa", true];
let [b, c] = a;
console.log("(5) a: ", a, "b: ", b, "c: ", c);
// 函数返回元组
function getUserInfo(): [number, string] {
    return [42222, "hellladsadao"];
}
const [userId, username] = getUserInfo();
console.log("(6) 返回元组: userId: ", userId, "username: ", username);