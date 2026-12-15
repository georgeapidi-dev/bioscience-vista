/* BioScience Vista · questions on the 3D labs (window.LAB3DQ), by George Apidi (16 Dec 2026).
   key (the lab's key in lab3d.js) -> questions drawn by site_assets/simq.js under that lab. Marked in the page by fixed rules, no AI.
   A lab with no entry here shows no question card. Question kinds: mcq, number, classify, cloze, order, match, gaps, multi, table (see qtypes.js). */
window.LAB3DQ = {
  pendulum: [
    { kind: 'number', marks: 2, prompt: 'Set the length of the string to 0.25 m on Earth (9.81 N kg⁻¹). Use T = 2π√(L ÷ g) to work out the period, then check it against the lab. Give T in seconds.',
      draft: { value: 1.0, tol: 0.03, unit: 's' }, hint: 'Divide 0.25 by 9.81, take the square root, then multiply by 2π.', why: 'T = 2π√(0.25 ÷ 9.81) = 1.00 s. Your timed reading should be very close to this.' },
    { kind: 'classify', marks: 2, prompt: 'Sort each change by its effect on the period of a simple pendulum swinging through a small angle.',
      draft: { groups: ['Changes the period', 'Does not change it (much)'], items: [{ t: 'Length of the string', g: 0 }, { t: 'Gravitational field strength', g: 0 }, { t: 'Angle of release (5° to 20°)', g: 1 }, { t: 'Mass of the bob', g: 1 }] },
      hint: 'Look at T = 2π√(L ÷ g). Which quantities appear in it?', why: 'Only L and g are in the equation. For small angles the angle and the mass do not matter.' },
    { kind: 'cloze', marks: 2, prompt: 'Complete the sentences. Test them in the lab by changing the length and the planet.',
      draft: { text: 'When the string is made four times longer, the period becomes [twice as long|four times as long|half as long|sixteen times as long]. On the Moon, where g is smaller, the period is [longer|shorter|the same].' },
      hint: 'T is proportional to the square root of L, and to 1 ÷ √g.', why: 'T ∝ √L, so four times the length gives twice the period. A smaller g gives a longer period.' }
  ],
  gas: [
    { kind: 'number', marks: 2, prompt: 'Set the volume to 50 dm³, the temperature to 300 K and the amount of gas to 1.0 mol. Use pV = nRT (R = 8.31) to find the pressure in kPa, then check it in the lab.',
      draft: { value: 49.9, tol: 0.5, unit: 'kPa' }, hint: 'p = nRT ÷ V. With V in dm³ the answer comes out in kPa.', why: 'p = (1.0 × 8.31 × 300) ÷ 50 = 49.9 kPa.' },
    { kind: 'classify', marks: 2, prompt: 'Sort each change by what it does to the pressure. Test each one in the lab, changing only that variable.',
      draft: { groups: ['Pressure rises', 'Pressure falls'], items: [{ t: 'Volume decreased (T and n kept the same)', g: 0 }, { t: 'Temperature increased (V and n kept the same)', g: 0 }, { t: 'Amount of gas decreased (V and T kept the same)', g: 1 }, { t: 'Volume increased (T and n kept the same)', g: 1 }] },
      hint: 'p = nRT ÷ V. Which quantities are on the top and which are on the bottom?', why: 'p rises with n and T, and falls as V increases.' },
    { kind: 'cloze', marks: 2, prompt: 'Complete the sentences about a fixed amount of gas at constant temperature.',
      draft: { text: 'Doubling the volume makes the pressure [halve|double|stay the same]. This relationship is called [Boyle’s law|the pressure law|Charles’s law].' },
      hint: 'Check the p × V reading in the lab: what happens to it as you change the volume?', why: 'pV stays the same at constant T and n, so p is inversely proportional to V (Boyle’s law).' }
  ],
  enzyme: [
    { kind: 'number', marks: 1, prompt: 'Run the lab with the water bath at 70 °C and the buffer at pH 7. What height of foam (in mm) do you record after 60 seconds?',
      draft: { value: 0, tol: 1, unit: 'mm' }, hint: 'Run it and read the height of foam. Compare it with the result at 40 °C.', why: 'At 70 °C catalase is denatured, so almost no oxygen foam forms. (This is a model curve for illustration, not measured data.)' },
    { kind: 'order', marks: 3, prompt: 'Put these steps in order to explain why the foam height falls when the enzyme is heated well above its optimum temperature.',
      draft: { items: ['The temperature rises above the optimum', 'Bonds that hold the enzyme in shape break', 'The active site changes shape', 'Hydrogen peroxide no longer fits the active site', 'The rate of reaction falls and less oxygen foam forms'] },
      hint: 'Start with the cause (more heat) and finish with what you measure (the foam).', why: 'Heat breaks bonds that hold the shape, the active site changes, the substrate no longer fits, and the rate falls.' },
    { kind: 'mcq', marks: 1, prompt: 'Keep the bath at 40 °C and change the pH from 7 to 3. The foam height falls. Which explanation is best?',
      draft: { choices: ['The extreme pH changes the shape of the active site, so the enzyme is denatured', 'The hydrogen peroxide runs out straight away', 'The acid makes the water bath colder', 'Catalase needs an acidic pH to work'], correct: 0 },
      hint: 'Think about what an extreme pH does to the bonds that hold the enzyme in shape.', why: 'A pH far from the optimum alters the bonding in the enzyme, so the active site no longer fits the substrate.' }
  ],
  diffusion: [
    { kind: 'number', marks: 1, prompt: 'Remove the partition and wait until the table stops changing. About how many of the 80 particles are in the left half at the end?',
      draft: { value: 40, tol: 8, unit: 'particles' }, hint: 'Particles move at random, so the numbers keep changing a little. Where do they settle?', why: 'About half, 40, because particles spread until the two halves have the same concentration. They keep moving, so the count varies a little.' },
    { kind: 'cloze', marks: 2, prompt: 'Complete the sentence about diffusion.',
      draft: { text: 'The net movement of particles is from a region of [higher|lower] concentration to a region of [lower|higher] concentration. Each particle moves [at random|only towards the empty half].' },
      hint: 'Look at the left and right counts just after you remove the partition.', why: 'Diffusion is the net movement from high to low concentration. Every particle moves at random, and there are simply more leaving the crowded side.' },
    { kind: 'mcq', marks: 1, prompt: 'Raise the temperature from 300 K to 600 K and remove the partition again. What changes?',
      draft: { choices: ['The particles spread more quickly because they move faster', 'The particles spread more slowly because they move faster', 'The two halves end up with very different numbers', 'Nothing changes'], correct: 0 },
      hint: 'Compare how soon the left and right counts become equal at the two temperatures.', why: 'Hotter particles have more kinetic energy and move faster, so diffusion is faster. The final distribution is the same.' }
  ],
  sav: [
    { kind: 'number', marks: 2, prompt: 'Set the time in the acid to 4 minutes. What percentage of the 2 cm cube is still pink?',
      draft: { value: 51, tol: 2, unit: '%' }, hint: 'Read the table, or work it out: the acid has moved in 2 mm on every side, so the pink cube is 1.6 cm on each side.', why: 'The pink part is 1.6 cm × 1.6 cm × 1.6 cm = 4.1 cm³ out of 8 cm³, which is 51%.' },
    { kind: 'match', marks: 3, prompt: 'Match each cube to its surface area to volume ratio (shown as a number to 1).',
      draft: { pairs: [{ l: '1 cm cube', r: '6 : 1' }, { l: '2 cm cube', r: '3 : 1' }, { l: '3 cm cube', r: '2 : 1' }] },
      hint: 'Surface area = 6 × side², volume = side³, so the ratio is 6 ÷ side.', why: 'SA : V = 6 ÷ side, so the ratios are 6 : 1, 3 : 1 and 2 : 1. A smaller cube has a larger ratio.' },
    { kind: 'mcq', marks: 1, prompt: 'Which cube loses all of its pink colour first, and why?',
      draft: { choices: ['The 1 cm cube, because it has the largest surface area to volume ratio', 'The 3 cm cube, because it has the largest surface area', 'The 3 cm cube, because the acid moves faster into larger cubes', 'They all lose their colour at the same time'], correct: 0 },
      hint: 'The acid moves in at the same speed in every cube. Which cube has the shortest distance to its middle?', why: 'The acid travels the same distance in every cube, so it reaches the centre of the smallest cube first. This is why cells stay small.' }
  ],
  vsepr: [
    { kind: 'match', marks: 3, prompt: 'Match each molecule to its shape. Use the lab to check.',
      draft: { pairs: [{ l: 'CH₄ (methane)', r: 'Tetrahedral' }, { l: 'NH₃ (ammonia)', r: 'Trigonal pyramidal' }, { l: 'H₂O (water)', r: 'Bent (V-shaped)' }, { l: 'SF₆ (sulfur hexafluoride)', r: 'Octahedral' }] },
      hint: 'Count the bonding pairs and lone pairs on the central atom.', why: 'CH₄ has 4 bonding pairs, NH₃ has 3 bonding pairs and 1 lone pair, H₂O has 2 bonding pairs and 2 lone pairs, and SF₆ has 6 bonding pairs.' },
    { kind: 'order', marks: 3, prompt: 'Put these molecules in order of bond angle, from the smallest to the largest.',
      draft: { items: ['Water (H₂O)', 'Ammonia (NH₃)', 'Methane (CH₄)', 'Boron trifluoride (BF₃)', 'Carbon dioxide (CO₂)'] },
      hint: 'Record each molecule in the lab and read its bond angle.', why: 'H₂O 104.5°, NH₃ 107°, CH₄ 109.5°, BF₃ 120°, CO₂ 180°.' },
    { kind: 'mcq', marks: 1, prompt: 'Why is the H–O–H angle in water (104.5°) smaller than the H–C–H angle in methane (109.5°)?',
      draft: { choices: ['The two lone pairs on oxygen repel the bonding pairs more strongly and squeeze the angle', 'Oxygen is a larger atom than carbon', 'Water has fewer electrons than methane', 'The O–H bonds are shorter than the C–H bonds'], correct: 0 },
      hint: 'Turn on “Show lone pairs” for both molecules.', why: 'Lone pairs repel more strongly than bonding pairs, so they push the bonding pairs closer together.' }
  ],
  lattice: [
    { kind: 'match', marks: 3, prompt: 'Match each structure to its number of nearest neighbours. Count them in the lab.',
      draft: { pairs: [{ l: 'Sodium chloride (each ion)', r: '6 ions of opposite charge' }, { l: 'Diamond (each carbon atom)', r: '4 carbon atoms' }, { l: 'Graphite (each carbon atom)', r: '3 carbon atoms' }] },
      hint: 'Choose each structure in the lab and read the “neighbours” box.', why: 'NaCl has 6 oppositely charged neighbours, diamond has 4 covalent bonds per carbon, and graphite has 3 bonds per carbon in flat layers.' },
    { kind: 'classify', marks: 2, prompt: 'Sort each property into the structure that it describes.',
      draft: { groups: ['Sodium chloride', 'Diamond', 'Graphite'], items: [{ t: 'Conducts when molten or dissolved, but not as a solid', g: 0 }, { t: 'Very hard, and does not conduct electricity', g: 1 }, { t: 'Layers slide over each other', g: 2 }, { t: 'Has delocalised electrons that can move', g: 2 }] },
      hint: 'Read “how the structure explains the properties” for each one.', why: 'Ions can only move when the lattice is molten or dissolved. Diamond is held by strong bonds in 3D. Graphite has weakly held layers and delocalised electrons.' },
    { kind: 'mcq', marks: 1, prompt: 'Why does graphite conduct electricity but diamond does not?',
      draft: { choices: ['Graphite has one delocalised electron per carbon atom that can move; in diamond all four outer electrons are held in bonds', 'Graphite contains ions that can move', 'Graphite has stronger bonds than diamond', 'Graphite is softer than diamond'], correct: 0 },
      hint: 'Compare how many bonds each carbon atom makes in the two structures.', why: 'Carbon has four outer electrons. In diamond all four make bonds. In graphite only three do, so one is free to move.' }
  ],
  titration: [
    { kind: 'number', marks: 2, prompt: 'In a titration, 25.0 cm³ of hydrochloric acid needed 20.0 cm³ of 0.100 mol dm⁻³ sodium hydroxide to reach the end point. What is the concentration of the acid?',
      draft: { value: 0.08, tol: 0.0005, unit: 'mol dm⁻³' }, hint: 'HCl + NaOH → NaCl + H₂O, so the moles are equal. c(HCl) = 0.100 × 20.0 ÷ 25.0.', why: 'n(NaOH) = 0.100 × 0.0200 = 0.00200 mol = n(HCl). c = 0.00200 ÷ 0.0250 = 0.0800 mol dm⁻³.' },
    { kind: 'order', marks: 3, prompt: 'Put the steps of an accurate titration in a sensible order.',
      draft: { items: ['Rinse the burette with sodium hydroxide and fill it', 'Put 25.0 cm³ of acid in the flask and add the indicator', 'Do a rough titration to find the approximate end point', 'Add the alkali drop by drop near the end point', 'Repeat until two titres agree within 0.10 cm³'] },
      hint: 'Prepare the apparatus first, then go from a rough run to careful runs.', why: 'Prepare, rough run, careful run near the end point, then repeat for concordant titres.' },
    { kind: 'mcq', marks: 1, prompt: 'Why do you do a rough titration first?',
      draft: { choices: ['To find the approximate end point, so later runs can go drop by drop near it', 'To use up any alkali left in the burette', 'To make the indicator work', 'To check that the acid is colourless'], correct: 0 },
      hint: 'Think about where you need to slow down in the careful runs.', why: 'The rough run shows roughly how much alkali is needed, so you can add it quickly at first and slowly near the end point.' }
  ],
  projectile: [
    { kind: 'number', marks: 2, prompt: 'Launch from ground level (height 0 m) at 20 m s⁻¹ and 30°. What is the range? Check with the lab.',
      draft: { value: 35.3, tol: 0.5, unit: 'm' }, hint: 'Time of flight = 2u sin θ ÷ g. Range = u cos θ × time of flight.', why: 'Time of flight = 2 × 20 × sin 30° ÷ 9.81 = 2.04 s. Range = 20 × cos 30° × 2.04 = 35.3 m.' },
    { kind: 'mcq', marks: 1, prompt: 'Launching from ground level at the same speed, which pair of angles gives the same range?',
      draft: { choices: ['30° and 60°', '30° and 45°', '20° and 80°', '45° and 50°'], correct: 0 },
      hint: 'Launch at a few angles and compare the ranges. Look for angles that add up to the same total.', why: 'Angles that add up to 90° give the same range from level ground, so 30° and 60° match.' },
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences about the ball’s motion. Air resistance is ignored.',
      draft: { text: 'The horizontal velocity [stays constant|increases|decreases]. The vertical acceleration is [9.81 m s⁻² downwards|zero|9.81 m s⁻² upwards]. At the highest point the vertical velocity is [zero|equal to the launch speed|9.81 m s⁻¹].' },
      hint: 'Only the ball’s weight acts on it. Which direction is it in?', why: 'The only force is weight, so horizontal velocity is constant, the acceleration is 9.81 m s⁻² downwards, and at the top the vertical velocity is momentarily zero.' }
  ],
  dna: [
    { kind: 'number', marks: 2, prompt: 'The model strand has 20 base pairs: 10 A–T pairs and 10 G–C pairs. How many hydrogen bonds hold the two strands together in total?',
      draft: { value: 50, tol: 0, unit: 'hydrogen bonds' }, hint: 'A–T pairs have 2 hydrogen bonds. G–C pairs have 3. Look at the dark dots between the bases.', why: '10 × 2 + 10 × 3 = 20 + 30 = 50 hydrogen bonds.' },
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences about base pairing.',
      draft: { text: 'Adenine pairs with [thymine|cytosine|guanine], and the pair is held by [two|three] hydrogen bonds. Guanine pairs with [cytosine|thymine|adenine] by [three|two] hydrogen bonds.' },
      hint: 'Check the colour key in the lab, then count the dark dots in each pair.', why: 'A pairs with T by 2 hydrogen bonds. G pairs with C by 3 hydrogen bonds.' },
    { kind: 'mcq', marks: 1, prompt: 'Use the slider to unzip the strands. Which bonds does helicase break?',
      draft: { choices: ['Hydrogen bonds between the bases', 'Covalent bonds in the sugar-phosphate backbone', 'Peptide bonds between amino acids', 'Ionic bonds between the phosphate groups'], correct: 0 },
      hint: 'Watch which part of the helix comes apart and which part stays joined.', why: 'Helicase breaks the weak hydrogen bonds between the base pairs. The sugar-phosphate backbone of each strand stays intact.' }
  ],
  seasons: [
    { kind: 'number', marks: 2, prompt: 'Set the date to 21 June and the place to the equator. What is the height of the noon Sun?',
      draft: { value: 66.6, tol: 0.5, unit: '°' }, hint: 'On 21 June the noon Sun is overhead at 23.4° N. How far is the equator from that latitude?', why: 'The Sun is overhead at 23.4° N, so at the equator it is 23.4° away from overhead: 90° − 23.4° = 66.6°.' },
    { kind: 'number', marks: 2, prompt: 'Set the date to 21 June and the place to London. How many hours long is the day?',
      draft: { value: 16.4, tol: 0.3, unit: 'hours' }, hint: 'Read the “length of the day” box.', why: 'London is tilted towards the Sun in June, so the day is about 16.4 hours long.' },
    { kind: 'cloze', marks: 3, prompt: 'Set the date to 21 December and complete the sentences.',
      draft: { text: 'In December the northern hemisphere has [winter|summer] and Sydney has [summer|winter]. The noon Sun is overhead at [23.4° S|23.4° N|0°].' },
      hint: 'Read the two hemisphere boxes and the box “latitude where the noon Sun is overhead”.', why: 'In December the southern hemisphere is tilted towards the Sun, so it has summer. The Sun is overhead at 23.4° S.' }
  ],
  waves: [
    { kind: 'number', marks: 2, prompt: 'Keep the settings as they start (wavelength 2 cm, sources 4 cm apart, P at 2 cm). What is the path difference at P?',
      draft: { value: 0.94, tol: 0.05, unit: 'cm' }, hint: 'Read the path difference box. It is shown in cm and in wavelengths.', why: 'S₁P is 8.94 cm and S₂P is 8.00 cm, so the path difference is 0.94 cm, about half a wavelength. That gives almost calm water.' },
    { kind: 'classify', marks: 2, prompt: 'Sort each path difference into the interference it gives.',
      draft: { groups: ['Constructive (big waves)', 'Destructive (calm water)'], items: [{ t: '0 λ', g: 0 }, { t: '2 λ', g: 0 }, { t: '0.5 λ', g: 1 }, { t: '1.5 λ', g: 1 }] },
      hint: 'Whole numbers of wavelengths and half-way values behave differently.', why: 'Constructive: path difference = nλ. Destructive: path difference = (n + ½)λ.' },
    { kind: 'mcq', marks: 1, prompt: 'Move P to 0 cm, on the line half-way between the two sources. What do you see?',
      draft: { choices: ['Constructive interference, because the path difference is 0', 'Destructive interference, because the path difference is 0', 'Constructive interference, because the two waves are in step only here by chance', 'No interference, because the sources are 4 cm apart'], correct: 0 },
      hint: 'Both sources are the same distance from P when P is on the centre line.', why: 'The two paths are equal, so the path difference is 0. The waves arrive in step and add up.' }
  ],
  solids: [
    { kind: 'number', marks: 2, prompt: 'Choose the cylinder. Set the radius to 3 cm and the height to 5 cm. What is its volume?',
      draft: { value: 141.4, tol: 0.5, unit: 'cm³' }, hint: 'V = πr²h.', why: 'V = π × 3² × 5 = 45π = 141.4 cm³.' },
    { kind: 'match', marks: 3, prompt: 'Double the radius of a sphere. Match each quantity to how many times larger it becomes.',
      draft: { pairs: [{ l: 'Volume of the sphere', r: '8 times' }, { l: 'Surface area of the sphere', r: '4 times' }, { l: 'Radius itself', r: '2 times' }] },
      hint: 'Try radius 1 cm and then 2 cm, and compare the readings.', why: 'V = ⁴⁄₃πr³ so doubling r makes V 2³ = 8 times larger. A = 4πr² so doubling r makes A 2² = 4 times larger.' },
    { kind: 'number', marks: 2, prompt: 'Choose the cone with radius 3 cm and height 4 cm. What is the total surface area?',
      draft: { value: 75.4, tol: 0.3, unit: 'cm²' }, hint: 'Find the slant height l first: l² = r² + h². Then A = πr² + πrl.', why: 'l = 5 cm. A = π × 3² + π × 3 × 5 = 9π + 15π = 24π = 75.4 cm².' }
  ],
  vectors: [
    { kind: 'number', marks: 2, prompt: 'Keep the starting vectors, a = (3, 1, 2) and b = (−1, 3, 1). What is the scalar product a · b?',
      draft: { value: 2, tol: 0, unit: '' }, hint: 'Multiply matching components and add them.', why: 'a · b = 3 × (−1) + 1 × 3 + 2 × 1 = −3 + 3 + 2 = 2.' },
    { kind: 'number', marks: 2, prompt: 'What is the angle between a and b? Give it in degrees.',
      draft: { value: 80.7, tol: 0.3, unit: '°' }, hint: 'cos θ = a · b ÷ (|a| |b|).', why: '|a| = √14 and |b| = √11, so cos θ = 2 ÷ 12.41 = 0.161 and θ = 80.7°.' },
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences.',
      draft: { text: 'If a · b = 0, the vectors are [perpendicular|parallel]. The vector a × b is [perpendicular to both|parallel to both] a and b. Its length is [the area of the parallelogram|the volume of the box|the angle] made by a and b.' },
      hint: 'Check the note under the readings and the purple arrow in the lab.', why: 'A zero scalar product means a right angle. a × b is perpendicular to both vectors, and |a × b| is the area of the parallelogram with sides a and b.' }
  ],
  heartzoom: [
    { kind: 'match', marks: 4, prompt: 'Match each structure to its typical size.',
      draft: { pairs: [{ l: 'The heart', r: 'About 12 cm long' }, { l: 'A cardiac muscle cell', r: 'About 100 µm long' }, { l: 'A sarcomere at rest', r: 'About 2 µm long' }, { l: 'An actin filament', r: 'About 7 nm wide' }] },
      hint: 'Zoom through the five levels and read “real size”.', why: 'Each step is roughly 10 to 100 times smaller: 12 cm, 100 µm, 2 µm, 7 nm.' },
    { kind: 'mcq', marks: 1, prompt: 'At the cell level, which feature lets the electrical signal pass quickly from one cardiac muscle cell to the next?',
      draft: { choices: ['Gap junctions in the intercalated discs', 'The Z lines between sarcomeres', 'The mitochondria between the myofibrils', 'Tropomyosin on the actin filaments'], correct: 0 },
      hint: 'Look at the text for the third level.', why: 'Intercalated discs join neighbouring cells, and gap junctions let the signal pass quickly between them.' },
    { kind: 'order', marks: 3, prompt: 'Put the steps of the cross-bridge cycle in order, starting from calcium ions binding.',
      draft: { items: ['Calcium ions bind to troponin, which moves tropomyosin', 'A myosin head with ADP and Pi binds to actin', 'The power stroke pulls the actin filament towards the M line', 'ATP binds to the head and it detaches from actin', 'ATP is hydrolysed and the head is re-cocked'] },
      hint: 'Use the last zoom level and read the text.', why: 'Ca²⁺ exposes the binding sites, the head binds, the power stroke pulls, ATP detaches the head, and hydrolysis of ATP re-cocks it.' }
  ],
  leafzoom: [
    { kind: 'match', marks: 4, prompt: 'Match each structure to its typical size.',
      draft: { pairs: [{ l: 'A leaf blade', r: 'Several centimetres long' }, { l: 'A palisade cell', r: 'About 50 to 100 µm long' }, { l: 'A chloroplast', r: 'About 5 µm long' }, { l: 'A thylakoid membrane', r: 'About 7 to 8 nm thick' }] },
      hint: 'Zoom through the levels and read “real size”.', why: 'The sizes go from centimetres to micrometres to nanometres as you zoom in.' },
    { kind: 'mcq', marks: 1, prompt: 'Which tissue is packed with chloroplasts and absorbs most of the light?',
      draft: { choices: ['Palisade mesophyll', 'Spongy mesophyll', 'The waxy cuticle', 'Xylem'], correct: 0 },
      hint: 'Zoom in to the second level, a section through the leaf.', why: 'The palisade mesophyll is just under the upper epidermis and holds most of the chloroplasts.' },
    { kind: 'classify', marks: 2, prompt: 'Sort each event into the part of the chloroplast where it happens.',
      draft: { groups: ['Thylakoid membrane', 'Stroma'], items: [{ t: 'Photosystem II splits water', g: 0 }, { t: 'Hydrogen ions flow through ATP synthase', g: 0 }, { t: 'The Calvin cycle', g: 1 }, { t: 'ATP and NADPH are used to make sugar', g: 1 }] },
      hint: 'Read the text at levels 4 and 5.', why: 'The light-dependent reactions are on the thylakoid membranes. The Calvin cycle is in the stroma.' }
  ],
  eye: [
    { kind: 'number', marks: 2, prompt: 'Set the light level to 100%. What is the pupil diameter?',
      draft: { value: 2, tol: 0.2, unit: 'mm' }, hint: 'Read the pupil diameter box.', why: 'In bright light the circular muscles of the iris contract and the pupil is about 2 mm wide.' },
    { kind: 'cloze', marks: 3, prompt: 'Look at the 25 cm object and complete the sentences about the eye.',
      draft: { text: 'The ciliary muscle [contracts|relaxes]. The suspensory ligaments [slacken|are pulled tight]. The lens becomes [fatter and more powerful|thinner and less powerful].' },
      hint: 'Read the “what the eye is doing” box.', why: 'For a near object the ciliary muscle contracts, the ligaments slacken, and the lens becomes fatter and more powerful.' },
    { kind: 'match', marks: 3, prompt: 'Match each eye condition to the cause and the lens that corrects it.',
      draft: { pairs: [{ l: 'Short sight (myopia)', r: 'Eyeball too long; diverging (concave) lens' }, { l: 'Long sight (hyperopia)', r: 'Eyeball too short; converging (convex) lens' }, { l: 'Normal eye', r: 'Image sharp on the retina without glasses' }] },
      hint: 'Choose each eye and glasses setting and read whether the image is sharp.', why: 'In short sight the focus is in front of the retina, so a diverging lens is used. In long sight the focus would be behind the retina, so a converging lens is used.' }
  ],
  nephron: [
    { kind: 'number', marks: 2, prompt: 'Set ADH to none (0%). How much urine is made each minute?',
      draft: { value: 12, tol: 0.3, unit: 'cm³ per minute' }, hint: 'Read the “urine flow” box.', why: 'With no ADH the collecting duct is not permeable to water, so little water is reabsorbed and about 12 cm³ of dilute urine is made each minute.' },
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences about ADH.',
      draft: { text: 'ADH makes the collecting duct [more|less] permeable to water, so [more|less] water is reabsorbed. The urine is [less in volume and more concentrated|greater in volume and more dilute].' },
      hint: 'Compare ADH at 0% and at 100%, then choose “Collecting duct and ADH”.', why: 'More ADH means more aquaporins, more water reabsorbed by osmosis, and less, more concentrated urine.' },
    { kind: 'number', marks: 1, prompt: 'Raise the blood glucose slowly. Above about what value does glucose first appear in the urine?',
      draft: { value: 10, tol: 1, unit: 'mmol/dm³' }, hint: 'Watch the “glucose in the urine” box and the slider label.', why: 'The renal threshold is about 10 mmol/dm³. Above that the tubule cannot reabsorb all the glucose.' }
  ],
  mitosis: [
    { kind: 'order', marks: 3, prompt: 'Put the stages of the cell cycle in order, starting with interphase.',
      draft: { items: ['Interphase', 'Prophase', 'Metaphase', 'Anaphase', 'Telophase'] },
      hint: 'Press Play and watch the stage names.', why: 'Interphase, prophase, metaphase, anaphase, telophase (then cytokinesis).' },
    { kind: 'match', marks: 4, prompt: 'Match each stage to what happens in it.',
      draft: { pairs: [{ l: 'Prophase', r: 'Chromosomes condense and the nuclear envelope breaks down' }, { l: 'Metaphase', r: 'Chromosomes line up at the equator' }, { l: 'Anaphase', r: 'Sister chromatids are pulled to opposite poles' }, { l: 'Telophase', r: 'A nuclear envelope forms round each set of chromosomes' }] },
      hint: 'Stop the time line at each stage and read the description.', why: 'See the description for each stage in the lab.' },
    { kind: 'number', marks: 1, prompt: 'The model cell starts with 4 chromosomes. How many chromosomes are at each pole at the end of anaphase?',
      draft: { value: 4, tol: 0, unit: 'chromosomes' }, hint: 'In anaphase every sister chromatid becomes a chromosome.', why: 'Each of the 4 chromosomes splits into two chromatids, and each chromatid is now a chromosome. Each pole receives 4, the same as the parent cell.' }
  ],
  protein: [
    { kind: 'match', marks: 4, prompt: 'Match each level of protein structure to what holds it.',
      draft: { pairs: [{ l: 'Primary structure', r: 'Peptide bonds between amino acids' }, { l: 'Secondary structure', r: 'Hydrogen bonds between the backbone C=O and N–H groups' }, { l: 'Tertiary structure', r: 'Bonds between R groups, including disulfide bridges' }, { l: 'Quaternary structure', r: 'Two or more polypeptides joined together' }] },
      hint: 'Move the level slider and read “bonds holding this level”.', why: 'Each level is held by a different kind of bond or interaction.' },
    { kind: 'number', marks: 2, prompt: 'Keep the pH at 7 and heat the protein. At about what temperature does it begin to unfold?',
      draft: { value: 57, tol: 4, unit: '°C' }, hint: 'Raise the temperature slowly at the tertiary level and watch the shape.', why: 'In the model the bonds begin to break above about 55 °C. The temperature at which real proteins denature differs from protein to protein.' },
    { kind: 'mcq', marks: 1, prompt: 'What happens to a protein when it is denatured?',
      draft: { choices: ['The bonds holding its 3D shape break, but the amino acid sequence stays the same', 'The peptide bonds break and it turns into amino acids', 'The amino acid sequence changes', 'It makes new bonds and becomes more stable'], correct: 0 },
      hint: 'Check the primary structure when the temperature is very high.', why: 'Heat or extreme pH breaks the hydrogen, ionic and other bonds that hold the shape. The primary structure is unchanged, so the function is lost.' }
  ],
  efield: [
    { kind: 'number', marks: 2, prompt: 'Choose parallel plates with a potential difference of 1000 V and a separation of 4 cm. What is the field strength between the plates?',
      draft: { value: 25000, tol: 500, unit: 'N C⁻¹' }, hint: 'E = V ÷ d. Convert the separation to metres first. The Charge slider sets the potential difference: 4 gives 1000 V.', why: 'E = 1000 V ÷ 0.04 m = 25 000 V m⁻¹ = 25 000 N C⁻¹, the same everywhere between the plates.' },
    { kind: 'number', marks: 2, prompt: 'A single +4 nC point charge is in a vacuum. What is the field strength 3.0 cm from it? Use k = 8.99 × 10⁹ N m² C⁻².',
      draft: { value: 40000, tol: 600, unit: 'N C⁻¹' }, hint: 'E = kQ ÷ r². Change nC to C and cm to m first.', why: 'E = 8.99 × 10⁹ × 4 × 10⁻⁹ ÷ (0.030)² = 4.0 × 10⁴ N C⁻¹.' },
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences about field lines.',
      draft: { text: 'Field lines point [away from|towards] a positive charge and [towards|away from] a negative charge. Where the lines are closer together the field is [stronger|weaker].' },
      hint: 'Use one positive and one negative charge, and look at the arrows.', why: 'Field lines show the direction of the force on a small positive test charge, so they start on positive charges and end on negative ones. Closer lines mean a stronger field.' }
  ]
};
