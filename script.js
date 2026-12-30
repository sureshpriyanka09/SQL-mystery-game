/* =====================================================================
   1. INDEX.HTML — Case 1 Navigation & Case 2 Password Unlock
   ===================================================================== */
const story1Card = document.getElementById('story1-card');
if (story1Card) {
    story1Card.addEventListener('click', () => {
        window.location.href = 'cases/case1.html';
    });
}

const story2UnlockBtn = document.getElementById('story2-unlock-btn');
const story2PasswordInput = document.getElementById('story2-password');
const story2Error = document.getElementById('story2-error');

if (story2UnlockBtn && story2PasswordInput) {
    story2PasswordInput.addEventListener('click', (e) => e.stopPropagation());

    const checkCase2Password = () => {
        const entered = story2PasswordInput.value.trim().toLowerCase();
        const correctPassword = 'marcus bell'; // Change to your desired Case 1 answer/password

        if (entered === correctPassword) {
            story2Error.textContent = '';
            window.location.href = 'cases/case2.html';
        } else {
            story2Error.textContent = 'Incorrect password. Solve Case 1 to unlock.';
        }
    };

    story2UnlockBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        checkCase2Password();
    });

    story2PasswordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') checkCase2Password();
    });
}

/* =====================================================================
   2. CASE PAGES — Interactive Schema Zoom
   ===================================================================== */
const zoomBox = document.getElementById('zoomBox');
if (zoomBox) {
    const img = zoomBox.querySelector('img');
    zoomBox.addEventListener('mousemove', (e) => {
        const rect = zoomBox.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        img.style.transformOrigin = `${x}% ${y}%`;
    });

    zoomBox.addEventListener('mouseleave', () => {
        img.style.transformOrigin = 'center center';
    });
}

/* =====================================================================
   3. CASE PAGES — sql.js Database Engine & Terminal
   ===================================================================== */
const queryBox = document.getElementById('queryBox');
const executeBtn = document.getElementById('execute-btn');
const resetBtn = document.getElementById('reset-btn');
const resultDiv = document.getElementById('result');

if (queryBox && executeBtn && resetBtn && resultDiv) {
    const defaultQuery = queryBox.value;
    const currentPage = document.body.dataset.page || 'case1';
    let db = null;

    // Sample SQL schemas per case (swap these with your own tables & clues)
    const caseDatabases = {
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

    // Initialize sql.js (loads the WASM file from the same CDN as sql-wasm.js)
    async function initDatabase() {
        resultDiv.innerHTML = '<span>Initializing database...</span>';
        try {
            const SQL = await initSqlJs({
                locateFile: (file) =>
                    `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
            });
            db = new SQL.Database();
            db.run(caseDatabases[currentPage] || caseDatabases.case1);
            resultDiv.innerHTML = '<span>Database ready. Run a query above to investigate.</span>';
        } catch (err) {
            resultDiv.innerHTML = `<div class="error">Failed to load SQL engine: ${err.message}</div>`;
        }
    }

    // Safely escape cell values so HTML tags in data can't break the table
    function escapeHTML(value) {
        if (value === null || value === undefined) return 'NULL';
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    // Render sql.js query results as an HTML table
    function renderResults(results) {
        if (!results || results.length === 0) {
            resultDiv.innerHTML = '<span>Query executed successfully (0 rows returned).</span>';
            return;
        }

        const html = results.map((res) => {
            const headers = res.columns
                .map((col) => `<th>${escapeHTML(col)}</th>`)
                .join('');

            const rows = res.values
                .map((row) => {
                    const cells = row.map((cell) => `<td>${escapeHTML(cell)}</td>`).join('');
                    return `<tr>${cells}</tr>`;
                })
                .join('');

            return `<table><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
        }).join('<br />');

        resultDiv.innerHTML = html;
    }

    // Run the SQL query typed in #queryBox
    function runQuery() {
        if (!db) {
            resultDiv.innerHTML = '<div class="error">Database is still loading. Try again in a moment.</div>';
            return;
        }

        const sql = queryBox.value.trim();
        if (!sql) {
            resultDiv.innerHTML = '<div class="error">Please enter a SQL query first.</div>';
            return;
        }

        try {
            const results = db.exec(sql);
            renderResults(results);
        } catch (err) {
            resultDiv.innerHTML = `<div class="error">SQL Error: ${escapeHTML(err.message)}</div>`;
        }
    }

    executeBtn.addEventListener('click', runQuery);

    resetBtn.addEventListener('click', () => {
        queryBox.value = defaultQuery;
        resultDiv.innerHTML = '';
        queryBox.focus();
    });

    // Shortcut: Cmd+Enter (Mac) or Ctrl+Enter (Windows) to execute
    queryBox.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            runQuery();
        }
    });

    initDatabase();
}