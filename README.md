# 📱 Delock_phone
 
Projet React Native développé avec [`@react-native-community/cli`](https://github.com/react-native-community/cli).
 
---
 
## 🔐 Description du projet
 
**Delock_phone** est une application de déverrouillage sécurisé basée sur deux mécanismes :
 
1. **Détection de secousses** — L'utilisateur doit secouer son téléphone un certain nombre de fois selon une logique basée sur le jour de la semaine.
2. **Empreinte digitale** — Après validation des secousses, l'utilisateur confirme son identité via l'empreinte digitale (sauf le vendredi).
### 📳 Logique des secousses (jour² mod 5)
 
| Jour | N° | Calcul | Secousses requises |
|---|---|---|---|
| Lundi | 1 | 1² mod 5 | 1 |
| Mardi | 2 | 2² mod 5 | 4 |
| Mercredi | 3 | 3² mod 5 | 4 |
| Jeudi | 4 | 4² mod 5 | 1 |
| **Vendredi** | 5 | 5² mod 5 | **0 (pas de mot de passe)** |
| Samedi | 6 | 6² mod 5 | 1 |
| Dimanche | 7 | 7² mod 5 | 4 |
 
> ⚠️ Le vendredi, aucune secousse ni empreinte n'est requise — l'accès est direct.
 
---
 
## 👥 Équipe & Répartition des tâches
 
### 👑 Chef de projet
- Supervision générale du projet
- Validation et fusion des Pull Requests
- Gestion des branches GitHub
- Prise de décisions techniques
---
 
### 🧩 Développeurs
 
#### Dev 1 — Configuration du projet
**Branche :** `feature/setup`
 
- Mettre en place la structure des dossiers du projet
- Installer et configurer les dépendances nécessaires (navigation, etc.)
- S'assurer que le projet tourne correctement sur Android
---
 
#### Dev 2 — Interface utilisateur (UI)
**Branche :** `feature/ui-accueil`
 
- Créer l'écran d'accueil de l'application
- Concevoir l'interface de déverrouillage (animations, feedback visuel)
- Rendre l'UI claire et intuitive pour l'utilisateur
---
 
#### Dev 3 — Détection des secousses
**Branche :** `feature/detection-secousse`
 
- Intégrer l'accéléromètre pour détecter les secousses
- Filtrer les faux positifs (mouvements non intentionnels)
- Exposer un événement/callback à chaque secousse détectée
---
 
#### Dev 4 — Logique du calcul jour² mod 5
**Branche :** `feature/logique-jour`
 
- Récupérer le jour actuel de la semaine
- Implémenter le calcul **jour² mod 5**
- Retourner le nombre de secousses attendu pour la journée
- Gérer le cas particulier du vendredi (résultat = 0)
---
 
#### Dev 5 — Empreinte digitale (biométrie)
**Branche :** `feature/empreinte-digitale`
 
- Intégrer la bibliothèque de biométrie React Native
- Gérer l'authentification par empreinte digitale
- Gérer les cas d'erreur (empreinte non reconnue, capteur indisponible)
---
 
#### Dev 6 — Cas spécial vendredi
**Branche :** `feature/cas-vendredi`
 
- Détecter automatiquement si le jour est un vendredi
- Bypasser complètement la demande de secousses et d'empreinte
- Assurer une transition fluide vers l'écran principal
---
 
#### Dev 7 — Intégration finale
**Branche :** `feature/integration`
 
- Assembler toutes les features développées par l'équipe
- S'assurer que les modules communiquent correctement entre eux
- Résoudre les conflits d'intégration
---
 
#### Dev 8 — Tests & débogage
**Branche :** `feature/tests`
 
- Tester chaque fonctionnalité (secousses, biométrie, logique des jours)
- Identifier et rapporter les bugs via les Issues GitHub
- Vérifier le comportement sur différents appareils Android
---
 
## 🔀 Workflow Git (à suivre par tous)
 
```bash
# 1. Se mettre à jour depuis develop
git checkout develop
git pull origin develop
 
# 2. Créer sa branche de travail
git checkout -b feature/ma-branche
 
# 3. Travailler et commiter régulièrement
git add .
git commit -m "feat: description claire de ce qui a été fait"
 
# 4. Pousser sa branche
git push origin feature/ma-branche
 
# 5. Ouvrir une Pull Request vers develop sur GitHub
```
 
### 📝 Convention de commits
 
| Préfixe | Usage |
|---|---|
| `feat:` | Nouvelle fonctionnalité |
| `fix:` | Correction de bug |
| `chore:` | Tâche technique (config, dépendances) |
| `style:` | Modification de l'UI sans logique |
| `test:` | Ajout ou modification de tests |
| `docs:` | Modification de la documentation |
 
---
 
## 🚀 Lancer le projet
 
### Étape 1 — Démarrer Metro
 
```sh
npm start
# OU
yarn start
```
 
### Étape 2 — Lancer sur Android
 
```sh
npm run android
# OU
yarn android
```
 
> **Note :** Assurez-vous d'avoir un émulateur Android actif ou un téléphone connecté en mode débogage USB.
 
---
 
## 🛠️ Dépannage
 
Si vous rencontrez des problèmes, consultez la page [Troubleshooting](https://reactnative.dev/docs/troubleshooting) de React Native.
 
---
 
## 📚 Ressources utiles
 
- [Documentation React Native](https://reactnative.dev/docs/getting-started)
- [Configurer l'environnement](https://reactnative.dev/docs/set-up-your-environment)
- [Les bases de React Native](https://reactnative.dev/docs/getting-started)
- [React Native Community CLI](https://github.com/react-native-community/cli)
 
