// Liste des projets affichés sur l'accueil.
// Pour ajouter un projet : copier un bloc, changer les textes, et créer sa page dans src/pages/projets/.
export type Project = {
  title: string;
  status: 'done' | 'wip';
  desc: string;
  tools: string;
  href?: string; // page détaillée (facultatif)
  img?: string; // photo dans public/images (facultatif)
  illustration?: 'drone' | 'station'; // dessin affiché s'il n'y a pas de photo
};

export const projects: Project[] = [
  {
    title: 'Robot quadrupède',
    status: 'done',
    desc: 'Robot à quatre pattes conçu en équipe de trois : programmation de la marche et étalonnage des 8 servomoteurs.',
    tools: 'C++ · Arduino · PCA9685',
    href: '/projets/robot-quadrupede/',
    img: '/images/quad-robot.webp',
  },
  {
    title: 'Robot AlphaBot2',
    status: 'done',
    desc: 'Robot à roues piloté à distance en temps réel avec un joystick, par Bluetooth.',
    tools: 'Arduino Uno · C++ · Bluetooth',
    href: '/projets/alphabot2/',
    img: '/images/alpha-robot.webp',
  },
  {
    title: 'Drone autonome',
    status: 'wip',
    desc: "Quadricoptère qui vole seul en intérieur, sans GPS, et suit une cible avec sa caméra. Je m'occupe de la programmation.",
    tools: 'ArduPilot · Python · OpenCV',
    href: '/projets/drone-autonome/',
    illustration: 'drone',
  },
  {
    title: 'ISS en CAO',
    status: 'wip',
    desc: "Avec deux amis, on s'est lancé un défi : reproduire en CAO la Station spatiale internationale, d'après le modèle LEGO. Projet tout juste commencé, que je présenterai ici une fois terminé.",
    tools: '3DEXPERIENCE (CATIA)',
    illustration: 'station',
  },
];

export const skills = [
  'Python',
  'C++',
  'MATLAB',
  'Arduino',
  'Raspberry Pi',
  '3DEXPERIENCE (CATIA)',
  'Mécatronique',
  'Anglais courant · TOEIC 905',
];
