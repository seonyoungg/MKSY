import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** 환경 변수가 없으면 null. 이때 방명록과 기록은 기기에만 저장됩니다. */
export const supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
