import { signOut } from '@/auth';

export default function SignOutButton() {
    return (
        <form
            action={async () => {
                'use server';
                await signOut({ redirectTo: '/' });
            }}
        >
            <button
                type="submit"
                className="rounded border border-white px-3 py-1 text-sm font-medium hover:bg-white hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
                Sign out
            </button>
        </form>
    );
}