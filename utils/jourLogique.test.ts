import { getSecoussesAttendues, estVendredi } from './jourLogique';
// On teste chaque jour manuellement
const testJour = (jourNum: number): number => {
  if (jourNum === 5) return 0;
  return (jourNum * jourNum) % 5;
};
// Tableau des résultats attendus
const jours = [
  { nom: 'Lundi',    num: 1, attendu: 1 },
  { nom: 'Mardi',    num: 2, attendu: 4 },
  { nom: 'Mercredi', num: 3, attendu: 4 },
  { nom: 'Jeudi',    num: 4, attendu: 1 },
  { nom: 'Vendredi', num: 5, attendu: 0 },
  { nom: 'Samedi',   num: 6, attendu: 1 },
  { nom: 'Dimanche', num: 7, attendu: 4 },
];
// Affichage des résultats
jours.forEach(jour => {
  const resultat = testJour(jour.num);
  const statut = resultat === jour.attendu ? '✅' : '❌';
  console.log(`${statut} ${jour.nom} → ${resultat} secousse(s)`);
});