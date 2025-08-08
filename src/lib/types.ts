export type Exercise = {
  name: string;
  description: string;
  duration: number; // in seconds
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  icon: string; // emoji
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  emoji: string;
  exercises: Exercise[];
};
