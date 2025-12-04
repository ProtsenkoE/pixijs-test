import {Application, Graphics, Container} from 'pixi.js';
import {Shape} from '../models/Shape';

export class PixiView {
    public app: Application;
    public generationArea: Graphics;
    public shapesContainer: Container;

    private readonly AREA_WIDTH = 600;
    private readonly AREA_HEIGHT = 290;
    private readonly AREA_X = 0;
    private readonly AREA_Y = 0;

    constructor() {
        // Create PixiJS application
        this.app = new Application();

        // Container for all shapes
        this.shapesContainer = new Container();

        // Graphics object for the generation area rectangle
        this.generationArea = new Graphics();
    }

    // Initialize the PixiJS application
    async initialize(parentElement: HTMLElement): Promise<void> {
        await this.app.init({
            width: 600,
            height: 290,
            backgroundColor: 0xf0f0f0,
            resolution: window.devicePixelRatio || 1,
        });

        // Add canvas to DOM
        parentElement.appendChild(this.app.canvas);

        // Draw the generation area border
        this.drawGenerationArea();

        // Add containers to stage
        this.app.stage.addChild(this.generationArea);
        this.app.stage.addChild(this.shapesContainer);
    }

    // Draw the rectangular generation area
    private drawGenerationArea(): void {
        this.generationArea
            .rect(this.AREA_X, this.AREA_Y, this.AREA_WIDTH, this.AREA_HEIGHT)
            .fill({color: 0xffffff, alpha: 0.01})
            .stroke({width: 2, color: 0x333333});

        this.generationArea.eventMode = 'static';
        this.generationArea.cursor = 'crosshair';
    }

    addShape(shape: Shape): void {
        this.shapesContainer.addChild(shape.graphics);
    }

    removeShape(shape: Shape): void {
        this.shapesContainer.removeChild(shape.graphics);
    }

    // Get the bounds of the generation area
    getAreaBounds() {
        return {
            x: this.AREA_X,
            y: this.AREA_Y,
            width: this.AREA_WIDTH,
            height: this.AREA_HEIGHT
        };
    }

    // Check if a point is inside the generation area
    isInsideArea(x: number, y: number): boolean {
        return x >= this.AREA_X &&
            x <= this.AREA_X + this.AREA_WIDTH &&
            y >= this.AREA_Y &&
            y <= this.AREA_Y + this.AREA_HEIGHT;
    }
}
