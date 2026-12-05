export interface RefreshSession{
	id: string
	jti: string
	tokenHash: string
	userId: string
	revokedAt: Temporal.Instant | null
	createdAt: Temporal.Instant
	expiresAt: Temporal.Instant
}