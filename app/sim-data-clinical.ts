// Explanations for the ageing, body-weight and clinical-anatomy simulations
// (app/sim-clinical.tsx). Study aid only: what a condition is and which
// anatomy it involves, never treatment, doses or a diagnosis.
import type { Bilingual } from './exam-data';
import type { SimTopic } from './sim-data';
const b = (cs: string, en: string): Bilingual => ({ cs, en });
const s = (title: Bilingual, text: Bilingual) => ({ title, text });
const q = (question: Bilingual, answer: Bilingual) => ({ question, answer });

export const clinicalTopics: SimTopic[] = [
  {
    id: 'ageing',
    group: 'ageing',
    title: b('Stárnutí těla', 'The ageing body'),
    intro: b(
      'Posuňte věk psa a zvolte velikost plemene. Model ukazuje přepočet na lidský věk, životní fáze, uzávěr růstových plotének a úbytek svalové hmoty ve stáří.',
      'Move the dog through its life and pick a size. The model shows the human-equivalent age, life stages, growth-plate closure and age-related loss of muscle.',
    ),
    sections: [
      s(
        b('Psí a lidský věk', 'Dog years and human years'),
        b(
          'Pravidlo "jeden psí rok je sedm lidských" neplatí. Studie metylace DNA u labradorů (Wang a kol. 2020) navrhla přepočet lidský věk = 16 · ln(věk psa) + 31 (odvozen u labradorů, nezohledňuje velikost plemene): roční pes odpovídá zhruba třicetiletému člověku, potom stárnutí zpomaluje. Malá plemena žijí déle než velká; obří plemena stárnou rychleji a dožívají se často jen 8-10 let.',
          'The "one dog year is seven human years" rule does not hold. A DNA-methylation study in Labradors (Wang et al. 2020) proposed human age = 16 · ln(dog age) + 31 (derived in Labradors, not breed-size-specific): a one-year-old dog matches a person of about thirty, and ageing then slows. Small breeds live longer than large ones; giant breeds age faster and often live only 8-10 years.',
        ),
      ),
      s(
        b('Růst a růstové ploténky', 'Growth and growth plates'),
        b(
          'Dlouhé kosti rostou do délky v růstových ploténkách (fyzách) z chrupavky. Většina se uzavře zhruba mezi 6. a 15. měsícem věku, u velkých plemen později. Do uzávěru jsou fyzy nejslabším místem kosti: úraz, který by dospělý pes přestál s podvrtnutím, může u štěněte poškodit fyzu a narušit růst končetiny.',
          "Long bones grow in length at cartilage growth plates (physes). Most close between about 6 and 15 months of age, later in large breeds. Until they close the physes are the weakest part of the bone: an injury that would sprain an adult can damage a puppy's physis and disturb limb growth.",
        ),
      ),
      s(
        b('Sarkopenie a stárnoucí tkáně', 'Sarcopenia and ageing tissues'),
        b(
          'Sarkopenie je úbytek svalové hmoty a síly s věkem, nezávislý na nemoci. U psa bývá nejdřív vidět nad bederními svaly a na stehnech. Svalová hmota se hodnotí odděleně od tukových zásob (skóre svalové kondice, MCS). Kloubní chrupavka s věkem ztrácí vodu a proteoglykany a meziobratlové ploténky degenerují, u chondrodystrofických plemen už v mládí.',
          'Sarcopenia is the age-related loss of muscle mass and strength, independent of disease. In dogs it usually shows first over the lumbar epaxial muscles and the thighs. Muscle mass is scored separately from fat (the muscle condition score, MCS). Articular cartilage loses water and proteoglycans with age, and intervertebral discs degenerate, in chondrodystrophic breeds already when young.',
        ),
      ),
      s(
        b('Životní fáze', 'Life stages'),
        b(
          'Směrnice AAHA (2019) dělí život psa na štěně, mladého dospělého, dospělého, seniora (poslední čtvrtina předpokládané délky života) a konec života. Hranice se posouvají podle velikosti plemene. U seniorů se častěji objevuje osteoartróza, onemocnění srdce a ledvin a kognitivní dysfunkce, proto jsou kontroly častější.',
          "The AAHA guidelines (2019) divide a dog's life into puppy, young adult, mature adult, senior (the last quarter of expected lifespan) and end of life. The boundaries shift with breed size. Seniors more often have osteoarthritis, heart and kidney disease and cognitive dysfunction, so check-ups become more frequent.",
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Kolika lidským rokům odpovídá dvouletý pes podle přepočtu z metylace DNA?',
          'How old in human years is a two-year-old dog by the DNA-methylation formula?',
        ),
        b('Asi 42 let: 16 · ln 2 + 31 ≈ 42.', 'About 42: 16 · ln 2 + 31 ≈ 42.'),
      ),
      q(
        b(
          'Proč jsou fyzy u štěněte zranitelné?',
          "Why are a puppy's physes vulnerable?",
        ),
        b(
          'Jsou z chrupavky a slabší než okolní kost i vazy, takže síla, která by u dospělého natáhla vaz, může fyzu zlomit.',
          'They are cartilage and weaker than the surrounding bone and ligaments, so a force that would sprain an adult can fracture the physis.',
        ),
      ),
      q(
        b(
          'Jaký je rozdíl mezi BCS a MCS?',
          'What is the difference between BCS and MCS?',
        ),
        b(
          'BCS hodnotí tukové zásoby, MCS svalovou hmotu. Obézní pes může mít zároveň úbytek svalů.',
          'BCS scores fat stores, MCS scores muscle mass. An obese dog can still have muscle loss.',
        ),
      ),
    ],
    reading: [
      'Wang T et al. (2020) Quantitative translation of dog-to-human aging by conserved remodeling of the DNA methylation landscape. Cell Systems 11: 176-185.',
      'Kraus C, Pavard S, Promislow DEL (2013) The size-life span trade-off decomposed: why large dogs die young. American Naturalist 181: 492-505.',
      'Creevy KE et al. (2019) 2019 AAHA Canine Life Stage Guidelines. JAAHA 55: 267-290.',
      'Freeman LM (2012) Cachexia and sarcopenia: emerging syndromes of importance in dogs and cats. JVIM 26: 3-17.',
    ],
  },
  {
    id: 'weight',
    group: 'ageing',
    title: b('Tělesná kondice a hmotnost', 'Body condition and weight'),
    intro: b(
      'Posuňte kondiční skóre (BCS 1-9) a sledujte, jak se mění obrys psa shora a z boku, tuková vrstva nad žebry a zátěž, kterou nesou hrudní končetiny.',
      'Move the body condition score (BCS 1-9) and watch the outline from above and from the side, the fat over the ribs and the load the forelimbs carry.',
    ),
    sections: [
      s(
        b('Devítibodové kondiční skóre', 'The nine-point body condition score'),
        b(
          'BCS podle WSAVA se určuje pohledem a pohmatem. Ideál je 4-5: žebra jsou hmatná pod tenkou vrstvou tuku, shora je vidět pas a z boku vtažení břicha. Skóre 6-7 znamená nadváhu, 8-9 obezitu, 1-3 podváhu. Každý bod nad 5 odpovídá zhruba 10-15 % hmotnosti navíc.',
          'The WSAVA BCS is assessed by eye and by hand. Ideal is 4-5: the ribs are palpable under a thin fat cover, a waist is seen from above and an abdominal tuck from the side. Scores 6-7 mean overweight, 8-9 obese, 1-3 underweight. Each point above 5 is roughly 10-15% extra body weight.',
        ),
      ),
      s(
        b('Hmotnost a klouby', 'Weight and joints'),
        b(
          'Ve stoji nesou hrudní končetiny asi 60 % hmotnosti těla, při pohybu ještě více v každém kroku. Každý kilogram navíc tak zatěžuje lokty, zápěstí i kyčle tisíckrát denně. Celoživotní studie labradorů (Kealy a kol. 2002) ukázala, že psi krmení o 25 % méně měli medián délky života o 1,8 roku delší a osteoartróza se u nich objevila později.',
          'Standing, the forelimbs carry about 60% of body weight, and more with each step in motion. Every extra kilogram loads the elbows, carpi and hips thousands of times a day. A lifelong Labrador study (Kealy et al. 2002) found that dogs fed 25% less lived a median 1.8 years longer and developed osteoarthritis later.',
        ),
      ),
      s(
        b('Tuk jako orgán', 'Fat as an organ'),
        b(
          'Tuková tkáň není jen zásoba energie. Uvolňuje hormony a zánětlivé látky (adipokiny, například leptin), takže obezita udržuje mírný chronický zánět. Ten souvisí s inzulinovou rezistencí, dýchacími obtížemi, sníženou tolerancí zátěže a horším průběhem osteoartrózy.',
          'Adipose tissue is not just an energy store. It releases hormones and inflammatory signals (adipokines such as leptin), so obesity keeps up a low-grade chronic inflammation. This is linked to insulin resistance, breathing difficulty, reduced exercise tolerance and worse osteoarthritis.',
        ),
      ),
      s(
        b('Svaly versus tuk', 'Muscle versus fat'),
        b(
          'Hmotnost sama neříká, z čeho tělo je. Starý nebo nemocný pes může mít normální váhu a přitom málo svalů a hodně tuku. Proto se vedle BCS hodnotí i svalová kondice (MCS) pohmatem nad lebkou, lopatkami, bederní páteří a pánví.',
          'Weight alone does not say what the body is made of. An old or ill dog can weigh normal yet carry little muscle and much fat. That is why muscle condition (MCS) is scored alongside BCS by palpating over the skull, scapulae, lumbar spine and pelvis.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Jaké znaky má pes s BCS 5/9?',
          'What does a dog with BCS 5/9 look and feel like?',
        ),
        b(
          'Žebra hmatná bez nadbytku tuku, pas viditelný shora, vtažení břicha z boku.',
          'Ribs palpable without excess fat, waist seen from above, abdominal tuck from the side.',
        ),
      ),
      q(
        b(
          'Kolik zhruba váží navíc pes s BCS 7/9?',
          'Roughly how much extra weight does a BCS 7/9 dog carry?',
        ),
        b(
          'Asi 20-30 %, protože každý bod nad 5 je zhruba 10-15 %.',
          'About 20-30%, as each point above 5 is roughly 10-15%.',
        ),
      ),
      q(
        b(
          'Co ukázala studie Kealyho a kol. (2002)?',
          'What did the Kealy et al. (2002) study show?',
        ),
        b(
          'Labradoři krmení o 25 % méně žili v mediánu o 1,8 roku déle a osteoartróza u nich nastoupila později.',
          'Labradors fed 25% less lived a median 1.8 years longer and developed osteoarthritis later.',
        ),
      ),
    ],
    reading: [
      'Laflamme DP (1997) Development and validation of a body condition score system for dogs. Canine Practice 22: 10-15.',
      'Kealy RD et al. (2002) Effects of diet restriction on life span and age-related changes in dogs. JAVMA 220: 1315-1320.',
      'German AJ (2006) The growing problem of obesity in dogs and cats. Journal of Nutrition 136: 1940S-1946S.',
      'WSAVA Global Nutrition Committee: Body Condition Score and Muscle Condition Score charts.',
    ],
  },
  {
    id: 'hip',
    group: 'clinical',
    title: b('Dysplazie kyčelního kloubu', 'Hip dysplasia'),
    intro: b(
      'Ventrodorzální pohled na kyčle. Posuňte kloubní volnost a sledujte, jak hlavice femuru vyjíždí z jamky a klesá Norbergův úhel; zvolte stupeň osteoartrózy.',
      'A ventrodorsal view of the hips. Move the joint laxity and watch the femoral head ride out of the acetabulum and the Norberg angle fall; pick a stage of osteoarthritis.',
    ),
    sections: [
      s(
        b('Co se děje', 'What happens'),
        b(
          'Dysplazie kyčelního kloubu je vývojová porucha: kloub štěněte je volný (laxní), hlavice femuru se v jamce posouvá a zatížení se soustředí na malou plochu okraje acetabula. Chrupavka se tam opotřebovává, kloubní pouzdro zesiluje a vznikají osteofyty. Výsledkem je sekundární osteoartróza, která postupuje celý život.',
          "Hip dysplasia is a developmental disorder: the puppy's joint is lax, the femoral head shifts in the socket and load concentrates on a small area of the acetabular rim. Cartilage wears there, the joint capsule thickens and osteophytes form. The result is secondary osteoarthritis that progresses for life.",
        ),
      ),
      s(
        b('Kdo je ohrožen', 'Who is at risk'),
        b(
          'Dědičnost je polygenní a vliv má i prostředí: rychlý růst a nadměrná výživa ve štěněcím věku. Častá je u velkých plemen (německý ovčák, labradorský a zlatý retrívr, bernský salašník, rotvajler), vyskytuje se ale i u koček a malých psů.',
          'Inheritance is polygenic and environment matters too: fast growth and overfeeding in puppyhood. It is common in large breeds (German shepherd, Labrador and golden retriever, Bernese mountain dog, Rottweiler), but also occurs in cats and small dogs.',
        ),
      ),
      s(
        b('Jak se hodnotí', 'How it is scored'),
        b(
          'Screeningové programy hodnotí rentgenové snímky. Systém FCI používá mimo jiné Norbergův úhel mezi spojnicí středů hlavic a spojnicí středu hlavice s kraniálním okrajem acetabula; 105° a více je jedním z kritérií normálního stupně, hodnotitelé však posuzují celý snímek. Metoda PennHIP měří distrakční index, tedy jak daleko lze hlavici z jamky vysunout. Výsledky slouží chovatelům k výběru.',
          'Screening schemes score radiographs. The FCI scheme uses, among other things, the Norberg angle between the line joining the femoral head centres and the line from a head centre to the cranial acetabular rim; 105° or more is one criterion for a normal grade, but scrutineers grade the whole radiograph. PennHIP measures a distraction index, how far the head can be moved out of the socket. Breeders use the results for selection.',
        ),
      ),
      s(
        b('Pohyb a svaly', 'Movement and muscles'),
        b(
          'Pes s bolestivými kyčlemi přenáší váhu dopředu na hrudní končetiny, zkracuje krok pánevních končetin, při běhu může skákat "zaječím" souběžným odrazem a hůř vstává. Svaly zádě a stehen ubývají. Silné a objemné svaly kolem kyčle kloub stabilizují, proto je udržení svalové hmoty a štíhlé postavy důležité celý život.',
          'A dog with sore hips shifts weight forward onto the forelimbs, shortens its hind stride, may "bunny-hop" with both hind limbs pushing together and rises with difficulty. Croup and thigh muscles waste. Strong, bulky muscles around the hip stabilise it, so keeping muscle mass and a lean figure matters for life.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Co je prvotní poruchou u dysplazie kyčle?',
          'What is the primary fault in hip dysplasia?',
        ),
        b(
          'Kloubní volnost (laxita); osteoartróza vzniká až druhotně.',
          'Joint laxity; osteoarthritis follows secondarily.',
        ),
      ),
      q(
        b(
          'Jak se mění Norbergův úhel při subluxaci?',
          'How does the Norberg angle change with subluxation?',
        ),
        b(
          'Klesá, protože hlavice se vzdaluje od kraniálního okraje jamky; v systému FCI je 105° a více jedním z kritérií normy.',
          'It falls, as the head moves away from the cranial acetabular rim; in the FCI scheme 105° or more is one criterion of a normal grade.',
        ),
      ),
      q(
        b(
          'Proč pes s bolestivými kyčlemi zatěžuje víc hrudní končetiny?',
          'Why does a dog with sore hips load its forelimbs more?',
        ),
        b(
          'Posunem těžiště dopředu ulehčuje pánevním končetinám; dlouhodobě tím ubývají svaly zádě a přetěžují se lokty a ramena.',
          'Moving the centre of mass forward unloads the hind limbs; over time croup muscles waste and elbows and shoulders are overloaded.',
        ),
      ),
    ],
    reading: [
      'Flückiger M (2007) Scoring radiographs for canine hip dysplasia - the big three organisations in the world. EJCAP 17: 135-140.',
      'Smith GK, Biery DN, Gregor TP (1990) New concepts of coxofemoral joint stability and the development of a clinical stress-radiographic method for quantitating hip joint laxity in the dog. JAVMA 196: 59-70.',
      'Tobias KM, Johnston SA (eds) Veterinary Surgery: Small Animal, 2nd ed. Elsevier.',
    ],
  },
  {
    id: 'disc',
    group: 'clinical',
    title: b(
      'Onemocnění meziobratlové ploténky',
      'Intervertebral disc disease',
    ),
    intro: b(
      'Příčný řez obratlem s míchou. Zvolte typ výhřezu podle Hansena a spusťte: materiál ploténky se posouvá do páteřního kanálu a utlačuje míchu.',
      'A cross-section of a vertebra and the cord. Pick a Hansen type and play it: disc material moves into the vertebral canal and compresses the spinal cord.',
    ),
    sections: [
      s(
        b('Stavba ploténky', 'How a disc is built'),
        b(
          'Meziobratlová ploténka má gelové jádro (nucleus pulposus) obklopené vazivovým prstencem (anulus fibrosus). Dorzální část prstence je tenčí a nad ní leží mícha, proto se ploténky vyhřezávají hlavně dorzálně do kanálu. Mezi hlavicemi žeber T2-T10 vede vaz (lig. intercapitale), který ploténky v této oblasti chrání; výhřezy jsou proto nejčastější v přechodu T11-L2 a v krku.',
          'An intervertebral disc has a gel core (nucleus pulposus) inside a fibrous ring (anulus fibrosus). The dorsal part of the ring is thinner and the cord lies just above it, so discs herniate mainly dorsally into the canal. Between the rib heads of T2-T10 runs the intercapital ligament, which protects those discs; herniations are therefore most common at the T11-L2 junction and in the neck.',
        ),
      ),
      s(
        b('Hansen typ I', 'Hansen type I'),
        b(
          'U chondrodystrofických plemen (jezevčík, francouzský buldoček, bígl, pekinéz, šicu) jádro ploténky chondroidně degeneruje a zvápenatí už v prvních letech života. Prstenec náhle praskne a zvápenatělé jádro vystřelí do kanálu (extruze). Obtíže začínají náhle, typicky ve 3-7 letech.',
          'In chondrodystrophic breeds (dachshund, French bulldog, beagle, Pekingese, Shih Tzu) the nucleus undergoes chondroid degeneration and calcifies in the first years of life. The anulus ruptures suddenly and the calcified nucleus is expelled into the canal (extrusion). Signs start suddenly, typically at 3-7 years.',
        ),
      ),
      s(
        b('Hansen typ II', 'Hansen type II'),
        b(
          'U starších psů velkých nechondrodystrofických plemen ploténka degeneruje vazivově. Prstenec se postupně vyklenuje do kanálu (protruze) a útlak míchy narůstá pomalu během týdnů až měsíců. Vedle toho se popisuje i typ III, kdy prudký náraz vymrští malé množství zdravého jádra a míchu pohmoždí bez trvalého útlaku.',
          'In older dogs of large non-chondrodystrophic breeds the disc degenerates fibrously. The anulus gradually bulges into the canal (protrusion) and cord compression builds slowly over weeks to months. A type III is also described, in which a sudden impact ejects a little healthy nucleus that bruises the cord without lasting compression.',
        ),
      ),
      s(
        b('Stupně neurologického postižení', 'Grades of neurological deficit'),
        b(
          'Postižení míchy se popisuje stupnicí (např. modifikovaná Frankelova): od samotné bolesti zad, přes ataxii a parézu se zachovanou chůzí, parézu bez chůze, plegii, až po ztrátu hluboké bolestivé citlivosti. Nejdřív se ztrácí propriocepce (tlustá myelinizovaná vlákna), nakonec vnímání hluboké bolesti (tenká vlákna uložená hluboko v míše).',
          'Cord damage is described on a scale (for example the modified Frankel score): from back pain alone, through ataxia and paresis with walking preserved, non-ambulatory paresis and plegia, to loss of deep pain perception. Proprioception goes first (large myelinated fibres), deep pain perception last (small fibres deep in the cord).',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Proč jsou výhřezy ploténky v hrudní páteři T2-T10 vzácné?',
          'Why are disc herniations at T2-T10 rare?',
        ),
        b(
          'Ploténky tam překrývá lig. intercapitale mezi hlavicemi žeber.',
          'The intercapital ligament between the rib heads covers those discs.',
        ),
      ),
      q(
        b(
          'Jak se liší Hansen typ I a typ II?',
          'How do Hansen type I and type II differ?',
        ),
        b(
          'Typ I: náhlá extruze zvápenatělého jádra, mladší chondrodystrofická plemena. Typ II: pozvolná protruze prstence, starší velká plemena.',
          'Type I: sudden extrusion of a calcified nucleus, younger chondrodystrophic breeds. Type II: slow protrusion of the anulus, older large breeds.',
        ),
      ),
      q(
        b(
          'Která funkce míchy se při útlaku ztrácí jako poslední?',
          'Which cord function is lost last under compression?',
        ),
        b(
          'Vnímání hluboké bolesti, protože ho vedou tenká vlákna uložená hluboko v míše.',
          'Deep pain perception, carried by small fibres deep in the cord.',
        ),
      ),
    ],
    reading: [
      'Brisson BA (2010) Intervertebral disc disease in dogs. Vet Clin North Am Small Anim Pract 40: 829-858.',
      'Fenn J, Olby NJ et al. (2020) Classification of intervertebral disc disease. Frontiers in Veterinary Science 7: 579025.',
      "de Lahunta A, Glass E, Kent M: de Lahunta's Veterinary Neuroanatomy and Clinical Neurology, 5th ed. Elsevier.",
    ],
  },
  {
    id: 'patella',
    group: 'clinical',
    title: b('Luxace pately', 'Patellar luxation'),
    intro: b(
      'Kraniální pohled na kolenní kloub. Zvolte stupeň 1-4 a spusťte ohýbání kolena: sledujte, kdy čéška vyklouzne z trochley a jak se mění linie čtyřhlavého svalu.',
      'A cranial view of the stifle. Pick grade 1-4 and run flexion and extension: watch when the patella slips out of the trochlea and how the quadriceps line changes.',
    ),
    sections: [
      s(
        b('Anatomie', 'Anatomy'),
        b(
          'Čéška (patella) je sezamská kost ve šlaše čtyřhlavého svalu stehenního. Klouže v žlábku (trochlea ossis femoris) mezi dvěma hřebeny a přes přímý vaz čéšky táhne za drsnatinu tibie (tuberositas tibiae). Celý extenzorový aparát má ležet v jedné přímce od kyčle po drsnatinu.',
          'The patella is a sesamoid bone in the tendon of the quadriceps femoris. It glides in the femoral trochlear groove between two ridges and pulls through the patellar ligament on the tibial tuberosity. The whole extensor mechanism should line up from the hip to the tuberosity.',
        ),
      ),
      s(
        b('Mediální a laterální luxace', 'Medial and lateral luxation'),
        b(
          'Mediální luxace je nejčastější, zvláště u malých plemen (pomeranian, jorkšírský teriér, čivava, pudl), ale přibývá i u velkých psů. Laterální luxace se objevuje spíš u velkých plemen. Bývá spojena s mělkou trochleou, mediálním posunem drsnatiny tibie a osovými odchylkami femuru a tibie, takže sval táhne čéšku mimo žlábek.',
          'Medial luxation is the most common, especially in small breeds (Pomeranian, Yorkshire terrier, Chihuahua, poodle), but it is increasing in large dogs. Lateral luxation is seen more in large breeds. It goes with a shallow trochlea, a medially placed tibial tuberosity and angular or torsional deviation of the femur and tibia, so the muscle pulls the patella out of the groove.',
        ),
      ),
      s(
        b('Stupně 1-4', 'Grades 1-4'),
        b(
          'Stupeň 1: čéšku lze vysunout rukou, ale sama se vrátí. Stupeň 2: vyklouzne při ohnutí kolena nebo manipulaci a zůstane mimo, dokud se koleno nenatáhne. Stupeň 3: je většinu času mimo žlábek, lze ji vrátit rukou, ale znovu vyklouzne. Stupeň 4: je trvale mimo a vrátit nejde; trochlea bývá plochá a končetina deformovaná.',
          'Grade 1: the patella can be pushed out by hand but returns on its own. Grade 2: it slips out with stifle flexion or manipulation and stays out until the stifle is extended. Grade 3: it is out of the groove most of the time, can be pushed back by hand but slips out again. Grade 4: it is permanently out and cannot be replaced; the trochlea is often flat and the limb deformed.',
        ),
      ),
      s(
        b('Co je vidět v pohybu', 'What is seen in motion'),
        b(
          'Typické je občasné "poskočení": pes několik kroků nese končetinu ve vzduchu a pak normálně pokračuje, jakmile čéška zapadne zpět. Při vyšších stupních chodí s pokrčenými koleny a vtočenými prsty. Dlouhodobé tření poškozuje chrupavku a luxace pately zvyšuje zátěž předního zkříženého vazu.',
          'Typical is an occasional "skip": the dog carries the limb for a few steps and then carries on normally once the patella pops back. At higher grades it walks with bent stifles and toes turned in. Long-term rubbing damages cartilage, and patellar luxation adds strain on the cranial cruciate ligament.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Jak se liší stupeň 2 a stupeň 3?',
          'How does grade 2 differ from grade 3?',
        ),
        b(
          'U stupně 2 je čéška většinou ve žlábku a vyklouzne jen při ohnutí; u stupně 3 je většinou mimo.',
          'In grade 2 the patella is mostly in the groove and slips out on flexion; in grade 3 it is mostly out.',
        ),
      ),
      q(
        b(
          'Které strukturální odchylky bývají s mediální luxací spojeny?',
          'Which structural deviations go with medial luxation?',
        ),
        b(
          'Mělká trochlea, mediálně posunutá drsnatina tibie a osové či torzní odchylky femuru a tibie.',
          'A shallow trochlea, a medially placed tibial tuberosity and angular or torsional deviation of femur and tibia.',
        ),
      ),
      q(
        b(
          'Jak vypadá typické "poskočení"?',
          'What does the typical "skip" look like?',
        ),
        b(
          'Pes na pár kroků zvedne pánevní končetinu a pak normálně pokračuje, když čéška zapadne zpět.',
          'The dog lifts the hind limb for a few strides and then carries on normally once the patella pops back.',
        ),
      ),
    ],
    reading: [
      'Singleton WB (1969) The surgical correction of stifle deformities in the dog. Journal of Small Animal Practice 10: 59-69.',
      'Roush JK (1993) Canine patellar luxation. Vet Clin North Am Small Anim Pract 23: 855-868.',
      "Hermanson JW, de Lahunta A, Evans HE: Miller and Evans' Anatomy of the Dog, 5th ed. Elsevier.",
    ],
  },
  {
    id: 'gdv',
    group: 'clinical',
    title: b('Dilatace a torze žaludku (GDV)', 'Gastric dilatation-volvulus'),
    intro: b(
      'Schéma dutiny břišní. Spusťte: žaludek se nafukuje plynem a otáčí kolem své osy, slezina se táhne s ním a tlak na velké žíly omezuje návrat krve k srdci.',
      'A schematic abdomen. Play it: the stomach fills with gas and turns on its axis, the spleen is dragged along and pressure on the great veins cuts the blood returning to the heart.',
    ),
    sections: [
      s(
        b('Co se děje', 'What happens'),
        b(
          'Žaludek se rozepne plynem (dilatace) a otočí kolem své dlouhé osy (volvulus), obvykle o 180-270°, při pohledu od ocasu na psa ležícího na zádech ve směru hodinových ručiček. Pylorus se přesune z pravé strany ventrálně a doleva nad kardii. Uzavřením obou vstupů se plyn nemůže dostat ven a tlak dál stoupá.',
          'The stomach distends with gas (dilatation) and turns on its long axis (volvulus), usually by 180-270°, clockwise when viewed from caudal with the dog on its back. The pylorus moves from the right side ventrally and to the left, above the cardia. With both openings twisted shut the gas cannot escape and pressure keeps rising.',
        ),
      ),
      s(
        b('Proč je to život ohrožující', 'Why it is life threatening'),
        b(
          'Rozepnutý žaludek stlačuje kaudální dutou žílu a vrátnicovou žílu, takže se k srdci vrací méně krve a vzniká šok. Tlačí na bránici a ztěžuje dýchání. Stěna žaludku může odumřít a slezina, připojená gastrosplenickým vazem, se přetočí s ním. GDV je akutní stav: pes s podezřením na něj patří okamžitě k veterinárnímu lékaři.',
          'The distended stomach presses on the caudal vena cava and portal vein, so less blood returns to the heart and shock develops. It pushes on the diaphragm and hampers breathing. The stomach wall can die, and the spleen, attached by the gastrosplenic ligament, is twisted with it. GDV is an emergency: a dog suspected of it needs a veterinarian immediately.',
        ),
      ),
      s(
        b('Kdo je ohrožen', 'Who is at risk'),
        b(
          'Nejvíc jsou ohrožena velká plemena s hlubokým a úzkým hrudníkem: doga, německý ovčák, výmarský ohař, standardní pudl, irský setr, bernský salašník. Riziko roste s věkem a s výskytem u příbuzných. Studie (Glickman a kol. 2000) spojily vyšší riziko také s jedním velkým krmením denně, rychlým žraním, bojácnou povahou; jedna studie i se zvýšenou miskou.',
          'Large breeds with a deep, narrow chest are most at risk: Great Dane, German shepherd, Weimaraner, standard poodle, Irish setter, Bernese mountain dog. Risk rises with age and with affected relatives. Studies (Glickman et al. 2000) also linked higher risk to one large meal a day, fast eating, a fearful temperament, and one study a raised food bowl.',
        ),
      ),
      s(
        b('Čeho si majitel všimne', 'What owners notice'),
        b(
          'Popisuje se neklid, opakované naprázdno zvracení nebo dávení bez obsahu, slinění a rychle se zvětšující, napjaté břicho za žebry. Na pravém bočním rentgenovém snímku bývá žaludek rozdělený přepážkou na dvě bubliny ("double bubble").',
          'Owners describe restlessness, repeated unproductive retching, drooling and a rapidly enlarging, tight abdomen behind the ribs. On a right lateral radiograph the stomach is often divided by a fold into two gas bubbles (the "double bubble").',
        ),
      ),
    ],
    quiz: [
      q(
        b('Proč GDV vede k šoku?', 'Why does GDV lead to shock?'),
        b(
          'Rozepnutý žaludek stlačuje kaudální dutou a vrátnicovou žílu a omezuje návrat krve k srdci.',
          'The distended stomach compresses the caudal vena cava and portal vein and cuts venous return to the heart.',
        ),
      ),
      q(
        b(
          'Kam se při torzi přesouvá pylorus?',
          'Where does the pylorus move in volvulus?',
        ),
        b(
          'Z pravé strany ventrálně a doleva, dorzálně nad kardii.',
          'From the right side ventrally and to the left, dorsal to the cardia.',
        ),
      ),
      q(
        b(
          'Proč se se žaludkem často otočí i slezina?',
          'Why is the spleen often twisted too?',
        ),
        b(
          'Je k velkému zakřivení žaludku připojena gastrosplenickým vazem.',
          'It is attached to the greater curvature by the gastrosplenic ligament.',
        ),
      ),
    ],
    reading: [
      'Glickman LT et al. (2000) Incidence of and breed-related risk factors for gastric dilatation-volvulus in dogs. JAVMA 216: 40-45.',
      'Glickman LT et al. (2000) Non-dietary risk factors for gastric dilatation-volvulus in large and giant breed dogs. JAVMA 217: 1492-1499.',
      'Tobias KM, Johnston SA (eds) Veterinary Surgery: Small Animal, 2nd ed. Elsevier.',
    ],
  },
  {
    id: 'mmvd',
    group: 'clinical',
    title: b('Degenerace mitrální chlopně', 'Mitral valve disease'),
    intro: b(
      'Čtyřdutinové srdce jako v simulaci srdečního cyklu. Posuňte závažnost: cípy mitrální chlopně ztlušťují, v systole proudí krev zpět do levé síně, síň se zvětšuje a mezi ozvami se objeví šelest.',
      'The four-chamber heart from the cardiac-cycle model. Move the severity: the mitral leaflets thicken, blood leaks back into the left atrium in systole, the atrium enlarges and a murmur appears between the heart sounds.',
    ),
    sections: [
      s(
        b('Myxomatózní degenerace', 'Myxomatous degeneration'),
        b(
          'Myxomatózní degenerace mitrální chlopně (MMVD) je nejčastější získané onemocnění srdce psů. Cípy chlopně ztlušťují a měknou, šlašinky se prodlužují nebo trhají a chlopeň se v systole vyklene do síně a netěsní. Část krve se při každém stahu vrací do levé síně (mitrální regurgitace).',
          'Myxomatous mitral valve disease (MMVD) is the most common acquired heart disease of dogs. The leaflets thicken and soften, the chordae lengthen or tear, and the valve bulges into the atrium in systole and leaks. Part of each stroke flows back into the left atrium (mitral regurgitation).',
        ),
      ),
      s(
        b('Kdo je ohrožen', 'Who is at risk'),
        b(
          'Postihuje hlavně starší psy malých a středních plemen. U kavalír king charles španělů začíná dříve a je velmi častá díky dědičnosti; dále jezevčíci, pudlové, čivavy a další malá plemena. Samci bývají postiženi dříve než feny.',
          'It mainly affects older dogs of small and medium breeds. In Cavalier King Charles spaniels it starts earlier and is very common because of inheritance; also dachshunds, poodles, Chihuahuas and other small breeds. Males tend to be affected earlier than females.',
        ),
      ),
      s(
        b('Šelest a srdce', 'The murmur and the heart'),
        b(
          'Zpětný proud vytváří systolický šelest mezi 1. a 2. ozvou, nejlépe slyšitelný vlevo v oblasti srdečního hrotu (mitrální oblast, 5. mezižebří). Objemové přetížení postupně zvětšuje levou síň a komoru. Stadia ACVIM (A, B1, B2, C, D) popisují cestu od ohroženého psa bez nálezu po srdeční selhání.',
          'The backflow makes a systolic murmur between the first and second heart sounds, loudest on the left over the apex (the mitral area, 5th intercostal space). Volume overload gradually enlarges the left atrium and ventricle. The ACVIM stages (A, B1, B2, C, D) describe the path from an at-risk dog with no findings to heart failure.',
        ),
      ),
      s(
        b('Význam pro pohyb', 'Why it matters for exercise'),
        b(
          'Dokud je srdce kompenzované, pes se pohybuje normálně. S postupem nemoci klesá tolerance zátěže, objevuje se kašel a zrychlené dýchání v klidu. Majitelé bývají veterinárním lékařem požádáni, aby doma počítali dechovou frekvenci ve spánku. Míru zátěže u psa se srdečním onemocněním určuje jeho veterinární lékař.',
          'While the heart is compensated the dog moves normally. As the disease advances exercise tolerance falls, and coughing and fast breathing at rest appear. Owners are often asked by their veterinarian to count the sleeping breathing rate at home. How much exercise a dog with heart disease should do is decided by its veterinarian.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Kde a kdy je šelest při MMVD nejlépe slyšet?',
          'Where and when is the MMVD murmur best heard?',
        ),
        b(
          'V systole mezi S1 a S2, vlevo nad srdečním hrotem (mitrální oblast, 5. mezižebří).',
          'In systole between S1 and S2, on the left over the apex (mitral area, 5th intercostal space).',
        ),
      ),
      q(
        b('Proč se zvětšuje levá síň?', 'Why does the left atrium enlarge?'),
        b(
          'Při každé systole do ní proudí zpět část krve z komory, takže je objemově přetížená.',
          'Part of each ventricular stroke flows back into it, so it is volume overloaded.',
        ),
      ),
      q(
        b(
          'Které plemeno je typicky postiženo dříve?',
          'Which breed is typically affected earlier?',
        ),
        b('Kavalír king charles španěl.', 'The Cavalier King Charles spaniel.'),
      ),
    ],
    reading: [
      'Keene BW et al. (2019) ACVIM consensus guidelines for the diagnosis and treatment of myxomatous mitral valve disease in dogs. JVIM 33: 1127-1140.',
      'Borgarelli M, Buchanan JW (2012) Historical review, epidemiology and natural history of degenerative mitral valve disease. Journal of Veterinary Cardiology 14: 93-101.',
      "Klein BG (ed) Cunningham's Textbook of Veterinary Physiology, 6th ed. Elsevier.",
    ],
  },
  {
    id: 'fracture',
    group: 'clinical',
    title: b('Hojení zlomenin', 'Fracture healing'),
    intro: b(
      'Diafýza dlouhé kosti po zlomenině. Spusťte čas: hematom, měkký svalek, tvrdý svalek a remodelace. Níže zvolte typ zlomeniny růstové ploténky podle Saltera a Harrise.',
      'The shaft of a long bone after a fracture. Run the clock: haematoma, soft callus, hard callus and remodelling. Below, pick a Salter-Harris type of growth-plate fracture.',
    ),
    sections: [
      s(
        b('Čtyři fáze', 'Four phases'),
        b(
          'Hojení přes svalek (sekundární) probíhá ve fázích, které se překrývají. Zánět a hematom (první dny): krevní sraženina a buňky zánětu. Měkký svalek (zhruba 1.-3. týden): vazivo a chrupavka přemostí lom. Tvrdý svalek (zhruba 3.-12. týden): chrupavka se mění v kost. Remodelace (měsíce až roky): kost se přestaví podle zatížení. U štěňat jde vše mnohem rychleji než u starých psů.',
          'Healing by callus (secondary healing) runs in overlapping phases. Inflammation and haematoma (first days): a blood clot and inflammatory cells. Soft callus (about weeks 1-3): fibrous tissue and cartilage bridge the gap. Hard callus (about weeks 3-12): the cartilage turns into bone. Remodelling (months to years): the bone is rebuilt to match its load. In puppies all of it is much faster than in old dogs.',
        ),
      ),
      s(
        b('Stabilita a deformace', 'Stability and strain'),
        b(
          'Která tkáň v lomu vznikne, závisí na tom, jak moc se úlomky proti sobě pohybují (teorie deformace podle Perrena). Granulační tkáň snese velkou deformaci, chrupavka střední a kost jen kolem 2 %. Při pevném a přesném spojení se kost hojí přímo bez svalku (primární hojení); při mírném pohybu vzniká svalek.',
          "Which tissue forms in the gap depends on how much the fragments move against each other (Perren's strain theory). Granulation tissue tolerates large strain, cartilage moderate and bone only about 2%. With rigid, exact fixation bone heals directly without callus (primary healing); with some motion a callus forms.",
        ),
      ),
      s(
        b('Zlomeniny růstové ploténky', 'Growth-plate fractures'),
        b(
          'Klasifikace podle Saltera a Harrise dělí zlomeniny fyzy na pět typů. I: lom vede přímo fyzou. II: fyzou a kouskem metafýzy (nejčastější). III: fyzou a epifýzou do kloubu. IV: přes metafýzu, fyzu i epifýzu. V: rozdrcení fyzy, které se často pozná až podle předčasného uzávěru. Poškozená fyza může přestat růst; na distální ulně to vede k zakřivení předloktí.',
          'The Salter-Harris classification sorts physeal fractures into five types. I: the line runs straight through the physis. II: through the physis and a piece of metaphysis (the most common). III: through the physis and epiphysis into the joint. IV: across metaphysis, physis and epiphysis. V: a crush of the physis, often recognised only by its premature closure. A damaged physis can stop growing; at the distal ulna this bows the forearm.',
        ),
      ),
      s(
        b('Co hojení zpomaluje', 'What slows healing'),
        b(
          'Hojení zpomaluje vysoký věk, špatné prokrvení (rozsáhlé poranění měkkých tkání, distální radius a ulna u malých plemen), nestabilita, infekce a celková onemocnění. Kost i sval potřebují postupně rostoucí zatížení, aby se obnovily; tempo zatěžování určuje ošetřující veterinární lékař podle snímků.',
          'Healing is slowed by old age, poor blood supply (extensive soft-tissue injury, the distal radius and ulna in toy breeds), instability, infection and systemic disease. Bone and muscle both need gradually rising load to recover; the pace of loading is set by the treating veterinarian from the radiographs.',
        ),
      ),
    ],
    quiz: [
      q(
        b(
          'Které fáze má hojení přes svalek?',
          'What are the phases of healing by callus?',
        ),
        b(
          'Zánět a hematom, měkký svalek, tvrdý svalek, remodelace.',
          'Inflammation and haematoma, soft callus, hard callus, remodelling.',
        ),
      ),
      q(
        b(
          'Proč při pevné fixaci nevzniká svalek?',
          'Why does rigid fixation heal without callus?',
        ),
        b(
          'Deformace v lomu je tak malá, že rovnou vzniká kost (primární hojení).',
          'Strain in the gap is low enough for bone to form directly (primary healing).',
        ),
      ),
      q(
        b(
          'Který typ Salter-Harris je nejčastější a jak vede?',
          'Which Salter-Harris type is most common and where does it run?',
        ),
        b(
          'Typ II: fyzou a kouskem metafýzy.',
          'Type II: through the physis and a piece of the metaphysis.',
        ),
      ),
    ],
    reading: [
      'Perren SM (1979) Physical and biological aspects of fracture healing with special reference to internal fixation. Clinical Orthopaedics 138: 175-196.',
      'Salter RB, Harris WR (1963) Injuries involving the epiphyseal plate. J Bone Joint Surg Am 45: 587-622.',
      'Tobias KM, Johnston SA (eds) Veterinary Surgery: Small Animal, 2nd ed. Elsevier.',
    ],
  },
];
