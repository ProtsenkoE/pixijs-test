export enum ShapeType {
    TRIANGLE = 'triangle',
    SQUARE = 'square',
    PENTAGON = 'pentagon',
    HEXAGON = 'hexagon',
    CIRCLE = 'circle',
    ELLIPSE = 'ellipse',
    RANDOM = 'random'
}

export interface ShapeConfig {
    x: number;
    y: number;
    type: ShapeType;
    color: number;
    size: number;
}
