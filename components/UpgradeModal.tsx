'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  open: boolean
  onClose: () => void
  reason?: 'weekly_limit' | 'premium_required'
  resetDate?: string
}

export default function UpgradeModal({ open, onClose, reason, resetDate }: Props) {
  const [checkoutLoading, setCheckoutLoading] = useState(false)

  function handleUpgrade() {
    setCheckoutLoading(true)
    // Stripe stub — no real payment in MVP
    setTimeout(() => {
      setCheckoutLoading(false)
      alert('الدفع غير متاح في النسخة التجريبية — شكراً لاهتمامك!')
    }, 1000)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-night-deep/80 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal card */}
          <motion.div
            className="relative z-10 w-full max-w-md glass-card p-8 text-center"
            style={{ borderColor: 'rgba(244, 200, 66, 0.4)' }}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* Crescent */}
            <div className="text-7xl mb-4 animate-float">🌙</div>

            <h2 className="font-amiri text-2xl font-bold mb-3">
              {reason === 'weekly_limit'
                ? 'وصلتِ إلى حد القصص لهذا الأسبوع 🌙'
                : 'هذه الميزة للمشتركين المميزين ✦'}
            </h2>

            <p className="text-text-secondary text-sm mb-6 leading-relaxed">
              اشتركي في النسخة المميزة للوصول غير المحدود وتخصيص القصص باسم طفلك
            </p>

            {resetDate && reason === 'weekly_limit' && (
              <p className="text-text-muted text-xs mb-6">
                يتجدد رصيدك يوم {resetDate}
              </p>
            )}

            {/* Benefits */}
            <ul className="space-y-2 mb-8 text-right">
              {[
                'قصص غير محدودة',
                'قصص بإسم طفلك',
                'حفظ غير محدود',
              ].map((b) => (
                <li key={b} className="flex items-center gap-2 text-text-primary">
                  <span className="text-gold">✦</span>
                  <span className="font-amiri">{b}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={handleUpgrade}
              className="btn-primary w-full mb-3"
              disabled={checkoutLoading}
            >
              {checkoutLoading ? 'جاري التوجيه...' : 'اشتركي الآن — ٢٩ ريال/شهر'}
            </button>

            <button
              onClick={onClose}
              className="text-text-muted hover:text-text-secondary text-sm font-amiri transition-colors"
            >
              {reason === 'weekly_limit' ? 'عودي الأسبوع القادم' : 'ليس الآن'}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
