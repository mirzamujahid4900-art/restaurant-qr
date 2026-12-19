import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://cshmzgyssgelgmknzpxb.supabase.co";
const supabaseAnonKey = "sb_publishable_nu8f2hlUGNdrdeFxPZwlFA_n1xSuD1i";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);