// Explanations for the animated simulations (app/simulations.tsx). Models are
// schematic teaching aids: curves and forces show direction and timing, not
// measurements, reference ranges or treatment guidance.
import type { Bilingual } from './exam-data';
import { clinicalTopics } from './sim-data-clinical';
const b = (cs: string, en: string): Bilingual => ({ cs, en });
const s = (title: Bilingual, text: Bilingual) => ({ title, text });
const q = (question: Bilingual, answer: Bilingual) => ({ question, answer });
export type SimId =
  | 'gait'
  | 'heart'
  | 'breath'
  | 'reflex'
  | 'lever'
  | 'stifle'
  | 'ageing'
  | 'weight'
  | 'hip'
  | 'disc'
  | 'patella'
  | 'gdv'
  | 'mmvd'
  | 'fracture';
export type SimGroup = 'physiology' | 'ageing' | 'clinical';
export type SimTopic = {
  id: SimId;
  group: SimGroup;
  title: Bilingual;
  intro: Bilingual;
  sections: { title: Bilingual; text: Bilingual }[];
  quiz: { question: Bilingual; answer: Bilingual }[];
  reading: string[];
};
export const simTopics: SimTopic[] = [
  {
    id: 'gait',
    group: 'physiology',
    title: b('Krokové sekvence a chody', 'Footfall sequences and gaits'),
    intro: b(
      'Diagram došlapů ukazuje pro každou končetinu, kdy je na zemi (opěrná fáze) a kdy ve vzduchu (švihová fáze). Spusťte chod a sledujte, kolik končetin právě nese tělo.',
      'A footfall diagram shows for each limb when it is on the ground (stance) and in the air (swing). Run a gait and watch how many limbs are carrying the body.',
    ),
    sections: [
      s(
        b('Opěrná a švihová fáze', 'Stance and swing'),
        b(
          'Krokový cyklus jedné končetiny tvoří opěrná fáze (od došlapu po odlep) a švihová fáze. Podíl opěrné fáze na celém cyklu se nazývá faktor opory (duty factor). Při chůzi je vyšší než 0,5, takže se opěrné fáze končetin překrývají a tělo není nikdy ve vzduchu. Při klusu a cvalu klesá pod 0,5 a objevuje se fáze vznosu.',
          'The stride of one limb consists of stance (from foot strike to lift-off) and swing. The share of the stride spent in stance is the duty factor. In the walk it is above 0.5, so stance phases overlap and the body is never airborne. In the trot and gallop it falls below 0.5 and a suspension phase appears.',
        ),
      ),
      s(
        b('Souměrné chody: chůze a klus', 'Symmetrical gaits: walk and trot'),
        b(
          'U souměrných chodů jsou došlapy levé a pravé končetiny téhož páru posunuty o polovinu cyklu. Chůze psa je čtyřdobá s laterální sekvencí: po pánevní končetině došlápne hrudní končetina téže strany. Klus je dvoudobý: diagonální páry (levá hrudní s pravou pánevní a naopak) se pohybují společně. Mimochod, kdy se společně pohybují končetiny téže strany, se u některých psů objevuje při pomalé rychlosti nebo únavě.',
          'In symmetrical gaits the left and right limbs of a pair strike half a stride apart. The dog walk is four-beat with a lateral sequence: each hind foot is followed by the forefoot of the same side. The trot is two-beat: diagonal pairs (left fore with right hind and vice versa) move together. The pace, in which limbs of the same side move together, appears in some dogs at slow speed or with fatigue.',
        ),
      ),
      s(
        b(
          'Nesouměrné chody: cval a skoky',
          'Asymmetrical gaits: gallop and bounds',
        ),
        b(
          'Ve cvalu dopadají končetiny páru krátce po sobě. Pes a kočka v rychlém cvalu obvykle používají rotační cval: pořadí došlapů obíhá kolem těla (například LP, PP, PH, LH). Kůň typicky cválá příčným cvalem. Králík se pomalu pohybuje poskoky, při nichž obě pánevní končetiny dopadají téměř současně před hrudní končetiny; fretka běží polopérováním (half-bound) se souběžnými pánevními končetinami.',
          'In the gallop the limbs of a pair land shortly one after the other. Dogs and cats at speed usually use a rotary gallop: the footfall order circles the body (for example LH, RH, RF, LF). Horses typically use a transverse gallop. Rabbits move slowly by hopping, the two hind feet landing almost together ahead of the forefeet; ferrets run in a half-bound with the hind feet moving together.',
        ),
      ),
      s(
        b('Opěrný polygon', 'Support polygon'),
        b(
          'Spojnice tlapek, které jsou právě na zemi, tvoří opěrný polygon. Při pomalé chůzi jde většinou o trojúhelník ze tří končetin, což dává statickou stabilitu. Při klusu tělo stojí jen na diagonále, takže stabilitu zajišťuje pohyb. Proto je pomalá chůze vhodná k pozorování zatížení jednotlivých končetin a klus k pozorování souměrnosti pohybu.',
          'Lines joining the feet on the ground form the support polygon. In a slow walk it is mostly a triangle of three limbs, which gives static stability. In the trot the body stands only on a diagonal, so stability comes from motion. That is why a slow walk suits observing how each limb is loaded and the trot suits observing symmetry of movement.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Co znamená faktor opory 0,4?',
          'What does a duty factor of 0.4 mean?',
        ),
        b(
          'Končetina je na zemi 40 % krokového cyklu; protože je to méně než polovina, chod má fázi vznosu.',
          'The limb is on the ground for 40% of the stride; being under half, the gait has a suspension phase.',
        ),
      ),
      q(
        b(
          'Které končetiny se pohybují společně v klusu?',
          'Which limbs move together in the trot?',
        ),
        b(
          'Diagonální páry: levá hrudní s pravou pánevní a pravá hrudní s levou pánevní.',
          'Diagonal pairs: left fore with right hind, and right fore with left hind.',
        ),
      ),
      q(
        b(
          'Jak se liší rotační a příčný cval?',
          'How does a rotary gallop differ from a transverse gallop?',
        ),
        b(
          'V rotačním cvalu pořadí došlapů obíhá kolem těla (vedoucí hrudní je na opačné straně než vedoucí pánevní). V příčném cvalu je vedoucí končetina na stejné straně vpředu i vzadu.',
          'In the rotary gallop the footfall order circles the body (the leading forelimb is on the opposite side to the leading hind limb). In the transverse gallop the lead is on the same side front and back.',
        ),
      ),
      q(
        b(
          'Proč je pomalá chůze staticky stabilní?',
          'Why is a slow walk statically stable?',
        ),
        b(
          'Většinu cyklu jsou na zemi tři končetiny a těžiště leží uvnitř jejich opěrného trojúhelníku.',
          'For most of the stride three feet are down and the centre of mass lies inside their support triangle.',
        ),
      ),
    ],
    reading: [
      'Hildebrand M (1965) Symmetrical gaits of horses. Science 150: 701-708.',
      'Hildebrand M (1977) Analysis of asymmetrical gaits. Journal of Mammalogy 58: 131-156.',
      "Hermanson JW, de Lahunta A, Evans HE: Miller and Evans' Anatomy of the Dog, 5th ed. Elsevier.",
    ],
  },
  {
    id: 'heart',
    group: 'physiology',
    title: b('Srdeční cyklus a ozvy', 'Cardiac cycle and heart sounds'),
    intro: b(
      'Wiggersův diagram spojuje EKG, tlaky v levé síni, levé komoře a aortě a srdeční ozvy na jedné časové ose. Změňte tepovou frekvenci a sledujte, která fáze se zkracuje.',
      'A Wiggers diagram puts the ECG, left atrial, left ventricular and aortic pressures and the heart sounds on one time axis. Change the heart rate and see which phase shortens.',
    ),
    sections: [
      s(
        b('Fáze cyklu', 'Phases of the cycle'),
        b(
          'Systola začíná izovolumickou kontrakcí: komora se smršťuje, ale všechny chlopně jsou zavřené. Jakmile tlak v komoře převýší tlak v aortě, otevře se aortální chlopeň a nastává ejekce. Po poklesu tlaku pod aortální se chlopeň zavře a následuje izovolumická relaxace. Když tlak v komoře klesne pod tlak v síni, otevře se mitrální chlopeň a komora se plní; na konci diastoly ji doplní stah síní.',
          'Systole begins with isovolumetric contraction: the ventricle contracts while all valves are closed. When ventricular pressure exceeds aortic pressure the aortic valve opens and ejection follows. When it falls below aortic pressure the valve closes and isovolumetric relaxation follows. When ventricular pressure drops below atrial pressure the mitral valve opens and the ventricle fills; atrial contraction tops it up at the end of diastole.',
        ),
      ),
      s(
        b('Původ ozev', 'Where the sounds come from'),
        b(
          'První ozva (S1) vzniká se zavřením síňokomorových chlopní na začátku systoly, krátce po komplexu QRS. Druhá ozva (S2) vzniká se zavřením semilunárních chlopní na konci ejekce, přibližně na konci vlny T. Interval S1-S2 odpovídá systole, interval S2-S1 diastole.',
          'The first sound (S1) accompanies closure of the atrioventricular valves at the start of systole, shortly after the QRS complex. The second sound (S2) accompanies closure of the semilunar valves at the end of ejection, around the end of the T wave. The S1-S2 interval corresponds to systole, S2-S1 to diastole.',
        ),
      ),
      s(
        b('Tepová frekvence a diastola', 'Heart rate and diastole'),
        b(
          'Při zvýšení tepové frekvence se zkracuje hlavně diastola, systola jen málo. Plnění komory a průtok koronárními tepnami levé komory probíhají převážně v diastole. U psů je v klidu běžná respirační sinusová arytmie: frekvence se při nádechu zvyšuje a při výdechu snižuje.',
          'When heart rate rises it is mainly diastole that shortens; systole shortens little. Ventricular filling and left ventricular coronary flow happen mostly in diastole. Respiratory sinus arrhythmia is common in resting dogs: the rate rises on inspiration and falls on expiration.',
        ),
      ),
      s(
        b('Místa poslechu chlopní u psa', 'Valve areas in the dog'),
        b(
          'Místa, kde je zvuk chlopně nejlépe slyšitelný, odpovídají její poloze. Vlevo: pulmonální chlopeň ve 3. mezižebří u sterna, aortální ve 4. mezižebří pod úrovní ramenního kloubu, mitrální v 5. mezižebří u kostochondrálního spojení (pomůcka PAM 3-4-5). Vpravo: trikuspidální chlopeň ve 3.-5. mezižebří u kostochondrálního spojení. Poslech a jeho hodnocení se učí pod vedením veterinárního lékaře.',
          'The point where a valve is heard best follows its position. Left side: pulmonic valve in the 3rd intercostal space near the sternum, aortic in the 4th intercostal space below the level of the shoulder joint, mitral in the 5th intercostal space at the costochondral junction (mnemonic PAM 3-4-5). Right side: tricuspid valve in the 3rd-5th intercostal space at the costochondral junction. Auscultation and its interpretation are learned under veterinary supervision.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Proč se během izovolumické kontrakce nemění objem komory?',
          'Why does ventricular volume not change during isovolumetric contraction?',
        ),
        b(
          'Mitrální chlopeň je už zavřená a aortální ještě ne, krev nemá kam odtéct.',
          'The mitral valve has closed and the aortic valve has not yet opened, so blood has nowhere to go.',
        ),
      ),
      q(
        b(
          'Která fáze se nejvíce zkracuje při vyšší tepové frekvenci?',
          'Which phase shortens most at a higher heart rate?',
        ),
        b(
          'Diastola, tedy hlavně doba plnění komor.',
          'Diastole, mainly ventricular filling time.',
        ),
      ),
      q(
        b(
          'Kterou ozvu doprovází zavření aortální chlopně?',
          'Which sound accompanies aortic valve closure?',
        ),
        b('Druhou ozvu (S2).', 'The second sound (S2).'),
      ),
      q(
        b(
          'Ve kterém mezižebří vlevo leží místo poslechu mitrální chlopně u psa?',
          'In which left intercostal space is the mitral valve area in the dog?',
        ),
        b(
          'V 5. mezižebří u kostochondrálního spojení.',
          'The 5th intercostal space at the costochondral junction.',
        ),
      ),
    ],
    reading: [
      "Klein BG (ed.): Cunningham's Textbook of Veterinary Physiology, 6th ed. Elsevier.",
      "Hermanson JW, de Lahunta A, Evans HE: Miller and Evans' Anatomy of the Dog, 5th ed. Elsevier.",
    ],
  },
  {
    id: 'breath',
    group: 'physiology',
    title: b('Dechová mechanika', 'Mechanics of breathing'),
    intro: b(
      'Bránice a mezižeberní svaly mění objem hrudníku; plíce ho následují, protože tlak v pohrudniční dutině zůstává pod atmosférickým. Přepněte na zrychlené dýchání (panting) a porovnejte dechový objem.',
      'The diaphragm and intercostal muscles change the volume of the thorax; the lungs follow because pleural pressure stays below atmospheric. Switch to panting and compare the tidal volume.',
    ),
    sections: [
      s(
        b('Nádech je aktivní', 'Inspiration is active'),
        b(
          'Při nádechu se bránice smršťuje a její kopule se posouvá kaudálně; zevní mezižeberní svaly táhnou žebra kraniálně a laterálně. Hrudník se zvětšuje ve všech směrech, tlak v pohrudniční dutině klesá a plíce se rozpínají. Vzduch proudí dovnitř, dokud se tlak v alveolech nevyrovná s atmosférickým.',
          'On inspiration the diaphragm contracts and its dome moves caudally; the external intercostal muscles pull the ribs cranially and laterally. The thorax enlarges in every direction, pleural pressure falls and the lungs expand. Air flows in until alveolar pressure equals atmospheric pressure.',
        ),
      ),
      s(
        b('Klidový výdech je pasivní', 'Quiet expiration is passive'),
        b(
          'V klidu je výdech převážně pasivní: pružné plíce a hrudní stěna se vracejí do výchozí polohy. Při zvýšené zátěži se zapojují vnitřní mezižeberní svaly a břišní svaly, které tlačí orgány proti bránici. Tlak v pohrudniční dutině zůstává při klidném dýchání po celý cyklus pod atmosférickým.',
          'At rest, expiration is mostly passive: the elastic lungs and chest wall recoil to their resting position. During exertion the internal intercostal and abdominal muscles join in, pressing the organs against the diaphragm. In quiet breathing pleural pressure stays below atmospheric throughout the cycle.',
        ),
      ),
      s(
        b('Mrtvý prostor a panting', 'Dead space and panting'),
        b(
          'Část vdechnutého vzduchu zůstává v dýchacích cestách, kde nedochází k výměně plynů (anatomický mrtvý prostor). Při pantingu pes dýchá rychle a mělce: velký průtok vzduchu nosem, ústy a horními cestami odvádí teplo odpařováním, zatímco ventilace alveolů roste jen málo. Panting je tak hlavně termoregulační mechanismus.',
          'Part of each breath stays in the airways, where no gas exchange takes place (anatomical dead space). When panting, a dog breathes fast and shallow: the large airflow over the nose, mouth and upper airways removes heat by evaporation, while alveolar ventilation rises only a little. Panting is mainly a thermoregulatory mechanism.',
        ),
      ),
      s(
        b('Anatomie bránice', 'Anatomy of the diaphragm'),
        b(
          'Bránice se upíná na bederní obratle (pravá a levá crus), na žebra a jejich chrupavky a na mečovitý výběžek; střed tvoří šlašité centrum. Prochází jí aorta, jícen s bloudivými nervy a kaudální dutá žíla. Inervuje ji n. phrenicus z krčních míšních segmentů C5-C7.',
          'The diaphragm attaches to the lumbar vertebrae (right and left crus), the ribs and costal cartilages and the xiphoid process, with a tendinous centre. The aorta, the oesophagus with the vagal trunks and the caudal vena cava pass through it. It is supplied by the phrenic nerve from cervical spinal segments C5-C7.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Proč se plíce rozpínají spolu s hrudníkem?',
          'Why do the lungs expand with the thorax?',
        ),
        b(
          'Pohrudniční dutina je uzavřená a tlak v ní je pod atmosférickým, takže plíce sledují hrudní stěnu a bránici.',
          'The pleural cavity is closed and its pressure is below atmospheric, so the lungs follow the chest wall and diaphragm.',
        ),
      ),
      q(
        b(
          'Které svaly se zapojují při usilovném výdechu?',
          'Which muscles join in forced expiration?',
        ),
        b(
          'Vnitřní mezižeberní svaly a břišní svaly.',
          'The internal intercostal muscles and the abdominal muscles.',
        ),
      ),
      q(
        b(
          'Proč panting zvyšuje ventilaci alveolů jen málo?',
          'Why does panting raise alveolar ventilation only a little?',
        ),
        b(
          'Mělké dechy mají objem blízký mrtvému prostoru, takže většina vzduchu jen projde dýchacími cestami.',
          'Shallow breaths are close to the dead-space volume, so most of the air just passes through the airways.',
        ),
      ),
      q(
        b(
          'Ze kterých míšních segmentů vychází n. phrenicus?',
          'Which spinal segments give rise to the phrenic nerve?',
        ),
        b('Z krčních segmentů C5-C7.', 'From cervical segments C5-C7.'),
      ),
    ],
    reading: [
      "Klein BG (ed.): Cunningham's Textbook of Veterinary Physiology, 6th ed. Elsevier.",
      "Hermanson JW, de Lahunta A, Evans HE: Miller and Evans' Anatomy of the Dog, 5th ed. Elsevier.",
    ],
  },
  {
    id: 'reflex',
    group: 'physiology',
    title: b('Míšní reflexy', 'Spinal reflexes'),
    intro: b(
      'Reflexní oblouk spojuje receptor, aferentní neuron, míšní segment, eferentní (dolní motorický) neuron a sval. Vyberte reflex a sledujte, kudy vzruch vede a které segmenty se ho účastní.',
      'A reflex arc links a receptor, an afferent neuron, a spinal cord segment, an efferent (lower motor) neuron and a muscle. Pick a reflex and follow the impulse and the segments involved.',
    ),
    sections: [
      s(
        b('Části reflexního oblouku', 'Parts of the reflex arc'),
        b(
          'Podnět aktivuje receptor, například svalové vřeténko při poklepu na šlachu nebo nociceptory při stisku prstu. Aferentní vlákno vstupuje do míchy dorzálním kořenem, v šedé hmotě se přepojuje přímo nebo přes interneurony na motoneuron ventrálního rohu. Ten vede vzruch ventrálním kořenem a periferním nervem ke svalu.',
          'A stimulus activates a receptor, for example muscle spindles when a tendon is tapped or nociceptors when a toe is pinched. The afferent fibre enters the cord through the dorsal root and synapses in the grey matter, directly or through interneurons, on a ventral horn motor neuron. That neuron carries the impulse through the ventral root and a peripheral nerve to the muscle.',
        ),
      ),
      s(
        b('Monosynaptický a polysynaptický', 'Monosynaptic and polysynaptic'),
        b(
          'Patelární reflex je napínací (myotatický) reflex s jedinou synapsí mezi aferentním a eferentním neuronem. Flexorový (ucukávací) reflex je polysynaptický: zapojuje interneurony, několik segmentů a více nervů, takže se ohýbá celá končetina. Kožní reflex trupu (cutaneous trunci) má aferentní dráhu v míše, která vede kraniálně až k segmentům C8-T1.',
          'The patellar reflex is a stretch (myotatic) reflex with a single synapse between afferent and efferent neurons. The flexor (withdrawal) reflex is polysynaptic: it uses interneurons, several segments and several nerves, so the whole limb flexes. The cutaneous trunci reflex has an afferent pathway that ascends the cord to segments C8-T1.',
        ),
      ),
      s(
        b('Horní motorický neuron', 'Upper motor neuron'),
        b(
          'Reflexní oblouk funguje i bez mozku, ale sestupné dráhy z mozku (horní motorický neuron) jeho činnost tlumí a ladí. Reflex proto testuje celistvost oblouku a segmentů, které ho tvoří, a zároveň odráží vliv drah nad nimi. Výklad nálezů patří do neurologického vyšetření prováděného veterinárním lékařem.',
          'The reflex arc works without the brain, but descending pathways from the brain (upper motor neuron) damp and tune it. A reflex therefore tests the integrity of the arc and its segments and also reflects the influence of the pathways above them. Interpreting findings belongs to the neurological examination by a veterinarian.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Které segmenty a nerv tvoří patelární reflex?',
          'Which segments and nerve carry the patellar reflex?',
        ),
        b(
          'Segmenty L4-L6 a n. femoralis.',
          'Segments L4-L6 and the femoral nerve.',
        ),
      ),
      q(
        b(
          'Proč se při flexorovém reflexu ohne celá končetina?',
          'Why does the whole limb flex in the withdrawal reflex?',
        ),
        b(
          'Je polysynaptický: interneurony šíří vzruch do více segmentů a na motoneurony více flexorů.',
          'It is polysynaptic: interneurons spread the impulse over several segments to the motor neurons of several flexors.',
        ),
      ),
      q(
        b(
          'Kterým nervem odchází eferentní část kožního reflexu trupu?',
          'Which nerve carries the efferent limb of the cutaneous trunci reflex?',
        ),
        b(
          'N. thoracicus lateralis ze segmentů C8-T1 k m. cutaneus trunci.',
          'The lateral thoracic nerve from segments C8-T1 to the cutaneous trunci muscle.',
        ),
      ),
      q(
        b(
          'Kterým kořenem vstupuje aferentní vlákno do míchy?',
          'Through which root does the afferent fibre enter the cord?',
        ),
        b('Dorzálním kořenem.', 'The dorsal root.'),
      ),
    ],
    reading: [
      "de Lahunta A, Glass E, Kent M: de Lahunta's Veterinary Neuroanatomy and Clinical Neurology, 5th ed. Elsevier.",
      'Dewey CW, da Costa RC: Practical Guide to Canine and Feline Neurology, 3rd ed. Wiley-Blackwell.',
    ],
  },
  {
    id: 'lever',
    group: 'physiology',
    title: b('Páky a momenty sil v kloubu', 'Levers and joint moments'),
    intro: b(
      'Trojhlavý sval pažní působí na olecranon a drží loket proti zatížení tlapky. Sledujte, jak se s úhlem lokte mění rameno zátěže a síla, kterou musí sval vyvinout.',
      'The triceps brachii pulls on the olecranon and holds the elbow against the load on the paw. Watch how the load arm and the force the muscle must produce change with elbow angle.',
    ),
    sections: [
      s(
        b('Moment síly', 'Moment of a force'),
        b(
          'Otáčivý účinek síly na kloub je moment: síla násobená kolmou vzdáleností její nositelky od středu kloubu (ramenem síly). Aby kloub zůstal v rovnováze, musí moment svalu vyrovnat moment zátěže: síla svalu x rameno svalu = zátěž x rameno zátěže.',
          'The turning effect of a force on a joint is its moment: the force times the perpendicular distance of its line of action from the joint centre (the moment arm). For the joint to stay in balance the muscle moment must match the load moment: muscle force x muscle arm = load x load arm.',
        ),
      ),
      s(
        b('Loket jako páka', 'The elbow as a lever'),
        b(
          'Olecranon je krátké rameno: triceps se upíná jen několik centimetrů za osou lokte, zatímco reakční síla podložky působí na tlapku daleko od ní. Sval proto musí vyvinout sílu mnohonásobně větší, než je zátěž. Krátké rameno svalu zato dává velký rozsah a rychlost pohybu konce končetiny.',
          'The olecranon is a short arm: the triceps inserts only a few centimetres behind the elbow axis, while the ground reaction force acts at the paw far from it. The muscle therefore has to produce a force many times the load. In exchange, a short muscle arm gives a large range and speed of movement at the end of the limb.',
        ),
      ),
      s(
        b('Úhel kloubu mění zátěž', 'Joint angle changes the demand'),
        b(
          'Čím víc je loket ohnutý, tím dál leží tlapka od svislice procházející loktem a tím delší je rameno zátěže. Činnosti s více ohnutými klouby, například vstávání ze sedu nebo chůze do schodů, proto více zatěžují extenzory. Hodnoty v modelu jsou ilustrativní, nejde o měření.',
          'The more the elbow flexes, the further the paw lies from the vertical through the elbow and the longer the load arm. Activities with more flexed joints, such as rising from a sit or climbing stairs, therefore demand more of the extensors. Values in the model are illustrative, not measurements.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Jak se vypočítá moment síly?',
          'How is the moment of a force calculated?',
        ),
        b(
          'Síla krát kolmá vzdálenost její nositelky od středu kloubu.',
          'Force times the perpendicular distance of its line of action from the joint centre.',
        ),
      ),
      q(
        b(
          'Proč musí triceps vyvinout sílu větší, než je zátěž tlapky?',
          'Why must the triceps produce more force than the load on the paw?',
        ),
        b(
          'Jeho rameno (olecranon) je mnohem kratší než rameno zátěže.',
          'Its moment arm (the olecranon) is much shorter than the load arm.',
        ),
      ),
      q(
        b(
          'Co se stane s potřebnou silou extenzorů při větší flexi lokte pod zátěží?',
          'What happens to the extensor force needed as the loaded elbow flexes further?',
        ),
        b(
          'Roste, protože se prodlužuje rameno zátěže.',
          'It rises, because the load arm gets longer.',
        ),
      ),
    ],
    reading: [
      "Hermanson JW, de Lahunta A, Evans HE: Miller and Evans' Anatomy of the Dog, 5th ed. Elsevier.",
      'Jaegger G, Marcellin-Little DJ, Levine D (2002) Reliability of goniometry in Labrador Retrievers. American Journal of Veterinary Research 63: 979-986.',
    ],
  },
  {
    id: 'stifle',
    group: 'physiology',
    title: b(
      'Kolenní kloub a kraniální zkřížený vaz',
      'The stifle and the cranial cruciate ligament',
    ),
    intro: b(
      'Tibiální plató psa je skloněné kaudálně. Tlaková síla v kloubu proto má složku, která posouvá tibii kraniálně; tu brzdí kraniální zkřížený vaz. Změňte sklon a zkuste model bez vazu.',
      "The dog's tibial plateau slopes caudally. The compressive force in the joint therefore has a component that pushes the tibia cranially, resisted by the cranial cruciate ligament. Change the slope and try the model without the ligament.",
    ),
    sections: [
      s(
        b('Kraniální tah tibie', 'Cranial tibial thrust'),
        b(
          'Při zatížení končetiny tlačí femur na tibiální plató. Protože plató svírá s kolmicí k ose tibie úhel (sklon plató), rozkládá se tlaková síla na složku kolmou k plató a smykovou složku podél něj. Smyková složka posouvá tibii vůči femuru kraniálně; tento jev se označuje jako kraniální tah tibie. Je tím větší, čím větší je sklon a zatížení.',
          'When the limb is loaded the femur presses on the tibial plateau. Because the plateau is angled to the perpendicular of the tibial axis (the plateau slope), the compressive force splits into a component normal to the plateau and a shear component along it. The shear pushes the tibia cranially relative to the femur; this is called cranial tibial thrust. It grows with the slope and the load.',
        ),
      ),
      s(
        b('Funkce zkřížených vazů', 'What the cruciate ligaments do'),
        b(
          'Kraniální zkřížený vaz vede od kaudolaterální části femuru (vnitřní plocha laterálního kondylu) ke kraniální interkondylové ploše tibie. Brání kraniálnímu posunu tibie, nadměrné vnitřní rotaci a hyperextenzi. Kaudální zkřížený vaz brání kaudálnímu posunu tibie. Menisky zvětšují kontaktní plochu a přispívají ke stabilitě.',
          'The cranial cruciate ligament runs from the caudolateral femur (the inner surface of the lateral condyle) to the cranial intercondylar area of the tibia. It resists cranial translation of the tibia, excessive internal rotation and hyperextension. The caudal cruciate ligament resists caudal translation. The menisci enlarge the contact area and add stability.',
        ),
      ),
      s(
        b('Bez vazu', 'Without the ligament'),
        b(
          'Když vaz nepůsobí, smyková síla při každém zatížení posune tibii kraniálně. Stejný posun vyšetřuje zaškolený vyšetřující testem kraniálního šuplíku a testem tibiální komprese. Model je dvourozměrné zjednodušení; skutečný kloub ovlivňují i svaly, menisky a kloubní pouzdro. Výběr léčby je rozhodnutím veterinárního lékaře.',
          'When the ligament does not act, the shear force moves the tibia cranially with every load. Trained examiners test this same displacement with the cranial drawer and tibial compression tests. The model is a two-dimensional simplification; muscles, menisci and the joint capsule also influence the real joint. Choosing treatment is a veterinary decision.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Proč vzniká kraniální tah tibie?',
          'Why does cranial tibial thrust arise?',
        ),
        b(
          'Tlaková síla působí na kaudálně skloněné plató, takže má smykovou složku směřující kraniálně.',
          'The compressive force acts on a caudally sloping plateau, so it has a cranially directed shear component.',
        ),
      ),
      q(
        b(
          'Kterým pohybům brání kraniální zkřížený vaz?',
          'Which movements does the cranial cruciate ligament resist?',
        ),
        b(
          'Kraniálnímu posunu tibie, nadměrné vnitřní rotaci a hyperextenzi.',
          'Cranial tibial translation, excessive internal rotation and hyperextension.',
        ),
      ),
      q(
        b(
          'Jak se mění smyková síla, když se sklon plató zvětší?',
          'How does the shear force change when the plateau slope increases?',
        ),
        b(
          'Roste (v modelu úměrně sinu sklonu).',
          'It increases (in the model in proportion to the sine of the slope).',
        ),
      ),
    ],
    reading: [
      'Slocum B, Devine T (1983) Cranial tibial thrust: a primary force in the canine stifle. Journal of the American Veterinary Medical Association 183: 456-459.',
      "Hermanson JW, de Lahunta A, Evans HE: Miller and Evans' Anatomy of the Dog, 5th ed. Elsevier.",
    ],
  },
  ...clinicalTopics,
];
