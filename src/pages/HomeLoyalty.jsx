import React, { useEffect, useRef, useState } from 'react'
import { useApp } from '../context/AppContext'
import { REWARDS, TIERS, getTierForPoints, getNextReward } from '../data/rewards'

function FoodIllustration({ emoji, size = 'md' }) {
  const sizes = { sm: 'w-12 h-12 text-2xl', md: 'w-16 h-16 text-3xl', lg: 'w-20 h-20 text-4xl' }
  return (
    <div className={`${sizes[size]} rounded-2xl bg-mesa-cream flex items-center justify-center flex-shrink-0`}>
      <span role="img">{emoji}</span>
    </div>
  )
}

function TierBadge({ tier }) {
  const t = TIERS.find(t => t.name === tier) || TIERS[0]
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-dm font-semibold ${t.badgeColor}`}>
      {tier === 'Dayf' && '○'}
      {tier === 'Sadiq' && '◈'}
      {tier === 'Ahlan' && '✦'}
      {tier}
    </span>
  )
}

function ProgressBar({ current, target }) {
  const pct = Math.min((current / target) * 100, 100)
  return (
    <div className="w-full h-2.5 bg-mesa-cream rounded-full overflow-hidden">
      <div
        className="h-full bg-mesa-coral rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

function RewardCard({ reward, userPoints, onRedeem }) {
  const canRedeem = userPoints >= reward.pts
  return (
    <div className="flex-shrink-0 w-44 bg-white rounded-2xl p-4 shadow-mesa flex flex-col gap-3">
      <div className="w-full h-20 rounded-xl bg-mesa-cream flex items-center justify-center text-4xl">
        <span role="img" aria-label={reward.name}>{reward.emoji}</span>
      </div>
      <div>
        <p className="font-playfair font-semibold text-mesa-navy text-sm leading-tight">{reward.name}</p>
        {reward.subtitle && (
          <p className="font-dm text-xs text-gray-400 mt-0.5 leading-tight">{reward.subtitle}</p>
        )}
      </div>
      <div className="flex items-center justify-between mt-auto">
        <span className="text-xs font-dm font-semibold text-gray-500">{reward.pts} pts</span>
        <span className="text-xs font-dm text-gray-400">{reward.value}</span>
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

function TierCard({ tier, currentTier }) {
  const isActive = tier.name === currentTier
  return (
    <div className={`flex-1 rounded-2xl p-3 border-2 transition-all ${
      isActive
        ? `${tier.color} ${tier.borderColor}`
        : 'bg-gray-50 border-gray-100 opacity-60'
    }`}>
      <div className="text-center">
        <p className="font-playfair font-semibold text-sm">{tier.name}</p>
        <p className="font-dm text-xs text-gray-500 mt-0.5">{tier.multiplier} pts</p>
        <p className="font-dm text-xs mt-1 text-gray-400">
          {tier.max === Infinity ? `${tier.min}+` : `${tier.min}–${tier.max}`}
        </p>
        {isActive && (
          <span className="inline-block mt-1.5 text-xs font-dm font-semibold text-mesa-coral">Current</span>
        )}
      </div>
    </div>
  )
}

function RedeemModal({ reward, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-8">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-3xl p-6 w-full max-w-sm shadow-mesa-lg fade-in">
        <div className="text-center mb-5">
          <span className="text-5xl">{reward.emoji}</span>
          <h3 className="font-playfair font-semibold text-xl text-mesa-navy mt-3">{reward.name}</h3>
          <p className="font-dm text-gray-500 mt-1">Redeem for {reward.pts} Tawlet Points?</p>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-3 rounded-xl border-2 border-gray-200 font-dm font-semibold text-gray-600 active:scale-95">
            Cancel
          </button>
          <button onClick={onConfirm} className="flex-1 py-3 rounded-xl bg-mesa-coral text-white font-dm font-semibold active:scale-95">
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}

export default function HomeLoyalty() {
  const { user, redeemReward } = useApp()
  const [redeemTarget, setRedeemTarget] = useState(null)
  const [redeemSuccess, setRedeemSuccess] = useState(null)
  const currentTier = getTierForPoints(user.points)
  const nextReward = getNextReward(user.points)
  const ptsToNext = nextReward ? Math.max(0, nextReward.pts - user.points) : 0

  const handleRedeem = (reward) => {
    setRedeemTarget(reward)
  }

  const confirmRedeem = () => {
    redeemReward(redeemTarget)
    setRedeemSuccess(redeemTarget.name)
    setRedeemTarget(null)
    setTimeout(() => setRedeemSuccess(null), 2500)
  }

  return (
    <div className="page-enter pb-6">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <p className="font-playfair italic text-3xl text-mesa-navy">
          Ahlan, {user.name}
        </p>
        <p className="font-dm text-sm text-gray-500 mt-0.5">The Bey Cook welcomes you back</p>
        <div className="mt-3">
          <TierBadge tier={user.tier || currentTier.name} />
        </div>
      </div>

      {/* Points balance card */}
      <div className="mx-5 bg-mesa-navy rounded-3xl p-5 relative overflow-hidden">
        {/* decorative */}
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/5" />
        <div className="relative">
          <p className="font-dm text-sm text-white/60 uppercase tracking-widest">Tawlet Points</p>
          <p className="font-playfair font-bold text-6xl text-white mt-1">{user.points}</p>
          <div className="mt-4">
            <ProgressBar current={user.points} target={nextReward?.pts || user.points} />
            <p className="font-dm text-sm text-white/70 mt-2">
              {ptsToNext > 0
                ? `${ptsToNext} pts to free ${nextReward?.name}`
                : `You can redeem ${nextReward?.name}!`
              }
            </p>
          </div>
        </div>
      </div>

      {/* Rewards catalogue */}
      <div className="mt-6">
        <div className="flex items-center justify-between px-5 mb-3">
          <h2 className="font-playfair font-semibold text-lg text-mesa-navy">Reward Catalogue</h2>
          <span className="font-dm text-xs text-mesa-coral font-semibold">{REWARDS.length} rewards</span>
        </div>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide px-5 pb-2">
          {REWARDS.map(reward => (
            <RewardCard
              key={reward.id}
              reward={reward}
              userPoints={user.points}
              onRedeem={handleRedeem}
            />
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="mx-5 mt-6 bg-white rounded-2xl p-4 shadow-mesa">
        <h2 className="font-playfair font-semibold text-lg text-mesa-navy mb-2">Recent Activity</h2>
        {user.transactions.slice(0, 5).map((tx, i) => (
          <TransactionRow key={i} tx={tx} />
        ))}
      </div>

      {/* Tier progress */}
      <div className="mx-5 mt-5 mb-2">
        <h2 className="font-playfair font-semibold text-lg text-mesa-navy mb-3">Tawlet Tiers</h2>
        <div className="flex gap-2">
          {TIERS.map(tier => (
            <TierCard key={tier.id} tier={tier} currentTier={user.tier || currentTier.name} />
          ))}
        </div>
        <p className="font-dm text-xs text-gray-400 text-center mt-3">
          Earn {TIERS[1].min - user.points > 0 ? TIERS[1].min - user.points : '0'} more pts to reach Sadiq
        </p>
      </div>

      {/* Redeem modal */}
      {redeemTarget && (
        <RedeemModal
          reward={redeemTarget}
          onConfirm={confirmRedeem}
          onCancel={() => setRedeemTarget(null)}
        />
      )}

      {/* Success toast */}
      {redeemSuccess && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-mesa-teal text-white px-5 py-3 rounded-2xl shadow-mesa-lg font-dm font-semibold text-sm fade-in whitespace-nowrap">
          ✓ {redeemSuccess} redeemed!
        </div>
      )}
    </div>
  )
}
