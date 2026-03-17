'use client'

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createBrowserSupabaseClient } from '@/lib/supabase'
import StarField from '@/components/StarField'

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const supabase = createBrowserSupabaseClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل')
      return
    }

    setLoading(true)

    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
        emailRedirectTo: `${window.location.origin}/stories`,
      },
    })

    if (authError) {
      if (authError.message.includes('already registered')) {
        setError('هذا البريد الإلكتروني مسجل بالفعل')
      } else {
        setError('حدث خطأ، يرجى المحاولة مرة أخرى')
      }
      setLoading(false)
      return
    }

    router.push('/stories')
    router.refresh()
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      <StarField />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="font-amiri text-5xl gold-gradient font-bold">حكايتي</h1>
          </Link>
          <p className="text-text-secondary mt-2">قصة الليلة تنتظرك ✨</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-center mb-2">إنشاء حساب مجاني</h2>
          <p className="text-text-secondary text-sm text-center mb-6">
            ٣ قصص أسبوعياً — مجاناً للأبد
          </p>

          {error && (
            <div className="bg-rose/20 border border-rose/40 text-rose rounded-xl p-3 mb-4 text-center text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-text-secondary text-sm mb-1">الاسم</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-base"
                placeholder="اسمك"
                required
              />
            </div>

            <div>
              <label className="block text-text-secondary text-sm mb-1">
                البريد الإلكتروني
              </label>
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
              <label className="block text-text-secondary text-sm mb-1">
                كلمة المرور
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-base"
                placeholder="••••••••"
                dir="ltr"
                required
                autoComplete="new-password"
              />
              <p className="text-text-muted text-xs mt-1">٦ أحرف على الأقل</p>
            </div>

            <button
              type="submit"
              className="btn-primary w-full mt-2"
              disabled={loading}
            >
              {loading ? 'جاري الإنشاء...' : 'ابدأ مجاناً'}
            </button>
          </form>

          <p className="text-center text-text-secondary text-sm mt-6">
            لديك حساب بالفعل؟{' '}
            <Link href="/login" className="text-gold hover:underline">
              تسجيل الدخول
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
