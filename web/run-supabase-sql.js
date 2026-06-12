// run-supabase-sql.js
// Usage:
// 1) Install deps: npm install
// 2) Set env: DATABASE_URL="postgresql://..."
// 3) Run: node run-supabase-sql.js

const { Client } = require('pg');

const sql = `
-- create correct table if missing
CREATE TABLE IF NOT EXISTS public.connection_test (
  id BIGSERIAL PRIMARY KEY,
  note TEXT
);

-- insert a test row
INSERT INTO public.connection_test (note) VALUES ('hello from supabase')
ON CONFLICT DO NOTHING;

SELECT * FROM public.connection_test;
`;

async function main(){
  const connection = process.env.DATABASE_URL || process.env.SUPABASE_DB_URL;
  if(!connection){
    console.error('ERROR: set DATABASE_URL (Postgres connection string) environment variable.');
    process.exit(1);
  }

  const client = new Client({ connectionString: connection, ssl: { rejectUnauthorized: false } });
  try{
    await client.connect();
    const res = await client.query(sql);
    console.log('SQL executed successfully. Rows from connection_test:');
    // The final SELECT returns rows in the last command result rowCount may be 0
    if (res && res.rows) console.log(res.rows);
  }catch(err){
    console.error('Error running SQL:', err.message || err);
    process.exitCode = 1;
  }finally{
    await client.end();
  }
}

main();
