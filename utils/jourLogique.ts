export const getSecoussesAttendues = (): number => {
    const aujourdhui = new Date();
    // getDay() retourne : 0=Dimanche, 1=Lundi, ..., 6=Samedi
    const jourJS = aujourdhui.getDay();
    // On convertit selon notre logique :
    // Lundi=1, Mardi=2, Mercredi=3, Jeudi=4, Vendredi=5, Samedi=6, Dimanche=7
    const jourNum = jourJS === 0 ? 7 : jourJS;
    // Cas spécial vendredi : accès direct
    if (jourNum === 5) {
      return 0;
    }
    // Calcul jour² mod 5
    const secousses = (jourNum * jourNum) % 5;
    return secousses;
  };
  // Vérifie si aujourd'hui est vendredi
  export const estVendredi = (): boolean => {
    const aujourdhui = new Date();
    return aujourdhui.getDay() === 5;
  };