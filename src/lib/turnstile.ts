type VerificationFailure = { status: 400 | 403 | 503; error: string };

export async function verifyTurnstile(token: unknown): Promise<VerificationFailure | null> {
  if (typeof token !== 'string' || !token || token.length > 2048 || /\s/.test(token)) {
    return { status: 400, error: 'Complete the security check to sign.' };
  }

  const unavailable = { status: 503, error: 'The security check is unavailable. Please try again.' } as const;
  const rejected = { status: 403, error: 'The security check failed. Please try again.' } as const;

  try {
    const response = await fetch('https://jesus.zo.space/api/public-forms/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form: 'nda-sign', token }),
      signal: AbortSignal.timeout(7000),
      redirect: 'error',
      cache: 'no-store',
    });

    if (response.status === 400) return rejected;
    if (response.status !== 200) return unavailable;

    const result = await response.json();
    return result?.success === true ? null : unavailable;
  } catch {
    return unavailable;
  }
}
