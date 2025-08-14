import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mgizyqfherxqqzkdoyit.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1naXp5cWZoZXJ4cXF6a2RveWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxNTYzMTMsImV4cCI6MjA3MDczMjMxM30.o-rlt2LP5WqaC6lsBGtKtrLcCi0W3-46oZ4jj-jlyV0'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
