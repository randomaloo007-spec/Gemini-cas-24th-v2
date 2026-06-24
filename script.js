/**
 * Cellestial Core Web Application Logic Engine
 * Enterprise JavaScript Array Map Architecture
 */

// 1. Data Matrices (Tabulated CSV Assets Translated into Clean Objects)
const helixFlashcardsDataset = [
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"What is a covalent bond?", a:"A covalent bond is when two atoms share one electron each. This creates an electron pair that is attracted to the nuclei of both atoms."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"What can a carbon atom do because it has 4 valence electrons?", a:"The carbon atom can form up to four covalent bonds. It can also form a combination of double bonds with carbon or non-metallic elements like hydrogen, nitrogen and oxygen."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"How are polymers formed?", a:"Polymers are formed through condensation reaction and a water molecule is formed as a byproduct."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"What occurs during a hydrolysis reaction?", a:"During a hydrolysis reaction macromolecules are broken into monomers. This happens by addition of a water molecule, which splits the macromolecule to provide the hydrogen and hydroxyl groups incorporated into the monomers."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"Describe the structure and properties of saturated fatty acids.", a:"Saturated fatty acids have no carbon to carbon bonds. They have a linear chain with a high melting point and are solid at room temperature, like animal meat fat and butter."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"Describe cis monounsaturated fatty acids.", a:"Cis monounsaturated fatty acids have one carbon to carbon bond. The hydrogens are on the side creating a kink or bend that lowers the melting point making them liquid at room temperature like plant oils."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"Describe trans monounsaturated fatty acids.", a:"Trans monounsaturated fatty acids have one carbon to carbon bond. The hydrogens are on sides, which does not create a kink or bend. This results in a melting point and they are solid at room temperature."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"Define amphipathic and explain phospholipid bilayers.", a:"Amphipathic means having both hydrophobic and hydrophilic regions. Phospholipids arrange in a bilayer with heads facing the cytosol and hydrocarbon chains facing each other."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"What are steroids and how do non-polar steroids behave?", a:"Steroids are lipids made of four carbon rings, like cholesterol, oestradiol and testosterone. Non-polar steroids pass directly through the phospholipid bilayer to change gene expression."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Easy", q:"Why are lipids insoluble or only sparingly soluble in water?", a:"Lipids are insoluble in water because they have hydrocarbon chains. These chains are made of non-polar carbon to hydrogen covalent bonds, which overshadow any polar functional groups."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Medium", q:"Define isomerism and contrast alpha glucose vs. Beta glucose.", a:"Isomerism is when molecules have formulas but different spatial arrangements. Alpha glucose has its hydroxyl group on carbon one pointing down. Beta glucose has its hydroxyl group on carbon one pointing up."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Medium", q:"Describe the structure and composition of starch.", a:"Starch is found in plant cells. It is made of alpha-glucose. Amylose has one to four linkages forming a helix. Amylopectin has one to four and one to six linkages."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Medium", q:"Describe the structure of glycogen.", a:"Glycogen is found in animals. Is a branched alpha-glucose. It contains one to four and one to six linkages with a higher frequency of one to six linkages than amylopectin."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Medium", q:"How do amino acids form polypeptides?", a:"Amino acids join via condensation at their amino and carboxyl groups. This forms a peptide bond. The products include a dipeptide and one water molecule. Polypeptides are twenty or more acids linked in this way."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Medium", q:"How are nucleotides synthesized?", a:"Nucleotides are synthesized through two condensation reactions. The first reaction is with pentose sugar and phosphate. The second reaction is with pentose sugar and a nitrogenous base. This releases two water molecules in total."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Medium", q:"Outline the properties and orientation of cellulose.", a:"Cellulose is made of beta-glucose arranged in a linear chain. Each monomer is oriented one hundred eighty degrees with respect to its neighbor allowing beta one to four linkages."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Medium", q:"How are triglycerides and phospholipids formed?", a:"Triglycerides are formed from one glycerol and three fatty acids linked by ester bonds via condensation. Phospholipids are formed from one glycerol, two fatty acids and one phosphate group linked by ester bonds."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Hard", q:"Explain how glycoproteins determine ABO blood groups.", a:"Surface antigens are modified by alleles. The A allele adds glycoprotein A, the B allele adds glycoprotein B and the O allele enzyme has no function leaving the precursor antigen unchanged."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Hard", q:"Explain how glucose’s stability and energy yield relate to its function.", a:"Glucose is chemically stable because its hydrocarbon ring allows it to safely store energy and build polysaccharides. The oxidation of glucose releases a lot of energy to make ATP."},
    {topic:"B1.1: Carbohydrates & Lipids", diff:"Hard", q:"Explain how glucoses hydroxyl groups give it solubility and transportability.", a:"Glucose is soluble because it is polar and forms hydrogen bonds with water. This allows it to dissolve. Its solubility and chemical stability also make it easy to transport in blood or cytosol."},
    {topic:"B1.2: Proteins", diff:"Easy", q:"Describe the structure of an amino acid.", a:"A generalized amino acid is made up of an alpha carbon atom that is bonded to four things: an amino group, a carboxyl group, a hydrogen atom and a side chain that can be different."},
    {topic:"B1.2: Proteins", diff:"Easy", q:"How are polypeptides formed?", a:"Dipeptides and polypeptides are formed when amino acids come together and lose one water molecule in the process. This creates a peptide bond that connects them."},
    {topic:"B1.2: Proteins", diff:"Easy", q:"Why is there a variety of possible peptide chains?", a:"There are twenty acids that are coded for in the genetic code. These amino acids can be in any order. There can be any number of them which means there are many possible sequences."},
    {topic:"B1.2: Proteins", diff:"Easy", q:"Define denaturation and state what causes it.", a:"Denaturation is what happens when the shape of a protein is disrupted. The sequence of amino acids remains the same. This can happen when the temperature or pH is not optimal."},
    {topic:"B1.2: Proteins", diff:"Easy", q:"How do R-groups determine properties?", a:"R-groups are very diverse. Can be hydrophobic, hydrophilic, polar, charged, acidic or basic. They can also be modified after the protein is made."},
    {topic:"B1.2: Proteins", diff:"Easy", q:"Contrast essential vs. non-essential amino acids.", a:"Essential amino acids are the ones that an organism cannot make on its own and has to get from food. Non-essential amino acids can be made by the organism using other amino acids."},
    {topic:"B1.2: Proteins", diff:"Medium", q:"What is primary structure and its impact on protein shape?", a:"The primary structure of a protein is the sequence of acids in a polypeptide chain. This sequence has all the information needed for the protein to fold into its shape."},
    {topic:"B1.2: Proteins", diff:"Medium", q:"Describe the types of secondary structure and their stability.", a:"The secondary structure of a protein is made up of folds that are stabilized by hydrogen bonds. There are two types: alpha helix and beta-pleated sheet."},
    {topic:"B1.2: Proteins", diff:"Medium", q:"List the chemical interactions that maintain tertiary structure.", a:"The tertiary structure of a protein is maintained by ionic bonds, hydrophobic interactions, hydrogen bonding and disulfide covalent linkages."},
    {topic:"B1.2: Proteins", diff:"Hard", q:"How do polar and non-polar amino acids affect aqueous proteins?", a:"In proteins non-polar amino acids are found in the core of the protein away from the water. This helps the protein to be stable."},
    {topic:"B1.2: Proteins", diff:"Hard", q:"How do polar and non-polar amino acids affect membrane proteins?", a:"In membrane proteins non-polar amino acids face outwards and interact with the phospholipid tails of the membrane. Polar amino acids on the other hand line the surface of the channel and allow polar substances to pass through."},
    {topic:"B1.2: Proteins", diff:"Hard", q:"Contrast non-conjugated vs. Conjugated structures with examples.", a:"Non-conjugated quaternary structures are made up of two or more chains. Conjugated quaternary structures have non-amino acid groups, such as the iron-containing heme groups in hemoglobin."},
    {topic:"B1.2: Proteins", diff:"Hard", q:"Compare the form, function and solubility of Fibrous vs. Globular proteins.", a:"Fibrous proteins are long and narrow. Have a structural function. They are often insoluble in water. Globular proteins are spherical and compact and have functional roles. They are generally soluble in water."},
    {topic:"B1.2: Proteins", diff:"Hard", q:"Relate the form of insulin and collagen to their functions.", a:"Insulin is made up of two chains that are linked by disulfide bridges. It folds into a shape that is recognized by cell receptors. Collagen has a repetitive sequence of amino acids that allows it to fold into a triple helix. This gives it a structural support function."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Easy", q:"What are catalysts and why do cells use enzymes?", a:"Catalysts are substances that make chemical reactions happen faster without being used up. Cells use enzymes as catalysts to make energy, get rid of waste, respond to injuries and fix tissues."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Easy", q:"What is metabolism and how is it controlled?", a:"Metabolism is all the reactions that happen in a living thing that keep it alive. These reactions are controlled by enzymes. Because enzymes are very specific, many different enzymes are needed to control all the reactions in a cell."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Easy", q:"What is the difference between anabolism and catabolism?", a:"Anabolism is when enzymes help build molecules from small ones (like photosynthesis, protein synthesis). Catabolism is when enzymes break down molecules into small ones (like digestion, cellular respiration)."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Easy", q:"What is the active site of an enzyme and why is it important?", a:"The active site is a part of an enzyme where the chemical reaction happens. It is made up of amino acids important for the reaction. The whole shape of the enzyme is important for the active site to work properly."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Easy", q:"Describe the induced-fit theory of enzyme-substrate binding.", a:"The induced-fit theory says that when a substrate binds to an enzyme it changes the shape of the enzyme. This helps the enzyme and substrate fit together better which makes the chemical reaction happen."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Easy", q:"What are the benefits of immobilizing enzymes?", a:"Immobilized enzymes withstand changes in temperature and pH better, are inexpensive to reuse multiple times in production, and can be used in reactions in specific parts of a cell."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Easy", q:"What are some examples of extracellular enzyme-catalyzed reactions?", a:"Intracellular reactions happen inside cells (e.g., glycolysis, Krebs cycle). Extracellular reactions happen outside cells (e.g., digestion in the gut)."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Easy", q:"What is the difference between linear metabolic pathways and cyclic pathways?", a:"Cyclic pathways are like a circle, where the end of one step is the start of another (e.g., Krebs cycle). Linear pathways lead sequentially from one step to another to a final product (e.g., glycolysis)."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Easy", q:"Why do metabolic reactions release heat during the process?", a:"Metabolic reactions are not perfectly efficient; some energy is lost as heat. This heat can be important for some living things to stay warm."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Medium", q:"How do enzymes make chemical reactions occur faster?", a:"Enzymes make chemical reactions happen faster by lowering the activation energy amount needed for the reaction to initiate."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Medium", q:"What role does Brownian motion play in enzyme catalysis?", a:"Brownian motion is the continuous random movement of molecules, helping enzymes and substrates collide and react with each other."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Medium", q:"How does temperature and pH affect enzyme activity?", a:"Increasing temperature increases collision frequency. However, exceeding optimum temperatures triggers denaturation of enzymes, reducing total functional activity."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Medium", q:"How does substrate concentration affect enzyme activity?", a:"Increased substrate allows enzymes to process faster until the system is fully saturated or overwhelmed, reaching a maximum plateau speed."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Medium", q:"What is competitive inhibition and how can it be overcome?", a:"Competitive inhibition happens when a molecule other than the substrate binds directly to the active site. This can be overcome by adding more substrate to outcompete it."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Medium", q:"What is non-competitive inhibition and how does it work?", a:"Non-competitive inhibition happens when a substance binds to an allosteric site, changing the enzyme's active site shape. Adding more substrate does not overcome this effect."},
    {topic:"C1.1: Enzymes and Metabolism", font:"Hard", q:"How do cells regulate metabolic pathways using end product inhibition?", a:"Cells regulate metabolic pathways by using the end product of a pathway to bind allosterically and slow down an early enzyme step (feedback inhibition)."},
    {topic:"C1.1: Enzymes and Metabolism", diff:"Hard", q:"What is mechanism-based inhibition and how does penicillin work?", a:"Mechanism-based inhibition is stable covalent deactivation. Penicillin binds permanently to an enzyme bacteria require to assemble cell walls, structurally destroying their containment structure."}
];

const conservationDataset = [
    {class:"Jawless fish", name:"Northern Brook Lamprey (Ichthyomyzon fossor)", threats:"Use of lampricide for invasive Sea Lamprey control, pollution, climate change water variations, larvae predation.", measures:"Preserving soft sandy river beds, targeted outreach campaigns, mitigating targeted lampricide chemical deployments.", link:"https://www.ontario.ca/page/northern-brook-lamprey"},
    {class:"Cartilaginous fish", name:"Ganges shark (Glyphis gangeticus)", threats:"International fin/jaw trade poaching, localized meat/oil extraction, habitat degradation, river dams splitting groups.", measures:"Banned port landings of 10 chondrichthyan species, schedule I protection under Wildlife Act India, Clean Ganga Basin Mission.", link:"https://www.wwfindia.org/"},
    {class:"Bony fish", name:"Beluga sturgeon (Huso huso)", threats:"Poaching for luxury caviar, dams blocking natural migration corridors, Caspian/Black sea ecosystem pollution.", measures:"Release tracking programs (7000 into Danube), Bern Convention breeding, satellite tracking paths, barriers removal.", link:"https://wwf.panda.org"},
    {class:"Amphibia", name:"Chinese giant salamander (Andrias davidianus)", threats:"Overexploitation consumption, agriculture chemical runoff streams, ranavirus disease, captive farm hybridization risk.", measures:"Freshwater protection zones, extensive field tracking surveys, strict genetic screening before conservation restocking.", link:"https://www.zsl.org"},
    {class:"Reptilia", name:"Angonoka tortoise (Astrochelys yniphora)", threats:"Illegal luxury international pet poaching, agricultural clearing fires, invasive bush pig egg predation, tiny range.", measures:"Captive breeding centers (>600 hatched), national park reintroductions, active security firebreaks construction.", link:"https://chelonian.org"},
    {class:"Aves", name:"Giant Ibis (Thaubitibis gigantea)", threats:"Wetland agricultural logging, watering hole pesticide poisoning, deforestation infrastructure corridors.", measures:"Nest tracking incentive protection programs, Ibis friendly premium certified rice farming initiatives, carnivore tree barriers.", link:"https://www.wcs.org"},
    {class:"Mammalia", name:"Sumatran rhino (Dicerorhinus sumatrensis)", threats:"Oil palm plantation deforestation, horn trade poaching, fragmented small isolation low reproduction loops.", measures:"Managed specialized sanctuary relocations (Way Kambas National Park), intensive rhino protection anti-poaching units.", link:"https://www.worldwildlife.org"}
];

const deextinctionDataset = [
    {title:"Woolly Mammoth Project", tag:"Flagship Project", text:"Focuses on creating a woolly mammoth-like elephant hybrid by splicing code loops linked to cold adaptation, subcutaneous fat reserves, and long shaggy wool layers into living Asian elephant cells.", status:"Active Gene Splicing"},
    {title:"Dire Wolf Project", tag:"Functional Blueprint", text:"Reconstructing structural variants from deep-frozen bone fragments. Scientists focus on expressing larger bone matrix dimensions and structural tooth improvements within gray wolf canine vectors.", status:"Embryonic Mapping Phase"},
    {title:"Woolly Mouse Profile", tag:"Model Organism Study", text:"Engineered mammoth genes linked to core thermal regulation inside laboratory mouse lineages. Serves as a safe model to observe metabolic reactions before testing larger mammals.", status:"Proof of Concept Confirmed"},
    {title:"Strategic Species Line", tag:"Pipeline Portfolio", text:"Active genomic evaluation projects analyzing retrieval pathways for the Dodo bird, Tasmanian Tiger (Thylacine), and Moa species using theoretical artificial avian shell frameworks.", status:"Baseline Sequence Structuring"},
    {title:"Ecological Balance Log", tag:"Environmental Utility", text:"Refining somatic cloning workflows while establishing crucial fallback diversity maps that can rescue currently endangered species from narrow inbreeding collapses.", status:"Functional Verification"}
];

const blundersDataset = [
    {title:"Spontaneous Generation", details:"Theory held for centuries that living organisms could spontaneously develop from non-living matter. For instance, that maggots grew from dead flesh or mice from dirty cloth.", fix:"Louis Pasteur proved via sterile controlled environments that microbes emerge exclusively from tracking environmental components.", learn:"Life can be produced only from life."},
    {title:"Miasma Theory", details:"Before discovering germ transmission lines, disease was attributed to 'bad air' from swamps and rotting matter. Sanitation updates helped, but misunderstood the microscopic vector.", fix:"Robert Koch and Louis Pasteur demonstrated that microscopic bacteria and pathogen cycles explicitly trigger illnesses.", learn:"Germ theory transformed global medicine, hygiene configurations, and public sanitation architectures."},
    {title:"Bloodletting Paradigm", details:"Practiced routinely for over 2,000 years, doctors drained massive volumes of patient blood to solve common configurations of systemic infections, headaches, and fevers.", fix:"Advanced insights into anatomy and empirical observations revealed the practice severely weakened or killed patients.", learn:"Medical treatments must be rigorously verified by peer-reviewed empirical scientific evidence before validation."},
    {title:"The Four Humors Matrix", details:"Ancient Greek doctors believed health depended on four vital systemic fluids: blood, phlegm, yellow bile, and black bile. Illness indicated a fluid volume imbalance.", fix:"Microbiology and diagnostic anatomy proved organs, specialized cells, and chemical pathways control homeostasis.", learn:"Diseases are triggered by explicit biological pathways rather than fluid alignment variances."},
    {title:"The Blending Theory of Inheritance", details:"Early configurations suggested children's traits were a perfectly blended intermediate soup of parental characteristics, diluting distinct features across generations.", fix:"Gregor Mendel's tracking of pea plant inheritance generations proved traits are dictated by discrete units called genes.", learn:"Inheritance operates via particulate gene metrics rather than uniform continuous blending loops."},
    {title:"Unified Brain Mass Assumption", details:"Early neurological configurations treated the entire brain as a uniform single structural component with no cellular specializations or localized functional domains.", fix:"19th-century maps proved highly localized regions explicitly handle target behaviors like vision, movement, and tracking speech.", learn:"The brain is a modular organ with distinct specialized processing centers mapping biological functionality."}
];

// 2. Navigation Routing Controller Engine
function switchTab(viewId) {
    document.querySelectorAll('.view-pane').forEach(pane => pane.classList.add('hidden'));
    document.querySelectorAll('.tab-control-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(`view-${viewId}`).classList.remove('hidden');
    document.getElementById(`nav-${viewId}`).classList.add('active');
    
    // Recalculate physical positions when shifting components
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if(viewId === 'conservation' || viewId === 'deextinction') {
        initialize3DTiltCalculators();
    }
}

// 3. Dynamic DNA Helix Flashcard Processing Pipeline
function filterHelix(topicFilter) {
    const sink = document.getElementById('helix-nodes-injection-sink');
    sink.innerHTML = '';
    
    const nodes = topicFilter === 'all' ? helixFlashcardsDataset : helixFlashcardsDataset.filter(item => item.topic === topicFilter);
    
    nodes.forEach((data, index) => {
        const isRightOriented = index % 2 === 0;
        
        // Calculate variable dynamic cross joint widths to simulate sinusoidal oscillation depth
        const widthVariable = 90 + Math.sin(index * 1.2) * 20; 

        const rowHTML = `
            <div class="helix-node-row ${isRightOriented ? '' : 'flex-row-reverse'}">
                
                <div class="helix-card-perspective" onclick="this.classList.toggle('flipped')">
                    <div class="flashcard-inner-chassis">
                        <div class="face-front text-left">
                            <div class="flex items-center justify-between text-[10px] font-mono tracking-wider">
                                <span class="text-[#00ffcc]/70 uppercase truncate max-w-[150px]">${data.topic}</span>
                                <span class="px-1.5 py-0.5 rounded ${data.diff === 'Hard' ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}">${data.diff}</span>
                            </div>
                            <h4 class="text-sm font-medium text-white tracking-wide mt-3 line-clamp-4">${data.q}</h4>
                            <span class="text-[9px] uppercase font-mono tracking-widest text-[#00ffcc]/50 mt-auto flex items-center gap-1">
                                <i class="fa-solid fa-arrows-rotate animate-spin-slow"></i> Expand Matrix Base
                            </span>
                        </div>
                        <div class="face-back text-left">
                            <span class="text-[9px] font-mono tracking-widest text-[#00e5ff] uppercase block">Decoded Sequence Output</span>
                            <p class="text-xs text-slate-200 mt-2 leading-relaxed overflow-y-auto max-h-[120px] pr-1 font-light">${data.a}</p>
                        </div>
                    </div>
                </div>

                <div class="helix-center-joint hidden md:block" style="width: ${widthVariable}px;"></div>

                <div class="helix-core-spine-bullet hidden md:flex">
                    <span>${index + 1}</span>
                </div>

                <div class="hidden md:block w-[44%]"></div>
            </div>
        `;
        sink.insertAdjacentHTML('beforeend', rowHTML);
    });
    
    // Manage interactive active filter chip highlights manually
    document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.remove('active'));
    const selectionMap = { 'all': 'all', 'B1.1: Carbohydrates & Lipids': 'carb', 'B1.2: Proteins': 'protein', 'C1.1: Enzymes and Metabolism': 'enzyme' };
    document.getElementById(`filter-btn-${selectionMap[topicFilter]}`).classList.add('active');
}

// 4. Content Compilation Matrix Scripts
function buildStaticDataContainers() {
    // Compile Conservation 3D Cards
    const consSink = document.getElementById('conservation-cards-sink');
    conservationDataset.forEach(item => {
        consSink.insertAdjacentHTML('beforeend', `
            <div class="glass-card p-6 h-[340px] flex flex-col justify-between tilt-surface-card relative group overflow-hidden">
                <div class="space-y-4">
                    <div class="flex items-center justify-between text-[11px] font-mono">
                        <span class="text-blue-400"><i class="fa-solid fa-folder-tree mr-1"></i> ${item.class}</span>
                        <i class="fa-solid fa-shield-heart text-blue-500/40 group-hover:text-blue-400 transition-colors"></i>
                    </div>
                    <h3 class="text-lg font-bold text-white tracking-wide font-display">${item.name}</h3>
                    <div class="space-y-2 text-xs font-light leading-relaxed">
                        <p class="text-slate-400"><strong class="text-red-400 font-medium font-mono">Threat Matrix:</strong> ${item.threats}</p>
                        <p class="text-slate-300"><strong class="text-emerald-400 font-medium font-mono">Protocols:</strong> ${item.measures}</p>
                    </div>
                </div>
                <div class="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono">
                    <span class="text-slate-500 truncate max-w-[150px]">${item.link}</span>
                    <a href="${item.link}" target="_blank" class="text-[#00ffcc] hover:underline">Access <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i></a>
                </div>
            </div>
        `);
    });

    // Compile De-Extinction Lab Modules
    const labSink = document.getElementById('deextinction-cards-sink');
    deextinctionDataset.forEach(project => {
        labSink.insertAdjacentHTML('beforeend', `
            <div class="glass-card p-6 h-[290px] flex flex-col justify-between tilt-surface-card group">
                <div class="space-y-3">
                    <div class="flex items-center justify-between">
                        <span class="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">${project.tag}</span>
                    </div>
                    <h3 class="text-xl font-bold text-white tracking-wide font-display">${project.title}</h3>
                    <p class="text-xs text-slate-300 font-light leading-relaxed line-clamp-5">${project.text}</p>
                </div>
                <div class="pt-3 border-t border-white/5 flex items-center gap-2 text-[11px] font-mono text-slate-400">
                    <i class="fa-solid fa-dna text-[#00ffcc] animate-pulse"></i>
                    <span>${project.status}</span>
                </div>
            </div>
        `);
    });

    // Compile Historical Blunders Linear Scroll Timeline Elements
    const timelineSink = document.getElementById('blunders-timeline-sink');
    blundersDataset.forEach(item => {
        timelineSink.insertAdjacentHTML('beforeend', `
            <div class="scroll-reveal-box glass-card p-8 relative space-y-4 max-w-3xl">
                <div class="timeline-node-pointer"></div>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2">
                    <h3 class="text-xl font-bold text-white font-display">${item.title}</h3>
                    <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-wider">Outdated Dogma</span>
                </div>
                <p class="text-xs text-slate-400 leading-relaxed font-light"><strong class="text-slate-300 font-medium block font-mono mb-1">Historical Paradigm:</strong> ${item.details}</p>
                <div class="p-4 rounded-xl bg-[#00ffcc]/5 border border-[#00ffcc]/15 space-y-2">
                    <span class="text-[9px] uppercase tracking-widest font-bold text-[#00ffcc] font-mono block"><i class="fa-solid fa-vial-circle-check mr-1.5"></i> Empirical Correction Pattern</span>
                    <p class="text-xs text-slate-200 font-light leading-relaxed">${item.fix}</p>
                    <p class="text-xs text-[#00ffcc] font-medium italic font-mono pt-1"><i class="fa-solid fa-circle-info text-[10px] mr-1"></i> Core Lesson: ${item.learn}</p>
                </div>
            </div>
        `);
    });
}

// 5. JavaScript Perspective 3D Tilt Engine Matrix Calculator
function initialize3DTiltCalculators() {
    const cards = document.querySelectorAll('.tilt-surface-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const boundaries = card.getBoundingClientRect();
            const mouseX = e.clientX - boundaries.left;
            const mouseY = e.clientY - boundaries.top;
            
            const internalCenterX = boundaries.width / 2;
            const internalCenterY = boundaries.height / 2;
            
            // Calculate rotational tilt intensity parameters (Max 14 degrees skew deviation)
            const rotationDegreeX = (internalCenterY - mouseY) / 12;
            const rotationDegreeY = (mouseX - internalCenterX) / 12;
            
            card.style.transform = `perspective(1000px) rotateX(${rotationDegreeX}deg) rotateY(${rotationDegreeY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });
}

// 6. Intersection Scroll Observer Configuration Module
function setupScrollRevealSystem() {
    const trackingConfiguration = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    };

    const targetObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
            }
        });
    }, trackingConfiguration);

    document.querySelectorAll('.scroll-reveal-box').forEach(box => targetObserver.observe(box));
}

// 7. Initialize Application Workspace Matrix Hook
window.addEventListener('DOMContentLoaded', () => {
    buildStaticDataContainers();
    filterHelix('all');
    
    // Delayed processing allocation gives the rendering frames ample execution headroom
    setTimeout(() => {
        initialize3DTiltCalculators();
        setupScrollRevealSystem();
    }, 150);
});