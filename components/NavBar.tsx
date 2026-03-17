'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { createBrowserSupabaseClient } from '@/lib/supabase'

export default function NavBar({ tier }: { tier?: 'free' | 'premium' }) {
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createBrowserSupabaseClient()

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const navLinks = [
    { href: '/stories', label: 'القصص' },
    { href: '/create', label: 'أنشئ قصة' },
    { href: '/library', label: 'مكتبتي' },
  ]

  return (
    <nav className="relative z-20 border-b border-night-border bg-night-deep/80 backdrop-blur-md sticky top-0">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/stories"
          className="font-amiri text-2xl gold-gradient font-bold hover:opacity-80 transition-opacity"
        >
          حكايتي
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-full text-sm font-amiri transition-all duration-200 ${
                pathname === link.href
                  ? 'bg-gold/20 text-gold'
                  : 'text-text-secondary hover:text-text-primary hover:bg-night-surface'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {tier === 'premium' ? (
            <span className="bg-gold/20 text-gold text-xs px-3 py-1 rounded-full border border-gold/30 font-amiri">
              ✦ مميز
            </span>
          ) : (
            <Link
              href="/create"
              className="bg-gold/10 text-gold text-xs px-3 py-1 rounded-full border border-gold/30 font-amiri hover:bg-gold/20 transition-all"
            >
              ترقية ✦
            </Link>
          )}

          <button
            onClick={handleSignOut}
            className="text-text-muted hover:text-rose text-sm font-amiri transition-colors"
          >
            خروج
          </button>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-night-deep/95 backdrop-blur-md border-t border-night-border">
        <div className="flex justify-around py-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center py-1 px-3 rounded-lg transition-all ${
                pathname === link.href ? 'text-gold' : 'text-text-muted'
              }`}
            >
              <span className="text-lg">
                {link.href === '/stories' ? '📚' : link.href === '/create' ? '✨' : '⭐'}
              </span>
              <span className="text-xs font-amiri mt-0.5">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
