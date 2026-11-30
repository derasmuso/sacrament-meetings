import { Suspense } from 'react';
import LoginForm, { LoginFormView } from '@/components/LoginForm';
import type { Metadata } from 'next';

export default function LoginPage() {
    return (
        <div className="max-w-md mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold text-blue-900 mb-6">Sign In</h1>
            <Suspense fallback={<LoginFormView />}>
                <LoginForm />
            </Suspense>
        </div>
    );
}

export const metadata: Metadata = {
    title: 'Sign In',
};