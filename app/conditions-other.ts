// Metabolic, ageing, skin, tumour, dental and cat and rabbit conditions for
// the condition reference.
import type { Bilingual } from './exam-data';
import type { Condition, SectionKind } from './condition-data';
const b = (cs: string, en: string): Bilingual => ({ cs, en });
const s = (kind: SectionKind, cs: string, en: string, figure?: string) => ({
  kind,
  text: b(cs, en),
  ...(figure ? { figure } : {}),
});
const ETTINGER =
  'Ettinger SJ, Feldman EC, Côté E (eds) Textbook of Veterinary Internal Medicine, 8th ed. Elsevier.';
const REHAB =
  'Millis DL, Levine D (eds) Canine Rehabilitation and Physical Therapy, 2nd ed. Elsevier.';

export const otherConditions: Condition[] = [
  {
    id: 'obesity',
    system: 'endo',
    name: b('Obezita', 'Obesity'),
    sim: 'weight',
    parts: ['skin'],
    images: ['overweight-dog'],
    article: [
      s(
        'what',
        'Obezita je nadměrné hromadění tělesného tuku, které poškozuje zdraví. Pes s kondičním skóre 8-9 z 9 se považuje za obézního, 6-7 za psa s nadváhou.',
        'Obesity is an excess of body fat that harms health. A dog with a body condition score of 8-9 out of 9 is regarded as obese, 6-7 as overweight.',
        'bcs',
      ),
      s(
        'anatomy',
        'Tuk se ukládá pod kůží (nad žebry, na kořeni ocasu, na krku) i v dutině břišní kolem orgánů. Tuková tkáň uvolňuje hormony a zánětlivé látky, takže obezita udržuje mírný chronický zánět v celém těle.',
        'Fat is stored under the skin (over the ribs, at the tail base, on the neck) and inside the abdomen around the organs. Adipose tissue releases hormones and inflammatory signals, so obesity keeps up a low-grade chronic inflammation throughout the body.',
      ),
      s(
        'who',
        'Nejčastější nutriční problém psů i koček v západních zemích; v mnoha studiích má nadváhu nebo obezitu asi třetina až polovina psů. Riziko zvyšuje kastrace, věk, málo pohybu, krmení navíc a některá plemena (labradorský retrívr, bígl, kokršpaněl).',
        'The most common nutritional problem of dogs and cats in Western countries; in many studies a third to a half of dogs are overweight or obese. Neutering, age, little exercise, extra treats and some breeds (Labrador retriever, beagle, cocker spaniel) raise the risk.',
      ),
      s(
        'signs',
        'Žebra nejsou snadno hmatná, shora chybí pas a z boku vtažení břicha, na kořeni ocasu a na krku jsou tukové polštáře. Pes se rychleji unaví, hůř snáší horko a víc funí.',
        'The ribs are hard to feel, there is no waist from above and no abdominal tuck from the side, and there are fat pads at the tail base and neck. The dog tires faster, tolerates heat poorly and pants more.',
      ),
      s(
        'movement',
        'Obezita zvyšuje zátěž kloubů a riziko osteoartrózy a ruptury zkříženého vazu a zhoršuje dýchání. Hubnutí vede veterinární tým; fyzioterapie přispívá řízeným pohybem šetrným ke kloubům a sledováním svalové hmoty, aby pes ztrácel tuk, ne svaly.',
        'Obesity increases joint load and the risk of osteoarthritis and cruciate rupture, and worsens breathing. Weight loss is led by the veterinary team; physiotherapy contributes joint-friendly, controlled exercise and monitors muscle mass so the dog loses fat, not muscle.',
      ),
      s(
        'outlook',
        'Celoživotní studie labradorů ukázala, že štíhlí psi žili v mediánu o 1,8 roku déle a osteoartróza se u nich objevila později. Pravidelné hodnocení kondičního skóre pomáhá změny zachytit včas.',
        'A lifelong Labrador study found that lean dogs lived a median 1.8 years longer and developed osteoarthritis later. Regular body condition scoring helps catch change early.',
      ),
    ],
    reading: [
      'German AJ (2006) The growing problem of obesity in dogs and cats. Journal of Nutrition 136: 1940S-1946S.',
      'Kealy RD et al. (2002) Effects of diet restriction on life span and age-related changes in dogs. JAVMA 220: 1315-1320.',
      'Laflamme DP (1997) Development and validation of a body condition score system for dogs. Canine Practice 22: 10-15.',
    ],
  },
  {
    id: 'hypothyroidism',
    system: 'endo',
    name: b('Hypotyreóza', 'Hypothyroidism'),
    parts: ['organ_thyroid'],
    images: [],
    article: [
      s(
        'what',
        'Hypotyreóza je snížená tvorba hormonů štítné žlázy. Zpomaluje metabolismus celého těla.',
        'Hypothyroidism is reduced production of thyroid hormones. It slows the metabolism of the whole body.',
        'at:thyroid',
      ),
      s(
        'anatomy',
        'Štítná žláza má u psa dva laloky po stranách průdušnice pod hrtanem. U psů je hypotyreóza nejčastěji důsledkem autoimunitního zánětu (lymfocytární tyreoiditida) nebo idiopatického úbytku tkáně žlázy.',
        'In dogs the thyroid has two lobes on either side of the trachea just below the larynx. Canine hypothyroidism is most often caused by autoimmune inflammation (lymphocytic thyroiditis) or idiopathic loss of gland tissue.',
      ),
      s(
        'who',
        'Středně staří psi středních a velkých plemen, například zlatý retrívr, dobrman, kokršpaněl, irský setr. U koček je vzácná, tam převažuje opačný stav, hypertyreóza.',
        'Middle-aged medium and large dogs such as golden retrievers, Dobermanns, cocker spaniels and Irish setters. It is rare in cats, where the opposite, hyperthyroidism, is common.',
      ),
      s(
        'signs',
        'Popisuje se únava, netečnost, přibývání na váze bez většího příjmu, vyhledávání tepla, souměrné řídnutí srsti na trupu a ocase, suchá srst a opakované kožní infekce. Méně často slabost svalů.',
        'Owners describe tiredness, dullness, weight gain without eating more, seeking warmth, symmetrical hair thinning on the trunk and tail, a dry coat and repeated skin infections. Less often muscle weakness.',
      ),
      s(
        'movement',
        'Pes s neléčenou hypotyreózou má menší toleranci zátěže a sklon k obezitě. Pokud fyzioterapeut vidí únavu a přibývání na váze bez zjevné příčiny, je vhodné doporučit veterinární vyšetření.',
        'A dog with untreated hypothyroidism tolerates less exercise and tends to gain weight. If a physiotherapist sees tiredness and weight gain without a clear cause, a veterinary check is worth suggesting.',
      ),
      s(
        'outlook',
        'Stav je celoživotní; při správné péči veterinárního lékaře se příznaky obvykle upraví.',
        'The condition is lifelong; with proper veterinary care the signs usually resolve.',
      ),
    ],
    reading: [ETTINGER],
  },
  {
    id: 'cushings',
    system: 'endo',
    name: b(
      'Hyperadrenokorticismus (Cushingův syndrom)',
      "Hyperadrenocorticism (Cushing's syndrome)",
    ),
    parts: ['organ_adrenal_L', 'organ_adrenal_R', 'organ_liver'],
    images: [],
    article: [
      s(
        'what',
        'Hyperadrenokorticismus je dlouhodobý nadbytek kortizolu v těle. Kortizol rozkládá svaly, mění ukládání tuku a oslabuje kůži.',
        'Hyperadrenocorticism is a long-term excess of cortisol in the body. Cortisol breaks down muscle, changes fat storage and weakens the skin.',
        'at:abdomen',
      ),
      s(
        'anatomy',
        'Kortizol tvoří kůra nadledvin, které leží u kraniálního pólu ledvin. Asi 80-85 % případů u psů vzniká kvůli nádoru hypofýzy, který nadledviny trvale stimuluje (hypofyzární forma), zbytek kvůli nádoru samotné nadledviny.',
        'Cortisol is made by the adrenal cortex, the adrenal glands lying at the cranial poles of the kidneys. About 80-85% of canine cases arise from a pituitary tumour that keeps stimulating the adrenals (pituitary-dependent form), the rest from a tumour of the adrenal gland itself.',
      ),
      s(
        'who',
        'Středně staří a starší psi, častěji malá plemena (pudl, jezevčík, teriéři) a boxer. Podobné příznaky může vyvolat dlouhodobé podávání kortikoidů.',
        'Middle-aged and older dogs, more often small breeds (poodles, dachshunds, terriers) and boxers. Long-term corticosteroid medication can cause similar signs.',
      ),
      s(
        'signs',
        'Popisuje se nadměrná žízeň a močení, velká chuť k jídlu, povislé "soudkovité" břicho, zadýchávání, řídnutí srsti na trupu, tenká kůže a úbytek svalů, zvláště na zádi a hlavě.',
        'Owners describe excessive thirst and urination, a big appetite, a sagging "pot belly", panting, thinning hair on the trunk, thin skin and muscle wasting, especially over the croup and head.',
      ),
      s(
        'movement',
        'Úbytek svalů a slabost mění pohyb a pes se rychle unaví. Tenká kůže se snadno poraní. Pro fyzioterapii je to příklad, kdy svalová slabost nemá ortopedickou ani neurologickou příčinu.',
        'Muscle loss and weakness change movement and the dog tires quickly. Thin skin is easily injured. For physiotherapy it is an example of muscle weakness with neither an orthopaedic nor a neurological cause.',
      ),
      s(
        'outlook',
        'Onemocnění je dlouhodobé; průběh a péči určuje veterinární lékař. Svalová hmota se po úpravě hladiny kortizolu může částečně obnovit.',
        'The disease is long term; its course and care are set by the veterinarian. Muscle mass can partly recover once cortisol is controlled.',
      ),
    ],
    reading: [
      'Behrend EN et al. (2013) Diagnosis of spontaneous canine hyperadrenocorticism: 2012 ACVIM consensus statement (small animal). JVIM 27: 1292-1304.',
      ETTINGER,
    ],
  },
  {
    id: 'diabetes',
    system: 'endo',
    name: b('Cukrovka (diabetes mellitus)', 'Diabetes mellitus'),
    latin: 'diabetes mellitus',
    parts: ['organ_pancreas'],
    images: [],
    article: [
      s(
        'what',
        'Diabetes mellitus je onemocnění, při kterém tělo nemá dost inzulinu nebo na něj nereaguje, takže glukóza z krve nepronikne do buněk a hromadí se v krvi a moči.',
        'Diabetes mellitus is a disease in which the body lacks insulin or does not respond to it, so glucose cannot enter the cells and builds up in the blood and urine.',
        'at:abdomen',
      ),
      s(
        'anatomy',
        'Inzulin tvoří beta buňky Langerhansových ostrůvků slinivky břišní, která leží v ohbí dvanáctníku. U psů jde většinou o nedostatek inzulinu kvůli zániku beta buněk (podobně jako diabetes 1. typu u lidí); u koček převažuje typ podobný 2. typu spojený s obezitou.',
        'Insulin is made by the beta cells of the pancreatic islets; the pancreas lies in the loop of the duodenum. In dogs it is mostly insulin deficiency from loss of beta cells (similar to human type 1 diabetes); in cats a type resembling type 2, linked to obesity, predominates.',
      ),
      s(
        'who',
        'Středně staří a starší psi, častěji feny, a plemena jako samojed, miniaturní knírač, pudl. U koček hlavně starší obézní kocouři.',
        'Middle-aged and older dogs, more often females, and breeds such as the Samoyed, miniature schnauzer and poodle. In cats mainly older overweight males.',
      ),
      s(
        'signs',
        'Popisuje se velká žízeň a časté močení, velký hlad a přesto hubnutí. U psů se často během prvního roku vyvine šedý zákal; kočky mohou začít došlapovat na celé chodidlo pánevních končetin (diabetická neuropatie).',
        'Owners describe great thirst and frequent urination, a big appetite yet weight loss. Dogs often develop cataracts within the first year; cats may start to walk on the whole sole of the hind feet (diabetic neuropathy).',
      ),
      s(
        'movement',
        'Pohyb mění spotřebu glukózy, proto má diabetický pes mít stálý denní režim zátěže, který plánuje veterinární lékař. Fyzioterapeut by měl o diabetu vědět a znát projevy nízké hladiny cukru (slabost, třes, zmatenost).',
        'Exercise changes glucose use, so a diabetic dog should have a steady daily exercise routine planned with the veterinarian. A physiotherapist should know about the diabetes and recognise signs of low blood sugar (weakness, trembling, confusion).',
      ),
      s(
        'outlook',
        'U psů je onemocnění celoživotní. U koček může štíhlá postava a včasná péče vést k ústupu nemoci.',
        'In dogs the disease is lifelong. In cats a lean figure and early care can lead to remission.',
      ),
    ],
    reading: [
      'Beam S, Correa MT, Davidson MG (1999) A retrospective-cohort study on the development of cataracts in dogs with diabetes mellitus: 200 cases. Veterinary Ophthalmology 2: 169-172.',
      ETTINGER,
    ],
  },
  {
    id: 'sarcopenia',
    system: 'ageing',
    name: b('Sarkopenie', 'Sarcopenia'),
    sim: 'ageing',
    parts: [
      'm_longissimus_lumborum_L',
      'm_biceps_femoris_L',
      'm_gluteus_medius_L',
    ],
    images: ['senior-dog'],
    article: [
      s(
        'what',
        'Sarkopenie je úbytek svalové hmoty a síly spojený se stárnutím, který není způsoben nemocí. Od kachexie se liší tím, že kachexie vzniká kvůli onemocnění, například srdce nebo nádoru.',
        'Sarcopenia is the loss of muscle mass and strength that comes with ageing and is not caused by disease. It differs from cachexia, which is caused by a disease such as heart failure or cancer.',
        'ageing',
      ),
      s(
        'anatomy',
        'Ubývají hlavně svalová vlákna typu II a zhoršuje se nervosvalové řízení. U psa je úbytek nejdřív patrný nad bederními epaxiálními svaly (m. longissimus), na zádi a stehnech a nad lopatkou. Hodnotí se skórem svalové kondice (MCS) pohmatem.',
        'Mainly type II muscle fibres are lost and neuromuscular control declines. In the dog the loss shows first over the lumbar epaxial muscles (longissimus), the croup and thighs and over the scapula. It is assessed by palpation with the muscle condition score (MCS).',
      ),
      s(
        'who',
        'Starší psi a kočky; u velkých plemen dříve. Úbytek svalů může být přítomen i u psa s normální váhou nebo nadváhou, protože tuk ho zakryje.',
        'Older dogs and cats; earlier in large breeds. Muscle loss can be present in a dog of normal or high weight, because fat hides it.',
      ),
      s(
        'signs',
        'Hmatné trnové výběžky obratlů a hrany pánve, slabost při vstávání a do schodů, kratší procházky a horší rovnováha. Majitelé to často přičítají stáří.',
        'Palpable spinous processes and pelvic bones, weakness when rising or on stairs, shorter walks and poorer balance. Owners often put it down to old age.',
      ),
      s(
        'movement',
        'Sval reaguje na zátěž v každém věku. Pravidelný přiměřený pohyb, cvičení síly a rovnováhy a dobrá výživa (bílkoviny podle doporučení veterinárního týmu) zpomalují úbytek. Fyzioterapie sleduje svalovou kondici a přizpůsobuje cvičení dalším onemocněním seniora.',
        "Muscle responds to load at any age. Regular, appropriate exercise, strength and balance work and good nutrition (protein as advised by the veterinary team) slow the loss. Physiotherapy follows muscle condition and adapts exercise to the senior's other diseases.",
      ),
      s(
        'outlook',
        'Úbytek svalů snižuje samostatnost a kvalitu života a zvyšuje riziko pádů. Sledování svalové kondice by mělo být součástí každé kontroly seniora.',
        'Muscle loss reduces independence and quality of life and increases the risk of falls. Muscle condition should be checked at every senior visit.',
      ),
    ],
    reading: [
      'Freeman LM (2012) Cachexia and sarcopenia: emerging syndromes of importance in dogs and cats. JVIM 26: 3-17.',
      'Creevy KE et al. (2019) 2019 AAHA Canine Life Stage Guidelines. JAAHA 55: 267-290.',
      REHAB,
    ],
  },
  {
    id: 'cognitive-dysfunction',
    system: 'ageing',
    name: b('Kognitivní dysfunkce', 'Canine cognitive dysfunction'),
    parts: ['brain_lobe_frontal_L', 'brain_lobe_temporal_L'],
    images: [],
    article: [
      s(
        'what',
        'Kognitivní dysfunkce je postupné zhoršování mozkových funkcí stárnoucího psa nebo kočky, podobné Alzheimerově nemoci u lidí. Mění chování, orientaci a spánek.',
        "Cognitive dysfunction is a gradual decline of brain function in an ageing dog or cat, similar to Alzheimer's disease in people. It changes behaviour, orientation and sleep.",
        'at:head',
      ),
      s(
        'anatomy',
        'V mozku se ukládá beta-amyloid, ubývají nervové buňky, zvláště v čelní kůře a hipokampu, a mozek se zmenšuje. Klesá i prokrvení a přibývá oxidačního poškození.',
        'Beta-amyloid is deposited in the brain, nerve cells are lost, especially in the frontal cortex and hippocampus, and the brain shrinks. Blood flow falls and oxidative damage increases.',
      ),
      s(
        'who',
        'Starší psi a kočky; výskyt rychle roste s věkem. V jedné studii mělo příznaky asi 28 % psů ve věku 11-12 let a asi 68 % psů ve věku 15-16 let.',
        'Older dogs and cats; it rises steeply with age. In one study about 28% of dogs aged 11-12 and about 68% of dogs aged 15-16 had signs.',
      ),
      s(
        'signs',
        'Změny se shrnují zkratkou DISHAA: dezorientace (bloudění, uvíznutí v rohu), změny sociálního chování, poruchy spánku a bdění (noční neklid), znečišťování v bytě, změny aktivity a úzkost. Podobné projevy mohou mít i bolest, slepota nebo hluchota, proto je potřeba veterinární vyšetření.',
        'Changes are summarised as DISHAA: disorientation (wandering, getting stuck in corners), changes in social interaction, sleep-wake disturbances (night restlessness), house soiling, activity changes and anxiety. Pain, blindness or deafness can look similar, so a veterinary examination is needed.',
      ),
      s(
        'movement',
        'Pravidelný pohyb, nové podněty, hry s pamlsky a jednoduchý trénink podporují mozek. Při fyzioterapii pomáhá stálý režim, klidné prostředí, krátké lekce a trpělivost, protože pes se může snadno zmást.',
        'Regular exercise, new experiences, food puzzles and simple training support the brain. In physiotherapy a steady routine, a calm setting, short sessions and patience help, as the dog can easily become confused.',
      ),
      s(
        'outlook',
        'Onemocnění postupuje, ale jeho průběh lze ovlivnit stimulací, prostředím a péčí veterinárního lékaře. Včasné rozpoznání pomáhá zachovat kvalitu života.',
        'The disease progresses, but its course can be influenced by stimulation, the environment and veterinary care. Early recognition helps maintain quality of life.',
      ),
    ],
    reading: [
      'Neilson JC et al. (2001) Prevalence of behavioral changes associated with age-related cognitive impairment in dogs. JAVMA 218: 1787-1791.',
      'Landsberg GM, Nichol J, Araujo JA (2012) Cognitive dysfunction syndrome: a disease of canine and feline brain aging. Vet Clin North Am Small Anim Pract 42: 749-768.',
    ],
  },
  {
    id: 'ckd',
    system: 'ageing',
    name: b('Chronické onemocnění ledvin', 'Chronic kidney disease'),
    parts: ['organ_kidney_L', 'organ_kidney_R', 'organ_bladder'],
    images: [],
    article: [
      s(
        'what',
        'Chronické onemocnění ledvin je trvalá, postupná ztráta funkčních ledvinových jednotek (nefronů). Ledviny pak hůř odstraňují odpadní látky a hůř udržují vodu, minerály a krevní tlak.',
        'Chronic kidney disease is a permanent, gradual loss of working kidney units (nephrons). The kidneys then clear waste less well and are less able to hold water, minerals and blood pressure in balance.',
        'at:kidney',
      ),
      s(
        'anatomy',
        'Ledviny leží dorzálně v dutině břišní pod bederními obratli, pravá kraniálněji než levá. Zbývající nefrony dlouho kompenzují ztrátu, proto se příznaky objeví, až když je zničena většina tkáně. Ledviny také tvoří erytropoetin, takže při selhání vzniká chudokrevnost.',
        'The kidneys lie dorsally in the abdomen beneath the lumbar vertebrae, the right one more cranial than the left. The remaining nephrons compensate for a long time, so signs appear only when most tissue is lost. The kidneys also make erythropoietin, so failure leads to anaemia.',
      ),
      s(
        'who',
        'Starší psi a zvláště starší kočky, u kterých patří k nejčastějším onemocněním. Některá plemena mají vrozené vady ledvin.',
        'Older dogs and especially older cats, in which it is one of the most common diseases. Some breeds have inherited kidney disorders.',
      ),
      s(
        'signs',
        'Popisuje se větší žízeň a močení, hubnutí a úbytek svalů, horší chuť k jídlu, zvracení, zápach z tlamy, matná srst a únava. Stadia IRIS 1-4 popisují závažnost podle krevních testů.',
        'Owners describe more thirst and urination, weight and muscle loss, a poorer appetite, vomiting, bad breath, a dull coat and tiredness. IRIS stages 1-4 describe severity from blood tests.',
      ),
      s(
        'movement',
        'Úbytek svalů a chudokrevnost snižují sílu a vytrvalost. Při cvičení je důležitá dostupnost vody a přiměřená zátěž; zvířata s pokročilým onemocněním se snadno unaví.',
        'Muscle loss and anaemia reduce strength and stamina. During exercise access to water and suitable load matter; animals with advanced disease tire easily.',
      ),
      s(
        'outlook',
        'Ztracené nefrony se neobnoví, ale postup lze zpomalit péčí veterinárního lékaře. Pravidelné krevní testy u seniorů pomáhají zachytit onemocnění dřív.',
        'Lost nephrons do not regrow, but progression can be slowed with veterinary care. Regular blood tests in seniors help detect it earlier.',
      ),
    ],
    reading: [
      'International Renal Interest Society (IRIS): Staging of CKD (iris-kidney.com).',
      ETTINGER,
    ],
  },
  {
    id: 'wounds-scars',
    system: 'skin',
    name: b('Rány a jizvy', 'Wounds and scars'),
    parts: ['skin'],
    images: [],
    article: [
      s(
        'what',
        'Rána je přerušení kůže a tkání pod ní; jizva je vazivová tkáň, kterou tělo ránu uzavře. Jizva je méně pružná a pevná než původní kůže.',
        'A wound is a break in the skin and the tissues beneath; a scar is the fibrous tissue the body closes it with. A scar is less elastic and less strong than the original skin.',
        'skin-scar',
      ),
      s(
        'anatomy',
        'Kůže má pokožku (epidermis), škáru (dermis) s kolagenem a podkoží s tukem, pod nímž leží hluboká fascie a svaly. Hojení má fáze zastavení krvácení, zánětu, proliferace (granulační tkáň, nová kůže) a dlouhé přestavby, během které jizva zraje a mění pevnost.',
        'Skin has an epidermis, a dermis rich in collagen and a fatty subcutis, beneath which lie the deep fascia and muscles. Healing runs through haemostasis, inflammation, proliferation (granulation tissue, new skin) and a long remodelling phase in which the scar matures and changes strength.',
      ),
      s(
        'who',
        'Všechna zvířata po úrazech, kousnutích a operacích. Hojení zpomaluje infekce, pohyb rány, špatné prokrvení, vysoký věk, kortikoidy a celková onemocnění, jako je diabetes nebo Cushingův syndrom.',
        "All animals after injuries, bites and surgery. Healing is slowed by infection, movement of the wound, poor blood supply, old age, corticosteroids and systemic disease such as diabetes or Cushing's syndrome.",
      ),
      s(
        'signs',
        'Čerstvá jizva je zarudlá a vyvýšená, zralá jizva bledá a plošší. Jizva může přirůst ke spodním vrstvám, takže se kůže nad ní neposouvá. Otok, zápach, výtok nebo bolest rány patří k veterinárnímu lékaři.',
        'A fresh scar is red and raised, a mature scar pale and flatter. A scar can adhere to deeper layers so the skin above it does not glide. Swelling, smell, discharge or pain in a wound need a veterinarian.',
      ),
      s(
        'movement',
        'Přirostlá jizva přes kloub nebo sval může omezit rozsah pohybu a klouzání tkání. Práce s jizvou ve fyzioterapii začíná až po zhojení rány se souhlasem veterinárního lékaře; podrobněji v tématu o jizvách v kapitole Další studium.',
        "An adherent scar across a joint or muscle can limit range of motion and tissue gliding. Scar work in physiotherapy starts only after the wound has healed and with the veterinarian's agreement; see the scars topic in Further study for more.",
      ),
      s(
        'outlook',
        'Jizva zraje mnoho měsíců. I zralá jizva dosáhne jen asi 70-80 % pevnosti původní kůže.',
        'A scar matures over many months. Even a mature scar reaches only about 70-80% of the strength of the original skin.',
      ),
    ],
    reading: [
      'Hosgood G (2006) Stages of wound healing and their clinical relevance. Vet Clin North Am Small Anim Pract 36: 667-685.',
      REHAB,
    ],
  },
  {
    id: 'lick-granuloma',
    system: 'skin',
    name: b('Akrální lízací dermatitida', 'Acral lick dermatitis'),
    parts: ['Carpal_L', 'Os_metacarpale_III_L'],
    images: [],
    article: [
      s(
        'what',
        'Akrální lízací dermatitida (lízací granulom) je tuhé, často zanícené ložisko na končetině, které vzniká dlouhodobým olizováním stejného místa.',
        'Acral lick dermatitis (lick granuloma) is a firm, often infected lesion on a limb caused by licking the same spot for a long time.',
        'skin-scar',
      ),
      s(
        'anatomy',
        'Typicky na kraniální straně zápěstí a metakarpu nebo na hleznu. Olizování ztlušťuje kůži, ničí chlupové folikuly a v hloubce často vzniká bakteriální infekce.',
        'Typically on the cranial side of the carpus and metacarpus or on the hock. Licking thickens the skin, destroys hair follicles and a deep bacterial infection often develops.',
      ),
      s(
        'who',
        'Velká aktivní plemena (labradorský retrívr, dobrman, německý ovčák, dogy). Příčinou může být alergie, infekce, bolest kloubu nebo nervu pod ložiskem, ale i nuda a úzkost.',
        'Large active breeds (Labrador retriever, Dobermann, German shepherd, Great Dane). Causes include allergy, infection, pain in a joint or nerve beneath the lesion, and boredom and anxiety.',
      ),
      s(
        'signs',
        'Oválné, lysé, zesílené ložisko s lesklým nebo vředovitým povrchem, které pes opakovaně olizuje.',
        'An oval, hairless, thickened lesion with a shiny or ulcerated surface that the dog licks again and again.',
      ),
      s(
        'movement',
        'Pro fyzioterapeuta je zajímavé, že pod ložiskem může být bolestivý kloub, například osteoartróza zápěstí, nebo dřívější poranění. Dostatek pohybu a duševní zaměstnání snižují nudu jako spouštěč.',
        'For a physiotherapist it is worth knowing that a painful joint, such as carpal osteoarthritis, or an old injury may lie beneath the lesion. Enough exercise and mental occupation reduce boredom as a trigger.',
      ),
      s(
        'outlook',
        'Bez odstranění příčiny se ložisko často vrací. Řešení určuje veterinární lékař.',
        'Unless the cause is found the lesion often comes back. The veterinarian decides on management.',
      ),
    ],
    reading: [
      "Miller WH, Griffin CE, Campbell KL: Muller and Kirk's Small Animal Dermatology, 7th ed. Elsevier.",
    ],
  },
  {
    id: 'osteosarcoma',
    system: 'onco',
    name: b('Osteosarkom', 'Osteosarcoma'),
    parts: [
      'Radius_L',
      'humerus_L',
      'gp_radius_distal_L',
      'gp_humerus_proximal_L',
    ],
    images: ['osteosarcoma'],
    article: [
      s(
        'what',
        'Osteosarkom je nejčastější primární zhoubný nádor kostí psů. Ničí a zároveň nepravidelně tvoří kost a velmi často zakládá metastázy, hlavně do plic.',
        'Osteosarcoma is the most common primary malignant bone tumour of dogs. It destroys bone while forming irregular new bone, and very often spreads, mainly to the lungs.',
        'at:forearm+shoulder',
      ),
      s(
        'anatomy',
        'Vzniká hlavně v metafýzách dlouhých kostí. U hrudní končetiny nejčastěji v distálním radiu a proximálním humeru, u pánevní v distálním femuru a proximální tibii; platí poučka "dál od lokte, blíž ke kolenu". Oslabená kost se může zlomit (patologická zlomenina).',
        'It arises mainly in the metaphyses of long bones. In the forelimb most often the distal radius and proximal humerus, in the hind limb the distal femur and proximal tibia; the rule is "away from the elbow, toward the knee". The weakened bone can break (a pathological fracture).',
      ),
      s(
        'who',
        'Velká a obří plemena (rotvajler, doga, irský vlkodav, chrt, novofundlanďan), většinou ve středním a vyšším věku, s menším vrcholem u mladých psů kolem 18-24 měsíců.',
        'Large and giant breeds (Rottweiler, Great Dane, Irish wolfhound, greyhound, Newfoundland), mostly in middle and older age, with a smaller peak in young dogs at about 18-24 months.',
      ),
      s(
        'signs',
        'Popisuje se kulhání, které se zhoršuje, tuhý bolestivý otok na kosti v typickém místě a někdy náhlé nezatěžování při zlomenině. U velkého staršího psa s kulháním a otokem kosti je vždy potřeba veterinární vyšetření.',
        'Owners describe a lameness that gets worse, a firm painful swelling on the bone at a typical site and sometimes sudden non-weight-bearing from a fracture. A large older dog with lameness and a bone swelling always needs a veterinary examination.',
      ),
      s(
        'movement',
        'Kost postižená nádorem se snadno zlomí, proto se na ni nesmí působit silou (hluboká masáž, manipulace, protahování). Fyzioterapeut, který nahmatá bolestivý otok kosti, má psa odeslat k veterinárnímu lékaři.',
        'Bone affected by the tumour breaks easily, so no force should be applied to it (deep massage, manipulation, stretching). A physiotherapist who feels a painful bone swelling should refer the dog to a veterinarian.',
      ),
      s(
        'outlook',
        'Prognóza je vážná kvůli časnému šíření nádoru. Péči a její cíle určuje veterinární onkolog s majitelem.',
        'The outlook is serious because the tumour spreads early. Care and its goals are decided by a veterinary oncologist with the owner.',
      ),
    ],
    reading: [
      'Simpson S et al. (2017) Comparative review of human and canine osteosarcoma: morphology, epidemiology, prognosis, treatment and genetics. Acta Veterinaria Scandinavica 59: 71.',
      "Withrow SJ, Vail DM, Page RL (eds) Withrow and MacEwen's Small Animal Clinical Oncology, 6th ed. Elsevier.",
    ],
  },
  {
    id: 'lipoma',
    system: 'onco',
    name: b('Lipom', 'Lipoma'),
    parts: ['skin'],
    images: [],
    article: [
      s(
        'what',
        'Lipom je nezhoubný nádor z tukové tkáně, obvykle měkká, pohyblivá boule pod kůží.',
        'A lipoma is a benign tumour of fat tissue, usually a soft, movable lump under the skin.',
        'skin-lipoma',
      ),
      s(
        'anatomy',
        'Většina lipomů leží v podkoží na hrudníku, břiše a končetinách. Infiltrativní lipomy prorůstají mezi svaly a mohou být větší a tvrdší. Velký lipom v podpaží nebo v tříslech může mechanicky omezovat pohyb končetiny.',
        'Most lipomas lie in the subcutis on the chest, abdomen and limbs. Infiltrative lipomas grow between muscles and can be larger and firmer. A large lipoma in the armpit or groin can mechanically restrict limb movement.',
      ),
      s(
        'who',
        'Starší psi, častěji s nadváhou, a plemena jako labradorský retrívr, dobrman nebo miniaturní knírač.',
        'Older dogs, more often overweight ones, and breeds such as the Labrador retriever, Dobermann and miniature schnauzer.',
      ),
      s(
        'signs',
        'Měkká, nebolestivá, pomalu rostoucí boule. Jak boule vypadá, nestačí k určení, co to je; každou novou bouli má posoudit veterinární lékař, obvykle odběrem vzorku tenkou jehlou.',
        'A soft, painless, slowly growing lump. How a lump looks is not enough to tell what it is; every new lump should be assessed by a veterinarian, usually by sampling it with a fine needle.',
      ),
      s(
        'movement',
        'Při masáži a práci s měkkými tkáněmi je vhodné boule zaznamenat, sledovat jejich velikost a nové hlásit veterinárnímu lékaři. Velký lipom může měnit postavení končetiny.',
        'During massage and soft-tissue work lumps are best recorded, their size followed and new ones reported to the veterinarian. A large lipoma can change limb posture.',
      ),
      s(
        'outlook',
        'Lipomy nezakládají metastázy, mohou ale růst. Štíhlá postava je u psů s lipomy výhodou.',
        'Lipomas do not spread, but they can grow. A lean figure is an advantage in dogs with lipomas.',
      ),
    ],
    reading: [
      "Withrow SJ, Vail DM, Page RL (eds) Withrow and MacEwen's Small Animal Clinical Oncology, 6th ed. Elsevier.",
    ],
  },
  {
    id: 'periodontal',
    system: 'dental',
    name: b('Onemocnění parodontu', 'Periodontal disease'),
    latin: 'periodontitis',
    parts: ['Jaw', 'MergedSkull'],
    images: ['periodontal'],
    article: [
      s(
        'what',
        'Onemocnění parodontu je zánět tkání, které drží zub v čelisti. Začíná zánětem dásní (gingivitida), který je vratný, a pokračuje ztrátou úponu a kosti (parodontitida), která vratná není.',
        'Periodontal disease is inflammation of the tissues that hold a tooth in the jaw. It starts as inflammation of the gums (gingivitis), which is reversible, and goes on to loss of attachment and bone (periodontitis), which is not.',
        'at:mouth',
      ),
      s(
        'anatomy',
        'Parodont tvoří dáseň, periodontální vaz, cement kořene a alveolární kost. Bakteriální plak se usazuje na zubech a mineralizuje v zubní kámen; zánět postupuje podél kořene a ničí vaz i kost. U toy plemen může úbytek kosti oslabit dolní čelist tak, že se zlomí.',
        'The periodontium is the gum, periodontal ligament, root cementum and alveolar bone. Bacterial plaque settles on the teeth and mineralises into calculus; inflammation runs down the root and destroys ligament and bone. In toy breeds bone loss can weaken the mandible until it breaks.',
      ),
      s(
        'who',
        'Patří k nejčastějším onemocněním psů a koček; s věkem přibývá a nejhůře postihuje malá a toy plemena a brachycefalická plemena s natěsnanými zuby.',
        'One of the most common diseases of dogs and cats; it increases with age and is worst in small and toy breeds and in brachycephalic breeds with crowded teeth.',
      ),
      s(
        'signs',
        'Zápach z tlamy, zarudlé dásně, zubní kámen, krvácení dásní, viklající se zuby, žvýkání po jedné straně a hrabání tlapkou u tlamy. Mnoho zvířat bolest nedává najevo.',
        'Bad breath, red gums, calculus, bleeding gums, loose teeth, chewing on one side and pawing at the mouth. Many animals do not show the pain.',
      ),
      s(
        'movement',
        'Bolest v tlamě může měnit chování, chuť k práci s pamlsky a nošení hraček. Při práci s hlavou a krkem je vhodné na bolest zubů myslet.',
        'Mouth pain can change behaviour, interest in food rewards and carrying toys. It is worth keeping dental pain in mind when handling the head and neck.',
      ),
      s(
        'outlook',
        'Každodenní čištění zubů je nejúčinnější domácí prevence. Hodnocení a péči v celkové anestezii provádí veterinární lékař; zubní záznamy používají modifikovaný Triadanův systém.',
        'Daily tooth brushing is the most effective home prevention. Assessment and care under general anaesthesia are done by a veterinarian; dental records use the modified Triadan system.',
      ),
    ],
    reading: [
      'Bellows J et al. (2019) 2019 AAHA Dental Care Guidelines for Dogs and Cats. JAAHA 55: 49-69.',
      'Wallis C, Holcombe LJ (2020) A review of the frequency and impact of periodontal disease in dogs. Journal of Small Animal Practice 61: 529-540.',
    ],
  },
  {
    id: 'feline-oa',
    system: 'ortho',
    species: 'cat',
    name: b('Osteoartróza koček', 'Feline osteoarthritis'),
    parts: [],
    images: [],
    article: [
      s(
        'what',
        'Osteoartróza je u koček velmi častá, ale dlouho přehlížená, protože kočky bolest skrývají a málokdy viditelně kulhají.',
        'Osteoarthritis is very common in cats but long overlooked, because cats hide pain and rarely limp visibly.',
        'oa-joint',
      ),
      s(
        'anatomy',
        'Nejčastěji jsou postiženy lokty, kyčle, kolena, hlezna a páteř. Na rozdíl od psů je u koček osteoartróza častěji primární, bez zjevné vývojové vady.',
        'The elbows, hips, stifles, hocks and spine are affected most often. Unlike in dogs, feline osteoarthritis is more often primary, without an obvious developmental fault.',
      ),
      s(
        'who',
        'Starší kočky; rentgenové studie nacházejí změny u většiny koček nad 12 let. Riziko zvyšuje obezita a předchozí úraz.',
        'Older cats; radiographic studies find changes in most cats over 12. Obesity and previous injury raise the risk.',
      ),
      s(
        'signs',
        'Kočka méně skáče nebo skáče nižší, váhá před skokem, méně se čistí (rozcuchaná srst na zádech), přestává používat kočičí toaletu s vysokým okrajem, je podrážděná při hlazení a víc spí.',
        'The cat jumps less or lower, hesitates before jumping, grooms less (matted fur on the back), stops using a high-sided litter tray, is irritable when stroked and sleeps more.',
      ),
      s(
        'movement',
        'Kočky dobře reagují na úpravu prostředí (schůdky, nízké toalety, teplá místa) a krátké hravé aktivity. Fyzioterapie u koček pracuje s krátkými lekcemi a hrou, protože kočky špatně snášejí nucené cvičení.',
        'Cats respond well to changes at home (steps, low litter trays, warm resting places) and short playful activity. Feline physiotherapy uses short sessions and play, as cats tolerate forced exercise poorly.',
      ),
      s(
        'outlook',
        'Onemocnění je trvalé. Dotazníky pro majitele pomáhají změny v chování zachytit; péči o bolest určuje veterinární lékař.',
        'The condition is permanent. Owner questionnaires help pick up behaviour changes; pain management is decided by the veterinarian.',
      ),
    ],
    reading: [
      'Lascelles BDX et al. (2010) Cross-sectional study of the prevalence of radiographic degenerative joint disease in domesticated cats. Veterinary Surgery 39: 535-544.',
      'Bennett D, Zainal Ariffin SM, Johnston P (2012) Osteoarthritis in the cat: 1. How common is it and how easy to recognise? Journal of Feline Medicine and Surgery 14: 65-75.',
    ],
  },
  {
    id: 'feline-hcm',
    system: 'cardio',
    species: 'cat',
    name: b(
      'Hypertrofická kardiomyopatie koček',
      'Feline hypertrophic cardiomyopathy',
    ),
    parts: [],
    images: [],
    article: [
      s(
        'what',
        'Hypertrofická kardiomyopatie (HCM) je nejčastější onemocnění srdce koček. Stěna levé komory ztlušťuje, komora ztuhne a hůř se plní krví.',
        'Hypertrophic cardiomyopathy (HCM) is the most common heart disease of cats. The wall of the left ventricle thickens, the ventricle stiffens and fills poorly.',
        'heart-walls',
      ),
      s(
        'anatomy',
        'Ztluštělá svalovina zmenšuje dutinu komory a zhoršuje plnění v diastole. Tlak se přenáší do levé síně, která se zvětší. Ve zvětšené síni se může tvořit krevní sraženina, která se uvolní a ucpe aortu v místě jejího rozdělení k pánevním končetinám.',
        'The thickened muscle shrinks the ventricular cavity and impairs filling in diastole. Pressure passes back to the left atrium, which enlarges. A clot can form in the enlarged atrium, break away and block the aorta where it divides for the hind limbs.',
      ),
      s(
        'who',
        'Kočky všech plemen, častěji kocouři; u mainských mývalích a ragdollů je známá mutace genu MYBPC3.',
        'Cats of all breeds, more often males; in Maine Coons and Ragdolls a mutation of the MYBPC3 gene is known.',
      ),
      s(
        'signs',
        'Mnoho koček je dlouho bez příznaků. Popisuje se zrychlené nebo namáhavé dýchání, dýchání s otevřenou tlamou a náhlé bolestivé ochrnutí pánevních končetin se studenými tlapkami (arteriální tromboembolie).',
        'Many cats show no signs for a long time. Owners describe fast or laboured breathing, open-mouth breathing and sudden painful paralysis of the hind limbs with cold paws (arterial thromboembolism).',
      ),
      s(
        'movement',
        'Náhlé ochrnutí pánevních končetin u kočky nemusí mít ortopedickou nebo páteřní příčinu, ale srdeční, a jde o akutní stav. Dýchání kočky s otevřenou tlamou je vždy varovný příznak.',
        'Sudden hind-limb paralysis in a cat may have a cardiac rather than orthopaedic or spinal cause and is an emergency. Open-mouth breathing in a cat is always a warning sign.',
      ),
      s(
        'outlook',
        'Průběh je velmi různý: některé kočky žijí bez potíží roky, jiné rychle dospějí do selhání. U ohrožených plemen pomáhá genetické testování a vyšetření srdce chovných zvířat.',
        'The course varies widely: some cats live for years without trouble, others progress quickly to failure. In at-risk breeds genetic testing and heart screening of breeding cats help.',
      ),
    ],
    reading: [
      'Luis Fuentes V et al. (2020) ACVIM consensus statement guidelines for the classification, diagnosis, and management of cardiomyopathies in cats. JVIM 34: 1062-1077.',
    ],
  },
  {
    id: 'rabbit-dental',
    system: 'dental',
    species: 'rabbit',
    name: b('Onemocnění zubů králíků', 'Rabbit dental disease'),
    parts: [],
    images: [],
    article: [
      s(
        'what',
        'Onemocnění zubů je jedním z nejčastějších problémů králíků. Zuby, které rostou celý život, se přestanou správně obrušovat, přerůstají a poškozují tlamu.',
        'Dental disease is one of the most common problems of rabbits. Teeth that grow throughout life stop wearing properly, overgrow and injure the mouth.',
        'rabbit-teeth',
      ),
      s(
        'anatomy',
        'Králičí řezáky i stoličky jsou elodontní: nemají uzavřené kořeny a rostou o několik milimetrů týdně. Normálně se obrušují dlouhým žvýkáním vlákniny. Za horními řezáky leží dva malé kolíkovité zuby. Při poruše skusu přerůstají řezáky a na stoličkách vznikají ostré hroty; kořeny mohou prorůstat do čelisti a k oku.',
        'Rabbit incisors and cheek teeth are elodont: they have open roots and grow several millimetres a week. Normally they are worn by long chewing of fibre. Behind the upper incisors sit two small peg teeth. When the bite fails the incisors overgrow and sharp spurs form on the cheek teeth; roots can grow into the jaw and toward the eye.',
      ),
      s(
        'who',
        'Zakrslá plemena a beránci s krátkou lebkou (vrozená vada skusu) a králíci krmení málo senem a hodně granulemi nebo zrním.',
        'Dwarf and lop breeds with a short skull (inherited malocclusion) and rabbits fed little hay and much pellet or grain.',
      ),
      s(
        'signs',
        'Popisuje se slinění a mokrá brada, výběrové žraní nebo odmítání potravy, hubnutí, slzení, otoky na čelisti a menší množství trusu. Králík, který nežere, je akutní stav, protože se rychle zastaví trávení.',
        'Owners describe drooling and a wet chin, picky eating or refusing food, weight loss, a runny eye, swellings on the jaw and fewer droppings. A rabbit that stops eating is an emergency, because its gut can stop quickly.',
      ),
      s(
        'movement',
        'Bolest tlamy a špatná výživa snižují aktivitu králíka. Pohyb a výběh podporují trávení a celkovou kondici.',
        "Mouth pain and poor nutrition reduce a rabbit's activity. Exercise and space to run support digestion and overall condition.",
      ),
      s(
        'outlook',
        'Základem prevence je strava s neomezeným množstvím sena; krmení probírají majitelé s veterinárním lékařem. Získané vady se často opakují a vyžadují pravidelné kontroly u veterinárního lékaře se zkušeností s králíky.',
        'The basis of prevention is a diet with unlimited hay; owners discuss feeding with their veterinarian. Acquired problems often recur and need regular checks by a veterinarian experienced with rabbits.',
      ),
    ],
    reading: [
      'Harcourt-Brown F (2002) Textbook of Rabbit Medicine. Butterworth-Heinemann.',
    ],
  },
];
