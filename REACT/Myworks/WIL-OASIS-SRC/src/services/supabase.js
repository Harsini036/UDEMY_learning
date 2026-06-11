import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://qqrqqmuoanmgpwyljtwf.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFxcnFxbXVvYW5tZ3B3eWxqdHdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTk2MDQ1MTQsImV4cCI6MjAxNTE4MDUxNH0.polzQ_sidivZbUb0tYmmycd7frrGIBDXryUJwybmn5s";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
