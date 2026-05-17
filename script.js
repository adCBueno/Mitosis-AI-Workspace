// ============================================
// Context Mitosis - Professional Workspace
// With collapsible panels, panning, and full interactivity
// ============================================

// ============================================
// Data Model
// ============================================

let contextCells = [
    {
        id: 1,
        title: "API Development",
        icon: "🔧",
        status: "healthy",
        health: 95,
        age: "2h",
        ageMinutes: 120,
        errors: 0,
        files: ["api.ts", "routes.ts", "middleware.ts", "auth.ts"],
        focus: "REST API endpoints with JWT authentication and rate limiting",
        risks: [],
        recommendation: "Context is healthy and focused. Continue with current approach.",
        relatedTo: [5],
        position: { x: 300, y: 200 }
    },
    {
        id: 2,
        title: "Database Schema",
        icon: "🗄️",
        status: "aging",
        health: 65,
        age: "8h",
        ageMinutes: 480,
        errors: 3,
        files: ["schema.sql", "migrations/001_users.sql", "migrations/002_posts.sql", "migrations/003_comments.sql"],
        focus: "Schema migrations and data modeling with foreign key relationships",
        risks: [
            "Schema conflicts accumulating",
            "Migration history becoming complex",
            "Performance degradation on large tables"
        ],
        recommendation: "Consider splitting into two contexts: one for schema design, another for migration management.",
        relatedTo: [1],
        position: { x: 700, y: 200 }
    },
    {
        id: 3,
        title: "Legacy Refactor",
        icon: "⚠️",
        status: "dying",
        health: 25,
        age: "24h",
        ageMinutes: 1440,
        errors: 12,
        files: ["old-api.js", "utils-v1.js", "deprecated/auth.js", "legacy-db.js", "old-routes.js"],
        focus: "Refactoring deprecated modules with circular dependencies",
        risks: [
            "Context overloaded with contradictory decisions",
            "Too many error patterns accumulated",
            "Conversation history too long to be useful",
            "Multiple conflicting approaches discussed",
            "Circular dependencies in 8 modules"
        ],
        recommendation: "URGENT: Trigger mitosis immediately. Split into Auth Service and API Gateway with clean architecture.",
        relatedTo: [4, 6],
        position: { x: 200, y: 600 }
    },
    {
        id: 4,
        title: "Auth Service",
        icon: "🔐",
        status: "newborn",
        health: 100,
        age: "5m",
        ageMinutes: 5,
        errors: 0,
        files: ["auth/jwt.ts", "auth/oauth.ts", "auth/session.ts"],
        focus: "Clean OAuth2 and JWT authentication implementation",
        risks: [],
        recommendation: "New context from mitosis. Focus on establishing solid security patterns.",
        relatedTo: [3],
        position: { x: 600, y: 600 }
    },
    {
        id: 5,
        title: "Testing Strategy",
        icon: "🧪",
        status: "healthy",
        health: 88,
        age: "4h",
        ageMinutes: 240,
        errors: 1,
        files: ["tests/api.test.ts", "tests/auth.test.ts", "jest.config.js", "test-utils.ts"],
        focus: "Comprehensive unit and integration testing with Jest",
        risks: ["One flaky test in auth module"],
        recommendation: "Context is productive. Fix flaky test and continue with current approach.",
        relatedTo: [1, 4],
        position: { x: 500, y: 400 }
    },
    {
        id: 6,
        title: "API Gateway",
        icon: "🌐",
        status: "newborn",
        health: 100,
        age: "5m",
        ageMinutes: 5,
        errors: 0,
        files: ["gateway/routes.ts", "gateway/middleware.ts", "gateway/config.ts"],
        focus: "Microservices gateway with routing and load balancing",
        risks: [],
        recommendation: "New context from mitosis. Implement clean routing patterns.",
        relatedTo: [3],
        position: { x: 600, y: 800 }
    }
];

// State
let currentView = 'focus';
let currentContextIndex = 2;
let selectedContextId = null;
let mitosisCount = 0;

// Panel state
let leftPanelOpen = true;
let rightPanelOpen = true;

// Overview Map State
let isDraggingCell = false;
let draggedCell = null;
let cellDragOffset = { x: 0, y: 0 };
let connectMode = false;
let connectSource = null;

// Panning state
let isPanning = false;
let panStart = { x: 0, y: 0 };
let panOffset = { x: 0, y: 0 };
let currentPan = { x: 0, y: 0 };

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🧬 Context Mitosis System Initialized');
    setupEventListeners();
    renderCurrentView();
    updateDashboard();
    updateBobRecommendation();
});

// ============================================
// Event Listeners
// ============================================

function setupEventListeners() {
    // View switcher
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    
    // Panel toggles
    document.getElementById('toggle-left').addEventListener('click', () => togglePanel('left'));
    document.getElementById('toggle-right').addEventListener('click', () => togglePanel('right'));
    document.getElementById('tab-left').addEventListener('click', () => togglePanel('left'));
    document.getElementById('tab-right').addEventListener('click', () => togglePanel('right'));
    
    // Common actions
    document.getElementById('btn-trigger-mitosis').addEventListener('click', handleMitosis);
    document.getElementById('btn-new-context').addEventListener('click', createNewContext);
    document.getElementById('btn-cleanup').addEventListener('click', cleanupDeprecated);
    
    // Focus view navigation
    document.getElementById('btn-prev').addEventListener('click', () => navigateContext(-1));
    document.getElementById('btn-next').addEventListener('click', () => navigateContext(1));
    
    // Toolbar controls
    document.getElementById('btn-fit-view').addEventListener('click', fitView);
    document.getElementById('btn-auto-arrange').addEventListener('click', autoArrangeCells);
    document.getElementById('btn-new-context-toolbar').addEventListener('click', createNewContext);
    document.getElementById('btn-connect-mode').addEventListener('click', toggleConnectMode);
    document.getElementById('btn-toggle-panels').addEventListener('click', toggleAllPanels);
    
    // Overview panning
    const overviewMap = document.getElementById('overview-view');
    overviewMap.addEventListener('mousedown', startPan);
    overviewMap.addEventListener('mousemove', pan);
    overviewMap.addEventListener('mouseup', stopPan);
    overviewMap.addEventListener('mouseleave', stopPan);
}

// ============================================
// Panel Management
// ============================================

function togglePanel(side) {
    const mainContent = document.getElementById('main-content');
    const sidebar = document.getElementById(`sidebar-${side}`);
    const tab = document.getElementById(`tab-${side}`);
    const toggle = document.getElementById(`toggle-${side}`);
    
    if (side === 'left') {
        leftPanelOpen = !leftPanelOpen;
        sidebar.classList.toggle('collapsed', !leftPanelOpen);
        tab.style.display = leftPanelOpen ? 'none' : 'block';
        toggle.querySelector('span').textContent = leftPanelOpen ? '◀' : '▶';
    } else {
        rightPanelOpen = !rightPanelOpen;
        sidebar.classList.toggle('collapsed', !rightPanelOpen);
        tab.style.display = rightPanelOpen ? 'none' : 'block';
        toggle.querySelector('span').textContent = rightPanelOpen ? '▶' : '◀';
    }
    
    // Update main content grid
    updateMainContentGrid();
}

function toggleAllPanels() {
    const bothClosed = !leftPanelOpen && !rightPanelOpen;
    
    if (bothClosed) {
        // Open both
        if (!leftPanelOpen) togglePanel('left');
        if (!rightPanelOpen) togglePanel('right');
        document.getElementById('panels-icon').textContent = '⬌';
    } else {
        // Close both
        if (leftPanelOpen) togglePanel('left');
        if (rightPanelOpen) togglePanel('right');
        document.getElementById('panels-icon').textContent = '⬌';
    }
}

function updateMainContentGrid() {
    const mainContent = document.getElementById('main-content');
    mainContent.classList.remove('left-collapsed', 'right-collapsed', 'both-collapsed');
    
    if (!leftPanelOpen && !rightPanelOpen) {
        mainContent.classList.add('both-collapsed');
    } else if (!leftPanelOpen) {
        mainContent.classList.add('left-collapsed');
    } else if (!rightPanelOpen) {
        mainContent.classList.add('right-collapsed');
    }
}

// ============================================
// View Switching
// ============================================

function switchView(view) {
    currentView = view;
    
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });
    
    document.getElementById('focus-view').style.display = view === 'focus' ? 'flex' : 'none';
    document.getElementById('overview-view').style.display = view === 'overview' ? 'block' : 'none';
    
    renderCurrentView();
}

function renderCurrentView() {
    if (currentView === 'focus') {
        renderFocusView();
    } else {
        renderOverviewMap();
    }
}

// ============================================
// Focus View
// ============================================

function renderFocusView() {
    const activeContexts = contextCells.filter(c => !c.deprecated);
    const mainContext = activeContexts[currentContextIndex];
    
    if (!mainContext) return;
    
    document.getElementById('current-context-name').textContent = mainContext.title;
    document.getElementById('context-count').textContent = `${currentContextIndex + 1} of ${activeContexts.length}`;
    
    renderMainCell(mainContext);
    renderSecondaryCells(mainContext);
    drawFocusConnections(mainContext);
    updateDetailsPanel(mainContext);
    updateBobRecommendation();
}

function navigateContext(direction) {
    const activeContexts = contextCells.filter(c => !c.deprecated);
    currentContextIndex = (currentContextIndex + direction + activeContexts.length) % activeContexts.length;
    renderFocusView();
}

function renderMainCell(context) {
    const mainCell = document.getElementById('main-cell');
    mainCell.className = `context-cell main ${context.status}`;
    
    mainCell.innerHTML = `
        <div class="cell-header">
            <span class="cell-icon">${context.icon}</span>
            <div class="cell-title">
                <h3>${context.title}</h3>
                <div class="cell-status">${context.status}</div>
            </div>
        </div>
        <div class="cell-health">
            <div class="health-bar-small">
                <div class="health-fill-small" style="width: ${context.health}%"></div>
            </div>
            <span class="health-percentage">${context.health}%</span>
        </div>
        <div class="cell-info">
            <div class="cell-info-item">
                <span class="info-label-small">Age</span>
                <span class="info-value-small">${context.age}</span>
            </div>
            <div class="cell-info-item">
                <span class="info-label-small">Errors</span>
                <span class="info-value-small">${context.errors}</span>
            </div>
            <div class="cell-info-item">
                <span class="info-label-small">Files</span>
                <span class="info-value-small">${context.files.length}</span>
            </div>
            <div class="cell-info-item">
                <span class="info-label-small">Status</span>
                <span class="info-value-small">${context.status}</span>
            </div>
        </div>
        ${context.status === 'newborn' ? '<div class="cell-badge">NEW</div>' : ''}
    `;
}

function renderSecondaryCells(mainContext) {
    const secondaryCells = document.getElementById('secondary-cells');
    secondaryCells.innerHTML = '';
    
    const relatedContexts = mainContext.relatedTo
        .map(id => contextCells.find(c => c.id === id))
        .filter(c => c && !c.deprecated)
        .slice(0, 4);
    
    relatedContexts.forEach((context) => {
        const cell = document.createElement('div');
        cell.className = `context-cell secondary ${context.status}`;
        cell.onclick = () => selectContextInFocus(context.id);
        
        cell.innerHTML = `
            <div class="cell-header">
                <span class="cell-icon">${context.icon}</span>
                <div class="cell-title">
                    <h3>${context.title}</h3>
                    <div class="cell-status">${context.status}</div>
                </div>
            </div>
            <div class="cell-health">
                <div class="health-bar-small">
                    <div class="health-fill-small" style="width: ${context.health}%"></div>
                </div>
                <span class="health-percentage">${context.health}%</span>
            </div>
            <div class="cell-info">
                <div class="cell-info-item">
                    <span class="info-label-small">Age</span>
                    <span class="info-value-small">${context.age}</span>
                </div>
                <div class="cell-info-item">
                    <span class="info-label-small">Errors</span>
                    <span class="info-value-small">${context.errors}</span>
                </div>
            </div>
            ${context.status === 'newborn' ? '<div class="cell-badge">NEW</div>' : ''}
        `;
        
        secondaryCells.appendChild(cell);
    });
}

function selectContextInFocus(contextId) {
    const activeContexts = contextCells.filter(c => !c.deprecated);
    const index = activeContexts.findIndex(c => c.id === contextId);
    if (index !== -1) {
        currentContextIndex = index;
        renderFocusView();
    }
}

function drawFocusConnections(mainContext) {
    const svg = document.getElementById('connections-svg');
    svg.innerHTML = '';
    
    const stageContainer = document.getElementById('stage-container');
    const rect = stageContainer.getBoundingClientRect();
    
    const mainX = rect.width / 2;
    const mainY = rect.height / 2;
    
    const relatedContexts = mainContext.relatedTo
        .map(id => contextCells.find(c => c.id === id))
        .filter(c => c && !c.deprecated)
        .slice(0, 4);
    
    const positions = [
        { x: rect.width * 0.15, y: rect.height * 0.1 },
        { x: rect.width * 0.85, y: rect.height * 0.1 },
        { x: rect.width * 0.15, y: rect.height * 0.9 },
        { x: rect.width * 0.85, y: rect.height * 0.9 }
    ];
    
    relatedContexts.forEach((context, index) => {
        if (positions[index]) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('class', 'connection-line active');
            line.setAttribute('x1', mainX);
            line.setAttribute('y1', mainY);
            line.setAttribute('x2', positions[index].x);
            line.setAttribute('y2', positions[index].y);
            svg.appendChild(line);
        }
    });
}

// ============================================
// Overview Map with Panning
// ============================================

function renderOverviewMap() {
    const overviewCells = document.getElementById('overview-cells');
    overviewCells.innerHTML = '';
    
    const activeContexts = contextCells.filter(c => !c.deprecated);
    
    activeContexts.forEach(context => {
        const cell = createOverviewCell(context);
        overviewCells.appendChild(cell);
    });
    
    drawOverviewConnections();
    
    if (selectedContextId) {
        const context = contextCells.find(c => c.id === selectedContextId);
        if (context) {
            updateDetailsPanel(context);
            updateBobRecommendation();
        }
    }
}

function createOverviewCell(context) {
    const cell = document.createElement('div');
    cell.className = `overview-cell ${context.status}`;
    if (selectedContextId === context.id) {
        cell.classList.add('selected');
    }
    cell.style.left = context.position.x + 'px';
    cell.style.top = context.position.y + 'px';
    cell.dataset.cellId = context.id;
    
    cell.innerHTML = `
        <div class="overview-cell-header">
            <span class="overview-cell-icon">${context.icon}</span>
            <div class="overview-cell-title">
                <h4>${context.title}</h4>
                <div class="overview-cell-status">${context.status}</div>
            </div>
        </div>
        <div class="overview-cell-health">
            <div class="overview-health-bar">
                <div class="overview-health-fill" style="width: ${context.health}%"></div>
            </div>
            <span class="overview-health-value">${context.health}%</span>
        </div>
        <div class="overview-cell-info">
            <span>Age: ${context.age}</span>
            <span>Errors: ${context.errors}</span>
        </div>
        ${context.status === 'newborn' ? '<div class="overview-cell-badge">NEW</div>' : ''}
    `;
    
    cell.addEventListener('mousedown', (e) => startCellDrag(e, context.id));
    cell.addEventListener('click', (e) => handleCellClick(e, context.id));
    
    return cell;
}

// ============================================
// Panning
// ============================================

function startPan(e) {
    if (e.target.closest('.overview-cell') || e.target.closest('.floating-toolbar')) {
        return;
    }
    
    isPanning = true;
    panStart = { x: e.clientX - currentPan.x, y: e.clientY - currentPan.y };
    document.getElementById('overview-view').classList.add('panning');
}

function pan(e) {
    if (!isPanning) return;
    
    currentPan.x = e.clientX - panStart.x;
    currentPan.y = e.clientY - panStart.y;
    
    const container = document.getElementById('overview-container');
    container.style.transform = `translate(${currentPan.x}px, ${currentPan.y}px)`;
}

function stopPan() {
    isPanning = false;
    document.getElementById('overview-view').classList.remove('panning');
}

// ============================================
// Cell Dragging
// ============================================

function startCellDrag(e, cellId) {
    if (connectMode) return;
    
    e.stopPropagation();
    isDraggingCell = true;
    draggedCell = cellId;
    
    const cell = e.currentTarget;
    const rect = cell.getBoundingClientRect();
    const container = document.getElementById('overview-container');
    const containerRect = container.getBoundingClientRect();
    
    cellDragOffset.x = e.clientX - rect.left;
    cellDragOffset.y = e.clientY - rect.top;
    
    cell.classList.add('dragging');
    
    document.addEventListener('mousemove', dragCell);
    document.addEventListener('mouseup', stopCellDrag);
}

function dragCell(e) {
    if (!isDraggingCell || !draggedCell) return;
    
    const container = document.getElementById('overview-container');
    const containerRect = container.getBoundingClientRect();
    const context = contextCells.find(c => c.id === draggedCell);
    
    if (context) {
        let newX = e.clientX - containerRect.left - cellDragOffset.x;
        let newY = e.clientY - containerRect.top - cellDragOffset.y;
        
        newX = Math.max(0, Math.min(newX, 1800));
        newY = Math.max(0, Math.min(newY, 1870));
        
        context.position.x = newX;
        context.position.y = newY;
        
        const cell = document.querySelector(`[data-cell-id="${draggedCell}"]`);
        if (cell) {
            cell.style.left = newX + 'px';
            cell.style.top = newY + 'px';
        }
        
        drawOverviewConnections();
    }
}

function stopCellDrag() {
    if (draggedCell) {
        const cell = document.querySelector(`[data-cell-id="${draggedCell}"]`);
        if (cell) {
            cell.classList.remove('dragging');
        }
    }
    
    isDraggingCell = false;
    draggedCell = null;
    
    document.removeEventListener('mousemove', dragCell);
    document.removeEventListener('mouseup', stopCellDrag);
}

// ============================================
// Cell Selection and Connection
// ============================================

function handleCellClick(e, cellId) {
    if (isDraggingCell) return;
    e.stopPropagation();
    
    if (connectMode) {
        handleConnectClick(cellId);
    } else {
        selectCell(cellId);
    }
}

function selectCell(cellId) {
    selectedContextId = cellId;
    
    document.querySelectorAll('.overview-cell').forEach(cell => {
        cell.classList.toggle('selected', cell.dataset.cellId == cellId);
    });
    
    const context = contextCells.find(c => c.id === cellId);
    if (context) {
        updateDetailsPanel(context);
        
        const activeContexts = contextCells.filter(c => !c.deprecated);
        currentContextIndex = activeContexts.findIndex(c => c.id === cellId);
        
        updateBobRecommendation();
    }
}

function toggleConnectMode() {
    connectMode = !connectMode;
    connectSource = null;
    
    const btn = document.getElementById('btn-connect-mode');
    
    if (connectMode) {
        btn.classList.add('active');
        showToast('🔗 Select source cell, then target cell');
        
        document.querySelectorAll('.overview-cell').forEach(cell => {
            cell.classList.remove('connect-source');
        });
    } else {
        btn.classList.remove('active');
        
        document.querySelectorAll('.overview-cell').forEach(cell => {
            cell.classList.remove('connect-source');
        });
    }
}

function handleConnectClick(cellId) {
    if (!connectSource) {
        connectSource = cellId;
        const cell = document.querySelector(`[data-cell-id="${cellId}"]`);
        if (cell) {
            cell.classList.add('connect-source');
        }
        showToast('✅ Source selected. Now select target cell');
    } else {
        if (connectSource === cellId) {
            showToast('⚠️ Cannot connect cell to itself');
            return;
        }
        
        const sourceContext = contextCells.find(c => c.id === connectSource);
        const targetContext = contextCells.find(c => c.id === cellId);
        
        if (sourceContext && targetContext) {
            if (!sourceContext.relatedTo.includes(cellId)) {
                sourceContext.relatedTo.push(cellId);
            }
            if (!targetContext.relatedTo.includes(connectSource)) {
                targetContext.relatedTo.push(connectSource);
            }
            
            showToast(`🔗 Connected "${sourceContext.title}" ↔ "${targetContext.title}"`);
            
            toggleConnectMode();
            renderOverviewMap();
        }
    }
}

// ============================================
// Draw Overview Connections
// ============================================

function drawOverviewConnections() {
    const svg = document.getElementById('overview-connections');
    svg.innerHTML = '';
    
    const activeContexts = contextCells.filter(c => !c.deprecated);
    const drawnConnections = new Set();
    
    activeContexts.forEach(context => {
        context.relatedTo.forEach(relatedId => {
            const relatedContext = contextCells.find(c => c.id === relatedId);
            if (!relatedContext || relatedContext.deprecated) return;
            
            const connectionKey = [context.id, relatedId].sort().join('-');
            if (drawnConnections.has(connectionKey)) return;
            drawnConnections.add(connectionKey);
            
            const x1 = context.position.x + 100;
            const y1 = context.position.y + 65;
            const x2 = relatedContext.position.x + 100;
            const y2 = relatedContext.position.y + 65;
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('class', 'connection-line');
            line.setAttribute('x1', x1);
            line.setAttribute('y1', y1);
            line.setAttribute('x2', x2);
            line.setAttribute('y2', y2);
            
            svg.appendChild(line);
        });
    });
}

// ============================================
// Fit View
// ============================================

function fitView() {
    const activeContexts = contextCells.filter(c => !c.deprecated);
    
    if (activeContexts.length === 0) return;
    
    // Calculate bounding box
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    
    activeContexts.forEach(context => {
        minX = Math.min(minX, context.position.x);
        minY = Math.min(minY, context.position.y);
        maxX = Math.max(maxX, context.position.x + 200);
        maxY = Math.max(maxY, context.position.y + 130);
    });
    
    // Calculate center
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    
    // Get viewport center
    const overviewView = document.getElementById('overview-view');
    const viewportCenterX = overviewView.offsetWidth / 2;
    const viewportCenterY = overviewView.offsetHeight / 2;
    
    // Calculate pan to center
    currentPan.x = viewportCenterX - centerX;
    currentPan.y = viewportCenterY - centerY;
    
    const container = document.getElementById('overview-container');
    container.style.transform = `translate(${currentPan.x}px, ${currentPan.y}px)`;
    
    showToast('🎯 View centered on all contexts');
}

// ============================================
// Auto Arrange
// ============================================

function autoArrangeCells() {
    const activeContexts = contextCells.filter(c => !c.deprecated);
    
    const dying = activeContexts.filter(c => c.status === 'dying');
    const aging = activeContexts.filter(c => c.status === 'aging');
    const healthy = activeContexts.filter(c => c.status === 'healthy');
    const newborn = activeContexts.filter(c => c.status === 'newborn');
    
    let yOffset = 200;
    const xSpacing = 350;
    const ySpacing = 250;
    
    dying.forEach((context, index) => {
        context.position.x = 200;
        context.position.y = yOffset + (index * ySpacing);
    });
    
    yOffset = 200;
    aging.forEach((context, index) => {
        context.position.x = 200 + xSpacing;
        context.position.y = yOffset + (index * ySpacing);
    });
    
    yOffset = 200;
    healthy.forEach((context, index) => {
        context.position.x = 200 + (xSpacing * 2);
        context.position.y = yOffset + (index * ySpacing);
    });
    
    yOffset = 200;
    newborn.forEach((context, index) => {
        context.position.x = 200 + (xSpacing * 3);
        context.position.y = yOffset + (index * ySpacing);
    });
    
    renderOverviewMap();
    showToast('📐 Cells auto-arranged by status');
}

// ============================================
// Details Panel
// ============================================

function updateDetailsPanel(context) {
    document.getElementById('details-title').textContent = context.title;
    
    document.getElementById('detail-health-fill').style.width = context.health + '%';
    document.getElementById('detail-health-value').textContent = context.health + '%';
    
    document.getElementById('detail-status').textContent = context.status.charAt(0).toUpperCase() + context.status.slice(1);
    document.getElementById('detail-age').textContent = context.age;
    document.getElementById('detail-errors').textContent = context.errors;
    document.getElementById('detail-files').textContent = context.files.length;
    
    document.getElementById('detail-focus').textContent = context.focus;
    
    const risksList = document.getElementById('detail-risks');
    const risksSection = document.getElementById('risks-section');
    
    if (context.risks.length > 0) {
        risksSection.style.display = 'block';
        risksList.innerHTML = context.risks.map(risk => `<li>${risk}</li>`).join('');
    } else {
        risksSection.style.display = 'none';
    }
    
    document.getElementById('detail-recommendation').textContent = context.recommendation;
    
    const fileList = document.getElementById('detail-file-list');
    fileList.innerHTML = context.files.map(file => 
        `<div class="file-item">${file}</div>`
    ).join('');
}

// ============================================
// Bob's Recommendation System
// ============================================

function updateBobRecommendation() {
    const activeContexts = contextCells.filter(c => !c.deprecated);
    let mainContext;
    
    if (currentView === 'focus') {
        mainContext = activeContexts[currentContextIndex];
    } else if (selectedContextId) {
        mainContext = contextCells.find(c => c.id === selectedContextId);
    } else {
        mainContext = activeContexts[0];
    }
    
    if (!mainContext) return;
    
    const recommendationDiv = document.querySelector('.bob-recommendation');
    const insightsDiv = document.getElementById('bob-insights');
    const mitosisBtn = document.getElementById('btn-trigger-mitosis');
    
    let statusClass = 'success';
    let statusText = 'Context is healthy';
    
    if (mainContext.status === 'dying') {
        statusClass = 'danger';
        statusText = 'URGENT: Mitosis recommended';
        mitosisBtn.disabled = false;
    } else if (mainContext.status === 'aging') {
        statusClass = 'warning';
        statusText = 'Context needs attention';
        mitosisBtn.disabled = false;
    } else if (mainContext.status === 'newborn') {
        statusClass = 'success';
        statusText = 'Fresh context - recently created';
        mitosisBtn.disabled = true;
    } else {
        statusClass = 'success';
        statusText = 'Context is healthy';
        mitosisBtn.disabled = true;
    }
    
    recommendationDiv.innerHTML = `
        <div class="recommendation-status">
            <span class="status-dot ${statusClass}"></span>
            <span>${statusText}</span>
        </div>
    `;
    
    const insights = [];
    
    if (mainContext.errors > 5) {
        insights.push({
            icon: '⚠️',
            text: `High error accumulation detected (${mainContext.errors} errors)`
        });
    }
    
    if (mainContext.ageMinutes > 720) {
        insights.push({
            icon: '⏰',
            text: 'Context is stale and needs refresh'
        });
    }
    
    if (mainContext.risks.length > 3) {
        insights.push({
            icon: '🚨',
            text: 'Multiple risks detected - context too complex'
        });
    }
    
    if (mainContext.files.length > 5) {
        insights.push({
            icon: '📁',
            text: `Too many files in context (${mainContext.files.length})`
        });
    }
    
    if (mainContext.status === 'dying') {
        insights.push({
            icon: '🧬',
            text: 'Recommend splitting into focused microservices'
        });
    }
    
    if (insights.length === 0) {
        insights.push({
            icon: '✅',
            text: 'No issues detected. Context is well-maintained.'
        });
    }
    
    insightsDiv.innerHTML = insights.map(insight => `
        <div class="insight-item">
            <span class="insight-icon">${insight.icon}</span>
            <span>${insight.text}</span>
        </div>
    `).join('');
}

// ============================================
// Dashboard Updates
// ============================================

function updateDashboard() {
    const activeContexts = contextCells.filter(c => !c.deprecated);
    
    const totalHealth = activeContexts.reduce((sum, c) => sum + c.health, 0);
    const avgHealth = activeContexts.length > 0 ? Math.round(totalHealth / activeContexts.length) : 0;
    
    const staleCells = activeContexts.filter(c => c.status === 'aging' || c.status === 'dying').length;
    const totalErrors = activeContexts.reduce((sum, c) => sum + c.errors, 0);
    
    document.getElementById('metric-health').textContent = avgHealth + '%';
    document.getElementById('metric-stale').textContent = staleCells;
    document.getElementById('metric-errors').textContent = totalErrors;
    document.getElementById('metric-mitosis').textContent = mitosisCount;
}

// ============================================
// Mitosis
// ============================================

function handleMitosis() {
    let mainContext;
    
    if (currentView === 'focus') {
        const activeContexts = contextCells.filter(c => !c.deprecated);
        mainContext = activeContexts[currentContextIndex];
    } else if (selectedContextId) {
        mainContext = contextCells.find(c => c.id === selectedContextId);
    }
    
    if (!mainContext || mainContext.status === 'newborn' || mainContext.status === 'healthy') {
        showToast('⚠️ This context doesn\'t need mitosis yet');
        return;
    }
    
    if (currentView === 'focus') {
        const overlay = document.getElementById('mitosis-overlay');
        overlay.classList.add('active');
    }
    
    showToast('🧬 Initiating context mitosis...');
    
    setTimeout(() => {
        const newContexts = performMitosis(mainContext);
        
        if (currentView === 'focus') {
            const overlay = document.getElementById('mitosis-overlay');
            overlay.classList.remove('active');
        }
        
        mainContext.deprecated = true;
        mitosisCount++;
        
        if (currentView === 'focus') {
            const activeAfterMitosis = contextCells.filter(c => !c.deprecated);
            currentContextIndex = activeAfterMitosis.findIndex(c => c.id === newContexts[0].id);
        } else {
            selectedContextId = newContexts[0].id;
        }
        
        renderCurrentView();
        updateDashboard();
        updateBobRecommendation();
        
        showToast(`✨ Mitosis complete! Created "${newContexts[0].title}" and "${newContexts[1].title}"`);
    }, 2000);
}

function performMitosis(parentContext) {
    let newContext1, newContext2;
    
    const offset = 250;
    const pos1 = { x: parentContext.position.x + offset, y: parentContext.position.y - 100 };
    const pos2 = { x: parentContext.position.x + offset, y: parentContext.position.y + 150 };
    
    if (parentContext.title === "Legacy Refactor") {
        newContext1 = {
            id: Date.now(),
            title: "Auth Service",
            icon: "🔐",
            status: "newborn",
            health: 100,
            age: "0m",
            ageMinutes: 0,
            errors: 0,
            files: ["auth/jwt.ts", "auth/oauth.ts", "auth/session.ts"],
            focus: "Clean OAuth2 and JWT authentication implementation",
            risks: [],
            recommendation: "New context from mitosis. Focus on establishing solid security patterns.",
            relatedTo: [parentContext.id],
            position: pos1
        };
        
        newContext2 = {
            id: Date.now() + 1,
            title: "API Gateway",
            icon: "🌐",
            status: "newborn",
            health: 100,
            age: "0m",
            ageMinutes: 0,
            errors: 0,
            files: ["gateway/routes.ts", "gateway/middleware.ts", "gateway/config.ts"],
            focus: "Microservices gateway with routing and load balancing",
            risks: [],
            recommendation: "New context from mitosis. Implement clean routing patterns.",
            relatedTo: [parentContext.id],
            position: pos2
        };
    } else {
        const halfFiles = Math.ceil(parentContext.files.length / 2);
        
        newContext1 = {
            id: Date.now(),
            title: `${parentContext.title} - Core`,
            icon: "✨",
            status: "newborn",
            health: 100,
            age: "0m",
            ageMinutes: 0,
            errors: 0,
            files: parentContext.files.slice(0, halfFiles),
            focus: `Core functionality from ${parentContext.title}`,
            risks: [],
            recommendation: "New context from mitosis. Establish clean patterns.",
            relatedTo: [parentContext.id],
            position: pos1
        };
        
        newContext2 = {
            id: Date.now() + 1,
            title: `${parentContext.title} - Utils`,
            icon: "🔧",
            status: "newborn",
            health: 100,
            age: "0m",
            ageMinutes: 0,
            errors: 0,
            files: parentContext.files.slice(halfFiles),
            focus: `Utilities from ${parentContext.title}`,
            risks: [],
            recommendation: "New context from mitosis. Implement supporting features.",
            relatedTo: [parentContext.id],
            position: pos2
        };
    }
    
    contextCells.push(newContext1, newContext2);
    return [newContext1, newContext2];
}

// ============================================
// Context Management
// ============================================

function createNewContext() {
    const titles = ["Frontend Components", "Caching Strategy", "Error Handling", "Logging System"];
    const icons = ["⚛️", "💾", "🚨", "📝"];
    const randomIndex = Math.floor(Math.random() * titles.length);
    
    const activeContexts = contextCells.filter(c => !c.deprecated);
    const maxY = Math.max(...activeContexts.map(c => c.position.y), 0);
    
    const newContext = {
        id: Date.now(),
        title: titles[randomIndex],
        icon: icons[randomIndex],
        status: "healthy",
        health: 100,
        age: "0m",
        ageMinutes: 0,
        errors: 0,
        files: ["index.ts", "config.ts"],
        focus: `Implementing ${titles[randomIndex].toLowerCase()}`,
        risks: [],
        recommendation: "New context. Establish clear goals and architecture.",
        relatedTo: [],
        position: { x: 500, y: maxY + 250 }
    };
    
    contextCells.push(newContext);
    
    if (currentView === 'focus') {
        const activeContexts = contextCells.filter(c => !c.deprecated);
        currentContextIndex = activeContexts.length - 1;
    } else {
        selectedContextId = newContext.id;
    }
    
    renderCurrentView();
    updateDashboard();
    updateBobRecommendation();
    
    showToast(`➕ Created new context: ${newContext.title}`);
}

function cleanupDeprecated() {
    const deprecatedCount = contextCells.filter(c => c.deprecated).length;
    
    if (deprecatedCount === 0) {
        showToast('✨ No deprecated contexts to clean');
        return;
    }
    
    contextCells = contextCells.filter(c => !c.deprecated);
    currentContextIndex = 0;
    selectedContextId = null;
    
    renderCurrentView();
    updateDashboard();
    updateBobRecommendation();
    
    showToast(`🧹 Cleaned ${deprecatedCount} deprecated context(s)`);
}

// ============================================
// Toast Notifications
// ============================================

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

console.log('🧬 Context Mitosis System Ready');
console.log('🎯 Focus View: Clean demo mode');
console.log('🗺️ Overview Map: Full workspace with panning');
console.log('📐 Collapsible panels for maximum workspace');

// Made with Bob
