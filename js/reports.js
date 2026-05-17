// ============================================
// Reports View - System Analytics
// ============================================

function renderReportsView() {
    renderAgentHealthTable();
    renderMitosisHistory();
}

function renderMitosisHistory() {
    const table = document.getElementById('mitosis-history-table');
    
    if (mitosisHistory.length === 0) {
        table.innerHTML = '<div class="empty-state">No mitosis events yet. Split an unhealthy agent to see history.</div>';
        return;
    }
    
    table.innerHTML = mitosisHistory.map(entry => {
        const statusClass = entry.status === 'deprecated' ? 'warning' :
                           entry.status === 'cleaned' ? 'muted' : 'success';
        const statusLabel = entry.status === 'deprecated' ? 'Deprecated Parent' :
                           entry.status === 'cleaned' ? 'Cleaned' : 'Restored';
        
        const date = new Date(entry.timestamp);
        const timeAgo = getTimeAgo(date);
        
        return `
            <div class="mitosis-history-row ${statusClass}">
                <div class="mitosis-parent">
                    <strong>${entry.parentTitle}</strong>
                    <div class="mitosis-arrow">→</div>
                    <div class="mitosis-children">
                        ${entry.child1Title} + ${entry.child2Title}
                    </div>
                </div>
                <div class="mitosis-reason">${entry.reason}</div>
                <div class="mitosis-time">${timeAgo}</div>
                <div class="mitosis-status">${statusLabel}</div>
                ${entry.status === 'deprecated' || entry.status === 'cleaned' ?
                    `<button class="restore-btn" onclick="restoreAgent(${entry.parentId})">Restore Parent</button>` :
                    '<span class="restored-label">✓ Active</span>'}
            </div>
        `;
    }).join('');
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}

function renderAgentHealthTable() {
    const table = document.getElementById('agent-health-table');
    const activeAgents = contextCells.filter(c => !c.deprecated);
    
    table.innerHTML = activeAgents.map(agent => {
        const riskLevel = agent.status === 'dying' ? 'Critical' :
                         agent.status === 'aging' ? 'Medium' :
                         agent.status === 'newborn' ? 'Low' : 'Low';
        
        const action = agent.status === 'dying' ? 'Split immediately' :
                      agent.status === 'aging' ? 'Monitor closely' :
                      agent.status === 'newborn' ? 'Establish patterns' : 'Continue development';
        
        const actionClass = agent.status === 'dying' ? 'critical' : '';
        
        return `
            <div class="agent-health-row ${agent.status}">
                <div class="agent-health-name">${agent.icon} ${agent.title}</div>
                <div class="agent-health-value">${agent.health}%</div>
                <div class="agent-health-value">${agent.errors}</div>
                <div class="agent-health-value">${agent.conversationCount || 0}</div>
                <div class="agent-health-value">${riskLevel}</div>
                <div class="agent-health-action ${actionClass}">${action}</div>
            </div>
        `;
    }).join('');
    
    // Add header row
    const header = `
        <div class="agent-health-row" style="background: var(--bg-tertiary); border-left-color: var(--border);">
            <div class="agent-health-name" style="font-weight: 700;">Agent Name</div>
            <div class="agent-health-value" style="font-weight: 700;">Health</div>
            <div class="agent-health-value" style="font-weight: 700;">Errors</div>
            <div class="agent-health-value" style="font-weight: 700;">Messages</div>
            <div class="agent-health-value" style="font-weight: 700;">Risk</div>
            <div class="agent-health-action" style="font-weight: 700;">Recommended Action</div>
        </div>
    `;
    
    table.innerHTML = header + table.innerHTML;
}

// Made with Bob
