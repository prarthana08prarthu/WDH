
import { createClient } from
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// Your Supabase project URL
const SUPABASE_URL = 'https://skwjscqcwgphyqcptlcm.supabase.co';

// Your Supabase publishable key
const SUPABASE_KEY = 'sb_publishable_JBf01KS73-JNt2YWPEEHRA_vyEB1FRz';

// Create Supabase connection
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("ExpenseFlow connected to Supabase!");
