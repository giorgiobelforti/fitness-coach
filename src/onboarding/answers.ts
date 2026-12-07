// Risposte del primo avvio (7 domande). Condivise da app e Worker: il server accetta solo questi campi,
// validati qui, e costruisce il prompt da solo (mai parametri liberi dal telefono).
import { z } from 'zod/v4';

export const GOALS = ['fat_loss', 'muscle', 'recomp', 'fitness'] as const;
export const LEVELS = ['beginner', 'novice', 'experienced'] as const;
export const EQUIPMENT = ['gym', 'dumbbells', 'bodyweight'] as const;
export const LIMITS = ['knees', 'back', 'shoulders'] as const;
export const DIETS = ['omnivore', 'vegetarian', 'vegan'] as const;
export const AVOID = ['lactose', 'gluten', 'nuts', 'fish'] as const;
/**
 * Screening di salute (una domanda, "Nessuno di questi" a un tocco). Regole A1 di allenamento.md e S3 di nutrizione.md:
 * heart = cuore, pressione alta o diabete con farmaci; chest = dolore al petto, svenimenti o capogiri sotto sforzo;
 * pregnancy = gravidanza, allattamento o parto negli ultimi 6 mesi; eating = disturbo alimentare (attuale o passato);
 * injury = intervento o infortunio negli ultimi 3 mesi; medical = malattia renale o farmaci per il peso (es. GLP-1).
 */
export const HEALTH = ['heart', 'chest', 'pregnancy', 'eating', 'injury', 'medical'] as const;
export const DAYS = [2, 3, 4, 5, 6] as const;
export const MINUTES = [30, 45, 60, 75] as const;

export const AnswersSchema = z.object({
  goal: z.enum(GOALS),
  level: z.enum(LEVELS),
  days: z.int().min(2).max(6),
  minutes: z.int().refine((m) => (MINUTES as readonly number[]).includes(m), 'minuti non validi'),
  equipment: z.enum(EQUIPMENT),
  limits: z.array(z.enum(LIMITS)).max(3),
  sex: z.enum(['m', 'f']),
  age: z.int().min(16).max(90),
  heightCm: z.int().min(130).max(220),
  weightKg: z.number().min(35).max(250),
  diet: z.enum(DIETS),
  avoid: z.array(z.enum(AVOID)).max(4),
  /** assente nelle versioni dell'app prima dello screening: vale "nessuno" */
  health: z.array(z.enum(HEALTH)).max(6).default([]),
});

export type Answers = z.infer<typeof AnswersSchema>;
export type Goal = Answers['goal'];
export type Level = Answers['level'];
export type Equipment = Answers['equipment'];
export type Limit = Answers['limits'][number];
export type Avoid = Answers['avoid'][number];
export type Health = Answers['health'][number];

/** Valori proposti prima che l'utente li tocchi (si cambiano con un gesto). */
export const DEFAULT_BODY = { age: 32, heightCm: 170, weightKg: 70 } as const;

export function parseAnswers(x: unknown): Answers | null {
  const r = AnswersSchema.safeParse(x);
  return r.success ? r.data : null;
}
