// Neurological, cardiorespiratory and digestive conditions for the condition
// reference.
import type { Bilingual } from './exam-data';
import type { Condition, SectionKind } from './condition-data';
const b = (cs: string, en: string): Bilingual => ({ cs, en });
const s = (kind: SectionKind, cs: string, en: string, figure?: string) => ({
  kind,
  text: b(cs, en),
  ...(figure ? { figure } : {}),
});
const DELAHUNTA =
  "de Lahunta A, Glass E, Kent M: de Lahunta's Veterinary Neuroanatomy and Clinical Neurology, 5th ed. Elsevier.";
const DEWEY =
  'Dewey CW, da Costa RC (eds) Practical Guide to Canine and Feline Neurology, 3rd ed. Wiley-Blackwell.';
const ETTINGER =
  'Ettinger SJ, Feldman EC, Côté E (eds) Textbook of Veterinary Internal Medicine, 8th ed. Elsevier.';
const TOBIAS =
  'Tobias KM, Johnston SA (eds) Veterinary Surgery: Small Animal, 2nd ed. Elsevier.';

export const neuroCardioConditions: Condition[] = [
  {
    id: 'ivdd',
    system: 'neuro',
    name: b('Onemocnění meziobratlové ploténky', 'Intervertebral disc disease'),
    sim: 'disc',
    parts: ['organ_spinal_cord', 'cord_T3_L3', 'L_1'],
    images: [],
    article: [
      s(
        'what',
        'Při onemocnění meziobratlové ploténky se degenerovaný materiál ploténky vysune do páteřního kanálu a utlačí míchu nebo nervové kořeny. Je nejčastější příčinou poranění míchy u psů.',
        'In intervertebral disc disease degenerated disc material moves into the vertebral canal and compresses the spinal cord or nerve roots. It is the most common cause of spinal cord injury in dogs.',
        'disc-types',
      ),
      s(
        'anatomy',
        'Ploténka má gelové jádro a vazivový prstenec, jehož dorzální část pod míchou je tenčí. Mezi hlavicemi žeber T2-T10 ploténky chrání lig. intercapitale, proto jsou výhřezy nejčastější v přechodu T11-L2 a v krční páteři. Hansen typ I je náhlá extruze jádra, typ II pozvolná protruze prstence.',
        'A disc has a gel core and a fibrous ring that is thinner dorsally beneath the cord. Between the rib heads of T2-T10 the intercapital ligament protects the discs, so herniations are most common at T11-L2 and in the neck. Hansen type I is a sudden extrusion of the nucleus, type II a slow protrusion of the anulus.',
        'spine-tl',
      ),
      s(
        'who',
        'Typ I postihuje hlavně chondrodystrofická plemena (jezevčík, francouzský buldoček, bígl, pekinéz, šicu, kokršpaněl) ve věku 3-7 let. Typ II se objevuje u starších psů velkých plemen, například německého ovčáka a labradora.',
        'Type I mainly affects chondrodystrophic breeds (dachshund, French bulldog, beagle, Pekingese, Shih Tzu, cocker spaniel) aged 3-7. Type II is seen in older large-breed dogs such as German shepherds and Labradors.',
      ),
      s(
        'signs',
        'Popisuje se bolest zad nebo krku (shrbený postoj, neochota skákat, třes, pláč při zvednutí), dále vrávoravá chůze, slabost a v těžších případech ochrnutí končetin a ztráta kontroly močení. Náhle vzniklé ochrnutí je akutní stav pro veterinárního lékaře.',
        'Owners describe back or neck pain (hunched posture, reluctance to jump, trembling, crying when lifted), then wobbly walking, weakness and in more severe cases paralysis of the limbs and loss of bladder control. Sudden paralysis is an emergency for a veterinarian.',
      ),
      s(
        'movement',
        'Mícha se obnovuje pomalu a potřebuje opakovaný pohybový podnět. Neurologická rehabilitace pracuje s nesením váhy, krokovými vzorci, propriocepcí a péčí o kůži a močový měchýř u ležících psů; její obsah a načasování určuje veterinární tým podle neurologického nálezu.',
        'The cord recovers slowly and needs repeated movement input. Neurological rehabilitation works on weight bearing, stepping patterns, proprioception and skin and bladder care in recumbent dogs; its content and timing are set by the veterinary team from the neurological findings.',
      ),
      s(
        'outlook',
        'Prognóza závisí hlavně na tom, zda je zachováno vnímání hluboké bolesti. U chondrodystrofických plemen se riziko zvyšuje s nadváhou; plemenné programy u jezevčíků sledují zvápenatělé ploténky na snímcích.',
        'The prognosis depends mainly on whether deep pain perception is preserved. In chondrodystrophic breeds being overweight raises the risk; dachshund breeding schemes record calcified discs on radiographs.',
      ),
    ],
    reading: [
      'Brisson BA (2010) Intervertebral disc disease in dogs. Vet Clin North Am Small Anim Pract 40: 829-858.',
      'Fenn J, Olby NJ et al. (2020) Classification of intervertebral disc disease. Frontiers in Veterinary Science 7: 579025.',
      DELAHUNTA,
    ],
  },
  {
    id: 'degenerative-myelopathy',
    system: 'neuro',
    name: b('Degenerativní myelopatie', 'Degenerative myelopathy'),
    parts: ['organ_spinal_cord', 'cord_T3_L3'],
    images: [],
    article: [
      s(
        'what',
        'Degenerativní myelopatie je pomalu postupující nebolestivé onemocnění míchy starších psů. Začíná v hrudně-bederní části míchy a postupně ochromuje pánevní a později i hrudní končetiny.',
        'Degenerative myelopathy is a slowly progressive, non-painful disease of the spinal cord of older dogs. It starts in the thoracolumbar cord and gradually paralyses the hind and later the forelimbs.',
        'spine-tl',
      ),
      s(
        'anatomy',
        'Mícha ztrácí myelin a axony v bílé hmotě, nejdřív v úseku T3-L3, odkud vedou dráhy pro pohyb a propriocepci pánevních končetin. S postupem se změny šíří kraniálně do krční míchy a mozkového kmene.',
        'The cord loses myelin and axons in its white matter, first in the T3-L3 segment that carries tracts for movement and proprioception of the hind limbs. As it progresses the changes spread cranially to the cervical cord and brainstem.',
      ),
      s(
        'who',
        'Starší psi, obvykle od 8 let, zvláště německý ovčák, velškorgi pembroke, boxer, rhodéský ridgeback a chesapeake bay retrívr. S nemocí je spojena mutace genu SOD1; genetický test ukazuje ohrožené psy, sám o sobě ale nemoc nepotvrzuje.',
        'Older dogs, usually from 8 years, especially German shepherds, Pembroke Welsh corgis, boxers, Rhodesian ridgebacks and Chesapeake Bay retrievers. A mutation of the SOD1 gene is associated with the disease; a genetic test shows dogs at risk but does not by itself confirm the disease.',
      ),
      s(
        'signs',
        'Popisuje se vrávoravá chůze zádí, překřižování pánevních končetin, obrušování drápů o zem, došlapování na hřbet tlapky a postupná slabost. Pes přitom nebolí. Během měsíců až let ztrácí schopnost chůze.',
        'Owners describe a swaying hind gait, crossing of the hind limbs, scuffing the nails on the ground, knuckling onto the back of the paw and gradual weakness. The dog is not in pain. Over months to years it loses the ability to walk.',
      ),
      s(
        'movement',
        'Fyzioterapie se zaměřuje na udržení síly, rovnováhy a samostatné chůze co nejdéle, na péči o tlapky a kůži a na pomůcky (postroje, vozíky). Studie (Kathmann a kol. 2006) spojila každodenní řízenou fyzioterapii s delším přežitím psů s podezřením na DM (malá studie).',
        'Physiotherapy focuses on keeping strength, balance and independent walking as long as possible, on paw and skin care and on aids (harnesses, carts). A study (Kathmann et al. 2006) associated daily controlled physiotherapy with longer survival in dogs with suspected DM (a small study).',
      ),
      s(
        'outlook',
        'Nemoc je nevyléčitelná a postupuje. Genetické testování pomáhá chovatelům snižovat počet ohrožených štěňat.',
        'The disease is incurable and progressive. Genetic testing helps breeders reduce the number of at-risk puppies.',
      ),
    ],
    reading: [
      'Awano T et al. (2009) Genome-wide association analysis reveals a SOD1 mutation in canine degenerative myelopathy that resembles amyotrophic lateral sclerosis. PNAS 106: 2794-2799.',
      'Kathmann I et al. (2006) Daily controlled physiotherapy increases survival time in dogs with suspected degenerative myelopathy. JVIM 20: 927-932.',
      DEWEY,
    ],
  },
  {
    id: 'fce',
    system: 'neuro',
    name: b('Fibrokartilaginózní embolie', 'Fibrocartilaginous embolism'),
    parts: ['organ_spinal_cord', 'cord_L4_S3', 'cord_C6_T2'],
    images: [],
    article: [
      s(
        'what',
        'Fibrokartilaginózní embolie je náhlý infarkt míchy. Drobný úlomek materiálu z ploténky ucpe cévu míchy a část míchy přestane být zásobena krví.',
        'Fibrocartilaginous embolism is a sudden infarct of the spinal cord. A tiny fragment of disc-like material blocks a spinal vessel and part of the cord loses its blood supply.',
        'spine-tl',
      ),
      s(
        'anatomy',
        'Mícha je zásobena ventrální a dorzálními míšními tepnami a jejich větvemi. Infarkt často postihne jen jednu polovinu míchy, proto bývají příznaky na jedné straně těla výraznější. Nejčastěji je postižena intumescence pro hrudní (C6-T2) nebo pánevní končetiny (L4-S3).',
        'The cord is supplied by the ventral and dorsal spinal arteries and their branches. An infarct often affects one half of the cord, so signs are often stronger on one side. The intumescences for the forelimbs (C6-T2) or hind limbs (L4-S3) are affected most often.',
      ),
      s(
        'who',
        'Hlavně dospělí psi velkých a obřích plemen, z malých plemen typicky miniaturní knírač. Obvykle se stane během hry nebo běhu.',
        'Mainly adult dogs of large and giant breeds; among small breeds typically the miniature schnauzer. It usually happens during play or running.',
      ),
      s(
        'signs',
        'Popisuje se náhlé vykřiknutí a slabost nebo ochrnutí jedné či více končetin, často nesouměrně. Po prvních hodinách se stav dál nezhoršuje a pes obvykle nebolí. Náhlé ochrnutí patří vždy ihned k veterinárnímu lékaři.',
        'Owners describe a sudden yelp and weakness or paralysis of one or more limbs, often asymmetric. After the first hours the condition does not worsen further and the dog is usually not in pain. Sudden paralysis always needs a veterinarian immediately.',
      ),
      s(
        'movement',
        'Zotavení probíhá během týdnů a závisí na rozsahu infarktu. Neurologická rehabilitace s nácvikem nesení váhy, chůze a rovnováhy je součástí péče, kterou plánuje veterinární tým.',
        'Recovery takes weeks and depends on the size of the infarct. Neurological rehabilitation with practice of weight bearing, walking and balance is part of the care planned by the veterinary team.',
      ),
      s(
        'outlook',
        'Mnoho psů se do značné míry zotaví, zvláště pokud je zachováno vnímání bolesti. Nemoc se obvykle nevrací.',
        'Many dogs recover to a large degree, especially if pain perception is preserved. It does not usually recur.',
      ),
    ],
    reading: [
      'De Risio L, Platt SR (2010) Fibrocartilaginous embolic myelopathy in small animals. Vet Clin North Am Small Anim Pract 40: 859-869.',
      DEWEY,
    ],
  },
  {
    id: 'wobbler',
    system: 'neuro',
    name: b(
      'Cervikální spondylomyelopatie (wobbler)',
      'Cervical spondylomyelopathy (wobbler syndrome)',
    ),
    parts: ['C_5', 'C_6', 'C_7', 'cord_C6_T2'],
    images: [],
    article: [
      s(
        'what',
        'Cervikální spondylomyelopatie je útlak krční míchy v kaudální části krku u velkých a obřích plemen. Podle typické vrávoravé chůze se jí říká wobbler syndrom.',
        'Cervical spondylomyelopathy is compression of the cervical cord in the caudal neck in large and giant breeds. It is called wobbler syndrome after the typical wobbly gait.',
        'spine-cervical',
      ),
      s(
        'anatomy',
        'Rozlišují se dvě formy. Ploténková forma: vyklenutí ploténky a zesílení vazů mezi C5 a C7 u středně starých psů. Kostní forma: zúžení páteřního kanálu deformovanými obratli a klouby u mladých obřích psů. Útlak postihuje dráhy pro všechny čtyři končetiny.',
        'Two forms are recognised. Disc-associated: disc protrusion and ligament thickening between C5 and C7 in middle-aged dogs. Osseous-associated: narrowing of the canal by malformed vertebrae and joints in young giant dogs. The compression affects tracts to all four limbs.',
      ),
      s(
        'who',
        'Ploténková forma typicky u dobrmanů ve středním věku; kostní forma u mladých dog, mastifů a dalších obřích plemen.',
        'The disc-associated form is typical in middle-aged Dobermanns; the osseous form in young Great Danes, mastiffs and other giant breeds.',
      ),
      s(
        'signs',
        'Popisuje se nejistá, široce rozkročená chůze zádí, krátké "strnulé" kroky hrudních končetin (chůze jako "dva motory"), obrušování drápů a někdy bolest krku a nízko nesená hlava.',
        'Owners describe an unsteady, wide-based hind gait, short "stiff" forelimb steps (a "two-engine" gait), scuffing of the nails and sometimes neck pain with the head carried low.',
      ),
      s(
        'movement',
        'Pohyby krku a tah za obojek mohou útlak zhoršit, proto veterinární lékař může doporučit postroj. Fyzioterapie se zaměřuje na rovnováhu, sílu a koordinaci a respektuje omezení, která stanoví veterinární lékař.',
        'Neck movement and pulling on a collar can worsen the compression, so a veterinarian may advise a harness. Physiotherapy focuses on balance, strength and coordination within limits set by the veterinarian.',
      ),
      s(
        'outlook',
        'Onemocnění bývá pozvolna postupující. Výsledek závisí na formě a závažnosti útlaku.',
        'The disease tends to progress slowly. The outcome depends on the form and the severity of compression.',
      ),
    ],
    reading: [
      'da Costa RC (2010) Cervical spondylomyelopathy (wobbler syndrome) in dogs. Vet Clin North Am Small Anim Pract 40: 881-913.',
      DEWEY,
    ],
  },
  {
    id: 'ls-stenosis',
    system: 'neuro',
    name: b(
      'Degenerativní lumbosakrální stenóza',
      'Degenerative lumbosacral stenosis',
    ),
    latin: 'syndroma caudae equinae',
    parts: ['L_7', 'Sacrum', 'cord_L4_S3'],
    images: [],
    article: [
      s(
        'what',
        'Degenerativní lumbosakrální stenóza je zúžení páteřního kanálu nebo meziobratlových otvorů v přechodu L7-S1, které utlačuje nervové kořeny koňského ohonu (cauda equina).',
        'Degenerative lumbosacral stenosis is narrowing of the vertebral canal or intervertebral foramina at L7-S1, which compresses the nerve roots of the cauda equina.',
        'spine-ls',
      ),
      s(
        'anatomy',
        'Mícha psa končí kolem obratle L6-L7; dál v kanálu pokračují jen nervové kořeny. Útlak vzniká vyklenutím ploténky L7-S1, zesílením žlutého vazu, změnami kloubních výběžků a nestabilitou. Postiženy bývají kořeny nervu sedacího (L6-S1), pánevních nervů a nervů ocasu.',
        'The canine cord ends around L6-L7; beyond that only nerve roots continue in the canal. Compression comes from protrusion of the L7-S1 disc, thickening of the ligamentum flavum, changes of the articular processes and instability. The roots of the sciatic (L6-S1), pelvic and tail nerves are affected.',
      ),
      s(
        'who',
        'Středně staří psi velkých pracovních plemen, typicky německý ovčák, dále labradorský retrívr a další aktivní psi. Riziko zvyšuje přechodný lumbosakrální obratel.',
        'Middle-aged dogs of large working breeds, typically German shepherds, also Labradors and other active dogs. A transitional lumbosacral vertebra raises the risk.',
      ),
      s(
        'signs',
        'Popisuje se bolest v bedrech, neochota skákat a sedat si, kulhání nebo slabost pánevní končetiny, změna nesení ocasu a bolest při jeho zvednutí nebo při tlaku na lumbosakrální oblast.',
        'Owners describe pain in the lower back, reluctance to jump or sit, hind-limb lameness or weakness, a change in tail carriage and pain when the tail is raised or the lumbosacral area is pressed.',
      ),
      s(
        'movement',
        'Pes zkracuje krok pánevních končetin a omezuje extenzi kyčlí a beder, protože ta zužuje meziobratlové otvory. Fyzioterapie sleduje sílu jádrových svalů, rozsah kyčle a vhodnost sportovní zátěže, kterou konzultuje s veterinárním lékařem.',
        'The dog shortens its hind stride and limits hip and lumbar extension, because extension narrows the foramina. Physiotherapy follows core strength, hip range and the suitability of sporting load, discussed with the veterinarian.',
      ),
      s(
        'outlook',
        'Potíže mají sklon postupovat pomalu. U pracovních psů rozhoduje o návratu k práci veterinární lékař podle průběhu.',
        'Signs tend to progress slowly. For working dogs the veterinarian decides on a return to work from the course of the disease.',
      ),
    ],
    reading: [
      'Meij BP, Bergknut N (2010) Degenerative lumbosacral stenosis in dogs. Vet Clin North Am Small Anim Pract 40: 983-1009.',
      DEWEY,
    ],
  },
  {
    id: 'vestibular',
    system: 'neuro',
    name: b('Vestibulární syndrom', 'Vestibular syndrome'),
    parts: ['brain_stem', 'brain_cerebellum', 'n_cranial_nerves_L'],
    images: [],
    article: [
      s(
        'what',
        'Vestibulární syndrom je porucha rovnovážného ústrojí. Zvíře náhle ztratí rovnováhu, naklání hlavu a může padat nebo se točit.',
        'Vestibular syndrome is a disorder of the balance system. The animal suddenly loses balance, tilts its head and may fall or circle.',
        'at:head',
      ),
      s(
        'anatomy',
        'Periferní část tvoří vnitřní ucho (polokruhovité kanálky, kulovitý a vejčitý váček) a vestibulární část VIII. hlavového nervu. Centrální část tvoří vestibulární jádra v mozkovém kmeni a mozeček. Rozlišení periferní a centrální příčiny je důležité pro prognózu a provádí ho veterinární lékař.',
        'The peripheral part is the inner ear (semicircular canals, saccule and utricle) and the vestibular part of cranial nerve VIII. The central part is the vestibular nuclei in the brainstem and the cerebellum. Distinguishing peripheral from central causes matters for prognosis and is done by a veterinarian.',
      ),
      s(
        'who',
        'U starých psů je častý idiopatický (geriatrický) vestibulární syndrom bez zjistitelné příčiny. Dalšími příčinami jsou zánět středního a vnitřního ucha, snížená funkce štítné žlázy, léky toxické pro ucho a onemocnění mozku.',
        'In old dogs idiopathic (geriatric) vestibular syndrome with no detectable cause is common. Other causes include middle and inner ear infection, low thyroid function, drugs toxic to the ear and brain disease.',
      ),
      s(
        'signs',
        'Popisuje se náklon hlavy, rychlé kmitavé pohyby očí (nystagmus), vrávorání, padání nebo převalování na jednu stranu, kroužení a někdy zvracení podobné kinetóze.',
        'Owners describe a head tilt, rapid flicking eye movements (nystagmus), staggering, falling or rolling to one side, circling and sometimes vomiting like motion sickness.',
      ),
      s(
        'movement',
        'Zvíře potřebuje bezpečné prostředí s neklouzavou podlahou a oporu při chůzi. S odezníváním příznaků se pomocí postupného pohybu a cvičení rovnováhy znovu učí kompenzovat; tempo určuje veterinární tým.',
        'The animal needs a safe space with non-slip flooring and support when walking. As signs ease, gradual movement and balance exercises help it learn to compensate again; the veterinary team sets the pace.',
      ),
      s(
        'outlook',
        'Idiopatický vestibulární syndrom se zlepšuje během dnů až týdnů; mírný náklon hlavy může zůstat. Prognóza jiných příčin závisí na onemocnění.',
        'Idiopathic vestibular syndrome improves over days to weeks; a slight head tilt may remain. The outlook for other causes depends on the disease.',
      ),
    ],
    reading: [
      'Rossmeisl JH (2010) Vestibular disease in dogs and cats. Vet Clin North Am Small Anim Pract 40: 81-100.',
      DELAHUNTA,
    ],
  },
  {
    id: 'brachial-plexus',
    system: 'neuro',
    name: b('Avulze brachiálního plexu', 'Brachial plexus avulsion'),
    parts: [
      'n_radial_L',
      'n_median_L',
      'n_ulnar_L',
      'n_musculocutaneous_L',
      'cord_C6_T2',
    ],
    images: [],
    article: [
      s(
        'what',
        'Avulze brachiálního plexu je vytržení nervových kořenů hrudní končetiny z míchy, obvykle při úrazu, kdy je končetina prudce stržena dozadu nebo od těla. Končetina ochrne a ztratí citlivost.',
        'Brachial plexus avulsion is the tearing of the forelimb nerve roots from the spinal cord, usually in an accident in which the limb is pulled violently backward or away from the body. The limb is paralysed and loses sensation.',
        'at:shoulder',
      ),
      s(
        'anatomy',
        'Brachiální plexus vzniká z ventrálních větví míšních nervů C6-T2 a dává vznik nervům hrudní končetiny: n. suprascapularis, musculocutaneus, axillaris, radialis, medianus a ulnaris. N. radialis zajišťuje extenzi lokte, zápěstí a prstů; bez něj končetina nenese váhu. Poškození kořenů T1-T2 může způsobit Hornerův syndrom a vymizení kožního reflexu trupu na téže straně.',
        'The brachial plexus arises from the ventral branches of spinal nerves C6-T2 and gives the nerves of the forelimb: suprascapular, musculocutaneous, axillary, radial, median and ulnar. The radial nerve extends the elbow, carpus and digits; without it the limb cannot bear weight. Damage to the T1-T2 roots can cause Horner syndrome and loss of the cutaneous trunci reflex on the same side.',
      ),
      s(
        'who',
        'Psi a kočky po dopravní nehodě nebo pádu.',
        'Dogs and cats after a road accident or fall.',
      ),
      s(
        'signs',
        'Končetina visí, loket je pokleslý, tlapka se vleče hřbetem po zemi a kůže končetiny je necitlivá. Na postižené straně může být zúžená zornice a pokleslé víčko (Hornerův syndrom).',
        'The limb hangs, the elbow is dropped, the paw drags on its dorsal surface and the skin of the limb is numb. On the affected side the pupil may be small and the eyelid droop (Horner syndrome).',
      ),
      s(
        'movement',
        'Necitlivá končetina se snadno poraní o zem, proto je potřeba chránit tlapku a kůži. Svaly bez inervace rychle ubývají. Fyzioterapie udržuje rozsah pohybu kloubů a sleduje případný návrat funkce, který posuzuje veterinární lékař.',
        'A numb limb is easily injured on the ground, so the paw and skin need protection. Denervated muscles waste quickly. Physiotherapy keeps joint range and watches for any return of function, which the veterinarian assesses.',
      ),
      s(
        'outlook',
        'Vytržené kořeny se neobnoví. Pokud jsou kořeny jen natažené, může se funkce během týdnů až měsíců vrátit.',
        'Torn-out roots do not regrow. If the roots are only stretched, function may return over weeks to months.',
      ),
    ],
    reading: [DELAHUNTA, DEWEY],
  },
  {
    id: 'mmvd',
    system: 'cardio',
    name: b(
      'Myxomatózní degenerace mitrální chlopně',
      'Myxomatous mitral valve disease',
    ),
    sim: 'mmvd',
    parts: ['organ_heart', 'ausc_mitral'],
    images: [],
    article: [
      s(
        'what',
        'Myxomatózní degenerace mitrální chlopně je pozvolné ztlušťování a deformace chlopně mezi levou síní a komorou. Chlopeň přestane těsnit a krev proudí při stahu zpět do síně.',
        'Myxomatous mitral valve disease is gradual thickening and deformation of the valve between the left atrium and ventricle. The valve stops sealing and blood flows back into the atrium with each beat.',
        'heart-mmvd',
      ),
      s(
        'anatomy',
        'Mitrální chlopeň má dva cípy upevněné šlašinkami k papilárním svalům levé komory. Při degeneraci cípy měknou a ztlušťují, šlašinky se prodlužují nebo trhají a cípy se vyklenují do síně. Zpětný tok objemově přetěžuje levou síň a komoru, které se zvětšují.',
        'The mitral valve has two leaflets anchored by chordae tendineae to the papillary muscles of the left ventricle. In degeneration the leaflets soften and thicken, the chordae lengthen or tear and the leaflets bulge into the atrium. The backflow volume-overloads the left atrium and ventricle, which enlarge.',
      ),
      s(
        'who',
        'Nejčastější získané onemocnění srdce psů. Postihuje hlavně starší psy malých plemen; u kavalír king charles španělů začíná dříve. Kočky ho mají vzácně.',
        'The most common acquired heart disease of dogs. It mainly affects older small-breed dogs; in Cavalier King Charles spaniels it starts earlier. Cats rarely have it.',
      ),
      s(
        'signs',
        'Dlouho bez příznaků, veterinární lékař jen slyší systolický šelest vlevo nad srdečním hrotem. Později se popisuje menší tolerance zátěže, kašel, zrychlené dýchání v klidu a ve spánku a únava.',
        'For a long time there are no signs; the veterinarian only hears a systolic murmur on the left over the apex. Later owners describe reduced exercise tolerance, coughing, fast breathing at rest and during sleep and tiredness.',
      ),
      s(
        'movement',
        'Fyzioterapeut by měl vědět o srdečním onemocnění pacienta, protože ovlivňuje, kolik zátěže pes snese. Zrychlené nebo namáhavé dýchání během cvičení je důvodem cvičení přerušit a informovat veterinárního lékaře; rozsah zátěže určuje ošetřující veterinární lékař.',
        "A physiotherapist should know about a patient's heart disease, as it affects how much exercise the dog tolerates. Fast or laboured breathing during exercise is a reason to stop and tell the veterinarian; the treating veterinarian sets the level of exercise.",
      ),
      s(
        'outlook',
        'Nemoc postupuje pomalu a mnoho psů nikdy nedospěje do srdečního selhání. Stadia ACVIM A-D popisují průběh od ohroženého psa po pokročilé selhání. U kavalírů existují chovné programy založené na vyšetření srdce.',
        'The disease progresses slowly and many dogs never reach heart failure. ACVIM stages A-D describe the course from an at-risk dog to advanced failure. Cavalier breeding schemes are based on heart examinations.',
      ),
    ],
    reading: [
      'Keene BW et al. (2019) ACVIM consensus guidelines for the diagnosis and treatment of myxomatous mitral valve disease in dogs. JVIM 33: 1127-1140.',
      'Borgarelli M, Buchanan JW (2012) Historical review, epidemiology and natural history of degenerative mitral valve disease. Journal of Veterinary Cardiology 14: 93-101.',
    ],
  },
  {
    id: 'dcm',
    system: 'cardio',
    name: b('Dilatační kardiomyopatie', 'Dilated cardiomyopathy'),
    parts: ['organ_heart'],
    images: ['dcm-xray'],
    article: [
      s(
        'what',
        'Dilatační kardiomyopatie je onemocnění srdečního svalu, při kterém se komory rozšíří a stahují se slabě. Srdce pak nedokáže přečerpat dost krve.',
        'Dilated cardiomyopathy is a disease of the heart muscle in which the ventricles dilate and contract weakly. The heart then cannot pump enough blood.',
        'heart-walls',
      ),
      s(
        'anatomy',
        'Stěna levé komory se ztenčuje a dutina se zvětšuje, takže při každém stahu se vypudí menší podíl krve. Často se přidávají poruchy rytmu (například fibrilace síní nebo komorové extrasystoly), které mohou být příčinou náhlé smrti.',
        'The wall of the left ventricle thins and the cavity enlarges, so a smaller share of blood is ejected with each beat. Rhythm disturbances are common (such as atrial fibrillation or ventricular premature beats) and can cause sudden death.',
      ),
      s(
        'who',
        'Velká a obří plemena, zvláště dobrman, německá doga, irský vlkodav a novofundlanďan, obvykle ve středním věku. Boxeři mají příbuznou arytmogenní kardiomyopatii pravé komory. Vztah některých typů krmiv k DCM se zkoumá.',
        'Large and giant breeds, especially the Dobermann, Great Dane, Irish wolfhound and Newfoundland, usually in middle age. Boxers have the related arrhythmogenic right ventricular cardiomyopathy. A link between some diet types and DCM is under investigation.',
      ),
      s(
        'signs',
        'Dlouhá skrytá fáze bez příznaků. Později se popisuje slabost, únava, kolapsy, kašel, zrychlené dýchání a zvětšené břicho. Prvním projevem může být náhlá smrt.',
        'A long hidden phase without signs. Later owners describe weakness, tiredness, collapse, coughing, fast breathing and a swollen abdomen. The first sign can be sudden death.',
      ),
      s(
        'movement',
        'Kolaps nebo slabost během zátěže u velkého psa může mít srdeční příčinu a patří k veterinárnímu lékaři dřív, než se zátěž zvýší. Úroveň zátěže u psa se známou kardiomyopatií určuje jeho veterinární lékař.',
        'Collapse or weakness during exercise in a large dog may have a cardiac cause and needs a veterinarian before exercise is increased. The level of exercise for a dog with known cardiomyopathy is set by its veterinarian.',
      ),
      s(
        'outlook',
        'U ohrožených plemen, například dobrmanů, se doporučují pravidelné screeningové kontroly srdce, protože skrytou fázi lze odhalit. Průběh po rozvoji selhání se liší podle plemene a příčiny.',
        'Regular cardiac screening is recommended in at-risk breeds such as Dobermanns, because the hidden phase can be detected. The course after failure develops varies by breed and cause.',
      ),
    ],
    reading: [
      'Wess G et al. (2017) European Society of Veterinary Cardiology screening guidelines for dilated cardiomyopathy in Doberman Pinschers. Journal of Veterinary Cardiology 19: 405-415.',
      ETTINGER,
    ],
  },
  {
    id: 'boas',
    system: 'cardio',
    name: b(
      'Brachycefalický obstrukční syndrom',
      'Brachycephalic obstructive airway syndrome',
    ),
    parts: ['organ_larynx', 'organ_trachea', 'MergedSkull'],
    images: ['brachycephalic-skull'],
    article: [
      s(
        'what',
        'Brachycefalický obstrukční syndrom (BOAS) je soubor zúžení horních cest dýchacích u plemen se zkrácenou lebkou. Pes musí při každém nádechu překonávat velký odpor.',
        'Brachycephalic obstructive airway syndrome (BOAS) is a set of narrowings of the upper airway in breeds with a shortened skull. The dog must overcome high resistance with every breath.',
        'at:larynx',
      ),
      s(
        'anatomy',
        'Měkké tkáně hlavy se nezkrátily tolik jako kosti. Typické jsou zúžené nosní otvory, prodloužené a zesílené měkké patro, které zasahuje do hrtanu, vyvrácené hrtanové váčky, kolaps hrtanu, úzká průdušnice a nosní skořepy zasahující do nosohltanu. Velký podtlak při nádechu dále vtahuje měkké tkáně do dýchacích cest.',
        'The soft tissues of the head did not shorten as much as the bones. Typical are narrowed nostrils, a long, thick soft palate reaching into the larynx, everted laryngeal saccules, laryngeal collapse, a narrow trachea and turbinates protruding into the nasopharynx. The strong negative pressure on inspiration pulls soft tissue further into the airway.',
      ),
      s(
        'who',
        'Mops, francouzský a anglický buldok, boston teriér, pekinéz, šicu a další plemena s krátkým čenichem; čím kratší čenich, tím vyšší riziko. Nadváha obtíže výrazně zhoršuje.',
        'Pugs, French and English bulldogs, Boston terriers, Pekingese, Shih Tzus and other short-muzzled breeds; the shorter the muzzle, the higher the risk. Being overweight makes it markedly worse.',
      ),
      s(
        'signs',
        'Popisuje se hlasité dýchání a chrápání, špatná tolerance zátěže a tepla, spánková apnoe, spaní vsedě s hlavou zvednutou, zvracení a regurgitace. Při přehřátí může dojít ke kolapsu, což je akutní stav.',
        'Owners describe noisy breathing and snoring, poor tolerance of exercise and heat, sleep apnoea, sleeping sitting up with the head raised, vomiting and regurgitation. Overheating can cause collapse, which is an emergency.',
      ),
      s(
        'movement',
        'Ochlazování těla dýcháním je omezené, proto tito psi snadno přehřejí. Při cvičení je důležité chladné prostředí, krátké úseky s přestávkami a sledování dýchání. Funkční hodnocení (například kembridžský test BOAS) zahrnuje krátkou zátěž.',
        'Cooling by breathing is limited, so these dogs overheat easily. During exercise a cool environment, short bouts with breaks and watching the breathing matter. Functional grading (such as the Cambridge BOAS test) includes a short exercise test.',
      ),
      s(
        'outlook',
        'Výběr rodičů s delším čenichem a lepším dýcháním a štíhlá postava snižují dopad syndromu. Obtíže mají sklon s věkem narůstat.',
        'Choosing parents with longer muzzles and better breathing, and a lean figure, reduce the impact of the syndrome. Problems tend to increase with age.',
      ),
    ],
    reading: [
      'Liu NC, Sargan DR, Adams VJ, Ladlow JF (2015) Characterisation of brachycephalic obstructive airway syndrome in French bulldogs using whole-body barometric plethysmography. PLoS ONE 10: e0130741.',
      'Packer RMA, Hendricks A, Tivers MS, Burn CC (2015) Impact of facial conformation on canine health: brachycephalic obstructive airway syndrome. PLoS ONE 10: e0137496.',
      TOBIAS,
    ],
  },
  {
    id: 'laryngeal-paralysis',
    system: 'cardio',
    name: b('Paralýza hrtanu', 'Laryngeal paralysis'),
    parts: ['organ_larynx'],
    images: [],
    article: [
      s(
        'what',
        'Paralýza hrtanu znamená, že se hlasivkové chrupavky při nádechu neroztahují. Vstup do průdušnice zůstane úzký a pes se při zátěži dusí.',
        'Laryngeal paralysis means the arytenoid cartilages fail to open on inspiration. The entrance to the trachea stays narrow and the dog struggles for air during exercise.',
        'at:larynx',
      ),
      s(
        'anatomy',
        'Hlasivkové (arytenoidní) chrupavky otevírá m. cricoarytenoideus dorsalis, který inervuje n. laryngeus recurrens, větev bloudivého nervu. Tento nerv je dlouhý, proto bývá postižen při celkových onemocněních periferních nervů.',
        'The arytenoid cartilages are opened by the cricoarytenoideus dorsalis muscle, supplied by the recurrent laryngeal nerve, a branch of the vagus. This nerve is long and so is affected in generalised diseases of peripheral nerves.',
      ),
      s(
        'who',
        'Hlavně starší psi velkých plemen, typicky labradorský retrívr. Často je součástí pomalu postupující polyneuropatie (GOLPP), takže se později přidá i slabost pánevních končetin. Vzácněji vrozená forma u mladých psů.',
        'Mainly older large-breed dogs, typically Labradors. It is often part of a slowly progressive polyneuropathy (GOLPP), so hind-limb weakness follows later. A congenital form in young dogs is rarer.',
      ),
      s(
        'signs',
        'Popisuje se hlasité, chraplavé vdechování (stridor), změna štěkání, kašel při pití a jídle a špatná tolerance zátěže a tepla. Při horku nebo stresu může dojít k dušení, což je akutní stav.',
        'Owners describe loud, harsh breathing in (stridor), a changed bark, coughing when eating or drinking and poor tolerance of exercise and heat. Heat or stress can bring on an airway crisis, which is an emergency.',
      ),
      s(
        'movement',
        'Při cvičení je nutné sledovat dýchání a vyhýbat se horku. Slabost pánevních končetin a obrušování drápů může být projevem souběžné polyneuropatie, což je užitečné vědět při plánování fyzioterapie.',
        'During exercise breathing must be watched and heat avoided. Hind-limb weakness and nail scuffing may come from the accompanying polyneuropathy, which is useful to know when planning physiotherapy.',
      ),
      s(
        'outlook',
        'Neuropatie pomalu postupuje. O řešení dýchacích obtíží rozhoduje veterinární lékař.',
        'The neuropathy progresses slowly. The veterinarian decides how the breathing problem is managed.',
      ),
    ],
    reading: [
      'Stanley BJ et al. (2010) Esophageal dysfunction in dogs with idiopathic laryngeal paralysis: a controlled cohort study. Veterinary Surgery 39: 139-149.',
      TOBIAS,
    ],
  },
  {
    id: 'tracheal-collapse',
    system: 'cardio',
    name: b('Kolaps průdušnice', 'Tracheal collapse'),
    parts: ['organ_trachea'],
    images: [],
    article: [
      s(
        'what',
        'Kolaps průdušnice je oslabení chrupavčitých prstenců, které se zploští, takže se průdušnice při dýchání zužuje. Vyvolává typický dráždivý kašel.',
        'Tracheal collapse is weakening of the cartilage rings, which flatten so the trachea narrows during breathing. It causes a typical harsh cough.',
        'at:neck',
      ),
      s(
        'anatomy',
        'Průdušnici tvoří chrupavčité prstence ve tvaru písmene C, otevřené dorzálně, kde je uzavírá membrána s hladkým svalem (m. trachealis). Při kolapsu prstence ztrácí tuhost, membrána se prodlouží a při dýchání se propadá do průsvitu. Postižena může být krční i hrudní část.',
        'The trachea is made of C-shaped cartilage rings open dorsally, where a membrane with smooth muscle (trachealis) closes them. In collapse the rings lose stiffness, the membrane stretches and sags into the lumen during breathing. The cervical and thoracic parts may both be affected.',
      ),
      s(
        'who',
        'Středně staří toy a malá plemena: jorkšírský teriér, pomeranian, čivava, toy pudl, maltézský psík. Zhoršuje ho nadváha.',
        'Middle-aged toy and small breeds: Yorkshire terrier, Pomeranian, Chihuahua, toy poodle, Maltese. Being overweight makes it worse.',
      ),
      s(
        'signs',
        'Popisuje se suchý kašel připomínající "husí kejhání", vyvolaný vzrušením, tahem za obojek, pitím nebo horkem, a v těžších případech dušnost.',
        'Owners describe a dry cough like a "goose honk", set off by excitement, pulling on the collar, drinking or heat, and in more severe cases difficulty breathing.',
      ),
      s(
        'movement',
        'Tlak obojku na krk může kašel vyvolat, proto veterinární lékař může doporučit postroj. Během cvičení se sleduje dýchání a vyhýbá se přehřátí a velkému rozrušení.',
        'Collar pressure on the neck can trigger coughing, so a veterinarian may advise a harness. During exercise breathing is watched and overheating and over-excitement avoided.',
      ),
      s(
        'outlook',
        'Onemocnění je trvalé a obvykle pomalu postupuje. Štíhlá postava a omezení dráždivých vlivů snižují obtíže.',
        'The condition is permanent and usually progresses slowly. A lean figure and avoiding irritants reduce the problems.',
      ),
    ],
    reading: [
      'Maggiore AD (2014) Tracheal and airway collapse in dogs. Vet Clin North Am Small Anim Pract 44: 117-127.',
      ETTINGER,
    ],
  },
  {
    id: 'gdv',
    system: 'gi',
    name: b('Dilatace a torze žaludku', 'Gastric dilatation-volvulus (GDV)'),
    latin: 'dilatatio et volvulus ventriculi',
    sim: 'gdv',
    parts: ['organ_stomach', 'organ_spleen', 'organ_caudal_vena_cava'],
    images: ['gdv-xray'],
    article: [
      s(
        'what',
        'Dilatace a torze žaludku (GDV) je život ohrožující stav, při kterém se žaludek rozepne plynem a otočí kolem své osy. Pes s podezřením na GDV patří okamžitě k veterinárnímu lékaři.',
        'Gastric dilatation-volvulus (GDV) is a life-threatening condition in which the stomach distends with gas and twists on its axis. A dog suspected of GDV needs a veterinarian immediately.',
        'gdv-compare',
      ),
      s(
        'anatomy',
        'Žaludek leží za játry vlevo v kraniální části břicha. Při torzi se pylorus přesouvá z pravé strany ventrálně doleva a nahoru ke kardii, oba vstupy se uzavřou a plyn nemůže ven. Slezina, připojená k velkému zakřivení gastrosplenickým vazem, se otočí také. Rozepnutý žaludek stlačuje kaudální dutou a vrátnicovou žílu.',
        'The stomach lies behind the liver on the left in the cranial abdomen. In volvulus the pylorus moves from the right side ventrally to the left and up toward the cardia, both openings close and gas cannot escape. The spleen, attached to the greater curvature by the gastrosplenic ligament, twists too. The distended stomach compresses the caudal vena cava and portal vein.',
      ),
      s(
        'who',
        'Velká a obří plemena s hlubokým a úzkým hrudníkem: německá doga, německý ovčák, výmarský ohař, standardní pudl, irský setr, bernský salašník. Riziko roste s věkem a výskytem u příbuzných; spojuje se také s jedním velkým krmením denně, rychlým žraním a bojácnou povahou.',
        'Large and giant breeds with a deep, narrow chest: Great Dane, German shepherd, Weimaraner, standard poodle, Irish setter, Bernese mountain dog. Risk rises with age and with affected relatives; it is also linked to one large meal a day, fast eating and a fearful temperament.',
      ),
      s(
        'signs',
        'Popisuje se neklid, opakované neúspěšné pokusy o zvracení, slinění, rychle se zvětšující napjaté břicho, zrychlené dýchání a slabost až kolaps. Často začne po jídle nebo večer.',
        'Owners describe restlessness, repeated unproductive attempts to vomit, drooling, a rapidly swelling tight abdomen, fast breathing and weakness or collapse. It often starts after a meal or in the evening.',
      ),
      s(
        'movement',
        'Majitelé ohrožených plemen probírají krmení a pohyb s veterinárním lékařem. Pro fyzioterapeuta pracujícího s velkými psy je důležité znát varovné příznaky a okamžitě odeslat psa k veterinárnímu lékaři.',
        'Owners of at-risk breeds discuss feeding and exercise with their veterinarian. For a physiotherapist working with large dogs it matters to know the warning signs and send the dog to a veterinarian at once.',
      ),
      s(
        'outlook',
        'Výsledek závisí hlavně na tom, jak rychle se zvíře dostane k veterinárnímu lékaři a jak poškozená je stěna žaludku. Prevenci u ohrožených plemen konzultují majitelé s veterinárním lékařem.',
        'The outcome depends mainly on how fast the animal reaches a veterinarian and how damaged the stomach wall is. Owners of at-risk breeds discuss prevention with their veterinarian.',
      ),
    ],
    reading: [
      'Glickman LT et al. (2000) Incidence of and breed-related risk factors for gastric dilatation-volvulus in dogs. JAVMA 216: 40-45.',
      'Glickman LT et al. (2000) Non-dietary risk factors for gastric dilatation-volvulus in large and giant breed dogs. JAVMA 217: 1492-1499.',
      TOBIAS,
    ],
  },
];
