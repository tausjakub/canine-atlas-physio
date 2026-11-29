// Orthopaedic conditions and injuries for the condition reference.
import type { Bilingual } from './exam-data';
import type { Condition, SectionKind } from './condition-data';
const b = (cs: string, en: string): Bilingual => ({ cs, en });
const s = (kind: SectionKind, cs: string, en: string, figure?: string) => ({
  kind,
  text: b(cs, en),
  ...(figure ? { figure } : {}),
});
const TOBIAS =
  'Tobias KM, Johnston SA (eds) Veterinary Surgery: Small Animal, 2nd ed. Elsevier.';
const MILLER =
  "Hermanson JW, de Lahunta A, Evans HE: Miller and Evans' Anatomy of the Dog, 5th ed. Elsevier.";
const REHAB =
  'Millis DL, Levine D (eds) Canine Rehabilitation and Physical Therapy, 2nd ed. Elsevier.';

export const orthoConditions: Condition[] = [
  {
    id: 'hip-dysplasia',
    system: 'ortho',
    name: b('Dysplazie kyčelního kloubu', 'Hip dysplasia'),
    latin: 'dysplasia coxofemoralis',
    sim: 'hip',
    parts: ['Pelvis', 'Femoris_L', 'lm_greater_trochanter_L'],
    images: ['hip-gait'],
    article: [
      s(
        'what',
        'Dysplazie kyčelního kloubu je vývojová porucha, při které je kyčelní kloub štěněte volný a hlavice femuru v jamce nesedí pevně. Nerovnoměrné zatížení poškozuje chrupavku a kloub během života přechází do osteoartrózy.',
        "Hip dysplasia is a developmental disorder in which the puppy's hip joint is loose and the femoral head does not sit firmly in its socket. Uneven loading damages the cartilage and the joint progresses to osteoarthritis over life.",
        'hip-compare',
      ),
      s(
        'anatomy',
        'Kyčelní kloub tvoří hlavice femuru a acetabulum pánve. Stabilitu zajišťuje tvar jamky, kloubní pouzdro, vaz hlavice femuru, podtlak v kloubu a okolní svaly (hýžďové svaly, m. iliopsoas, adduktory). Při dysplazii se hlavice posouvá laterálně a zátěž se soustředí na dorzální okraj jamky.',
        'The hip is formed by the femoral head and the acetabulum of the pelvis. Stability comes from the shape of the socket, the joint capsule, the ligament of the femoral head, negative pressure in the joint and the surrounding muscles (gluteals, iliopsoas, adductors). In dysplasia the head shifts laterally and load concentrates on the dorsal rim of the socket.',
      ),
      s(
        'who',
        'Nejčastěji velká a rychle rostoucí plemena: německý ovčák, labradorský a zlatý retrívr, rotvajler, bernský salašník, novofundlanďan. Dědičnost je polygenní a riziko zvyšuje rychlý růst a nadměrná výživa štěněte. Vyskytuje se i u koček, zvláště mainských mývalích.',
        'Most often large, fast-growing breeds: German shepherd, Labrador and golden retriever, Rottweiler, Bernese mountain dog, Newfoundland. Inheritance is polygenic and fast growth and overfeeding in puppyhood raise the risk. It also occurs in cats, especially Maine Coons.',
      ),
      s(
        'signs',
        'U mladých psů se popisuje kolébavá chůze zádí, souběžný "zaječí" odraz pánevními končetinami, potíže při vstávání a skákání a menší svaly stehen. U starších psů převažují příznaky osteoartrózy: ztuhlost po odpočinku a zkrácený krok. Rozsah změn na snímku nemusí odpovídat tomu, jak pes chodí.',
        'In young dogs owners describe a swaying hind gait, "bunny-hopping" with both hind limbs, difficulty rising and jumping and small thigh muscles. In older dogs osteoarthritis signs dominate: stiffness after rest and a shortened stride. How the hips look on a radiograph need not match how the dog walks.',
      ),
      s(
        'movement',
        'Pes přenáší váhu dopředu, takže hrudní končetiny a krční svaly bývají přetížené a svaly zádě slábnou. Pro fyzioterapeuta je důležitý rozsah extenze kyčle, objem stehenních a hýžďových svalů a štíhlá postava, protože každý kilogram navíc zvyšuje zátěž kloubu.',
        'The dog shifts weight forward, so the forelimbs and neck muscles are overloaded and the croup muscles weaken. For a physiotherapist, hip extension range, the bulk of thigh and gluteal muscles and a lean body matter, because every extra kilogram adds load to the joint.',
      ),
      s(
        'outlook',
        'Chovné programy hodnotí rentgenové snímky kyčlí (FCI, OFA, BVA/KC, PennHIP) a vybírají rodiče s lepšími výsledky. U štěňat velkých plemen pomáhá kontrolovaný růst. Osteoartróza v dysplastickém kloubu postupuje, ale mnoho psů s dobrou svalovou a hmotnostní kondicí žije aktivní život.',
        'Breeding schemes score hip radiographs (FCI, OFA, BVA/KC, PennHIP) and select parents with better results. In large-breed puppies controlled growth helps. Osteoarthritis in a dysplastic joint progresses, but many dogs kept lean and well muscled lead active lives.',
      ),
    ],
    reading: [
      'Flückiger M (2007) Scoring radiographs for canine hip dysplasia - the big three organisations in the world. EJCAP 17: 135-140.',
      'Kealy RD et al. (2002) Effects of diet restriction on life span and age-related changes in dogs. JAVMA 220: 1315-1320.',
      TOBIAS,
    ],
  },
  {
    id: 'elbow-dysplasia',
    system: 'ortho',
    name: b('Dysplazie loketního kloubu', 'Elbow dysplasia'),
    parts: ['humerus_L', 'Ulna_L', 'Radius_L', 'lm_olecranon_L'],
    images: ['elbow-dysplasia'],
    article: [
      s(
        'what',
        'Dysplazie lokte je souhrnný název pro vývojové vady loketního kloubu: fragmentaci mediálního korunového výběžku ulny (FCP), neuzavřený výběžek loketní (UAP), osteochondrózu mediálního kondylu humeru a nesoulad kloubních ploch. Všechny vedou k osteoartróze lokte.',
        'Elbow dysplasia is an umbrella term for developmental faults of the elbow: fragmented medial coronoid process of the ulna (FCP), ununited anconeal process (UAP), osteochondrosis of the medial humeral condyle and incongruity of the joint surfaces. All lead to elbow osteoarthritis.',
        'oa-joint',
      ),
      s(
        'anatomy',
        'Loket je složený kloub: kondyl humeru se stýká s hlavicí radia a se zářezem ulny. Radius a ulna musí růst stejně rychle; když jedna kost zaostává, vzniká v kloubu schod a mediální korunový výběžek ulny je přetížen. Výběžek loketní (processus anconaeus) má u velkých plemen vlastní osifikační centrum, které se má spojit s ulnou kolem 5. měsíce.',
        'The elbow is a compound joint: the humeral condyle meets the radial head and the trochlear notch of the ulna. Radius and ulna must grow at the same rate; if one lags, a step forms in the joint and the medial coronoid process of the ulna is overloaded. In large breeds the anconeal process has its own ossification centre that should fuse with the ulna at about 5 months.',
      ),
      s(
        'who',
        'Rychle rostoucí velká plemena: labradorský a zlatý retrívr, rotvajler, bernský salašník, německý ovčák (zvláště UAP), novofundlanďan. První potíže se objevují obvykle mezi 4. a 10. měsícem, často na obou loktech.',
        'Fast-growing large breeds: Labrador and golden retriever, Rottweiler, Bernese mountain dog, German shepherd (especially UAP), Newfoundland. Signs usually start between 4 and 10 months, often in both elbows.',
      ),
      s(
        'signs',
        'Popisuje se kulhání na hrudní končetinu, horší po odpočinku nebo po velké námaze, loket držený od těla a tlapka vytočená ven. Při oboustranném postižení pes nemusí viditelně kulhat, jen má kratší krok a nerad se pohybuje.',
        'Owners describe forelimb lameness, worse after rest or after heavy exercise, the elbow held away from the body and the paw turned out. When both elbows are affected the dog may not limp visibly, only take shorter steps and be less keen to move.',
      ),
      s(
        'movement',
        'Hrudní končetiny nesou asi 60 % hmotnosti, proto je loket u těžkých psů velmi zatížený. Pes s bolestivými lokty přenáší váhu dozadu a zkracuje fázi opory. Pro fyzioterapii je důležitý rozsah flexe a extenze lokte, svaly ramene a paže a udržení štíhlé postavy.',
        'The forelimbs carry about 60% of body weight, so the elbow is heavily loaded in big dogs. A dog with sore elbows shifts weight backward and shortens the stance phase. For physiotherapy, elbow flexion and extension range, shoulder and arm muscles and a lean figure matter.',
      ),
      s(
        'outlook',
        'Screening loktů podle Mezinárodní pracovní skupiny pro lokty (IEWG) pomáhá chovatelům vybírat. Kontrolovaný růst štěňat snižuje riziko. Osteoartróza lokte postupuje, ale je ovlivnitelná hmotností a vhodnou zátěží.',
        'Elbow screening under the International Elbow Working Group (IEWG) helps breeders select. Controlled growth of puppies lowers the risk. Elbow osteoarthritis progresses but is influenced by body weight and suitable exercise.',
      ),
    ],
    reading: [
      'International Elbow Working Group: protocols and grading of elbow dysplasia (iewg-vet.org).',
      'Michelsen J (2013) Canine elbow dysplasia: aetiopathogenesis and current treatment recommendations. Veterinary Journal 196: 12-19.',
      TOBIAS,
    ],
  },
  {
    id: 'crcl',
    system: 'ortho',
    name: b(
      'Ruptura předního zkříženého vazu',
      'Cranial cruciate ligament rupture',
    ),
    latin: 'ruptura lig. cruciati cranialis',
    sim: 'stifle',
    parts: ['Femoris_L', 'Tibia_L', 'Patella_L', 'lm_tibial_tuberosity_L'],
    images: [],
    article: [
      s(
        'what',
        'Ruptura předního (kraniálního) zkříženého vazu je nejčastější příčinou kulhání na pánevní končetinu u psů. Na rozdíl od lidí jde u psů většinou o postupnou degeneraci vazu, který pak praskne při běžném pohybu.',
        'Rupture of the cranial cruciate ligament is the most common cause of hind-limb lameness in dogs. Unlike in people, in dogs it is mostly a gradual degeneration of the ligament, which then tears during ordinary activity.',
        'crcl',
      ),
      s(
        'anatomy',
        'Přední zkřížený vaz vede v kolenním kloubu od laterálního kondylu femuru kraniálně k tibii. Brání posunu tibie dopředu vůči femuru, nadměrné vnitřní rotaci a hyperextenzi. Při zatížení končetiny vzniká kraniální tibiální síla (tibial thrust), tím větší, čím strmější je tibiální plató. Často se současně poškodí kaudální roh mediálního menisku.',
        'The cranial cruciate ligament runs inside the stifle from the lateral femoral condyle cranially to the tibia. It prevents cranial sliding of the tibia against the femur, excess internal rotation and hyperextension. Weight bearing produces cranial tibial thrust, larger with a steeper tibial plateau. The caudal horn of the medial meniscus is often damaged as well.',
      ),
      s(
        'who',
        'Postihuje psy všech velikostí, nejvíc velká plemena (rotvajler, novofundlanďan, labradorský retrívr, stafordšírský bulteriér) ve středním věku. Riziko zvyšuje nadváha a strmé plató tibie. Velká část psů si během následujících let poškodí vaz i na druhé končetině.',
        'It affects dogs of all sizes, most of all large breeds (Rottweiler, Newfoundland, Labrador retriever, Staffordshire bull terrier) in middle age. Being overweight and a steep tibial plateau raise the risk. A large share of dogs damage the ligament in the other stifle over the following years.',
      ),
      s(
        'signs',
        'Popisuje se náhlé kulhání po hře nebo pozvolné zhoršování, pes sedí s končetinou vysunutou do strany a nerad ji zatěžuje při vstávání. Stehenní svaly ubývají a na mediální straně kolena se může vytvořit tuhé zesílení. Veterinární lékař vyšetřuje stabilitu kolena například testem kraniálního šuplíku.',
        'Owners describe sudden lameness after play or a gradual worsening; the dog sits with the limb pushed out to the side and avoids loading it when rising. Thigh muscles waste and a firm thickening may form on the medial side of the stifle. A veterinarian tests stifle stability, for example with the cranial drawer test.',
      ),
      s(
        'movement',
        'Pes zkracuje fázi opory, přenáší váhu na zdravou končetinu a dopředu. Vlivem nestability se rychle rozvíjí osteoartróza. Pro fyzioterapii je klíčová svalová hmota stehna (čtyřhlavý sval a hamstringy), rozsah extenze kolena a rovnoměrné zatěžování obou pánevních končetin.',
        'The dog shortens stance, shifting weight to the sound limb and forward. Instability quickly leads to osteoarthritis. For physiotherapy the key points are thigh muscle mass (quadriceps and hamstrings), stifle extension range and even loading of both hind limbs.',
      ),
      s(
        'outlook',
        'Štíhlá postava a dobře trénované svaly snižují zátěž vazu. Kolenní kloub s poškozeným vazem do určité míry osteoartrotický zůstává; o postupu léčby rozhoduje veterinární lékař.',
        'A lean figure and well-conditioned muscles reduce the load on the ligament. A stifle that has lost its ligament keeps some degree of osteoarthritis; the treating veterinarian decides on management.',
      ),
    ],
    reading: [
      'Slocum B, Devine T (1983) Cranial tibial thrust: a primary force in the canine stifle. JAVMA 183: 456-459.',
      'Comerford EJ, Smith K, Hayashi K (2011) Update on the aetiopathogenesis of canine cranial cruciate ligament disease. VCOT 24: 91-98.',
      TOBIAS,
    ],
  },
  {
    id: 'patellar-luxation',
    system: 'ortho',
    name: b('Luxace pately', 'Patellar luxation'),
    latin: 'luxatio patellae',
    sim: 'patella',
    parts: ['Patella_L', 'lm_patella_L', 'lm_tibial_tuberosity_L'],
    images: ['patellar-luxation'],
    article: [
      s(
        'what',
        'Luxace pately znamená, že čéška vyklouzává ze žlábku na distálním konci femuru, většinou mediálně. Podle toho, jak snadno a jak často k tomu dochází, se rozlišují stupně 1 až 4.',
        'Patellar luxation means the kneecap slips out of its groove at the distal femur, usually medially. Grades 1 to 4 describe how easily and how often it happens.',
        'patella-grades',
      ),
      s(
        'anatomy',
        'Čéška je sezamská kost ve šlaše čtyřhlavého svalu stehenního a přes vaz čéšky se upíná na drsnatinu tibie. Klouže v trochlee mezi mediálním a laterálním hřebenem. Luxace bývá spojena s mělkou trochleou, mediálním posunem drsnatiny tibie a osovými odchylkami femuru a tibie, takže tah svalu míří mimo žlábek.',
        'The patella is a sesamoid bone in the tendon of the quadriceps femoris and attaches through the patellar ligament to the tibial tuberosity. It glides in the trochlea between the medial and lateral ridges. Luxation goes with a shallow trochlea, a medially placed tibial tuberosity and angular deviation of femur and tibia, so the muscle pulls off the line of the groove.',
      ),
      s(
        'who',
        'Mediální luxace je typická pro malá plemena (pomeranian, jorkšírský teriér, čivava, toy pudl, malý špic), přibývá ale i u velkých psů. Laterální luxace se objevuje spíš u velkých plemen. Často jde o vrozenou vadu zjištěnou u štěňat, méně často o úraz.',
        'Medial luxation is typical of small breeds (Pomeranian, Yorkshire terrier, Chihuahua, toy poodle, small spitz) but is increasing in large dogs. Lateral luxation is seen more in large breeds. It is usually a developmental fault found in puppies, less often an injury.',
      ),
      s(
        'signs',
        'Typické je občasné "poskočení": pes několik kroků nese pánevní končetinu ve vzduchu, pak ji natáhne a pokračuje normálně. Při vyšších stupních chodí s pokrčenými koleny a vtočenými prsty, případně trvale kulhá.',
        'Typical is the occasional "skip": the dog carries a hind limb for a few strides, then stretches it and carries on normally. At higher grades it walks with bent stifles and toes turned in, or limps constantly.',
      ),
      s(
        'movement',
        'Opakované vyklouzávání dře chrupavku čéšky i trochley a vede k osteoartróze. Změněný tah čtyřhlavého svalu zatěžuje přední zkřížený vaz. Pro fyzioterapii jsou důležité svaly stehna, rovnoměrné zatížení končetin a kontrola hmotnosti.',
        'Repeated slipping wears the cartilage of the patella and trochlea and leads to osteoarthritis. The altered quadriceps pull strains the cranial cruciate ligament. For physiotherapy, thigh muscles, even limb loading and weight control matter.',
      ),
      s(
        'outlook',
        'Protože jde často o dědičnou vadu, posuzuje se u chovných psů. Stupeň 1 může celý život nedělat potíže; vyšší stupně veterinární lékař posuzuje individuálně.',
        'Because it is often inherited, breeding dogs are examined for it. Grade 1 may cause no trouble for life; a veterinarian assesses higher grades case by case.',
      ),
    ],
    reading: [
      'Singleton WB (1969) The surgical correction of stifle deformities in the dog. Journal of Small Animal Practice 10: 59-69.',
      'Roush JK (1993) Canine patellar luxation. Vet Clin North Am Small Anim Pract 23: 855-868.',
      MILLER,
    ],
  },
  {
    id: 'shoulder-ocd',
    system: 'ortho',
    name: b('Osteochondróza ramene', 'Osteochondrosis of the shoulder'),
    latin: 'osteochondritis dissecans',
    parts: ['humerus_L', 'Scapula_L', 'gp_humerus_proximal_L'],
    images: [],
    article: [
      s(
        'what',
        'Osteochondróza je porucha přeměny růstové chrupavky v kost. Chrupavka v místě poruchy zůstane příliš silná, odumírá a může se z ní uvolnit chrupavčitá šupina (osteochondritis dissecans, OCD).',
        'Osteochondrosis is a fault in the conversion of growth cartilage into bone. At the affected spot the cartilage stays too thick, dies and may lift as a cartilage flap (osteochondritis dissecans, OCD).',
        'ocd-joint',
      ),
      s(
        'anatomy',
        'Nejčastějším místem u psa je kaudální část hlavice humeru v ramenním kloubu. Dalšími místy jsou mediální kondyl humeru (loket), laterální kondyl femuru (koleno) a hřeben talu (hlezno). Uvolněné úlomky mohou plavat v kloubu a dráždí kloubní výstelku.',
        'In dogs the most common site is the caudal part of the humeral head in the shoulder. Other sites are the medial humeral condyle (elbow), the lateral femoral condyle (stifle) and the ridge of the talus (hock). Loose fragments can float in the joint and irritate the synovium.',
      ),
      s(
        'who',
        'Rychle rostoucí velká a obří plemena (labradorský a zlatý retrívr, bernský salašník, doga, rotvajler), častěji samci, typicky ve věku 4 až 10 měsíců. Roli hraje dědičnost, rychlý růst a nadbytek energie a vápníku ve stravě štěněte.',
        "Fast-growing large and giant breeds (Labrador and golden retriever, Bernese mountain dog, Great Dane, Rottweiler), more often males, typically aged 4 to 10 months. Inheritance, fast growth and excess energy and calcium in the puppy's diet play a part.",
      ),
      s(
        'signs',
        'Popisuje se kulhání na hrudní končetinu, horší po odpočinku a po zátěži, bolest při plné extenzi ramene a později úbytek svalů lopatky. Postižení bývá oboustranné, i když kulhání je zřetelné jen na jedné straně.',
        'Owners describe forelimb lameness, worse after rest and after exercise, pain on full shoulder extension and later wasting of the scapular muscles. Both shoulders are often affected even if the limp shows on one side only.',
      ),
      s(
        'movement',
        'Pes zkracuje krok hrudní končetiny a omezuje extenzi ramene. Ve fyzioterapii se sleduje rozsah pohybu ramene, svalová hmota m. supraspinatus a infraspinatus a rovnoměrné zatížení hrudních končetin.',
        'The dog shortens its forelimb stride and limits shoulder extension. Physiotherapy follows shoulder range of motion, the bulk of supraspinatus and infraspinatus and even loading of the forelimbs.',
      ),
      s(
        'outlook',
        'Riziko u štěňat velkých plemen snižuje řízený růst a vyvážená strava pro velká plemena podle doporučení veterinárního lékaře. V rameni bývá dlouhodobý výsledek dobrý; jiná místa, například hlezno, mají k osteoartróze větší sklon.',
        'In large-breed puppies controlled growth and a balanced large-breed puppy diet, as advised by the veterinarian, lower the risk. In the shoulder the long-term outcome is often good; other sites, such as the hock, are more prone to osteoarthritis.',
      ),
    ],
    reading: [
      'Ytrehus B, Carlson CS, Ekman S (2007) Etiology and pathogenesis of osteochondrosis. Veterinary Pathology 44: 429-448.',
      TOBIAS,
    ],
  },
  {
    id: 'legg-calve-perthes',
    system: 'ortho',
    name: b('Legg-Calvé-Perthesova nemoc', 'Legg-Calvé-Perthes disease'),
    latin: 'necrosis avascularis capitis femoris',
    parts: ['Femoris_L', 'Pelvis', 'gp_femur_proximal_L'],
    images: [],
    article: [
      s(
        'what',
        'Legg-Calvé-Perthesova nemoc je odumření hlavice femuru z nedostatku krve (aseptická, avaskulární nekróza) u mladých psů malých plemen. Kost hlavice se zhroutí a deformuje a kloub bolí.',
        'Legg-Calvé-Perthes disease is death of the femoral head from lack of blood supply (aseptic, avascular necrosis) in young dogs of small breeds. The bone of the head collapses and deforms and the joint is painful.',
        'hip-oa',
      ),
      s(
        'anatomy',
        'Hlavice femuru je u štěněte zásobena krví hlavně cévami, které vedou po krčku femuru přes kloubní pouzdro. Před uzávěrem růstové ploténky je toto zásobení zranitelné. Odumřelá kost se při zatížení propadá a nová kost ji nahrazuje nepravidelně.',
        'In a puppy the femoral head is supplied mainly by vessels running along the femoral neck under the joint capsule. Before the growth plate closes this supply is vulnerable. The dead bone collapses under load and new bone replaces it irregularly.',
      ),
      s(
        'who',
        'Toy a malá plemena, například jorkšírský teriér, west highland white teriér, toy pudl, mops, ve věku asi 4 až 12 měsíců. Většinou je postižena jen jedna kyčel. Předpokládá se dědičný podklad.',
        'Toy and small breeds such as the Yorkshire terrier, West Highland white terrier, toy poodle and pug, aged about 4 to 12 months. Usually only one hip is affected. An inherited basis is suspected.',
      ),
      s(
        'signs',
        'Popisuje se postupně se zhoršující kulhání na pánevní končetinu, které může přejít v úplné nezatěžování, bolest při extenzi kyčle a zřetelný úbytek stehenních svalů postižené strany.',
        'Owners describe a gradually worsening hind-limb lameness that can become non-weight-bearing, pain on hip extension and clear wasting of the thigh muscles on the affected side.',
      ),
      s(
        'movement',
        'Protože pes končetinu dlouho šetří, ubývá svalová hmota a omezuje se rozsah extenze kyčle. Ve fyzioterapii se sleduje návrat zatěžování, rozsah pohybu kyčle a obnova svalů stehna a zádě.',
        'Because the dog spares the limb for a long time, muscle mass falls and hip extension range is lost. Physiotherapy follows the return of weight bearing, hip range of motion and rebuilding of the thigh and croup muscles.',
      ),
      s(
        'outlook',
        'Nemoc postupuje, dokud se hlavice nepřestaví; o léčbě rozhoduje veterinární lékař. Dlouhodobě mívají psi dobrou funkci končetiny, pokud se obnoví svalová hmota.',
        'The disease progresses until the head has remodelled; the veterinarian decides on management. Long term, dogs usually regain good limb function once muscle mass is rebuilt.',
      ),
    ],
    reading: [TOBIAS],
  },
  {
    id: 'panosteitis',
    system: 'ortho',
    name: b('Panosteitida', 'Panosteitis'),
    latin: 'panosteitis',
    parts: ['humerus_L', 'Radius_L', 'Ulna_L', 'Femoris_L', 'Tibia_L'],
    images: [],
    article: [
      s(
        'what',
        'Panosteitida je samovolně odeznívající zánětlivé onemocnění dlouhých kostí u mladých psů velkých plemen. Postihuje kostní dřeň a vnitřní povrch kosti v diafýze.',
        'Panosteitis is a self-limiting inflammatory disease of the long bones in young large-breed dogs. It affects the marrow and inner surface of the bone shaft.',
        'at:forearm+thigh',
      ),
      s(
        'anatomy',
        'Změny začínají v dřeňové dutině diafýzy kolem živné cévy (foramen nutricium) a mohou přeskakovat mezi kostmi. Nejčastěji jsou postiženy ulna, radius, humerus, femur a tibie.',
        'Changes start in the medullary cavity of the shaft around the nutrient vessel and can jump between bones. The ulna, radius, humerus, femur and tibia are affected most often.',
      ),
      s(
        'who',
        'Rostoucí psi velkých plemen ve věku asi 5 až 18 měsíců, častěji samci; typický je německý ovčák, dále labradorský a zlatý retrívr, basset, dobrman.',
        'Growing large-breed dogs aged about 5 to 18 months, more often males; the German shepherd is typical, also the Labrador and golden retriever, basset hound and Dobermann.',
      ),
      s(
        'signs',
        'Typické je střídavé kulhání, které přechází z jedné končetiny na druhou, a bolest při stisku diafýzy kosti. Pes může být občas skleslý a mít menší chuť k jídlu.',
        'Typical is a shifting-leg lameness that moves from one limb to another, and pain when the bone shaft is squeezed. The dog may at times be dull and eat less.',
      ),
      s(
        'movement',
        'Během bolestivých období pes omezuje pohyb; mezi nimi se pohybuje normálně. Pro fyzioterapeuta je užitečné vědět, že veterinární lékař lokalizoval bolest do kosti, ne do kloubu, a přizpůsobit zátěž aktuálnímu stavu.',
        'During painful episodes the dog moves less; between them it moves normally. For a physiotherapist it helps to know that the veterinarian has localised the pain to bone rather than a joint, and to match load to the current state.',
      ),
      s(
        'outlook',
        'Onemocnění odezní samo, obvykle do ukončení růstu, a nezanechává trvalé následky. Epizody se mohou během růstu opakovat.',
        'The disease resolves by itself, usually by the end of growth, and leaves no lasting damage. Episodes can recur while the dog is growing.',
      ),
    ],
    reading: [TOBIAS],
  },
  {
    id: 'osteoarthritis',
    system: 'ortho',
    name: b('Osteoartróza', 'Osteoarthritis'),
    latin: 'osteoarthrosis',
    parts: ['Femoris_L', 'Tibia_L', 'humerus_L', 'Pelvis'],
    images: [],
    article: [
      s(
        'what',
        'Osteoartróza je chronické onemocnění celého kloubu, při kterém se ztrácí kloubní chrupavka, kost pod ní tvrdne, na okrajích vznikají osteofyty a pouzdro tuhne. Je nejčastější příčinou chronické bolesti psů.',
        'Osteoarthritis is a chronic disease of the whole joint in which articular cartilage is lost, the bone beneath hardens, osteophytes grow at the margins and the capsule stiffens. It is the most common cause of chronic pain in dogs.',
        'oa-joint',
      ),
      s(
        'anatomy',
        'Synoviální kloub tvoří kloubní chrupavka, subchondrální kost, kloubní pouzdro se synoviální membránou a synoviální tekutina. U psů je osteoartróza většinou druhotná: následuje po dysplazii kyčle nebo lokte, ruptuře zkříženého vazu, luxaci pately, osteochondróze nebo úrazu.',
        'A synovial joint consists of articular cartilage, subchondral bone, a joint capsule lined by synovial membrane and synovial fluid. In dogs osteoarthritis is mostly secondary: it follows hip or elbow dysplasia, cruciate rupture, patellar luxation, osteochondrosis or injury.',
      ),
      s(
        'who',
        'Odhady výskytu se velmi liší, od asi 2,5 % psů se zaznamenanou diagnózou v britských praxích po asi pětinu psů ve starších údajích; s věkem přibývá a nejvíc jsou postižena velká plemena a psi s nadváhou. Kočky ji mají také velmi často, jen ji méně ukazují.',
        'Estimates vary widely, from about 2.5% of dogs with a recorded diagnosis in UK primary-care records to about one in five in older figures; it rises with age, and large breeds and overweight dogs are affected most. Cats also have it very often but show it less.',
      ),
      s(
        'signs',
        'Popisuje se ztuhlost po odpočinku, která se rozchodí, neochota skákat do auta a chodit do schodů, kratší procházky, změna chování a úbytek svalů. Majitelé změny často připisují stáří. Pro sledování se používají dotazníky pro majitele (například LOAD nebo CBPI).',
        'Owners describe stiffness after rest that eases with walking, reluctance to jump into the car or climb stairs, shorter walks, behaviour change and muscle loss. Owners often put the changes down to old age. Owner questionnaires such as LOAD or the CBPI are used to follow it.',
      ),
      s(
        'movement',
        'Bolest vede k menšímu pohybu, úbytku svalů a ztrátě rozsahu pohybu, což kloub dál zhoršuje. Fyzioterapie se zaměřuje na udržení rozsahu, svalovou sílu, rovnováhu a vhodnou pravidelnou zátěž; úpravu prostředí (protiskluzové podlahy, rampy) doporučí veterinární tým.',
        'Pain leads to less movement, muscle loss and loss of range, which makes the joint worse still. Physiotherapy focuses on keeping range, muscle strength, balance and suitable regular exercise; the veterinary team advises on home changes such as non-slip floors and ramps.',
      ),
      s(
        'outlook',
        'Osteoartróza je trvalá a pomalu postupuje, ale její dopad lze ovlivnit. Největší preventivní vliv má celoživotně štíhlá postava a včasné řešení vývojových vad kloubů.',
        'Osteoarthritis is permanent and slowly progressive, but its impact can be influenced. A lean figure for life and early attention to developmental joint faults have the largest preventive effect.',
      ),
    ],
    reading: [
      'Johnston SA (1997) Osteoarthritis: joint anatomy, physiology, and pathobiology. Vet Clin North Am Small Anim Pract 27: 699-723.',
      'Anderson KL et al. (2018) Prevalence, duration and risk factors for appendicular osteoarthritis in a UK dog population under primary veterinary care. Scientific Reports 8: 5641.',
      REHAB,
    ],
  },
  {
    id: 'fractures',
    system: 'ortho',
    name: b('Zlomeniny', 'Fractures'),
    latin: 'fractura',
    sim: 'fracture',
    parts: ['Radius_L', 'Ulna_L', 'Femoris_L', 'Tibia_L', 'Pelvis'],
    images: [],
    article: [
      s(
        'what',
        'Zlomenina je přerušení souvislosti kosti. Popisuje se podle místa, průběhu lomné linie (příčná, šikmá, spirální, tříštivá), podle toho, zda je kůže porušená (otevřená, zavřená), a u mladých zvířat podle vztahu k růstové ploténce.',
        'A fracture is a break in the continuity of a bone. It is described by location, by the course of the fracture line (transverse, oblique, spiral, comminuted), by whether the skin is broken (open or closed) and, in young animals, by its relation to the growth plate.',
        'fracture-healing',
      ),
      s(
        'anatomy',
        'Dlouhá kost má diafýzu s kortikalis a dřeňovou dutinou, metafýzy a epifýzy. U mladých zvířat mezi nimi leží růstové ploténky, které jsou slabším místem než okolní kost, proto se u štěňat zlomeniny často týkají fyzy (klasifikace podle Saltera a Harrise).',
        'A long bone has a shaft (diaphysis) of cortex around a medullary cavity, metaphyses and epiphyses. In young animals growth plates lie between them and are weaker than the surrounding bone, so in puppies fractures often involve the physis (Salter-Harris classification).',
        'salter-harris',
      ),
      s(
        'who',
        'Nejčastější příčinou jsou dopravní nehody, pády a skoky. U toy plemen se při seskoku z výšky často zlomí distální radius a ulna; pánev se láme hlavně při nehodách. Kost oslabená nádorem se může zlomit i při běžném pohybu (patologická zlomenina).',
        'The most common causes are road accidents, falls and jumps. Toy breeds often break the distal radius and ulna jumping down from a height; the pelvis breaks mainly in accidents. Bone weakened by a tumour can break during normal activity (a pathological fracture).',
      ),
      s(
        'signs',
        'Popisuje se náhlé nezatěžování končetiny, otok, bolest, abnormální postavení nebo pohyblivost a někdy krepitace úlomků. Zvíře po nehodě může mít i jiná, méně viditelná poranění hrudníku nebo břicha, proto patří k veterinárnímu lékaři.',
        'Owners describe sudden non-weight-bearing, swelling, pain, abnormal position or movement and sometimes grating of fragments. An animal after an accident may have other, less visible chest or abdominal injuries, so it needs a veterinarian.',
      ),
      s(
        'movement',
        'Po stabilizaci zlomeniny se kost i svaly obnovují postupně rostoucí zátěží. Fyzioterapie sleduje rozsah pohybu sousedních kloubů, svalovou hmotu a návrat zatěžování; tempo zátěže určuje ošetřující veterinární lékař podle snímků a typu fixace.',
        'After a fracture is stabilised, bone and muscles recover with gradually rising load. Physiotherapy follows the range of the neighbouring joints, muscle mass and the return of weight bearing; the treating veterinarian sets the pace of loading from radiographs and the type of fixation.',
      ),
      s(
        'outlook',
        'U mladých zvířat se zlomeniny hojí rychle, u starých pomaleji. Zlomenina fyzy může zastavit růst kosti a vést k deformaci končetiny, proto se u štěňat sleduje i po zhojení.',
        'Fractures heal fast in young animals and more slowly in old ones. A physeal fracture can stop bone growth and lead to limb deformity, so puppies are followed up after healing.',
      ),
    ],
    reading: [
      'Salter RB, Harris WR (1963) Injuries involving the epiphyseal plate. J Bone Joint Surg Am 45: 587-622.',
      'Perren SM (1979) Physical and biological aspects of fracture healing with special reference to internal fixation. Clinical Orthopaedics 138: 175-196.',
      TOBIAS,
    ],
  },
  {
    id: 'hip-luxation',
    system: 'ortho',
    name: b('Luxace kyčelního kloubu', 'Hip luxation'),
    latin: 'luxatio coxofemoralis',
    parts: ['Pelvis', 'Femoris_L', 'lm_greater_trochanter_L'],
    images: [],
    article: [
      s(
        'what',
        'Luxace kyčle je úplné vykloubení hlavice femuru z acetabula, obvykle po úrazu. Nejčastěji se hlavice posune kraniodorzálně, tedy dopředu a nahoru.',
        'Hip luxation is complete dislocation of the femoral head from the acetabulum, usually after trauma. Most often the head moves craniodorsally, forward and upward.',
        'hip-luxation',
      ),
      s(
        'anatomy',
        'Při vykloubení se trhá vaz hlavice femuru a kloubní pouzdro. Při kraniodorzální luxaci leží velký chocholík výš než obvykle a trojúhelník mezi tuber coxae, tuber ischiadicum a velkým chocholíkem se mění, což se dá nahmatat.',
        'Dislocation tears the ligament of the femoral head and the joint capsule. In craniodorsal luxation the greater trochanter lies higher than usual and the triangle between the tuber coxae, tuber ischiadicum and greater trochanter changes shape, which can be felt.',
      ),
      s(
        'who',
        'Psi a kočky po dopravní nehodě nebo pádu, v každém věku. Kyčle s dysplazií se vykloubí snáze.',
        'Dogs and cats after a road accident or fall, at any age. Dysplastic hips dislocate more easily.',
      ),
      s(
        'signs',
        'Popisuje se náhlé nezatěžování pánevní končetiny, která může vypadat kratší, s kolenem vytočeným ven a prsty dovnitř. Po nehodě je nutné hledat i další poranění.',
        'Owners describe sudden non-weight-bearing of a hind limb, which may look shorter, with the stifle turned out and the toes in. After an accident other injuries must be looked for too.',
      ),
      s(
        'movement',
        'Po návratu hlavice do jamky je kloub dočasně nestabilní, proto veterinární lékař často omezí určité pohyby končetiny. Fyzioterapie se pak zaměřuje na svaly kolem kyčle, které kloub stabilizují.',
        'After the head is back in the socket the joint is unstable for a while, so the veterinarian often restricts some limb movements. Physiotherapy then focuses on the muscles around the hip that stabilise the joint.',
      ),
      s(
        'outlook',
        'Výsledek závisí na poškození chrupavky a na tom, zda měl kloub dysplazii. V poškozeném kloubu se může později vyvinout osteoartróza.',
        'The outcome depends on cartilage damage and on whether the joint was dysplastic. Osteoarthritis may later develop in a damaged joint.',
      ),
    ],
    reading: [TOBIAS, MILLER],
  },
  {
    id: 'shoulder-tendinopathy',
    system: 'ortho',
    name: b(
      'Tendinopatie ramene (biceps, supraspinatus)',
      'Shoulder tendinopathy (biceps, supraspinatus)',
    ),
    parts: ['m_biceps_brachii_L', 'm_supraspinatus_L', 'lm_greater_tubercle_L'],
    images: [],
    article: [
      s(
        'what',
        'Tendinopatie je dlouhodobé přetížení a degenerace šlachy. V rameni psa se týká hlavně počáteční šlachy dvojhlavého svalu pažního a úponové šlachy nadhřebenového svalu.',
        'Tendinopathy is long-term overload and degeneration of a tendon. In the canine shoulder it mainly involves the tendon of origin of the biceps brachii and the insertion tendon of the supraspinatus.',
        'at:shoulder',
      ),
      s(
        'anatomy',
        'Šlacha m. biceps brachii začíná na nadkloubním hrbolku lopatky, prochází kloubem a mezihrbolkovým žlábkem humeru, kde ji drží příčný vaz a obaluje pochva kloubního pouzdra. M. supraspinatus se upíná na velký hrbolek humeru, těsně vedle žlábku, takže zbytnělá šlacha může tlačit na šlachu bicepsu.',
        'The biceps brachii tendon arises from the supraglenoid tubercle of the scapula, crosses the joint and runs in the intertubercular groove of the humerus, held by the transverse ligament and sheathed by the joint capsule. The supraspinatus inserts on the greater tubercle right next to the groove, so a thickened tendon can press on the biceps tendon.',
      ),
      s(
        'who',
        'Aktivní psi středních a velkých plemen ve středním věku, zvláště sportovní psi (agility, flyball), u kterých se ramenní kloub opakovaně zatěžuje při zastavení a otočkách.',
        'Active medium and large dogs in middle age, especially sporting dogs (agility, flyball), whose shoulders are loaded repeatedly in stops and turns.',
      ),
      s(
        'signs',
        'Popisuje se pozvolné, často přerušované kulhání na hrudní končetinu, horší po zátěži, a kratší krok. Veterinární lékař vyvolává bolest například flexí ramene při nataženém lokti, která šlachu bicepsu napíná.',
        'Owners describe a gradual, often intermittent forelimb lameness, worse after exercise, and a shorter stride. A veterinarian may provoke pain, for example by flexing the shoulder with the elbow extended, which stretches the biceps tendon.',
      ),
      s(
        'movement',
        'Šlacha se hojí pomalu a potřebuje postupně rostoucí, řízenou zátěž. Fyzioterapie sleduje rozsah ramene, svaly lopatky a paže a návrat ke sportu; plán zátěže připravuje veterinární tým.',
        'Tendon heals slowly and needs gradually rising, controlled load. Physiotherapy follows shoulder range, scapular and arm muscles and the return to sport; the veterinary team prepares the loading plan.',
      ),
      s(
        'outlook',
        'Rozcvičení, odpovídající kondice a rozumný objem tréninku snižují riziko přetížení. Bez úpravy zátěže mají potíže sklon se vracet.',
        'Warm-up, appropriate fitness and sensible training volume lower the risk of overload. Without a change in load the problem tends to recur.',
      ),
    ],
    reading: [REHAB],
  },
  {
    id: 'iliopsoas-strain',
    system: 'ortho',
    name: b('Natažení m. iliopsoas', 'Iliopsoas strain'),
    latin: 'm. iliopsoas',
    parts: ['m_psoas_major_L', 'm_psoas_minor_L', 'Femoris_L'],
    images: [],
    article: [
      s(
        'what',
        'Natažení m. iliopsoas je poranění svalu nebo jeho šlachy, který ohýbá kyčel. Je jednou z nejčastějších svalových příčin kulhání pánevní končetiny u aktivních psů.',
        'Iliopsoas strain is an injury to the muscle that flexes the hip, or to its tendon. It is one of the most common muscle causes of hind-limb lameness in active dogs.',
        'at:groin',
      ),
      s(
        'anatomy',
        'M. iliopsoas vzniká spojením m. psoas major, který začíná na ventrální straně bederních obratlů, a m. iliacus z kosti kyčelní. Upíná se na malý chocholík femuru na mediální straně stehna. Ohýbá kyčel a stabilizuje páteř.',
        'The iliopsoas is formed by the psoas major, arising ventral to the lumbar vertebrae, and the iliacus from the ilium. It inserts on the lesser trochanter of the femur on the medial side of the thigh. It flexes the hip and stabilises the spine.',
      ),
      s(
        'who',
        'Sportovní a pracovní psi (agility, coursing), u kterých dojde k náhlému roztažení kyčle, například při uklouznutí do rozkročení. Často se objevuje současně s jiným ortopedickým onemocněním, například rupturou zkříženého vazu.',
        'Sporting and working dogs (agility, coursing) in which the hip is suddenly overstretched, for example slipping into the splits. It often comes together with another orthopaedic condition such as cruciate rupture.',
      ),
      s(
        'signs',
        'Popisuje se kulhání nebo zkrácený krok pánevní končetiny a bolest při extenzi kyčle s vnitřní rotací nebo při pohmatu u malého chocholíku na vnitřní straně stehna.',
        'Owners describe lameness or a shortened hind stride, and pain on hip extension with internal rotation or on palpation at the lesser trochanter on the inside of the thigh.',
      ),
      s(
        'movement',
        'Sval se zkracuje a jizví, což omezuje extenzi kyčle a délku kroku. Fyzioterapie sleduje rozsah extenze kyčle a postupný návrat ke sportovní zátěži, který plánuje veterinární tým.',
        'The muscle shortens and scars, which limits hip extension and stride length. Physiotherapy follows hip extension range and a gradual return to sporting load planned by the veterinary team.',
      ),
      s(
        'outlook',
        'Při příliš rychlém návratu ke sportu se zranění často opakuje. Kondice, rozcvičení a dobrý povrch snižují riziko.',
        'Returning to sport too fast often leads to re-injury. Fitness, warm-up and good footing lower the risk.',
      ),
    ],
    reading: [REHAB],
  },
  {
    id: 'achilles',
    system: 'ortho',
    name: b(
      'Poranění Achillovy šlachy',
      'Common calcaneal (Achilles) tendon injury',
    ),
    latin: 'tendo calcaneus communis',
    parts: ['m_gastrocnemius_L', 'Calcaneal_tuber_L', 'lm_calcaneal_tuber_L'],
    images: [],
    article: [
      s(
        'what',
        'Poranění společné patní (Achillovy) šlachy je přetržení nebo degenerace šlach, které se upínají na patní hrbol. Může vzniknout náhle tržnou ranou nebo postupně opotřebením.',
        'Common calcaneal (Achilles) tendon injury is a tear or degeneration of the tendons inserting on the calcaneal tuber. It can arise suddenly from a laceration or gradually through wear.',
        'at:hock',
      ),
      s(
        'anatomy',
        'Společnou patní šlachu tvoří šlacha m. gastrocnemius, šlacha povrchového ohýbače prstů, která přes patní hrbol pokračuje k prstům, a šlachy m. biceps femoris, m. gracilis a m. semitendinosus. Drží hlezno v extenzi proti váze těla.',
        'The common calcaneal tendon consists of the gastrocnemius tendon, the superficial digital flexor tendon, which passes over the calcaneal tuber on to the toes, and the tendons of the biceps femoris, gracilis and semitendinosus. It holds the hock extended against body weight.',
      ),
      s(
        'who',
        'Náhlé poranění u psů všech plemen (sklo, plech, kousnutí). Postupná degenerace hlavně u středně starých velkých psů, například dobrmanů a labradorů.',
        'Acute injury in dogs of any breed (glass, metal, bites). Gradual degeneration mainly in middle-aged large dogs such as Dobermanns and Labradors.',
      ),
      s(
        'signs',
        'Hlezno klesá k zemi a pes došlapuje na celé chodidlo (plantigrádní postoj). Pokud je přetržen gastrocnemius, ale povrchový ohýbač prstů zůstal, prsty se při poklesu hlezna stáčejí ("krabí klepeto"). Nad šlachou může být zesílení.',
        'The hock sinks toward the ground and the dog stands on the whole sole (plantigrade stance). If the gastrocnemius is torn but the superficial digital flexor is intact, the toes curl as the hock sinks (a "crab claw"). There may be a thickening over the tendon.',
      ),
      s(
        'movement',
        'Bez funkční šlachy pes nemůže odrazit pánevní končetinou. Hojení šlachy trvá mnoho týdnů a vyžaduje postupnou zátěž podle plánu veterinárního týmu; fyzioterapie sleduje rozsah hlezna, svaly lýtka a zatěžování.',
        "Without a working tendon the dog cannot push off with the hind limb. Tendon healing takes many weeks and needs gradual loading to the veterinary team's plan; physiotherapy follows hock range, calf muscles and weight bearing.",
      ),
      s(
        'outlook',
        'Výsledek závisí na typu a rozsahu poranění. Jizva ve šlaše je méně pružná než původní tkáň.',
        'The outcome depends on the type and extent of injury. Scar in a tendon is less elastic than the original tissue.',
      ),
    ],
    reading: [
      'Corr SA, Draffan D, Kulendra E et al. (2010) Retrospective study of Achilles mechanism disruption in 45 dogs. Veterinary Record 167: 407-411.',
      MILLER,
    ],
  },
  {
    id: 'carpal-hyperextension',
    system: 'ortho',
    name: b('Hyperextenze zápěstí', 'Carpal hyperextension'),
    parts: ['Carpal_accessory_L', 'Carpal_L', 'lm_accessory_carpal_L'],
    images: [],
    article: [
      s(
        'what',
        'Hyperextenze zápěstí je poškození palmárních vazů a vazivové chrupavky zápěstí, po kterém zápěstí klesá k zemi. Většinou vzniká pádem nebo seskokem z výšky.',
        'Carpal hyperextension is damage to the palmar ligaments and fibrocartilage of the carpus, after which the carpus sinks toward the ground. It usually follows a fall or a jump from a height.',
        'at:carpus',
      ),
      s(
        'anatomy',
        'Zápěstí psa je při stoji mírně v hyperextenzi a drží ho palmární vazivová chrupavka a palmární vazy mezi karpálními a metakarpálními kostmi. Přídatná karpální kost slouží jako páka pro ohýbače zápěstí.',
        'The canine carpus stands in slight hyperextension and is held by the palmar fibrocartilage and the palmar ligaments between the carpal and metacarpal bones. The accessory carpal bone acts as a lever for the carpal flexors.',
      ),
      s(
        'who',
        'Psi po pádu nebo seskoku, často pracovní a sportovní psi; u některých plemen (například kolie a šeltie) a u psů s nadváhou se popisuje i postupná degenerativní forma.',
        'Dogs after a fall or jump, often working and sporting dogs; a gradual degenerative form is also described in some breeds (such as Collies and Shelties) and in overweight dogs.',
      ),
      s(
        'signs',
        'Pes došlapuje na zápěstí, které se při zatížení propadá k zemi (palmigrádní postoj), a zápěstí může být oteklé.',
        'The dog lands on a carpus that sinks toward the ground under load (palmigrade stance), and the carpus may be swollen.',
      ),
      s(
        'movement',
        'Hrudní končetina nese velkou část váhy, proto ztráta opory v zápěstí výrazně mění chůzi a přetěžuje loket a rameno. Fyzioterapie sleduje zatížení končetiny a svaly předloktí.',
        'The forelimb carries much of the body weight, so loss of carpal support changes the gait a great deal and overloads the elbow and shoulder. Physiotherapy follows limb loading and forearm muscles.',
      ),
      s(
        'outlook',
        'Vazy se samy obvykle dostatečně nezhojí; způsob řešení určuje veterinární lékař.',
        'The ligaments do not usually heal well enough on their own; the veterinarian decides how it is managed.',
      ),
    ],
    reading: [TOBIAS, MILLER],
  },
];
