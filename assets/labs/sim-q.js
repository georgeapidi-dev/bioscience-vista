/* Questions for the quick simulators (/simulations/play/?s=KEY) · BioScience Vista · by George Apidi
   Each key is a simulator key from data/sim_catalog.py. Questions use the kinds in site_assets/qtypes.js (plus mcq) and are drawn by
   site_assets/simq.js under the simulator. Fixed-rule marking, no AI. Practice, not a grade; answers are not saved.
   Numbers are worked out from each simulator's own model; a teacher should read them before they are relied on. */
window.SIMQ = {
  weight: [
    { kind: 'number', marks: 2, prompt: 'Set the mass to 60 kg and the place to the Moon. What is the weight?',
      draft: { value: 96, tol: 0.5, unit: 'N' }, hint: 'Weight = mass × gravitational field strength. Read g for the Moon in the working under the picture.', why: 'W = m × g = 60 kg × 1.6 N/kg = 96 N.' },
    { kind: 'match', marks: 4, prompt: 'Match each place to its gravitational field strength.',
      draft: { pairs: [{ l: 'Earth', r: '10 N/kg' }, { l: 'The Moon', r: '1.6 N/kg' }, { l: 'Mars', r: '3.7 N/kg' }, { l: 'Jupiter', r: '25 N/kg' }] },
      hint: 'Choose each place and read the N/kg in the working.', why: 'The pull of gravity on each kilogram is different on every planet or moon.' },
    { kind: 'mcq', marks: 1, prompt: 'An astronaut travels from Earth to the Moon. What happens to her mass and her weight?',
      draft: { choices: ['Her mass stays the same and her weight gets smaller', 'Her mass gets smaller and her weight stays the same', 'Both stay the same', 'Both get smaller'], correct: 0 },
      hint: 'Look at the balance (mass) and the newton meter (weight) as you change the place.', why: 'Mass is the amount of matter and does not change. Weight is the pull of gravity, which is smaller on the Moon.' }
  ],
  density: [
    { kind: 'number', marks: 2, prompt: 'Use the starting settings (mass 48 g, volume 80 cm³). What is the density of the block?',
      draft: { value: 0.6, tol: 0.01, unit: 'g/cm³' }, hint: 'Density = mass ÷ volume.', why: 'Density = 48 g ÷ 80 cm³ = 0.60 g/cm³. This is less than 1 g/cm³, so the block floats.' },
    { kind: 'classify', marks: 2, prompt: 'Work out the density of each block, then sort it. Water has a density of 1 g/cm³.',
      draft: { groups: ['Floats in water', 'Sinks in water'], items: [{ t: 'Mass 120 g, volume 40 cm³', g: 1 }, { t: 'Mass 30 g, volume 60 cm³', g: 0 }, { t: 'Mass 90 g, volume 100 cm³', g: 0 }, { t: 'Mass 150 g, volume 100 cm³', g: 1 }] },
      hint: 'Set each mass and volume in the simulator, or divide mass by volume.', why: 'Densities are 3.0, 0.5, 0.9 and 1.5 g/cm³. Less than 1 floats; more than 1 sinks.' },
    { kind: 'mcq', marks: 1, prompt: 'Block A has mass 200 g and volume 400 cm³. Block B has mass 20 g and volume 5 cm³. Which sinks in water?',
      draft: { choices: ['Only block B', 'Only block A', 'Both blocks', 'Neither block'], correct: 0 },
      hint: 'The heavier block does not always sink. Find each density.', why: 'Block A: 200 ÷ 400 = 0.5 g/cm³, so it floats. Block B: 20 ÷ 5 = 4 g/cm³, so it sinks. Density decides, not mass.' }
  ],
  cellsize: [
    { kind: 'number', marks: 2, prompt: 'Choose the cubes 0.5, 2 and 4 cm. What is the surface area to volume ratio of the 4 cm cube? Give the first number of the ratio (… : 1).',
      draft: { value: 1.5, tol: 0.05, unit: ': 1' }, hint: 'Surface area = 6 × side². Volume = side³. The ratio simplifies to 6 ÷ side.', why: 'SA = 6 × 16 = 96 cm². V = 64 cm³. The ratio is 96 ÷ 64 = 1.5 : 1.' },
    { kind: 'match', marks: 3, prompt: 'Match each cube to its surface area to volume ratio.',
      draft: { pairs: [{ l: '0.5 cm cube', r: '12 : 1' }, { l: '2 cm cube', r: '3 : 1' }, { l: '4 cm cube', r: '1.5 : 1' }] },
      hint: 'Read the SA:V label under each cube.', why: 'The ratio is 6 ÷ side length, so smaller cubes have larger ratios.' },
    { kind: 'cloze', marks: 2, prompt: 'Run the simulation and complete the sentence.',
      draft: { text: 'The larger the cube, the [smaller|larger] its surface area to volume ratio, so the [smaller|larger] the percentage the acid reaches in the same time.' },
      hint: 'Compare the graph lines for the small and the large cube.', why: 'A larger cube has less surface for its volume, so the acid takes longer to reach the middle. This limits how big a cell can be.' }
  ],
  hwsim: [
    { kind: 'number', marks: 2, prompt: 'The starting frequency of the allele a is q = 0.4. If the population is in Hardy–Weinberg equilibrium, what is the expected frequency of heterozygotes (2pq)?',
      draft: { value: 0.48, tol: 0.005, unit: '' }, hint: 'p + q = 1, so find p first.', why: 'p = 1 − 0.4 = 0.6. 2pq = 2 × 0.6 × 0.4 = 0.48. (p² = 0.36 and q² = 0.16.)' },
    { kind: 'mcq', marks: 1, prompt: 'Change the population size to Small (30) and run it several times. What do you see?',
      draft: { choices: ['The allele frequency changes by chance, and differently each time', 'The allele frequency never changes', 'The allele frequency always rises', 'The number of heterozygotes always equals 2pq'], correct: 0 },
      hint: 'Run the simulation more than once and compare the graphs.', why: 'In a small population chance alone changes the allele frequencies. This is genetic drift.' },
    { kind: 'cloze', marks: 3, prompt: 'Break one condition at a time and complete the sentences.',
      draft: { text: 'When aa individuals are selected against, the frequency of a [falls|rises|stays the same]. With inbreeding there are [fewer|more] heterozygotes than 2pq predicts, and the allele frequencies [hardly change|change quickly].' },
      hint: 'Read the sentence under the graph for each condition.', why: 'Selection removes a alleles. Inbreeding changes the genotype frequencies but not the allele frequencies.' }
  ],
  denature: [
    { kind: 'match', marks: 3, prompt: 'Match each cause or structure to what happens in the protein.',
      draft: { pairs: [{ l: 'High temperature', r: 'Hydrogen bonds break' }, { l: 'Extreme pH', r: 'Charges change and ionic bonds break' }, { l: 'Disulfide bridge', r: 'Covalent, so it survives' }] },
      hint: 'Use the key in the corner of the picture and read the text under it.', why: 'Heat breaks hydrogen bonds. Extreme pH changes the charges and breaks ionic bonds. A disulfide bridge is a covalent bond and is not broken by these changes.' },
    { kind: 'number', marks: 1, prompt: 'Raise the temperature at pH 7. Above about what temperature does the protein begin to unfold?',
      draft: { value: 45, tol: 3, unit: '°C' }, hint: 'Read the sentence under the graph as you raise the temperature.', why: 'Above about 45 °C hydrogen bonds begin to break and the chain unfolds.' },
    { kind: 'mcq', marks: 2, prompt: 'One enzyme is cooled to 20 °C and warmed back to 37 °C. Another is heated to 70 °C and cooled back to 37 °C. Which one works again?',
      draft: { choices: ['Only the cooled one, because cold slows an enzyme without damaging it', 'Only the heated one, because heat gives it more energy', 'Both, because the shape returns', 'Neither, because both are denatured'], correct: 0 },
      hint: 'Compare low temperature with high temperature in the sentence under the graph.', why: 'Cold only slows the molecules. Heat breaks bonds and changes the shape of the active site, and this is permanent.' }
  ],
  lockkey: [
    { kind: 'match', marks: 3, prompt: 'Match each enzyme to the substrate it can break down.',
      draft: { pairs: [{ l: 'Amylase', r: 'Starch (or glycogen)' }, { l: 'Lactase', r: 'Lactose' }, { l: 'Sucrase', r: 'Sucrose' }] },
      hint: 'Try each enzyme with each substrate and see whether it binds.', why: 'Each enzyme fits only substrates with a shape complementary to its active site.' },
    { kind: 'mcq', marks: 1, prompt: 'Why can lactase not break down sucrose?',
      draft: { choices: ['The shape of sucrose is not complementary to the active site of lactase', 'Sucrose is too large to enter the cell', 'Lactase has been denatured', 'Sucrose has no bonds to break'], correct: 0 },
      hint: 'Choose lactase and sucrose and watch whether the substrate can bind.', why: 'Enzymes are specific: only a substrate whose shape fits the active site can bind and form an enzyme–substrate complex.' },
    { kind: 'cloze', marks: 3, prompt: 'Change the temperature and add an inhibitor, then complete the sentences.',
      draft: { text: 'Heating an enzyme far above its optimum [changes the shape of the active site|makes more substrate fit], so the rate [falls|rises]. A competitive inhibitor [occupies the active site|attaches to the substrate].' },
      hint: 'Run at 70 °C, and then tick the inhibitor box.', why: 'Denaturation changes the active site so substrate no longer fits. A competitive inhibitor takes up active sites that substrate would use.' }
  ],
  polymer: [
    { kind: 'number', marks: 2, prompt: 'A polysaccharide is built from 8 glucose molecules by condensation. How many water molecules are released?',
      draft: { value: 7, tol: 0, unit: 'water molecules' }, hint: 'Set the number of monomers to 8 and read the result. How many bonds join 8 monomers in a chain?', why: 'A chain of n monomers has n − 1 bonds, and each condensation releases one water molecule. 8 − 1 = 7.' },
    { kind: 'match', marks: 3, prompt: 'Match each set of monomers to the polymer it makes.',
      draft: { pairs: [{ l: 'Nucleotides', r: 'Nucleic acid (DNA or RNA)' }, { l: 'Glucose', r: 'Polysaccharide (starch, glycogen or cellulose)' }, { l: 'Amino acids', r: 'Polypeptide' }] },
      hint: 'Use the “Monomers” list in the simulator.', why: 'Nucleotides make nucleic acids, glucose units make polysaccharides, and amino acids make polypeptides.' },
    { kind: 'mcq', marks: 1, prompt: 'Which statement about hydrolysis is correct?',
      draft: { choices: ['It uses one water molecule to break each bond between monomers', 'It releases one water molecule for each bond made', 'It joins monomers together to make a polymer', 'It does not need water'], correct: 0 },
      hint: 'Switch the reaction to hydrolysis and read the result.', why: 'Hydrolysis is the reverse of condensation: water is used to break each bond. Digestion is an example.' }
  ],
  fat: [
    { kind: 'classify', marks: 2, prompt: 'Sort each description into the type of fat it describes.',
      draft: { groups: ['Mostly saturated fat', 'Mostly unsaturated fat'], items: [{ t: 'Straight chains that pack closely together', g: 0 }, { t: 'Cis double bonds put kinks in the chains', g: 1 }, { t: 'Higher melting point, for example butter', g: 0 }, { t: 'Stays liquid when cooled, for example plant oils', g: 1 }] },
      hint: 'Run the simulation for each type and watch the packing as the sample cools.', why: 'Straight saturated chains pack tightly and solidify at a higher temperature. Kinked unsaturated chains cannot pack closely, so the fat stays liquid.' },
    { kind: 'mcq', marks: 1, prompt: 'What does making the fatty-acid chains longer do to the melting point?',
      draft: { choices: ['It raises the melting point', 'It lowers the melting point', 'It makes no difference', 'It makes the fat unsaturated'], correct: 0 },
      hint: 'Change the chain length and run the cooling again.', why: 'Longer chains have more attraction between molecules, so more energy is needed to melt them.' },
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences.',
      draft: { text: 'Saturated fatty acids are [straight|kinked], so they pack [closely|loosely] and the fat has a [higher|lower] melting point.' },
      hint: 'Look at the shape of the chains in the picture.', why: 'Saturated chains have no C=C double bonds, so they are straight, pack closely and melt at a higher temperature.' }
  ],
  seqdiv: [
    { kind: 'number', marks: 2, prompt: 'How many different sequences are possible for a stretch of DNA that is 5 bases long?',
      draft: { value: 1024, tol: 0, unit: 'sequences' }, hint: 'Each position can hold one of four bases: 4 × 4 × 4 × 4 × 4.', why: '4⁵ = 1 024.' },
    { kind: 'number', marks: 2, prompt: 'How many different sequences are possible for a stretch of DNA that is 10 bases long?',
      draft: { value: 1048576, tol: 0, unit: 'sequences' }, hint: 'The number of possible sequences is 4 to the power n.', why: '4¹⁰ = 1 048 576.' },
    { kind: 'mcq', marks: 1, prompt: 'One more base is added to a sequence. What happens to the number of possible sequences?',
      draft: { choices: ['It becomes 4 times larger', 'It becomes 4 larger', 'It doubles', 'It stays the same'], correct: 0 },
      hint: 'Grow the sequence by one base and compare the two numbers.', why: 'Each new position can hold any of four bases, so the total is multiplied by 4. That is why the number grows so fast.' }
  ],
  chargaff: [
    { kind: 'number', marks: 1, prompt: 'Choose double-stranded DNA with 30% adenine. What percentage is thymine?',
      draft: { value: 30, tol: 0, unit: '%' }, hint: 'In double-stranded DNA every A pairs with a T.', why: 'A pairs with T, so the amounts are equal: 30% thymine.' },
    { kind: 'number', marks: 2, prompt: 'In the same sample (30% adenine), what percentage is cytosine?',
      draft: { value: 20, tol: 0, unit: '%' }, hint: 'A + T = 60%. C equals G, so share what is left between them.', why: 'A + T = 60%, so C + G = 40%. C equals G, so cytosine is 20%.' },
    { kind: 'mcq', marks: 1, prompt: 'Choose single-stranded DNA. Why do the rules (A = T and C = G) not hold?',
      draft: { choices: ['There is no partner strand, so bases are not paired', 'Single-stranded DNA has no adenine', 'The bases change when the strands separate', 'It contains uracil'], correct: 0 },
      hint: 'Compare the two bar charts.', why: 'The rules come from base pairing between two strands. A single strand has no partner, so the amounts can differ.' }
  ],
  replication: [
    { kind: 'match', marks: 3, prompt: 'Match each generation to the bands you see after spinning the DNA.',
      draft: { pairs: [{ l: 'Start (all in heavy nitrogen)', r: 'One heavy band' }, { l: 'After one generation in light nitrogen', r: 'One band, in the middle (hybrid DNA)' }, { l: 'After two generations', r: 'A hybrid band and a light band' }] },
      hint: 'Test the semi-conservative model and step through each generation.', why: 'Each new molecule keeps one old (heavy) strand and gets one new (light) strand, so DNA is hybrid after one generation. After two, half the molecules are hybrid and half are light.' },
    { kind: 'mcq', marks: 1, prompt: 'After one generation, all the DNA was hybrid. Which model does this result rule out?',
      draft: { choices: ['The conservative model', 'The semi-conservative model', 'Both models', 'Neither model'], correct: 0 },
      hint: 'In the conservative model one molecule is all old and one is all new.', why: 'The conservative model predicts one heavy band and one light band after one generation, not a single hybrid band.' },
    { kind: 'mcq', marks: 1, prompt: 'After two generations, a hybrid band and a light band appeared. Which model does this rule out?',
      draft: { choices: ['The dispersive model', 'The semi-conservative model', 'The conservative model', 'No model'], correct: 0 },
      hint: 'The dispersive model predicts that every molecule becomes lighter little by little.', why: 'A dispersive model would give one band that gets lighter each time, not a separate light band. This leaves the semi-conservative model.' }
  ],
  hershey: [
    { kind: 'match', marks: 4, prompt: 'Match each part of the experiment to its job.',
      draft: { pairs: [{ l: 'Radioactive phosphorus-32', r: 'Labels the DNA' }, { l: 'Radioactive sulfur-35', r: 'Labels the protein coat' }, { l: 'The blender', r: 'Shakes the empty coats off the bacteria' }, { l: 'The centrifuge', r: 'Spins the heavy bacteria into a pellet' }] },
      hint: 'Read the description above the simulator.', why: 'Phosphorus is in DNA and sulfur is in protein, so each label marks one part of the phage.' },
    { kind: 'mcq', marks: 1, prompt: 'In the run with radioactive sulfur-35, where is most of the radioactivity at the end?',
      draft: { choices: ['In the liquid, with the empty coats', 'In the pellet, inside the bacteria', 'Evenly in both', 'Nowhere'], correct: 0 },
      hint: 'Run the sulfur label and read the result.', why: 'The protein coats stayed outside the bacteria and were shaken off, so the sulfur-35 is in the liquid.' },
    { kind: 'mcq', marks: 2, prompt: 'What did the results show?',
      draft: { choices: ['DNA, not protein, is the genetic material, because the labelled DNA entered the bacteria', 'Protein is the genetic material, because it stayed outside', 'Both DNA and protein enter the bacteria', 'Bacteria make no new phages'], correct: 0 },
      hint: 'Run both labels and compare the results.', why: 'Only material that enters the bacteria can carry the genetic information. The phosphorus-32 (DNA) entered and new phages were made.' }
  ],
  gel: [
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences about gel electrophoresis.',
      draft: { text: 'DNA is [negatively|positively] charged, so it moves towards the [positive|negative] electrode. [Smaller|Larger] fragments move through the gel faster and travel further.' },
      hint: 'Read the description above the simulator and watch the bands move.', why: 'DNA is negatively charged and moves to the positive electrode. Small fragments slip through the gel more easily.' },
    { kind: 'mcq', marks: 1, prompt: 'One band is 2 cm from the well and another is 6 cm from the well. Which fragment is larger?',
      draft: { choices: ['The one 2 cm from the well', 'The one 6 cm from the well', 'They are the same size', 'You cannot tell'], correct: 0 },
      hint: 'Which fragment moved less?', why: 'Larger fragments move more slowly, so they stay closer to the well.' },
    { kind: 'mcq', marks: 2, prompt: 'When does a sample match the crime-scene sample?',
      draft: { choices: ['Every band is in the same place in both lanes', 'At least one band is in the same place', 'The sample has the most bands', 'The bands are closest to the well'], correct: 0 },
      hint: 'Compare lanes 2 and 3 with lane 4.', why: 'A match needs every band in the same place. One shared band is not enough.' }
  ],
  microscope: [
    { kind: 'number', marks: 2, prompt: 'Use the ×15 eyepiece and the ×40 objective. What is the total magnification?',
      draft: { value: 600, tol: 0, unit: '×' }, hint: 'Total magnification = eyepiece × objective.', why: '15 × 40 = ×600.' },
    { kind: 'number', marks: 2, prompt: 'A cell has an image 4 mm long at ×400. How long is the real cell? Give the answer in µm.',
      draft: { value: 10, tol: 0.2, unit: 'µm' }, hint: 'Size = image size ÷ magnification. Change 4 mm to µm first.', why: '4 mm = 4 000 µm. 4 000 ÷ 400 = 10 µm.' },
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences about higher magnification.',
      draft: { text: 'At higher magnification the image is [bigger|smaller], the field of view is [smaller|larger] and you see [fewer|more] cells.' },
      hint: 'Switch from the ×4 to the ×40 objective and compare.', why: 'Higher magnification enlarges the image but shows a smaller part of the specimen, so fewer cells fit in view.' }
  ],
  osmosis: [
    { kind: 'mcq', marks: 1, prompt: 'Put a red blood cell in pure water (0 mol dm⁻³). What happens?',
      draft: { choices: ['Water enters and the cell swells and bursts', 'Water leaves and the cell shrinks', 'Nothing happens', 'The cell becomes turgid'], correct: 0 },
      hint: 'Set the concentration to 0, choose the red blood cell and press Run.', why: 'Water moves into the cell by osmosis. An animal cell has no wall, so the membrane bursts (haemolysis).' },
    { kind: 'match', marks: 3, prompt: 'Match each situation to what happens to the cell.',
      draft: { pairs: [{ l: 'Red blood cell in pure water', r: 'Swells and bursts' }, { l: 'Plant cell in a very dilute solution', r: 'Becomes turgid' }, { l: 'Plant cell in a strong solution', r: 'Becomes plasmolysed' }] },
      hint: 'Try both cell types at different concentrations and read the “State” box.', why: 'A cell wall stops a plant cell bursting, so it becomes turgid. In a strong solution the cell loses water and the membrane pulls away from the wall.' },
    { kind: 'cloze', marks: 2, prompt: 'Complete the sentence about osmosis.',
      draft: { text: 'Water moves from a region of [higher|lower] water potential to a region of [lower|higher] water potential, through a [partially permeable|fully permeable] membrane.' },
      hint: 'Water moves towards the more concentrated solution.', why: 'Osmosis is the net movement of water across a partially permeable membrane from higher to lower water potential.' }
  ],
  waterhb: [
    { kind: 'match', marks: 3, prompt: 'Match each state of water to its hydrogen bonding.',
      draft: { pairs: [{ l: 'Ice', r: 'Four hydrogen bonds per molecule in an open lattice' }, { l: 'Liquid water', r: 'Bonds keep breaking and re-forming' }, { l: 'Water vapour', r: 'Molecules far apart with almost no hydrogen bonds' }] },
      hint: 'Change the temperature and read the “state” label.', why: 'Hydrogen bonds are fixed in ice, break and re-form in liquid, and are almost absent in vapour.' },
    { kind: 'number', marks: 1, prompt: 'Above what temperature does the simulator show water as a vapour?',
      draft: { value: 100, tol: 0.5, unit: '°C' }, hint: 'Raise the temperature slowly and watch the state change.', why: 'Water boils at 100 °C. Above that it is a vapour.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does ice float on liquid water?',
      draft: { choices: ['Hydrogen bonds hold ice in an open lattice, so it is less dense than liquid water', 'Ice contains less water than liquid does', 'Ice is warmer than the liquid', 'Hydrogen bonds are absent in ice'], correct: 0 },
      hint: 'Check the “Density” reading for ice and for liquid water.', why: 'In ice each molecule makes four hydrogen bonds in an open lattice, which spaces the molecules further apart than in liquid water.' }
  ],
  basepair: [
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences about DNA replication.',
      draft: { text: 'Helicase breaks the [hydrogen bonds between the bases|covalent bonds in the backbone]. DNA polymerase builds the new strand in the [5′ to 3′|3′ to 5′] direction, pairing A with [T|U|G] and C with [G|A|T].' },
      hint: 'Read the description above the simulator.', why: 'Helicase breaks hydrogen bonds. DNA polymerase adds nucleotides in the 5′ to 3′ direction. A pairs with T and C with G.' },
    { kind: 'mcq', marks: 1, prompt: 'Each new DNA molecule has one old strand and one new strand. What is this called?',
      draft: { choices: ['Semi-conservative replication', 'Conservative replication', 'Dispersive replication', 'Transcription'], correct: 0 },
      hint: 'The old strand is kept as a template.', why: 'Each molecule conserves half of the original DNA, so replication is semi-conservative.' },
    { kind: 'mcq', marks: 2, prompt: 'Turn proofreading off. What happens?',
      draft: { choices: ['Mismatched bases stay in the new strand and become mutations', 'Replication stops', 'Fewer bases are copied', 'Nothing changes'], correct: 0 },
      hint: 'Run it with proofreading on and then off, and compare the number of mismatches.', why: 'Without proofreading, DNA polymerase does not correct its mistakes, so mismatches stay and become mutations.' }
  ],
  phscale: [
    { kind: 'number', marks: 2, prompt: 'Choose hydrochloric acid at a concentration of 10⁻³ mol/dm³ (set the slider to −3). What is the pH?',
      draft: { value: 3, tol: 0.05, unit: '' }, hint: 'Hydrochloric acid is a strong acid, so it is fully ionised. pH = −log₁₀[H⁺].', why: '[H⁺] = 10⁻³ mol/dm³, so pH = 3.' },
    { kind: 'number', marks: 2, prompt: 'Choose ethanoic acid at 10⁻¹ mol/dm³ (slider −1). What is the pH?',
      draft: { value: 2.88, tol: 0.05, unit: '' }, hint: 'Read the pH shown under the pH scale.', why: 'Ethanoic acid is a weak acid, so only about 1.3% of it is ionised. [H⁺] is about 1.3 × 10⁻³ mol/dm³, so the pH is 2.88, not 1.' },
    { kind: 'cloze', marks: 3, prompt: 'Compare hydrochloric acid with ethanoic acid at the same concentration, then complete the sentences.',
      draft: { text: 'A strong acid is [fully|partly] ionised. A weak acid has a [higher|lower] pH than a strong acid of the same concentration, because it is only [partly|fully] ionised.' },
      hint: 'Look at the “ionised” percentage in the working.', why: 'A strong acid ionises completely. A weak acid ionises only partly, so there are fewer H⁺ ions and the pH is higher.' }
  ],
  gaslaws: [
    { kind: 'number', marks: 2, prompt: 'Keep 30 particles and a volume of 3 dm³, and set the temperature to 600 K. What is the pressure?',
      draft: { value: 200, tol: 2, unit: 'kPa' }, hint: 'At 300 K the pressure is about 100 kPa. What happens to the pressure when the temperature in kelvin doubles?', why: 'p is proportional to T at constant volume, so doubling the temperature from 300 K to 600 K doubles the pressure from 100 kPa to about 200 kPa.' },
    { kind: 'classify', marks: 2, prompt: 'Sort each change by its effect on the pressure. The other conditions stay the same.',
      draft: { groups: ['Pressure rises', 'Pressure falls'], items: [{ t: 'The volume gets smaller', g: 0 }, { t: 'The temperature goes up', g: 0 }, { t: 'More particles are added', g: 0 }, { t: 'The volume gets bigger', g: 1 }] },
      hint: 'Change one slider at a time and read the pressure.', why: 'p ∝ T, p ∝ n and p ∝ 1/V. A smaller volume means more collisions with each part of the wall.' },
    { kind: 'mcq', marks: 1, prompt: 'Why must the temperature be in kelvin in the equation pV = nRT?',
      draft: { choices: ['The kelvin scale starts at absolute zero, so pressure is proportional to temperature in kelvin', 'Kelvin degrees are bigger than Celsius degrees', 'Celsius cannot be used with a computer', 'Gases only exist above 0 K'], correct: 0 },
      hint: 'Think about what 0 K means.', why: 'At 0 K particles have almost no energy. Pressure is proportional to the kelvin temperature, but not to the Celsius temperature.' }
  ],
  displace: [
    { kind: 'number', marks: 2, prompt: 'Choose the stone and start with 50 mL of water. What is the volume of water in the cylinder after the stone is slid in?',
      draft: { value: 72, tol: 0.5, unit: 'mL' }, hint: 'Switch the view to “After” and read the end volume.', why: 'The stone has a volume of 22 cm³, so the water rises from 50 mL to 72 mL.' },
    { kind: 'match', marks: 4, prompt: 'Match each object to its volume, found by displacement.',
      draft: { pairs: [{ l: 'Marble', r: '6 cm³' }, { l: 'Pebble', r: '12 cm³' }, { l: 'Stone', r: '22 cm³' }, { l: 'Metal key', r: '3 cm³' }] },
      hint: 'Choose each object and work out end volume − start volume.', why: 'Volume = end volume − start volume.' },
    { kind: 'mcq', marks: 1, prompt: 'Why does the water level rise when an object is slid in?',
      draft: { choices: ['The object pushes aside a volume of water equal to its own volume', 'The object is heavier than the water', 'The object adds water to the cylinder', 'The object absorbs air'], correct: 0 },
      hint: 'Compare the start and end volumes.', why: 'The object takes up space, so it pushes water up by its own volume. 1 mL = 1 cm³.' }
  ],
  watermass: [
    { kind: 'number', marks: 2, prompt: 'Press TARE with the empty cylinder, then add 40 cm³ of water. What does the balance read, to the nearest gram?',
      draft: { value: 40, tol: 0.5, unit: 'g' }, hint: 'Water has a density of about 1 g/cm³. Press Run to take a reading.', why: 'The density of water is 1 g/cm³, so 40 cm³ has a mass of about 40 g.' },
    { kind: 'number', marks: 2, prompt: 'Now forget to press TARE and add no water at all (0 cm³). What does the balance read?',
      draft: { value: 64.3, tol: 0.5, unit: 'g' }, hint: 'Choose “I forgot to press TARE” and read the balance.', why: 'Without TARE the balance also weighs the empty cylinder, which is 64.3 g.' },
    { kind: 'mcq', marks: 1, prompt: 'What does pressing TARE with the empty cylinder do?',
      draft: { choices: ['It sets the balance to zero so that only the water is measured', 'It weighs the water twice', 'It makes the balance more accurate', 'It removes the water'], correct: 0 },
      hint: 'Compare the readings with and without TARE.', why: 'TARE subtracts the mass of the cylinder so the reading is the mass of the water alone.' }
  ],
  heating: [
    { kind: 'number', marks: 1, prompt: 'Heat pure ice. What is the temperature after 4 minutes?',
      draft: { value: 0, tol: 0.5, unit: '°C' }, hint: 'Set the time to 4 minutes and read the temperature.', why: 'At 4 minutes the ice is melting, and the temperature stays at 0 °C.' },
    { kind: 'number', marks: 2, prompt: 'Choose salt water (ice from sea water). What is its temperature after 14 minutes?',
      draft: { value: 102.5, tol: 0.5, unit: '°C' }, hint: 'Set the time to 14 minutes with the salt water.', why: 'Salt water boils a little above 100 °C, here at about 102.5 °C.' },
    { kind: 'mcq', marks: 2, prompt: 'Why is the pure water curve flat while the ice melts?',
      draft: { choices: ['The heat pulls the particles apart instead of making them hotter', 'The heater is switched off', 'The ice is too cold to take in heat', 'The water has finished boiling'], correct: 0 },
      hint: 'Read the sentence under the graph for the flat parts.', why: 'During a change of state the heat energy is used to overcome the forces between particles, so the temperature does not rise. A pure substance melts and boils at one fixed temperature.' }
  ],
  states: [
    { kind: 'match', marks: 3, prompt: 'Match each temperature of water to what the particles are doing.',
      draft: { pairs: [{ l: '−10 °C', r: 'Packed tightly in neat rows' }, { l: '50 °C', r: 'Jumbled, sliding past each other' }, { l: '110 °C', r: 'Far apart and moving fast in all directions' }] },
      hint: 'Move the temperature slider and watch the particles.', why: 'Solid, liquid and gas differ in how the particles are arranged and how they move.' },
    { kind: 'number', marks: 1, prompt: 'How many particles are shown in the model at any temperature?',
      draft: { value: 24, tol: 0, unit: 'particles' }, hint: 'Read the label under the picture.', why: 'There are always 24 particles. They stay the same size, and only their arrangement and movement change.' },
    { kind: 'mcq', marks: 2, prompt: 'At exactly 0 °C the simulator says “changing state”. What does this mean?',
      draft: { choices: ['The temperature stays at 0 °C until all the ice has melted', 'The water is a gas', 'The particles are all the same size', 'The ice is getting colder'], correct: 0 },
      hint: 'Read the sentence under the picture at 0 °C.', why: 'While the substance changes state, the temperature stays the same until all of it has changed.' }
  ],
  syringe: [
    { kind: 'mcq', marks: 1, prompt: 'A sealed syringe contains 20 cm³ of water. You push the plunger as hard as you can. What happens to the volume?',
      draft: { choices: ['It stays at 20 cm³, because the water particles are already touching', 'It gets smaller, because the particles shrink', 'It gets bigger', 'It becomes a gas'], correct: 0 },
      hint: 'Fill the syringe with water and push.', why: 'The particles in a liquid are touching, so there is no space left to squash them into.' },
    { kind: 'mcq', marks: 1, prompt: 'Air in the sealed syringe is squashed by the plunger. What happens to the air particles?',
      draft: { choices: ['They move closer together but stay the same size', 'They get smaller', 'Some of them disappear', 'They stop moving'], correct: 0 },
      hint: 'Fill the syringe with air and push.', why: 'There are big gaps between gas particles, so only the gaps shrink. The particles stay the same size, and there are still 24 of them.' },
    { kind: 'cloze', marks: 2, prompt: 'Complete the sentences.',
      draft: { text: 'A gas can be squashed because there are [big gaps between the particles|no gaps between the particles]. A liquid cannot be squashed because its particles are [touching|far apart].' },
      hint: 'Compare the two fills.', why: 'Gases have large spaces between particles. Liquid particles already touch.' }
  ],
  cylinder: [
    { kind: 'match', marks: 3, prompt: 'Match each eye position to your reading of the volume.',
      draft: { pairs: [{ l: 'Level with the water', r: 'Correct reading' }, { l: 'Above the water, looking down', r: 'Reading too big' }, { l: 'Below the water, looking up', r: 'Reading too small' }] },
      hint: 'Change where your eye is and compare your reading with the true volume.', why: 'Looking from above or below makes your line of sight cross the scale in the wrong place.' },
    { kind: 'mcq', marks: 1, prompt: 'Where on the water surface do you read the scale?',
      draft: { choices: ['The bottom of the meniscus (the curve)', 'The top of the meniscus', 'The edge of the cylinder', 'The top of the cylinder'], correct: 0 },
      hint: 'Read the sentence under the picture when your eye is level.', why: 'The correct reading is taken with your eye level with the bottom of the meniscus.' },
    { kind: 'mcq', marks: 2, prompt: 'Looking down from above the cylinder, your reading is too big. Why?',
      draft: { choices: ['Your line of sight crosses the scale higher up than the meniscus', 'The water has expanded', 'The cylinder is too narrow', 'The scale is printed wrongly'], correct: 0 },
      hint: 'Choose “above the water” and read the explanation.', why: 'Looking down, the line of sight crosses the scale higher up, so you read too much. Bend down until your eye is level.' }
  ],
  atom: [
    { kind: 'number', marks: 1, prompt: 'Build an atom with 11 protons and 12 neutrons. What is its mass number?',
      draft: { value: 23, tol: 0, unit: '' }, hint: 'Read the number at the top left of the element box.', why: 'Mass number = protons + neutrons = 11 + 12 = 23. The element is sodium, Na-23.' },
    { kind: 'mcq', marks: 2, prompt: 'Set protons to 9 and neutrons to 10, then give the atom 10 electrons. What have you made?',
      draft: { choices: ['A fluoride ion with a 1− charge and a full outer shell', 'A neon atom', 'A fluorine atom with no charge', 'A different isotope of fluorine'], correct: 0 },
      hint: 'Compare the number of electrons with the number of protons.', why: 'The proton number decides the element, so it is still fluorine. One extra electron gives a charge of 1−, and the electron arrangement 2,8 is a full outer shell.' },
    { kind: 'cloze', marks: 3, prompt: 'Complete the sentences.',
      draft: { text: 'Changing the number of neutrons makes a different [isotope|element|ion]. Changing the number of electrons makes an [ion|isotope|element]. The number of protons decides the [element|isotope|charge].' },
      hint: 'Change one slider at a time and read the title in the working.', why: 'Protons decide the element. Neutrons change the mass number (an isotope). Electrons change the charge (an ion).' }
  ],
  trends: [
    { kind: 'number', marks: 1, prompt: 'Choose atomic (covalent) radius and highlight sodium (atomic number 11). What is its radius?',
      draft: { value: 160, tol: 1, unit: 'pm' }, hint: 'Read the value for the highlighted element in the working.', why: 'Sodium has a radius of 160 pm.' },
    { kind: 'order', marks: 2, prompt: 'Order these Group 1 metals from the highest to the lowest first ionisation energy.',
      draft: { items: ['Lithium', 'Sodium', 'Potassium'] }, hint: 'Choose first ionisation energy and highlight each metal in turn.', why: 'Ionisation energy falls down a group. The outer electron is further from the nucleus and there is more shielding.' },
    { kind: 'mcq', marks: 1, prompt: 'Which of these elements has the highest electronegativity?',
      draft: { choices: ['Fluorine', 'Oxygen', 'Chlorine', 'Sodium'], correct: 0 },
      hint: 'Choose electronegativity and look at the graph.', why: 'Electronegativity rises across a period and falls down a group, so fluorine, at the top right, has the highest (4.0).' }
  ],
  solubility: [
    { kind: 'number', marks: 2, prompt: 'Choose salt at 20 °C. What is the most salt that can dissolve in 100 g of water?',
      draft: { value: 36, tol: 0.5, unit: 'g' }, hint: 'Add plenty of spoons and read the working.', why: 'At 20 °C, at most 36.0 g of salt dissolves in 100 g of water.' },
    { kind: 'number', marks: 2, prompt: 'Add 10 spoons (50 g) of salt at 20 °C. How many grams stay undissolved at the bottom?',
      draft: { value: 14, tol: 0.5, unit: 'g' }, hint: 'Undissolved = amount added − amount that can dissolve.', why: '50 g − 36 g = 14 g. The solution is saturated.' },
    { kind: 'mcq', marks: 1, prompt: 'You dissolve 20 g of sugar completely in 100 g of water. What is the mass of the solution?',
      draft: { choices: ['120 g, because no mass is lost when a solid dissolves', 'Less than 120 g, because the sugar disappears', '100 g, because the sugar is inside the water particles', 'More than 120 g'], correct: 0 },
      hint: 'Read the mass check in the working.', why: 'Mass is conserved. The sugar particles spread out between the water particles, so the mass is 100 g + 20 g = 120 g.' }
  ],
  drain: [
    { kind: 'mcq', marks: 2, prompt: 'Draining 40 cm³ takes about 43 s and 20 cm³ takes about 33 s. Is the time directly proportional to the volume?',
      draft: { choices: ['No, because doubling the volume does not double the time', 'Yes, because more water always takes twice as long', 'Yes, because the tap is fully open', 'It cannot be said'], correct: 0 },
      hint: 'Press Run for 20 cm³ and for 40 cm³ and compare the times.', why: 'Doubling the volume from 20 cm³ to 40 cm³ raises the time from about 33 s to about 44 s, not to 65 s. The relationship is not a straight line through zero.' },
    { kind: 'number', marks: 2, prompt: 'Set 20 cm³ and press Run several times. What is the mean draining time, to the nearest second? Leave out any anomalous trial.',
      draft: { value: 32.5, tol: 2.5, unit: 's' }, hint: 'Add up the sensible trials and divide by how many there are.', why: 'The mean is about 33 s. A trial far from the others is anomalous and is repeated.' },
    { kind: 'mcq', marks: 1, prompt: 'One trial is far from the others. What should you do?',
      draft: { choices: ['Repeat that trial and leave the anomalous result out of the mean', 'Include it, because every result must be used', 'Change the volume', 'Stop and give up'], correct: 0 },
      hint: 'Read the note the simulator shows for such a trial.', why: 'An anomalous result is probably an error, such as stopping the stopwatch late, so repeat it and do not include it in the mean.' }
  ],
  ferment: [
    { kind: 'mcq', marks: 1, prompt: 'Add glucose and run the flask at 15, 35, 50 and 70 °C. Which temperature gives the most gas?',
      draft: { choices: ['35 °C', '15 °C', '50 °C', '70 °C'], correct: 0 },
      hint: 'Read the rate in the readout, or the volume at the end.', why: 'The rate peaks at about 35 °C, the optimum for the enzymes in this model.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does the flask with no sugar (the control) give almost no gas?',
      draft: { choices: ['The yeast has no respiratory substrate', 'The yeast is too hot', 'The yeast is not alive', 'Carbon dioxide cannot form'], correct: 0 },
      hint: 'Run it with no sugar and read the note.', why: 'Without glucose, the yeast has nothing to respire, so almost no carbon dioxide is made. This shows that the sugar causes the gas.' },
    { kind: 'order', marks: 3, prompt: 'Order these temperatures from the most to the least gas produced.',
      draft: { items: ['35 °C', '20 °C', '50 °C', '70 °C'] }, hint: 'Look at the rate at each temperature. Cold is slow; hot denatures the enzymes.', why: 'The optimum is 35 °C. At 20 °C the enzymes are slow. At 50 °C they are denaturing. At 70 °C they have been destroyed and little or no gas forms.' }
  ],
  transpire: [
    { kind: 'number', marks: 1, prompt: 'Bright light, 20 °C, still air and low humidity. What is the uptake rate?',
      draft: { value: 132, tol: 2, unit: 'mm per min' }, hint: 'Press Run and read the uptake rate.', why: 'These are the standard conditions: the rate is 132 mm per minute.' },
    { kind: 'number', marks: 2, prompt: 'Keep everything the same but turn the fan on. What is the uptake rate now?',
      draft: { value: 224, tol: 3, unit: 'mm per min' }, hint: 'Compare the new rate with the one in still air.', why: 'Wind removes humid air near the stomata, so the gradient is steeper. The rate rises 1.7 times, to about 224 mm per minute.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does a plastic bag over the shoot (high humidity) slow transpiration?',
      draft: { choices: ['The water vapour gradient between the leaf and the air is shallow', 'The stomata close in the bag', 'The xylem is blocked', 'The shoot has no water left'], correct: 0 },
      hint: 'Think about diffusion of water vapour from the leaf to the air.', why: 'Water vapour diffuses down a gradient. In humid air there is little difference between inside and outside the leaf, so diffusion is slow.' }
  ],
  bonding: [
    { kind: 'number', marks: 1, prompt: 'Choose carbon (C) and oxygen (O). What is the difference in electronegativity?',
      draft: { value: 0.8, tol: 0.05, unit: '' }, hint: 'Read the difference in the working.', why: '3.4 − 2.6 = 0.8, which makes a polar covalent bond.' },
    { kind: 'classify', marks: 4, prompt: 'Sort each pair of elements by the type of bond between them.',
      draft: { groups: ['Ionic', 'Polar covalent', 'Non-polar covalent', 'Metallic'], items: [{ t: 'Na–Cl', g: 0 }, { t: 'H–Cl', g: 1 }, { t: 'Cl–Cl', g: 2 }, { t: 'Fe–Cu', g: 3 }] },
      hint: 'Choose each pair and read the type.', why: 'The difference for Na–Cl is 2.3 (ionic). The difference for H–Cl is 1.0 (polar covalent). Cl–Cl has a difference of 0, and Fe–Cu is two metals.' },
    { kind: 'mcq', marks: 2, prompt: 'Aluminium and chlorine have an electronegativity difference of 1.6. What does the simulator say about the Al–Cl bond?',
      draft: { choices: ['Ionic with some covalent character', 'Purely ionic', 'Metallic', 'Non-polar covalent'], correct: 0 },
      hint: 'Choose Al and Cl.', why: 'Between a metal and a non-metal, a difference of 1.5 to 1.8 gives an ionic bond with some covalent character. Bonding is a continuum.' }
  ],
  flame: [
    { kind: 'match', marks: 4, prompt: 'Match each metal ion to its flame colour.',
      draft: { pairs: [{ l: 'Lithium (Li⁺)', r: 'Crimson red' }, { l: 'Potassium (K⁺)', r: 'Lilac' }, { l: 'Barium (Ba²⁺)', r: 'Pale (apple) green' }, { l: 'Copper (Cu²⁺)', r: 'Blue-green' }] },
      hint: 'Choose each ion and look at the flame.', why: 'Each metal gives its own colour because it emits light of particular wavelengths.' },
    { kind: 'number', marks: 1, prompt: 'Sodium gives a yellow-orange flame. What is the wavelength of its strongest line?',
      draft: { value: 589, tol: 1, unit: 'nm' }, hint: 'Choose sodium and read the working.', why: 'The strongest line of sodium is at about 589 nm.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does each metal ion give a different colour?',
      draft: { choices: ['Excited electrons fall back and emit light of particular energies', 'The metals burn with different gases', 'The flame is heated to different temperatures', 'The wire loop changes colour'], correct: 0 },
      hint: 'Think about electrons and energy levels.', why: 'Heat excites electrons to higher energy levels. When they fall back they emit light of particular wavelengths, which is called emission.' }
  ],
  profile: [
    { kind: 'number', marks: 2, prompt: 'Set ΔH = −100 kJ/mol and Ea = 120 kJ/mol, with no catalyst. What is the activation energy of the reverse reaction?',
      draft: { value: 220, tol: 0, unit: 'kJ/mol' }, hint: 'The reverse reaction starts from the products.', why: 'Reverse Ea = Ea − ΔH = 120 − (−100) = 220 kJ/mol.' },
    { kind: 'number', marks: 2, prompt: 'Now set ΔH = +60 kJ/mol and Ea = 150 kJ/mol. What is the activation energy of the reverse reaction?',
      draft: { value: 90, tol: 0, unit: 'kJ/mol' }, hint: 'Use the same rule.', why: '150 − 60 = 90 kJ/mol. The reaction is endothermic.' },
    { kind: 'mcq', marks: 2, prompt: 'What does adding a catalyst change?',
      draft: { choices: ['It lowers the activation energy but leaves ΔH unchanged', 'It lowers ΔH', 'It raises the activation energy', 'It makes the reaction endothermic'], correct: 0 },
      hint: 'Switch the catalyst on and compare the two curves.', why: 'The catalyst provides an alternative route with a lower activation energy. The energy of the reactants and products is the same, so ΔH does not change.' }
  ],
  droptest: [
    { kind: 'match', marks: 3, prompt: 'Run the drying time to the end, then match each drop to what it leaves behind.',
      draft: { pairs: [{ l: 'A, distilled water', r: 'No residue' }, { l: 'B, tap water', r: 'A faint ring of minerals' }, { l: 'C, salt water', r: 'A white crust of salt' }] },
      hint: 'Set the drying time to 12 minutes or more.', why: 'Dissolved solids cannot evaporate, so they stay behind. Pure water leaves nothing.' },
    { kind: 'number', marks: 1, prompt: 'After about how many minutes are the drops fully dry?',
      draft: { value: 12, tol: 0, unit: 'min' }, hint: 'Move the slider until the message says Dry.', why: 'The drops are dry after about 12 minutes.' },
    { kind: 'mcq', marks: 1, prompt: 'Why does distilled water leave no mark?',
      draft: { choices: ['It has no dissolved solids to leave behind', 'It evaporates faster', 'It is colder', 'It soaks into the tile'], correct: 0 },
      hint: 'Compare drop A with drops B and C.', why: 'Pure water has nothing dissolved in it, so there is no residue when it evaporates.' }
  ],
  waterpot: [
    { kind: 'mcq', marks: 2, prompt: 'A potato cylinder is placed in pure water (0 mol dm⁻³ sucrose). What happens to its mass?',
      draft: { choices: ['It gains mass, because water enters the cells', 'It loses mass', 'It stays the same', 'It dissolves'], correct: 0 },
      hint: 'Set the sucrose to 0 and press Run.', why: 'The solution has a higher water potential than the cells, so water enters by osmosis. The cells become turgid.' },
    { kind: 'mcq', marks: 2, prompt: 'The potato is placed in 0.8 mol dm⁻³ sucrose. What happens to the cells?',
      draft: { choices: ['They lose water, the mass falls and the cells plasmolyse', 'They gain water and burst', 'Nothing happens', 'They become turgid'], correct: 0 },
      hint: 'Set the sucrose to 0.8 and press Run.', why: 'The solution has a lower water potential than the cells, so water leaves and the tissue loses mass.' },
    { kind: 'number', marks: 2, prompt: 'Run 0, 0.2, 0.4 and 0.6 mol dm⁻³ and find where the mass change crosses zero. What is the isotonic concentration, to one decimal place?',
      draft: { value: 0.3, tol: 0.1, unit: 'mol dm⁻³' }, hint: 'Look for the concentration where the potato neither gains nor loses mass.', why: 'The line crosses zero at about 0.3 mol dm⁻³, where the water potential of the cells equals that of the solution.' }
  ],
  spirometer: [
    { kind: 'number', marks: 2, prompt: 'Choose an average adult at rest. Calculate the ventilation rate (tidal volume × breaths per minute).',
      draft: { value: 6, tol: 0.1, unit: 'dm³ per min' }, hint: 'Read the tidal volume and the breathing rate.', why: '0.5 dm³ × 12 breaths per minute = 6.0 dm³ per minute.' },
    { kind: 'number', marks: 2, prompt: 'Choose hard exercise for an average adult. What is the ventilation rate?',
      draft: { value: 104, tol: 1, unit: 'dm³ per min' }, hint: 'Both tidal volume and breathing rate change.', why: '2.6 dm³ × 40 breaths per minute = 104 dm³ per minute.' },
    { kind: 'number', marks: 1, prompt: 'What is the vital capacity of the trained athlete?',
      draft: { value: 5.6, tol: 0.1, unit: 'dm³' }, hint: 'Choose the trained athlete and read the working.', why: 'The athlete has a vital capacity of 5.6 dm³, compared with 4.6 dm³ for an average adult.' }
  ],
  codon: [
    { kind: 'number', marks: 1, prompt: 'Use the default DNA sequence with no mutation. How many amino acids are in the protein before the stop codon?',
      draft: { value: 6, tol: 0, unit: 'amino acids' }, hint: 'Count the codons before STOP. Each codon has 3 bases.', why: 'ATG TTC GGA CAA TGG AAA is followed by TAA (STOP), so the chain has 6 amino acids: M, F, G, Q, W and K.' },
    { kind: 'mcq', marks: 2, prompt: 'Change base 6 (the C in TTC) to T. What kind of mutation is this?',
      draft: { choices: ['A silent mutation, because TTT still codes for the same amino acid', 'A missense mutation, because the amino acid changes', 'A nonsense mutation, because a stop codon appears', 'No mutation, because the base is the same'], correct: 0 },
      hint: 'Compare the protein before and after the mutation.', why: 'TTC and TTT both code for phenylalanine. The genetic code is degenerate, so the protein is unchanged.' },
    { kind: 'classify', marks: 4, prompt: 'Sort each mutation by its effect on the protein.',
      draft: { groups: ['Silent', 'Missense'], items: [{ t: 'Base 6 changed to T', g: 0 }, { t: 'Base 9 changed to G', g: 0 }, { t: 'Base 4 changed to A', g: 1 }, { t: 'Base 13 changed to A', g: 1 }] },
      hint: 'Make each change and compare the amino acids.', why: 'Base 6 to T gives TTT (F) and base 9 to G gives GGG (G), both unchanged. Base 4 to A gives ATC (I) instead of TTC (F). Base 13 to A gives AGG (R) instead of TGG (W).' }
  ],
  crosssim: [
    { kind: 'number', marks: 1, prompt: 'In the monohybrid cross Rr × Rr, how many round seeds are expected for every 1 wrinkled seed?',
      draft: { value: 3, tol: 0, unit: '' }, hint: 'Read the expected ratio in the summary.', why: 'The expected ratio is 3 round : 1 wrinkled.' },
    { kind: 'number', marks: 2, prompt: 'In the dihybrid cross RrYy × RrYy with 160 offspring, how many wrinkled green seeds are expected?',
      draft: { value: 10, tol: 0, unit: 'seeds' }, hint: 'The expected ratio is 9 : 3 : 3 : 1, which adds up to 16.', why: 'The wrinkled green class is 1 part in 16, so 160 ÷ 16 = 10.' },
    { kind: 'mcq', marks: 2, prompt: 'You run the cross with 20 offspring and then with 800. Which is likely to be closer to the expected ratio, and why?',
      draft: { choices: ['800, because chance averages out in a large sample', '20, because a small sample is more careful', 'Both are the same', '20, because the gametes are fewer'], correct: 0 },
      hint: 'Run each one and compare.', why: 'Fertilisation is random. A large sample smooths out chance differences, so the ratio gets closer to the expected one.' }
  ],
  chisqsim: [
    { kind: 'number', marks: 1, prompt: 'The test cross has 4 classes (3 degrees of freedom). What is the critical value of χ² at p = 0.05?',
      draft: { value: 7.815, tol: 0.01, unit: '' }, hint: 'Read the working under the result.', why: 'The critical value for 3 degrees of freedom at p = 0.05 is 7.815.' },
    { kind: 'mcq', marks: 2, prompt: 'You find χ² = 12.4. What do you conclude?',
      draft: { choices: ['It is more than 7.815, so reject H₀: the genes are linked', 'It is more than 7.815, so accept H₀', 'It is less than 7.815, so the genes are linked', 'The test cannot be used'], correct: 0 },
      hint: 'Compare χ² with the critical value.', why: 'If χ² is greater than the critical value, the difference from 1 : 1 : 1 : 1 is significant. The null hypothesis of independent assortment is rejected, so the genes are linked.' },
    { kind: 'mcq', marks: 2, prompt: 'Linked genes with a recombination frequency of 50% give offspring in what pattern?',
      draft: { choices: ['About 1 : 1 : 1 : 1, so they look unlinked', 'Mostly parental types', 'Only recombinant types', 'No offspring'], correct: 0 },
      hint: 'Set the recombination frequency to 50%.', why: 'At 50% recombination, the four gamete types are equally likely, so the offspring look as if the genes assort independently.' }
  ],
  sexlinksim: [
    { kind: 'mcq', marks: 2, prompt: 'A carrier mother (XᴴXʰ) and a normal father (XᴴY) have children. What do you expect?',
      draft: { choices: ['About half the sons have haemophilia and no daughters do', 'All the sons have haemophilia', 'Half the daughters have haemophilia', 'None of the children is affected'], correct: 0 },
      hint: 'Choose these parents and compare the sons and daughters.', why: 'Each son gets one of the mother’s X chromosomes, so half are affected. Each daughter gets the father’s Xᴴ, so none is affected, although half are carriers.' },
    { kind: 'mcq', marks: 2, prompt: 'A normal mother (XᴴXᴴ) and a father with haemophilia (XʰY) have children. What do you expect?',
      draft: { choices: ['All the daughters are carriers and no son is affected', 'All the sons are affected', 'All the daughters are affected', 'Half the children are affected'], correct: 0 },
      hint: 'Think about which chromosome the father passes to sons and which to daughters.', why: 'Daughters always get the father’s Xʰ, so they are carriers. Sons get his Y chromosome and the mother’s Xᴴ, so they are not affected.' },
    { kind: 'mcq', marks: 2, prompt: 'Why can a carrier mother and a normal father never have a daughter with haemophilia?',
      draft: { choices: ['Every daughter receives her father’s normal Xᴴ', 'Daughters have no X from the mother', 'The allele is on the Y chromosome', 'Daughters are always carriers'], correct: 0 },
      hint: 'A daughter needs Xʰ from both parents.', why: 'A daughter is affected only if she gets Xʰ from BOTH parents. The normal father can only pass on Xᴴ to his daughters.' }
  ],
  photosynth: [
    { kind: 'mcq', marks: 1, prompt: 'The lamp is 15 cm away, with 0.5% sodium hydrogencarbonate at 25 °C. What does the simulator say limits the rate?',
      draft: { choices: ['Light intensity', 'Carbon dioxide concentration', 'Temperature', 'Nothing limits it'], correct: 0 },
      hint: 'Press Run and read the sentence under the graph.', why: 'At 15 cm the light is weak, so light intensity is the limiting factor.' },
    { kind: 'number', marks: 2, prompt: 'Light intensity is proportional to 1 ÷ distance². How many times lower is the intensity when the lamp moves from 15 cm to 30 cm?',
      draft: { value: 4, tol: 0, unit: 'times' }, hint: 'Work out (30 ÷ 15)².', why: 'Doubling the distance makes the intensity four times lower (inverse square law).' },
    { kind: 'mcq', marks: 2, prompt: 'At 50 °C the bubbles almost stop. Why?',
      draft: { choices: ['The enzymes of photosynthesis are denatured', 'There is no light', 'The pondweed has run out of carbon dioxide', 'Oxygen cannot form'], correct: 0 },
      hint: 'Set the temperature to 50 °C and read the note.', why: 'High temperatures denature the enzymes of photosynthesis, so the rate falls towards zero.' }
  ],
  potato: [
    { kind: 'number', marks: 2, prompt: 'Run the potato in several sucrose concentrations. At what concentration is there no net change in mass (the isotonic point)?',
      draft: { value: 0.3, tol: 0.05, unit: 'mol dm⁻³' }, hint: 'Find where the line crosses 0% change.', why: 'At about 0.3 mol dm⁻³ the water potential of the solution equals that of the cell sap, so there is no net movement of water.' },
    { kind: 'order', marks: 3, prompt: 'Order these sucrose concentrations from the greatest gain in mass to the greatest loss.',
      draft: { items: ['0 mol dm⁻³', '0.2 mol dm⁻³', '0.4 mol dm⁻³', '0.8 mol dm⁻³'] }, hint: 'Run each concentration and read the final mass change.', why: 'The solution at 0 mol dm⁻³ has the highest water potential, so water enters and the mass rises. Stronger solutions have lower water potential, so more water leaves.' },
    { kind: 'mcq', marks: 2, prompt: 'The potato is in 0.6 mol dm⁻³ sucrose. What happens?',
      draft: { choices: ['Water leaves the cells by osmosis and the mass falls', 'Water enters the cells and the mass rises', 'Sucrose enters and the cells burst', 'Nothing happens'], correct: 0 },
      hint: 'Compare 0.6 with the isotonic point.', why: 'The solution has a lower water potential than the cell sap, so water moves out of the cells.' }
  ],
  cardiac: [
    { kind: 'number', marks: 2, prompt: 'At rest, what is the cardiac output? (heart rate × stroke volume)',
      draft: { value: 5, tol: 0.1, unit: 'dm³ per min' }, hint: 'Read the heart rate and stroke volume. 1000 cm³ = 1 dm³.', why: '72 × 70 cm³ = 5040 cm³, which is about 5.0 dm³ per minute.' },
    { kind: 'number', marks: 2, prompt: 'During exercise (adrenaline), what is the cardiac output?',
      draft: { value: 16.5, tol: 0.2, unit: 'dm³ per min' }, hint: 'Both heart rate and stroke volume rise.', why: '150 × 110 cm³ = 16 500 cm³, which is 16.5 dm³ per minute.' },
    { kind: 'mcq', marks: 2, prompt: 'The athlete at rest has a lower heart rate (50 per minute) but the same cardiac output as the average person. Why?',
      draft: { choices: ['The athlete has a larger stroke volume', 'The athlete has a smaller stroke volume', 'The valves stay open', 'The aorta is blocked'], correct: 0 },
      hint: 'Compare the stroke volumes.', why: '50 × 100 cm³ = 5.0 dm³ per minute. A larger stroke volume means that fewer beats are needed.' }
  ],
  respirometer: [
    { kind: 'number', marks: 2, prompt: 'Germinating peas at 25 °C with KOH present. What is the rate of movement of the liquid?',
      draft: { value: 0.9, tol: 0.05, unit: 'mm per s' }, hint: 'Press Run and read the rate.', why: 'The rate is 0.90 mm per second at 25 °C.' },
    { kind: 'number', marks: 2, prompt: 'Now lower the water bath to 15 °C. What is the rate of movement?',
      draft: { value: 0.45, tol: 0.03, unit: 'mm per s' }, hint: 'The rate halves for every 10 °C fall in this model.', why: '15 °C is 10 °C lower than 25 °C, so the rate halves from 0.90 to 0.45 mm per second.' },
    { kind: 'mcq', marks: 2, prompt: 'Why do boiled peas make a good control?',
      draft: { choices: ['They are dead, so they do not respire and the liquid does not move', 'They respire faster', 'They give off oxygen', 'They absorb carbon dioxide'], correct: 0 },
      hint: 'Run the boiled peas and read the note.', why: 'Boiled peas are not respiring. Any movement of the liquid would then be caused by something else, such as a temperature or pressure change.' }
  ],
  difftemp: [
    { kind: 'number', marks: 2, prompt: 'At room temperature (20 °C), what percentage of the water is coloured after 5 minutes?',
      draft: { value: 59, tol: 1, unit: '%' }, hint: 'Set the time to 5 minutes.', why: 'After 5 minutes at 20 °C, about 59% of the water is coloured.' },
    { kind: 'order', marks: 3, prompt: 'Order the water temperatures from the fastest to the slowest spread of dye.',
      draft: { items: ['Hot water (60 °C)', 'Warm water (40 °C)', 'Room temperature (20 °C)', 'Ice-cold water (5 °C)'] }, hint: 'Compare the percentage coloured at the same time for each.', why: 'In warmer water the particles have more energy and move faster, so diffusion is faster.' },
    { kind: 'mcq', marks: 1, prompt: 'Why does the dye spread faster in warm water?',
      draft: { choices: ['The particles have more kinetic energy and move faster', 'The dye is heavier', 'The particles get bigger', 'The water is thicker'], correct: 0 },
      hint: 'Read the explanation in the working.', why: 'Higher temperature gives the particles more energy, so they move faster and mix sooner.' }
  ],
  gdrift: [
    { kind: 'mcq', marks: 2, prompt: 'Run the three population sizes. In which population does the allele frequency change the most by chance?',
      draft: { choices: ['10 individuals', '50 individuals', '500 individuals', 'They all change the same amount'], correct: 0 },
      hint: 'Compare the spread of the five lines.', why: 'In a small population each generation is a small random sample of alleles, so chance changes the frequency a lot. An allele can even be lost or fixed.' },
    { kind: 'mcq', marks: 1, prompt: 'In a population of 500, what happens to the frequencies of the five populations?',
      draft: { choices: ['They stay close to 50%', 'They all fall to 0%', 'They all rise to 100%', 'They all change together'], correct: 0 },
      hint: 'Run 500 individuals for 100 generations.', why: 'Large samples stay close to the starting frequency, so drift is weak in large populations.' },
    { kind: 'mcq', marks: 2, prompt: 'Does either allele have an advantage in this simulator?',
      draft: { choices: ['No, the frequencies change only by random sampling', 'Yes, A is always better', 'Yes, a is always better', 'Yes, the biggest population wins'], correct: 0 },
      hint: 'Read the note below the graph.', why: 'No allele is better here. The changes are random, which is genetic drift, not natural selection.' }
  ],
  diffusion: [
    { kind: 'mcq', marks: 2, prompt: 'Choose the large molecule (starch). What happens when it is placed on the left side?',
      draft: { choices: ['It cannot cross, because the membrane is partially permeable', 'It crosses faster than small molecules', 'It crosses in the same way as oxygen', 'It breaks up'], correct: 0 },
      hint: 'Run it and watch the graph.', why: 'Starch is too big for the pores in the membrane, so it cannot diffuse through. The membrane is partially permeable.' },
    { kind: 'mcq', marks: 2, prompt: 'There are 60 particles on the left and 5 on the right. Which way is the net movement?',
      draft: { choices: ['From left to right, down the concentration gradient', 'From right to left', 'There is no net movement', 'It depends on the colour of the particles'], correct: 0 },
      hint: 'Run it and watch the numbers on each side.', why: 'Particles move at random, but more cross from the side with more particles. The net movement is down the concentration gradient.' },
    { kind: 'mcq', marks: 2, prompt: 'The two sides become nearly equal. What is happening to the particles?',
      draft: { choices: ['They still cross both ways, but there is no net movement', 'They stop moving', 'They all move to the left', 'They disappear'], correct: 0 },
      hint: 'Read the sentence under the graph at the end of the run.', why: 'This is a dynamic equilibrium. The particles keep moving, but equal numbers cross each way.' }
  ],
  actionpot: [
    { kind: 'mcq', marks: 2, prompt: 'Add tetrodotoxin and give a strong stimulus. What happens at the synapse?',
      draft: { choices: ['No action potential in the presynaptic neuron, so no transmitter is released', 'More transmitter is released', 'The postsynaptic neuron fires twice', 'The transmitter is not broken down'], correct: 0 },
      hint: 'Run it and read the note under the traces.', why: 'Tetrodotoxin blocks voltage-gated Na⁺ channels, so the presynaptic neuron cannot produce an action potential and no neurotransmitter is released.' },
    { kind: 'mcq', marks: 2, prompt: 'Cocaine blocks dopamine reuptake. Why does the postsynaptic neuron keep firing after each impulse?',
      draft: { choices: ['Dopamine stays in the synaptic cleft and keeps stimulating the receptors', 'More dopamine is made', 'The Na⁺ channels stay open in the presynaptic neuron', 'The receptors are destroyed'], correct: 0 },
      hint: 'Compare the traces with and without cocaine.', why: 'The reuptake transporters are blocked, so dopamine is not removed from the cleft. The postsynaptic receptors are stimulated for longer.' },
    { kind: 'mcq', marks: 2, prompt: 'A neonicotinoid insecticide binds to acetylcholine receptors. Why is it so harmful to insects?',
      draft: { choices: ['Acetylcholinesterase cannot break it down, so the postsynaptic membrane stays depolarised and cannot fire again', 'It blocks the Na⁺ channels in the axon', 'It stops acetylcholine from being made', 'It makes the neuron fire faster for ever'], correct: 0 },
      hint: 'Read the note after a run with the chemical added.', why: 'The insecticide stays bound to the receptors and is not broken down, so the membrane stays depolarised. This causes paralysis and death.' }
  ],
  thermosim: [
    { kind: 'classify', marks: 4, prompt: 'Sort each response by the conditions in which it happens.',
      draft: { groups: ['When the body is too hot', 'When the body is too cold'], items: [{ t: 'Sweating', g: 0 }, { t: 'Vasodilation', g: 0 }, { t: 'Shivering', g: 1 }, { t: 'Vasoconstriction', g: 1 }] },
      hint: 'Try 5 °C and 40 °C air and look at the main response.', why: 'When it is hot, sweating and vasodilation increase heat loss. When it is cold, vasoconstriction and shivering conserve and produce heat.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose running at 35 °C in humid air and run it to the end. Why does the core temperature rise above normal?',
      draft: { choices: ['Sweat cannot evaporate fast enough, so heat loss is too small', 'The person produces no heat', 'The hypothalamus stops working', 'The skin is too cold'], correct: 0 },
      hint: 'Read the note under the graph.', why: 'In humid air, sweat evaporates slowly, so the cooling is limited. Heat gain is greater than the maximum heat loss.' },
    { kind: 'mcq', marks: 1, prompt: 'Which part of the brain compares the core temperature with 37 °C?',
      draft: { choices: ['The hypothalamus', 'The medulla', 'The cerebellum', 'The pituitary'], correct: 0 },
      hint: 'Read the description of the model.', why: 'The hypothalamus detects the core temperature and switches on the effectors. This is negative feedback.' }
  ],
  renalsim: [
    { kind: 'number', marks: 2, prompt: 'Set the blood glucose to 5 mmol dm⁻³ with a normal number of carriers. How much glucose is filtered per minute?',
      draft: { value: 0.63, tol: 0.02, unit: 'mmol per min' }, hint: 'Press Run and read the filtered glucose.', why: 'The filtration rate is 125 cm³ per minute, so 0.125 dm³ × 5 mmol dm⁻³ = 0.625 mmol per minute. All of it is reabsorbed.' },
    { kind: 'number', marks: 2, prompt: 'Set the blood glucose to 20 mmol dm⁻³ with a normal number of carriers. How much glucose appears in the urine per minute?',
      draft: { value: 1.15, tol: 0.03, unit: 'mmol per min' }, hint: 'Filtered glucose − reabsorbed glucose.', why: 'About 2.50 mmol per minute is filtered. The carriers reabsorb at most 1.35, so about 1.15 mmol per minute stays in the urine.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does glucose appear in the urine when the blood glucose is very high?',
      draft: { choices: ['The carrier proteins are saturated, so they cannot reabsorb all of it', 'The glomerulus stops filtering', 'Glucose cannot enter the nephron', 'The kidney makes extra glucose'], correct: 0 },
      hint: 'Compare the filtered and reabsorbed lines.', why: 'The carriers have a maximum rate. Above the renal threshold, the extra glucose stays in the filtrate and is excreted.' }
  ],
  gasxsim: [
    { kind: 'mcq', marks: 2, prompt: 'You run 25 s with 1 alveolus and then with 5 alveoli, keeping all else the same. Which absorbs more oxygen, and why?',
      draft: { choices: ['5 alveoli, because there is a larger exchange surface', '1 alveolus, because it is less crowded', 'They are the same', '5 alveoli, because the wall is thinner'], correct: 0 },
      hint: 'Run each one and compare the oxygen absorbed.', why: 'A larger surface area gives more places for oxygen to diffuse across, so the rate of diffusion is greater.' },
    { kind: 'mcq', marks: 2, prompt: 'You compare a wall thickness of 1 µm with 5 µm. What do you expect?',
      draft: { choices: ['The thinner wall absorbs more oxygen, because the diffusion distance is shorter', 'The thicker wall absorbs more oxygen', 'There is no difference', 'The thin wall absorbs no oxygen'], correct: 0 },
      hint: 'Change only the wall thickness.', why: 'A thin wall means a short diffusion path, so diffusion is faster. This is why the alveolar wall is one cell thick.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does stopping the blood flow reduce the oxygen absorbed over time?',
      draft: { choices: ['Oxygen builds up in the blood, so the concentration gradient falls', 'The alveoli close', 'Oxygen cannot dissolve in water', 'The wall gets thicker'], correct: 0 },
      hint: 'Compare the flowing and stopped blood.', why: 'Moving blood carries oxygen away and keeps the concentration gradient steep. Without it, the gradient falls and diffusion slows.' }
  ],
  mboltz: [
    { kind: 'number', marks: 2, prompt: 'Keep Ea = 50 kJ/mol with no catalyst. By what factor does the number of collisions with enough energy rise when the temperature goes from 25 °C to 35 °C?',
      draft: { value: 1.9, tol: 0.1, unit: 'times' }, hint: 'Read the number of times as many collisions in the working.', why: 'A 10 °C rise raises the proportion of particles with enough energy by about 1.9 times, roughly doubling it.' },
    { kind: 'number', marks: 2, prompt: 'At 25 °C with Ea = 50 kJ/mol, add a catalyst. About how many times as many collisions can now react?',
      draft: { value: 2510, tol: 50, unit: 'times' }, hint: 'Switch the catalyst on and read the working.', why: 'The catalyst lowers the activation energy to 30 kJ/mol, so thousands of times as many particles have enough energy.' },
    { kind: 'mcq', marks: 2, prompt: 'What happens to the curve when the temperature is raised?',
      draft: { choices: ['The peak moves right and gets lower, with the same total area, and the tail beyond Ea grows', 'The peak moves left and gets higher', 'The total area increases', 'The curve does not change'], correct: 0 },
      hint: 'Compare the curve at 25 °C with the one at 75 °C.', why: 'The number of particles stays the same, so the area is unchanged. More particles have energy of at least Ea, so more collisions can react.' }
  ],
  pectinase: [
    { kind: 'number', marks: 2, prompt: 'Add pectinase at 40 °C and leave it for 10 minutes. How much juice is collected?',
      draft: { value: 19, tol: 1, unit: 'cm³' }, hint: 'Read the volume above the beaker.', why: 'With pectinase at 40 °C for 10 minutes, about 19 cm³ of juice is collected.' },
    { kind: 'mcq', marks: 2, prompt: 'Why is boiled pectinase included as a control?',
      draft: { choices: ['It is denatured, so it shows that the active enzyme causes the extra juice', 'It makes more juice', 'It is cheaper', 'It works at higher temperatures'], correct: 0 },
      hint: 'Compare boiled pectinase and water only.', why: 'The boiled enzyme has lost the shape of its active site, so only a little juice drips out. This shows that the enzyme causes the extra juice.' },
    { kind: 'order', marks: 3, prompt: 'Order these temperatures from the most to the least juice after 10 minutes.',
      draft: { items: ['40 °C', '30 °C', '60 °C', '70 °C'] }, hint: 'Run each temperature.', why: 'Activity is highest at about 40 to 50 °C. It is lower in the cold, and it falls as the enzyme denatures above 50 °C. At 70 °C it has been destroyed.' }
  ],
  lacsim: [
    { kind: 'mcq', marks: 2, prompt: 'A normal E. coli cell has no lactose. What do the lac genes do?',
      draft: { choices: ['They stay off, because the repressor blocks the operator', 'They are on, because the cell needs enzymes', 'They are on, because the repressor has left', 'They are copied twice'], correct: 0 },
      hint: 'Set lactose to 0 and run it.', why: 'Without lactose, the repressor binds the operator and RNA polymerase cannot transcribe the genes.' },
    { kind: 'mcq', marks: 2, prompt: 'A cell has a mutated operator. What happens when there is no lactose?',
      draft: { choices: ['The genes are always on, because the repressor cannot bind', 'The genes are always off', 'The cell dies', 'The enzyme is made only with lactose'], correct: 0 },
      hint: 'Choose the operator mutation and set lactose to 0.', why: 'The repressor cannot bind the operator, so the genes are transcribed even when there is no lactose. This wastes energy.' },
    { kind: 'mcq', marks: 2, prompt: 'A cell has a mutated repressor that cannot bind lactose. What happens when there is lactose?',
      draft: { choices: ['The enzyme is never made, because the repressor stays on the operator', 'The enzyme is always made', 'The cell makes more lactose', 'The operator is removed'], correct: 0 },
      hint: 'Choose the repressor mutation.', why: 'Lactose cannot bind to the repressor, so it never leaves the operator. The genes stay off, and the cell cannot use lactose.' }
  ],
  etcsim: [
    { kind: 'mcq', marks: 2, prompt: 'Add cyanide to the mitochondria. What happens to ATP production?',
      draft: { choices: ['It falls to almost zero, because electrons cannot reach oxygen', 'It doubles', 'It stays the same', 'It makes more ATP from glucose'], correct: 0 },
      hint: 'Run it with cyanide and read the note.', why: 'Cyanide blocks complex IV, so the electron transport chain stops. No H⁺ are pumped, so ATP synthase has no gradient to use.' },
    { kind: 'mcq', marks: 2, prompt: 'An uncoupler makes the inner membrane leaky to H⁺. What is the effect?',
      draft: { choices: ['Electrons still flow and oxygen is used, but little ATP is made and heat is released', 'The electron flow stops', 'More ATP is made', 'Oxygen is no longer needed'], correct: 0 },
      hint: 'Run it with the uncoupler.', why: 'H⁺ leak back without passing through ATP synthase, so the energy is released as heat instead of making ATP.' },
    { kind: 'order', marks: 3, prompt: 'Order the conditions from the most to the least ATP made.',
      draft: { items: ['100% oxygen', '50% oxygen', '20% oxygen', 'Cyanide'] }, hint: 'Run each condition.', why: 'ATP production depends on electron flow, which depends on the oxygen supply. Cyanide stops the flow altogether.' }
  ],
  moth: [
    { kind: 'mcq', marks: 2, prompt: 'Moths rest on bark blackened by soot, starting with 10% dark moths. What happens to the percentage of dark moths?',
      draft: { choices: ['It rises, because pale moths are seen and eaten more', 'It falls to zero', 'It stays at 10%', 'It rises because dark moths eat more'], correct: 0 },
      hint: 'Run 30 generations on dark bark.', why: 'Birds catch the moths that they can see most easily. Dark moths survive and reproduce more, so the allele for dark colour becomes more common.' },
    { kind: 'mcq', marks: 2, prompt: 'Now choose pale bark with lichen and start with 90% dark moths. What happens to the dark form?',
      draft: { choices: ['It becomes less common, because dark moths are more visible', 'It becomes more common', 'It stays at 90%', 'All the moths turn pale in their lifetime'], correct: 0 },
      hint: 'Run it and watch the graph.', why: 'On pale bark the dark moths are the easiest to see. They are eaten more, so fewer of them breed.' },
    { kind: 'mcq', marks: 1, prompt: 'What is the name of this process?',
      draft: { choices: ['Natural selection', 'Genetic drift', 'Artificial selection', 'Mutation'], correct: 0 },
      hint: 'Read the explanation under the graph.', why: 'The environment (predators and bark colour) selects the form that survives. Variation is inherited, so allele frequencies change.' }
  ],
  selbreed: [
    { kind: 'mcq', marks: 2, prompt: 'Compare breeding only the highest-yield cows with breeding cows at random. What happens to the mean milk yield?',
      draft: { choices: ['It rises with the best parents, but stays about the same with random parents', 'It rises in both', 'It falls with the best parents', 'It stays the same in both'], correct: 0 },
      hint: 'Run each choice for 10 generations.', why: 'Choosing the best cows makes alleles for high yield more common. Random parents favour no alleles.' },
    { kind: 'mcq', marks: 2, prompt: 'What is the main cost of breeding only the best cows for many generations?',
      draft: { choices: ['Genetic diversity falls', 'The cows stop producing milk', 'The mean yield falls', 'The cows grow larger'], correct: 0 },
      hint: 'Watch the genetic diversity reading.', why: 'Fewer alleles remain. The herd is more at risk from inherited diseases and has less ability to adapt.' },
    { kind: 'mcq', marks: 2, prompt: 'The heritability is high (0.8) instead of low (0.2). What difference does it make to selective breeding?',
      draft: { choices: ['The response is faster, because more of the variation is genetic', 'The response is slower', 'It makes no difference', 'The herd loses all its diversity at once'], correct: 0 },
      hint: 'Run both heritabilities with the best parents.', why: 'The more of the variation that is genetic, the more of the advantage is passed to the offspring, so the mean rises faster.' }
  ],
  calvinsim: [
    { kind: 'match', marks: 3, prompt: 'Match each condition to what happens to GP and RuBP.',
      draft: { pairs: [{ l: 'Light off', r: 'GP builds up and RuBP falls' }, { l: 'Low CO₂', r: 'RuBP builds up and GP falls' }, { l: 'Light on, high CO₂', r: 'Both stay at steady levels' }] },
      hint: 'Run each condition and watch the graph.', why: 'In the dark there is no ATP or reduced NADP, so GP cannot be reduced. With low CO₂, less RuBP is used and less GP is made.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does RuBP fall when the light is switched off?',
      draft: { choices: ['It cannot be regenerated without ATP and reduced NADP, but Rubisco keeps using it', 'RuBP is converted to starch', 'The CO₂ runs out', 'RuBP is broken down by light'], correct: 0 },
      hint: 'Read the note under the graph.', why: 'The regeneration of RuBP needs ATP from the light-dependent reactions. Rubisco goes on fixing CO₂ onto the RuBP that is left.' },
    { kind: 'mcq', marks: 1, prompt: 'Which enzyme fixes carbon dioxide onto RuBP?',
      draft: { choices: ['Rubisco', 'ATP synthase', 'Amylase', 'DNA polymerase'], correct: 0 },
      hint: 'Read the explanation of the low CO₂ result.', why: 'Rubisco catalyses the fixation of CO₂ onto RuBP, giving two molecules of GP.' }
  ],
  adhsim: [
    { kind: 'mcq', marks: 2, prompt: 'You drink 1 litre of water. In the first hour or so, what happens to ADH and the urine?',
      draft: { choices: ['ADH falls, fewer aquaporins are used, and a large volume of dilute urine is made', 'ADH rises and the urine is concentrated', 'ADH stays the same and no urine is made', 'ADH falls and the urine becomes more concentrated'], correct: 0 },
      hint: 'Choose the 1 litre option, run it and watch the first part of the graph. Later the blood returns to normal.', why: 'The blood is too dilute, so less ADH is released. Fewer aquaporins are inserted, less water is reabsorbed, and the urine flow rises.' },
    { kind: 'mcq', marks: 2, prompt: 'You exercise and sweat with no drink. What happens to the urine?',
      draft: { choices: ['ADH rises, more water is reabsorbed, and a small volume of concentrated urine is made', 'ADH falls and the urine is dilute', 'No ADH is released', 'The urine flow rises'], correct: 0 },
      hint: 'Choose exercise and sweat and run it.', why: 'Sweating makes the blood concentrated. The osmoreceptors detect this, ADH rises, and more aquaporins are inserted.' },
    { kind: 'mcq', marks: 2, prompt: 'There is no ADH (diabetes insipidus). What happens?',
      draft: { choices: ['A very large volume of dilute urine, because few aquaporins are inserted', 'A small volume of concentrated urine', 'No urine at all', 'Normal urine'], correct: 0 },
      hint: 'Choose No ADH and run it.', why: 'ADH makes the collecting duct cells insert aquaporins. Without it, little water is reabsorbed.' }
  ],
  eutrosim: [
    { kind: 'order', marks: 4, prompt: 'Put the events of eutrophication in order.',
      draft: { items: ['Fertiliser runs into the lake', 'Algae grow into a bloom', 'Algae and shaded plants die', 'Bacteria decompose them and use up the oxygen', 'Fish die'] },
      hint: 'Run a high fertiliser case and watch what happens.', why: 'Nutrients cause the algal bloom. When the algae die, decomposing bacteria respire and use up the oxygen (a high BOD), so the fish die.' },
    { kind: 'mcq', marks: 2, prompt: 'What does the buffer strip of plants do?',
      draft: { choices: ['It catches about 60% of the fertiliser before it reaches the lake', 'It adds oxygen to the water', 'It kills the algae', 'It warms the water'], correct: 0 },
      hint: 'Compare the runs with and without it.', why: 'The plants take up the nutrients, so less reaches the water. This reduces the algal bloom and the loss of oxygen.' },
    { kind: 'mcq', marks: 1, prompt: 'Roughly what oxygen concentration do fish need?',
      draft: { choices: ['More than about 4 mg dm⁻³', 'Less than 1 mg dm⁻³', 'Exactly 0', 'More than 40 mg dm⁻³'], correct: 0 },
      hint: 'Read the description of the model.', why: 'Fish need more than about 4 mg dm⁻³. Below this they die.' }
  ],
  harvestsim: [
    { kind: 'number', marks: 2, prompt: 'What is the maximum sustainable yield (MSY) in this model?',
      draft: { value: 12.5, tol: 0.1, unit: 'thousand tonnes per year' }, hint: 'Read the Quota / MSY line.', why: 'The MSY is 12.5 thousand tonnes per year. It is the largest catch that the stock can replace.' },
    { kind: 'mcq', marks: 2, prompt: 'The quota is set at 15 thousand tonnes per year. What happens to the stock?',
      draft: { choices: ['It declines, because the stock cannot replace that catch', 'It stays steady', 'It grows to the carrying capacity', 'It doubles'], correct: 0 },
      hint: 'Run with a quota of 15.', why: 'The quota is above the MSY of 12.5, so the stock declines. It may collapse, as the Newfoundland cod did in 1992.' },
    { kind: 'mcq', marks: 2, prompt: 'The quota is set at 10 thousand tonnes per year. What is the likely outcome?',
      draft: { choices: ['Sustainable, because the quota is below the MSY', 'The stock collapses', 'The stock grows without limit', 'No fish are caught'], correct: 0 },
      hint: 'Compare with the MSY.', why: 'At a quota at or below the MSY, the replacement can match the catch, so the harvest can continue.' }
  ],
  resistsim: [
    { kind: 'mcq', marks: 2, prompt: 'There is no antibiotic. What happens to the resistant bacteria?',
      draft: { choices: ['They stay rare, because they have no advantage', 'They take over', 'They die out at once', 'They turn into susceptible bacteria'], correct: 0 },
      hint: 'Choose No antibiotic and run it.', why: 'Resistance gives an advantage only when the antibiotic is present.' },
    { kind: 'mcq', marks: 2, prompt: 'Start with 0% resistant bacteria and give the full course. What is the outcome?',
      draft: { choices: ['The infection is cleared', 'The bacteria become resistant', 'The bacteria grow back', 'Nothing changes'], correct: 0 },
      hint: 'Set the resistant bacteria to 0% and run the full course.', why: 'With no resistant cells, the antibiotic kills all the susceptible bacteria.' },
    { kind: 'mcq', marks: 3, prompt: 'Start with 1% resistant bacteria and give repeated courses. What happens, and why?',
      draft: { choices: ['The population becomes mostly resistant, because the survivors multiply and pass on resistance', 'The infection is cleared', 'The bacteria mutate to become susceptible', 'The antibiotic gets stronger'], correct: 0 },
      hint: 'Choose Repeated courses and run it.', why: 'The antibiotic kills the susceptible bacteria. The resistant ones survive and reproduce, which is natural selection.' }
  ],
  muscle: [
    { kind: 'mcq', marks: 2, prompt: 'The fibre has no ATP. What happens after the nerve impulse?',
      draft: { choices: ['The myosin heads stay bound to actin and the muscle locks (rigor)', 'The muscle relaxes at once', 'The muscle contracts with more force', 'Calcium is not released'], correct: 0 },
      hint: 'Untick ATP available and run it.', why: 'ATP is needed to detach the myosin heads from actin. Without it, the heads stay bound.' },
    { kind: 'mcq', marks: 2, prompt: 'Impulses arrive 30 times per second. What happens to the force?',
      draft: { choices: ['It sums to a smooth maximum (tetanus), because Ca²⁺ stays high', 'It falls to zero', 'It twitches 30 times', 'It stays low'], correct: 0 },
      hint: 'Choose 30 per second and run it.', why: 'The impulses arrive faster than the muscle can relax, so Ca²⁺ stays high and the force sums.' },
    { kind: 'mcq', marks: 2, prompt: 'When a sarcomere contracts, which band stays the same length?',
      draft: { choices: ['The A band', 'The I band', 'The H zone', 'All of them shorten'], correct: 0 },
      hint: 'Actin and myosin slide, they do not shorten.', why: 'The myosin filaments keep their length, so the A band is unchanged. The I band and H zone shorten as actin slides inwards.' }
  ],
  competition: [
    { kind: 'mcq', marks: 2, prompt: 'Two Paramecium species are grown together in the same niche. What happens?',
      draft: { choices: ['One species is excluded, because the better competitor wins (competitive exclusion)', 'Both species do equally well', 'Both die out', 'They swap niches'], correct: 0 },
      hint: 'Choose Both species together and the same niche.', why: 'Two species with the same niche cannot coexist indefinitely. P. aurelia reproduces faster, so P. caudatum dies out.' },
    { kind: 'mcq', marks: 2, prompt: 'The niches are different. What happens?',
      draft: { choices: ['Both survive, because of resource partitioning', 'One is excluded', 'Both die out', 'They compete more'], correct: 0 },
      hint: 'Choose Different niches.', why: 'P. bursaria feeds near the bottom, so the two species use different resources and can coexist.' },
    { kind: 'mcq', marks: 1, prompt: 'Each species is grown on its own. What happens to its population?',
      draft: { choices: ['It reaches its own carrying capacity', 'It dies out', 'It grows without limit', 'It stays at zero'], correct: 0 },
      hint: 'Choose Each species on its own.', why: 'With no competitor, each population grows until a resource limits it.' }
  ],
  meiosisdiv: [
    { kind: 'number', marks: 1, prompt: 'With 3 chromosome pairs and no crossing over, how many different gametes are possible?',
      draft: { value: 8, tol: 0, unit: '' }, hint: 'Each pair orients at random in 2 ways.', why: '2³ = 8 combinations.' },
    { kind: 'number', marks: 2, prompt: 'Humans have 23 chromosome pairs. How many combinations are possible from random orientation alone?',
      draft: { value: 8388608, tol: 1, unit: '' }, hint: 'Calculate 2²³. Set the slider to 23 to check.', why: '2²³ = 8 388 608 combinations, which is more than 8 million, before any crossing over.' },
    { kind: 'mcq', marks: 2, prompt: 'What does crossing over add?',
      draft: { choices: ['Almost every gamete becomes new, so the variation is much greater', 'It reduces the variation', 'It doubles the chromosome number', 'It has no effect on the gametes'], correct: 0 },
      hint: 'Compare the runs with and without crossing over.', why: 'Crossing over swaps sections of chromatids, so each gamete has a new combination of alleles.' }
  ],
  herdsim: [
    { kind: 'number', marks: 2, prompt: 'The disease has R₀ = 3. What percentage of the population must be vaccinated for herd immunity? (threshold = 1 − 1 ÷ R₀)',
      draft: { value: 67, tol: 1, unit: '%' }, hint: 'Read the threshold in the readout.', why: '1 − 1/3 = 0.67, so about 67% must be vaccinated.' },
    { kind: 'number', marks: 2, prompt: 'Measles has R₀ of about 12. What percentage must be vaccinated for herd immunity?',
      draft: { value: 92, tol: 1, unit: '%' }, hint: 'Set R₀ to 12.', why: '1 − 1/12 = 0.917, so about 92%. A highly infectious disease needs a high vaccination rate.' },
    { kind: 'mcq', marks: 2, prompt: 'The vaccinated percentage is above the threshold. What happens to the outbreak?',
      draft: { choices: ['It dies out, and unvaccinated people are protected too', 'It spreads to everyone', 'Only vaccinated people are protected', 'It grows more slowly but never stops'], correct: 0 },
      hint: 'Set the vaccinated percentage above the threshold and run it.', why: 'Each case infects fewer than one other person on average. This is herd immunity.' }
  ],
  mutationlab: [
    { kind: 'mcq', marks: 2, prompt: 'Choose the sickle-cell mutation. What type of mutation is it, and what changes?',
      draft: { choices: ['A mis-sense substitution: one amino acid changes (Glu → Val)', 'A silent substitution: nothing changes', 'A nonsense substitution: the protein is cut short', 'A frameshift: all the amino acids change'], correct: 0 },
      hint: 'Run the mis-sense option and compare the polypeptides.', why: 'One base is substituted, so one amino acid changes. The protein is haemoglobin S.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose the nonsense substitution. What happens to the polypeptide?',
      draft: { choices: ['A stop codon appears, so it ends after 7 amino acids', 'One amino acid changes', 'All the amino acids change', 'Nothing changes'], correct: 0 },
      hint: 'Run it and count the amino acids.', why: 'UAG is a stop codon, so translation ends early. The protein is useless.' },
    { kind: 'mcq', marks: 2, prompt: 'What is the difference between deleting a whole codon (3 bases) and deleting 1 base?',
      draft: { choices: ['Deleting 3 bases removes one amino acid and keeps the frame, while deleting 1 base shifts the frame', 'There is no difference', 'Deleting 1 base is always silent', 'Deleting 3 bases causes a frameshift'], correct: 0 },
      hint: 'Run each of the two options.', why: 'Removing a whole codon leaves the rest of the reading frame unchanged. Removing one base shifts every codon after it, so the amino acids after it are different.' }
  ],
  uvrepair: [
    { kind: 'mcq', marks: 2, prompt: 'Compare no sunscreen with SPF 50 at UV index 8. What difference do you expect?',
      draft: { choices: ['Far fewer dimers and mutations with SPF 50', 'No difference', 'More mutations with SPF 50', 'Fewer mutations with no sunscreen'], correct: 0 },
      hint: 'Run both and compare the number of permanent mutations.', why: 'Sunscreen absorbs most of the UV-B, so far fewer thymine dimers form.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose faulty repair (xeroderma pigmentosum). What happens?',
      draft: { choices: ['Dimers build up and many become mutations', 'No dimers form', 'The cells repair twice as fast', 'The cells stop dividing'], correct: 0 },
      hint: 'Run it with the same UV index.', why: 'Without repair enzymes, dimers stay in the DNA. People with this condition get skin cancers very young.' },
    { kind: 'mcq', marks: 2, prompt: 'When does a thymine dimer become a permanent mutation?',
      draft: { choices: ['When it is still there when the cell copies its DNA', 'As soon as it forms', 'When the cell is repaired', 'When the cell stops dividing'], correct: 0 },
      hint: 'Read the description of the model.', why: 'Repair enzymes remove most dimers. A dimer that is still present during DNA replication can lead to a wrong base being copied.' }
  ],
  crisprsim: [
    { kind: 'mcq', marks: 2, prompt: 'The guide RNA matches the target but there is no PAM next to it. What happens?',
      draft: { choices: ['Nothing is cut, because Cas9 does not unwind the DNA there', 'The DNA is cut at random', 'The gene is knocked out', 'The template is copied'], correct: 0 },
      hint: 'Choose the no PAM guide and run it.', why: 'Cas9 needs the PAM (NGG) to unwind the DNA. Without it the guide never pairs, so there is no cut.' },
    { kind: 'mcq', marks: 2, prompt: 'The guide has 3 mismatches with the target. What happens?',
      draft: { choices: ['Cutting is rare', 'Cutting is more frequent', 'The cells die', 'Every cell is edited'], correct: 0 },
      hint: 'Choose the mismatch guide.', why: 'Mismatches stop the guide from pairing well. Guides are designed to match only the target.' },
    { kind: 'mcq', marks: 2, prompt: 'A repair template is supplied. What happens to most of the cuts?',
      draft: { choices: ['They are still joined end to end, giving knockouts, and only some cells make a precise edit', 'All of them become precise edits', 'None are repaired', 'They are all cut again'], correct: 0 },
      hint: 'Run it with the template and compare the knockouts and precise edits.', why: 'Joining the ends is the usual repair. Copying the template is less frequent.' }
  ],
  tumoursim: [
    { kind: 'mcq', marks: 2, prompt: 'The starting cell has an oncogene only. Why does it not usually form a tumour?',
      draft: { choices: ['The working tumour suppressor stops most of these cells at a checkpoint', 'Oncogenes never cause cancer', 'The cells cannot divide', 'The basement membrane stops them'], correct: 0 },
      hint: 'Run it and look at the cells stopped at a checkpoint.', why: 'The oncogene drives division, but the tumour suppressor (such as p53) halts damaged cells or makes them die.' },
    { kind: 'mcq', marks: 2, prompt: 'The starting cell has an oncogene and both tumour suppressor copies mutated. What happens?',
      draft: { choices: ['The cells keep dividing, pile up and invade below the basement membrane', 'Nothing happens', 'The cells all die', 'The cells stay in a single layer'], correct: 0 },
      hint: 'Run it and look at the invading cells.', why: 'With no working tumour suppressor, there is no checkpoint. The cells become malignant.' },
    { kind: 'mcq', marks: 2, prompt: 'Why must both copies of a tumour suppressor gene be lost?',
      draft: { choices: ['One working copy can still stop damaged cells at the checkpoint', 'The copies are on the same chromosome', 'Tumour suppressors are only active in one copy', 'Oncogenes need both copies'], correct: 0 },
      hint: 'Read the description of the model.', why: 'One working copy produces enough protein to keep the control, so both copies must be lost before control is lost.' }
  ],
  geneexpr: [
    { kind: 'mcq', marks: 2, prompt: 'A repressor is bound to the promoter. What happens to the mRNA and protein?',
      draft: { choices: ['No new mRNA is made, the existing mRNA is broken down and protein stops being made', 'More mRNA is made', 'The mRNA lasts longer', 'The protein is made faster'], correct: 0 },
      hint: 'Run it with the repressor bound.', why: 'RNA polymerase cannot bind, so there is no transcription.' },
    { kind: 'number', marks: 1, prompt: 'By roughly what factor does an activator bound to the enhancer speed up transcription?',
      draft: { value: 5, tol: 0, unit: 'times' }, hint: 'Compare the runs with and without the activator.', why: 'Transcription is about five times faster, so there is much more mRNA and protein.' },
    { kind: 'mcq', marks: 2, prompt: 'The mRNA half-life is increased from 10 minutes to 240 minutes. What is the effect on the protein?',
      draft: { choices: ['More protein is made, because the mRNA builds up and is translated many times', 'Less protein is made', 'No difference', 'The gene is switched off'], correct: 0 },
      hint: 'Compare the two half-lives with the same transcription.', why: 'Long-lived mRNA persists, so each mRNA molecule can be translated again and again.' }
  ],
  naturalsel: [
    { kind: 'match', marks: 3, prompt: 'Match each habitat to the type of selection.',
      draft: { pairs: [{ l: 'Dark bark only', r: 'Directional' }, { l: 'Medium bark only', r: 'Stabilising' }, { l: 'Pale rocks and dark soil', r: 'Disruptive' }] },
      hint: 'Run each habitat and watch the mean colour and the spread.', why: 'Directional selection shifts the mean. Stabilising selection removes the extremes. Disruptive selection favours both extremes.' },
    { kind: 'mcq', marks: 2, prompt: 'The body colour is acquired, not inherited. Does the population evolve?',
      draft: { choices: ['No, because survivors cannot pass the colour on', 'Yes, as fast as before', 'Yes, but more slowly', 'It evolves in the opposite direction'], correct: 0 },
      hint: 'Choose acquired and run it.', why: 'Only heritable traits evolve. An acquired colour is not passed on by alleles.' },
    { kind: 'mcq', marks: 1, prompt: 'There are no predators. What happens to the mean colour?',
      draft: { choices: ['It stays about the same', 'It becomes darker', 'It becomes paler', 'It splits into two'], correct: 0 },
      hint: 'Choose No predators.', why: 'With no selection pressure, there is no systematic change.' }
  ],
  climatesim: [
    { kind: 'mcq', marks: 2, prompt: 'What is a positive feedback in the climate system?',
      draft: { choices: ['A process that amplifies the original warming, such as less ice reflecting less sunlight', 'A process that reduces warming', 'A process that has no effect', 'A cause of cooling'], correct: 0 },
      hint: 'Read the note under the graph.', why: 'Less ice reflects less sunlight, so more heat is absorbed and more ice melts. Thawing permafrost and fires release more carbon.' },
    { kind: 'order', marks: 3, prompt: 'Run each emissions path to 2050 with the feedbacks on. Order the paths from the highest to the lowest CO₂ in 2050.',
      draft: { items: ['Keep rising', 'Stay the same', 'Cut to net zero by 2060'] }, hint: 'Read the CO₂ in the result after each run.', why: 'About 481, 470 and 449 ppm. Rising emissions add the most CO₂, and a cut to net zero by 2060 adds the least.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does switching the feedbacks off change the result?',
      draft: { choices: ['Without feedbacks, warming follows CO₂ alone, so there is less warming', 'The CO₂ rises more', 'The feedbacks cool the Earth', 'It makes no difference'], correct: 0 },
      hint: 'Compare the warming with and without the feedbacks.', why: 'The feedbacks add extra warming on top of the effect of CO₂.' }
  ],
  coralsim: [
    { kind: 'number', marks: 1, prompt: 'What is the pH of the sea at today’s CO₂ of 420 ppm?',
      draft: { value: 8.1, tol: 0.05, unit: '' }, hint: 'Choose 420 ppm and read the pH.', why: 'At 420 ppm the pH is about 8.1.' },
    { kind: 'mcq', marks: 2, prompt: 'The summer sea is 3 °C above the usual maximum. What happens to the corals?',
      draft: { choices: ['They bleach and many die', 'They grow faster', 'Nothing changes', 'They calcify more'], correct: 0 },
      hint: 'Set the temperature slider to 3 and run it.', why: 'The water stays too warm for too long, so the corals expel their zooxanthellae. This is bleaching.' },
    { kind: 'mcq', marks: 2, prompt: 'At 700 ppm CO₂ the pH is lower. What is the effect on the reef?',
      draft: { choices: ['Calcification is slower, because there are fewer carbonate ions', 'Calcification is faster', 'The corals bleach at once', 'There is no effect'], correct: 0 },
      hint: 'Choose 700 ppm and read the summary.', why: 'Lower pH means fewer carbonate ions, so the corals build their skeletons more slowly.' }
  ],
  succsim: [
    { kind: 'order', marks: 4, prompt: 'Put the stages of primary succession in order.',
      draft: { items: ['Bare ground', 'Lichens and mosses', 'Grasses and herbs', 'Shrubs', 'Young woodland', 'Climax forest'] }, hint: 'Run the bare rock start and watch the stage.', why: 'Pioneers build soil, which allows larger plants to grow. The community changes until it reaches the climax.' },
    { kind: 'mcq', marks: 2, prompt: 'Why is secondary succession faster than primary succession?',
      draft: { choices: ['Soil, seeds and roots remain', 'It has fewer species', 'There is more rock', 'There are no pioneers'], correct: 0 },
      hint: 'Compare the two starting points.', why: 'On abandoned farmland the soil is already there, so plants can grow at once.' },
    { kind: 'mcq', marks: 2, prompt: 'Sheep graze the land. What happens to succession?',
      draft: { choices: ['It is arrested at an earlier stage, because grazing removes tree seedlings', 'It is faster', 'It reaches the climax sooner', 'It starts again from bare rock'], correct: 0 },
      hint: 'Choose sheep grazing and run it.', why: 'The community is held at an earlier stage, a plagioclimax, by human influence.' }
  ],
  hormones: [
    { kind: 'mcq', marks: 2, prompt: 'Move the day slider to day 14. Which hormone surges to trigger ovulation?',
      draft: { choices: ['LH', 'Progesterone', 'FSH alone', 'Oestrogen alone'], correct: 0 },
      hint: 'Show only LH and look at the peak.', why: 'An LH surge around day 14 makes the follicle release the egg.' },
    { kind: 'number', marks: 2, prompt: 'On which day of the cycle is progesterone highest?',
      draft: { value: 22, tol: 1, unit: 'day' }, hint: 'Show only progesterone.', why: 'The corpus luteum makes progesterone, which peaks in the luteal phase at about day 22 and keeps the uterine lining in place.' },
    { kind: 'mcq', marks: 2, prompt: 'Look at days 6 to 13. What happens to oestrogen, and what does it do?',
      draft: { choices: ['It rises and the uterine lining rebuilds', 'It falls and the lining is shed', 'It stays at zero', 'It is at its lowest and the egg is released'], correct: 0 },
      hint: 'Move the day slider through the follicle growth phase.', why: 'The growing follicle makes more oestrogen, which repairs and thickens the lining.' }
  ],
  viruscompare: [
    { kind: 'mcq', marks: 2, prompt: 'Compare any two viruses. Which two features does every virus have?',
      draft: { choices: ['Genetic material and a protein capsid', 'An envelope and a tail', 'DNA and an envelope', 'Ribosomes and a capsid'], correct: 0 },
      hint: 'Look at the rows that are the same for every pair.', why: 'Viruses have DNA or RNA inside a capsid. Only some have an envelope, and none have ribosomes.' },
    { kind: 'classify', marks: 3, prompt: 'Sort each virus by whether it has a lipid envelope.',
      draft: { groups: ['Enveloped', 'Not enveloped'], items: [{ t: 'HIV-1', g: 0 }, { t: 'SARS-CoV-2', g: 0 }, { t: 'Influenza A', g: 0 }, { t: 'Tobacco mosaic virus', g: 1 }, { t: 'Phage phiX174', g: 1 }, { t: 'Adenovirus', g: 1 }] },
      hint: 'Choose each virus and read the Envelope row.', why: 'HIV, SARS-CoV-2 and influenza take a membrane from the host cell. The other three have only a capsid.' },
    { kind: 'match', marks: 3, prompt: 'Match each virus to its host.',
      draft: { pairs: [{ l: 'Bacteriophage lambda', r: 'The bacterium E. coli' }, { l: 'Tobacco mosaic virus', r: 'Tobacco and other plants' }, { l: 'HIV-1', r: 'CD4 helper T cells' }] },
      hint: 'Read the Host row for each virus.', why: 'Each virus has surface proteins that fit receptors on its own host cell only.' }
  ],
  phage: [
    { kind: 'number', marks: 2, prompt: 'Choose the lytic cycle and run it to the end. About how many new phages are released when the cell bursts?',
      draft: { value: 50, tol: 5, unit: 'phages' }, hint: 'Read the free phages line on the graph.', why: 'The cell makes about 50 new phages, then bursts. This is lysis.' },
    { kind: 'mcq', marks: 2, prompt: 'In the lysogenic cycle, what happens to the viral DNA after it is injected?',
      draft: { choices: ['It joins the bacterial chromosome and is copied each time the cell divides', 'It makes new phages at once', 'It is destroyed by the cell', 'It stays outside the cell'], correct: 0 },
      hint: 'Choose the lysogenic cycle and read the description.', why: 'The inserted viral DNA is a prophage. It is copied with the bacterial chromosome until something triggers the lytic cycle.' },
    { kind: 'mcq', marks: 2, prompt: 'Which cycle kills the host bacterium straight away?',
      draft: { choices: ['The lytic cycle', 'The lysogenic cycle', 'Both, in the same way', 'Neither'], correct: 0 },
      hint: 'Run both cycles and compare the bacteria.', why: 'In the lytic cycle the cell bursts. In the lysogenic cycle the cell lives and divides, carrying the prophage.' }
  ],
  virevo: [
    { kind: 'mcq', marks: 2, prompt: 'Why does an RNA virus such as HIV become drug resistant faster than a DNA virus?',
      draft: { choices: ['Its copying has no proofreading, so mutations arise far more often', 'It has more genes', 'It copies itself more slowly', 'It is bigger'], correct: 0 },
      hint: 'Compare the mutation rates in the model description.', why: 'With no proofreading, there are many more mutants, so resistant ones already exist before treatment.' },
    { kind: 'number', marks: 2, prompt: 'Choose the RNA virus with one antiviral drug. About how many resistant mutants already exist when treatment starts?',
      draft: { value: 300000, tol: 10000, unit: 'mutants' }, hint: 'Read the sentence under the graph before day 5.', why: 'About 10¹⁰ virus particles × a mutation rate of 3 × 10⁻⁵ is 300 000.' },
    { kind: 'mcq', marks: 2, prompt: 'Why is combination therapy with three drugs so effective?',
      draft: { choices: ['A virus needs resistance to all three at once, which is extremely unlikely', 'Each drug works three times better', 'It stops the virus mutating', 'It kills the host cells'], correct: 0 },
      hint: 'Run it with three drugs and look at the resistant line.', why: 'The chance of one virus having three resistance mutations is the product of three very small probabilities.' }
  ],
  drift: [
    { kind: 'number', marks: 2, prompt: 'The vaccine is never updated. After 3 years of drift, what percentage of the antibodies still match? Read the graph at 15 s of model time.',
      draft: { value: 38, tol: 5, unit: '%' }, hint: 'Choose Keep the same vaccine and Normal years.', why: 'Each year the spikes change a little more, so the match falls steadily. After 3 years it is about 38%.' },
    { kind: 'mcq', marks: 2, prompt: 'The vaccine is updated every year. What happens to the match?',
      draft: { choices: ['It stays high, because each year antibodies are made against the current strain', 'It falls to zero', 'It rises above 100%', 'It does not change from the first year'], correct: 0 },
      hint: 'Choose Update the vaccine every year.', why: 'Updating the vaccine keeps the antibodies fitting the spikes that are currently in circulation.' },
    { kind: 'mcq', marks: 2, prompt: 'What is the difference between antigenic drift and antigenic shift?',
      draft: { choices: ['Drift is small mutations in H; shift brings a new H subtype, so old antibodies hardly fit', 'Drift needs two viruses; shift does not', 'Drift makes the virus harmless; shift does not', 'There is no difference'], correct: 0 },
      hint: 'Run the shift event in year 4.', why: 'Drift is gradual. Shift is a sudden change when a new subtype appears, so the match drops almost to zero.' }
  ],
  osmolive: [
    { kind: 'mcq', marks: 2, prompt: 'The left has 5 sucrose molecules and the right has 30. Which side gains water?',
      draft: { choices: ['The right, because it has the lower water potential', 'The left, because it has more water', 'Neither side', 'Both sides gain water'], correct: 0 },
      hint: 'Run it and watch the lines on the graph.', why: 'Water moves by osmosis from higher water potential (less solute) to lower (more solute).' },
    { kind: 'mcq', marks: 2, prompt: 'Both sides have the same amount of sucrose. What do you see?',
      draft: { choices: ['Water crosses both ways at the same rate, so there is no net movement', 'Water stops crossing', 'Water all moves to the left', 'Sucrose crosses the membrane'], correct: 0 },
      hint: 'Set both sliders equal and run it.', why: 'The molecules keep moving, but the movement is equal in both directions.' },
    { kind: 'mcq', marks: 2, prompt: 'Why can the sucrose molecules not cross the membrane?',
      draft: { choices: ['They are too big for the pores', 'They are made of water', 'They are charged', 'They move too fast'], correct: 0 },
      hint: 'Read the description above the simulation.', why: 'The membrane is partially permeable, so small water molecules pass through but sucrose does not.' }
  ],
  pollentube: [
    { kind: 'number', marks: 2, prompt: 'Which sucrose concentration (in %) gives the best germination at 25 °C? Try 0, 10, 20 and 30.',
      draft: { value: 10, tol: 2, unit: '%' }, hint: 'Run each concentration and compare the percentage germinated.', why: 'The best sucrose is around 10 to 12%, which balances water uptake with the grain.' },
    { kind: 'mcq', marks: 2, prompt: 'At 30% sucrose very few grains germinate. Why?',
      draft: { choices: ['Water leaves the grains by osmosis', 'The agar is too cold', 'The enzymes are denatured', 'There is not enough sugar'], correct: 0 },
      hint: 'Read the message in the result.', why: 'A very concentrated solution has a lower water potential than the grain, so water leaves.' },
    { kind: 'mcq', marks: 2, prompt: 'At 40 °C the pollen does not germinate. What is the cause?',
      draft: { choices: ['Enzymes are denatured', 'Water leaves by osmosis', 'There is too much oxygen', 'The sucrose evaporates'], correct: 0 },
      hint: 'Set the temperature to 40 °C and run it.', why: 'High temperature changes the shape of the enzymes, so metabolism stops.' }
  ],
  quorumsim: [
    { kind: 'mcq', marks: 2, prompt: 'In the open sea, the bacteria never glow. Why?',
      draft: { choices: ['Autoinducer diffuses away as fast as it is made, so it never reaches the threshold', 'The sea is too salty', 'There is no oxygen', 'The bacteria cannot divide'], correct: 0 },
      hint: 'Choose open sea and run it.', why: 'Quorum sensing needs a high concentration, which can only happen when the cells are in a confined space.' },
    { kind: 'mcq', marks: 2, prompt: 'In the light organ, the glow starts only after the population has grown. Why?',
      draft: { choices: ['The concentration of autoinducer rises with the number of cells', 'The cells have to learn to glow', 'The squid switches the light on', 'The cells are getting older'], correct: 0 },
      hint: 'Watch the graph and the cell number.', why: 'Each cell adds autoinducer. When the concentration passes the threshold, all the cells switch on lux genes together.' },
    { kind: 'mcq', marks: 2, prompt: 'The threshold is raised from 50 to 80. What happens to the time before the cells glow?',
      draft: { choices: ['It is longer, because more autoinducer is needed', 'It is shorter', 'It does not change', 'The cells never glow'], correct: 0 },
      hint: 'Run it with both thresholds.', why: 'A higher threshold needs a bigger population, so it takes longer.' }
  ],
  speciation: [
    { kind: 'mcq', marks: 2, prompt: 'A river separates the groups, with different habitats and large groups. After 30 s, what are the hybrids like?',
      draft: { choices: ['Almost infertile, so there are two species', 'Fully fertile', 'More fertile than their parents', 'There are no hybrids'], correct: 0 },
      hint: 'Run it and read the hybrid fertility line.', why: 'Different selection and no gene flow made the groups diverge until their hybrids are infertile.' },
    { kind: 'mcq', marks: 2, prompt: 'There is no barrier between the groups. What happens?',
      draft: { choices: ['Gene flow keeps them as one species', 'They become two species', 'One group dies out', 'Hybrids become infertile'], correct: 0 },
      hint: 'Set the barrier to none and run it.', why: 'Interbreeding spreads alleles between the groups, so they do not diverge.' },
    { kind: 'mcq', marks: 2, prompt: 'There is a river but the habitats are the same on both sides. How fast do the groups diverge?',
      draft: { choices: ['Slowly, because there is no different selection', 'Faster than with different habitats', 'They merge', 'They become two species at once'], correct: 0 },
      hint: 'Choose the same habitats and run it.', why: 'Without different selection, the groups change only by mutation and drift, which is slow in large groups.' }
  ],
  molclock: [
    { kind: 'number', marks: 2, prompt: 'Set the mutation rate to 2 with long generation time. How many differences per 100 bases does the expected line reach at 60 million years?',
      draft: { value: 12, tol: 1, unit: 'differences' }, hint: 'Read the grey expected line at the end.', why: '60 million years × 2 per 10 million years = 12 differences.' },
    { kind: 'number', marks: 2, prompt: 'The rate is 3 differences per 100 bases per 10 million years. Two species differ at 9 places per 100 bases. How many million years ago did they split?',
      draft: { value: 30, tol: 1, unit: 'million years' }, hint: 'Divide the differences by the rate.', why: '9 ÷ 3 = 3 intervals of 10 million years, so 30 million years.' },
    { kind: 'mcq', marks: 2, prompt: 'Set the mutation rate to 6 and run it. When the differences pass 30 per 100 bases, why does the clock become less reliable?',
      draft: { choices: ['Some sites have changed twice, so the count no longer rises steadily with time', 'The mutation rate falls to zero', 'The DNA gets shorter', 'Both lineages stop mutating'], correct: 0 },
      hint: 'Read the message once the differences exceed 30.', why: 'A site that mutates twice may change back or change again, so extra mutations are hidden. The clock is most reliable for small numbers of differences.' }
  ],
  hydration: [
    { kind: 'classify', marks: 3, prompt: 'Add each substance to water. Sort it as hydrophilic or hydrophobic.',
      draft: { groups: ['Hydrophilic', 'Hydrophobic'], items: [{ t: 'Sodium chloride', g: 0 }, { t: 'Glucose', g: 0 }, { t: 'Oil', g: 1 }] },
      hint: 'Run each substance and see whether it spreads through the water.', why: 'Salt (ionic) and glucose (polar) form attractions with water and dissolve. Oil is non-polar and stays in droplets.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does oil not dissolve in water?',
      draft: { choices: ['It is non-polar, so it cannot form hydrogen bonds with water', 'It is too dense', 'It is too hot', 'It has no mass'], correct: 0 },
      hint: 'Read the message while the oil run is playing.', why: 'Water molecules bond to each other and push the non-polar oil together into a layer.' },
    { kind: 'mcq', marks: 2, prompt: 'What happens to the rate of dissolving when the water is warmer and the mixture is stirred?',
      draft: { choices: ['It is faster', 'It is slower', 'It does not change', 'Nothing dissolves'], correct: 0 },
      hint: 'Run salt at 5 °C, then at 80 °C with Stir ticked.', why: 'Particles move faster in warm water, and stirring brings fresh water to the solute.' }
  ],
  habzone: [
    { kind: 'number', marks: 2, prompt: 'Choose a Sun-like star, 1 AU and an Earth-like atmosphere. What is the surface temperature?',
      draft: { value: 15, tol: 1, unit: '°C' }, hint: 'Read the temperature graph.', why: 'The greenhouse effect warms the planet from about −18 °C to about 15 °C, so water is liquid.' },
    { kind: 'mcq', marks: 2, prompt: 'The same planet at 1 AU has no atmosphere. What happens to its water?',
      draft: { choices: ['It stays frozen, because there is no greenhouse effect', 'It boils', 'It is liquid', 'It disappears at once'], correct: 0 },
      hint: 'Change the atmosphere to None.', why: 'Without a greenhouse effect the surface is about −18 °C, below the freezing point.' },
    { kind: 'mcq', marks: 2, prompt: 'Where is the habitable zone of a red dwarf, compared with the Sun?',
      draft: { choices: ['Much closer to the star', 'Further from the star', 'In the same place', 'There is no habitable zone'], correct: 0 },
      hint: 'Choose the red dwarf and look at the shaded zone.', why: 'A dim star gives out less energy, so a planet must be nearer to receive the same heat.' }
  ],
  polysac: [
    { kind: 'mcq', marks: 2, prompt: 'Which polysaccharide releases glucose fastest, and why?',
      draft: { choices: ['Glycogen, because its many branches give many free ends for enzymes', 'Cellulose, because it is straight', 'Amylose, because it is unbranched', 'Amylopectin, because it is the largest'], correct: 0 },
      hint: 'Run glycogen and amylose and compare the graphs.', why: 'Enzymes work in from the free ends, and a highly branched molecule has many ends at once.' },
    { kind: 'mcq', marks: 2, prompt: 'What percentage of cellulose is hydrolysed to glucose by these enzymes?',
      draft: { choices: ['0%, because they cannot break the β-1,4 bonds', 'All of it', 'Half of it', 'It depends on the temperature'], correct: 0 },
      hint: 'Run cellulose.', why: 'Human digestive enzymes cannot break β-1,4 glycosidic bonds, so cellulose passes through as fibre.' },
    { kind: 'match', marks: 4, prompt: 'Match each polysaccharide to its structure.',
      draft: { pairs: [{ l: 'Amylose', r: 'Unbranched α-glucose chain' }, { l: 'Amylopectin', r: 'α-glucose with some 1,6 branches' }, { l: 'Glycogen', r: 'Highly branched α-glucose' }, { l: 'Cellulose', r: 'Straight chains of β-glucose' }] },
      hint: 'Read the choices in the menu.', why: 'The branching and the type of glucose decide how each polysaccharide is used and digested.' }
  ],
  compart: [
    { kind: 'mcq', marks: 2, prompt: 'Choose the prokaryote and look at stage 2. What is happening?',
      draft: { choices: ['Ribosomes start translating the mRNA before transcription has finished', 'Introns are removed', 'The mRNA leaves the nucleus', 'The protein is released'], correct: 0 },
      hint: 'Read the description for each stage.', why: 'With no nucleus, transcription and translation happen at the same time in the same place.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose the eukaryote and look at stage 2. What happens to the mRNA before translation?',
      draft: { choices: ['Introns are removed inside the nucleus', 'It is translated at once', 'It is destroyed', 'It is copied into DNA'], correct: 0 },
      hint: 'Read the description for stage 2.', why: 'Splicing removes introns while the mRNA is still in the nucleus, away from ribosomes.' },
    { kind: 'classify', marks: 3, prompt: 'Sort each statement by the type of cell.',
      draft: { groups: ['Prokaryote', 'Eukaryote'], items: [{ t: 'Translation starts before transcription ends', g: 0 }, { t: 'mRNA leaves through nuclear pores', g: 1 }, { t: 'mRNA is made next to the ribosomes', g: 0 }, { t: 'mRNA is processed before translation', g: 1 }] },
      hint: 'Step through the stages for each cell type.', why: 'A nucleus separates the two stages in eukaryotes, which allows the mRNA to be edited first.' }
  ],
  proteinpath: [
    { kind: 'order', marks: 4, prompt: 'Choose the secreted protein. Put its route in order.',
      draft: { items: ['The gene is transcribed in the nucleus', 'A ribosome on the rough ER makes the protein', 'A transport vesicle carries it to the Golgi', 'The Golgi modifies and packages it', 'A secretory vesicle fuses with the plasma membrane'] },
      hint: 'Run it and follow the red protein.', why: 'The protein goes nucleus, rough ER, Golgi, then leaves by exocytosis.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose the cytosol protein. Why is it made by a free ribosome?',
      draft: { choices: ['It has no ER signal sequence', 'It is too large for the ER', 'It is made in the nucleus', 'It needs a vesicle'], correct: 0 },
      hint: 'Read step 2 of the run.', why: 'Only proteins with a signal sequence are taken to the rough ER. The others stay in the cytosol.' },
    { kind: 'mcq', marks: 2, prompt: 'How does a lysosome enzyme reach the lysosome?',
      draft: { choices: ['The Golgi packages it in a coated vesicle that fuses with the lysosome', 'It diffuses from the nucleus', 'It is made inside the lysosome', 'It is carried by the plasma membrane'], correct: 0 },
      hint: 'Choose the lysosome enzyme and read the last two steps.', why: 'The Golgi tags it, packages it in a clathrin-coated vesicle, and the vesicle fuses with the lysosome.' }
  ],
  express: [
    { kind: 'mcq', marks: 2, prompt: 'Compare a beta cell with a muscle cell. What is different between them?',
      draft: { choices: ['Which genes are switched on, not which genes they have', 'The number of genes they have', 'Which genes they have', 'The type of DNA'], correct: 0 },
      hint: 'Choose each cell and read the expressed genes.', why: 'Every cell has the same genome. Differentiation switches different genes on.' },
    { kind: 'mcq', marks: 2, prompt: 'Which genes are switched on in every cell type, and why?',
      draft: { choices: ['Housekeeping genes, for respiration and ribosomes, which every cell needs', 'Only insulin', 'Only the genes for the cell’s special job', 'No genes are on in every cell'], correct: 0 },
      hint: 'Look at genes 1 and 2 for each cell.', why: 'All cells respire and make proteins, so they need these genes.' },
    { kind: 'match', marks: 4, prompt: 'Match each cell to the specialised protein it makes.',
      draft: { pairs: [{ l: 'Red blood cell', r: 'Haemoglobin' }, { l: 'Beta cell', r: 'Insulin' }, { l: 'Muscle cell', r: 'Myosin and actin' }, { l: 'Rod cell', r: 'Rhodopsin' }] },
      hint: 'Choose each cell and read the third gene.', why: 'Each cell type switches on the gene for the protein that gives it its job.' }
  ],
  gengineer: [
    { kind: 'order', marks: 4, prompt: 'Put the steps of making human insulin in bacteria in order.',
      draft: { items: ['Cut out the insulin gene with a restriction enzyme', 'Cut the plasmid with the same enzyme', 'Join them with DNA ligase', 'Put the plasmid into a bacterium', 'Grow the bacteria in a fermenter'] },
      hint: 'Run it with the same enzyme.', why: 'The recombinant plasmid is made first, then the bacteria multiply and make the insulin.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose two different restriction enzymes. What goes wrong?',
      draft: { choices: ['The sticky ends do not match, so the gene cannot join the plasmid', 'The gene is too small', 'The plasmid cannot be cut', 'The bacteria die'], correct: 0 },
      hint: 'Run it and read the message at step 3.', why: 'Sticky ends can only pair if they were made by the same enzyme.' },
    { kind: 'mcq', marks: 2, prompt: 'What is the job of DNA ligase?',
      draft: { choices: ['It joins the sugar–phosphate backbones of the gene and the plasmid', 'It cuts DNA', 'It copies DNA', 'It makes mRNA'], correct: 0 },
      hint: 'Read step 3.', why: 'Ligase makes the covalent bonds that seal the recombinant plasmid.' }
  ],
  dolly: [
    { kind: 'mcq', marks: 2, prompt: 'Dolly was born at stage 6. Which sheep is she genetically identical to?',
      draft: { choices: ['Sheep A, the donor of the nucleus', 'Sheep B, the egg donor', 'Sheep C, the surrogate', 'None of them'], correct: 0 },
      hint: 'Read stage 6.', why: 'Her nuclear DNA came from the udder cell of sheep A.' },
    { kind: 'mcq', marks: 2, prompt: 'Why was the nucleus removed from the egg at stage 2?',
      draft: { choices: ['So that the egg’s own DNA is not in the embryo', 'To make the egg bigger', 'To stop it dividing', 'To fuse it with sheep C'], correct: 0 },
      hint: 'Read stage 2.', why: 'The empty egg gives the cytoplasm only. The nucleus from sheep A supplies all the nuclear DNA.' },
    { kind: 'number', marks: 1, prompt: 'How many attempts did it take to produce Dolly?',
      draft: { value: 277, tol: 0, unit: 'attempts' }, hint: 'Read stage 6.', why: 'It took 277 attempts, which shows that the method is inefficient.' }
  ],
  cellcompare: [
    { kind: 'classify', marks: 3, prompt: 'Compare the cells and sort each by whether it has a cell wall.',
      draft: { groups: ['Has a cell wall', 'No cell wall'], items: [{ t: 'Bacterium', g: 0 }, { t: 'Plant cell', g: 0 }, { t: 'Fungal cell', g: 0 }, { t: 'Animal cell', g: 1 }, { t: 'Skeletal muscle fibre', g: 1 }] },
      hint: 'Read the Cell wall row.', why: 'Bacteria, plants and fungi have walls (made of different materials). Animal cells do not.' },
    { kind: 'mcq', marks: 2, prompt: 'Why is a skeletal muscle fibre called atypical?',
      draft: { choices: ['It forms from many cells fusing, so it has many nuclei', 'It has no nucleus', 'It has a cell wall', 'It is a prokaryote'], correct: 0 },
      hint: 'Choose the muscle fibre and read the note.', why: 'One long fibre with continuous cytoplasm and many nuclei challenges the idea that a cell has one nucleus.' },
    { kind: 'mcq', marks: 2, prompt: 'What is unusual about a mature mammalian red blood cell?',
      draft: { choices: ['It has lost its nucleus', 'It has many nuclei', 'It has chloroplasts', 'It has a cell wall'], correct: 0 },
      hint: 'Choose the red blood cell and read the Nucleus row.', why: 'It loses its nucleus as it matures, which leaves more room for haemoglobin.' }
  ],
  endosym: [
    { kind: 'multi', marks: 3, prompt: 'Select the evidence that supports endosymbiosis.',
      draft: { choices: [{ t: 'A double membrane', ok: true }, { t: 'Their own circular, naked DNA', ok: true }, { t: '70S ribosomes', ok: true }, { t: 'Linear DNA with histones', ok: false }, { t: '80S ribosomes', ok: false }] },
      hint: 'Run it and read the evidence panel.', why: 'Mitochondria and chloroplasts resemble bacteria: double membrane, circular DNA, 70S ribosomes and binary fission.' },
    { kind: 'mcq', marks: 2, prompt: 'How did the aerobic bacterium become a mitochondrion?',
      draft: { choices: ['It was engulfed but not digested, and it supplied ATP to the host', 'It was digested', 'It fused with the nucleus', 'It was made by the cell'], correct: 0 },
      hint: 'Read the messages between 4 s and 14 s.', why: 'The host and the bacterium both gained from the relationship, so it was kept.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose Mitochondria only. Which cells have descendants of this event?',
      draft: { choices: ['Animals, plants and fungi', 'Only plants', 'Only bacteria', 'None'], correct: 0 },
      hint: 'Run it and read the message after 14 s.', why: 'All eukaryotes have mitochondria. Chloroplasts came later, in plants and algae only.' }
  ],
  cristae: [
    { kind: 'mcq', marks: 2, prompt: 'Why does folding the inner membrane make more ATP?',
      draft: { choices: ['It gives more membrane, so there is room for more ATP synthase', 'It makes the membrane thinner', 'It lets in more oxygen', 'It makes the organelle bigger'], correct: 0 },
      hint: 'Run it with 0 folds and again with 12.', why: 'ATP synthase sits in the membrane, so a larger membrane area holds more of it.' },
    { kind: 'number', marks: 2, prompt: 'Choose the mitochondrion with 8 cristae. How many times larger is the membrane area than an unfolded organelle?',
      draft: { value: 5.4, tol: 0.2, unit: '×' }, hint: 'Read the message under the graph.', why: 'The model gives 1 + 8 × 0.55 = 5.4 times the area.' },
    { kind: 'mcq', marks: 2, prompt: 'The number of folds is set to 0. How does the ATP made compare with the “no folds” line?',
      draft: { choices: ['It is the same', 'It is higher', 'It is lower', 'It is zero'], correct: 0 },
      hint: 'Set the slider to 0 and run it.', why: 'With no folds, the membrane area is the same as the unfolded organelle.' }
  ],
  division: [
    { kind: 'mcq', marks: 2, prompt: 'Compare mitosis with meiosis. What are the products of each?',
      draft: { choices: ['Mitosis: two identical cells. Meiosis: four different haploid cells', 'Mitosis: four cells. Meiosis: two cells', 'Both: two diploid cells', 'Both: four identical cells'], correct: 0 },
      hint: 'Run each one to the end.', why: 'Mitosis copies a cell. Meiosis halves the chromosome number and shuffles the alleles.' },
    { kind: 'number', marks: 2, prompt: 'Choose mitosis. What is the relative DNA content of a cell at metaphase (the graph starts at 2 in G1)?',
      draft: { value: 4, tol: 0, unit: '' }, hint: 'Read the graph during metaphase.', why: 'DNA doubled in S phase, and has not yet been shared out between two cells.' },
    { kind: 'order', marks: 4, prompt: 'Put the stages of mitosis in order.',
      draft: { items: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase', 'Cytokinesis'] },
      hint: 'Run mitosis and read the stage names.', why: 'Chromosomes condense, line up, separate, form new nuclei, then the cell divides.' }
  ],
  stemcell: [
    { kind: 'number', marks: 2, prompt: 'Set 4 divisions. How many cells are there at the end of the divisions?',
      draft: { value: 16, tol: 0, unit: 'cells' }, hint: 'Read the number of cells on the graph.', why: 'Each division doubles the number of cells, so 2⁴ = 16.' },
    { kind: 'mcq', marks: 2, prompt: 'What happens to the genes in a cell when it differentiates?',
      draft: { choices: ['Some genes are switched on and others are switched off', 'The cell loses the genes it does not need', 'All genes are switched on', 'New genes are made'], correct: 0 },
      hint: 'Read the message once the signal arrives.', why: 'All cells keep the same genes. Differentiation changes which are expressed.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does a red blood cell have no nucleus?',
      draft: { choices: ['There is more room for haemoglobin to carry oxygen', 'It never needs DNA', 'It divides faster', 'It is not a cell'], correct: 0 },
      hint: 'Choose the red blood cell signal and read the job.', why: 'Losing the nucleus makes space for more haemoglobin.' }
  ],
  organise: [
    { kind: 'order', marks: 4, prompt: 'Put the levels of organisation in order, from smallest to largest.',
      draft: { items: ['Cell', 'Tissue', 'Organ', 'Organ system', 'Organism'] },
      hint: 'Zoom out one level at a time.', why: 'Cells form tissues, tissues form organs, organs form systems, and systems form the organism.' },
    { kind: 'match', marks: 4, prompt: 'Choose the digestive system example. Match each level to its example.',
      draft: { pairs: [{ l: 'Cell', r: 'Muscle cell' }, { l: 'Tissue', r: 'Muscle tissue' }, { l: 'Organ', r: 'Stomach' }, { l: 'Organ system', r: 'Digestive system' }] },
      hint: 'Zoom out through the five levels.', why: 'The stomach is an organ made of several tissues, including muscle tissue.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose the plant example. At what level of organisation is the leaf?',
      draft: { choices: ['An organ', 'A tissue', 'A cell', 'An organ system'], correct: 0 },
      hint: 'Set the zoom to level 3.', why: 'A leaf is made of different tissues, such as palisade tissue, working together.' }
  ],
  alive: [
    { kind: 'classify', marks: 3, prompt: 'Test each thing. Is it living or non-living?',
      draft: { groups: ['Living', 'Non-living'], items: [{ t: 'A cat', g: 0 }, { t: 'A mango tree', g: 0 }, { t: 'A bacterium', g: 0 }, { t: 'A car', g: 1 }, { t: 'A fire', g: 1 }, { t: 'A salt crystal', g: 1 }] },
      hint: 'Run each and count the characteristics.', why: 'Living things are made of cells and show all seven characteristics at some stage.' },
    { kind: 'number', marks: 2, prompt: 'How many of the seven characteristics does a fire seem to show?',
      draft: { value: 5, tol: 0, unit: '' }, hint: 'Choose the fire and read the score.', why: 'Fire moves, respires (burns), grows, excretes and takes in fuel. It does not sense or reproduce, and it is not made of cells.' },
    { kind: 'mcq', marks: 2, prompt: 'A dry bean seed shows very few characteristics. Is it alive?',
      draft: { choices: ['Yes, it is dormant and respires slowly', 'No, because it does not grow', 'No, because it cannot move', 'It is neither alive nor dead'], correct: 0 },
      hint: 'Choose the seed and read the explanation.', why: 'Given water and warmth, a seed grows and shows all the characteristics.' }
  ],
  conserve: [
    { kind: 'mcq', marks: 2, prompt: 'Run the default setting (fast habitat loss, heavy poaching, no actions). What is the Red List category at the end?',
      draft: { choices: ['Critically Endangered', 'Least Concern', 'Vulnerable', 'The population grows'], correct: 0 },
      hint: 'Read the category in the message.', why: 'Both threats together cut the population by more than 80%.' },
    { kind: 'mcq', marks: 2, prompt: 'Now tick the reserve and captive breeding. How does the result differ?',
      draft: { choices: ['A much larger population, because poaching falls and animals are added', 'No difference', 'A smaller population', 'The rhinos go extinct sooner'], correct: 0 },
      hint: 'Run it with both actions ticked.', why: 'The rangers cut poaching and keep habitat. Breeding adds animals.' },
    { kind: 'mcq', marks: 2, prompt: 'What is the difference between in situ and ex situ conservation?',
      draft: { choices: ['In situ protects the species in its natural habitat; ex situ keeps it elsewhere, for example in captivity', 'In situ is in zoos; ex situ is in reserves', 'There is no difference', 'In situ means breeding only'], correct: 0 },
      hint: 'Read the note at the end of the run.', why: 'Ex situ methods can add animals back but cannot replace the habitat.' }
  ],
  memtransport: [
    { kind: 'match', marks: 4, prompt: 'Match each substance to its route across the membrane.',
      draft: { pairs: [{ l: 'Oxygen', r: 'Simple diffusion through the bilayer' }, { l: 'Glucose', r: 'Facilitated diffusion by a carrier' }, { l: 'Na⁺ ions', r: 'Facilitated diffusion through a channel' }, { l: 'K⁺ against its gradient', r: 'Active transport by a pump' }] },
      hint: 'Run each substance.', why: 'Small non-polar molecules pass through the lipids. Polar molecules and ions need proteins, and moving against a gradient needs ATP.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose K⁺ and untick “Cell has ATP”. What happens?',
      draft: { choices: ['The pump stops and K⁺ leaks out down its gradient', 'K⁺ moves in faster', 'Nothing changes', 'The cell makes its own ATP'], correct: 0 },
      hint: 'Run it with ATP and then without.', why: 'Active transport needs energy from ATP to move against a gradient.' },
    { kind: 'mcq', marks: 2, prompt: 'Why can oxygen cross the membrane without a protein?',
      draft: { choices: ['It is small and non-polar, so it passes between the phospholipids', 'It is charged', 'It is attached to a carrier', 'It uses ATP'], correct: 0 },
      hint: 'Choose oxygen and read the message.', why: 'The hydrophobic centre of the bilayer lets small non-polar molecules through.' }
  ],
  cascade: [
    { kind: 'mcq', marks: 2, prompt: 'What does amplification mean in this cascade?',
      draft: { choices: ['One hormone molecule leads to millions of glucose molecules', 'The hormone gets bigger', 'The signal is switched off', 'Glucose is stored'], correct: 0 },
      hint: 'Run the default and read the total.', why: 'Each step activates many molecules in the next step, so the signal multiplies.' },
    { kind: 'mcq', marks: 2, prompt: 'Phosphodiesterase is inhibited (as by caffeine). What happens to the glucose released?',
      draft: { choices: ['More is released, because cAMP is not broken down', 'Less is released', 'It stays the same', 'None is released'], correct: 0 },
      hint: 'Run it with both settings and compare the totals.', why: 'The cAMP accumulates, so the response is stronger and lasts longer.' },
    { kind: 'mcq', marks: 2, prompt: 'The number of adrenaline molecules bound is raised from 1 to 10. What happens to the glucose released?',
      draft: { choices: ['It rises, in proportion to the signal', 'It falls', 'It stays the same', 'It stops'], correct: 0 },
      hint: 'Compare the totals at 1 and 10.', why: 'More receptors are activated at the start, and every step multiplies that.' }
  ],
  tipsim: [
    { kind: 'number', marks: 2, prompt: 'Use the default settings (clearing never stops). After 60 years, what percentage of the original rainforest is left?',
      draft: { value: 12, tol: 3, unit: '%' }, hint: 'Read the result at the end of the run.', why: 'The forest passed the tipping point, so dieback continued even without more clearing.' },
    { kind: 'mcq', marks: 2, prompt: 'Clearing is stopped at 15%. What happens?',
      draft: { choices: ['The forest recovers enough rain and does not tip', 'The forest still collapses', 'The savanna spreads east', 'Rainfall falls to zero'], correct: 0 },
      hint: 'Choose 15% in the stop setting and run it.', why: 'Below the threshold, the forest still makes enough of its own rain.' },
    { kind: 'mcq', marks: 2, prompt: 'Why is the tipping point a positive feedback?',
      draft: { choices: ['Less forest gives less rain, which kills more forest', 'More forest gives less rain', 'Rain makes more savanna', 'Clearing is slowed down by rain'], correct: 0 },
      hint: 'Read the message after the tipping point.', why: 'The change makes itself bigger, so it can run on after the cause has stopped.' }
  ],
  mismatchsim: [
    { kind: 'number', marks: 2, prompt: 'Set the spring 3 °C warmer and the birds to use day length. What percentage of food needs are met?',
      draft: { value: 15, tol: 3, unit: '%' }, hint: 'Read the result at the end of the run.', why: 'The caterpillars peak earlier but the chicks hatch on the old date, so most are underfed.' },
    { kind: 'mcq', marks: 2, prompt: 'Keep the 3 °C warming, but let the birds use temperature. What happens to the chicks?',
      draft: { choices: ['Most are fed, because the timing still matches', 'Fewer are fed', 'None are fed', 'The caterpillars stop growing'], correct: 0 },
      hint: 'Change the cue to Temperature and run it.', why: 'The birds shift with the caterpillars, so the peaks are only about 2 days apart.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does a warmer spring cause a mismatch for birds that use day length?',
      draft: { choices: ['Day length does not change, but the caterpillars respond to temperature', 'Day length gets shorter', 'The birds cannot find caterpillars', 'The chicks hatch earlier'], correct: 0 },
      hint: 'Compare the peaks on the graph.', why: 'The two species use different cues, so climate change moves one of them and not the other.' }
  ],
  polysim: [
    { kind: 'number', marks: 2, prompt: 'Set 3 genes with no environmental effect. How many different classes of phenotype appear?',
      draft: { value: 7, tol: 0, unit: 'classes' }, hint: 'Read the message under the histogram.', why: 'With n genes there are 2n + 1 classes, so 3 genes give 7.' },
    { kind: 'mcq', marks: 2, prompt: 'What does an environmental effect do to the distribution?',
      draft: { choices: ['It blurs the classes into a smooth, continuous range', 'It makes more classes', 'It removes the alleles', 'It makes the population smaller'], correct: 0 },
      hint: 'Add an environmental effect of 2 and run it.', why: 'Sunlight on skin, for example, makes small differences between people with the same alleles.' },
    { kind: 'mcq', marks: 2, prompt: 'What happens to the shape of the distribution as the number of genes increases?',
      draft: { choices: ['There are more classes and it is more bell-shaped', 'There are fewer classes', 'It stays as 3 classes', 'It splits into two groups'], correct: 0 },
      hint: 'Compare 1 gene with 6 genes.', why: 'Many genes each add a small amount, so the distribution becomes a smooth normal curve.' }
  ],
  vertkey: [
    { kind: 'mcq', marks: 2, prompt: 'An animal has hair or fur, breathes with lungs and gives birth to live young fed on milk. Which group is it?',
      draft: { choices: ['Mammal', 'Bird', 'Reptile', 'Amphibian'], correct: 0 },
      hint: 'Set the three choices and read the result.', why: 'Hair, lungs and milk are the features of mammals.' },
    { kind: 'mcq', marks: 2, prompt: 'An animal has dry scales, lungs and leathery-shelled eggs laid on land. Which group is it?',
      draft: { choices: ['Reptile', 'Fish', 'Amphibian', 'Bird'], correct: 0 },
      hint: 'Set the three choices.', why: 'Dry scales and leathery eggs on land identify a reptile, such as a crocodile or a snake.' },
    { kind: 'match', marks: 4, prompt: 'Match each body covering to the group.',
      draft: { pairs: [{ l: 'Hair or fur', r: 'Mammal' }, { l: 'Feathers', r: 'Bird' }, { l: 'Wet scales and fins', r: 'Fish' }, { l: 'Moist skin, no scales', r: 'Amphibian' }] },
      hint: 'Choose each body covering and read the group.', why: 'The body covering is the first clue, then check how it breathes and how the young are produced.' }
  ],
  molecule: [
    { kind: 'classify', marks: 4, prompt: 'Build each molecule. Is it an element or a compound?',
      draft: { groups: ['Element', 'Compound'], items: [{ t: 'H₂ (2 hydrogen atoms)', g: 0 }, { t: 'O₂ (2 oxygen atoms)', g: 0 }, { t: 'H₂O (2 hydrogen, 1 oxygen)', g: 1 }, { t: 'NH₃ (1 nitrogen, 3 hydrogen)', g: 1 }] },
      hint: 'Count the types of atom, not the number.', why: 'One type of atom is an element. Two or more types joined make a compound.' },
    { kind: 'number', marks: 1, prompt: 'How many atoms are in one molecule of carbon dioxide (CO₂)?',
      draft: { value: 3, tol: 0, unit: 'atoms' }, hint: 'Set 1 carbon and 2 oxygen.', why: 'One carbon atom and two oxygen atoms make 3 atoms.' },
    { kind: 'mcq', marks: 2, prompt: 'Is a molecule of oxygen, O₂, an element or a compound?',
      draft: { choices: ['An element, because both atoms are the same type', 'A compound, because it has two atoms', 'A mixture', 'A compound, because it is a molecule'], correct: 0 },
      hint: 'Set 2 oxygen atoms and no others.', why: 'The rule counts types of atom. Two atoms of the same type is still one element.' }
  ],
  particles: [
    { kind: 'classify', marks: 5, prompt: 'Sort each substance.',
      draft: { groups: ['Element', 'Compound', 'Mixture'], items: [{ t: 'Helium (single atoms)', g: 0 }, { t: 'Oxygen, O₂', g: 0 }, { t: 'Water, H₂O', g: 1 }, { t: 'Air (N₂ and O₂)', g: 2 }, { t: 'Sugar dissolved in water', g: 2 }] },
      hint: 'Choose each substance and read the heading.', why: 'Elements and compounds are pure. A mixture has different particles that are not joined.' },
    { kind: 'mcq', marks: 2, prompt: 'Oxygen is made of O₂ molecules. Why is it still an element?',
      draft: { choices: ['The molecules contain only one type of atom', 'The molecules are small', 'It is a gas', 'It has no atoms'], correct: 0 },
      hint: 'Choose the oxygen molecules option.', why: 'An element has only one type of atom, whether single atoms or molecules.' },
    { kind: 'mcq', marks: 2, prompt: 'What is the difference between a compound and a mixture?',
      draft: { choices: ['A compound has different atoms chemically joined; a mixture has different substances not joined', 'A compound is always a gas', 'A mixture has only one type of particle', 'There is no difference'], correct: 0 },
      hint: 'Compare water with air.', why: 'A mixture can be separated by physical methods, but a compound cannot.' }
  ],
  dissolve: [
    { kind: 'number', marks: 2, prompt: 'Use 20 °C, granulated sugar and no stirring. About how many seconds does 5 g take to dissolve?',
      draft: { value: 100, tol: 8, unit: 's' }, hint: 'Press Run and read the time.', why: 'Granulated sugar in cool, unstirred water takes about 100 seconds.' },
    { kind: 'order', marks: 3, prompt: 'Put the sugars in order of dissolving time, from the fastest to the slowest (same temperature, no stirring).',
      draft: { items: ['Icing sugar', 'Granulated sugar', 'Sugar cubes'] }, hint: 'Run each type of sugar.', why: 'Smaller pieces have a larger surface area for the water to attack.' },
    { kind: 'mcq', marks: 2, prompt: 'You want to test whether stirring changes the time. What makes it a fair test?',
      draft: { choices: ['Change only the stirring and keep the temperature and the sugar the same', 'Change the stirring and the temperature together', 'Use a different sugar each time', 'Test only once'], correct: 0 },
      hint: 'Read the note under the result.', why: 'Changing one variable at a time shows which variable caused the change.' }
  ],
  separate: [
    { kind: 'match', marks: 5, prompt: 'Match each mixture to the method that works best.',
      draft: { pairs: [{ l: 'Sand and small stones', r: 'Sieving' }, { l: 'Grain and husks', r: 'Winnowing' }, { l: 'Sand and iron filings', r: 'Magnetic separation' }, { l: 'Muddy water', r: 'Filtration' }, { l: 'Salt water', r: 'Evaporation' }] },
      hint: 'Try each method on each mixture.', why: 'Each method uses a difference in a property of the parts: size, weight, magnetism or solubility.' },
    { kind: 'mcq', marks: 2, prompt: 'Why does filtration not separate salt from salt water?',
      draft: { choices: ['The salt is dissolved, so its particles pass through the paper', 'The paper is too thick', 'Salt is magnetic', 'Salt is heavier than water'], correct: 0 },
      hint: 'Choose salt water and filtration.', why: 'Dissolved particles are far smaller than the holes in filter paper.' },
    { kind: 'mcq', marks: 2, prompt: 'Which property does winnowing use to separate grain from husks?',
      draft: { choices: ['Weight', 'Magnetism', 'Solubility', 'Boiling point'], correct: 0 },
      hint: 'Read the explanation for winnowing.', why: 'Wind blows the light husks away, while the heavy grain falls straight down.' }
  ],
  foam: [
    { kind: 'number', marks: 2, prompt: 'Use the default settings (yeast, 35 °C, 120 mL, 30 s). What is the foam height?',
      draft: { value: 146, tol: 4, unit: 'mm' }, hint: 'Read the foam height in the result.', why: 'Warm yeast breaks down the hydrogen peroxide quickly, and the oxygen makes the foam.' },
    { kind: 'mcq', marks: 2, prompt: 'Choose No yeast. What happens to the foam?',
      draft: { choices: ['Almost none, because there is no catalyst', 'The same amount', 'More foam', 'The foam is hotter'], correct: 0 },
      hint: 'Change the yeast setting.', why: 'Hydrogen peroxide breaks down very slowly without a catalyst.' },
    { kind: 'mcq', marks: 2, prompt: 'The yeast water is raised to 60 °C. Why is there less foam?',
      draft: { choices: ['The enzyme is damaged by the heat, so it works more slowly', 'The yeast is cold', 'There is more peroxide', 'The foam rises faster'], correct: 0 },
      hint: 'Set the temperature to 60 °C.', why: 'High temperatures change the shape of the enzyme, so it can no longer act as a catalyst.' }
  ]
};

window.SIMQ.enzyme = window.SIMQ.lockkey;   // the "enzyme rate" simulator is the same model as lock-and-key
