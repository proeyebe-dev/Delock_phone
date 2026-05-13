// ============================================================
// src/components/LockIcon.tsx
// Icône de cadenas animée — au centre de l'écran d'accueil
// Change d'état : verrouillé → déverrouillé
// ============================================================

import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../styles/colors';

interface LockIconProps {
  isUnlocked: boolean;  // true = cadenas ouvert (accès accordé)
  isShaking: boolean;   // true = téléphone en train d'être secoué
}

/**
 * Affiche un cadenas au centre de l'écran.
 *
 * Comportements :
 * - Idle       → cadenas fermé, légère pulsation lente
 * - Shaking    → cadenas tremble (animation de rotation rapide)
 * - Unlocked   → cadenas ouvert, couleur verte, zoom in
 */
export function LockIcon({ isUnlocked, isShaking }: LockIconProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  // Animation de tremblement quand on secoue
  useEffect(() => {
    if (isShaking) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotateAnim, { toValue: 1, duration: 50, useNativeDriver: true }),
          Animated.timing(rotateAnim, { toValue: -1, duration: 50, useNativeDriver: true }),
          Animated.timing(rotateAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
        ]),
        { iterations: 3 }
      ).start();
    }
  }, [isShaking]);

  // Animation de déverrouillage
  useEffect(() => {
    if (isUnlocked) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.2,
          tension: 100,
          friction: 5,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: false, // false car on anime une couleur
        }),
      ]).start();
    } else {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
      glowAnim.setValue(0);
    }
  }, [isUnlocked]);

  const rotate = rotateAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-8deg', '0deg', '8deg'],
  });

  const iconColor = isUnlocked ? Colors.success : Colors.primary;
  const lockEmoji = isUnlocked ? '🔓' : '🔒';

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ scale: scaleAnim }, { rotate }],
          borderColor: iconColor,
        },
      ]}
    >
      <Text style={styles.emoji}>{lockEmoji}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    // Ombre pour l'effet de profondeur
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  emoji: {
    fontSize: 52,
  },
});
