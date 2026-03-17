import { createServiceSupabaseClient } from './supabase-server'

type AccessResult =
  | { allowed: true }
  | { allowed: false; reason: 'weekly_limit'; resetDate: string }

/** Returns last Monday midnight in AST (UTC+3) */
function getLastMondayMidnightAST(): Date {
  const nowUTC = new Date()
  // Shift to AST (UTC+3)
  const nowAST = new Date(nowUTC.getTime() + 3 * 60 * 60 * 1000)

  const day = nowAST.getUTCDay() // 0=Sun, 1=Mon … 6=Sat
  const daysToLastMonday = day === 0 ? 6 : day - 1

  const lastMonday = new Date(nowAST)
  lastMonday.setUTCDate(nowAST.getUTCDate() - daysToLastMonday)
  lastMonday.setUTCHours(0, 0, 0, 0) // midnight AST = midnight UTC+3

  // Convert back to UTC
  return new Date(lastMonday.getTime() - 3 * 60 * 60 * 1000)
}

/** Returns the date of the coming Monday (or today if it is Monday before midnight AST) */
function getNextMondayAST(): Date {
  const nowUTC = new Date()
  const nowAST = new Date(nowUTC.getTime() + 3 * 60 * 60 * 1000)
  const day = nowAST.getUTCDay()
  const daysUntilMonday = day === 0 ? 1 : 8 - day

  const nextMonday = new Date(nowAST)
  nextMonday.setUTCDate(nowAST.getUTCDate() + daysUntilMonday)
  nextMonday.setUTCHours(0, 0, 0, 0)
  return nextMonday
}

export async function checkAndUpdateAccess(userId: string): Promise<AccessResult> {
  const supabase = createServiceSupabaseClient()

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('tier, weekly_story_count, week_reset_at')
    .eq('id', userId)
    .single()

  if (error || !profile) {
    // Allow access if we can't fetch profile (fail open)
    return { allowed: true }
  }

  if (profile.tier === 'premium') {
    return { allowed: true }
  }

  const lastMondayUTC = getLastMondayMidnightAST()
  const weekResetAt = new Date(profile.week_reset_at)
  let currentCount = profile.weekly_story_count

  // Reset if the stored week_reset_at is before last Monday midnight AST
  if (weekResetAt < lastMondayUTC) {
    currentCount = 0
    await supabase
      .from('profiles')
      .update({ weekly_story_count: 0, week_reset_at: new Date().toISOString() })
      .eq('id', userId)
  }

  if (currentCount >= 3) {
    const nextMonday = getNextMondayAST()
    const resetDate = nextMonday.toLocaleDateString('ar-SA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'Asia/Riyadh',
    })
    return { allowed: false, reason: 'weekly_limit', resetDate }
  }

  // Increment count
  await supabase
    .from('profiles')
    .update({ weekly_story_count: currentCount + 1 })
    .eq('id', userId)

  return { allowed: true }
}
