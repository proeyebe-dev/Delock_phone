import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { useBiometric } from './useBiometric';

interface Props {
  onSuccess: () => void;
}

export default function BiometricScreen({ onSuccess }: Props) {
  const { isLoading, result, authenticate, reset } = useBiometric();

  useEffect(() => {
    if (result?.success) {
      onSuccess();
    }
  }, [result]);

  const getErrorMessage = () => {
    if (!result || result.success) return '';
    return result.message;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔐 Vérification biométrique</Text>
      <Text style={styles.subtitle}>Placez votre doigt sur le capteur</Text>

      {isLoading ? (
        <ActivityIndicator size="large" color="#4CAF50" style={styles.loader} />
      ) : (
        <TouchableOpacity style={styles.button} onPress={authenticate}>
          <Text style={styles.buttonText}>👆 Scanner l'empreinte</Text>
        </TouchableOpacity>
      )}

      {result && !result.success && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{getErrorMessage()}</Text>
          <TouchableOpacity onPress={reset}>
            <Text style={styles.retryText}>🔄 Réessayer</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#0f0f0f' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#aaa', marginBottom: 40 },
  loader: { marginTop: 20 },
  button: { backgroundColor: '#4CAF50', paddingVertical: 16, paddingHorizontal: 32, borderRadius: 12 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  errorBox: { marginTop: 24, alignItems: 'center', gap: 8 },
  errorText: { color: '#ff5252', textAlign: 'center' },
  retryText: { color: '#4CAF50', marginTop: 8, fontSize: 14 },
});