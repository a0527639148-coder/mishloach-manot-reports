import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vwoyntyqjrlwkrwvmgxx.supabase.co'
const supabasePublishableKey = 'sb_publishable_xOfwX3Vso1PNMNQkAuSyFw_MOwqblOG'

export const supabase = createClient(supabaseUrl, supabasePublishableKey)
