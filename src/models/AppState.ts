export class AppState {
    private _shapesPerSecond: number = 1;

    private _gravity: number = 1;

    private _shapeCount: number = 0;

    private _surfaceArea: number = 0;

    get shapesPerSecond(): number {
        return this._shapesPerSecond;
    }

    get gravity(): number {
        return this._gravity;
    }

    get shapeCount(): number {
        return this._shapeCount;
    }

    get surfaceArea(): number {
        return this._surfaceArea;
    }

    increaseShapesPerSecond(): void {
        this._shapesPerSecond++;
    }

    decreaseShapesPerSecond(): void {
        if (this._shapesPerSecond > 1) {
            this._shapesPerSecond--;
        }
    }

    increaseGravity(): void {
        this._gravity += 0.5;
    }

    decreaseGravity(): void {
        if (this._gravity > 0.5) {
            this._gravity -= 0.5;
        }
    }

    setShapeCount(count: number): void {
        this._shapeCount = count;
    }

    setSurfaceArea(area: number): void {
        this._surfaceArea = Math.round(area);
    }
}
