import {Graphics} from 'pixi.js';
import {ShapeType, ShapeConfig} from './ShapeTypes';

export class Shape {
    public graphics: Graphics;
    public type: ShapeType;
    public velocityY: number = 0;
    public size: number;
    private readonly _color: number;

    constructor(config: ShapeConfig) {
        this.type = config.type;
        this._color = config.color;
        this.size = config.size;

        this.graphics = new Graphics();
        this.graphics.x = config.x;
        this.graphics.y = config.y;

        this.graphics.eventMode = 'static';
        this.graphics.cursor = 'pointer';

        // Draw the shape
        this.draw();
    }

    private draw(): void {
        this.graphics.clear();

        switch (this.type) {
            case ShapeType.TRIANGLE:
                this.drawPolygon(3);
                break;
            case ShapeType.SQUARE:
                this.drawPolygon(4);
                break;
            case ShapeType.PENTAGON:
                this.drawPolygon(5);
                break;
            case ShapeType.HEXAGON:
                this.drawPolygon(6);
                break;
            case ShapeType.CIRCLE:
                this.drawCircle();
                break;
            case ShapeType.ELLIPSE:
                this.drawEllipse();
                break;
            case ShapeType.RANDOM:
                this.drawRandomShape();
                break;
        }
    }

    private drawPolygon(sides: number): void {
        const points: number[] = [];
        const radius = this.size;

        for (let i = 0; i < sides; i++) {
            const angle = (i / sides) * Math.PI * 2 - Math.PI / 2;
            points.push(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius
            );
        }

        this.graphics.poly(points).fill(this._color);
    }

    private drawCircle(): void {
        this.graphics.circle(0, 0, this.size).fill(this._color);
    }

    private drawEllipse(): void {
        this.graphics.ellipse(0, 0, this.size, this.size * 0.6).fill(this._color);
    }

    private drawRandomShape(): void {
        const points: number[] = [];
        const numPoints = 8 + Math.floor(Math.random() * 5);

        for (let i = 0; i < numPoints; i++) {
            const angle = (i / numPoints) * Math.PI * 2;
            const radius = this.size * (0.6 + Math.random() * 0.4);
            points.push(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius
            );
        }

        this.graphics.poly(points).fill(this._color);
    }

    // Update shape position based on gravity
    // deltaSec = time in seconds (FPS-independent)
    update(gravity: number, deltaSec: number): void {
        // gravity is in pixels per second squared
        this.velocityY += gravity * 100 * deltaSec;

        // Position formula: position += velocity * time
        this.graphics.y += this.velocityY * deltaSec;
    }

    getArea(): number {
        const radius = this.size;

        switch (this.type) {
            case ShapeType.CIRCLE:
                return Math.PI * radius * radius;
            case ShapeType.ELLIPSE:
                return Math.PI * radius * (radius * 0.6);
            case ShapeType.TRIANGLE:
                return (3 * Math.sqrt(3) / 4) * radius * radius;
            case ShapeType.SQUARE:
                return 2 * radius * radius;
            case ShapeType.PENTAGON:
                return (5 / 2) * radius * radius * Math.sin((2 * Math.PI) / 5);
            case ShapeType.HEXAGON:
                return (3 * Math.sqrt(3) / 2) * radius * radius;
            case ShapeType.RANDOM:
                return Math.PI * radius * radius * 0.8; // Approximate
            default:
                return 0;
        }
    }
}
