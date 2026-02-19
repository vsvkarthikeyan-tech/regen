
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://oilujchsoxtkcsdjxtav.supabase.co';
const supabaseKey = 'sb_publishable_uv4s0xvR_7q-oWmW1lWagQ_wyDa446j';

export const supabase = createClient(supabaseUrl, supabaseKey);
