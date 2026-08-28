import { createHmac, pbkdf2Sync, randomBytes, timingSafeEqual } from "crypto"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export const ADMIN_SESSION_COOKIE = "strix_admin_session"
export const OWNER_SESSION_COOKIE = "gohere_owner_session"
const ADMIN_SESSION_TTL_MS = 1000 * 60 * 60 * 12
const OWNER_SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30

type AdminSession = {
    email: string
    expiresAt: number
}

type OwnerAccount = {
    id: string
    name: string
    email: string
    passwordHash: string
    passwordSalt: string
    emailVerified: boolean
    createdAt: number
    updatedAt: number
}

const ownerAccounts = new Map<string, OwnerAccount>()
const pendingVerificationTokens = new Map<string, { email: string; expiresAt: number }>()
const pendingPasswordResetTokens = new Map<string, { email: string; expiresAt: number }>()

function getAdminEmail() {
    return process.env.ADMIN_EMAIL ?? ""
}

function getAdminPassword() {
    return process.env.ADMIN_PASSWORD ?? ""
}

function getSessionSecret() {
    return process.env.ADMIN_SESSION_SECRET ?? process.env.NEXTAUTH_SECRET ?? "gohere-dev-secret"
}

function base64UrlEncode(value: string) {
    return Buffer.from(value).toString("base64url")
}

function base64UrlDecode(value: string) {
    return Buffer.from(value, "base64url").toString("utf8")
}

function signPayload(payload: string) {
    const secret = getSessionSecret()
    return createHmac("sha256", secret).update(payload).digest("base64url")
}

function hashPassword(password: string, salt: string) {
    return pbkdf2Sync(password, salt, 100_000, 32, "sha256").toString("hex")
}

export function isValidAdminCredentials(email: string, password: string) {
    return email === getAdminEmail() && password === getAdminPassword()
}

export function createOwnerAccount(name: string, email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase()
    const existing = ownerAccounts.get(normalizedEmail)
    if (existing) {
        return { ok: false, message: "An owner account already exists for this email." }
    }

    const salt = randomBytes(16).toString("hex")
    const account: OwnerAccount = {
        id: `owner_${randomBytes(12).toString("hex")}`,
        name: name.trim(),
        email: normalizedEmail,
        passwordHash: hashPassword(password, salt),
        passwordSalt: salt,
        emailVerified: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
    }

    ownerAccounts.set(normalizedEmail, account)

    const token = randomBytes(32).toString("hex")
    pendingVerificationTokens.set(token, { email: normalizedEmail, expiresAt: Date.now() + 1000 * 60 * 60 * 24 })

    return { ok: true, account, verificationToken: token, verificationUrl: `/verify-email?token=${token}` }
}

export function verifyOwnerEmailToken(token: string) {
    const pending = pendingVerificationTokens.get(token)
    if (!pending) return { ok: false, message: "Verification token is invalid or expired." }
    if (pending.expiresAt < Date.now()) {
        pendingVerificationTokens.delete(token)
        return { ok: false, message: "Verification token has expired." }
    }

    const account = ownerAccounts.get(pending.email)
    if (!account) {
        pendingVerificationTokens.delete(token)
        return { ok: false, message: "Account could not be found." }
    }

    account.emailVerified = true
    account.updatedAt = Date.now()
    pendingVerificationTokens.delete(token)
    return { ok: true, account }
}

export function isValidOwnerCredentials(email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase()
    const account = ownerAccounts.get(normalizedEmail)
    if (!account) return false
    const providedHash = hashPassword(password, account.passwordSalt)
    return timingSafeEqual(Buffer.from(account.passwordHash), Buffer.from(providedHash))
}

export function requestOwnerPasswordReset(email: string) {
    const normalizedEmail = email.trim().toLowerCase()
    const account = ownerAccounts.get(normalizedEmail)
    if (!account) {
        return { ok: true, message: "If that email is registered, a reset link will be sent." }
    }

    const token = randomBytes(24).toString("hex")
    pendingPasswordResetTokens.set(token, { email: normalizedEmail, expiresAt: Date.now() + 1000 * 60 * 60 })
    return { ok: true, resetUrl: `/reset-password?token=${token}` }
}

export function resetOwnerPassword(token: string, newPassword: string) {
    const pending = pendingPasswordResetTokens.get(token)
    if (!pending) return { ok: false, message: "Reset token is invalid or expired." }
    if (pending.expiresAt < Date.now()) {
        pendingPasswordResetTokens.delete(token)
        return { ok: false, message: "Reset token has expired." }
    }

    const account = ownerAccounts.get(pending.email)
    if (!account) {
        pendingPasswordResetTokens.delete(token)
        return { ok: false, message: "Account could not be found." }
    }

    const salt = randomBytes(16).toString("hex")
    account.passwordSalt = salt
    account.passwordHash = hashPassword(newPassword, salt)
    account.updatedAt = Date.now()
    pendingPasswordResetTokens.delete(token)
    return { ok: true, message: "Password reset successfully." }
}

export function createAdminSessionToken(email: string) {
    const session: AdminSession = {
        email,
        expiresAt: Date.now() + ADMIN_SESSION_TTL_MS,
    }

    const payload = base64UrlEncode(JSON.stringify(session))
    const signature = signPayload(payload)
    return `${payload}.${signature}`
}

export function createOwnerSessionToken(email: string) {
    const session: AdminSession = {
        email,
        expiresAt: Date.now() + OWNER_SESSION_TTL_MS,
    }

    const payload = base64UrlEncode(JSON.stringify(session))
    const signature = signPayload(payload)
    return `${payload}.${signature}`
}

export function verifyAdminSessionToken(token?: string) {
    if (!token) return null
    const secret = getSessionSecret()
    if (!secret) return null

    const [payload, signature] = token.split(".")
    if (!payload || !signature) return null

    const expectedSignature = signPayload(payload)
    const provided = Buffer.from(signature)
    const expected = Buffer.from(expectedSignature)
    if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) return null

    try {
        const session = JSON.parse(base64UrlDecode(payload)) as AdminSession
        if (!session.email || session.expiresAt < Date.now()) return null
        if (session.email !== getAdminEmail()) return null
        return session
    } catch {
        return null
    }
}

export function verifyOwnerSessionToken(token?: string) {
    if (!token) return null
    const secret = getSessionSecret()
    if (!secret) return null

    const [payload, signature] = token.split(".")
    if (!payload || !signature) return null

    const expectedSignature = signPayload(payload)
    const provided = Buffer.from(signature)
    const expected = Buffer.from(expectedSignature)
    if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) return null

    try {
        const session = JSON.parse(base64UrlDecode(payload)) as AdminSession
        if (!session.email || session.expiresAt < Date.now()) return null
        if (!ownerAccounts.has(session.email.toLowerCase())) return null
        return session
    } catch {
        return null
    }
}

export async function getAdminSession() {
    const cookieStore = await cookies()
    const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value
    return verifyAdminSessionToken(token)
}

export async function getOwnerSession() {
    const cookieStore = await cookies()
    const token = cookieStore.get(OWNER_SESSION_COOKIE)?.value
    return verifyOwnerSessionToken(token)
}

export async function setAdminSessionCookie(email: string) {
    const cookieStore = await cookies()
    cookieStore.set(ADMIN_SESSION_COOKIE, createAdminSessionToken(email), {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: ADMIN_SESSION_TTL_MS / 1000,
    })
}

export async function setOwnerSessionCookie(email: string) {
    const cookieStore = await cookies()
    cookieStore.set(OWNER_SESSION_COOKIE, createOwnerSessionToken(email), {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: OWNER_SESSION_TTL_MS / 1000,
    })
}

export async function clearAdminSessionCookie() {
    const cookieStore = await cookies()
    cookieStore.set(ADMIN_SESSION_COOKIE, "", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 0,
    })
}

export async function clearOwnerSessionCookie() {
    const cookieStore = await cookies()
    cookieStore.set(OWNER_SESSION_COOKIE, "", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 0,
    })
}

export async function requireAdminSession() {
    const session = await getAdminSession()
    if (!session) {
        redirect("/login")
    }

    return session
}

export async function requireOwnerSession() {
    const session = await getOwnerSession()
    if (!session) {
        redirect("/login")
    }

    return session
}
