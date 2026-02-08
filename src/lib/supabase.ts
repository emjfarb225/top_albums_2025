import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://jrnphjvgqnxszexeoocg.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_UsBh5yB6-7ws0dqQUf_kfQ_eDq5_g_5";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);