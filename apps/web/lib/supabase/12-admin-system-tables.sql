-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 12: Admin & System Tables
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive admin user management with role-based permissions
CREATE TABLE admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Authentication
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT,
    auth_provider TEXT DEFAULT 'email' CHECK (auth_provider IN ('email', 'google', 'microsoft', 'saml')),
    auth_provider_id TEXT,

    -- Personal Information
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    display_name TEXT,
    phone TEXT,
    profile_image_url TEXT,

    -- Role and Permissions
    role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('super_admin', 'admin', 'manager', 'editor', 'viewer', 'technician', 'sales', 'support')),
    department TEXT CHECK (department IN ('management', 'sales', 'technical', 'marketing', 'customer_service', 'finance', 'operations')),
    job_title TEXT,

    -- Granular Permissions
    permissions JSONB DEFAULT '{}',
    permission_groups TEXT[] DEFAULT '{}',
    access_level INTEGER DEFAULT 1 CHECK (access_level >= 1 AND access_level <= 10),

    -- Security Settings
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret TEXT,
    backup_codes TEXT[] DEFAULT '{}',
    force_password_change BOOLEAN DEFAULT FALSE,
    password_expires_at TIMESTAMP WITH TIME ZONE,

    -- Account Status
    is_active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE,
    account_locked BOOLEAN DEFAULT FALSE,
    locked_until TIMESTAMP WITH TIME ZONE,
    failed_login_attempts INTEGER DEFAULT 0,

    -- Activity Tracking
    last_login TIMESTAMP WITH TIME ZONE,
    last_activity TIMESTAMP WITH TIME ZONE,
    login_count INTEGER DEFAULT 0,
    current_session_id TEXT,

    -- Contact and Emergency Information
    emergency_contact TEXT,
    emergency_phone TEXT,
    manager_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,

    -- Employment Information
    employee_id TEXT UNIQUE,
    hire_date DATE,
    employment_status TEXT DEFAULT 'active' CHECK (employment_status IN ('active', 'inactive', 'terminated', 'on_leave')),
    salary_range TEXT,

    -- System Configuration
    timezone TEXT DEFAULT 'UTC',
    language TEXT DEFAULT 'en',
    date_format TEXT DEFAULT 'MM/DD/YYYY',
    theme_preference TEXT DEFAULT 'light' CHECK (theme_preference IN ('light', 'dark', 'auto')),

    -- Notification Preferences
    email_notifications BOOLEAN DEFAULT TRUE,
    sms_notifications BOOLEAN DEFAULT FALSE,
    desktop_notifications BOOLEAN DEFAULT TRUE,
    notification_frequency TEXT DEFAULT 'immediate' CHECK (notification_frequency IN ('immediate', 'hourly', 'daily', 'weekly')),

    -- API Access
    api_access_enabled BOOLEAN DEFAULT FALSE,
    api_key_hash TEXT,
    api_rate_limit INTEGER DEFAULT 1000,
    api_last_used TIMESTAMP WITH TIME ZONE,

    -- Audit Fields
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    updated_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    notes TEXT,

    -- Performance Metrics
    tasks_completed INTEGER DEFAULT 0,
    performance_rating DECIMAL(3,2) DEFAULT 0.00,
    customer_satisfaction_score DECIMAL(3,2) DEFAULT 0.00
);

-- Admin teams and hierarchical organization
CREATE TABLE admin_teams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Team Information
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    team_type TEXT CHECK (team_type IN ('department', 'project', 'function', 'location')),

    -- Hierarchy
    parent_team_id UUID REFERENCES admin_teams(id) ON DELETE SET NULL,
    level INTEGER DEFAULT 0,

    -- Leadership
    team_lead_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    backup_lead_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,

    -- Contact Information
    team_email TEXT,
    team_phone TEXT,
    office_location TEXT,

    -- Permissions and Access
    team_permissions JSONB DEFAULT '{}',
    shared_resources TEXT[] DEFAULT '{}',

    -- Performance Metrics
    member_count INTEGER DEFAULT 0,
    active_projects INTEGER DEFAULT 0,
    team_performance_score DECIMAL(3,2) DEFAULT 0.00,

    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL
);

-- Team membership mapping
CREATE TABLE admin_team_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    team_id UUID NOT NULL REFERENCES admin_teams(id) ON DELETE CASCADE,
    admin_user_id UUID NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,

    -- Membership Details
    role_in_team TEXT DEFAULT 'member' CHECK (role_in_team IN ('lead', 'co_lead', 'member', 'contributor')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT TRUE,

    -- Permissions within team
    team_permissions TEXT[] DEFAULT '{}',

    UNIQUE(team_id, admin_user_id)
);

-- Automated task and business process management
CREATE TABLE automated_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Task Identification
    task_name TEXT NOT NULL,
    task_type TEXT NOT NULL CHECK (task_type IN ('email_automation', 'data_sync', 'report_generation', 'maintenance', 'ai_operation', 'backup', 'monitoring', 'notification')),
    description TEXT,

    -- Scheduling
    schedule_type TEXT DEFAULT 'cron' CHECK (schedule_type IN ('cron', 'interval', 'event_trigger', 'manual')),
    cron_expression TEXT,
    interval_minutes INTEGER,
    timezone TEXT DEFAULT 'UTC',

    -- Status and Execution
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'disabled', 'error', 'completed')),
    last_run_at TIMESTAMP WITH TIME ZONE,
    next_run_at TIMESTAMP WITH TIME ZONE,
    run_count INTEGER DEFAULT 0,
    success_count INTEGER DEFAULT 0,
    failure_count INTEGER DEFAULT 0,

    -- Configuration
    configuration JSONB DEFAULT '{}',
    input_parameters JSONB DEFAULT '{}',
    environment_variables JSONB DEFAULT '{}',

    -- Error Handling
    retry_count INTEGER DEFAULT 3,
    retry_delay_minutes INTEGER DEFAULT 5,
    max_runtime_minutes INTEGER DEFAULT 60,
    timeout_action TEXT DEFAULT 'fail' CHECK (timeout_action IN ('fail', 'retry', 'ignore')),

    -- Dependencies
    depends_on_tasks UUID[] DEFAULT '{}',
    blocks_tasks UUID[] DEFAULT '{}',

    -- Monitoring and Alerts
    monitor_performance BOOLEAN DEFAULT TRUE,
    alert_on_failure BOOLEAN DEFAULT TRUE,
    alert_recipients TEXT[] DEFAULT '{}',
    performance_threshold_ms INTEGER DEFAULT 30000,

    -- Results and Logging
    last_result JSONB DEFAULT '{}',
    last_error_message TEXT,
    last_duration_ms INTEGER,
    avg_duration_ms INTEGER DEFAULT 0,

    -- Business Impact
    business_critical BOOLEAN DEFAULT FALSE,
    estimated_savings_per_run DECIMAL(10,2) DEFAULT 0.00,
    automation_roi DECIMAL(10,4) DEFAULT 0.0000,

    -- Ownership and Maintenance
    owner_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    last_modified_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,

    -- Documentation
    documentation_url TEXT,
    runbook_url TEXT,
    troubleshooting_guide TEXT
);

-- Task execution history and logging
CREATE TABLE automated_task_executions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID NOT NULL REFERENCES automated_tasks(id) ON DELETE CASCADE,
    execution_id TEXT UNIQUE NOT NULL, -- For tracking across systems

    -- Execution Details
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    duration_ms INTEGER,
    status TEXT NOT NULL CHECK (status IN ('running', 'completed', 'failed', 'timeout', 'cancelled')),

    -- Input and Output
    input_data JSONB DEFAULT '{}',
    output_data JSONB DEFAULT '{}',
    processed_records INTEGER DEFAULT 0,

    -- Error Information
    error_message TEXT,
    error_code TEXT,
    stack_trace TEXT,

    -- Performance Metrics
    memory_usage_mb INTEGER,
    cpu_usage_percentage DECIMAL(5,2),
    network_requests INTEGER DEFAULT 0,
    database_queries INTEGER DEFAULT 0,

    -- Trigger Information
    triggered_by TEXT DEFAULT 'scheduler' CHECK (triggered_by IN ('scheduler', 'manual', 'event', 'api', 'dependency')),
    triggered_by_user_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,

    -- Environment Context
    server_instance TEXT,
    execution_environment TEXT DEFAULT 'production',
    version TEXT
);

-- System notifications for admins
CREATE TABLE admin_notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Recipient Information
    admin_user_id UUID REFERENCES admin_users(id) ON DELETE CASCADE,
    team_id UUID REFERENCES admin_teams(id) ON DELETE SET NULL,

    -- Notification Content
    type TEXT NOT NULL CHECK (type IN ('system_alert', 'task_failure', 'security', 'performance', 'business_metric', 'user_action', 'maintenance')),
    severity TEXT DEFAULT 'info' CHECK (severity IN ('critical', 'high', 'medium', 'low', 'info')),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    details JSONB DEFAULT '{}',

    -- Context and Source
    source_system TEXT,
    source_reference_id TEXT,
    related_entity_type TEXT,
    related_entity_id UUID,

    -- Action Required
    action_required BOOLEAN DEFAULT FALSE,
    action_url TEXT,
    action_label TEXT,
    action_deadline TIMESTAMP WITH TIME ZONE,

    -- Status Tracking
    read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP WITH TIME ZONE,
    acknowledged BOOLEAN DEFAULT FALSE,
    acknowledged_at TIMESTAMP WITH TIME ZONE,
    resolved BOOLEAN DEFAULT FALSE,
    resolved_at TIMESTAMP WITH TIME ZONE,

    -- Escalation
    escalated BOOLEAN DEFAULT FALSE,
    escalated_to UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    escalated_at TIMESTAMP WITH TIME ZONE,

    -- Expiration
    expires_at TIMESTAMP WITH TIME ZONE,
    auto_resolve BOOLEAN DEFAULT FALSE,

    -- Analytics
    click_count INTEGER DEFAULT 0,
    last_clicked_at TIMESTAMP WITH TIME ZONE
);

-- System health monitoring and alerts
CREATE TABLE system_health_checks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    check_time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- System Components
    database_status TEXT DEFAULT 'healthy' CHECK (database_status IN ('healthy', 'warning', 'critical', 'down')),
    database_response_time_ms INTEGER DEFAULT 0,
    database_connections_active INTEGER DEFAULT 0,
    database_connections_max INTEGER DEFAULT 100,

    -- Application Health
    api_status TEXT DEFAULT 'healthy' CHECK (api_status IN ('healthy', 'warning', 'critical', 'down')),
    api_response_time_ms INTEGER DEFAULT 0,
    api_error_rate DECIMAL(5,4) DEFAULT 0.0000,
    api_requests_per_minute INTEGER DEFAULT 0,

    -- Infrastructure
    server_cpu_usage DECIMAL(5,2) DEFAULT 0.00,
    server_memory_usage DECIMAL(5,2) DEFAULT 0.00,
    server_disk_usage DECIMAL(5,2) DEFAULT 0.00,
    server_load_average DECIMAL(5,2) DEFAULT 0.00,

    -- External Services
    email_service_status TEXT DEFAULT 'healthy' CHECK (email_service_status IN ('healthy', 'warning', 'critical', 'down')),
    sms_service_status TEXT DEFAULT 'healthy' CHECK (sms_service_status IN ('healthy', 'warning', 'critical', 'down')),
    payment_gateway_status TEXT DEFAULT 'healthy' CHECK (payment_gateway_status IN ('healthy', 'warning', 'critical', 'down')),

    -- AI Services
    ai_service_status TEXT DEFAULT 'healthy' CHECK (ai_service_status IN ('healthy', 'warning', 'critical', 'down')),
    ai_response_time_ms INTEGER DEFAULT 0,
    ai_quota_usage_percentage DECIMAL(5,2) DEFAULT 0.00,

    -- Business Metrics
    active_users_count INTEGER DEFAULT 0,
    orders_per_hour INTEGER DEFAULT 0,
    revenue_per_hour DECIMAL(10,2) DEFAULT 0.00,
    error_count_last_hour INTEGER DEFAULT 0,

    -- Overall Health Score
    overall_health_score DECIMAL(3,2) DEFAULT 1.00 CHECK (overall_health_score >= 0.00 AND overall_health_score <= 1.00),
    alerts_triggered TEXT[] DEFAULT '{}',
    status_summary TEXT
);

-- Audit trail for all administrative actions
CREATE TABLE admin_audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Actor Information
    admin_user_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    session_id TEXT,
    ip_address INET,
    user_agent TEXT,

    -- Action Details
    action_type TEXT NOT NULL,
    action_description TEXT NOT NULL,
    resource_type TEXT,
    resource_id TEXT,
    resource_name TEXT,

    -- Before and After State
    before_state JSONB DEFAULT '{}',
    after_state JSONB DEFAULT '{}',
    changes_summary TEXT,

    -- Context
    request_method TEXT,
    request_url TEXT,
    request_payload JSONB DEFAULT '{}',
    response_status INTEGER,

    -- Impact Assessment
    risk_level TEXT DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
    business_impact TEXT,
    affected_users INTEGER DEFAULT 0,

    -- Compliance and Legal
    compliance_relevant BOOLEAN DEFAULT FALSE,
    retention_required_until DATE,
    anonymization_date DATE
);

-- Add comprehensive comments
COMMENT ON TABLE admin_users IS 'Comprehensive admin user management with role-based permissions and security features';
COMMENT ON TABLE admin_teams IS 'Hierarchical team organization with shared permissions and resources';
COMMENT ON TABLE admin_team_members IS 'Team membership mapping with role-specific permissions';
COMMENT ON TABLE automated_tasks IS 'Business process automation with comprehensive monitoring and error handling';
COMMENT ON TABLE automated_task_executions IS 'Detailed execution history and performance tracking for automated tasks';
COMMENT ON TABLE admin_notifications IS 'Admin notification system with severity levels and action tracking';
COMMENT ON TABLE system_health_checks IS 'System health monitoring with comprehensive metrics and alerting';
COMMENT ON TABLE admin_audit_log IS 'Comprehensive audit trail for all administrative actions and changes';

-- Create essential indexes for performance
CREATE INDEX idx_admin_users_email ON admin_users(email) WHERE is_active = TRUE;
CREATE INDEX idx_admin_users_role ON admin_users(role, department) WHERE is_active = TRUE;
CREATE INDEX idx_admin_users_active ON admin_users(is_active, last_activity DESC);
CREATE INDEX idx_admin_users_manager ON admin_users(manager_id) WHERE manager_id IS NOT NULL;

CREATE INDEX idx_admin_teams_parent ON admin_teams(parent_team_id) WHERE parent_team_id IS NOT NULL;
CREATE INDEX idx_admin_teams_lead ON admin_teams(team_lead_id) WHERE team_lead_id IS NOT NULL;
CREATE INDEX idx_admin_teams_active ON admin_teams(is_active) WHERE is_active = TRUE;

CREATE INDEX idx_admin_team_members_team ON admin_team_members(team_id, is_active);
CREATE INDEX idx_admin_team_members_user ON admin_team_members(admin_user_id, is_active);

CREATE INDEX idx_automated_tasks_status ON automated_tasks(status, next_run_at);
CREATE INDEX idx_automated_tasks_type ON automated_tasks(task_type, status);
CREATE INDEX idx_automated_tasks_next_run ON automated_tasks(next_run_at) WHERE status = 'active';
CREATE INDEX idx_automated_tasks_owner ON automated_tasks(owner_id) WHERE owner_id IS NOT NULL;

CREATE INDEX idx_automated_task_executions_task ON automated_task_executions(task_id, started_at DESC);
CREATE INDEX idx_automated_task_executions_status ON automated_task_executions(status, started_at DESC);
CREATE INDEX idx_automated_task_executions_performance ON automated_task_executions(duration_ms DESC, started_at DESC);

CREATE INDEX idx_admin_notifications_user ON admin_notifications(admin_user_id, created_at DESC);
CREATE INDEX idx_admin_notifications_unread ON admin_notifications(admin_user_id, read, created_at DESC) WHERE read = FALSE;
CREATE INDEX idx_admin_notifications_severity ON admin_notifications(severity, created_at DESC);
CREATE INDEX idx_admin_notifications_action ON admin_notifications(action_required, action_deadline) WHERE action_required = TRUE;

CREATE INDEX idx_system_health_checks_time ON system_health_checks(check_time DESC);
CREATE INDEX idx_system_health_checks_status ON system_health_checks(overall_health_score, check_time DESC);

CREATE INDEX idx_admin_audit_log_user ON admin_audit_log(admin_user_id, created_at DESC);
CREATE INDEX idx_admin_audit_log_action ON admin_audit_log(action_type, created_at DESC);
CREATE INDEX idx_admin_audit_log_resource ON admin_audit_log(resource_type, resource_id, created_at DESC);
CREATE INDEX idx_admin_audit_log_risk ON admin_audit_log(risk_level, created_at DESC);

-- Add updated_at triggers
CREATE TRIGGER update_admin_users_updated_at
    BEFORE UPDATE ON admin_users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_teams_updated_at
    BEFORE UPDATE ON admin_teams
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_automated_tasks_updated_at
    BEFORE UPDATE ON automated_tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_notifications_updated_at
    BEFORE UPDATE ON admin_notifications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();