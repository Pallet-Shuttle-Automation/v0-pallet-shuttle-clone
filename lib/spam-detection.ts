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
 */
export function detectGibberish(text: string): SpamCheckResult {
  if (!text || text.length < 3) {
    return { isSpam: false }
  }

  // Check for long strings without spaces (common in bot spam)
  const words = text.split(/\s+/)
  for (const word of words) {
    // Skip URLs and email addresses
    if (word.includes('@') || word.includes('://')) continue
    
    // Flag words longer than 20 chars without hyphens or underscores
    if (word.length > 20 && !word.includes('-') && !word.includes('_')) {
      return { isSpam: true, reason: 'Contains unusually long words without spaces' }
    }
  }

  // Check vowel-to-consonant ratio for Latin text
  const latinText = text.replace(/[^a-zA-Z]/g, '')
  if (latinText.length >= 10) {
    const vowels = (latinText.match(/[aeiouAEIOU]/g) || []).length
    const consonants = latinText.length - vowels
    const vowelRatio = vowels / latinText.length

    // Very low vowel ratio indicates gibberish (like "GzTCMOVdkhIFUbi")
    if (vowelRatio < 0.15 && latinText.length > 8) {
      return { isSpam: true, reason: 'Text has unusually low vowel ratio (likely gibberish)' }
    }

    // Check for long consonant strings (5+ consonants in a row)
    if (/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]{6,}/i.test(text)) {
      return { isSpam: true, reason: 'Contains long consonant strings' }
    }
  }

  // Check for random capital letter patterns
  const capsPattern = text.match(/[A-Z][a-z]?[A-Z][a-z]?[A-Z]/g)
  if (capsPattern && capsPattern.length > 2) {
    return { isSpam: true, reason: 'Contains suspicious capitalization patterns' }
  }

  return { isSpam: false }
}

/**
 * Check if an email address is suspicious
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

  // Check for disposable email domains
  if (DISPOSABLE_EMAIL_DOMAINS.some(d => domain === d || domain.endsWith('.' + d))) {
    return { isSpam: true, reason: 'Disposable email domain detected' }
  }

  // Check for suspicious Gmail patterns (many dots like a.b.c.d.e@gmail.com)
  if (domain === 'gmail.com') {
    const dotCount = (localPart.match(/\./g) || []).length
    if (dotCount >= 4) {
      return { isSpam: true, reason: 'Suspicious Gmail address with many dots' }
    }
  }

  // Check for gibberish in email local part
  if (localPart.length > 5) {
    const gibberishCheck = detectGibberish(localPart.replace(/[._-]/g, ''))
    if (gibberishCheck.isSpam) {
      return { isSpam: true, reason: 'Email contains gibberish text' }
    }
  }

  // Check for random number patterns in local part
  const numbers = localPart.replace(/[^0-9]/g, '')
  const letters = localPart.replace(/[^a-zA-Z]/g, '')
  if (numbers.length > 6 && letters.length < 3) {
    return { isSpam: true, reason: 'Email has suspicious number patterns' }
  }

  return { isSpam: false }
}

/**
 * Check if the form was submitted too quickly (bot behavior)
 */
export function validateTiming(formLoadTimestamp: number, minSeconds: number = 3): SpamCheckResult {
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
 */
export async function verifyRecaptcha(token: string, secretKey: string, minScore: number = 0.6): Promise<SpamCheckResult> {
  if (!token) {
    return { isSpam: true, reason: 'Missing reCAPTCHA token' }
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

/**
 * Run all spam checks on form data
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

  // Check honeypot fields
  if (honeypotFields) {
    const honeypotResult = validateHoneypot(honeypotFields)
    if (honeypotResult.isSpam) {
      console.log('[Spam Detection] Honeypot triggered:', honeypotResult.reason)
      return honeypotResult
    }
  }

  // Check timing
  if (formLoadTimestamp) {
    const timingResult = validateTiming(formLoadTimestamp)
    if (timingResult.isSpam) {
      console.log('[Spam Detection] Timing check failed:', timingResult.reason)
      return timingResult
    }
  }

  // Check email
  if (email) {
    const emailResult = detectSuspiciousEmail(email)
    if (emailResult.isSpam) {
      console.log('[Spam Detection] Suspicious email:', emailResult.reason)
      return emailResult
    }
  }

  // Check text fields for gibberish
  for (const [field, value] of Object.entries(textFields)) {
    if (value) {
      const gibberishResult = detectGibberish(value)
      if (gibberishResult.isSpam) {
        console.log(`[Spam Detection] Gibberish in field "${field}":`, gibberishResult.reason)
        return gibberishResult
      }
    }
  }

  // Check reCAPTCHA
  if (recaptchaToken && recaptchaSecretKey) {
    const recaptchaResult = await verifyRecaptcha(recaptchaToken, recaptchaSecretKey)
    if (recaptchaResult.isSpam) {
      console.log('[Spam Detection] reCAPTCHA failed:', recaptchaResult.reason)
      return recaptchaResult
    }
  }

  return { isSpam: false }
}
