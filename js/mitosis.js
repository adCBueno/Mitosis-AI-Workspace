// ============================================
// Mitosis Logic - Agent Splitting
// ============================================

// Specialized split mappings
const SPLIT_MAPPINGS = {
    "Legacy Refactor Agent": {
        child1: { title: "Auth Service Agent", icon: "🔐", focus: "Building clean OAuth2 and JWT authentication service", files: ["auth/jwt.ts", "auth/oauth.ts", "auth/session.ts"] },
        child2: { title: "API Gateway Agent", icon: "🌐", focus: "Implementing microservices gateway with routing and load balancing", files: ["gateway/routes.ts", "gateway/middleware.ts", "gateway/config.ts"] }
    },
    "Mobile Build Agent": {
        child1: { title: "iOS Build Agent", icon: "🍎", focus: "Managing iOS build configuration and CocoaPods dependencies", files: ["ios/Podfile", "ios/Info.plist", "ios/AppDelegate.swift"] },
        child2: { title: "Android Build Agent", icon: "🤖", focus: "Managing Android build configuration and Gradle dependencies", files: ["android/build.gradle", "android/app/build.gradle", "android/AndroidManifest.xml"] }
    },
    "Test Failure Agent": {
        child1: { title: "Unit Test Agent", icon: "🧪", focus: "Writing and maintaining unit tests with Jest", files: ["tests/unit/*.test.ts", "jest.config.js"] },
        child2: { title: "Integration Test Agent", icon: "🔗", focus: "Writing and maintaining integration and E2E tests", files: ["tests/integration/*.test.ts", "cypress.config.ts"] }
    },
    "Dependency Upgrade Agent": {
        child1: { title: "Version Audit Agent", icon: "🔍", focus: "Auditing package versions and security vulnerabilities", files: ["package.json", "audit-report.json"] },
        child2: { title: "Migration Agent", icon: "📦", focus: "Executing dependency upgrades and migration scripts", files: ["package-lock.json", "migration-guide.md"] }
    },
    "Payment Bug Agent": {
        child1: { title: "Payment Flow Agent", icon: "💰", focus: "Managing payment processing and Stripe integration", files: ["payment.ts", "stripe.ts", "checkout.ts"] },
        child2: { title: "Transaction Validation Agent", icon: "✅", focus: "Validating transactions and handling webhooks", files: ["webhook.ts", "validation.ts", "refund.ts"] }
    },
    "Database Schema Agent": {
        child1: { title: "Schema Design Agent", icon: "📐", focus: "Designing database schema and relationships", files: ["schema.sql", "models/*.ts"] },
        child2: { title: "Migration Agent", icon: "🔄", focus: "Managing database migrations and versioning", files: ["migrations/*.sql", "migrate.ts"] }
    }
};

function handleMitosis() {
    // Get currently selected agent
    let targetAgent = null;
    
    if (currentView === 'focus') {
        const activeAgents = contextCells.filter(c => !c.deprecated);
        targetAgent = activeAgents[currentContextIndex];
    } else if (selectedContextId) {
        targetAgent = contextCells.find(c => c.id === selectedContextId && !c.deprecated);
    }
    
    // Check if agent is selected
    if (!targetAgent) {
        showToast('⚠️ No agent selected. Select an agent first.');
        return;
    }
    
    // Check if agent is unhealthy enough to split
    if (targetAgent.status !== 'dying' && targetAgent.status !== 'aging') {
        showToast('⚠️ Select an aging or dying agent to split. Healthy agents don\'t need mitosis.');
        return;
    }
    
    // Check if this agent has already been split
    const mapping = SPLIT_MAPPINGS[targetAgent.title];
    if (mapping) {
        const child1Exists = contextCells.find(c => c.title === mapping.child1.title && !c.deprecated);
        const child2Exists = contextCells.find(c => c.title === mapping.child2.title && !c.deprecated);
        
        if (child1Exists || child2Exists) {
            showToast('⚠️ Specialized agents already exist. This agent has already been split.');
            if (child1Exists) selectedContextId = child1Exists.id;
            renderCurrentView();
            return;
        }
    }
    
    // Perform mitosis animation
    const overlay = document.getElementById('mitosis-overlay');
    overlay.classList.add('active');
    
    mitosisCount++;
    
    setTimeout(() => {
        overlay.classList.remove('active');
        
        // Store original status before deprecation
        const originalStatus = targetAgent.status;
        
        // Mark parent as deprecated (not deleted yet)
        targetAgent.deprecated = true;
        targetAgent.status = 'deprecated';
        targetAgent.originalStatus = originalStatus;
        
        const [newAgent1, newAgent2] = performMitosis(targetAgent);
        
        // Add to mitosis history
        mitosisHistory.push({
            timestamp: new Date().toISOString(),
            parentId: targetAgent.id,
            parentTitle: targetAgent.title,
            child1Id: newAgent1.id,
            child1Title: newAgent1.title,
            child2Id: newAgent2.id,
            child2Title: newAgent2.title,
            reason: `${targetAgent.errors} errors, ${targetAgent.conversationCount} messages, ${targetAgent.risks.length} risks`,
            status: 'deprecated'
        });
        
        showToast(`🧬 Mitosis complete! ${targetAgent.title} → ${newAgent1.title} + ${newAgent2.title}`);
        
        // Select first new agent
        if (currentView === 'focus') {
            const activeAfterMitosis = contextCells.filter(c => !c.deprecated);
            currentContextIndex = activeAfterMitosis.findIndex(c => c.id === newAgent1.id);
        } else {
            selectedContextId = newAgent1.id;
        }
        
        renderCurrentView();
        updateDashboard();
        updateBobRecommendation();
    }, 2000);
}

function restoreAgent(parentId) {
    const agent = contextCells.find(c => c.id === parentId);
    if (!agent) {
        showToast('⚠️ Agent not found');
        return;
    }
    
    // Restore from deprecated status
    agent.deprecated = false;
    agent.status = agent.originalStatus || 'aging';
    
    // Update history
    const historyEntry = mitosisHistory.find(h => h.parentId === parentId);
    if (historyEntry) {
        historyEntry.status = 'restored';
    }
    
    renderCurrentView();
    updateDashboard();
    updateBobRecommendation();
    
    showToast(`✅ ${agent.title} restored from mitosis history`);
}

function performMitosis(parentAgent) {
    const offset = 250;
    const pos1 = { x: parentAgent.position.x + offset, y: parentAgent.position.y - 100 };
    const pos2 = { x: parentAgent.position.x + offset, y: parentAgent.position.y + 150 };
    
    // Check if there's a specialized mapping for this agent
    const mapping = SPLIT_MAPPINGS[parentAgent.title];
    
    let newAgent1, newAgent2;
    
    if (mapping) {
        // Use specialized mapping
        newAgent1 = {
            id: Date.now(),
            title: mapping.child1.title,
            icon: mapping.child1.icon,
            status: "newborn",
            health: 100,
            age: "0m",
            ageMinutes: 0,
            errors: 0,
            conversationCount: 0,
            files: mapping.child1.files,
            focus: mapping.child1.focus,
            risks: [],
            recommendation: `Fresh agent from mitosis of ${parentAgent.title}. Context memory is clean. Establish focused patterns.`,
            relatedTo: [parentAgent.id],
            position: pos1,
            contextMemory: {
                assumptions: [],
                decisions: [],
                constraints: [],
                staleFacts: []
            },
            conversation: []
        };
        
        newAgent2 = {
            id: Date.now() + 1,
            title: mapping.child2.title,
            icon: mapping.child2.icon,
            status: "newborn",
            health: 100,
            age: "0m",
            ageMinutes: 0,
            errors: 0,
            conversationCount: 0,
            files: mapping.child2.files,
            focus: mapping.child2.focus,
            risks: [],
            recommendation: `Fresh agent from mitosis of ${parentAgent.title}. Clean context. Implement specialized functionality.`,
            relatedTo: [parentAgent.id],
            position: pos2,
            contextMemory: {
                assumptions: [],
                decisions: [],
                constraints: [],
                staleFacts: []
            },
            conversation: []
        };
    } else {
        // Generic split for unmapped agents
        const halfFiles = Math.ceil(parentAgent.files.length / 2);
        const baseName = parentAgent.title.replace(' Agent', '');
        
        newAgent1 = {
            id: Date.now(),
            title: `${baseName} - Core Agent`,
            icon: "✨",
            status: "newborn",
            health: 100,
            age: "0m",
            ageMinutes: 0,
            errors: 0,
            conversationCount: 0,
            files: parentAgent.files.slice(0, halfFiles),
            focus: `Core functionality from ${baseName}`,
            risks: [],
            recommendation: "Fresh agent from mitosis. Clean context memory. Establish focused patterns.",
            relatedTo: [parentAgent.id],
            position: pos1,
            contextMemory: {
                assumptions: [],
                decisions: [],
                constraints: [],
                staleFacts: []
            },
            conversation: []
        };
        
        newAgent2 = {
            id: Date.now() + 1,
            title: `${baseName} - Utils Agent`,
            icon: "🔧",
            status: "newborn",
            health: 100,
            age: "0m",
            ageMinutes: 0,
            errors: 0,
            conversationCount: 0,
            files: parentAgent.files.slice(halfFiles),
            focus: `Utilities and supporting features from ${baseName}`,
            risks: [],
            recommendation: "Fresh agent from mitosis. Clean conversation. Implement supporting features.",
            relatedTo: [parentAgent.id],
            position: pos2,
            contextMemory: {
                assumptions: [],
                decisions: [],
                constraints: [],
                staleFacts: []
            },
            conversation: []
        };
    }
    
    contextCells.push(newAgent1, newAgent2);
    return [newAgent1, newAgent2];
}

// Made with Bob
