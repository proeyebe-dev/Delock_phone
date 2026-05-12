# 🔐 Explication du module Biométrie — Dev 5
> Branche : `feature/empreinte-digitale`  
> Pour les débutants — tout est expliqué simplement !

---

## 📁 Structure des fichiers créés

src/
└── biometrics/
├── BiometricAuth.tsx     ← La logique pure (le "cerveau")
├── useBiometric.ts       ← Le hook React (le "pont")
└── BiometricScreen.tsx   ← L'interface utilisateur (ce que l'utilisateur voit)


---

## 📦 La bibliothèque utilisée : `react-native-biometrics`

Avant d'écrire du code, on a installé une **bibliothèque externe** :

```bash
npm install react-native-biometrics
```

> 💡 Une **bibliothèque** c'est comme une boîte à outils déjà faite par quelqu'un d'autre.  
> Ici, elle nous permet de communiquer avec le **capteur d'empreinte digitale** du téléphone  
> sans avoir à tout coder depuis zéro.

---

## 📄 Fichier 1 : `BiometricAuth.tsx` — Le cerveau

Ce fichier contient **2 fonctions principales**. Il ne touche pas à l'affichage,  
il s'occupe uniquement de la logique biométrique.

### 🔹 Le type `BiometricResult`

```tsx
export type BiometricResult =
  | { success: true }
  | { success: false; reason: 'NOT_AVAILABLE' | 'NOT_ENROLLED' | 'FAILED' | 'ERROR'; message: string };
```

> 💡 Un **type** en TypeScript, c'est comme définir le format d'une réponse.  
> Ici on dit : "la réponse sera soit un succès, soit un échec avec une raison et un message".  
> C'est utile pour éviter les erreurs dans le code.

| Résultat | Signification |
|----------|---------------|
| `success: true` | L'empreinte a été reconnue ✅ |
| `NOT_AVAILABLE` | Le téléphone n'a pas de capteur biométrique |
| `NOT_ENROLLED` | Aucune empreinte enregistrée dans les paramètres du téléphone |
| `FAILED` | L'empreinte n'a pas été reconnue ou l'utilisateur a annulé |
| `ERROR` | Une erreur technique inattendue s'est produite |

---

### 🔹 Fonction 1 : `checkBiometricAvailability()`

```tsx
export async function checkBiometricAvailability(): Promise<BiometricResult> {
  try {
    const { available, biometryType } = await rnBiometrics.isSensorAvailable();
    ...
  } catch (error) {
    ...
  }
}
```

> 💡 **`async` / `await`** : Ces mots-clés signifient que la fonction prend du temps  
> (elle attend une réponse du capteur). `await` dit "attends le résultat avant de continuer".

> 💡 **`try / catch`** : C'est un filet de sécurité. Si quelque chose plante dans le `try`,  
> le `catch` intercepte l'erreur pour éviter que l'application se bloque.

**Ce que fait cette fonction :**
1. Elle demande au téléphone : "Est-ce que tu as un capteur biométrique qui fonctionne ?"
2. Si **non** → elle retourne `NOT_AVAILABLE`
3. Si **oui mais mauvais type** → elle retourne `NOT_ENROLLED`
4. Si **tout va bien** → elle retourne `success: true`

---

### 🔹 Fonction 2 : `authenticateWithBiometrics()`

```tsx
export async function authenticateWithBiometrics(): Promise<BiometricResult> {
  const availability = await checkBiometricAvailability();
  if (!availability.success) return availability;

  const { success, error } = await rnBiometrics.simplePrompt({
    promptMessage: 'Confirmez votre identité',
    cancelButtonText: 'Annuler',
  });
  ...
}
```

**Ce que fait cette fonction :**
1. Elle appelle d'abord `checkBiometricAvailability()` pour vérifier que tout est OK
2. Si ce n'est pas OK, elle retourne directement l'erreur (pas besoin d'aller plus loin)
3. Sinon, elle affiche la **fenêtre d'empreinte digitale** du téléphone
4. Si l'empreinte est reconnue → `success: true`
5. Si l'utilisateur annule → `FAILED` avec message "Authentification annulée"
6. Si l'empreinte est rejetée → `FAILED` avec message "Empreinte non reconnue"

> 💡 **`simplePrompt()`** : C'est la fonction de la bibliothèque qui affiche  
> la boîte de dialogue native du téléphone pour scanner l'empreinte.

---

## 📄 Fichier 2 : `useBiometric.ts` — Le pont (Hook React)

```tsx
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
```

> 💡 Un **Hook** en React, c'est une fonction spéciale qui commence par `use`.  
> Il permet de gérer l'**état** (les données qui changent) dans un composant.

### Les états gérés ici :

| Variable | Rôle |
|----------|------|
| `isLoading` | `true` pendant qu'on attend la réponse du capteur, `false` sinon |
| `result` | Contient le résultat de l'authentification (succès ou échec) |
| `authenticate` | La fonction à appeler quand l'utilisateur appuie sur le bouton |
| `reset` | Remet `result` à `null` pour réessayer |

> 💡 **`useState`** : Permet de stocker une valeur qui peut changer.  
> Quand elle change, React **rafraîchit automatiquement** l'affichage.

> 💡 **`useCallback`** : Optimisation — évite de recréer la fonction à chaque fois  
> que le composant se réaffiche.

**Pourquoi séparer ça dans un hook ?**  
Pour que le composant UI (`BiometricScreen`) reste simple et lisible.  
Il n'a pas besoin de savoir *comment* ça fonctionne, juste *quoi appeler*.

---

## 📄 Fichier 3 : `BiometricScreen.tsx` — L'interface utilisateur

C'est ce que l'utilisateur voit sur son écran.

```tsx
export default function BiometricScreen({ onSuccess }: Props) {
  const { isLoading, result, authenticate, reset } = useBiometric();

  useEffect(() => {
    if (result?.success) {
      onSuccess();
    }
  }, [result]);
  ...
}
```

> 💡 **`props`** : Ce sont des paramètres qu'on passe à un composant.  
> Ici `onSuccess` est une fonction passée par le composant parent  
> (Dev 7 - Intégration) qui sera appelée quand l'empreinte est validée.

> 💡 **`useEffect`** : S'exécute automatiquement quand une valeur change.  
> Ici, dès que `result` change, on vérifie si c'est un succès et on agit en conséquence.

### Ce que l'utilisateur voit :

┌─────────────────────────────┐
│  🔐 Vérification biométrique │
│  Placez votre doigt...       │
│                              │
│  [ 👆 Scanner l'empreinte ]  │  ← Bouton principal
│                              │
│  ❌ Empreinte non reconnue   │  ← Affiché en cas d'erreur
│  🔄 Réessayer                │  ← Bouton pour recommencer
└─────────────────────────────┘


| Moment | Affichage |
|--------|-----------|
| En attente | Spinner de chargement (roue qui tourne) |
| Prêt | Bouton "Scanner l'empreinte" |
| Erreur | Message d'erreur + bouton "Réessayer" |
| Succès | `onSuccess()` appelé → passage à l'écran suivant |

---

## 🔄 Schéma du flux complet

Utilisateur appuie sur le bouton
│
▼
useBiometric.authenticate()
│
▼
authenticateWithBiometrics()
│
├── checkBiometricAvailability()
│         │
│    Pas de capteur ?──────────────► Erreur NOT_AVAILABLE
│         │
│    Pas d'empreinte enregistrée ?──► Erreur NOT_ENROLLED
│         │
│    Tout OK ──────────────────────► Continue
│
▼
simplePrompt() → fenêtre du téléphone
│
├── Empreinte reconnue ────────────► success: true → onSuccess()
├── Annulé par l'utilisateur ──────► FAILED
└── Empreinte rejetée ─────────────► FAILED → bouton Réessayer

---

## 🤝 Comment ce module s'intègre avec les autres devs

| Dev | Rôle | Lien avec Dev 5 |
|-----|------|-----------------|
| Dev 4 | Calcul jour² mod 5 | Détermine si l'empreinte est requise aujourd'hui |
| Dev 6 | Cas vendredi | Si vendredi → le module biométrie n'est **pas appelé** |
| Dev 7 | Intégration | Importe `BiometricScreen` et passe la fonction `onSuccess` |

```tsx
// Exemple d'utilisation par Dev 7 :
<BiometricScreen onSuccess={() => navigation.navigate('HomeScreen')} />
```

---

## ✅ Résumé des fichiers à livrer via Pull Request

| Fichier | Ce qu'il fait |
|---------|---------------|
| `BiometricAuth.tsx` | Logique pure : vérifie le capteur et authentifie |
| `useBiometric.ts` | Hook : gère les états `isLoading` et `result` |
| `BiometricScreen.tsx` | UI : bouton, spinner, messages d'erreur |

---

*Rédigé par Dev 5 — Branche `feature/empreinte-digitale`*