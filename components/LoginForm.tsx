'use client';

import { useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import { authenticate } from '@/lib/actions';

const labelClasses = 'block font-semibold mb-1';
const inputClasses =
    'block w-full rounded border border-gray-400 bg-white px-3 py-2 text-gray-900 ' +
    'focus:border-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800';

/** The form itself. `callbackUrl` is where to go after a successful sign-in. */
export function LoginFormView({ callbackUrl }: { callbackUrl?: string }) {
    const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

    return (
        <form action={formAction} className="space-y-6">
            <div>
                <label htmlFor="email" className={labelClasses}>Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-describedby="login-error"
                    className={inputClasses}
                />
            </div>

            <div>
                <label htmlFor="password" className={labelClasses}>Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    minLength={6}
                    aria-describedby="login-error"
                    className={inputClasses}
                />
            </div>

            <input type="hidden" name="redirectTo" value={callbackUrl ?? '/meetings'} />

            <button
                type="submit"
                disabled={isPending}
                className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? 'Signing in…' : 'Sign in'}
            </button>

            <div id="login-error" aria-live="polite" aria-atomic="true">
                {errorMessage && <p className="text-sm text-red-700">{errorMessage}</p>}
            </div>
        </form>
    );
}

/** Reads ?callbackUrl= from the address bar and passes it to the form. */
export default function LoginForm() {
    const searchParams = useSearchParams();
    return <LoginFormView callbackUrl={searchParams.get('callbackUrl') ?? undefined} />;
}