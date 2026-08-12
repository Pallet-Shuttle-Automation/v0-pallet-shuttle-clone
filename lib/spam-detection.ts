// Spam detection utilities for form submissions

// List of known disposable/temporary email domains
const DISPOSABLE_EMAIL_DOMAINS = [
  'tuta.io', 'tutanota.com', 'guerrillamail.com', 'guerrillamail.info',
  'guerrillamail.net', 'guerrillamail.org', 'sharklasers.com', 'grr.la',
  'guerrillamailblock.com', 'pokemail.net', 'spam4.me', 'temp-mail.org',
  'tempmail.com', 'throwaway.email', 'mailinator.com', 'maildrop.cc',
  'yopmail.com', '10minutemail.com', 'minutemail.com', 'tempinbox.com',
  'mohmal.com', 'getnada.com', 'emailondeck.com', 'trashmail.com',
  'dispostable.com', 'tempr.email', 'fakeinbox.com', 'emailfake.com',
  'emkei.cz', 'anonymousemail.me', 'protonmail.com', 'cock.li', 'airmail.cc',
  'mytemp.email', 'tmpmail.org', 'tmpmail.net', 'temp-mail.io', 'burnermail.io'
]

interface SpamCheckResult {
  isSpam: boolean
  reason?: string
}

/**
 * Check if the text contains gibberish patterns typical of bot spam
 * Made lenient to avoid blocking legitimate users - only catches obvious spam
 */
export function detectGibberish(text: string): SpamCheckResult {
  if (!text || text.length < 5) {
    return { isSpam: false }
  }

  // Check for very long strings without spaces (common in bot spam like "NPOZdiMrZIPzbWENDrKoZWXP")
  const words = text.split(/\s+/)
  for (const word of words) {
    // Skip URLs, email addresses, and common business terms
    if (word.includes('@') || word.includes('://') || word.includes('.com') || word.includes('.net')) continue
    
    // Only flag words longer than 25 chars (very generous for real names/companies)
    if (word.length > 25 && !word.includes('-') && !word.includes('_')) {
      return { isSpam: true, reason: 'Contains unusually long words without spaces' }
    }
  }

  // Check vowel-to-consonant ratio for Latin text (only flag extreme cases)
  const latinText = text.replace(/[^a-zA-Z]/g, '')
  if (latinText.length >= 12) {
    const vowels = (latinText.match(/[aeiouAEIOU]/g) || []).length
    const vowelRatio = vowels / latinText.length

    // Very low vowel ratio indicates gibberish (like "GzTCMOVdkhIFUbi")
    // Only flag when ratio is extremely low AND text is long enough
    if (vowelRatio < 0.1 && latinText.length > 12) {
      return { isSpam: true, reason: 'Text has unusually low vowel ratio (likely gibberish)' }
    }

    // Check for very long consonant strings (8+ consonants in a row - very obvious spam)
    if (/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]{8,}/i.test(text)) {
      return { isSpam: true, reason: 'Contains long consonant strings' }
    }
  }

  return { isSpam: false }
}

/**
 * Check if an email address is suspicious
 * Focused on catching obviously fake emails while allowing legitimate ones
 */
export function detectSuspiciousEmail(email: string): SpamCheckResult {
  if (!email) {
    return { isSpam: false }
  }

  const normalizedEmail = email.toLowerCase().trim()
  const [localPart, domain] = normalizedEmail.split('@')

  if (!domain) {
    return { isSpam: true, reason: 'Invalid email format' }
  }

  // Check for disposable email domains (these are almost always spam)
  if (DISPOSABLE_EMAIL_DOMAINS.some(d => domain === d || domain.endsWith('.' + d))) {
    return { isSpam: true, reason: 'Disposable email domain detected' }
  }

  // Check for extremely suspicious Gmail patterns (5+ dots like a.b.c.d.e.f@gmail.com)
  if (domain === 'gmail.com') {
    const dotCount = (localPart.match(/\./g) || []).length
    if (dotCount >= 5) {
      return { isSpam: true, reason: 'Suspicious Gmail address with many dots' }
    }
  }

  return { isSpam: false }
}

/**
 * Check if the form was submitted too quickly (bot behavior)
 * Using 2 seconds as minimum - generous for real users
 */
export function validateTiming(formLoadTimestamp: number, minSeconds: number = 2): SpamCheckResult {
  const now = Date.now()
  const elapsedSeconds = (now - formLoadTimestamp) / 1000

  if (elapsedSeconds < minSeconds) {
    return { isSpam: true, reason: `Form submitted too quickly (${elapsedSeconds.toFixed(1)}s < ${minSeconds}s minimum)` }
  }

  return { isSpam: false }
}

/**
 * Validate honeypot fields are empty (bots typically fill hidden fields)
 */
export function validateHoneypot(honeypotValues: Record<string, string>): SpamCheckResult {
  for (const [field, value] of Object.entries(honeypotValues)) {
    if (value && value.trim() !== '') {
      return { isSpam: true, reason: `Honeypot field "${field}" was filled` }
    }
  }

  return { isSpam: false }
}

/**
 * Verify reCAPTCHA v3 token
 * Using 0.5 threshold (Google's default) to avoid blocking legitimate users
 */
export async function verifyRecaptcha(token: string, secretKey: string, minScore: number = 0.5): Promise<SpamCheckResult> {
  if (!token) {
    // Don't block if reCAPTCHA token is missing - could be a browser issue
    console.log('[Spam Detection] reCAPTCHA token missing, allowing submission')
    return { isSpam: false }
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: secretKey,
        response: token,
      }),
    })

    const data = await response.json()

    if (!data.success) {
      return { isSpam: true, reason: 'reCAPTCHA verification failed' }
    }

    if (data.score < minScore) {
      return { isSpam: true, reason: `reCAPTCHA score too low (${data.score} < ${minScore})` }
    }

    return { isSpam: false }
  } catch {
    // If reCAPTCHA fails, don't block the submission but log it
    console.error('reCAPTCHA verification error')
    return { isSpam: false }
  }
}

/** Strict verification for high-value forms such as RFI. Missing tokens and
 * provider/network failures are rejected instead of silently allowed. */
export async function verifyRecaptchaStrict(
  token: string,
  secretKey: string,
  expectedAction: string,
  allowedHostnames: string[],
  minScore: number = 0.5,
): Promise<SpamCheckResult> {
  if (!token || !secretKey) {
    return { isSpam: true, reason: 'reCAPTCHA token is missing' }
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: secretKey, response: token }),
    })
    if (!response.ok) return { isSpam: true, reason: 'reCAPTCHA service unavailable' }

    const data = await response.json()
    if (!data.success) {
      const codes: string[] = Array.isArray(data['error-codes']) ? data['error-codes'] : []
      // "browser-error" means the reCAPTCHA client script could not execute in the
      // visitor's browser (sandboxed/cross-origin iframe, blocked third-party
      // cookies, or an extension blocking Google scripts). This is an environment
      // limitation, not evidence of a bot, so it is reported as "unavailable"
      // rather than a hard spam verdict. The caller falls back to the other
      // spam signals (honeypot, timing, gibberish, email) in this case.
      if (codes.includes('browser-error')) {
        return { isSpam: false, reason: 'reCAPTCHA unavailable in this browser (browser-error)' }
      }
      return { isSpam: true, reason: `reCAPTCHA verification failed${codes.length ? ` (${codes.join(', ')})` : ''}` }
    }
    if (data.action !== expectedAction) return { isSpam: true, reason: 'reCAPTCHA action mismatch' }
    if (typeof data.score !== 'number' || data.score < minScore) {
      return { isSpam: true, reason: `reCAPTCHA score too low (${data.score} < ${minScore})` }
    }
    if (!data.hostname || (allowedHostnames.length > 0 && !allowedHostnames.includes(data.hostname))) {
      return { isSpam: true, reason: 'reCAPTCHA hostname mismatch' }
    }
    return { isSpam: false }
  } catch {
    return { isSpam: true, reason: 'reCAPTCHA verification error' }
  }
}

/**
 * Run all spam checks on form data
 * Uses a scoring system - only blocks when multiple spam signals are detected
 * OR when honeypot is triggered (definite bot)
 */
export async function runSpamChecks(options: {
  textFields: Record<string, string>
  email?: string
  honeypotFields?: Record<string, string>
  formLoadTimestamp?: number
  recaptchaToken?: string
  recaptchaSecretKey?: string
}): Promise<SpamCheckResult> {
  const { textFields, email, honeypotFields, formLoadTimestamp, recaptchaToken, recaptchaSecretKey } = options

  // Honeypot is definite bot - block immediately
  if (honeypotFields) {
    const honeypotResult = validateHoneypot(honeypotFields)
    if (honeypotResult.isSpam) {
      console.log('[Spam Detection] Honeypot triggered:', honeypotResult.reason)
      return honeypotResult
    }
  }

  // Collect spam signals (but don't block on single signal except honeypot)
  let spamScore = 0
  const spamReasons: string[] = []

  // Check timing (adds 1 point)
  if (formLoadTimestamp) {
    const timingResult = validateTiming(formLoadTimestamp)
    if (timingResult.isSpam) {
      spamScore += 1
      spamReasons.push(timingResult.reason || 'Timing check failed')
    }
  }

  // Check email (adds 2 points for disposable domains)
  if (email) {
    const emailResult = detectSuspiciousEmail(email)
    if (emailResult.isSpam) {
      spamScore += 2
      spamReasons.push(emailResult.reason || 'Suspicious email')
    }
  }

  // Check text fields for gibberish (adds 2 points per field)
  let gibberishFieldCount = 0
  for (const [field, value] of Object.entries(textFields)) {
    if (value) {
      const gibberishResult = detectGibberish(value)
      if (gibberishResult.isSpam) {
        gibberishFieldCount++
        spamReasons.push(`${field}: ${gibberishResult.reason}`)
      }
    }
  }
  // Only add to score if multiple fields have gibberish (strong signal of bot)
  if (gibberishFieldCount >= 2) {
    spamScore += 3
  } else if (gibberishFieldCount === 1) {
    spamScore += 1
  }

  // Check reCAPTCHA (adds 2 points if failed)
  if (recaptchaToken && recaptchaSecretKey) {
    const recaptchaResult = await verifyRecaptcha(recaptchaToken, recaptchaSecretKey)
    if (recaptchaResult.isSpam) {
      spamScore += 2
      spamReasons.push(recaptchaResult.reason || 'reCAPTCHA failed')
    }
  }

  // Only block if spam score is 3+ (multiple signals)
  if (spamScore >= 3) {
    console.log(`[Spam Detection] Blocked submission (score: ${spamScore}):`, spamReasons)
    return { isSpam: true, reason: spamReasons[0] }
  }

  if (spamScore > 0) {
    console.log(`[Spam Detection] Suspicious but allowed (score: ${spamScore}):`, spamReasons)
  }

  return { isSpam: false }
}
