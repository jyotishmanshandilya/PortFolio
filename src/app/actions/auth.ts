'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { ADMIN_EMAIL } from '@/utils/admin'

export type LoginState = { error: string } | undefined

export async function login(
  prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  })
  if (error) return { error: 'Invalid email or password.' }
  if (data.user?.email !== ADMIN_EMAIL) {
    await supabase.auth.signOut()
    return { error: 'Invalid email or password.' }
  }
  redirect('/admin')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/admin/login')
}
