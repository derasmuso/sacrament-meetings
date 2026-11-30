import type { NextAuthConfig } from 'next-auth';

function isAdminPath(pathname: string) {
    return (
        pathname === '/meetings/new' ||
        /^\/meetings\/[^/]+\/edit\/?$/.test(pathname)
    );
}

export const authConfig = {
    pages: {
        signIn: '/login',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;

            if (isAdminPath(nextUrl.pathname)) {
                return isLoggedIn;
            }

            if (nextUrl.pathname === '/login' && isLoggedIn) {
                return Response.redirect(new URL('/meetings', nextUrl));
            }

            return true;
        },
    },
    providers: [],
} satisfies NextAuthConfig;