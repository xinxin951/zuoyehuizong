"use strict";
// 1.配置区
const projectTitle = "成绩判断示例";
const passScore = 60;
// 3.数据区
const s1 = { name: "张三", score: 86 };
const s2 = { name: "李四", score: 59 };
const students = [s1, s2];
// 4.函数区
function judge(student, line) {
    return student.score >= line ? "通过" : "未通过";
}
const formatResult = (student, result) => {
    return `${student.name}的成绩${student.score}：${result}`;
};
// 5.类区 【关键：写在new前面】
class ReportPrinter {
    title;
    constructor(title) {
        this.title = title;
    }
    printHeader() {
        console.log("项目: " + this.title);
    }
    printLine(text) {
        console.log("----------------------------------------");
        console.log(text);
    }
}
// 6.逻辑区
const resultList = students.map((student) => {
    return judge(student, passScore);
});
// 7.输出区
const printer = new ReportPrinter(projectTitle);
printer.printHeader();
students.forEach((student, index) => {
    const line = formatResult(student, resultList[index]);
    printer.printLine(line);
});
