// One Pack, One Seriously Upgraded Bowl.
// Writes one complete upgraded recipe (<=1000 chars) for a single pack of
// instant noodles: exact amounts for the broth boost, protein, vegetables,
// egg and toppings, timed cooking steps, two variations, and three tips for
// a bowl that stays rich, balanced and not soggy.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'One pack of instant noodles, one bowl that eats like the restaurant cheated. Broth boost: the seasoning packet, 1 tsp soy sauce, 1 tsp chilli crisp, 1 tsp peanut butter and a squeeze of lime. Protein: one soft-boiled egg (6.5 minutes) and three slices of deli ham, torn. Vegetables: a handful of spinach and four sliced mushrooms. Toppings: spring onion, sesame seeds, a drizzle of sesame oil. Cook: boil 500 ml water, noodles 2 minutes on high; stir in the broth boost and simmer 1 minute; add mushrooms and spinach for 30 seconds; kill the heat and rest 1 minute. Variations: swap the ham for tinned tuna and the lime for vinegar; or go breakfast-style with a fried egg and hot sauce. Tips: use less water than the packet says for a richer broth; don\'t boil the egg with the noodles or it turns rubbery; eat it now - noodles wait for no one.';

if ([...ENTRY].length > 1000) throw new Error('entry over 1000 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
