// ============================================
// Focus View - Main Context Display
// ============================================

function renderFocusView() {
    const activeContexts = contextCells.filter(c => !c.deprecated);
    const mainContext = activeContexts[currentContextIndex];
    
    if (!mainContext) return;
    
    // Update selected context ID
    selectedContextId = mainContext.id;
    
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
    
    svg.setAttribute('width', rect.width);
    svg.setAttribute('height', rect.height);
    
    const mainCell = document.getElementById('main-cell');
    const mainRect = mainCell.getBoundingClientRect();
    const mainCenterX = mainRect.left + mainRect.width / 2 - rect.left;
    const mainCenterY = mainRect.top + mainRect.height / 2 - rect.top;
    
    const secondaryCells = document.querySelectorAll('.secondary-cells .context-cell');
    
    const relatedContexts = mainContext.relatedTo
        .map(id => contextCells.find(c => c.id === id))
        .filter(c => c && !c.deprecated)
        .slice(0, 4);
    
    relatedContexts.forEach((context, index) => {
        if (secondaryCells[index]) {
            const secRect = secondaryCells[index].getBoundingClientRect();
            const secCenterX = secRect.left + secRect.width / 2 - rect.left;
            const secCenterY = secRect.top + secRect.height / 2 - rect.top;
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', mainCenterX);
            line.setAttribute('y1', mainCenterY);
            line.setAttribute('x2', secCenterX);
            line.setAttribute('y2', secCenterY);
            line.setAttribute('class', 'connection-line');
            
            svg.appendChild(line);
        }
    });
}

// Made with Bob
