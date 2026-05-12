import { useState, useCallback } from 'react';
import { authenticateWithBiometrics, BiometricResult } from './BiometricAuth';

interface UseBiometricReturn {
  isLoading: boolean;
  result: BiometricResult | null;
  authenticate: () => Promise<void>;
  reset: () => void;
}

export function useBiometric(): UseBiometricReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<BiometricResult | null>(null);

  const authenticate = useCallback(async () => {
    setIsLoading(true);
    setResult(null);
    const res = await authenticateWithBiometrics();
    setResult(res);
    setIsLoading(false);
  }, []);

  const reset = useCallback(() => setResult(null), []);

  return { isLoading, result, authenticate, reset };
}