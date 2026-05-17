// ============================================
// AI Agent Instance Data
// ============================================

let contextCells = [
    {
        id: 1,
        title: "API Development Agent",
        icon: "🔧",
        status: "healthy",
        health: 95,
        age: "2h",
        ageMinutes: 120,
        errors: 0,
        conversationCount: 24,
        files: ["api.ts", "routes.ts", "middleware.ts", "auth.ts"],
        focus: "Building REST API endpoints with JWT authentication and rate limiting",
        risks: [],
        recommendation: "Agent context is clean and focused. Conversation flow is productive.",
        relatedTo: [5],
        position: { x: 300, y: 200 },
        contextMemory: {
            assumptions: ["Using Express.js framework", "JWT tokens expire in 24h", "PostgreSQL for user storage", "Redis for session cache"],
            decisions: ["Implemented rate limiting at 100 req/min", "Using bcrypt for password hashing", "API versioning with /v1/ prefix", "Standardized error responses with RFC 7807"],
            constraints: ["Must support OAuth2", "API versioning required", "Response time < 200ms", "Backward compatibility with mobile app v2.1"],
            staleFacts: []
        },
        conversation: [
            { role: "engineer", message: "Implement JWT authentication for the API" },
            { role: "agent", message: "I'll create a secure JWT implementation with refresh tokens. Setting expiry to 24h and using RS256 algorithm." },
            { role: "decision", message: "✓ Decision: JWT expiry set to 24 hours with RS256 signing" },
            { role: "engineer", message: "Add rate limiting to prevent abuse" },
            { role: "agent", message: "Implementing rate limiting middleware with 100 requests per minute per IP. Using Redis for distributed tracking." },
            { role: "test", message: "✓ All 12 API endpoint tests passing" }
        ]
    },
    {
        id: 2,
        title: "Database Schema Agent",
        icon: "🗄️",
        status: "aging",
        health: 65,
        age: "8h",
        ageMinutes: 480,
        errors: 3,
        conversationCount: 47,
        files: ["schema.sql", "migrations/001_users.sql", "migrations/002_posts.sql", "migrations/003_comments.sql"],
        focus: "Managing schema migrations and data modeling with foreign key relationships",
        risks: [
            "Conversation contains conflicting migration strategies",
            "Multiple schema versions discussed without clear resolution",
            "Agent context becoming overloaded with historical decisions"
        ],
        recommendation: "Agent conversation is getting long. Consider splitting into Schema Design Agent and Migration Management Agent.",
        relatedTo: [1],
        position: { x: 700, y: 200 },
        contextMemory: {
            assumptions: ["PostgreSQL 14+", "Using Prisma ORM"],
            decisions: ["Soft deletes for user data", "UUID primary keys", "Cascading deletes on relationships"],
            constraints: ["Zero-downtime migrations required", "Must maintain backward compatibility"],
            staleFacts: ["Initial plan to use integer IDs (changed to UUID)", "Considered MongoDB (rejected)"]
        },
        conversation: [
            { role: "engineer", message: "Should we use soft deletes for user accounts?" },
            { role: "agent", message: "Yes, implementing soft deletes with deleted_at timestamp for compliance and data recovery." },
            { role: "decision", message: "✓ Decision: Soft deletes implemented for user table" },
            { role: "engineer", message: "Migration 003 is failing in production" },
            { role: "agent", message: "The foreign key constraint needs adjustment. I'll create a rollback-safe migration." },
            { role: "test", message: "⚠️ Migration rollback test failed - data integrity issue" },
            { role: "engineer", message: "We need to handle the cascade deletes differently" },
            { role: "agent", message: "I'll update the foreign key to use ON DELETE SET NULL instead of CASCADE." },
            { role: "bob", message: "⚠️ This agent is accumulating conflicting migration strategies. Consider splitting schema design from migration management." }
        ]
    },
    {
        id: 3,
        title: "Legacy Refactor Agent",
        icon: "⚠️",
        status: "dying",
        health: 25,
        age: "240h",
        ageMinutes: 1440,
        errors: 12,
        conversationCount: 156,
        files: ["old-api.js", "utils-v1.js", "deprecated/auth.js", "legacy-db.js", "old-routes.js"],
        focus: "Refactoring deprecated modules with circular dependencies",
        risks: [
            "Agent context severely overloaded with contradictory decisions",
            "Conversation contains 8 conflicting implementation approaches",
            "Too many error patterns accumulated in context memory",
            "Agent performance degraded - responses becoming inconsistent",
            "Context pollution from mixing auth and gateway concerns"
        ],
        recommendation: "URGENT: This agent must split immediately. Conversation is too polluted to be productive. Split into Auth Service Agent and API Gateway Agent.",
        relatedTo: [4, 6],
        position: { x: 200, y: 600 },
        contextMemory: {
            assumptions: ["Legacy code uses callbacks", "No TypeScript", "Express 3.x"],
            decisions: ["Migrate to async/await", "Split monolith", "Rewrite auth layer", "Extract gateway logic", "Keep database layer"],
            constraints: ["Cannot break existing API contracts", "Must maintain session compatibility"],
            staleFacts: ["Planned to keep monolithic structure (rejected)", "Considered rewriting everything (too risky)", "Thought about using microservices framework (decided against)"]
        },
        conversation: [
            { role: "engineer", message: "The auth flow still fails after the refactor" },
            { role: "agent", message: "I'll reuse the old token middleware from the legacy code." },
            { role: "test", message: "❌ JWT refresh test failing in 6 cases" },
            { role: "engineer", message: "Try using the new OAuth2 library instead" },
            { role: "agent", message: "Switching to passport.js for OAuth2. Keeping old session logic." },
            { role: "test", message: "❌ Session conflicts with new OAuth flow" },
            { role: "engineer", message: "What about the API gateway pattern?" },
            { role: "agent", message: "Yes, implement gateway for routing. I'll add it to this context." },
            { role: "bob", message: "🚨 URGENT: This agent context is severely polluted. Contains 8 conflicting auth approaches and mixing gateway concerns. Split into Auth Service Agent and API Gateway Agent immediately." },
            { role: "decision", message: "✓ Decision: Separate token refresh from request routing" }
        ]
    },
    {
        id: 4,
        title: "Auth Service Agent",
        icon: "🔐",
        status: "newborn",
        health: 100,
        age: "5m",
        ageMinutes: 5,
        errors: 0,
        conversationCount: 3,
        files: ["auth/jwt.ts", "auth/oauth.ts", "auth/session.ts"],
        focus: "Building clean OAuth2 and JWT authentication service",
        risks: [],
        recommendation: "Fresh agent from mitosis. Context memory is clean and focused. Establish security patterns.",
        relatedTo: [3],
        position: { x: 600, y: 600 },
        contextMemory: {
            assumptions: ["JWT for API auth", "OAuth2 for third-party"],
            decisions: ["Using RS256 algorithm", "Refresh token rotation enabled"],
            constraints: ["Must integrate with existing user database"],
            staleFacts: []
        },
        conversation: [
            { role: "engineer", message: "Set up JWT authentication for the new service" },
            { role: "agent", message: "Implementing JWT with RS256 and refresh token rotation for security. Clean implementation without legacy dependencies." },
            { role: "decision", message: "✓ Decision: RS256 algorithm selected for JWT signing" },
            { role: "engineer", message: "Add OAuth2 support for third-party integrations" },
            { role: "agent", message: "Integrating OAuth2 with Google and GitHub providers. Using passport.js strategy pattern." },
            { role: "test", message: "✓ All 8 authentication tests passing" }
        ]
    },
    {
        id: 5,
        title: "Testing Agent",
        icon: "🧪",
        status: "healthy",
        health: 88,
        age: "4h",
        ageMinutes: 240,
        errors: 1,
        conversationCount: 31,
        files: ["tests/api.test.ts", "tests/auth.test.ts", "jest.config.js", "test-utils.ts"],
        focus: "Building comprehensive unit and integration test coverage with Jest",
        risks: ["One flaky test in auth module needs investigation"],
        recommendation: "Agent context is productive and well-organized. Fix the flaky test and continue.",
        relatedTo: [1, 4],
        position: { x: 500, y: 400 },
        contextMemory: {
            assumptions: ["Jest as test framework", "95% coverage target"],
            decisions: ["Integration tests for critical paths", "Mock external APIs", "Parallel test execution"],
            constraints: ["Tests must run in under 2 minutes", "No database dependencies in unit tests"],
            staleFacts: []
        },
        conversation: [
            { role: "engineer", message: "Auth tests are flaky" },
            { role: "agent", message: "The timing issue is in token expiry checks. I'll add proper time mocking with jest.useFakeTimers()." },
            { role: "decision", message: "✓ Decision: Using jest.useFakeTimers() for auth tests" },
            { role: "test", message: "✓ Flaky test fixed - 100% pass rate over 50 runs" },
            { role: "engineer", message: "Add integration tests for the API endpoints" },
            { role: "agent", message: "Creating integration test suite with supertest. Mocking external services and database." },
            { role: "test", message: "✓ 23 integration tests passing, coverage at 94%" }
        ]
    },
    {
        id: 6,
        title: "API Gateway Agent",
        icon: "🌐",
        status: "newborn",
        health: 100,
        age: "5m",
        ageMinutes: 5,
        errors: 0,
        conversationCount: 2,
        files: ["gateway/routes.ts", "gateway/middleware.ts", "gateway/config.ts"],
        focus: "Implementing microservices gateway with routing and load balancing",
        risks: [],
        recommendation: "Fresh agent from mitosis. Context is clean. Implement routing patterns with clear separation of concerns.",
        relatedTo: [3],
        position: { x: 600, y: 800 },
        contextMemory: {
            assumptions: ["Kong or custom Express gateway", "Service discovery needed"],
            decisions: ["Using Express with custom middleware", "Health check endpoints required"],
            constraints: ["Must handle 1000 req/sec", "Sub-100ms latency target"],
            staleFacts: []
        },
        conversation: [
            { role: "engineer", message: "Set up API gateway routing" },
            { role: "agent", message: "Creating Express-based gateway with service routing and health checks. Implementing load balancing across service instances." },
            { role: "decision", message: "✓ Decision: Using round-robin load balancing strategy" },
            { role: "engineer", message: "Add circuit breaker for failing services" },
            { role: "agent", message: "Implementing circuit breaker pattern with 5-second timeout and 3-failure threshold." },
            { role: "test", message: "✓ Gateway routing tests passing, latency under 50ms" }
        ]
    },
    {
        id: 7,
        title: "Dependency Upgrade Agent",
        icon: "📦",
        status: "dying",
        health: 28,
        age: "16h",
        ageMinutes: 960,
        errors: 8,
        conversationCount: 89,
        files: ["package.json", "package-lock.json", "yarn.lock", "dependencies.md"],
        focus: "Upgrading outdated npm packages and resolving breaking changes",
        risks: [
            "Multiple failed upgrade attempts with conflicting peer dependencies",
            "Breaking changes not properly documented in conversation",
            "Agent suggested incompatible library versions 4 times",
            "Context polluted with outdated migration guides"
        ],
        recommendation: "URGENT: Agent context is severely degraded. Split into Package Upgrade Agent and Migration Guide Agent.",
        relatedTo: [1, 5],
        position: { x: 900, y: 400 },
        contextMemory: {
            assumptions: ["Using npm 8.x", "Node 16 LTS", "Semantic versioning followed"],
            decisions: ["Upgrade React to v18", "Keep lodash at v4", "Replace moment.js with date-fns", "Update TypeScript to 5.0"],
            constraints: ["Cannot break production build", "Must maintain IE11 support", "Bundle size limit 500KB"],
            staleFacts: ["Planned to use npm 7 (upgraded to 8)", "Considered keeping React 17 (rejected)", "Thought Webpack 4 was sufficient (upgraded to 5)"]
        },
        conversation: [
            { role: "engineer", message: "Upgrade React from 17 to 18" },
            { role: "agent", message: "Upgrading React to 18.2.0. This requires updating react-dom and testing for breaking changes in concurrent features." },
            { role: "test", message: "❌ 12 component tests failing due to ReactDOM.render deprecation" },
            { role: "engineer", message: "Fix the ReactDOM issues" },
            { role: "agent", message: "Replacing ReactDOM.render with createRoot. Updating all test files." },
            { role: "test", message: "❌ Still 6 tests failing - async rendering timing issues" },
            { role: "engineer", message: "What about the peer dependency warnings?" },
            { role: "agent", message: "Installing compatible versions of @testing-library/react and jest." },
            { role: "test", message: "⚠️ Peer dependency conflict: react-router-dom requires React ^17.0.0" },
            { role: "bob", message: "⚠️ This agent has accumulated 8 failed upgrade attempts. Context is polluted with conflicting version requirements. Consider splitting upgrade strategy from migration execution." }
        ]
    },
    {
        id: 8,
        title: "Payment Bug Agent",
        icon: "💳",
        status: "dying",
        health: 22,
        age: "310h",
        ageMinutes: 720,
        errors: 11,
        conversationCount: 67,
        files: ["payment.ts", "stripe.ts", "webhook.ts", "refund.ts"],
        focus: "Fixing critical payment processing bug affecting production transactions",
        risks: [
            "Agent suggested 5 different root causes without resolution",
            "Conversation contains contradictory debugging approaches",
            "Critical production bug still unresolved after 12 hours",
            "Context memory polluted with false assumptions about Stripe API"
        ],
        recommendation: "CRITICAL: Split immediately into Payment Debug Agent and Stripe Integration Agent. Current context is blocking production fix.",
        relatedTo: [1],
        position: { x: 200, y: 800 },
        contextMemory: {
            assumptions: ["Stripe API v2023-10-16", "Webhook signature validation working", "Idempotency keys implemented"],
            decisions: ["Use Stripe Checkout for payments", "Implement webhook retry logic", "Store payment intent IDs", "Add transaction logging"],
            constraints: ["PCI compliance required", "Must handle 1000 transactions/hour", "Zero data loss tolerance"],
            staleFacts: ["Assumed webhook was the issue (it wasn't)", "Thought idempotency was broken (it's working)", "Believed database timeout was cause (unrelated)"]
        },
        conversation: [
            { role: "engineer", message: "Customers reporting failed payments but money was charged" },
            { role: "agent", message: "This looks like a webhook timing issue. I'll add retry logic to the webhook handler." },
            { role: "test", message: "❌ Webhook retry didn't fix the issue - still seeing duplicate charges" },
            { role: "engineer", message: "Check the idempotency keys" },
            { role: "agent", message: "Idempotency keys are being generated correctly. The issue might be in the database transaction." },
            { role: "test", message: "❌ Database transactions are atomic - not the root cause" },
            { role: "engineer", message: "What about the Stripe API version?" },
            { role: "agent", message: "We're on the latest API version. Let me check the payment intent status handling." },
            { role: "test", message: "❌ Found the bug: payment_intent.succeeded event processed before charge.succeeded, causing race condition" },
            { role: "bob", message: "🚨 CRITICAL: This agent has been debugging for 12 hours with 5 false leads. Context is too polluted to find the solution efficiently. Split into focused debugging agent." }
        ]
    },
    {
        id: 9,
        title: "Mobile Build Agent",
        icon: "📱",
        status: "aging",
        health: 45,
        age: "10h",
        ageMinutes: 600,
        errors: 6,
        conversationCount: 52,
        files: ["ios/Podfile", "android/build.gradle", "metro.config.js", "app.json"],
        focus: "Fixing React Native build failures on iOS and Android platforms",
        risks: [
            "Platform-specific issues mixed in same conversation",
            "iOS and Android solutions conflicting with each other",
            "Build configuration changes not properly tracked"
        ],
        recommendation: "Split into iOS Build Agent and Android Build Agent for platform-specific focus.",
        relatedTo: [1],
        position: { x: 600, y: 800 },
        contextMemory: {
            assumptions: ["React Native 0.72", "Xcode 14.3", "Android SDK 33", "CocoaPods 1.12"],
            decisions: ["Use Hermes engine", "Enable new architecture", "Upgrade to Gradle 8", "Update minimum iOS to 13.0"],
            constraints: ["Must support iOS 13+", "Android API 24+", "App size under 50MB"],
            staleFacts: ["Planned to keep old architecture (switched to new)", "Considered dropping iOS 12 support (already done)"]
        },
        conversation: [
            { role: "engineer", message: "iOS build failing with CocoaPods error" },
            { role: "agent", message: "Running pod install and updating Podfile.lock. This should resolve the dependency issue." },
            { role: "test", message: "✓ iOS build successful" },
            { role: "engineer", message: "Now Android build is failing with Gradle error" },
            { role: "agent", message: "Updating Gradle to version 8 and syncing dependencies." },
            { role: "test", message: "❌ Android build failed - incompatible Kotlin version" },
            { role: "engineer", message: "Fix the Kotlin version" },
            { role: "agent", message: "Updating Kotlin to 1.8.0 to match Gradle 8 requirements." },
            { role: "test", message: "⚠️ Android build works but iOS build now broken due to Podfile changes" },
            { role: "bob", message: "⚠️ Platform-specific issues are interfering with each other. Consider splitting into iOS and Android focused agents." }
        ]
    },
    {
        id: 10,
        title: "Test Failure Agent",
        icon: "🧪",
        status: "aging",
        health: 38,
        age: "14h",
        ageMinutes: 840,
        errors: 9,
        conversationCount: 78,
        files: ["tests/integration.test.ts", "tests/e2e.test.ts", "jest.config.js", "cypress.config.ts"],
        focus: "Debugging flaky integration tests and fixing test infrastructure",
        risks: [
            "Mixing unit test, integration test, and E2E test issues in same context",
            "Test infrastructure changes conflicting with test fixes",
            "Agent suggested disabling tests instead of fixing root cause"
        ],
        recommendation: "Split into Test Infrastructure Agent and Test Debugging Agent to separate concerns.",
        relatedTo: [5],
        position: { x: 900, y: 600 },
        contextMemory: {
            assumptions: ["Jest 29.x", "Cypress 12.x", "Tests run in parallel", "CI timeout 10 minutes"],
            decisions: ["Use jest.useFakeTimers for time-dependent tests", "Implement test retry logic", "Add test isolation", "Mock external APIs"],
            constraints: ["All tests must pass in CI", "Test suite under 5 minutes", "95% code coverage required"],
            staleFacts: ["Thought parallel execution was the issue (it wasn't)", "Assumed database cleanup was broken (working correctly)", "Believed CI environment was different (same as local)"]
        },
        conversation: [
            { role: "engineer", message: "Integration tests are flaky - passing locally but failing in CI" },
            { role: "agent", message: "This is likely a timing issue. I'll add wait statements and increase timeouts." },
            { role: "test", message: "❌ Tests still flaky - 3 out of 10 runs fail" },
            { role: "engineer", message: "Check if it's a database state issue" },
            { role: "agent", message: "Adding proper database cleanup between tests and ensuring test isolation." },
            { role: "test", message: "⚠️ Tests more stable but still occasional failures in auth tests" },
            { role: "engineer", message: "What about the E2E tests?" },
            { role: "agent", message: "E2E tests are also flaky. I'll increase Cypress timeouts and add retry logic." },
            { role: "test", message: "❌ E2E tests now timeout more often due to increased wait times" },
            { role: "bob", message: "⚠️ This agent is mixing test infrastructure issues with test debugging. Context is becoming overloaded. Consider splitting responsibilities." }
        ]
    }
];

// Made with Bob
