import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { REWARDS, TIERS, getRewardEmoji, getNextTierThresholds } from '../data/rewards'
import { ACTIVE_CHALLENGES } from '../data/challenges'

// ─── Tier badge ──────────────────────────────────────────────────────────────
function TierBadge({ tier }) {
  const t = TIERS.find(t => t.name === tier) || TIERS[0]
  const icon = tier === 'Family' ? '✦' : tier === 'Friend' ? '◈' : '○'
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-dm font-semibold ${t.badgeColor}`}>
      {icon} {tier}
    </span>
  )
}

// ─── Reward card ─────────────────────────────────────────────────────────────
function RewardCard({ reward, userPoints, onRedeem }) {
  const canRedeem = userPoints >= reward.pts
  const emoji = getRewardEmoji(reward.name)
  return (
    <div className="flex-shrink-0 w-44 bg-white rounded-2xl p-4 shadow-mesa flex flex-col gap-3">
      <div className="w-full h-20 rounded-xl overflow-hidden">
        {reward.image ? (
          <img src={reward.image} alt={reward.name} style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: '12px' }} />
        ) : (
          <div className="w-full h-full bg-mesa-cream flex items-center justify-center text-4xl">
            <span role="img" aria-label={reward.name}>{emoji}</span>
          </div>
        )}
      </div>
      <div className="flex-1">
        <p className="font-playfair font-semibold text-mesa-navy text-sm leading-tight">{reward.name}</p>
        {reward.subtitle && (
          <p className="font-dm text-xs text-gray-400 mt-0.5 leading-tight">{reward.subtitle}</p>
        )}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-dm font-semibold text-gray-500">{reward.pts} pts</span>
        <span className="text-xs font-dm text-gray-400">{reward.price}</span>
      </div>
      <button
        onClick={() => canRedeem && onRedeem(reward)}
        className={`w-full py-2 rounded-xl text-xs font-dm font-semibold transition-all active:scale-95 ${
          canRedeem
            ? 'bg-mesa-coral text-white'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
      >
        {canRedeem ? 'Redeem' : `Need ${reward.pts - userPoints} more`}
      </button>
    </div>
  )
}

// ─── Redeem confirm modal ────────────────────────────────────────────────────
function RedeemModal({ reward, onConfirm, onCancel }) {
  const emoji = getRewardEmoji(reward.name)
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-8">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-3xl p-6 w-full max-w-sm shadow-mesa-lg fade-in">
        <div className="text-center mb-5">
          <span className="text-5xl">{emoji}</span>
          <h3 className="font-playfair font-semibold text-xl text-mesa-navy mt-3">{reward.name}</h3>
          <p className="font-dm text-gray-500 mt-1">Redeem for {reward.pts} Tawlet Points?</p>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-3 rounded-xl border-2 border-gray-200 font-dm font-semibold text-gray-600 active:scale-95">Cancel</button>
          <button onClick={onConfirm} className="flex-1 py-3 rounded-xl bg-mesa-coral text-white font-dm font-semibold active:scale-95">Confirm</button>
        </div>
      </div>
    </div>
  )
}

// ─── Segmented progress bar (challenges) ─────────────────────────────────────
function SegmentedBar({ total, filled }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`flex-1 h-2 rounded-full transition-colors ${i < filled ? 'bg-mesa-coral' : 'bg-gray-200'}`}
        />
      ))}
    </div>
  )
}

// ─── Mesa Card bundle card ───────────────────────────────────────────────────
const MESA_CARD_DEFS = [
  { id: 'sandwich',  name: '10 × Any Sandwich', was: 100, price: 82,  save: 18 },
  { id: 'dip',       name: '10 × Any Dip',       was: 80,  price: 65,  save: 19 },
  { id: 'drink',     name: '10 × Any Drink',      was: 30,  price: 24,  save: 20 },
  { id: 'salad',     name: '10 × Any Salad',      was: 90,  price: 74,  save: 18 },
  { id: 'mezze',     name: '10 × Mixed Mezze',    was: 120, price: 96,  save: 20 },
  { id: 'pastry',    name: '10 × Any Pastry',     was: 75,  price: 60,  save: 20 },
]

function MesaCardItem({ def, ownedCard, onBuy, onUse }) {
  const remaining = ownedCard?.remaining ?? 0
  const total = ownedCard?.total ?? 10
  const pct = ownedCard ? (remaining / total) * 100 : 0

  return (
    <div className="flex-shrink-0 w-48 bg-white rounded-2xl p-4 shadow-mesa flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <p className="font-playfair font-semibold text-mesa-navy text-sm leading-tight flex-1">{def.name}</p>
        <span className="ml-2 text-xs font-dm font-semibold bg-mesa-teal/10 text-mesa-teal px-2 py-0.5 rounded-full flex-shrink-0">
          Save {def.save}%
        </span>
      </div>
      <p className="font-dm text-xs text-gray-400">10 uses</p>
      <div>
        <span className="font-dm text-xs text-gray-400 line-through">€{def.was}</span>
        <span className="font-playfair font-bold text-mesa-navy text-xl ml-2">€{def.price}</span>
      </div>
      {ownedCard && (
        <div>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-mesa-teal rounded-full" style={{ width: `${pct}%` }} />
          </div>
          <p className="font-dm text-xs text-gray-400 mt-1">{remaining} of {total} uses left</p>
        </div>
      )}
      <button
        onClick={ownedCard && remaining > 0 ? () => onUse(def, ownedCard) : () => onBuy(def)}
        className={`w-full py-2.5 rounded-xl text-sm font-dm font-semibold transition-all active:scale-95 ${
          ownedCard && remaining > 0
            ? 'bg-mesa-navy text-mesa-cream'
            : ownedCard && remaining === 0
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-mesa-coral text-white'
        }`}
        disabled={ownedCard && remaining === 0}
      >
        {ownedCard ? (remaining > 0 ? 'Use now' : 'All used') : 'Buy'}
      </button>
      <p className="font-dm text-xs text-gray-400 text-center">Also earns Tawlet points at your tier rate.</p>
    </div>
  )
}

// ─── Tier comparison card ─────────────────────────────────────────────────────
function TierCard({ tier, currentTierName }) {
  const isActive = tier.name === currentTierName
  return (
    <div className={`flex-1 rounded-2xl p-3 border-2 transition-all ${
      isActive ? `${tier.color} border-mesa-coral` : 'bg-gray-50 border-gray-100 opacity-60'
    }`}>
      <div className="text-center">
        <p className="font-playfair font-semibold text-sm">{tier.name}</p>
        <p className="font-dm text-xs text-gray-500 mt-0.5">{tier.multiplier} pts</p>
        <p className="font-dm text-xs mt-1 text-gray-400">
          {tier.maxPts === Infinity ? `${tier.minPts}+ pts` : `${tier.minPts}–${tier.maxPts} pts`}
        </p>
        <p className="font-dm text-xs text-gray-400">or {tier.minVisits}+ visits</p>
        {isActive && (
          <span className="inline-block mt-1.5 text-xs font-dm font-semibold text-mesa-coral">You are here</span>
        )}
      </div>
    </div>
  )
}

// ─── Transaction row ──────────────────────────────────────────────────────────
function TransactionRow({ tx }) {
  const isEarned = tx.pts > 0
  return (
    <div className="flex items-center justify-between py-3 border-b border-mesa-cream last:border-0">
      <div>
        <p className="font-dm text-sm text-mesa-navy font-medium">{tx.description}</p>
        <p className="font-dm text-xs text-gray-400 mt-0.5">{tx.date}</p>
      </div>
      <span className={`font-dm font-semibold text-sm ml-4 flex-shrink-0 ${isEarned ? 'text-mesa-teal' : 'text-mesa-coral'}`}>
        {isEarned ? '+' : ''}{tx.pts} pts
      </span>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function HomeLoyalty() {
  const { user, redeemReward, openSheet, buyMesaCard } = useApp()
  const [redeemTarget, setRedeemTarget] = useState(null)
  const [redeemSuccess, setRedeemSuccess] = useState(null)

  const { points, visits, tier, transactions } = user

  // Next tier progress
  const nextTier = getNextTierThresholds(points, visits)
  const ptsTarget = nextTier?.ptsTarget ?? points
  const visitsTarget = nextTier?.visitsTarget ?? visits
  const ptsPct = nextTier ? Math.min((points / ptsTarget) * 100, 100) : 100
  const visitsPct = nextTier ? Math.min((visits / visitsTarget) * 100, 100) : 100

  // Smart nudge: whichever % is higher is "closer"
  const ptsRemaining = nextTier ? ptsTarget - points : 0
  const visitsRemaining = nextTier ? visitsTarget - visits : 0
  const ptsIsCloser = ptsPct >= visitsPct

  const confirmRedeem = () => {
    redeemReward(redeemTarget)
    setRedeemSuccess(redeemTarget.name)
    setRedeemTarget(null)
    setTimeout(() => setRedeemSuccess(null), 2500)
  }

  const handleUseCard = (def, ownedCard) => {
    openSheet('mesaCard', ownedCard)
  }

  const handleBuyCard = (def) => {
    buyMesaCard(def)
  }

  return (
    <div className="page-enter pb-8">

      {/* ── 1. Header ─────────────────────────────────────────────────────── */}
      <div className="px-5 pt-6 pb-4">
        <p className="font-playfair italic text-3xl text-mesa-navy">Ahlan, {user.name}</p>
        <p className="font-dm text-sm text-gray-500 mt-0.5">The Bey Cook welcomes you back</p>
        <div className="mt-3">
          <TierBadge tier={tier} />
        </div>
      </div>

      {/* ── 2. Points card with dual progress bars ────────────────────────── */}
      <div className="mx-5 bg-mesa-navy rounded-3xl p-5 relative overflow-hidden">
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/5" />
        <div className="relative">
          <p className="font-dm text-sm text-white/60 uppercase tracking-widest">Tawlet Points</p>
          <p className="font-playfair font-bold text-6xl text-white mt-1">{points}</p>

          {nextTier ? (
            <div className="mt-4 space-y-3">
              {/* Points bar */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-dm text-xs text-white/60">Points</span>
                  <span className="font-dm text-xs text-white/70">{points} / {ptsTarget} pts</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-mesa-coral rounded-full transition-all duration-1000" style={{ width: `${ptsPct}%` }} />
                </div>
              </div>
              {/* Visits bar */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-dm text-xs text-white/60">Visits</span>
                  <span className="font-dm text-xs text-white/70">{visits} / {visitsTarget} visits</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-mesa-teal rounded-full transition-all duration-1000" style={{ width: `${visitsPct}%` }} />
                </div>
              </div>
              {/* Smart nudge */}
              <p className="font-dm text-sm text-white/70 pt-1">
                {ptsIsCloser ? (
                  <>You're <span className="text-mesa-coral font-semibold">{ptsRemaining} pts</span> away — or just {visitsRemaining} more visits</>
                ) : (
                  <>Just <span className="text-mesa-coral font-semibold">{visitsRemaining} more visits</span> — or {ptsRemaining} pts away</>
                )}
              </p>
            </div>
          ) : (
            <p className="font-dm text-sm text-white/70 mt-3">You've reached the top tier — شكراً!</p>
          )}
        </div>
      </div>

      {/* ── 3. Earn points button ─────────────────────────────────────────── */}
      <div className="mx-5 mt-4">
        <button
          onClick={() => openSheet('qr')}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-mesa-navy text-mesa-cream rounded-2xl font-dm font-semibold text-base active:scale-95 transition-all"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>
            <rect x="14" y="14" width="3" height="3" rx="0.5"/><rect x="18" y="14" width="3" height="3" rx="0.5"/><rect x="14" y="18" width="3" height="3" rx="0.5"/><rect x="18" y="18" width="3" height="3" rx="0.5"/>
          </svg>
          Earn points
        </button>
      </div>

      {/* ── 4. Learn about rewards link ───────────────────────────────────── */}
      <div className="mx-5 mt-2 text-right">
        <button onClick={() => openSheet('tiers')} className="font-dm text-sm text-mesa-coral font-semibold active:opacity-70">
          Learn about your rewards →
        </button>
      </div>

      {/* ── 5. Reward catalogue ───────────────────────────────────────────── */}
      <div className="mt-5">
        <div className="flex items-center justify-between px-5 mb-3">
          <h2 className="font-playfair font-semibold text-lg text-mesa-navy">Redeem rewards</h2>
          <span className="font-dm text-xs text-mesa-coral font-semibold">{REWARDS.length} rewards</span>
        </div>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide px-5 pb-2">
          {REWARDS.map((reward, i) => (
            <RewardCard
              key={i}
              reward={reward}
              userPoints={points}
              onRedeem={setRedeemTarget}
            />
          ))}
        </div>
      </div>

      {/* ── 6. Mesa Cards ─────────────────────────────────────────────────── */}
      <div className="mt-6">
        <div className="px-5 mb-1">
          <h2 className="font-playfair font-semibold text-lg text-mesa-navy">Mesa Cards — buy ahead, save more</h2>
          <p className="font-dm text-xs text-gray-400 mt-0.5">Pre-load a bundle and never run out of your favourites</p>
        </div>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide px-5 py-3">
          {MESA_CARD_DEFS.map(def => {
            const owned = user.mesaCards.find(c => c.id === def.id) || null
            return (
              <MesaCardItem
                key={def.id}
                def={def}
                ownedCard={owned}
                onBuy={handleBuyCard}
                onUse={handleUseCard}
              />
            )
          })}
        </div>
      </div>

      {/* ── 7. Challenges ─────────────────────────────────────────────────── */}
      <div className="mx-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-playfair font-semibold text-lg text-mesa-navy">This month's challenges</h2>
          <span className="font-dm text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full">23 days left</span>
        </div>
        <div className="space-y-3">
          {ACTIVE_CHALLENGES.map(challenge => {
            const progress = user.challengeProgress?.[challenge.id]?.progress ?? 0
            const isCompleted = progress >= challenge.total || challenge.status === 'completed'
            const isLocked = challenge.requiredTier &&
              TIERS.findIndex(t => t.name === challenge.requiredTier) >
              TIERS.findIndex(t => t.name === tier)

            return (
              <div
                key={challenge.id}
                className={`rounded-2xl p-4 ${
                  isCompleted ? 'bg-mesa-teal/10' :
                  isLocked ? 'bg-gray-50 opacity-60' :
                  'bg-white shadow-mesa'
                }`}
              >
                {isLocked ? (
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🔒</span>
                    <div>
                      <p className="font-dm font-medium text-sm text-gray-500">{challenge.name}</p>
                      <p className="font-dm text-xs text-gray-400">Unlock at {challenge.requiredTier}</p>
                    </div>
                  </div>
                ) : isCompleted ? (
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">✅</span>
                    <div>
                      <p className="font-dm font-medium text-sm text-mesa-teal">{challenge.name}</p>
                      <p className="font-dm text-xs text-mesa-teal/70">Claimed — +{challenge.rewardPts} pts added</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <p className="font-dm font-medium text-sm text-mesa-navy">{challenge.name}</p>
                        <p className="font-dm text-xs text-gray-400 mt-0.5">{challenge.description}</p>
                      </div>
                      <span className="ml-3 flex-shrink-0 bg-mesa-coral/10 text-mesa-coral text-xs font-dm font-semibold px-2.5 py-1 rounded-full">
                        +{challenge.rewardPts} pts
                      </span>
                    </div>
                    <SegmentedBar total={challenge.total} filled={progress} />
                    <div className="flex items-center justify-between mt-2">
                      <p className="font-dm text-xs text-gray-500">{progress} of {challenge.total} {challenge.description.toLowerCase().includes('visit') ? 'visits' : 'steps'} this week</p>
                      <p className="font-dm text-xs text-gray-400">Expires in {challenge.expiresInDays} days</p>
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ── 8. Recent activity ────────────────────────────────────────────── */}
      <div className="mx-5 mt-6 bg-white rounded-2xl p-4 shadow-mesa">
        <h2 className="font-playfair font-semibold text-lg text-mesa-navy mb-2">Recent Activity</h2>
        {transactions.slice(0, 5).map((tx, i) => (
          <TransactionRow key={i} tx={tx} />
        ))}
      </div>

      {/* ── 9. Tier comparison row ─────────────────────────────────────────── */}
      <div className="mx-5 mt-5 mb-2">
        <h2 className="font-playfair font-semibold text-lg text-mesa-navy mb-3">Tawlet Tiers</h2>
        <div className="flex gap-2">
          {TIERS.map(t => (
            <TierCard key={t.id} tier={t} currentTierName={tier} />
          ))}
        </div>
      </div>

      {/* Redeem modal */}
      {redeemTarget && (
        <RedeemModal reward={redeemTarget} onConfirm={confirmRedeem} onCancel={() => setRedeemTarget(null)} />
      )}

      {/* Redeem success toast */}
      {redeemSuccess && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-mesa-teal text-white px-5 py-3 rounded-2xl shadow-mesa-lg font-dm font-semibold text-sm fade-in whitespace-nowrap">
          ✓ {redeemSuccess} redeemed!
        </div>
      )}
    </div>
  )
}
