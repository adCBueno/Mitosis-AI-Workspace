// ============================================
// Bob's Analysis - Agent Context Quality
// ============================================

function updateBobRecommendation() {
    const activeAgents = contextCells.filter(c => !c.deprecated);
    
    const dyingAgent = contextCells.find(c => c.status === 'dying' && !c.deprecated);
    const agingAgents = contextCells.filter(c => c.status === 'aging' && !c.deprecated);
    const healthyAgents = contextCells.filter(c => c.status === 'healthy' && !c.deprecated);
    const newbornAgents = contextCells.filter(c => c.status === 'newborn' && !c.deprecated);
    
    let recommendation = '';
    let statusClass = '';
    let insights = [];
    
    if (dyingAgent) {
        recommendation = `🚨 URGENT: "${dyingAgent.title}" context is severely polluted (${dyingAgent.health}% health, ${dyingAgent.conversationCount} messages). This agent must split into specialized agents immediately.`;
        statusClass = 'danger';
        insights = [
            { icon: '⚠️', text: `Agent conversation overloaded with ${dyingAgent.errors} error patterns` },
            { icon: '💬', text: `${dyingAgent.conversationCount} messages - context too long` },
            { icon: '🧬', text: 'Split agent to restore productivity' }
        ];
    } else if (agingAgents.length > 0) {
        const totalMessages = agingAgents.reduce((sum, a) => sum + (a.conversationCount || 0), 0);
        recommendation = `⚠️ ${agingAgents.length} agent(s) showing context degradation. Conversations becoming long and conflicted. Consider splitting if health drops below 50%.`;
        statusClass = 'warning';
        insights = [
            { icon: '📈', text: `${agingAgents.length} agents need attention` },
            { icon: '💬', text: `${totalMessages} total messages in aging agents` },
            { icon: '✅', text: `${healthyAgents.length} agents with clean context` }
        ];
    } else {
        recommendation = `✅ All agent contexts are clean and productive! ${activeAgents.length} specialized agents working efficiently with focused conversations.`;
        statusClass = '';
        insights = [
            { icon: '💚', text: `${healthyAgents.length} agents with healthy context` },
            { icon: '✨', text: `${newbornAgents.length} fresh agents from mitosis` },
            { icon: '🎯', text: 'Context memory is clean and reusable' }
        ];
    }
    
    const recommendationEl = document.getElementById('bob-recommendation');
    recommendationEl.innerHTML = `
        <div class="recommendation-status">
            <span class="status-dot ${statusClass}"></span>
            <span>${recommendation}</span>
        </div>
    `;
    
    const insightsEl = document.getElementById('bob-insights');
    insightsEl.innerHTML = insights.map(insight => `
        <div class="insight-item">
            <span class="insight-icon">${insight.icon}</span>
            <span>${insight.text}</span>
        </div>
    `).join('');
}

// Made with Bob
