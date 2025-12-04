import {FederatedPointerEvent, Ticker} from 'pixi.js';
import {AppState} from '../models/AppState';
import {Shape} from '../models/Shape';
import {ShapeType, ShapeConfig} from '../models/ShapeTypes';
import {PixiView} from '../views/PixiView';
import {UIView} from '../views/UIView';

export class GameController {
    private model: AppState;
    private pixiView: PixiView;
    private uiView: UIView;

    private shapes: Shape[] = [];
    private lastShapeTime: number = 0;

    constructor(model: AppState, pixiView: PixiView, uiView: UIView) {
        this.model = model;
        this.pixiView = pixiView;
        this.uiView = uiView;
    }

    start(): void {
        this.setupEventListeners();
        this.setupGameLoop();
        this.updateUI();
    }

    // Set up all event listeners for user interactions
    private setupEventListeners(): void {
        // Generation area click - create shape at mouse position
        this.pixiView.generationArea.on('pointerdown', (event: FederatedPointerEvent) => {
            this.handleAreaClick(event);
        });

        // UI button listeners
        this.uiView.onShapesDecrease(() => {
            this.model.decreaseShapesPerSecond();
            this.updateUI();
        });

        this.uiView.onShapesIncrease(() => {
            this.model.increaseShapesPerSecond();
            this.updateUI();
        });

        this.uiView.onGravityDecrease(() => {
            this.model.decreaseGravity();
            this.updateUI();
        });

        this.uiView.onGravityIncrease(() => {
            this.model.increaseGravity();
            this.updateUI();
        });
    }

    private setupGameLoop(): void {
        this.pixiView.app.ticker.add((ticker: Ticker) => {
            const deltaMS = ticker.deltaMS; // Real time in milliseconds
            this.update(deltaMS);
        });
    }

    private update(deltaMS: number): void {
        this.autoGenerateShapes(deltaMS);
        this.updateShapes(deltaMS);
        this.removeOutOfBoundsShapes();
        this.updateStatistics();
    }

    private autoGenerateShapes(deltaMS: number): void {
        // Calculate interval in milliseconds (1000ms / shapes per second)
        const intervalMS = 1000 / this.model.shapesPerSecond;
        this.lastShapeTime += deltaMS;

        if (this.lastShapeTime >= intervalMS) {
            this.lastShapeTime = 0;

            const bounds = this.pixiView.getAreaBounds();
            const randomX = bounds.x + Math.random() * bounds.width;
            const randomY = bounds.y - 50; // Above the area

            this.createShape(randomX, randomY);
        }
    }

    private updateShapes(deltaMS: number): void {
        // Convert milliseconds to seconds for physics calculations
        const deltaSec = deltaMS / 1000;
        this.shapes.forEach(shape => {
            shape.update(this.model.gravity, deltaSec);
        });
    }

    private removeOutOfBoundsShapes(): void {
        const bounds = this.pixiView.getAreaBounds();
        const maxY = bounds.y + bounds.height + 100; // Add buffer

        this.shapes = this.shapes.filter(shape => {
            if (shape.graphics.y > maxY) {
                this.removeShape(shape);
                return false;
            }
            return true;
        });
    }

    // Handle click inside the generation area
    private handleAreaClick(event: FederatedPointerEvent): void {
        const x = event.global.x;
        const y = event.global.y;

        if (this.pixiView.isInsideArea(x, y)) {
            this.createShape(x, y);
        }
    }

    private createShape(x: number, y: number): void {
        const config: ShapeConfig = {
            x,
            y,
            type: this.getRandomShapeType(),
            color: this.getRandomColor(),
            size: 20 + Math.random() * 30
        };

        const shape = new Shape(config);

        // Add click listener to shape - clicking removes it
        shape.graphics.on('pointerdown', (event: FederatedPointerEvent) => {
            event.stopPropagation();
            this.handleShapeClick(shape);
        });

        this.shapes.push(shape);
        this.pixiView.addShape(shape);
    }

    // Handle click on a shape - remove it
    private handleShapeClick(clickedShape: Shape): void {
        // Find and remove the shape from the array
        const index = this.shapes.indexOf(clickedShape);
        if (index > -1) {
            this.shapes.splice(index, 1);
        }

        // Remove from view
        this.pixiView.removeShape(clickedShape);
    }

    private removeShape(shape: Shape): void {
        this.pixiView.removeShape(shape);
    }

    // Update statistics
    private updateStatistics(): void {
        this.model.setShapeCount(this.shapes.length);

        const totalArea = this.shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
        this.model.setSurfaceArea(totalArea);

        this.uiView.updateShapeCount(this.model.shapeCount);
        this.uiView.updateSurfaceArea(this.model.surfaceArea);
    }

    // Update UI controls with current model values
    private updateUI(): void {
        this.uiView.updateShapesPerSec(this.model.shapesPerSecond);
        this.uiView.updateGravity(this.model.gravity);
    }

    // Get a random shape type
    private getRandomShapeType(): ShapeType {
        const types = [
            ShapeType.TRIANGLE,
            ShapeType.SQUARE,
            ShapeType.PENTAGON,
            ShapeType.HEXAGON,
            ShapeType.CIRCLE,
            ShapeType.ELLIPSE,
            ShapeType.RANDOM
        ];
        return types[Math.floor(Math.random() * types.length)];
    }

    // Generate a random color
    private getRandomColor(): number {
        return Math.floor(Math.random() * 0xFFFFFF);
    }
}
