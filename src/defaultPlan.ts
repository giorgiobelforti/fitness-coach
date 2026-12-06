import type { Exercise, Ingredient, Meal, Plan } from './planSchema';
import { findExercise } from './exercises/match';

type Sec = Exercise['section'];
type Kind = Exercise['kind'];

const ex = (
  name: string,
  section: Sec,
  kind: Kind,
  sets: number,
  reps: string,
  holdSec: number,
  restSec: number,
  cue: string,
): Exercise => ({ name, section, kind, sets, reps, holdSec, restSec, cue, media: findExercise({ name })?.id ?? 'none', howTo: [] });

const lift = (name: string, sets: number, reps: string, restSec: number, cue: string) =>
  ex(name, 'main', 'strength', sets, reps, 0, restSec, cue);
const mob = (name: string, holdSec: number, cue: string, section: Sec = 'warmup', reps = '-') =>
  ex(name, section, 'mobility', 1, reps, holdSec, 0, cue);
const pose = (name: string, holdSec: number, cue: string, section: Sec = 'main') =>
  ex(name, section, 'yoga', 1, '-', holdSec, 0, cue);

const i = (name: string, qty: number, unit: Ingredient['unit'], aisle: Ingredient['aisle']): Ingredient => ({
  name,
  qty,
  unit,
  aisle,
});

const meal = (
  slot: Meal['slot'],
  name: string,
  macros: [kcal: number, p: number, c: number, f: number],
  prepMin: number,
  ingredients: Ingredient[],
  steps: string[],
): Meal => ({
  slot,
  name,
  kcal: macros[0],
  proteinG: macros[1],
  carbsG: macros[2],
  fatG: macros[3],
  prepMin,
  ingredients,
  steps,
});

const gymWarmup = [
  ex('Easy bike or rower', 'warmup', 'cardio', 1, '-', 300, 0, 'Nasal breathing, build to a light sweat.'),
  mob('Cat-cow', 45, 'Move one vertebra at a time.', 'warmup', '8 slow reps'),
  mob("World's greatest stretch", 60, 'Elbow to instep, then rotate and reach to the ceiling.', 'warmup', '4 each side'),
];

const upperWarmup = [
  ...gymWarmup,
  { ...mob('Band pull-aparts', 0, 'Squeeze shoulder blades, ribs down.', 'warmup', '15'), sets: 2 },
];

const lowerWarmup = [
  ...gymWarmup,
  mob('90/90 hip switches', 60, 'Tall spine, rotate from the hips.', 'warmup', '8 each side'),
  mob('Goblet squat hold', 45, 'Elbows push knees out, chest proud.', 'warmup'),
];

const gymCooldown = [
  mob('Child’s pose with side reach', 60, 'Breathe into the back ribs.', 'cooldown'),
  mob('Couch stretch', 60, 'Squeeze the glute of the back leg. 60s each side.', 'cooldown'),
];

export const defaultPlan: Plan = {
  title: 'Starter block – build the base',
  summary:
    'A 5-day gym split (push / pull / legs / upper / lower) with a dedicated yoga & mobility day, a full rest day and a short daily mobility routine. Use it until your first coach check-in personalises everything.',
  athleteProfile:
    'Not yet profiled. Wants a coach-led plan: gym 5-6 days/week plus yoga and mobility work, omnivore, no dietary restrictions. Goals, body stats and preferences to be collected in the first check-in.',
  goals: [
    'Train 5 gym sessions + 1 yoga session every week for 4 weeks',
    'Add a little weight or a rep to the main lifts each week with good form',
    'Do the 10-minute daily mobility routine at least 5 days a week',
    'Hit the daily protein target on at least 6 days a week',
  ],
  trainingDaysPerWeek: 6,
  week: [
    {
      weekday: 'Mon',
      type: 'gym',
      title: 'Push – chest, shoulders, triceps',
      focus: 'Horizontal and vertical pressing strength.',
      durationMin: 65,
      exercises: [
        ...upperWarmup,
        lift('Barbell bench press', 4, '6-8', 150, 'Shoulder blades pinned, feet driving into the floor.'),
        lift('Seated dumbbell shoulder press', 3, '8-10', 120, 'Ribs down, press slightly in front of the face.'),
        lift('Incline dumbbell press', 3, '10-12', 90, 'Control 2-3s on the way down.'),
        lift('Cable lateral raise', 3, '12-15', 60, 'Lead with the elbow, no swinging.'),
        lift('Rope triceps pushdown', 3, '12-15', 60, 'Elbows glued to your sides.'),
        ...gymCooldown,
      ],
    },
    {
      weekday: 'Tue',
      type: 'gym',
      title: 'Pull – back & biceps',
      focus: 'Back width and thickness, healthy shoulders.',
      durationMin: 65,
      exercises: [
        ...upperWarmup,
        lift('Pull-ups (assisted if needed)', 4, '5-8', 150, 'Full hang to chin over bar, no kipping.'),
        lift('Chest-supported dumbbell row', 3, '8-10', 120, 'Pull elbows toward hips.'),
        lift('Lat pulldown (neutral grip)', 3, '10-12', 90, 'Chest up, pull to upper chest.'),
        lift('Face pulls', 3, '15', 60, 'Pull to the eyes, thumbs back.'),
        lift('Incline dumbbell curl', 3, '10-12', 60, 'Keep upper arm still.'),
        ...gymCooldown,
      ],
    },
    {
      weekday: 'Wed',
      type: 'gym',
      title: 'Legs – squat focus',
      focus: 'Quads, glutes and core strength.',
      durationMin: 70,
      exercises: [
        ...lowerWarmup,
        lift('Back squat', 4, '5-8', 180, 'Brace hard, knees track over toes.'),
        lift('Romanian deadlift', 3, '8-10', 150, 'Hips back, soft knees, flat back.'),
        lift('Walking lunges', 3, '10 each leg', 90, 'Long stride, back knee kisses the floor.'),
        lift('Leg curl', 3, '12-15', 60, 'Pause at full contraction.'),
        lift('Standing calf raise', 3, '12-15', 60, '2s pause at the bottom stretch.'),
        ex('Plank', 'main', 'strength', 3, '-', 45, 45, 'Squeeze glutes, ribs down.'),
        ...gymCooldown,
      ],
    },
    {
      weekday: 'Thu',
      type: 'yoga',
      title: 'Yoga flow & mobility',
      focus: 'Active recovery: hips, hamstrings, thoracic spine, breathing.',
      durationMin: 45,
      exercises: [
        pose('Box breathing (4-4-4-4)', 120, 'Seated tall, slow and even.', 'warmup'),
        pose('Sun salutation A', 300, 'Flow with the breath, 5 rounds.', 'warmup'),
        pose('Low lunge (anjaneyasana)', 60, 'Tuck pelvis, lift chest. Each side.'),
        pose('Lizard pose', 60, 'Forearms down if you can. Each side.'),
        pose('Pyramid pose', 60, 'Square the hips, lengthen the spine. Each side.'),
        pose('Thread the needle', 60, 'Let the shoulder melt down. Each side.'),
        pose('Pigeon pose', 90, 'Front shin as parallel as comfortable. Each side.'),
        pose('Bridge pose', 45, 'Press through heels, 3 rounds.'),
        pose('Supine twist', 60, 'Both shoulders on the floor. Each side.', 'cooldown'),
        pose('Legs up the wall', 120, 'Slow exhales.', 'cooldown'),
        pose('Savasana', 180, 'Full body relaxation.', 'cooldown'),
      ],
    },
    {
      weekday: 'Fri',
      type: 'gym',
      title: 'Upper – strength & volume',
      focus: 'Balanced upper body, more reps.',
      durationMin: 65,
      exercises: [
        ...upperWarmup,
        lift('Overhead barbell press', 4, '5-7', 150, 'Glutes tight, head through at the top.'),
        lift('Barbell or Pendlay row', 4, '6-8', 120, 'Torso stays still, pull to belly.'),
        lift('Dips (assisted if needed)', 3, '8-12', 90, 'Slight forward lean, shoulders down.'),
        lift('Single-arm cable row', 3, '10-12 each', 60, 'Reach long, then pull.'),
        lift('Hammer curl + overhead triceps extension superset', 3, '12 + 12', 60, 'Controlled tempo.'),
        ...gymCooldown,
      ],
    },
    {
      weekday: 'Sat',
      type: 'gym',
      title: 'Lower – hinge focus',
      focus: 'Posterior chain, single-leg strength and conditioning.',
      durationMin: 70,
      exercises: [
        ...lowerWarmup,
        lift('Deadlift (conventional or trap bar)', 4, '4-6', 180, 'Push the floor away, bar close.'),
        lift('Bulgarian split squat', 3, '8-10 each', 90, 'Front foot far enough to keep heel down.'),
        lift('Hip thrust', 3, '10-12', 90, 'Chin tucked, full lockout.'),
        lift('Leg extension', 3, '12-15', 60, 'Squeeze at the top.'),
        lift('Hanging knee raise', 3, '10-15', 60, 'Curl the pelvis, no swinging.'),
        ex('Bike or incline walk intervals', 'main', 'cardio', 6, '-', 30, 60, '30s hard / 60s easy.'),
        ...gymCooldown,
      ],
    },
    {
      weekday: 'Sun',
      type: 'rest',
      title: 'Rest & restore',
      focus: 'Full rest. Walk 30-60 min outdoors, plus the daily mobility routine.',
      durationMin: 15,
      exercises: [
        pose('Easy walk', 1800, 'Conversational pace, outdoors if possible.'),
        pose('Reclined butterfly', 90, 'Let gravity open the hips.', 'cooldown'),
        pose('Legs up the wall', 180, 'Long, slow exhales.', 'cooldown'),
      ],
    },
  ],
  dailyMobility: [
    mob('Neck circles', 30, 'Slow, each direction.', 'main'),
    mob('Cat-cow', 45, 'Segment the spine.', 'main', '8 reps'),
    mob('Thoracic open books', 60, 'Follow your hand with your eyes. Each side.', 'main', '6 each side'),
    mob('Deep squat hold', 60, 'Hold a doorframe if needed, heels down.', 'main'),
    mob('90/90 hip switches', 60, 'Tall spine.', 'main', '8 each side'),
    mob('Half-kneeling hip flexor stretch', 60, 'Tuck pelvis, squeeze glute. Each side.', 'main'),
    mob('Downward dog with pedaling', 45, 'Press the floor away, alternate heels.', 'main'),
    mob('Wall slides', 45, 'Forearms on wall, slide up without shrugging.', 'main', '10 reps'),
  ],
  nutrition: {
    calories: 2600,
    proteinG: 170,
    carbsG: 290,
    fatG: 80,
    waterL: 3,
    guidelines: [
      'Protein at every meal (~40 g).',
      'Most carbs around training: before and after your gym session.',
      'Fill half the plate with vegetables at lunch and dinner.',
      'Calories are a starting estimate – the coach will tune them to your body and goal.',
    ],
  },
  mealPlan: [
    {
      day: 1,
      meals: [
        meal('breakfast', 'Protein oats with berries', [620, 42, 80, 14], 8,
          [i('rolled oats', 90, 'g', 'Grains & Pasta'), i('milk', 250, 'ml', 'Dairy & Eggs'), i('whey protein', 30, 'g', 'Other'), i('blueberries', 100, 'g', 'Produce'), i('peanut butter', 1, 'tbsp', 'Tins & Jars')],
          ['Cook oats in milk 3-4 min.', 'Stir in whey off the heat.', 'Top with berries and peanut butter.']),
        meal('lunch', 'Chicken, rice & roasted veg bowl', [720, 55, 85, 16], 25,
          [i('chicken breast', 200, 'g', 'Meat & Fish'), i('basmati rice', 90, 'g', 'Grains & Pasta'), i('bell pepper', 1, 'pcs', 'Produce'), i('courgette', 1, 'pcs', 'Produce'), i('olive oil', 1, 'tbsp', 'Condiments & Spices'), i('paprika', 1, 'tsp', 'Condiments & Spices')],
          ['Roast chopped veg with oil & paprika 200°C for 20 min.', 'Cook rice.', 'Pan-fry seasoned chicken 6 min per side.', 'Assemble the bowl.']),
        meal('snack', 'Greek yogurt, honey & walnuts', [380, 28, 30, 16], 2,
          [i('greek yogurt', 250, 'g', 'Dairy & Eggs'), i('honey', 1, 'tbsp', 'Condiments & Spices'), i('walnuts', 20, 'g', 'Nuts & Seeds')],
          ['Combine and eat.']),
        meal('dinner', 'Salmon, potatoes & green beans', [760, 45, 70, 32], 25,
          [i('salmon fillet', 180, 'g', 'Meat & Fish'), i('potatoes', 300, 'g', 'Produce'), i('green beans', 150, 'g', 'Produce'), i('olive oil', 1, 'tbsp', 'Condiments & Spices'), i('lemon', 0.5, 'pcs', 'Produce')],
          ['Boil potatoes 15 min.', 'Bake salmon 200°C for 12-15 min with lemon.', 'Steam green beans 5 min, drizzle with oil.']),
      ],
    },
    {
      day: 2,
      meals: [
        meal('breakfast', 'Eggs, avocado & sourdough', [640, 34, 50, 32], 10,
          [i('eggs', 3, 'pcs', 'Dairy & Eggs'), i('sourdough bread', 2, 'pcs', 'Bakery'), i('avocado', 0.5, 'pcs', 'Produce'), i('cherry tomatoes', 100, 'g', 'Produce')],
          ['Scramble or fry the eggs.', 'Toast the bread, smash avocado on top.', 'Serve with tomatoes.']),
        meal('lunch', 'Turkey wholewheat wraps', [680, 50, 70, 20], 10,
          [i('wholewheat tortilla', 2, 'pcs', 'Bakery'), i('turkey slices', 150, 'g', 'Meat & Fish'), i('hummus', 60, 'g', 'Dairy & Eggs'), i('spinach', 40, 'g', 'Produce'), i('cucumber', 0.5, 'pcs', 'Produce')],
          ['Spread hummus on the wraps.', 'Fill with turkey, spinach and cucumber, roll up.']),
        meal('snack', 'Protein shake & banana', [350, 30, 45, 5], 2,
          [i('whey protein', 30, 'g', 'Other'), i('milk', 250, 'ml', 'Dairy & Eggs'), i('banana', 1, 'pcs', 'Produce')],
          ['Shake whey with milk, eat the banana.']),
        meal('dinner', 'Lean beef & bean chilli with rice', [800, 58, 95, 18], 30,
          [i('lean beef mince', 200, 'g', 'Meat & Fish'), i('kidney beans (tin)', 0.5, 'pcs', 'Tins & Jars'), i('chopped tomatoes (tin)', 0.5, 'pcs', 'Tins & Jars'), i('onion', 0.5, 'pcs', 'Produce'), i('basmati rice', 80, 'g', 'Grains & Pasta'), i('chilli powder', 1, 'tsp', 'Condiments & Spices')],
          ['Brown mince with diced onion.', 'Add tomatoes, beans and spices; simmer 20 min.', 'Serve over rice.']),
      ],
    },
    {
      day: 3,
      meals: [
        meal('breakfast', 'Skyr bowl with granola & fruit', [580, 45, 75, 10], 3,
          [i('skyr', 300, 'g', 'Dairy & Eggs'), i('granola', 60, 'g', 'Grains & Pasta'), i('banana', 1, 'pcs', 'Produce'), i('chia seeds', 1, 'tbsp', 'Nuts & Seeds')],
          ['Combine in a bowl.']),
        meal('lunch', 'Tuna pasta salad', [720, 50, 85, 18], 15,
          [i('wholewheat pasta', 100, 'g', 'Grains & Pasta'), i('tuna (tin)', 1, 'pcs', 'Tins & Jars'), i('sweetcorn (tin)', 0.25, 'pcs', 'Tins & Jars'), i('cherry tomatoes', 100, 'g', 'Produce'), i('olive oil', 1, 'tbsp', 'Condiments & Spices'), i('spinach', 40, 'g', 'Produce')],
          ['Cook and cool the pasta.', 'Mix with tuna, corn, tomatoes, spinach and oil.']),
        meal('snack', 'Cottage cheese, apple & almonds', [360, 28, 30, 14], 2,
          [i('cottage cheese', 200, 'g', 'Dairy & Eggs'), i('apple', 1, 'pcs', 'Produce'), i('almonds', 20, 'g', 'Nuts & Seeds')],
          ['Slice apple, eat with cottage cheese and almonds.']),
        meal('dinner', 'Chicken thigh stir-fry with noodles', [780, 52, 85, 24], 20,
          [i('chicken thighs (boneless)', 200, 'g', 'Meat & Fish'), i('egg noodles', 90, 'g', 'Grains & Pasta'), i('broccoli', 150, 'g', 'Produce'), i('bell pepper', 1, 'pcs', 'Produce'), i('soy sauce', 2, 'tbsp', 'Condiments & Spices'), i('ginger', 10, 'g', 'Produce'), i('garlic', 2, 'pcs', 'Produce')],
          ['Cook noodles.', 'Stir-fry chicken strips 6-7 min.', 'Add veg, garlic, ginger 4 min.', 'Toss in noodles and soy sauce.']),
      ],
    },
    {
      day: 4,
      meals: [
        meal('breakfast', 'Banana protein pancakes', [620, 45, 75, 14], 15,
          [i('rolled oats', 60, 'g', 'Grains & Pasta'), i('eggs', 2, 'pcs', 'Dairy & Eggs'), i('banana', 1, 'pcs', 'Produce'), i('whey protein', 30, 'g', 'Other'), i('maple syrup', 1, 'tbsp', 'Condiments & Spices')],
          ['Blend oats, eggs, banana and whey.', 'Cook small pancakes 2 min per side.', 'Drizzle with maple syrup.']),
        meal('lunch', 'Chicken & quinoa salad with feta', [700, 55, 60, 24], 20,
          [i('chicken breast', 180, 'g', 'Meat & Fish'), i('quinoa', 80, 'g', 'Grains & Pasta'), i('feta', 40, 'g', 'Dairy & Eggs'), i('cucumber', 0.5, 'pcs', 'Produce'), i('cherry tomatoes', 100, 'g', 'Produce'), i('olive oil', 1, 'tbsp', 'Condiments & Spices')],
          ['Cook quinoa 15 min.', 'Grill chicken.', 'Toss everything together with oil and lemon or vinegar.']),
        meal('snack', 'Rice cakes with peanut butter & protein shake', [400, 32, 35, 14], 3,
          [i('rice cakes', 3, 'pcs', 'Grains & Pasta'), i('peanut butter', 1, 'tbsp', 'Tins & Jars'), i('whey protein', 30, 'g', 'Other')],
          ['Spread PB on rice cakes, shake whey with water.']),
        meal('dinner', 'Cod, sweet potato & broccoli', [700, 48, 85, 16], 30,
          [i('cod fillet', 200, 'g', 'Meat & Fish'), i('sweet potato', 350, 'g', 'Produce'), i('broccoli', 150, 'g', 'Produce'), i('olive oil', 1, 'tbsp', 'Condiments & Spices'), i('lemon', 0.5, 'pcs', 'Produce')],
          ['Roast sweet potato wedges 200°C 25 min.', 'Bake cod for the last 12 min with lemon.', 'Steam broccoli.']),
      ],
    },
  ],
  checkInDays: 14,
  coachNotes:
    'This is a solid generic starting point. Add your API key in Settings and chat with me so I can tailor training, mobility and food to you.',
};
