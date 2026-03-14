// src/data/rewards.js
// To add a photo later: import zaatarImg from '../assets/images/zaatar.jpg'
// then set image: zaatarImg on the relevant reward.

export const REWARDS = [
  { pts: 100, name: 'Zaatar Manaeesh',  price: '€6',  image: null },
  { pts: 160, name: 'Any Dip',          price: '€8',  image: null, subtitle: 'Hummus / Moutabal / Labneh' },
  { pts: 160, name: 'Falafel Sandwich', price: '€8',  image: null },
  { pts: 200, name: 'Taouk Sandwich',   price: '€10', image: null },
  { pts: 200, name: 'Arayes Kafta',     price: '€10', image: null },
  { pts: 240, name: 'Trio Dips',        price: '€12', image: null },
  { pts: 240, name: 'Chicken Wings',    price: '€12', image: null },
  { pts: 280, name: 'Mixed Grill',      price: '€14', image: null },
  { pts: 320, name: 'Lebanese Bowl',    price: '€16', image: null },
]

// Emoji fallbacks for reward placeholder images
const REWARD_EMOJIS = {
  'Zaatar Manaeesh': '🫓',
  'Any Dip': '🫙',
  'Falafel Sandwich': '🥙',
  'Taouk Sandwich': '🥙',
  'Arayes Kafta': '🥩',
  'Trio Dips': '🫙',
  'Chicken Wings': '🍗',
  'Mixed Grill': '🍢',
  'Lebanese Bowl': '🥣',
}
export function getRewardEmoji(name) {
  return REWARD_EMOJIS[name] || '🍽️'
}

export const TIERS = [
  {
    id: 'guest',
    name: 'Guest',
    minPts: 0,
    maxPts: 499,
    minVisits: 0,
    maxVisits: 14,
    multiplier: '1×',
    multiplierValue: 1,
    color: 'bg-gray-100 text-gray-600',
    borderColor: 'border-gray-200',
    badgeColor: 'bg-gray-200 text-gray-600',
    description: 'Welcome to the table',
  },
  {
    id: 'friend',
    name: 'Friend',
    minPts: 500,
    maxPts: 1499,
    minVisits: 15,
    maxVisits: 39,
    multiplier: '1.5×',
    multiplierValue: 1.5,
    color: 'bg-teal-50 text-mesa-teal',
    borderColor: 'border-mesa-teal',
    badgeColor: 'bg-mesa-teal text-white',
    description: 'A familiar face at Mesa',
  },
  {
    id: 'family',
    name: 'Family',
    minPts: 1500,
    maxPts: Infinity,
    minVisits: 40,
    maxVisits: Infinity,
    multiplier: '2×',
    multiplierValue: 2,
    color: 'bg-amber-50 text-amber-700',
    borderColor: 'border-mesa-gold',
    badgeColor: 'bg-mesa-gold text-white',
    description: 'Part of the Bey Cook family',
  },
]

/** Tier based on OR logic: reaches tier if pts OR visits cross either threshold */
export function getTierForUser(pts, visits = 0) {
  if (pts >= 1500 || visits >= 40) return TIERS[2]
  if (pts >= 500 || visits >= 15) return TIERS[1]
  return TIERS[0]
}

/** Backward-compat alias */
export function getTierForPoints(pts) {
  return getTierForUser(pts, 0)
}

/** Returns the next reward the user hasn't earned enough points for yet */
export function getNextReward(pts) {
  return REWARDS.find(r => r.pts > pts) || REWARDS[REWARDS.length - 1]
}

/** Returns the next tier thresholds to work toward based on current pts + visits */
export function getNextTierThresholds(pts, visits = 0) {
  if (pts < 500 && visits < 15) {
    return { tier: TIERS[1], ptsTarget: 500, visitsTarget: 15 }
  }
  if (pts < 1500 && visits < 40) {
    return { tier: TIERS[2], ptsTarget: 1500, visitsTarget: 40 }
  }
  return null // already at max
}
