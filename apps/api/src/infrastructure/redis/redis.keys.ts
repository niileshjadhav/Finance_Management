export const RedisKeys = {
    refreshToken: (userId: string) => `auth_token:${userId}`,

    accessToken: (userId: string) => `access_token:${userId}`,

    userSession: (userId: string) => `user_session:${userId}`,

    notification: (userId: string) => `notification:${userId}`,

    cache: (key: string) => `cache:${key}`,
} as const;