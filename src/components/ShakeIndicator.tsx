// ============================================================
// src/components/ShakeIndicator.tsx
// Composant qui affiche la progression des secousses
// Chaque cercle représente une secousse requise
// ============================================================

import React, { useEffect, useRef } from 'react';
import {
  View,
  Animated,
  StyleSheet,
  Text,
} from 'react-native';
import { Colors } from '../styles/colors';

interface ShakeIndicatorProps {
  required: number;   // Nombre de secousses requises aujourd'hui
  current: number;    // Nombre de secousses déjà effectuées
}

/**
 * Affiche une rangée de cercles :
 * - Cercle rempli (violet) = secousse effectuée ✓
 * - Cercle vide (gris) = secousse en attente
 *
 * Chaque cercle validé pulse brièvement pour donner un retour visuel.
 */
export function ShakeIndicator({ required, current }: ShakeIndicatorProps) {
  // Un tableau d'animations, une par cercle
  const pulseAnims = useRef<Animated.Value[]>(
    Array.from({ length: required }, () => new Animated.Value(1))
  ).current;

  // Quand une nouvelle secousse est détectée, on pulse le dernier cercle validé
  useEffect(() => {
    if (current > 0 && current <= required) {
      const index = current - 1;
      Animated.sequence([
        Animated.timing(pulseAnims[index], {
          toValue: 1.4,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnims[index], {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [current]);

  if (required === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {current} / {required} secousses
      </Text>
      <View style={styles.dotsRow}>
        {Array.from({ length: required }).map((_, index) => {
          const isDone = index < current;
          return (
            <Animated.View
              key={index}
              style={[
                styles.dot,
                isDone ? styles.dotDone : styles.dotPending,
                { transform: [{ scale: pulseAnims[index] }] },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 24,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 14,
    marginBottom: 16,
    letterSpacing: 1,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  dotDone: {
    backgroundColor: Colors.primary,
    // Ombre colorée pour l'effet "lumineux"
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 6,
  },
  dotPending: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.textMuted,
  },
});
