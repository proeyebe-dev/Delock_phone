import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics();

export type BiometricResult =
  | { success: true }
  | { success: false; reason: 'NOT_AVAILABLE' | 'NOT_ENROLLED' | 'FAILED' | 'ERROR'; message: string };

export async function checkBiometricAvailability(): Promise<BiometricResult> {
  try {
    const { available, biometryType } = await rnBiometrics.isSensorAvailable();

    if (!available) {
      return {
        success: false,
        reason: 'NOT_AVAILABLE',
        message: 'Capteur biométrique non disponible sur cet appareil.',
      };
    }

    if (biometryType !== BiometryTypes.TouchID && biometryType !== BiometryTypes.Biometrics) {
      return {
        success: false,
        reason: 'NOT_ENROLLED',
        message: 'Aucune empreinte digitale enregistrée.',
      };
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      reason: 'ERROR',
      message: 'Erreur lors de la vérification du capteur.',
    };
  }
}

export async function authenticateWithBiometrics(): Promise<BiometricResult> {
  try {
    // Vérifier d'abord la disponibilité
    const availability = await checkBiometricAvailability();
    if (!availability.success) return availability;

    const { success, error } = await rnBiometrics.simplePrompt({
      promptMessage: 'Confirmez votre identité',
      cancelButtonText: 'Annuler',
      fallbackPromptMessage: 'Utiliser le code PIN',
    });

    if (success) {
      return { success: true };
    }

    // Cas annulation ou échec
    if (error === 'User cancelled') {
      return {
        success: false,
        reason: 'FAILED',
        message: 'Authentification annulée par l\'utilisateur.',
      };
    }

    return {
      success: false,
      reason: 'FAILED',
      message: 'Empreinte non reconnue. Veuillez réessayer.',
    };
  } catch (error) {
    return {
      success: false,
      reason: 'ERROR',
      message: 'Erreur inattendue lors de l\'authentification.',
    };
  }
}