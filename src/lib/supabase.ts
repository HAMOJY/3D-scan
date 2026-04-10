import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type ARProject = {
  id: string;
  user_id: string;
  name: string;
  description: string;
  model_url: string;
  thumbnail_url: string;
  status: 'processing' | 'ready' | 'failed';
  created_at: string;
  scan_count: number;
};
