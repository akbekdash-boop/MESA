'use client'

import { Suspense } from 'react'
import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createBrowserSupabaseClient } from '@/lib/supabase'
import StarField from '@/components/StarField'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || '/stories'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const supabase = createBrowserSupabaseClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })

    if (authError) {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة')
      setLoading(false)
      return
    }

    router.push(redirect)
    router.refresh()
  }

  return (
    <div className="glass-card p-8">
      <h2 className="text-2xl font-bold text-center mb-6">تسجيل الدخول</h2>

      {error && (
        <div className="bg-rose/20 border border-rose/40 text-rose rounded-xl p-3 mb-4 text-center text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-text-secondary text-sm mb-1">البريد الإلكتروني</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-base"
            placeholder="name@example.com"
            dir="ltr"
            required
            autoComplete="email"
          />
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-1">كلمة المرور</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-base"
            placeholder="••••••••"
            dir="ltr"
            required
            autoComplete="current-password"
          />
        </div>

        <button type="submit" className="btn-primary w-full mt-2" disabled={loading}>
          {loading ? 'جاري الدخول...' : 'دخول'}
        </button>
      </form>

      <p className="text-center text-text-secondary text-sm mt-6">
        ليس لديك حساب؟{' '}
        <Link href="/signup" className="text-gold hover:underline">
          أنشئ حساباً مجانياً
        </Link>
      </p>
    </div>
  )
}

export default function LoginPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      <StarField />
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="font-amiri text-5xl gold-gradient font-bold">حكايتي</h1>
          </Link>
          <p className="text-text-secondary mt-2">أهلاً بعودتك 🌙</p>
        </div>
        <Suspense fallback={<div className="glass-card p-8 text-center text-text-muted">جاري التحميل...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  )
}
