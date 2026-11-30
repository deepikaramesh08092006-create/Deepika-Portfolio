import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://oqeszhbpaxgwqtqwvzca.supabase.co";
const supabaseAnonKey = "sb_publishable_YyFJk62SU-Cyv9tqAHAjBg_-TMiqDCz";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);