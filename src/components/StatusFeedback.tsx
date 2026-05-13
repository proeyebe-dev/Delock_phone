// ============================================================
// src/components/StatusFeedback.tsx
// Composant de retour visuel : succès ✓ ou erreur ✗
// Apparaît en fondu, reste quelques secondes, puis disparaît
// ============================================================

import React, { useEffect, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Colors } from '../styles/colors';

type StatusType = 'success' | 'error' | 'info' | null;

interface StatusFeedbackProps {
  type: StatusType;
  message: string;
}

/**
 * Affiche un bandeau coloré avec un message.
 * - 'success' → fond vert, icône ✓
 * - 'error'   → fond rouge, icône ✗
 * - 'info'    → fond violet, icône ℹ
 *
 * S'anime en entrée (fondu + glissement depuis le bas).
 */
export function StatusFeedback({ type, message }: StatusFeedbackProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (type) {
      // Animation d'entrée
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Animation de sortie
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [type, message]);

  if (!type) return null;

  const bgColor =
    type === 'success' ? Colors.success :
    type === 'error'   ? Colors.danger  :
    Colors.primary;

  const icon =
    type === 'success' ? '✓' :
    type === 'error'   ? '✗' : 'ℹ';

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: bgColor, opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.message}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    marginHorizontal: 24,
    marginBottom: 16,
    gap: 10,
  },
  icon: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  message: {
    color: '#000',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
});
