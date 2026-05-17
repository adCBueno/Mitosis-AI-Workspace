// ============================================
// Dashboard Metrics
// ============================================

function updateDashboard() {
    const activeContexts = contextCells.filter(c => !c.deprecated);
    
    if (activeContexts.length === 0) {
        document.getElementById('metric-health').textContent = '0%';
        document.getElementById('metric-stale').textContent = '0';
        document.getElementById('metric-errors').textContent = '0';
        document.getElementById('metric-mitosis').textContent = '0';
        return;
    }
    
    const totalHealth = activeContexts.reduce((sum, c) => sum + (c.health || 0), 0);
    const avgHealth = Math.round(totalHealth / activeContexts.length);
    
    const staleCount = activeContexts.filter(c => c.status === 'aging' || c.status === 'dying').length;
    const errorCount = activeContexts.reduce((sum, c) => sum + (c.errors || 0), 0);
    
    document.getElementById('metric-health').textContent = `${avgHealth}%`;
    document.getElementById('metric-stale').textContent = staleCount;
    document.getElementById('metric-errors').textContent = errorCount;
    document.getElementById('metric-mitosis').textContent = mitosisCount;
}

// Made with Bob
