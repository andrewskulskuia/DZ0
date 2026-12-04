export const ROUTES = {
    auth: {
        base: "/auth",
        signUp: "/sign-up",
        signIn: "/sign-in",
        refresh: "/refresh",
        logout: "/logout",
        me: "/me",
    },
    posts: {
        base: "/posts",
    },
    categories: {
        base: "/categories",
    },
} as const;