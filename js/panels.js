// ============================================
// Panel Management - Collapsible Sidebars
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
    
    updateMainContentGrid();
}

function toggleAllPanels() {
    const bothClosed = !leftPanelOpen && !rightPanelOpen;
    
    if (bothClosed) {
        if (!leftPanelOpen) togglePanel('left');
        if (!rightPanelOpen) togglePanel('right');
        document.getElementById('panels-icon').textContent = '⬌';
    } else {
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

function updateDetailsPanel(context) {
    if (!context) {
        console.error('❌ updateDetailsPanel: No context provided');
        return;
    }
    
    console.log('✅ updateDetailsPanel called for:', context.title);
    console.log('   - Health:', context.health);
    console.log('   - Conversation messages:', context.conversation ? context.conversation.length : 0);
    console.log('   - Context memory:', context.contextMemory ? 'exists' : 'missing');
    console.log('   - Risks:', context.risks ? context.risks.length : 0);
    
    document.getElementById('details-title').textContent = context.title || 'Agent Details';
    
    // Set health bar with correct color
    const healthFill = document.getElementById('detail-health-fill');
    const health = context.health || 0;
    healthFill.style.width = `${health}%`;
    
    // Set color based on health
    if (health >= 80) {
        healthFill.style.background = 'var(--success)';
    } else if (health >= 50) {
        healthFill.style.background = 'var(--warning)';
    } else {
        healthFill.style.background = 'var(--danger)';
    }
    
    document.getElementById('detail-health-value').textContent = `${health}%`;
    document.getElementById('detail-status').textContent = context.status || 'unknown';
    document.getElementById('detail-age').textContent = context.age || '0m';
    document.getElementById('detail-errors').textContent = context.errors !== undefined ? context.errors : 0;
    document.getElementById('detail-files').textContent = (context.files && context.files.length) || 0;
    document.getElementById('detail-focus').textContent = context.focus || 'No task focus defined';
    document.getElementById('detail-recommendation').textContent = context.recommendation || 'No recommendation available';
    
    // Conversation count
    document.getElementById('detail-conversation-count').textContent = context.conversationCount !== undefined ? context.conversationCount : 0;
    
    // Risks
    const risksList = document.getElementById('detail-risks');
    const risksSection = document.getElementById('risks-section');
    if (context.risks && context.risks.length > 0) {
        risksList.innerHTML = context.risks.map(risk => `<li>${risk}</li>`).join('');
        risksSection.style.display = 'block';
    } else {
        risksList.innerHTML = '<div class="empty-state positive">✓ No critical risks detected. Agent context is clean.</div>';
        risksSection.style.display = 'block';
    }
    
    // Agent Conversation
    const conversationList = document.getElementById('detail-conversation');
    if (context.conversation && context.conversation.length > 0) {
        conversationList.innerHTML = context.conversation.map(msg => {
            const roleClass = msg.role === 'engineer' ? 'msg-engineer' :
                            msg.role === 'agent' ? 'msg-agent' :
                            msg.role === 'bob' ? 'msg-bob' :
                            msg.role === 'test' ? 'msg-test' : 'msg-decision';
            const roleLabel = msg.role === 'engineer' ? '👤 Engineer' :
                            msg.role === 'agent' ? '🤖 Agent' :
                            msg.role === 'bob' ? '👨‍💻 Bob' :
                            msg.role === 'test' ? '🧪 Test Result' : '✓ Decision';
            return `<div class="conversation-message ${roleClass}">
                <div class="msg-role">${roleLabel}</div>
                <div class="msg-text">${msg.message}</div>
            </div>`;
        }).join('');
    } else {
        conversationList.innerHTML = '<div class="empty-state">No conversation history yet. Start working with this agent to build context.</div>';
    }
    
    // Context Memory
    if (context.contextMemory) {
        const memory = context.contextMemory;
        
        // Assumptions
        const assumptionsList = document.getElementById('detail-assumptions');
        if (memory.assumptions && memory.assumptions.length > 0) {
            assumptionsList.innerHTML = memory.assumptions.map(item =>
                `<div class="memory-item">• ${item}</div>`
            ).join('');
        } else {
            assumptionsList.innerHTML = '<div class="empty-state">No assumptions recorded yet</div>';
        }
        
        // Decisions
        const decisionsList = document.getElementById('detail-decisions');
        if (memory.decisions && memory.decisions.length > 0) {
            decisionsList.innerHTML = memory.decisions.map(item =>
                `<div class="memory-item">• ${item}</div>`
            ).join('');
        } else {
            decisionsList.innerHTML = '<div class="empty-state">No decisions captured yet</div>';
        }
        
        // Constraints
        const constraintsList = document.getElementById('detail-constraints');
        if (memory.constraints && memory.constraints.length > 0) {
            constraintsList.innerHTML = memory.constraints.map(item =>
                `<div class="memory-item">• ${item}</div>`
            ).join('');
        } else {
            constraintsList.innerHTML = '<div class="empty-state">No constraints defined</div>';
        }
        
        // Stale Facts
        const staleSection = document.getElementById('stale-facts-section');
        const staleList = document.getElementById('detail-stale-facts');
        if (memory.staleFacts && memory.staleFacts.length > 0) {
            staleList.innerHTML = memory.staleFacts.map(item =>
                `<div class="memory-item stale">• ${item}</div>`
            ).join('');
            staleSection.style.display = 'block';
        } else {
            staleList.innerHTML = '<div class="empty-state positive">✓ No stale facts found</div>';
            staleSection.style.display = 'block';
        }
    } else {
        // Fallback if no context memory
        document.getElementById('detail-assumptions').innerHTML = '<div class="empty-state">Context memory not available</div>';
        document.getElementById('detail-decisions').innerHTML = '<div class="empty-state">Context memory not available</div>';
        document.getElementById('detail-constraints').innerHTML = '<div class="empty-state">Context memory not available</div>';
        document.getElementById('detail-stale-facts').innerHTML = '<div class="empty-state">Context memory not available</div>';
    }
    
    // Files
    const fileList = document.getElementById('detail-file-list');
    if (context.files && context.files.length > 0) {
        fileList.innerHTML = context.files.map(file =>
            `<div class="file-item">${file}</div>`
        ).join('');
    } else {
        fileList.innerHTML = '<div class="empty-state">No files tracked</div>';
    }
}

// Made with Bob
