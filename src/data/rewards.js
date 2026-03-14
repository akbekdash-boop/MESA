export const REWARDS = [
  { id: 'r1', name: 'Zaatar Manaeesh', pts: 100, value: '€6', emoji: '🫓' },
  { id: 'r2', name: 'Any Dip', subtitle: 'Hummus / Moutabal / Labneh', pts: 160, value: '€8', emoji: '🫙' },
  { id: 'r3', name: 'Falafel Sandwich', pts: 160, value: '€8', emoji: '🥙' },
  { id: 'r4', name: 'Taouk Sandwich', pts: 200, value: '€10', emoji: '🥙' },
  { id: 'r5', name: 'Arayes Kafta', pts: 200, value: '€10', emoji: '🥩' },
  { id: 'r6', name: 'Trio Dips', pts: 240, value: '€12', emoji: '🫙' },
  { id: 'r7', name: 'Chicken Wings', pts: 240, value: '€12', emoji: '🍗' },
  { id: 'r8', name: 'Mixed Grill', pts: 280, value: '€14', emoji: '🍢' },
  { id: 'r9', name: 'Lebanese Bowl', pts: 320, value: '€16', emoji: '🥣' },
]

export const TIERS = [
  {
    id: 'dayf',
    name: 'Dayf',
    label: 'Guest',
    min: 0,
    max: 499,
    multiplier: '1×',
    color: 'bg-gray-100 text-gray-600',
    borderColor: 'border-gray-200',
    badgeColor: 'bg-gray-200 text-gray-600',
    description: 'Welcome to the table',
  },
  {
    id: 'sadiq',
    name: 'Sadiq',
    label: 'Friend',
    min: 500,
    max: 1499,
    multiplier: '1.5×',
    color: 'bg-teal-50 text-mesa-teal',
    borderColor: 'border-mesa-teal',
    badgeColor: 'bg-mesa-teal text-white',
    description: 'A familiar face at Mesa',
  },
  {
    id: 'ahlan',
    name: 'Ahlan',
    label: 'Family',
    min: 1500,
    max: Infinity,
    multiplier: '2×',
    color: 'bg-amber-50 text-amber-700',
    borderColor: 'border-mesa-gold',
    badgeColor: 'bg-mesa-gold text-white',
    description: 'Part of the Bey Cook family',
  },
]

export function getTierForPoints(pts) {
  return TIERS.find(t => pts >= t.min && pts <= t.max) || TIERS[0]
}

export function getNextReward(pts) {
  return REWARDS.find(r => r.pts > pts) || REWARDS[REWARDS.length - 1]
}
