// ============================================
// Application Initialization & Event Listeners
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🧬 Context Mitosis System Initialized');
    
    // Set default selected agent (Legacy Refactor Agent - best demonstrates the problem)
    const legacyAgent = contextCells.find(c => c.title === "Legacy Refactor Agent");
    if (legacyAgent) {
        selectedContextId = legacyAgent.id;
        currentContextIndex = contextCells.filter(c => !c.deprecated).findIndex(c => c.id === legacyAgent.id);
    }
    
    setupEventListeners();
    updateDashboard();
    updateBobRecommendation();
    renderCurrentView();
});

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
    document.getElementById('btn-zoom-in').addEventListener('click', zoomIn);
    document.getElementById('btn-zoom-out').addEventListener('click', zoomOut);
    document.getElementById('btn-zoom-reset').addEventListener('click', resetZoom);
    document.getElementById('btn-fit-view').addEventListener('click', fitView);
    document.getElementById('btn-auto-arrange').addEventListener('click', autoArrangeCells);
    document.getElementById('btn-new-context-toolbar').addEventListener('click', createNewContext);
    document.getElementById('btn-connect-mode').addEventListener('click', toggleConnectMode);
    document.getElementById('btn-cell-view-toggle').addEventListener('click', toggleCellView);
    document.getElementById('btn-toggle-panels').addEventListener('click', toggleAllPanels);
    
    // Overview panning
    const overviewMap = document.getElementById('overview-view');
    overviewMap.addEventListener('mousedown', startPan);
    overviewMap.addEventListener('mousemove', pan);
    overviewMap.addEventListener('mouseup', stopPan);
    overviewMap.addEventListener('mouseleave', stopPan);
}

function switchView(view) {
    currentView = view;
    
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });
    
    document.getElementById('focus-view').style.display = view === 'focus' ? 'flex' : 'none';
    document.getElementById('overview-view').style.display = view === 'overview' ? 'block' : 'none';
    document.getElementById('reports-view').style.display = view === 'reports' ? 'block' : 'none';
    
    // Hide right panel in Reports view for full width
    const mainContent = document.getElementById('main-content');
    const rightSidebar = document.getElementById('sidebar-right');
    const rightTab = document.getElementById('tab-right');
    
    if (view === 'reports') {
        rightSidebar.style.display = 'none';
        rightTab.style.display = 'none';
        mainContent.classList.add('reports-mode');
    } else {
        rightSidebar.style.display = '';
        rightTab.style.display = rightPanelOpen ? 'none' : 'block';
        mainContent.classList.remove('reports-mode');
    }
    
    renderCurrentView();
}

function renderCurrentView() {
    if (currentView === 'focus') {
        renderFocusView();
    } else if (currentView === 'overview') {
        renderOverviewMap();
    } else if (currentView === 'reports') {
        renderReportsView();
    }
}

console.log('🧬 Context Mitosis - AI Agent Workspace Manager');
console.log('🤖 Managing specialized AI agent instances');
console.log('🎯 Focus View: Individual agent conversations');
console.log('🗺️ Overview Map: Full agent workspace with panning');
console.log('📊 Monitor agent context health and prevent pollution');

// Made with Bob
