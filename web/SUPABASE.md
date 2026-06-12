Supabase test instructions
-------------------------

1. Open your Supabase project dashboard.
2. Go to the SQL Editor.
3. Open the file `supabase/connection_test.sql` from this repository and paste its contents into the SQL Editor (or upload the file).
4. Run the SQL statements. You should see the created table and one inserted row.
5. Return to the Next app at `http://localhost:3000/supatest` and click "Run test" — it should return the row data.

Notes:
- The `.env.local` file must contain `NEXT_PUBLIC_SUPABASE_URL` (project root URL, no `/rest/v1/`) and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Restart the Next dev server if you change `.env.local`.
