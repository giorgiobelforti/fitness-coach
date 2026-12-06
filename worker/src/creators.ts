// Creator scelti per la Biblioteca (ricerca del 2026-12-03, vedi docs/knowledge/wiki/creator.md).
// Gli ID dei canali sono stati trovati su siti di statistiche: con una chiave YouTube Data API
// il Worker li riverifica dall'handle al primo controllo.
import type { Source } from './library';

export const DEFAULT_SOURCES: Source[] = [
  // ---- forza e ipertrofia
  { id: 'jeff-nippard', name: 'Jeff Nippard', areas: ['strength'], lang: 'en', enabled: true,
    why: 'Tecnica esercizio per esercizio, basata sulla ricerca',
    youtubeHandle: '@JeffNippard', youtubeChannelId: 'UC68TLK0mAEzUyHx5x5k-S1Q', instagram: 'jeffnippard' },
  { id: 'rp-strength', name: 'Mike Israetel (RP Strength)', areas: ['strength', 'nutrition'], lang: 'en', enabled: true,
    why: 'Volume, periodizzazione, scelta esercizi per muscolo (PhD)',
    youtubeHandle: '@RenaissancePeriodization', youtubeChannelId: 'UCfQgsKhHjSyRLOp9mnffqVg', instagram: 'rpstrength' },
  { id: 'menno-henselmans', name: 'Menno Henselmans', areas: ['strength'], lang: 'en', enabled: true,
    why: 'Lettura rigorosa della letteratura, programmazione per natural',
    youtubeHandle: '@menno.henselmans', instagram: 'menno.henselmans' },
  { id: 'milo-wolf', name: 'Dr. Milo Wolf', areas: ['strength'], lang: 'en', enabled: true,
    why: 'Ricercatore (PhD) su ROM e parziali in allungamento',
    youtubeHandle: '@DrMiloWolf', instagram: 'drmilowolf_' },
  // ---- riabilitazione e mobilità
  { id: 'squat-university', name: 'Aaron Horschig (Squat University)', areas: ['rehab', 'mobility', 'strength'], lang: 'en', enabled: true,
    why: 'Fisioterapista: meccanica di squat/stacco/panca e dolori',
    youtubeHandle: '@SquatUniversity', youtubeChannelId: 'UCyPYQTT20IgzVw92LDvtClw', instagram: 'squat_university', tiktok: 'squatuniversity' },
  { id: 'e3-rehab', name: 'E3 Rehab', areas: ['rehab', 'mobility'], lang: 'en', enabled: true,
    why: 'Fisioterapisti, carico progressivo e scienza del dolore',
    youtubeHandle: '@E3Rehab', youtubeChannelId: 'UCkb9jgRxR2D5bc1fSDofwtA', instagram: 'e3rehab' },
  { id: 'prehab-guys', name: 'The Prehab Guys', areas: ['rehab', 'mobility'], lang: 'en', enabled: true,
    why: 'Fisioterapisti: esercizi di prevenzione per articolazione',
    youtubeHandle: '@ThePrehabGuys', youtubeChannelId: 'UCZOrpZTHi21RZpnxXdlJbgQ', instagram: 'theprehabguys', tiktok: 'theprehabguys' },
  // ---- yoga e flessibilità
  { id: 'yoga-with-adriene', name: 'Yoga With Adriene', areas: ['yoga', 'mobility'], lang: 'en', enabled: true,
    why: 'La libreria di yoga guidato più grande',
    youtubeHandle: '@yogawithadriene', youtubeChannelId: 'UCFKE7WVJfvaHW5q283SxchA' },
  { id: 'tom-merrick', name: 'Tom Merrick (Bodyweight Warrior)', areas: ['mobility', 'yoga'], lang: 'en', enabled: true,
    why: 'Flessibilità e mobilità per chi solleva pesi',
    youtubeHandle: '@BodyweightWarrior', youtubeChannelId: 'UCU0DZhN-8KFLYO6beSaYljg', instagram: 'thebodyweightwarrior' },
  { id: 'ariele-foster', name: 'Dr. Ariele Foster', areas: ['yoga', 'rehab'], lang: 'en', enabled: true,
    why: 'Fisioterapista e insegnante di yoga: anatomia e sicurezza delle posizioni',
    youtubeChannelId: 'UCYcuWaNJvjEFrnq2sB9tN0g', instagram: 'dr.ariele.foster' },
  // ---- soprattutto su Instagram (fisioterapisti basati sulle prove)
  { id: 'adam-meakins', name: 'Adam Meakins', areas: ['rehab', 'strength'], lang: 'en', enabled: true,
    why: 'Fisioterapista UK: riabilitazione pratica, smonta i miti',
    instagram: 'adammeakins' },
  { id: 'rehab-science', name: 'Tom Walters (Rehab Science)', areas: ['rehab', 'mobility'], lang: 'en', enabled: true,
    why: 'Fisioterapista (DPT): esercizi di riabilitazione con spiegazione chiara',
    instagram: 'rehabscience' },
  // ---- condizionamento
  { id: 'andy-galpin', name: 'Dr. Andy Galpin', areas: ['cardio', 'recovery', 'strength'], lang: 'en', enabled: true,
    why: 'Fisiologo (PhD): endurance, VO2max, zona 2 insieme alla forza',
    youtubeHandle: '@DrAndyGalpin', youtubeChannelId: 'UCe3R2e3zYxWwIhMKV36Qhkw', instagram: 'drandygalpin' },
];

// Nutrizione e creator italiani: scelti, ma spenti finché l'utente non li attiva dalla Biblioteca.
DEFAULT_SOURCES.push(
  { id: 'layne-norton', name: 'Dr. Layne Norton', areas: ['nutrition'], lang: 'en', enabled: false,
    why: 'PhD in scienze della nutrizione: bilancio energetico, proteine, ricomposizione',
    youtubeHandle: '@biolayne1', youtubeChannelId: 'UCqMBA83S0TnfTlTeE5j1mgQ', instagram: 'biolayne' },
  { id: 'team-3dmj', name: 'Eric Helms (Team 3DMJ)', areas: ['nutrition', 'strength'], lang: 'en', enabled: false,
    why: 'PhD, autore di Muscle & Strength Pyramid: dieta e allenamento per natural',
    youtubeChannelId: 'UC8fhb7upVSZ0q-zK5snR9BA', instagram: 'helms3dmj' },
  { id: 'abbey-sharp', name: 'Abbey Sharp (RD)', areas: ['nutrition'], lang: 'en', enabled: false,
    why: 'Dietista: pasti pratici, sazietà, ricette',
    youtubeHandle: '@AbbeySharpRD', youtubeChannelId: 'UCKLz-9xkpPNjK26PqbjHn7Q', instagram: 'abbeyskitchen', tiktok: 'abbeyskitchen' },
  { id: 'dr-idz', name: 'Dr Idz', areas: ['nutrition'], lang: 'en', enabled: false,
    why: 'Medico (UK), MRes in nutrizione: sfata i miti in video brevi',
    youtubeChannelId: 'UCoO_coPbYTbcev9vr-PGNcw', instagram: 'dr_idz', tiktok: 'dr_idz' },
  { id: 'scott-baptie', name: 'Scott Baptie', areas: ['nutrition'], lang: 'en', enabled: false,
    why: 'MSc nutrizione sportiva (UK): ricette proteiche con ingredienti dei supermercati UK',
    youtubeHandle: '@ScottBaptie', instagram: 'scottbaptie' },
  { id: 'project-invictus', name: 'Project inVictus', areas: ['strength', 'nutrition'], lang: 'it', enabled: false,
    why: 'Il riferimento italiano basato su evidenze: ipertrofia, ricomposizione, dieta',
    youtubeHandle: '@project_invictus', youtubeChannelId: 'UCV98ClDjqDGivOysGHFHEhw', instagram: 'project_invictus' },
  { id: 'dario-bressanini', name: 'Dario Bressanini', areas: ['nutrition'], lang: 'it', enabled: false,
    why: 'Chimico degli alimenti (Univ. Insubria): scienza del cibo contro la disinformazione',
    youtubeHandle: '@dariobressanini', youtubeChannelId: 'UCJphwa8Wsgzsm1zJS4sm-mA', instagram: 'dario.bressanini', tiktok: 'dario.bressanini' },
  { id: 'beardedscara', name: 'Dott. Raffaele Scarabelli', areas: ['nutrition'], lang: 'it', enabled: false,
    why: 'Biologo nutrizionista: alimentazione proteica italiana, integratori, miti',
    youtubeChannelId: 'UCWhoPXcEJRPWxtIwjSGgpug', instagram: 'beardedscara', tiktok: 'beardedscara' },
);
