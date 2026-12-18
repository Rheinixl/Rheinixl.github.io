import { person } from './profile';

export interface Publication {
  title: string;
  authors: string[];
  year: number;
  venue: string;
  short: string;
  summary: string;
  publisher?: string;
  research?: string;
  doi?: string;
}

export const publications: Publication[] = [
  {
    title:
      'Identity Flagging from Cursor Traces via Disentangled Identity Embeddings and Clustering Methods',
    authors: [person.byline, 'Davide Fossati'],
    year: 2026,
    venue:
      'Proceedings of the 34th International Conference on Computers in Education',
    short: 'ICCE · C3 Short Paper',
    summary:
      'Can short stretches of mouse movement reveal when a session differs from someone’s usual behavior? Our model partially separated user identity from moment-to-moment movement. Distances between session embeddings helped distinguish simulated impostors, but a fixed threshold flagged too many genuine sessions.',
    publisher:
      'https://icce2026.csse.canterbury.ac.nz/wp-content/uploads/proceedings/paper_332.pdf',
    research: '/research/',
  },
];

export interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  icon: string;
  repo?: string;
  detail?: string;
  thumbnail?: string;
}

export const projects: Project[] = [
  {
    title: 'Cursor dynamics and identity',
    category: 'Behavioral biometrics',
    description:
      'I built a recurrent model that learns a user signature from short cursor traces. We combined signatures across a session to flag unusual movement patterns.',
    technologies: ['BiGRU', 'Contrastive learning', 'DBSCAN'],
    icon: 'cursor',
    detail: '/research/',
  },
  {
    title: 'League of Legends draft prediction',
    category: 'Esports analytics',
    description:
      'I compared how a random forest, XGBoost and a Transformer predict the next champion pick or ban as a draft unfolds.',
    technologies: ['Random forest', 'XGBoost', 'Transformer'],
    icon: 'chart',
    repo: 'https://github.com/Rheinixl/League-of-Legends-Ban-Pick-Predictor',
  },
  {
    title: 'Indie roguelite prototype',
    category: 'Game development',
    description:
      'I coordinated a five-person team and built parts of a custom C++ engine, from entity and component management to collision detection, audio and gameplay.',
    technologies: ['C++', 'SDL3', 'ECS'],
    icon: 'game',
  },
  {
    title: 'Anime recommendation system',
    category: 'Machine learning',
    description:
      'I combined predictive models and built a Flask interface where viewers rate shows and get recommendations tailored to their preferences.',
    technologies: ['Python', 'scikit-learn', 'Pandas', 'Flask'],
    icon: 'star',
    repo: 'https://github.com/NateHu203/CS-470-Anime-Recommendation-System',
  },
  {
    title: 'League of Legends outcome classifier',
    category: 'Esports analytics',
    description:
      'I trained a classifier on match data from Kaggle to predict outcomes using player statistics, champion mastery and item choices.',
    technologies: ['Python', 'scikit-learn'],
    icon: 'chart',
  },
  {
    title: 'Game environment recreation',
    category: 'Computer graphics',
    description:
      'I modeled architecture and scenery for a cinematic recreation of a Riot Games environment, then built procedural materials, lighting and volumetric effects.',
    technologies: ['Blender', '3D rendering'],
    icon: 'cube',
  },
  {
    title: 'Camera and object motion in VGGT-Ω',
    category: 'Computer vision · Proposal',
    description:
      'I proposed an experiment to test whether a frozen 3D vision model distinguishes camera movement from object movement. The design uses matched synthetic sequences and layer-wise probes. The experiments remain untested.',
    technologies: ['3D reconstruction', 'Linear probes'],
    icon: 'cube',
  },
];
