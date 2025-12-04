export class UIView {
    // Text displays
    private shapeCountDisplay: HTMLElement;
    private surfaceAreaDisplay: HTMLElement;

    // Control inputs
    private shapesPerSecInput: HTMLInputElement;
    private gravityInput: HTMLInputElement;

    // Buttons
    private shapesDecBtn: HTMLButtonElement;
    private shapesIncBtn: HTMLButtonElement;
    private gravityDecBtn: HTMLButtonElement;
    private gravityIncBtn: HTMLButtonElement;

    constructor() {
        this.shapeCountDisplay = this.getElement('shape-count');
        this.surfaceAreaDisplay = this.getElement('surface-area');
        this.shapesPerSecInput = this.getElement('shapes-per-sec') as HTMLInputElement;
        this.gravityInput = this.getElement('gravity-value') as HTMLInputElement;

        this.shapesDecBtn = this.getElement('shapes-dec') as HTMLButtonElement;
        this.shapesIncBtn = this.getElement('shapes-inc') as HTMLButtonElement;
        this.gravityDecBtn = this.getElement('gravity-dec') as HTMLButtonElement;
        this.gravityIncBtn = this.getElement('gravity-inc') as HTMLButtonElement;
    }

    private getElement(id: string): any {
        const element = document.getElementById(id);
        if (!element) {
            throw new Error(`Element with id "${id}" not found`);
        }
        return element;
    }

    updateShapeCount(count: number): void {
        this.shapeCountDisplay.textContent = count.toString();
    }

    updateSurfaceArea(area: number): void {
        this.surfaceAreaDisplay.textContent = `${Math.round(area)} px²`;
    }

    updateShapesPerSec(value: number): void {
        this.shapesPerSecInput.value = value.toString();
    }

    updateGravity(value: number): void {
        this.gravityInput.value = value.toFixed(1);
    }

    onShapesDecrease(callback: () => void): void {
        this.shapesDecBtn.addEventListener('click', callback);
    }

    onShapesIncrease(callback: () => void): void {
        this.shapesIncBtn.addEventListener('click', callback);
    }

    onGravityDecrease(callback: () => void): void {
        this.gravityDecBtn.addEventListener('click', callback);
    }

    onGravityIncrease(callback: () => void): void {
        this.gravityIncBtn.addEventListener('click', callback);
    }
}
