const CASE_PASSWORDS = {
    case2: 'marcus bell' // Change Case 2 unlock password here
};

const CASE_DATABASES = {
    case1: `
        CREATE TABLE employees (
            emp_id INTEGER PRIMARY KEY,
            name TEXT,
            department TEXT,
            role TEXT,
            badge_id TEXT
        );

        CREATE TABLE access_logs (
            log_id INTEGER PRIMARY KEY,
            badge_id TEXT,
            room TEXT,
            entry_time TEXT,
            action TEXT
        );

        INSERT INTO employees VALUES
            (1, 'Sarah Chen', 'Security', 'Senior Analyst', 'B-104'),
            (2, 'Marcus Bell', 'Engineering', 'Systems Admin', 'B-209'),
            (3, 'Maya Brooks', 'HR', 'HR Specialist', 'B-312'),
            (4, 'David Kim', 'Finance', 'Accountant', 'B-418');

        INSERT INTO access_logs VALUES
            (101, 'B-104', 'Server Room', '2026-12-30 02:15:00', 'READ_ANOMALY'),
            (102, 'B-209', 'Server Room', '2026-12-30 02:12:00', 'EXPORT_HR_FILES'),
            (103, 'B-312', 'HR Office',   '2026-12-29 18:04:00', 'UPDATE_RECORDS'),
            (104, 'B-418', 'Lobby',       '2026-12-29 17:55:00', 'BADGE_OUT'),
            (105, 'B-209', 'Server Room', '2026-12-30 02:45:00', 'DELETE_LOGS');
    `,
    case2: `
        CREATE TABLE employees (
            emp_id INTEGER PRIMARY KEY,
            name TEXT,
            department TEXT,
            terminal_id TEXT
        );

        CREATE TABLE query_logs (
            id INTEGER PRIMARY KEY,
            terminal_id TEXT,
            executed_at TEXT,
            sql_command TEXT
        );

        INSERT INTO employees VALUES
            (1, 'Marcus Bell', 'Engineering', 'TERM-07'),
            (2, 'Elena Vance', 'DevOps', 'TERM-12'),
            (3, 'David Kim', 'Finance', 'TERM-03');

        INSERT INTO query_logs VALUES
            (1, 'TERM-03', '2026-12-30 14:20:00', 'SELECT * FROM payroll;'),
            (2, 'TERM-07', '2026-12-30 01:14:00', 'DROP TABLE audit_trail;'),
            (3, 'TERM-12', '2026-12-30 09:05:00', 'SELECT * FROM deployments;');
    `
};