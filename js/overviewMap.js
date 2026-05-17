// ============================================
// Overview Map - Panning & Dragging
// ============================================

function renderOverviewMap() {
    const overviewCells = document.getElementById('overview-cells');
    overviewCells.innerHTML = '';
    
    // Show all contexts including deprecated (they appear faded)
    contextCells.forEach(context => {
        const cell = createOverviewCell(context);
        overviewCells.appendChild(cell);
    });
    
    drawOverviewConnections();
}

function createOverviewCell(context) {
    const cell = document.createElement('div');
    cell.className = `overview-cell ${context.status}`;
    cell.dataset.id = context.id;
    cell.style.left = `${context.position.x}px`;
    cell.style.top = `${context.position.y}px`;
    
    if (selectedContextId === context.id) {
        cell.classList.add('selected');
    }
    
    // Determine health bar color
    const health = context.health || 0;
    let healthColor;
    if (health >= 80) {
        healthColor = 'var(--success)';
    } else if (health >= 50) {
        healthColor = 'var(--warning)';
    } else {
        healthColor = 'var(--danger)';
    }
    
    // Cell View Mode - Simplified circular/organic cells
    if (cellViewMode === 'cell') {
        cell.classList.add('cell-mode');
        cell.innerHTML = `
            <div class="cell-mode-content">
                <span class="cell-mode-icon">${context.icon}</span>
                <div class="cell-mode-name">${context.title.replace(' Agent', '')}</div>
                <div class="cell-mode-health" style="color: ${healthColor}">${context.health}%</div>
            </div>
        `;
    } else {
        // Card View Mode - Detailed rectangular cards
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
                    <div class="overview-health-fill" style="width: ${context.health}%; background: ${healthColor}"></div>
                </div>
                <span class="overview-health-value">${context.health}%</span>
            </div>
            <div class="overview-cell-info">
                <span>Age: ${context.age}</span>
                <span>Errors: ${context.errors}</span>
            </div>
            ${context.status === 'newborn' ? '<div class="overview-cell-badge">NEW</div>' : ''}
        `;
    }
    
    cell.addEventListener('mousedown', (e) => startCellDrag(e, context));
    cell.addEventListener('click', (e) => handleCellClick(e, context));
    
    return cell;
}

function startPan(e) {
    if (e.target.closest('.overview-cell') || e.target.closest('.floating-toolbar')) return;
    
    isPanning = true;
    panStart = { x: e.clientX - currentPan.x, y: e.clientY - currentPan.y };
    document.getElementById('overview-view').classList.add('panning');
}

function pan(e) {
    if (!isPanning) return;
    
    currentPan = {
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
    };
    
    const container = document.getElementById('overview-container');
    container.style.transform = `translate(${currentPan.x}px, ${currentPan.y}px) scale(${currentZoom})`;
}

function stopPan() {
    isPanning = false;
    document.getElementById('overview-view').classList.remove('panning');
}

function startCellDrag(e, context) {
    if (connectMode) return;
    
    e.stopPropagation();
    isDraggingCell = true;
    draggedCell = context;
    
    const cell = e.currentTarget;
    
    // Calculate offset from cell's current position to mouse
    cellDragOffset = {
        x: e.clientX,
        y: e.clientY,
        startX: context.position.x,
        startY: context.position.y
    };
    
    cell.classList.add('dragging');
    
    document.addEventListener('mousemove', dragCell);
    document.addEventListener('mouseup', stopCellDrag);
}

function dragCell(e) {
    if (!isDraggingCell || !draggedCell) return;
    
    // Convert screen coordinates to workspace coordinates
    // Account for both pan offset and zoom scale
    const deltaX = (e.clientX - cellDragOffset.x) / currentZoom;
    const deltaY = (e.clientY - cellDragOffset.y) / currentZoom;
    
    const newX = cellDragOffset.startX + deltaX;
    const newY = cellDragOffset.startY + deltaY;
    
    draggedCell.position = { x: newX, y: newY };
    
    const cell = document.querySelector(`.overview-cell[data-id="${draggedCell.id}"]`);
    if (cell) {
        cell.style.left = `${newX}px`;
        cell.style.top = `${newY}px`;
    }
    
    drawOverviewConnections();
}

function stopCellDrag() {
    if (isDraggingCell && draggedCell) {
        const cell = document.querySelector(`.overview-cell[data-id="${draggedCell.id}"]`);
        if (cell) {
            cell.classList.remove('dragging');
        }
    }
    
    isDraggingCell = false;
    draggedCell = null;
    
    document.removeEventListener('mousemove', dragCell);
    document.removeEventListener('mouseup', stopCellDrag);
}

function handleCellClick(e, context) {
    if (isDraggingCell) return;
    
    if (connectMode) {
        handleConnectClick(context);
    } else {
        selectCell(context.id);
    }
}

function selectCell(contextId) {
    selectedContextId = contextId;
    
    document.querySelectorAll('.overview-cell').forEach(cell => {
        cell.classList.remove('selected');
    });
    
    const selectedCell = document.querySelector(`.overview-cell[data-id="${contextId}"]`);
    if (selectedCell) {
        selectedCell.classList.add('selected');
    }
    
    const context = contextCells.find(c => c.id === contextId);
    if (context) {
        const activeContexts = contextCells.filter(c => !c.deprecated);
        currentContextIndex = activeContexts.findIndex(c => c.id === contextId);
        updateDetailsPanel(context);
    }
}

// Made with Bob
