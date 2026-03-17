import Link from 'next/link'
import StarField from '@/components/StarField'
import { THEME_LIST } from '@/lib/themes'

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <StarField />

      {/* ── Hero ── */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 pb-20">
        {/* Crescent moon */}
        <div className="text-8xl mb-6 animate-float select-none" aria-hidden>🌙</div>

        <h1 className="font-amiri text-7xl md:text-9xl font-bold gold-gradient leading-none mb-4">
          حكايتي
        </h1>

        <p className="font-amiri text-2xl md:text-3xl text-text-secondary mb-3">
          قصة الليلة تنتظرك
        </p>
        <p className="font-lora text-sm text-text-muted mb-10 direction-ltr" dir="ltr">
          Tonight&apos;s story awaits you
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/signup" className="btn-primary text-xl px-10 py-4">
            ابدأ مجاناً
          </Link>
          <Link href="/login" className="btn-secondary text-xl px-10 py-4">
            تسجيل الدخول
          </Link>
        </div>

        <p className="text-text-muted text-sm mt-6">
          ٣ قصص مجانية كل أسبوع — بدون بطاقة ائتمانية
        </p>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted animate-bounce">
          ↓
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-amiri text-4xl text-center mb-12 gold-gradient">
            كيف يعمل؟
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '١', icon: '🎭', title: 'اختر موضوعاً', desc: 'من مغامرات وحيوانات وقيم إسلامية جميلة' },
              { step: '٢', icon: '📖', title: 'اقرأ القصة', desc: 'قصة مصوّرة بالعربية مع ترجمة إنجليزية' },
              { step: '٣', icon: '⭐', title: 'احفظ المفضلة', desc: 'مكتبتك الخاصة من أجمل القصص' },
            ].map((item) => (
              <div
                key={item.step}
                className="glass-card p-6 text-center hover:border-gold/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="text-gold text-sm font-amiri mb-2">الخطوة {item.step}</div>
                <h3 className="font-amiri text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Theme showcase ── */}
      <section className="relative z-10 py-20 px-4 bg-night-mid/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-amiri text-4xl text-center mb-4 text-text-primary">
            اختر من مواضيعنا
          </h2>
          <p className="text-text-secondary text-center mb-12">
            قصص متنوعة تناسب كل ليلة
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {THEME_LIST.map((theme) => (
              <div
                key={theme.key}
                className="glass-card p-6 text-center group hover:border-gold/60 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              >
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {theme.emoji}
                </div>
                <h3 className="font-amiri text-xl font-bold text-gold mb-1">{theme.ar}</h3>
                <p className="text-text-muted text-xs leading-relaxed">{theme.description_ar}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-amiri text-4xl text-center mb-12 gold-gradient">
            اختر خطتك
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Free */}
            <div className="glass-card p-8 border-night-border">
              <div className="text-center mb-6">
                <p className="text-text-secondary text-sm mb-2">مجاني</p>
                <p className="font-amiri text-5xl font-bold text-text-primary">٠ ريال</p>
                <p className="text-text-muted text-sm mt-1">للأبد</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  '٣ قصص/أسبوع',
                  'جميع المواضيع',
                  'قصص مصوّرة',
                  'حفظ المفضلة',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-text-secondary">
                    <span className="text-success">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="btn-secondary w-full block text-center">
                ابدأ مجاناً
              </Link>
            </div>

            {/* Premium */}
            <div
              className="glass-card p-8 relative overflow-hidden"
              style={{ borderColor: 'rgba(244, 200, 66, 0.5)' }}
            >
              <div
                className="absolute top-4 left-4 bg-gold text-night-deep text-xs font-bold px-3 py-1 rounded-full"
                dir="rtl"
              >
                مميز ✦
              </div>
              <div className="text-center mb-6">
                <p className="text-gold text-sm mb-2">مميز</p>
                <p className="font-amiri text-5xl font-bold text-gold">٢٩ ريال</p>
                <p className="text-text-muted text-sm mt-1">شهرياً</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  'قصص غير محدودة',
                  'قصص بإسم طفلك',
                  'تخصيص العمر والموضوع',
                  'حفظ غير محدود',
                  'أولوية في التوليد',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-text-primary">
                    <span className="text-gold">✦</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="btn-primary w-full block text-center">
                اشتركي الآن
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer CTA ── */}
      <section className="relative z-10 py-20 px-4 text-center bg-night-mid/30">
        <div className="max-w-lg mx-auto">
          <div className="text-6xl mb-4">🌟</div>
          <h2 className="font-amiri text-4xl font-bold mb-4">
            ابدئي رحلة القصص الليلة
          </h2>
          <p className="text-text-secondary mb-8">
            أكثر من ألف قصة تنتظر طفلك — جديدة كل ليلة
          </p>
          <Link href="/signup" className="btn-primary text-xl px-12 py-4">
            ابدأ مجاناً ✨
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-night-border py-8 px-4 text-center text-text-muted text-sm">
        <p className="font-amiri text-lg text-gold mb-2">حكايتي</p>
        <p>قصص نوم عربية مصوّرة للأطفال</p>
      </footer>
    </div>
  )
}
