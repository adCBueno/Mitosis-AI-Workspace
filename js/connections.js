// ============================================
// Connection Drawing - SVG Lines
// ============================================

function toggleConnectMode() {
    connectMode = !connectMode;
    const btn = document.getElementById('btn-connect-mode');
    
    if (connectMode) {
        btn.classList.add('active');
        showToast('🔗 Connect Mode: Click two cells to connect them');
        connectSource = null;
        
        document.querySelectorAll('.overview-cell').forEach(cell => {
            cell.style.cursor = 'pointer';
        });
    } else {
        btn.classList.remove('active');
        connectSource = null;
        
        document.querySelectorAll('.overview-cell').forEach(cell => {
            cell.style.cursor = 'move';
            cell.classList.remove('connect-source');
        });
    }
}

function handleConnectClick(context) {
    if (!connectSource) {
        connectSource = context;
        const cell = document.querySelector(`.overview-cell[data-id="${context.id}"]`);
        if (cell) {
            cell.classList.add('connect-source');
        }
        showToast(`Selected: ${context.title}. Click another cell to connect.`);
    } else {
        if (connectSource.id === context.id) {
            showToast('Cannot connect a cell to itself');
            return;
        }
        
        if (!connectSource.relatedTo.includes(context.id)) {
            connectSource.relatedTo.push(context.id);
        }
        if (!context.relatedTo.includes(connectSource.id)) {
            context.relatedTo.push(connectSource.id);
        }
        
        showToast(`✅ Connected: ${connectSource.title} ↔ ${context.title}`);
        
        const sourceCell = document.querySelector(`.overview-cell[data-id="${connectSource.id}"]`);
        if (sourceCell) {
            sourceCell.classList.remove('connect-source');
        }
        
        connectSource = null;
        drawOverviewConnections();
    }
}

function drawOverviewConnections() {
    const svg = document.getElementById('overview-connections');
    svg.innerHTML = '';
    
    const container = document.getElementById('overview-container');
    svg.setAttribute('width', container.offsetWidth);
    svg.setAttribute('height', container.offsetHeight);
    
    const activeContexts = contextCells.filter(c => !c.deprecated);
    
    activeContexts.forEach(context => {
        context.relatedTo.forEach(relatedId => {
            const relatedContext = activeContexts.find(c => c.id === relatedId);
            if (!relatedContext) return;
            
            if (context.id < relatedId) {
                const x1 = context.position.x + 100;
                const y1 = context.position.y + 65;
                const x2 = relatedContext.position.x + 100;
                const y2 = relatedContext.position.y + 65;
                
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', x1);
                line.setAttribute('y1', y1);
                line.setAttribute('x2', x2);
                line.setAttribute('y2', y2);
                line.setAttribute('class', 'connection-line');
                
                if (selectedContextId === context.id || selectedContextId === relatedId) {
                    line.classList.add('active');
                }
                
                svg.appendChild(line);
            }
        });
    });
}

// Made with Bob
