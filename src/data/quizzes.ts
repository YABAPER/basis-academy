export interface QuizData {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  tutorialIds: string[];
  questions: Array<{
    id: string;
    question: string;
    type: 'single' | 'multiple' | 'true-false' | 'code' | 'scenario';
    options: Array<{
      text: string;
      correct: boolean;
      explanation?: string;
    }>;
    explanation: string;
    points: number;
  }>;
  passingScore: number;
  timeLimit?: number;
}

export const quizzes: Record<string, QuizData> = {
  'quiz-basis-fundamentals': {
    id: 'quiz-basis-fundamentals',
    title: 'BASIS Fundamentals Quiz',
    description: 'Test your understanding of SAP system architecture and BASIS role',
    level: 'beginner',
    tutorialIds: ['l1-01'],
    passingScore: 70,
    timeLimit: 15,
    questions: [
      {
        id: 'q1',
        question: 'Which of the following represents the standard three-tier SAP system architecture?',
        type: 'single',
        options: [
          { text: 'Presentation → Application → Database', correct: true, explanation: 'Correct! The three tiers are: Presentation (SAP GUI/Fiori), Application (ABAP/Java Stack), and Database (HANA/Oracle/SQL Server).' },
          { text: 'Client → Server → Cloud', correct: false, explanation: 'This describes a generic client-server model, not SAP-specific architecture.' },
          { text: 'Frontend → Middleware → Backend', correct: false, explanation: 'While conceptually similar, SAP uses specific terminology for its tiers.' },
          { text: 'Web Server → App Server → Data Store', correct: false, explanation: 'This is generic web architecture terminology.' },
        ],
        explanation: 'SAP systems follow a strict three-tier architecture: Presentation layer (SAP GUI, Fiori), Application layer (ABAP/Java stack with work processes), and Database layer (HANA, Oracle, SQL Server, etc.).',
        points: 1,
      },
      {
        id: 'q2',
        question: 'What is the primary responsibility of a BASIS consultant?',
        type: 'single',
        options: [
          { text: 'Developing ABAP reports and interfaces', correct: false, explanation: 'This is an ABAP developer responsibility.' },
          { text: 'System administration, installation, configuration, and performance tuning', correct: true, explanation: 'Correct! BASIS consultants manage the technical foundation of SAP systems.' },
          { text: 'Configuring business processes in FI/CO/MM modules', correct: false, explanation: 'This is a functional consultant responsibility.' },
          { text: 'Creating Fiori apps and UI5 components', correct: false, explanation: 'This is a UI/Fiori developer responsibility.' },
        ],
        explanation: 'BASIS (Business Application Software Integrated Solution) consultants are responsible for the technical administration of SAP systems including installation, configuration, monitoring, performance tuning, transport management, and system landscape maintenance.',
        points: 1,
      },
      {
        id: 'q3',
        question: 'Which work process type handles background/batch jobs?',
        type: 'single',
        options: [
          { text: 'DIA (Dialog)', correct: false, explanation: 'Dialog processes handle interactive user requests.' },
          { text: 'BTC (Background/TC)', correct: true, explanation: 'Correct! BTC work processes execute scheduled background jobs.' },
          { text: 'UPD (Update)', correct: false, explanation: 'Update processes handle database updates (V1/V2).' },
          { text: 'ENQ (Enqueue)', correct: false, explanation: 'Enqueue processes manage lock tables.' },
        ],
        explanation: 'BTC (Background Task Controller) work processes are dedicated to executing scheduled background jobs (SM36/SM37). They run non-interactive, long-running tasks.',
        points: 1,
      },
      {
        id: 'q4',
        question: 'Which transaction is used to monitor work processes across all instances?',
        type: 'single',
        options: [
          { text: 'SM50', correct: false, explanation: 'SM50 shows work processes for the current instance only.' },
          { text: 'SM66', correct: true, explanation: 'Correct! SM66 provides a global view of work processes across all instances in the system.' },
          { text: 'SM51', correct: false, explanation: 'SM51 lists instances but not detailed work process status.' },
          { text: 'ST06', correct: false, explanation: 'ST06 shows OS-level resource utilization, not work process details.' },
        ],
        explanation: 'SM66 (Global Work Process Overview) displays work processes from all instances in a single view, making it essential for cross-instance monitoring.',
        points: 1,
      },
      {
        id: 'q5',
        question: 'What does the "client" concept in SAP enable?',
        type: 'multiple',
        options: [
          { text: 'Data separation between business entities in the same system', correct: true, explanation: 'Clients (mandanten) provide logical data isolation within a single SAP system.' },
          { text: 'Multiple physical databases for one system', correct: false, explanation: 'Clients share the same database; they are logical separations.' },
          { text: 'Independent user master records per client', correct: true, explanation: 'User master records (USR02) are client-specific.' },
          { text: 'Shared customizing across all clients', correct: false, explanation: 'Customizing can be client-specific or cross-client (client-independent tables).' },
        ],
        explanation: 'SAP clients (mandanten) provide logical data separation allowing multiple business entities to share one system while keeping their data isolated. Each client has its own user master records, transactional data, and client-specific customizing.',
        points: 2,
      },
      {
        id: 'q6',
        question: 'True or False: A Dialog work process can be converted to a Background work process dynamically without restart.',
        type: 'true-false',
        options: [
          { text: 'True', correct: true, explanation: 'Correct! Using RZ04 operation modes, work process types can be redistributed dynamically.' },
          { text: 'False', correct: false, explanation: 'Work process types can be changed dynamically through operation modes.' },
        ],
        explanation: 'Through operation modes (RZ04), you can dynamically redistribute work process types (DIA, BTC, etc.) between instances without requiring a system restart. This allows switching between day (more DIA) and night (more BTC) configurations.',
        points: 1,
      },
      {
        id: 'q7',
        question: 'Which transaction displays the system log for troubleshooting?',
        type: 'single',
        options: [
          { text: 'SM21', correct: true, explanation: 'Correct! SM21 (System Log) displays system-wide messages and errors.' },
          { text: 'ST22', correct: false, explanation: 'ST22 shows ABAP short dumps/runtime errors.' },
          { text: 'ST11', correct: false, explanation: 'ST11 shows developer traces/work process traces.' },
          { text: 'SM37', correct: false, explanation: 'SM37 monitors background jobs.' },
        ],
        explanation: 'SM21 is the central system log showing messages from all instances including startup/shutdown messages, errors, warnings, and security audit entries.',
        points: 1,
      },
      {
        id: 'q8',
        question: 'What is the purpose of transaction RZ11?',
        type: 'single',
        options: [
          { text: 'Maintain profile parameters', correct: true, explanation: 'Correct! RZ11 displays and maintains instance and default profile parameters.' },
          { text: 'Configure operation modes', correct: false, explanation: 'Operation modes are configured in RZ04.' },
          { text: 'Monitor system performance', correct: false, explanation: 'Performance monitoring uses ST03, ST05, ST06.' },
          { text: 'Manage transport routes', correct: false, explanation: 'Transport routes are managed in STMS.' },
        ],
        explanation: 'RZ11 (Profile Parameter Maintenance) allows viewing and modifying profile parameters (instance profiles, default profile) with immediate or restart-required activation.',
        points: 1,
      },
      {
        id: 'q9',
        question: 'Which user type should be used for RFC connections between systems?',
        type: 'single',
        options: [
          { text: 'Dialog', correct: false, explanation: 'Dialog users are for interactive logon.' },
          { text: 'System', correct: false, explanation: 'System users are for internal background processing (e.g., TMS).' },
          { text: 'Communication', correct: true, explanation: 'Correct! Communication users are designed for RFC/interface connections.' },
          { text: 'Service', correct: false, explanation: 'Service users are for special system services.' },
        ],
        explanation: 'Communication users (type C) are specifically designed for RFC connections, CPI-C, and other system-to-system interfaces. They cannot be used for dialog logon.',
        points: 1,
      },
      {
        id: 'q10',
        question: 'Scenario: Users report slow system performance. You check SM50 and see many work processes in "PRIV" mode. What does this indicate?',
        type: 'scenario',
        options: [
          { text: 'Work processes are waiting for user input', correct: false, explanation: '"Waiting" status indicates idle processes ready for work.' },
          { text: 'Work processes have allocated heap memory and cannot be reused', correct: true, explanation: 'Correct! PRIV mode means the WP has exceeded roll area and allocated heap memory, making it unavailable for other users until the request completes.' },
          { text: 'Work processes are processing background jobs', correct: false, explanation: 'Background jobs run on BTC work processes, indicated by "Running" status.' },
          { text: 'Work processes are locked by enqueue server', correct: false, explanation: 'Enqueue locks are managed by ENQ work processes, not indicated by PRIV mode.' },
        ],
        explanation: 'PRIV (Private) mode occurs when a work process exceeds its allocated roll memory and requests additional heap memory. The process becomes "private" to that user session until the request finishes, reducing available work processes for other users. This is a common cause of performance degradation.',
        points: 2,
      },
    ],
  },
  'quiz-system-architecture': {
    id: 'quiz-system-architecture',
    title: 'System Architecture Deep Dive Quiz',
    description: 'Test your knowledge of work processes, memory management, and RFC communication',
    level: 'beginner',
    tutorialIds: ['l1-02'],
    passingScore: 70,
    timeLimit: 20,
    questions: [
      {
        id: 'q1',
        question: 'What is the maximum number of work processes per instance in SAP NetWeaver?',
        type: 'single',
        options: [
          { text: '99', correct: false, explanation: 'This was a limit in very old releases.' },
          { text: '150', correct: false, explanation: 'Too low for modern systems.' },
          { text: '255', correct: true, explanation: 'Correct! The technical maximum is 255 work processes per instance (0-254).' },
          { text: 'Unlimited', correct: false, explanation: 'There is a hard technical limit.' },
        ],
        explanation: 'SAP NetWeaver supports up to 255 work processes per instance (WP numbers 0-254). In practice, the optimal number depends on CPU cores, memory, and workload.',
        points: 1,
      },
      {
        id: 'q2',
        question: 'Which memory area is used first when a user context requires memory?',
        type: 'single',
        options: [
          { text: 'Extended Memory (EM)', correct: false, explanation: 'EM is used after roll area is exhausted.' },
          { text: 'Roll Area (Roll Memory)', correct: true, explanation: 'Correct! Roll area is the first memory area allocated for user contexts.' },
          { text: 'Heap Memory (Private)', correct: false, explanation: 'Heap/Private memory is the last resort after roll and EM.' },
          { text: 'Paging Area', correct: false, explanation: 'Paging is for internal table storage, not user context.' },
        ],
        explanation: 'Memory allocation hierarchy: 1) Roll Area (zttp/roll_area), 2) Extended Memory (em/initial_size_MB), 3) Heap/Private Memory (abap/heap_area_dia). PRIV mode occurs when all three are exhausted.',
        points: 1,
      },
      {
        id: 'q3',
        question: 'What does the Message Server (MS) do in an SAP system?',
        type: 'multiple',
        options: [
          { text: 'Manages load balancing for logon groups', correct: true, explanation: 'MS directs users to the least-loaded instance via logon groups (SMLG).' },
          { text: 'Handles enqueue/lock requests', correct: false, explanation: 'Enqueue is handled by the Enqueue Server (ENQ), not Message Server.' },
          { text: 'Facilitates communication between instances', correct: true, explanation: 'MS enables instance-to-instance communication (RFC, events).' },
          { text: 'Stores user master records', correct: false, explanation: 'User master records are in the database (USR02).' },
        ],
        explanation: 'The Message Server (MS) is a central service that: 1) Provides load balancing via logon groups (transaction SMLG), 2) Enables inter-instance communication for RFC, events, and cluster messaging, 3) Maintains the system topology.',
        points: 2,
      },
      {
        id: 'q4',
        question: 'In RFC communication, what is the difference between synchronous RFC (sRFC) and transactional RFC (tRFC)?',
        type: 'single',
        options: [
          { text: 'sRFC is faster; tRFC is more reliable', correct: false, explanation: 'Oversimplification - both have specific use cases.' },
          { text: 'sRFC waits for response; tRFC guarantees execution exactly once via TID', correct: true, explanation: 'Correct! sRFC is blocking (waits for response), tRFC uses Transaction ID (TID) for guaranteed exactly-once execution.' },
          { text: 'tRFC is only for background jobs', correct: false, explanation: 'tRFC can be used in dialog programs too.' },
          { text: 'sRFC uses HTTP; tRFC uses TCP', correct: false, explanation: 'Both typically use TCP/IP (port 33xx).' },
        ],
        explanation: 'sRFC (synchronous RFC): Caller waits for callee to finish and return result. tRFC (transactional RFC): Caller sends request with TID, continues immediately; callee guarantees execution exactly once using TID persistence. qRFC (queued RFC) adds ordering guarantees on top of tRFC.',
        points: 1,
      },
      {
        id: 'q5',
        question: 'Which profile parameter controls the dialog work process heap memory limit?',
        type: 'single',
        options: [
          { text: 'abap/heap_area_total', correct: false, explanation: 'This controls total heap for all WPs.' },
          { text: 'abap/heap_area_dia', correct: true, explanation: 'Correct! abap/heap_area_dia sets the heap limit per dialog work process.' },
          { text: 'em/initial_size_MB', correct: false, explanation: 'This controls extended memory pool size.' },
          { text: 'zttp/roll_area', correct: false, explanation: 'This controls roll area size.' },
        ],
        explanation: 'abap/heap_area_dia defines the maximum heap memory (in bytes) a single dialog work process can allocate before entering PRIV mode. Default is often 2-4 GB in modern systems.',
        points: 1,
      },
      {
        id: 'q6',
        question: 'True or False: The Enqueue Server and Message Server can run on different hosts in a high-availability setup.',
        type: 'true-false',
        options: [
          { text: 'True', correct: true, explanation: 'Correct! In HA setups (e.g., ENSA2), enqueue and message servers can be on separate hosts for failover isolation.' },
          { text: 'False', correct: false, explanation: 'They can be separated, especially in HA architectures.' },
        ],
        explanation: 'In modern HA architectures (ENSA2 - Enhanced Enqueue Server Architecture 2), the Enqueue Replication Server (ERS) and Message Server can run on separate hosts to eliminate single points of failure. The classic single-instance Central Services (SCS) runs both on the same host.',
        points: 1,
      },
      {
        id: 'q7',
        question: 'What is the purpose of the Gateway (GW) process?',
        type: 'single',
        options: [
          { text: 'Manage HTTP/HTTPS requests', correct: false, explanation: 'ICM (Internet Communication Manager) handles HTTP/HTTPS.' },
          { text: 'Handle RFC communication between systems', correct: true, explanation: 'Correct! The Gateway (GW) listens on port 33xx and routes RFC calls between systems.' },
          { text: 'Process background jobs', correct: false, explanation: 'BTC work processes handle background jobs.' },
          { text: 'Manage database connections', correct: false, explanation: 'Database connections are managed by work processes via DBSL.' },
        ],
        explanation: 'The SAP Gateway (GW) is a mandatory process that listens on port 33<instance> (e.g., 3300) and facilitates RFC communication. It registers programs (RFC destinations) and routes incoming RFC calls to the appropriate work process.',
        points: 1,
      },
      {
        id: 'q8',
        question: 'Which transaction shows the current memory utilization of work processes including PRIV mode?',
        type: 'single',
        options: [
          { text: 'ST02', correct: true, explanation: 'Correct! ST02 (Tune Summary) shows detailed memory usage per WP including roll, EM, heap, and PRIV mode status.' },
          { text: 'SM50', correct: false, explanation: 'SM50 shows WP status but not detailed memory breakdown.' },
          { text: 'ST06', correct: false, explanation: 'ST06 shows OS-level memory, not SAP memory areas.' },
          { text: 'SM66', correct: false, explanation: 'SM66 is global WP overview without memory details.' },
        ],
        explanation: 'ST02 (Tune Summary) provides a comprehensive view of memory areas: Paging, Roll, Extended Memory, Heap/Private, and shows which WPs are in PRIV mode with their memory consumption.',
        points: 1,
      },
      {
        id: 'q9',
        question: 'What happens when a work process enters PRIV mode?',
        type: 'multiple',
        options: [
          { text: 'It can no longer be assigned to other users', correct: true, explanation: 'PRIV mode WPs are dedicated to the current user until the request ends.' },
          { text: 'It automatically restarts', correct: false, explanation: 'PRIV mode does not trigger restart; the WP finishes the current request.' },
          { text: 'It has allocated heap memory beyond the roll/EM limits', correct: true, explanation: 'PRIV mode means the WP requested private heap memory.' },
          { text: 'It only happens on background work processes', correct: false, explanation: 'PRIV mode primarily affects dialog WPs due to large user contexts.' },
        ],
        explanation: 'PRIV (Private) mode: 1) WP exceeds roll area → uses Extended Memory → exceeds EM → allocates Private Heap memory, 2) WP becomes "private" to that user session, 3) Cannot serve other users until request completes, 4) Reduces available WPs → performance impact, 5) Resolves when request ends and memory is freed.',
        points: 2,
      },
      {
        id: 'q10',
        question: 'Scenario: You need to analyze a performance issue where users experience timeouts during month-end closing. ST03N shows high "Load/Gen" time for transaction KO88. What does "Load/Gen" time represent?',
        type: 'scenario',
        options: [
          { text: 'Database execution time', correct: false, explanation: 'Database time is shown separately as "DB Time".' },
          { text: 'ABAP processor time (CPU) for loading/generating programs', correct: true, explanation: 'Correct! Load/Gen time is the CPU time spent loading program code into memory and generating/executing ABAP bytecode.' },
          { text: 'Network latency between client and server', correct: false, explanation: 'Network time is part of "Wait Time" or "GUI Time".' },
          { text: 'Time spent waiting for enqueue locks', correct: false, explanation: 'Enqueue wait time is included in "Wait Time".' },
        ],
        explanation: 'Load/Generation time in ST03N represents the ABAP processor (CPU) time required to load program segments into the PXA (Program Execution Area) and generate internal session structures. High Load/Gen suggests: 1) Large programs with many includes, 2) PXA too small causing frequent reloads, 3) First execution after system start/upgrade. Check profile parameter abap/pixa_size.',
        points: 2,
      },
    ],
  },
};

export function getQuiz(quizId: string): QuizData | undefined {
  return quizzes[quizId];
}

export function getQuizzesByLevel(level: string): QuizData[] {
  return Object.values(quizzes).filter(q => q.level === level);
}