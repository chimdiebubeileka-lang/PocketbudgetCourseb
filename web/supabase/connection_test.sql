-- Create a simple test table to verify Supabase connectivity
CREATE TABLE IF NOT EXISTS public.connection_test (
  id BIGSERIAL PRIMARY KEY,
  note TEXT
);

-- Insert a test row (run only once if you want example data)
INSERT INTO public.connection_test (note) VALUES ('hello from supabase');

-- Select rows to verify
SELECT * FROM public.connection_test;
