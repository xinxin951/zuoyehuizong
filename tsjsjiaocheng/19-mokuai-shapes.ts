// 导出接口
export interface IShape {
    draw(): void;
}

// 导出圆形类，实现IShape
export class Circle implements IShape {
    public draw(): void {
        console.log("画一个圆形");
    }
}

// 导出三角形类，实现IShape
export class Triangle implements IShape {
    public draw(): void {
        console.log("画一个三角形");
    }
}