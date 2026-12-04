export interface CurriculumLevel {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  topics: CurriculumTopic[];
}

export interface CurriculumTopic {
  id: string;
  slug: string;
  title: string;
  description: string;
  estimatedTime: string;
  difficulty: 'easy' | 'medium' | 'hard';
  prerequisites: string[];
  objectives: string[];
  tags: string[];
  labId?: string;
  quizId?: string;
  certification?: 'none' | 'associate' | 'professional' | 'specialist';
}

export const curriculum: CurriculumLevel[] = [
  {
    id: 'level-1',
    name: 'Level 1: BASIS Foundations',
    description: 'Core concepts, navigation, and basic system administration',
    color: 'emerald',
    icon: '🌱',
    topics: [
      {
        id: 'l1-01',
        slug: 'introduction-to-sap-basis',
        title: 'Introduction to SAP BASIS',
        description: 'Understanding SAP system architecture, BASIS role, and career opportunities',
        estimatedTime: '1-2 hours',
        difficulty: 'easy',
        prerequisites: [],
        objectives: [
          'Explain SAP system architecture (3-tier)',
          'Describe BASIS consultant responsibilities',
          'Identify career paths and certifications',
          'Set up learning environment'
        ],
        tags: ['architecture', 'career', 'fundamentals'],
        labId: 'lab-environment-setup',
        quizId: 'quiz-basis-fundamentals',
        certification: 'associate'
      },
      {
        id: 'l1-02',
        slug: 'sap-system-architecture',
        title: 'SAP System Architecture Deep Dive',
        description: 'Application servers, database layer, presentation layer, and communication',
        estimatedTime: '2-3 hours',
        difficulty: 'easy',
        prerequisites: ['l1-01'],
        objectives: [
          'Detail ABAP and Java stack architecture',
          'Explain work processes types (DIA, BTC, UPD, ENQ, SPO, MSG)',
          'Understand memory management (Paging, Roll, Extended)',
          'Describe RFC and HTTP communication'
        ],
        tags: ['architecture', 'work-processes', 'memory', 'rfc'],
        labId: 'lab-system-architecture',
        quizId: 'quiz-system-architecture',
        certification: 'associate'
      },
      {
        id: 'l1-03',
        slug: 'sap-gui-and-navigation',
        title: 'SAP GUI, Navigation & Transaction Codes',
        description: 'Mastering SAP GUI, favorites, transaction codes, and shortcuts',
        estimatedTime: '1-2 hours',
        difficulty: 'easy',
        prerequisites: ['l1-01'],
        objectives: [
          'Configure SAP GUI (HTML, Java, Windows)',
          'Navigate using transaction codes and menus',
          'Create favorites and variants',
          'Use keyboard shortcuts efficiently'
        ],
        tags: ['sap-gui', 'navigation', 't-codes', 'productivity'],
        // labId: 'lab-sap-gui-navigation'  // REMOVED - no lab data,
        // quizId: 'quiz-sap-gui'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l1-04',
        slug: 'client-administration',
        title: 'Client Administration & Management',
        description: 'Client concept, client copy, client export/import, and client tools',
        estimatedTime: '2-3 hours',
        difficulty: 'easy',
        prerequisites: ['l1-02'],
        objectives: [
          'Explain client concept and mandanten',
          'Perform local and remote client copy (SCC9, SCCL)',
          'Use client export/import (SCC8, SCC7)',
          'Manage client-specific data and customizing'
        ],
        tags: ['client', 'client-copy', 'scc9', 'client-export'],
        labId: 'lab-client-admin',
        // quizId: 'quiz-client-admin'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l1-05',
        slug: 'user-administration-basics',
        title: 'User Administration Fundamentals',
        description: 'User types, creation, roles, profiles, and authorization basics',
        estimatedTime: '2-3 hours',
        difficulty: 'easy',
        prerequisites: ['l1-03'],
        objectives: [
          'Create and manage users (SU01)',
          'Understand user types (Dialog, System, Communication, Service, Reference)',
          'Assign roles and profiles (PFCG)',
          'Troubleshoot logon issues'
        ],
        tags: ['users', 'su01', 'pfcg', 'authorization'],
        labId: 'lab-user-admin',
        // quizId: 'quiz-user-admin'  // REMOVED - no quiz data,
        certification: 'associate'
      },
    ]
  },
  {
    id: 'level-2',
    name: 'Level 2: System Operations',
    description: 'Daily operations, monitoring, job scheduling, and system maintenance',
    color: 'blue',
    icon: '⚙️',
    topics: [
      {
        id: 'l2-01',
        slug: 'system-start-stop',
        title: 'System Start, Stop & Restart Procedures',
        description: 'SAPSTART, SAPMMC, startsap/stopsap, and graceful shutdown',
        estimatedTime: '2-3 hours',
        difficulty: 'easy',
        prerequisites: ['l1-02'],
        objectives: [
          'Start/stop SAP systems using SAPMMC and command line',
          'Understand start profiles and instance profiles',
          'Perform graceful shutdown vs emergency stop',
          'Troubleshoot startup failures'
        ],
        tags: ['startup', 'shutdown', 'sapmmc', 'startsap', 'profiles'],
        // labId: 'lab-system-start-stop'  // REMOVED - no lab data,
        // quizId: 'quiz-system-start-stop'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l2-02',
        slug: 'operation-modes-work-processes',
        title: 'Operation Modes & Work Process Configuration',
        description: 'RZ04, work process distribution, and dynamic WP changes',
        estimatedTime: '2-3 hours',
        difficulty: 'medium',
        prerequisites: ['l1-02', 'l2-01'],
        objectives: [
          'Configure operation modes (RZ04)',
          'Distribute work processes by type',
          'Switch operation modes manually and automatically',
          'Monitor work process utilization (SM50/SM66)'
        ],
        tags: ['rz04', 'work-processes', 'operation-modes', 'sm50', 'sm66'],
        labId: 'lab-operation-modes',
        // quizId: 'quiz-operation-modes'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l2-03',
        slug: 'background-job-management',
        title: 'Background Job Management (SM36/SM37)',
        description: 'Job scheduling, monitoring, job classes, and batch input',
        estimatedTime: '2-3 hours',
        difficulty: 'easy',
        prerequisites: ['l1-02'],
        objectives: [
          'Create and schedule background jobs (SM36)',
          'Monitor and analyze job logs (SM37)',
          'Configure job classes and target servers',
          'Handle batch input sessions (SM35)'
        ],
        tags: ['sm36', 'sm37', 'background-jobs', 'batch-input', 'sm35'],
        labId: 'lab-background-jobs',
        // quizId: 'quiz-background-jobs'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l2-04',
        slug: 'spool-administration',
        title: 'Spool Administration (SP01/SP02/SPAD)',
        description: 'Output management, printers, spool requests, and TemSe',
        estimatedTime: '2-3 hours',
        difficulty: 'medium',
        prerequisites: ['l1-02'],
        objectives: [
          'Configure output devices and printers (SPAD)',
          'Manage spool requests (SP01/SP02)',
          'Understand TemSe (Temporary Sequential) storage',
          'Troubleshoot printing issues'
        ],
        tags: ['spool', 'spad', 'sp01', 'temse', 'printing'],
        // labId: 'lab-spool-admin'  // REMOVED - no lab data,
        // quizId: 'quiz-spool-admin'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l2-05',
        slug: 'system-monitoring-sm50-sm66',
        title: 'System Monitoring with SM50, SM66, ST06',
        description: 'Work process analysis, OS monitoring, and performance basics',
        estimatedTime: '2-3 hours',
        difficulty: 'medium',
        prerequisites: ['l2-02'],
        objectives: [
          'Analyze work process status in SM50/SM66',
          'Monitor OS resources with ST06 (OS Collector)',
          'Identify bottlenecks: CPU, Memory, Disk, Network',
          'Set up basic alerting'
        ],
        tags: ['monitoring', 'sm50', 'sm66', 'st06', 'performance'],
        // labId: 'lab-system-monitoring'  // REMOVED - no lab data,
        // quizId: 'quiz-system-monitoring'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l2-06',
        slug: 'log-analysis-troubleshooting',
        title: 'Log Analysis & Troubleshooting',
        description: 'Developer traces, system logs, short dumps, and error analysis',
        estimatedTime: '3-4 hours',
        difficulty: 'medium',
        prerequisites: ['l2-05'],
        objectives: [
          'Analyze developer traces (ST11)',
          'Review system log (SM21)',
          'Investigate short dumps (ST22)',
          'Use log viewer and trace tools effectively'
        ],
        tags: ['logs', 'st11', 'sm21', 'st22', 'short-dumps', 'troubleshooting'],
        // labId: 'lab-log-analysis'  // REMOVED - no lab data,
        // quizId: 'quiz-log-analysis'  // REMOVED - no quiz data,
        certification: 'associate'
      },
    ]
  },
  {
    id: 'level-3',
    name: 'Level 3: Transport & Change Management',
    description: 'Transport Management System, change requests, and landscape management',
    color: 'purple',
    icon: '📦',
    topics: [
      {
        id: 'l3-01',
        slug: 'transport-management-system',
        title: 'Transport Management System (TMS) Overview',
        description: 'STMS, transport routes, transport domain, and landscape',
        estimatedTime: '2-3 hours',
        difficulty: 'medium',
        prerequisites: ['l1-04'],
        objectives: [
          'Configure Transport Domain Controller (STMS)',
          'Define transport routes and layers',
          'Understand transport layers: DEV, QAS, PRD',
          'Manage transport groups and assignment'
        ],
        tags: ['tms', 'stms', 'transport-routes', 'landscape', 'domain'],
        // labId: 'lab-tms-setup'  // REMOVED - no lab data,
        // quizId: 'quiz-tms'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l3-02',
        slug: 'transport-request-management',
        title: 'Transport Request Management (SE01/SE09/SE10)',
        description: 'Creating, releasing, importing transports, and transport organizer',
        estimatedTime: '3-4 hours',
        difficulty: 'medium',
        prerequisites: ['l3-01'],
        objectives: [
          'Create and manage transport requests (SE01)',
          'Release tasks and requests',
          'Import transports (STMS_IMPORT)',
          'Handle transport errors and return codes'
        ],
        tags: ['se01', 'se09', 'se10', 'transport-requests', 'import'],
        // labId: 'lab-transport-requests'  // REMOVED - no lab data,
        // quizId: 'quiz-transport-requests'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l3-03',
        slug: 'change-management-charm',
        title: 'Change Management (ChaRM) & SOLMAN',
        description: 'Change requests, urgent changes, retrospectives, and SOLMAN integration',
        estimatedTime: '3-4 hours',
        difficulty: 'hard',
        prerequisites: ['l3-02'],
        objectives: [
          'Create and process change documents',
          'Manage normal vs urgent changes',
          'Configure Change Management in SOLMAN',
          'Perform retrospective changes'
        ],
        tags: ['charm', 'solman', 'change-management', 'change-documents'],
        // labId: 'lab-charm'  // REMOVED - no lab data,
        // quizId: 'quiz-charm'  // REMOVED - no quiz data,
        certification: 'professional'
      },
      {
        id: 'l3-04',
        slug: 'transport-tools-advanced',
        title: 'Advanced Transport Tools (R3trans, TP, EMS)',
        description: 'Command-line transport tools, TP parameters, and Enhanced Migration System',
        estimatedTime: '2-3 hours',
        difficulty: 'hard',
        prerequisites: ['l3-02'],
        objectives: [
          'Use R3trans for database exports/imports',
          'Master TP (Transport Program) command line',
          'Configure EMS for large transports',
          'Automate transport imports with scripts'
        ],
        tags: ['r3trans', 'tp', 'ems', 'automation', 'command-line'],
        // labId: 'lab-transport-tools'  // REMOVED - no lab data,
        // quizId: 'quiz-transport-tools'  // REMOVED - no quiz data,
        certification: 'professional'
      },
      {
        id: 'l3-05',
        slug: 'landscape-management',
        title: 'System Landscape Management',
        description: 'SLD, LMDB, system registration, and landscape visualization',
        estimatedTime: '2-3 hours',
        difficulty: 'medium',
        prerequisites: ['l3-01'],
        objectives: [
          'Configure System Landscape Directory (SLD)',
          'Register systems in Landscape Management DB (LMDB)',
          'Visualize landscape topology',
          'Integrate with SOLMAN'
        ],
        tags: ['sld', 'lmdb', 'landscape', 'system-registration'],
        // labId: 'lab-landscape-mgmt'  // REMOVED - no lab data,
        // quizId: 'quiz-landscape'  // REMOVED - no quiz data,
        certification: 'associate'
      },
    ]
  },
  {
    id: 'level-4',
    name: 'Level 4: Performance & Tuning',
    description: 'Performance analysis, memory management, SQL tuning, and optimization',
    color: 'orange',
    icon: '🚀',
    topics: [
      {
        id: 'l4-01',
        slug: 'performance-analysis-st03-st05',
        title: 'Workload Analysis (ST03/ST03N) & Performance (ST05)',
        description: 'Transaction response times, SQL trace, and workload optimization',
        estimatedTime: '3-4 hours',
        difficulty: 'medium',
        prerequisites: ['l2-05'],
        objectives: [
          'Analyze workload with ST03/ST03N',
          'Use SQL Trace (ST05) for performance analysis',
          'Identify expensive transactions and reports',
          'Understand dialog vs background performance'
        ],
        tags: ['st03', 'st03n', 'st05', 'sql-trace', 'workload'],
        labId: 'lab-workload-analysis',
        // quizId: 'quiz-workload'  // REMOVED - no quiz data,
        certification: 'professional'
      },
      {
        id: 'l4-02',
        slug: 'memory-management-buffers',
        title: 'Memory Management & Buffer Tuning',
        description: 'Shared memory, table buffers, program buffers, and ST02',
        estimatedTime: '3-4 hours',
        difficulty: 'hard',
        prerequisites: ['l1-02', 'l4-01'],
        objectives: [
          'Configure and monitor table buffers (ST02)',
          'Tune program/export/import buffers',
          'Analyze swap/roll/extended memory (ST02)',
          'Optimize memory parameters in profile'
        ],
        tags: ['memory', 'buffers', 'st02', 'table-buffer', 'swap'],
        // labId: 'lab-memory-tuning'  // REMOVED - no lab data,
        // quizId: 'quiz-memory'  // REMOVED - no quiz data,
        certification: 'professional'
      },
      {
        id: 'l4-03',
        slug: 'database-administration-basics',
        title: 'Database Administration for BASIS (HANA/Oracle/SQL Server)',
        description: 'Database monitoring, backup/recovery, and HANA-specific admin',
        estimatedTime: '4-5 hours',
        difficulty: 'hard',
        prerequisites: ['l4-01'],
        objectives: [
          'Monitor database with DBACOCKPIT (ST04)',
          'Understand HANA administration (Cockpit, Studio)',
          'Configure database backups and recovery',
          'Manage tablespaces, logs, and archive logs'
        ],
        tags: ['database', 'hana', 'oracle', 'sql-server', 'dbacockpit', 'backup'],
        // labId: 'lab-db-admin'  // REMOVED - no lab data,
        // quizId: 'quiz-db-admin'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l4-04',
        slug: 'sql-optimization-indexing',
        title: 'SQL Optimization & Indexing Strategies',
        description: 'Explain plans, missing indexes, statistics, and ABAP SQL tuning',
        estimatedTime: '3-4 hours',
        difficulty: 'hard',
        prerequisites: ['l4-01', 'l4-03'],
        objectives: [
          'Analyze SQL explain plans (ST05, DB05)',
          'Identify and create missing indexes',
          'Update database statistics',
          'Optimize ABAP OpenSQL queries'
        ],
        tags: ['sql', 'indexing', 'explain-plan', 'statistics', 'open-sql'],
        // labId: 'lab-sql-optimization'  // REMOVED - no lab data,
        // quizId: 'quiz-sql-optimization'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l4-05',
        slug: 'icm-web-dispatcher',
        title: 'ICM & Web Dispatcher Configuration',
        description: 'Internet Communication Manager, Web Dispatcher, and HTTP/S optimization',
        estimatedTime: '3-4 hours',
        difficulty: 'medium',
        prerequisites: ['l1-02'],
        objectives: [
          'Configure ICM parameters and profiles',
          'Set up SAP Web Dispatcher for load balancing',
          'Configure SSL/TLS and certificates',
          'Optimize HTTP compression and caching'
        ],
        tags: ['icm', 'web-dispatcher', 'ssl', 'http', 'load-balancing'],
        // labId: 'lab-icm-webdispatcher'  // REMOVED - no lab data,
        // quizId: 'quiz-icm'  // REMOVED - no quiz data,
        certification: 'professional'
      },
    ]
  },
  {
    id: 'level-5',
    name: 'Level 5: Security & Authorization',
    description: 'Advanced authorization, security hardening, audit, and compliance',
    color: 'red',
    icon: '🔒',
    topics: [
      {
        id: 'l5-01',
        slug: 'authorization-concepts-deep',
        title: 'Advanced Authorization Concepts',
        description: 'Authorization objects, fields, values, and complex role design',
        estimatedTime: '3-4 hours',
        difficulty: 'medium',
        prerequisites: ['l1-05'],
        objectives: [
          'Design complex roles with multiple auth objects',
          'Understand authorization field values (ACTVT, V_TCODE)',
          'Implement least privilege principle',
          'Use derived roles and composite roles'
        ],
        tags: ['authorization', 'pfcg', 'roles', 'auth-objects', 'least-privilege'],
        // labId: 'lab-advanced-auth'  // REMOVED - no lab data,
        // quizId: 'quiz-advanced-auth'  // REMOVED - no quiz data,
        certification: 'professional'
      },
      {
        id: 'l5-02',
        slug: 'security-hardening',
        title: 'System Security Hardening',
        description: 'Profile parameters, password policies, network security, and encryption',
        estimatedTime: '3-4 hours',
        difficulty: 'hard',
        prerequisites: ['l1-02', 'l5-01'],
        objectives: [
          'Configure security profile parameters (login/, sec/)',
          'Implement password policies and complexity',
          'Secure network communication (SNC, SSL)',
          'Enable encryption for data at rest and in transit'
        ],
        tags: ['security', 'hardening', 'password-policy', 'snc', 'encryption'],
        // labId: 'lab-security-hardening'  // REMOVED - no lab data,
        // quizId: 'quiz-security-hardening'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l5-03',
        slug: 'audit-logging-compliance',
        title: 'Security Audit Logging & Compliance',
        description: 'Audit classes, log analysis, GDPR, and compliance reporting',
        estimatedTime: '3-4 hours',
        difficulty: 'hard',
        prerequisites: ['l5-02'],
        objectives: [
          'Configure Security Audit Log (SM19/SM20)',
          'Define audit classes and filters',
          'Analyze audit logs for anomalies',
          'Generate compliance reports (GDPR, SOX)'
        ],
        tags: ['audit', 'sm19', 'sm20', 'compliance', 'gdpr', 'sox'],
        // labId: 'lab-audit-logging'  // REMOVED - no lab data,
        // quizId: 'quiz-audit'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l5-04',
        slug: 'single-sign-on-saml-oauth',
        title: 'Single Sign-On (SSO), SAML & OAuth',
        description: 'Kerberos, SAML 2.0, OAuth 2.0, OIDC, and Identity Providers',
        estimatedTime: '4-5 hours',
        difficulty: 'hard',
        prerequisites: ['l5-01'],
        objectives: [
          'Configure Kerberos/SPNEGO for SSO',
          'Set up SAML 2.0 with Identity Providers',
          'Implement OAuth 2.0 / OIDC for SAP Fiori',
          'Integrate with Azure AD, Okta, Ping Identity'
        ],
        tags: ['sso', 'saml', 'oauth', 'oidc', 'kerberos', 'idp', 'fiori'],
        // labId: 'lab-sso-saml'  // REMOVED - no lab data,
        // quizId: 'quiz-sso'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l5-05',
        slug: 'virus-scan-interface-vsi',
        title: 'Virus Scan Interface (VSI) & Content Security',
        description: 'VSI configuration, antivirus integration, and upload scanning',
        estimatedTime: '2-3 hours',
        difficulty: 'medium',
        prerequisites: ['l5-02'],
        objectives: [
          'Configure VSI (Virus Scan Interface)',
          'Integrate with antivirus solutions',
          'Scan uploads and HTTP content',
          'Handle infected file scenarios'
        ],
        tags: ['vsi', 'antivirus', 'content-security', 'upload-scan'],
        // labId: 'lab-vsi'  // REMOVED - no lab data,
        // quizId: 'quiz-vsi'  // REMOVED - no quiz data,
        certification: 'professional'
      },
    ]
  },
  {
    id: 'level-6',
    name: 'Level 6: High Availability & Disaster Recovery',
    description: 'HA/DR architectures, clustering, replication, and business continuity',
    color: 'indigo',
    icon: '🛡️',
    topics: [
      {
        id: 'l6-01',
        slug: 'ha-concepts-architecture',
        title: 'High Availability Concepts & Architecture',
        description: 'SAP HA/DR patterns, SLA, RPO/RTO, and architecture tiers',
        estimatedTime: '2-3 hours',
        difficulty: 'medium',
        prerequisites: ['l4-03'],
        objectives: [
          'Define HA/DR terminology (SLA, RPO, RTO)',
          'Compare HA architectures: Standalone, HA, DR, HADR',
          'Understand SAP-certified HA solutions',
          'Design for 99.9% vs 99.99% availability'
        ],
        tags: ['ha', 'dr', 'hadr', 'sla', 'rpo', 'rto', 'architecture'],
        // labId: 'lab-ha-concepts'  // REMOVED - no lab data,
        // quizId: 'quiz-ha-concepts'  // REMOVED - no quiz data,
        certification: 'professional'
      },
      {
        id: 'l6-02',
        slug: 'sap-hana-system-replication',
        title: 'SAP HANA System Replication (HSR)',
        description: 'HSR setup, operation modes, failover, and monitoring',
        estimatedTime: '4-5 hours',
        difficulty: 'hard',
        prerequisites: ['l4-03', 'l6-01'],
        objectives: [
          'Configure HANA System Replication (sync/syncmem/async)',
          'Perform takeover and failback operations',
          'Monitor replication status (hdbnsutil, SQL)',
          'Implement automated failover with cluster'
        ],
        tags: ['hana', 'hsr', 'system-replication', 'failover', 'cluster'],
        // labId: 'lab-hana-hsr'  // REMOVED - no lab data,
        // quizId: 'quiz-hana-hsr'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l6-03',
        slug: 'cluster-frameworks-pacemaker',
        title: 'Cluster Frameworks: Pacemaker & SAP HA/DR Providers',
        description: 'Pacemaker/Corosync, SAPHanaSR, SAPHanaController, and fencing',
        estimatedTime: '4-5 hours',
        difficulty: 'hard',
        prerequisites: ['l6-02'],
        objectives: [
          'Install and configure Pacemaker cluster',
          'Implement SAPHanaSR and SAPHanaController hooks',
          'Configure STONITH fencing devices',
          'Test cluster failover scenarios'
        ],
        tags: ['pacemaker', 'corosync', 'saphanaSR', 'stonith', 'fencing'],
        // labId: 'lab-pacemaker-cluster'  // REMOVED - no lab data,
        // quizId: 'quiz-pacemaker'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l6-04',
        slug: 'backup-recovery-strategies',
        title: 'Backup & Recovery Strategies',
        description: 'Full/incremental/differential, Backint, snapshot, and recovery testing',
        estimatedTime: '3-4 hours',
        difficulty: 'hard',
        prerequisites: ['l4-03', 'l6-01'],
        objectives: [
          'Design backup strategy (Full/Incr/Diff)',
          'Configure Backint for HANA/Oracle',
          'Implement storage snapshots',
          'Conduct recovery drills and testing'
        ],
        tags: ['backup', 'recovery', 'backint', 'snapshot', 'drill'],
        // labId: 'lab-backup-recovery'  // REMOVED - no lab data,
        // quizId: 'quiz-backup-recovery'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l6-05',
        slug: 'disaster-recovery-planning',
        title: 'Disaster Recovery Planning & Testing',
        description: 'DR runbooks, network considerations, DNS failover, and DR drills',
        estimatedTime: '3-4 hours',
        difficulty: 'hard',
        prerequisites: ['l6-04'],
        objectives: [
          'Create comprehensive DR runbooks',
          'Plan network and DNS failover',
          'Execute DR drills and measure RTO/RPO',
          'Implement automated DR validation'
        ],
        tags: ['dr', 'runbook', 'dns-failover', 'dr-drill', 'validation'],
        // labId: 'lab-dr-planning'  // REMOVED - no lab data,
        // quizId: 'quiz-dr-planning'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
    ]
  },
  {
    id: 'level-7',
    name: 'Level 7: Cloud, Automation & Modern BASIS',
    description: 'Cloud platforms, IaC, containerization, observability, and AI/ML',
    color: 'pink',
    icon: '☁️',
    topics: [
      {
        id: 'l7-01',
        slug: 'sap-btp-cloud-foundry',
        title: 'SAP BTP & Cloud Foundry Administration',
        description: 'BTP cockpit, subaccounts, spaces, CF CLI, and service management',
        estimatedTime: '3-4 hours',
        difficulty: 'medium',
        prerequisites: ['l1-01'],
        objectives: [
          'Navigate BTP Cockpit and manage entitlements',
          'Create subaccounts, orgs, and spaces',
          'Deploy applications with CF CLI',
          'Manage services and service bindings'
        ],
        tags: ['btp', 'cloud-foundry', 'cf-cli', 'subaccounts', 'services'],
        // labId: 'lab-btp-cf'  // REMOVED - no lab data,
        // quizId: 'quiz-btp-cf'  // REMOVED - no quiz data,
        certification: 'associate'
      },
      {
        id: 'l7-02',
        slug: 'sap-hana-cloud',
        title: 'SAP HANA Cloud Administration',
        description: 'HANA Cloud provisioning, scaling, monitoring, and data integration',
        estimatedTime: '3-4 hours',
        difficulty: 'medium',
        prerequisites: ['l4-03', 'l7-01'],
        objectives: [
          'Provision and configure HANA Cloud instances',
          'Manage scaling (compute/storage)',
          'Configure data integration (SDI/SDA)',
          'Monitor with HANA Cloud Central'
        ],
        tags: ['hana-cloud', 'provisioning', 'scaling', 'sdi', 'sda'],
        // labId: 'lab-hana-cloud'  // REMOVED - no lab data,
        // quizId: 'quiz-hana-cloud'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l7-03',
        slug: 'infrastructure-as-code-terraform',
        title: 'Infrastructure as Code with Terraform/Ansible',
        description: 'Terraform providers, Ansible roles, and SAP landscape automation',
        estimatedTime: '4-5 hours',
        difficulty: 'hard',
        prerequisites: ['l6-01'],
        objectives: [
          'Write Terraform for SAP on AWS/Azure/GCP',
          'Create Ansible playbooks for SAP installation',
          'Implement GitOps for landscape changes',
          'Manage secrets with Vault/Secrets Manager'
        ],
        tags: ['terraform', 'ansible', 'iac', 'gitops', 'automation', 'aws', 'azure', 'gcp'],
        // labId: 'lab-iac-terraform'  // REMOVED - no lab data,
        // quizId: 'quiz-iac'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l7-04',
        slug: 'containerization-kubernetes',
        title: 'Containerization & Kubernetes for SAP',
        description: 'Docker, Podman, Kyma, K8s operators, and SAP on Kubernetes',
        estimatedTime: '4-5 hours',
        difficulty: 'hard',
        prerequisites: ['l7-03'],
        objectives: [
          'Containerize SAP components with Docker/Podman',
          'Deploy SAP on Kubernetes (Kyma, SAP Operator)',
          'Manage persistent volumes for HANA',
          'Implement GitOps with ArgoCD/Flux'
        ],
        tags: ['docker', 'kubernetes', 'kyma', 'operator', 'argocd', 'gitops'],
        // labId: 'lab-k8s-sap'  // REMOVED - no lab data,
        // quizId: 'quiz-k8s'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l7-05',
        slug: 'observability-prometheus-grafana',
        title: 'Modern Observability: Prometheus, Grafana, OpenTelemetry',
        description: 'Metrics, logs, traces, alerting, and SAP exporters',
        estimatedTime: '3-4 hours',
        difficulty: 'medium',
        prerequisites: ['l2-05', 'l7-03'],
        objectives: [
          'Deploy Prometheus/Grafana stack',
          'Configure SAP exporters (SAP Host Agent, HANA)',
          'Implement distributed tracing with OpenTelemetry',
          'Create alerting rules and dashboards'
        ],
        tags: ['prometheus', 'grafana', 'opentelemetry', 'observability', 'alerting'],
        // labId: 'lab-observability'  // REMOVED - no lab data,
        // quizId: 'quiz-observability'  // REMOVED - no quiz data,
        certification: 'professional'
      },
      {
        id: 'l7-06',
        slug: 'ai-ml-sap-basis',
        title: 'AI/ML in BASIS Operations',
        description: 'Predictive analytics, anomaly detection, AIOps, and SAP AI Core',
        estimatedTime: '3-4 hours',
        difficulty: 'hard',
        prerequisites: ['l7-05'],
        objectives: [
          'Implement predictive failure detection',
          'Use SAP AI Core for custom ML models',
          'Integrate AIOps for incident correlation',
          'Automate root cause analysis'
        ],
        tags: ['ai', 'ml', 'aiops', 'predictive', 'sap-ai-core', 'anomaly-detection'],
        // labId: 'lab-ai-ml-basis'  // REMOVED - no lab data,
        // quizId: 'quiz-ai-ml'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
      {
        id: 'l7-07',
        slug: 'sap-fiori-launchpad-admin',
        title: 'SAP Fiori Launchpad Administration',
        description: 'FLP configuration, roles, catalogs, groups, and tiles',
        estimatedTime: '3-4 hours',
        difficulty: 'medium',
        prerequisites: ['l5-04', 'l7-01'],
        objectives: [
          'Configure Fiori Launchpad (FLP) and sites',
          'Create catalogs, groups, and tiles',
          'Assign Fiori roles via PFCG',
          'Troubleshoot FLP performance and OData'
        ],
        tags: ['fiori', 'launchpad', 'flp', 'catalogs', 'tiles', 'odata'],
        // labId: 'lab-fiori-admin'  // REMOVED - no lab data,
        // quizId: 'quiz-fiori'  // REMOVED - no quiz data,
        certification: 'professional'
      },
      {
        id: 'l7-08',
        slug: 'migration-conversion-tools',
        title: 'Migration & Conversion Tools (DMO, SUM, SLT)',
        description: 'Database Migration Option, Software Update Manager, Landscape Transformation',
        estimatedTime: '4-5 hours',
        difficulty: 'hard',
        prerequisites: ['l4-03', 'l6-04'],
        objectives: [
          'Execute DMO for HANA migration',
          'Use SUM for system upgrades',
          'Configure SLT for real-time replication',
          'Plan and execute system conversions'
        ],
        tags: ['dmo', 'sum', 'slt', 'migration', 'conversion', 'upgrade'],
        // labId: 'lab-migration-tools'  // REMOVED - no lab data,
        // quizId: 'quiz-migration'  // REMOVED - no quiz data,
        certification: 'specialist'
      },
    ]
  },
];

export const totalTopics = curriculum.reduce((sum, level) => sum + level.topics.length, 0);
export const totalEstimatedHours = curriculum.reduce((sum, level) => {
  return sum + level.topics.reduce((s, t) => {
    const hours = parseInt(t.estimatedTime.split('-')[0]);
    return s + hours;
  }, 0);
}, 0);

export function getTopicBySlug(slug: string): CurriculumTopic | undefined {
  for (const level of curriculum) {
    const topic = level.topics.find(t => t.slug === slug);
    if (topic) return { ...topic, levelId: level.id, levelName: level.name };
  }
  return undefined;
}

export function getTopicById(id: string): CurriculumTopic | undefined {
  for (const level of curriculum) {
    const topic = level.topics.find(t => t.id === id);
    if (topic) return { ...topic, levelId: level.id, levelName: level.name };
  }
  return undefined;
}

export function getTopicsByLevel(levelId: string): CurriculumTopic[] {
  const level = curriculum.find(l => l.id === levelId);
  return level ? level.topics.map(t => ({ ...t, levelId: level.id, levelName: level.name })) : [];
}

export function getPrerequisiteTopics(topicId: string): CurriculumTopic[] {
  const topic = getTopicById(topicId);
  if (!topic) return [];
  return topic.prerequisites.map(id => getTopicById(id)).filter(Boolean) as CurriculumTopic[];
}