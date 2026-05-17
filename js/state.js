// ============================================
// Global Application State
// ============================================

// View state
let currentView = 'focus';
let currentContextIndex = 2;
let selectedContextId = null;
let mitosisCount = 0;

// Panel state
let leftPanelOpen = true;
let rightPanelOpen = true;

// Overview Map state
let isDraggingCell = false;
let draggedCell = null;
let cellDragOffset = { x: 0, y: 0 };
let connectMode = false;
let connectSource = null;
let cellViewMode = 'card'; // 'card' or 'cell'

// Panning state
let isPanning = false;
let panStart = { x: 0, y: 0 };
let panOffset = { x: 0, y: 0 };
let currentPan = { x: 0, y: 0 };

// Zoom state
let currentZoom = 1.0;
let minZoom = 0.25;
let maxZoom = 2.0;

// Mitosis history
let mitosisHistory = [];

// Made with Bob
