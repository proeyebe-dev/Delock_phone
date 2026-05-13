// ============================================================
// src/screens/HomeScreen.tsx
// Écran principal de déverrouillage
//
// Cet écran est le point d'entrée de l'app. Il affiche :
//   - Le cadenas animé (verrouillé / déverrouillé)
//   - Le jour actuel et les instructions
//   - La progression des secousses (cercles)
//   - Le retour visuel (succès / erreur)
//
// Il NE gère PAS la logique des secousses ni la biométrie.
// Il reçoit ces données via des props depuis App.tsx,
// une fois que les autres devs auront livré leurs modules.
// ============================================================

import React, { useEffect, useRef } from 'react';
import {
  Animated,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Colors } from '../styles/colors';
import { LockIcon } from '../components/LockIcon';
import { ShakeIndicator } from '../components/ShakeIndicator';
import { StatusFeedback } from '../components/StatusFeedback';

// ── Types des props ────────────────────────────────────────
interface HomeScreenProps {
  /**
   * Nombre de secousses requises aujourd'hui (calculé par Dev 4).
   * 0 = vendredi, accès direct.
   */
  shakesRequired: number;

  /**
   * Nombre de secousses déjà effectuées (fourni par Dev 3).
   */
  shakesCurrent: number;

  /**
   * true si le téléphone est en train d'être secoué (Dev 3).
   */
  isShaking: boolean;

  /**
   * true si l'accès est accordé (toutes les étapes validées).
   */
  isUnlocked: boolean;

  /**
   * Message de statut à afficher (succès, erreur, info).
   * null = rien à afficher.
   */
  statusMessage: { type: 'success' | 'error' | 'info'; text: string } | null;
}

// ── Valeurs par défaut pour dev / démonstration ───────────
// Ces props permettent de tester l'UI même sans les autres modules.
const defaultProps: HomeScreenProps = {
  shakesRequired: 4,
  shakesCurrent: 0,
  isShaking: false,
  isUnlocked: false,
  statusMessage: null,
};

/**
 * HomeScreen — Écran d'accueil et de déverrouillage.
 *
 * Structure visuelle :
 *   ┌─────────────────────┐
 *   │  En-tête (titre)    │
 *   │  Jour + instructions│
 *   │  Cadenas animé      │
 *   │  Cercles secousses  │
 *   │  Feedback statut    │
 *   │  Message bas écran  │
 *   └─────────────────────┘
 */
export function HomeScreen(props: HomeScreenProps = defaultProps) {
  const {
    shakesRequired,
    shakesCurrent,
    isShaking,
    isUnlocked,
    statusMessage,
  } = props;

  // Animation d'entrée — tout le contenu glisse depuis le bas
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Déterminer les instructions à afficher selon l'état
  const getInstructions = (): string => {
    if (isUnlocked) return 'Accès accordé — Bienvenue !';
    if (shakesRequired === 0) return "C'est vendredi — accès libre aujourd'hui 🎉";
    if (shakesCurrent >= shakesRequired) return 'Secousses validées — scan empreinte...';
    return `Secouez votre téléphone ${shakesRequired - shakesCurrent} fois`;
  };

  // Nom du jour actuel en français
  const joursNoms = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const jourActuel = joursNoms[new Date().getDay()];
  const estVendredi = new Date().getDay() === 5;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.content,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >

          {/* ── En-tête ──────────────────────────────────── */}
          <View style={styles.header}>
            <Text style={styles.appTitle}>DELOCK</Text>
            <Text style={styles.appSubtitle}>Déverrouillage sécurisé</Text>
          </View>

          {/* ── Badge du jour ────────────────────────────── */}
          <View style={[styles.dayBadge, estVendredi && styles.dayBadgeFriday]}>
            <Text style={styles.dayText}>{jourActuel}</Text>
            {estVendredi && (
              <Text style={styles.fridayTag}>Jour libre</Text>
            )}
          </View>

          {/* ── Cadenas animé ────────────────────────────── */}
          <View style={styles.lockContainer}>
            <LockIcon isUnlocked={isUnlocked} isShaking={isShaking} />
          </View>

          {/* ── Instructions ─────────────────────────────── */}
          <Text style={styles.instructions}>{getInstructions()}</Text>

          {/* ── Indicateur de progression des secousses ──── */}
          {shakesRequired > 0 && !isUnlocked && (
            <ShakeIndicator
              required={shakesRequired}
              current={shakesCurrent}
            />
          )}

          {/* ── Retour visuel (succès / erreur) ──────────── */}
          {statusMessage && (
            <StatusFeedback
              type={statusMessage.type}
              message={statusMessage.text}
            />
          )}

          {/* ── Informations du bas de l'écran ───────────── */}
          <View style={styles.footer}>
            {!estVendredi && (
              <View style={styles.infoCard}>
                <Text style={styles.infoTitle}>Comment déverrouiller ?</Text>
                <Text style={styles.infoStep}>
                  1. Secouez le téléphone <Text style={styles.highlight}>{shakesRequired} fois</Text>
                </Text>
                <Text style={styles.infoStep}>
                  2. Confirmez avec votre <Text style={styles.highlight}>empreinte digitale</Text>
                </Text>
              </View>
            )}

            {estVendredi && (
              <View style={[styles.infoCard, styles.fridayCard]}>
                <Text style={styles.infoTitle}>🎉 Vendredi !</Text>
                <Text style={styles.infoStep}>
                  Aucune vérification requise aujourd'hui.
                </Text>
              </View>
            )}
          </View>

        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  // En-tête
  header: {
    alignItems: 'center',
    paddingTop: 48,
    marginBottom: 24,
  },
  appTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: 8,
  },
  appSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    letterSpacing: 3,
    marginTop: 4,
  },

  // Badge du jour
  dayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.overlay,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
    marginBottom: 32,
  },
  dayBadgeFriday: {
    borderColor: Colors.success,
    backgroundColor: 'rgba(0, 230, 118, 0.1)',
  },
  dayText: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  fridayTag: {
    color: Colors.success,
    fontSize: 11,
    fontWeight: '700',
    backgroundColor: 'rgba(0, 230, 118, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },

  // Zone cadenas
  lockContainer: {
    marginBottom: 24,
  },

  // Instructions
  instructions: {
    color: Colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 16,
    lineHeight: 24,
  },

  // Pied de page
  footer: {
    width: '100%',
    marginTop: 32,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
  },
  fridayCard: {
    borderColor: Colors.success,
    backgroundColor: 'rgba(0, 230, 118, 0.05)',
  },
  infoTitle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  infoStep: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  highlight: {
    color: Colors.primaryLight,
    fontWeight: '600',
  },
});
