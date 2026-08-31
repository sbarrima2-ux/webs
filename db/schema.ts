export const createLeadsTable = `
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    lead_type TEXT NOT NULL,
    source TEXT NOT NULL,
    package_name TEXT,
    name TEXT NOT NULL,
    business TEXT,
    email TEXT NOT NULL,
    phone TEXT,
    website_url TEXT,
    industry TEXT,
    payload_json TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new'
  )
`;
