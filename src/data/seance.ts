/** Déroulé d'une séance, affiché sur l'accueil et sur /osteopathie (version anglaise : seanceStepsEn). */
export const seanceSteps = [
  {
    title: 'L’échange',
    text: 'Nous faisons le point sur le motif de votre venue, vos antécédents et votre quotidien.',
  },
  {
    title: 'Le bilan',
    text: 'Des tests de mobilité permettent d’identifier les zones de tension et leurs liens.',
  },
  {
    title: 'Le traitement',
    text: 'Des techniques manuelles adaptées à chacun (crâniennes, viscérales, musculaires, myotensives, structurelles, fonctionnelles), suivies de conseils pour la suite.',
  },
];

/**
 * Techniques utilisées pendant le traitement, détaillées sur /osteopathie
 * (liste : la cliente, 2026-11-21). TODO(cliente): relire les descriptions.
 */
export const seanceTechniques = [
  {
    title: 'Crâniennes',
    text: 'Des pressions très légères sur le crâne et la face, pour relâcher les tensions de la tête, de la nuque et de la mâchoire.',
  },
  {
    title: 'Viscérales',
    text: 'Des mobilisations douces de l’abdomen et du thorax, pour redonner de la mobilité aux organes et à leurs attaches.',
  },
  {
    title: 'Musculaires',
    text: 'Étirements et relâchement des muscles et des fascias, pour détendre les zones contractées.',
  },
  {
    title: 'Myotensives',
    text: 'Vous contractez doucement un muscle contre une légère résistance, puis le relâchez : le muscle se détend et l’articulation gagne en amplitude.',
  },
  {
    title: 'Structurelles',
    text: 'Des mobilisations articulaires précises, pour redonner de la mobilité à une articulation bloquée.',
  },
  {
    title: 'Fonctionnelles',
    text: 'Des techniques indirectes et douces, qui accompagnent les tissus dans le sens de la facilité jusqu’à leur relâchement.',
  },
];

/** Traduction de seanceSteps pour la page /en : garder les deux listes alignées. */
export const seanceStepsEn: typeof seanceSteps = [
  {
    title: 'Talking',
    text: 'We discuss the reason for your visit, your medical history and your daily life.',
  },
  {
    title: 'Assessment',
    text: 'Mobility tests help identify areas of tension and how they are connected.',
  },
  {
    title: 'Treatment',
    text: 'Manual techniques tailored to you (cranial, visceral, muscular, muscle energy, structural, functional), followed by advice for the days ahead.',
  },
];

// Source : la cliente (2026-10-31)
export const seanceDuration = '45 min';
