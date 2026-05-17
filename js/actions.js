// ============================================
// User Actions - Create, Cleanup, Arrange
// ============================================

function createNewContext() {
    const titles = ["Frontend Components Agent", "Caching Strategy Agent", "Error Handling Agent", "Logging System Agent"];
    const icons = ["⚛️", "💾", "🚨", "📝"];
    const focuses = [
        "Building reusable React components with TypeScript",
        "Implementing Redis caching strategy for API responses",
        "Creating centralized error handling and monitoring",
        "Setting up structured logging with Winston"
    ];
    const randomIndex = Math.floor(Math.random() * titles.length);
    
    const activeAgents = contextCells.filter(c => !c.deprecated);
    const maxY = Math.max(...activeAgents.map(c => c.position.y), 0);
    
    const newAgent = {
        id: Date.now(),
        title: titles[randomIndex],
        icon: icons[randomIndex],
        status: "healthy",
        health: 100,
        age: "0m",
        ageMinutes: 0,
        errors: 0,
        conversationCount: 0,
        files: ["index.ts", "config.ts"],
        focus: focuses[randomIndex],
        risks: [],
        recommendation: "New agent with clean context. Establish clear goals and start focused conversation.",
        relatedTo: [],
        position: { x: 500, y: maxY + 250 },
        contextMemory: {
            assumptions: [],
            decisions: [],
            constraints: [],
            staleFacts: []
        },
        conversation: []
    };
    
    contextCells.push(newAgent);
    
    if (currentView === 'focus') {
        const activeAgents = contextCells.filter(c => !c.deprecated);
        currentContextIndex = activeAgents.length - 1;
    } else {
        selectedContextId = newAgent.id;
    }
    
    renderCurrentView();
    updateDashboard();
    updateBobRecommendation();
    
    showToast(`➕ Created new agent: ${newAgent.title}`);
}

function cleanupDeprecated() {
    // Find deprecated agents to clean
    const toClean = contextCells.filter(c => c.deprecated);
    
    if (toClean.length === 0) {
        showToast('✨ No deprecated agents to clean.');
        return;
    }
    
    // Update history status for cleaned agents
    toClean.forEach(agent => {
        const historyEntry = mitosisHistory.find(h => h.parentId === agent.id);
        if (historyEntry) {
            historyEntry.status = 'cleaned';
        }
    });
    
    // Remove deprecated agents from active list
    contextCells = contextCells.filter(c => !c.deprecated);
    
    // Reset selection
    const activeAgents = contextCells.filter(c => !c.deprecated);
    if (activeAgents.length > 0) {
        currentContextIndex = 0;
        selectedContextId = activeAgents[0].id;
    } else {
        currentContextIndex = 0;
        selectedContextId = null;
    }
    
    renderCurrentView();
    updateDashboard();
    updateBobRecommendation();
    
    showToast(`🧹 Cleaned ${toClean.length} deprecated agent(s). History preserved in Reports.`);
}

function autoArrangeCells() {
    const activeAgents = contextCells.filter(c => !c.deprecated);
    
    const dying = activeAgents.filter(c => c.status === 'dying');
    const aging = activeAgents.filter(c => c.status === 'aging');
    const healthy = activeAgents.filter(c => c.status === 'healthy');
    const newborn = activeAgents.filter(c => c.status === 'newborn');
    
    let yOffset = 200;
    const xSpacing = 300;
    
    dying.forEach((context, i) => {
        context.position = { x: 200 + (i * xSpacing), y: yOffset };
    });
    
    yOffset += 300;
    aging.forEach((context, i) => {
        context.position = { x: 200 + (i * xSpacing), y: yOffset };
    });
    
    yOffset += 300;
    healthy.forEach((context, i) => {
        context.position = { x: 200 + (i * xSpacing), y: yOffset };
    });
    
    yOffset += 300;
    newborn.forEach((context, i) => {
        context.position = { x: 200 + (i * xSpacing), y: yOffset };
    });
    
    renderOverviewMap();
    showToast('📐 Agents auto-arranged by context health');
}

function fitView() {
    const activeAgents = contextCells.filter(c => !c.deprecated);
    
    if (activeAgents.length === 0) return;
    
    let minX = Infinity, minY = Infinity;
    let maxX = -Infinity, maxY = -Infinity;
    
    activeAgents.forEach(agent => {
        minX = Math.min(minX, agent.position.x);
        minY = Math.min(minY, agent.position.y);
        maxX = Math.max(maxX, agent.position.x + 200);
        maxY = Math.max(maxY, agent.position.y + 130);
    });
    
    const contentWidth = maxX - minX;
    const contentHeight = maxY - minY;
    
    const container = document.getElementById('overview-view');
    const containerRect = container.getBoundingClientRect();
    
    const centerX = containerRect.width / 2 - (minX + contentWidth / 2);
    const centerY = containerRect.height / 2 - (minY + contentHeight / 2);
    
    currentPan = { x: centerX, y: centerY };
    
    const overviewContainer = document.getElementById('overview-container');
    overviewContainer.style.transform = `translate(${currentPan.x}px, ${currentPan.y}px)`;
    
    showToast('🎯 View fitted to content');
}

function toggleCellView() {
    cellViewMode = cellViewMode === 'card' ? 'cell' : 'card';
    
    const icon = document.getElementById('cell-view-icon');
    const overviewContainer = document.getElementById('overview-container');
    
    if (cellViewMode === 'cell') {
        icon.textContent = '🔘';
        overviewContainer.classList.add('cell-view-mode');
        showToast('🔘 Cell View - Simplified organic view');
    } else {
        icon.textContent = '📋';
        overviewContainer.classList.remove('cell-view-mode');
        showToast('📋 Card View - Detailed agent cards');
    }
    
    renderOverviewMap();
}

function zoomIn() {
    if (currentZoom < maxZoom) {
        currentZoom = Math.min(currentZoom + 0.25, maxZoom);
        applyZoom();
        showToast(`🔍 Zoom: ${Math.round(currentZoom * 100)}%`);
    }
}

function zoomOut() {
    if (currentZoom > minZoom) {
        currentZoom = Math.max(currentZoom - 0.25, minZoom);
        applyZoom();
        showToast(`🔍 Zoom: ${Math.round(currentZoom * 100)}%`);
    }
}

function resetZoom() {
    currentZoom = 1.0;
    applyZoom();
    showToast('🔍 Zoom reset to 100%');
}

function applyZoom() {
    const container = document.getElementById('overview-container');
    container.style.transform = `translate(${currentPan.x}px, ${currentPan.y}px) scale(${currentZoom})`;
    
    // Update zoom indicator
    const indicator = document.getElementById('zoom-indicator');
    if (indicator) {
        indicator.textContent = `${Math.round(currentZoom * 100)}%`;
    }
}

// Made with Bob
