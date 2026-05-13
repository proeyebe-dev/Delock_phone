# 📅 Logique Jour² mod 5
## Description
Ce module calcule le nombre de secousses attendues
selon le jour actuel de la semaine.
## Formule
jour² mod 5
## Tableau des résultats
| Jour      | Numéro | Calcul     | Secousses |
|-----------|--------|------------|-----------|
| Lundi     | 1      | 1² mod 5   | 1         |
| Mardi     | 2      | 2² mod 5   | 4         |
| Mercredi  | 3      | 3² mod 5   | 4         |
| Jeudi     | 4      | 4² mod 5   | 1         |
| Vendredi  | 5      | 5² mod 5   | 0         |
| Samedi    | 6      | 6² mod 5   | 1         |
| Dimanche  | 7      | 7² mod 5   | 4         |
## Cas spécial
Le vendredi, le résultat est 0 — accès direct sans
secousse ni empreinte digitale.
## Fonctions exportées
- `getSecoussesAttendues()` → retourne le nombre de secousses du jour
- `estVendredi()` → retourne true si aujourd'hui est vendredi
## Fichiers
- `utils/jourLogique.ts` → logique principale
- `utils/jourLogique.test.ts` → tests de validation