export {};
console.log("==== map对象 ====");

// 1 创建Map对象，键string、值number
let nameSiteMapping = new Map<string, number>();
nameSiteMapping.set("Google", 1);
nameSiteMapping.set("Facebook", 2);
nameSiteMapping.set("Twitter", 3);
console.log("(1) map -> ", nameSiteMapping);

// 2 常用操作方法
console.log("(2) get ->", nameSiteMapping.get("Google"));
console.log("(2) has ->", nameSiteMapping.has("Facebook"));
console.log("(2) delete ->", nameSiteMapping.delete("Twitter"));
console.log("(2) delete之后 ->", nameSiteMapping);
console.log("(3) size -> ", nameSiteMapping.size);

// 3 迭代遍历
// 遍历所有键 keys()
for (let key of nameSiteMapping.keys()) {
    console.log("(3) key -> ", key);
}
// 遍历所有值 values()
for (let value of nameSiteMapping.values()) {
    console.log("(3) value -> ", value);
}
// 遍历键值对 entries()
for (let [key, value] of nameSiteMapping) {
    console.log("(3) key, value -> ", key, value);
}

// 4 forEach 遍历Map
nameSiteMapping.forEach((value, key) => {
    console.log("(4) forEach -> ", value, key);
});

// 5 clear 清空全部数据
nameSiteMapping.clear();
console.log("(5) clear ->", nameSiteMapping.size);

console.log("============本章结束==========");