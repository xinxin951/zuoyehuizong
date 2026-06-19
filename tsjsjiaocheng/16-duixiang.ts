export {};
console.log("====16duixiang====");

// 1. 对象字面量
let sites = {
    site1: "Googasasle",
    site2: "Runoasasob",
    site3: "Taobaassaso"
};
console.log("(1)对象属性:", sites.site1, sites.site2, sites.site3);

// 2 对象类型模板 定义对象结构
let siteObj: {
    site1: string,
    site2: string,
    sayHello: () => void
} = {
    site1: "Google",
    site2: "Runoob",
    sayHello: function () {
        console.log("Hello Worssssld!");
    }
};
siteObj.sayHello();

//3 对象作为函数参数
let invokeSites = function(obj: { site1: string; site2: string }): void {
    console.log("(3)对象属性", obj.site1, obj.site2);
};
invokeSites(siteObj);

// 4 鸭子类型（接口约束对象）
interface IPoint {
    x: number;
    y: number;
}
function addPoints(p1: IPoint, p2: IPoint): IPoint {
    return { x: p1.x + p2.x, y: p1.y + p2.y };
}
let newPoint = addPoints({ x: 12, y: 22 }, { x: 233, y: 333 });
console.log("(4)鸭子类型", newPoint.x, newPoint.y);