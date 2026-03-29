import { createClient } from '@supabase/supabase-js'
import type { User, Session } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env')
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Elements
const authForm = document.getElementById('auth-form') as HTMLDivElement
const userInfo = document.getElementById('user-info') as HTMLDivElement
const userEmailEl = document.getElementById('user-email') as HTMLSpanElement
const userIdEl = document.getElementById('user-id') as HTMLElement
const messageEl = document.getElementById('message') as HTMLDivElement

function showMessage(msg: string, isError = false): void {
  messageEl.textContent = msg
  messageEl.className = `message ${isError ? 'error' : 'success'}`
  messageEl.style.display = 'block'
  setTimeout(() => {
    messageEl.style.display = 'none'
  }, 4000)
}

function updateUI(user: User | null): void {
  if (user) {
    authForm.style.display = 'none'
    userInfo.style.display = 'block'
    userEmailEl.textContent = user.email ?? '—'
    userIdEl.textContent = user.id.slice(0, 8) + '…'
  } else {
    authForm.style.display = 'block'
    userInfo.style.display = 'none'
  }
}

// Auth state listener
supabase.auth.onAuthStateChange((_event, session: Session | null) => {
  updateUI(session?.user ?? null)
})

// Sign up
document.getElementById('signup-form')?.addEventListener('submit', async (e) => {
  e.preventDefault()
  const email = (document.getElementById('signup-email') as HTMLInputElement).value
  const password = (document.getElementById('signup-password') as HTMLInputElement).value

  const { error } = await supabase.auth.signUp({ email, password })
  if (error) {
    showMessage(error.message, true)
  } else {
    showMessage('Signed up! Check your email or sign in.')
  }
})

// Sign in
document.getElementById('signin-form')?.addEventListener('submit', async (e) => {
  e.preventDefault()
  const email = (document.getElementById('signin-email') as HTMLInputElement).value
  const password = (document.getElementById('signin-password') as HTMLInputElement).value

  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    showMessage(error.message, true)
  } else {
    showMessage('Signed in!')
  }
})

// Sign out
document.getElementById('signout')?.addEventListener('click', async () => {
  await supabase.auth.signOut()
  showMessage('Signed out.')
})

// Initial session
const { data: { session } } = await supabase.auth.getSession()
updateUI(session?.user ?? null)
