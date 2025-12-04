// main.ts - Application entry point
// This file initializes the MVC architecture and starts the application

import './style.css';
import { AppState } from './models/AppState';
import { PixiView } from './views/PixiView';
import { UIView } from './views/UIView';
import { GameController } from './controllers/GameController';

/**
 * Main application initialization
 */
async function initApp() {
  try {
    // Create Model - manages application state and data
    const model = new AppState();

    // Create Views - handle visual representation
    const pixiView = new PixiView();
    const uiView = new UIView();

    // Get the container element for PixiJS canvas
    const pixiContainer = document.getElementById('pixi-container');
    if (!pixiContainer) {
      throw new Error('Pixi container not found');
    }

    // Initialize PixiJS view (async operation)
    await pixiView.initialize(pixiContainer);

    // Create Controller - connects Model and Views, handles game logic
    const controller = new GameController(model, pixiView, uiView);

    // Start the application
    controller.start();

    console.log('Application started successfully!');
  } catch (error) {
    console.error('Failed to initialize application:', error);
  }
}

// Start the application when DOM is ready
initApp();

