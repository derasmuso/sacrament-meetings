import Link from 'next/link';
import { auth } from '@/auth';
import SignOutButton from './SignOutButton';
import { connection } from 'next/server';

export default async function AuthStatus() {
    await connection();
    const session = await auth();

    if (!session?.user) {
        return (
            <Link href="/login" className="text-sm hover:underline underline-offset-4 opacity-90 hover:opacity-100">
                Sign in
            </Link>
        );
    }

    return (
        <div className="flex items-center gap-3 text-sm">
            <span>Signed in as {session.user.name ?? session.user.email}</span>
            <SignOutButton />
        </div>
    );
}