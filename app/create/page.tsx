'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import NavBar from '@/components/NavBar'
import StarField from '@/components/StarField'
import CreateForm from '@/components/CreateForm'
import UpgradeModal from '@/components/UpgradeModal'
import { createBrowserSupabaseClient } from '@/lib/supabase'

export default function CreatePage() {
  const [userTier, setUserTier] = useState<'free' | 'premium'>('free')
  const [upgradeOpen, setUpgradeOpen] = useState(false)

  useEffect(() => {
    async function fetchTier() {
      const supabase = createBrowserSupabaseClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data } = await supabase
        .from('profiles')
        .select('tier')
        .eq('id', user.id)
        .single()

      if (data) setUserTier(data.tier as 'free' | 'premium')
    }
    fetchTier()
  }, [])

  return (
    <div className="relative min-h-screen pb-24 md:pb-8">
      <StarField />
      <NavBar tier={userTier} />

      <main className="relative z-10 max-w-lg mx-auto">
        {/* Premium badge for free users */}
        {userTier === 'free' && (
          <div className="mx-4 mt-6 bg-gold/10 border border-gold/30 rounded-xl px-4 py-3 flex items-center gap-3">
            <span className="text-2xl">✦</span>
            <div>
              <p className="font-amiri text-gold text-sm font-bold">
                هذه الميزة للمشتركين المميزين
              </p>
              <p className="text-text-muted text-xs">
                يمكنك استعراض النموذج، لكن الإنشاء يتطلب الاشتراك
              </p>
            </div>
            <button
              onClick={() => setUpgradeOpen(true)}
              className="mr-auto text-gold text-xs border border-gold/50 px-3 py-1 rounded-full hover:bg-gold/20 transition-all font-amiri"
            >
              اشتركي
            </button>
          </div>
        )}

        <CreateForm onUpgradeRequired={() => setUpgradeOpen(true)} />
      </main>

      <UpgradeModal
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        reason="premium_required"
      />
    </div>
  )
}
