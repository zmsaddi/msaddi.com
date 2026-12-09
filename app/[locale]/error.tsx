'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { buttonClassName } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * Error Boundary Component
 *
 * This component catches React errors anywhere in the app tree
 * and displays a fallback UI instead of crashing the whole app.
 *
 * Features:
 * - User-friendly error message
 * - Option to retry (reset error)
 * - Option to go home
 * - Error logging for developers
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('common');

  useEffect(() => {
    // Log error to console (and monitoring service in production)
    console.error('Application Error:', {
      message: error.message,
      digest: error.digest,
      stack: error.stack,
      timestamp: new Date().toISOString(),
    });

    // TODO: In production, send to monitoring service (Sentry, LogRocket, etc.)
    // if (process.env.NODE_ENV === 'production') {
    //   logErrorToService(error);
    // }
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4">
      <div className="w-full max-w-md">
        {/* Error Icon */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
            <AlertTriangle className="h-10 w-10 text-red-600" />
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-ink">
            {t('errors.title') || 'Oops! Something went wrong'}
          </h1>
          <p className="mb-2 text-ink-2">
            {t('errors.description') || 'We encountered an unexpected error. Please try again.'}
          </p>

          {/* Show error details in development */}
          {process.env.NODE_ENV === 'development' && (
            <details className="mt-4 rounded-[8px] bg-canvas-2 p-4 text-left text-sm">
              <summary className="mb-2 cursor-pointer font-bold text-red-600">
                Error Details (Development Only)
              </summary>
              <pre className="num overflow-auto whitespace-pre-wrap text-xs text-ink-2">
                {error.message}
                {error.digest && `\n\nDigest: ${error.digest}`}
              </pre>
            </details>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          {/* Try Again Button */}
          <button onClick={reset} className={buttonClassName('primary', 'lg')}>
            <RefreshCw className="h-4 w-4" />
            {t('buttons.tryAgain') || 'Try Again'}
          </button>

          {/* Go Home Button */}
          <Link href="/" className={cn(buttonClassName('ghost', 'lg'))}>
            <Home className="h-4 w-4" />
            {t('buttons.goHome') || 'Go Home'}
          </Link>
        </div>

        {/* Support Info */}
        <div className="mt-8 text-center text-sm text-ink-2">
          <p>
            {t('errors.persist') || 'If the problem persists, please'}{' '}
            <Link href="/contact" className="font-bold text-steel hover:underline">
              {t('nav.contact') || 'contact us'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
