import { ClassData } from '../types';

export const ch2class4: ClassData = {
  id: 'ch2-class4',
  classNumber: 4,
  title: 'Other Cases, Past Participles & Exercises',
  subtitle: 'Tricky endings, nouns from past participles, and practice exercises',
  lessonBlocks: [
    // 1. Other Cases Intro
    {
      id: 'other-cases-intro',
      title: 'Other Cases',
      type: 'explanation',
      content: 'There are many other endings, and each must be studied case by case.',
    },

    // 2. -ice
    {
      id: 'ending-ice',
      title: 'Ending: -ice',
      type: 'explanation',
      content:
        'Nouns ending in **-ice**, except for the feminine forms of masculine words to denote people practicing particular professions, such as **redactrice** (female editor) or **directrice** (female director), are often masculine. The French masculine nouns, in their old Latin form as neuter nouns ended in *-um*: *beneficium* (**le benefice**), *indicium* (**l\'indice**), *servitium* (**le service**), *solstitium* (**le solstice**), and *vitium* (**le vice**).',
    },
    {
      id: 'ending-ice-masc-vocab',
      title: 'Masculine Nouns in -ice',
      type: 'vocabulary',
      vocabularyItems: [
        { french: 'le benefice', english: 'benefit', pronunciation: 'luh bay-nay-FEES' },
        { french: 'le caprice', english: 'caprice', pronunciation: 'luh kah-PREES' },
        { french: 'le complice', english: 'accomplice', pronunciation: 'luh kohm-PLEES' },
        { french: 'le dentifrice', english: 'toothpaste', pronunciation: 'luh dahn-tee-FREES' },
        { french: "l'exercice", english: 'exercise', pronunciation: 'lek-zehr-SEES' },
        { french: "l'indice", english: 'clue', pronunciation: 'lan-DEES' },
        { french: 'le precipice', english: 'precipice', pronunciation: 'luh pray-see-PEES' },
        { french: 'le service', english: 'service', pronunciation: 'luh sehr-VEES' },
        { french: 'le solstice', english: 'solstice', pronunciation: 'luh sol-STEES' },
        { french: 'le vice', english: 'vice', pronunciation: 'luh vees' },
      ],
    },
    {
      id: 'ending-ice-fem-vocab',
      title: 'Feminine Nouns in -ice',
      type: 'vocabulary',
      vocabularyItems: [
        { french: "l'avarice", english: 'greed', pronunciation: 'lah-vah-REES' },
        { french: 'la cicatrice', english: 'scar', pronunciation: 'lah see-kah-TREES' },
        { french: "l'epice", english: 'spice', pronunciation: 'lay-PEES' },
        { french: 'la malice', english: 'malice, mischievousness', pronunciation: 'lah mah-LEES' },
      ],
    },
    {
      id: 'ending-ice-examples',
      title: 'Ending: -ice -- Examples',
      type: 'examples',
      examples: [
        {
          french: 'La police a arrete le complice du meurtrier.',
          english: "The police arrested the murderer's accomplice.",
          pronunciation: 'lah poh-LEES ah ah-ray-TAY luh kohm-PLEES doo muhr-TRYAY',
        },
        {
          french: 'Pourriez-vous me rendre un service?',
          english: 'Could you do me a favor?',
          pronunciation: 'poo-ree-AY voo muh RAHN-druh uhn sehr-VEES',
        },
      ],
    },

    // 3. -aire, -oire
    {
      id: 'ending-aire',
      title: 'Endings: -aire, -oire',
      type: 'explanation',
      content:
        'We could try to make a rule for **-aire** and **-oire** being masculine. However, we cannot avoid the many androgynous words, such as **le/la stagiaire** (intern).',
    },
    {
      id: 'ending-aire-masc-vocab',
      title: 'Masculine Nouns in -aire, -oire',
      type: 'vocabulary',
      vocabularyItems: [
        { french: "l'anniversaire", english: 'birthday', pronunciation: 'lah-nee-vehr-SEHR' },
        { french: 'le dictionnaire', english: 'dictionary', pronunciation: 'luh deek-syoh-NEHR' },
        { french: 'le formulaire', english: 'form', pronunciation: 'luh for-moo-LEHR' },
        {
          french: "l'interrogatoire",
          english: 'questioning, cross-examination',
          pronunciation: 'lan-tay-roh-gah-TWAHR',
        },
        { french: 'le laboratoire', english: 'laboratory', pronunciation: 'luh lah-boh-rah-TWAHR' },
        {
          french: 'le memoire',
          english: 'thesis, dissertation',
          pronunciation: 'luh may-MWAHR',
        },
      ],
    },
    {
      id: 'ending-aire-fem-vocab',
      title: 'Feminine Nouns in -aire, -oire',
      type: 'vocabulary',
      vocabularyItems: [
        { french: "l'affaire", english: 'business, issue', pronunciation: 'lah-FEHR' },
        { french: 'la baignoire', english: 'bathtub', pronunciation: 'lah bay-NWAHR' },
        { french: 'la bouilloire', english: 'kettle', pronunciation: 'lah boo-YWAHR' },
        { french: 'la foire', english: 'fair', pronunciation: 'lah fwahr' },
        { french: 'la grammaire', english: 'grammar', pronunciation: 'lah grah-MEHR' },
        { french: 'la memoire', english: 'memory', pronunciation: 'lah may-MWAHR' },
        {
          french: 'la moustiquaire',
          english: 'mosquito screen',
          pronunciation: 'lah moos-tee-KEHR',
        },
        { french: 'la victoire', english: 'victory', pronunciation: 'lah veek-TWAHR' },
      ],
    },
    {
      id: 'ending-aire-rhyme',
      title: 'Endings: -aire, -oire -- Examples',
      type: 'examples',
      examples: [
        {
          french:
            "Le stagiaire, fatigue d'ecrire son memoire le jour de son anniversaire, a pris un bain dans sa baignoire avant d'aller a la foire artisanale.",
          english:
            'Tired of working on his thesis on his birthday, the intern took a bath in his tub and went to the arts and crafts fair.',
          pronunciation:
            "luh stah-ZHYEHR fah-tee-GAY day-KREER sohn may-MWAHR luh zhoor duh sohn ah-nee-vehr-SEHR",
        },
        {
          french: "Quel interrogatoire! Ca a dure plus d'une semaine!",
          english: 'What a cross-examination! It lasted more than a week!',
          pronunciation: 'kel an-tay-roh-gah-TWAHR sah ah doo-RAY ploo doon suh-MEN',
        },
        {
          french: "Remplissez d'abord le formulaire!",
          english: 'Fill in the form first!',
          pronunciation: 'rahm-plee-SAY dah-BOR luh for-moo-LEHR',
        },
      ],
    },

    // 4. -oi, -ois, -oix
    {
      id: 'ending-oi',
      title: 'Endings: -oi, -ois, -oix',
      type: 'explanation',
      content:
        'The only feminine nouns ending in **-oi**, **-ois**, and **-oix** are:',
    },
    {
      id: 'ending-oi-vocab',
      title: 'Feminine Nouns in -oi, -ois, -oix',
      type: 'vocabulary',
      vocabularyItems: [
        { french: 'la croix', english: 'cross', pronunciation: 'lah krwah' },
        { french: 'la foi', english: 'faith', pronunciation: 'lah fwah' },
        { french: 'la loi', english: 'law', pronunciation: 'lah lwah' },
        { french: 'la noix', english: 'nut', pronunciation: 'lah nwah' },
        { french: 'la paroi', english: 'wall, partition', pronunciation: 'lah pah-RWAH' },
        { french: 'la voix', english: 'voice', pronunciation: 'lah vwah' },
      ],
    },
    {
      id: 'ending-oi-examples',
      title: 'Endings: -oi, -ois, -oix -- Examples',
      type: 'examples',
      examples: [
        {
          french: 'Elles parlaient a voix basse.',
          english: 'They were talking in low voices.',
          pronunciation: 'el par-LAY ah vwah bahs',
        },
        {
          french: "C'est la loi de la jungle.",
          english: "It's the law of the jungle.",
          pronunciation: 'say lah lwah duh lah zhohngl',
        },
      ],
    },

    // 5. -f, -aim
    {
      id: 'ending-f',
      title: 'Endings: -f, -aim',
      type: 'explanation',
      content: 'The only feminine nouns ending in **-f** and **-aim** are:',
    },
    {
      id: 'ending-f-vocab',
      title: 'Feminine Nouns in -f, -aim',
      type: 'vocabulary',
      vocabularyItems: [
        { french: 'la clef (ou la cle)', english: 'key', pronunciation: 'lah klay' },
        { french: 'la faim', english: 'hunger', pronunciation: 'lah fan' },
        { french: 'la nef', english: 'nave', pronunciation: 'lah nef' },
        { french: 'la soif', english: 'thirst', pronunciation: 'lah swahf' },
      ],
    },
    {
      id: 'ending-f-examples',
      title: 'Endings: -f, -aim -- Examples',
      type: 'examples',
      examples: [
        {
          french: 'La faim dans le monde empire chaque jour.',
          english: 'World hunger gets worse every day.',
          pronunciation: 'lah fan dahn luh mohnd ahm-PEER shahk zhoor',
        },
        {
          french: 'Ou as-tu mis la cle du coffre-fort?',
          english: 'Where did you put the key of the safe?',
          pronunciation: 'oo ah-too mee lah klay doo koh-fruh-FOR',
        },
      ],
    },

    // 6. -ole, -ôle, -ule
    {
      id: 'ending-ole',
      title: 'Endings: -ole, -ôle, -ule',
      type: 'explanation',
      content:
        "Nouns ending in **-ole**, **-ôle**, or **-ule** seem willing to go either way. While Latin may provide some guidance, there is no foolproof method. Nevertheless, it helps to know that *symbolus* -- **le symbole** (symbol) -- is masculine in Latin and *crepusculum* -- **le crepuscule** (dusk) -- is neuter, while *schola* -- **l'ecole** (school) -- is feminine.",
    },
    {
      id: 'ending-ole-masc-vocab',
      title: 'Masculine Nouns in -ole or -ôle',
      type: 'vocabulary',
      vocabularyItems: [
        { french: 'le controle', english: 'control', pronunciation: 'luh kohn-TROHL' },
        { french: 'le monopole', english: 'monopoly', pronunciation: 'luh moh-noh-POL' },
        { french: 'le pactole', english: 'fortune, gold mine', pronunciation: 'luh pak-TOL' },
        { french: 'le pole', english: 'pole', pronunciation: 'luh pohl' },
        { french: 'le protocole', english: 'protocol', pronunciation: 'luh proh-toh-KOL' },
        { french: 'le symbole', english: 'symbol', pronunciation: 'luh sam-BOL' },
      ],
    },
    {
      id: 'ending-ole-fem-vocab',
      title: 'Feminine Nouns in -ole or -ôle',
      type: 'vocabulary',
      vocabularyItems: [
        { french: "l'Acropole", english: 'Acropolis', pronunciation: 'lah-kroh-POL' },
        { french: 'la banderole', english: 'banner', pronunciation: 'lah bahn-droh-OL' },
        { french: 'la casserole', english: 'pan', pronunciation: 'lah kah-suh-ROL' },
        { french: 'la console', english: 'console', pronunciation: 'lah kohn-SOL' },
        { french: "l'ecole", english: 'school', pronunciation: 'lay-KOL' },
        { french: 'la gondole', english: 'gondola', pronunciation: 'lah gohn-DOL' },
        { french: "l'idole", english: 'idol', pronunciation: 'lee-DOL' },
        { french: 'la necropole', english: 'necropolis', pronunciation: 'lah nay-kroh-POL' },
        { french: 'la parole', english: 'speech', pronunciation: 'lah pah-ROL' },
      ],
    },
    {
      id: 'ending-ule-masc-vocab',
      title: 'Masculine Nouns in -ule',
      type: 'vocabulary',
      vocabularyItems: [
        { french: 'le crepuscule', english: 'dusk', pronunciation: 'luh kray-poos-KOOL' },
        { french: "l'emule", english: 'emulator', pronunciation: 'lay-MOOL' },
        { french: 'le funambule', english: 'tightrope walker', pronunciation: 'luh foo-nahm-BOOL' },
        { french: 'le preambule', english: 'preamble', pronunciation: 'luh pray-ahm-BOOL' },
        {
          french: 'le ridicule',
          english: 'absurdity, ridiculousness',
          pronunciation: 'luh ree-dee-KOOL',
        },
        { french: 'le scrupule', english: 'scruple', pronunciation: 'luh skroo-POOL' },
        { french: 'le vehicule', english: 'vehicle', pronunciation: 'luh vay-ee-KOOL' },
        { french: 'le vestibule', english: 'hall, lobby', pronunciation: 'luh ves-tee-BOOL' },
      ],
    },
    {
      id: 'ending-ule-fem-vocab',
      title: 'Feminine Nouns in -ule',
      type: 'vocabulary',
      vocabularyItems: [
        { french: 'la canicule', english: 'heat wave', pronunciation: 'lah kah-nee-KOOL' },
        { french: 'la cellule', english: 'cell', pronunciation: 'lah say-LOOL' },
        { french: 'la formule', english: 'formula', pronunciation: 'lah for-MOOL' },
        { french: 'la libellule', english: 'dragonfly', pronunciation: 'lah lee-beh-LOOL' },
        {
          french: 'la majuscule',
          english: 'upper case, capital',
          pronunciation: 'lah mah-zhoos-KOOL',
        },
        { french: 'la mule', english: 'mule', pronunciation: 'lah mool' },
        {
          french: 'la pellicule',
          english: 'film, dandruff',
          pronunciation: 'lah pay-lee-KOOL',
        },
        { french: 'la peninsule', english: 'peninsula', pronunciation: 'lah pay-nan-SOOL' },
        { french: 'la pilule', english: 'pill', pronunciation: 'lah pee-LOOL' },
        { french: 'la spatule', english: 'spatula', pronunciation: 'lah spah-TOOL' },
        { french: 'la tentacule', english: 'tentacle', pronunciation: 'lah tahn-tah-KOOL' },
      ],
    },
    {
      id: 'ending-ole-examples',
      title: 'Endings: -ole, -ôle, -ule -- Examples',
      type: 'examples',
      examples: [
        {
          french: 'Ils ont fait le tour de Venise dans une gondole bleu nuit.',
          english: 'They toured Venice in a midnight blue gondola.',
          pronunciation:
            'eel-zohn fay luh toor duh vuh-NEEZ dahn zoon gohn-DOL bluh nwee',
        },
        {
          french: "Une libellule voletait au-dessus d'un champ de mais.",
          english: 'A dragonfly was fluttering over a cornfield.',
          pronunciation:
            'oon lee-beh-LOOL voh-lay-TAY oh-duh-SOO duhn shahn duh mah-EES',
        },
      ],
    },

    // 7. -iste, -que
    {
      id: 'ending-iste',
      title: 'Endings: -iste, -que',
      type: 'explanation',
      content:
        'Nouns ending in **-iste** and **-que** that refer to persons can be either masculine or feminine.',
    },
    {
      id: 'ending-iste-person-vocab',
      title: 'Person Nouns in -iste, -que (Masculine or Feminine)',
      type: 'vocabulary',
      vocabularyItems: [
        {
          french: 'le/la paysagiste',
          english: 'landscape artist',
          pronunciation: 'luh/lah pay-ee-zah-ZHEEST',
        },
        {
          french: 'le/la scenariste',
          english: 'scriptwriter',
          pronunciation: 'luh/lah say-nah-REEST',
        },
        {
          french: 'le/la scientifique',
          english: 'scientist',
          pronunciation: 'luh/lah syahn-tee-FEEK',
        },
        {
          french: 'le/la specialiste',
          english: 'specialist',
          pronunciation: 'luh/lah spay-syah-LEEST',
        },
        {
          french: 'le/la violoniste',
          english: 'violinist',
          pronunciation: 'luh/lah vyoh-loh-NEEST',
        },
      ],
    },
    {
      id: 'ending-iste-other-vocab',
      title: 'Other Nouns in -iste (Feminine)',
      type: 'vocabulary',
      content: 'Other nouns ending in **-iste** are feminine.',
      vocabularyItems: [
        { french: 'la liste', english: 'list', pronunciation: 'lah leest' },
        { french: 'la piste', english: 'track, path', pronunciation: 'lah peest' },
      ],
    },
    {
      id: 'ending-iste-examples',
      title: 'Endings: -iste, -que -- Examples',
      type: 'examples',
      examples: [
        {
          french:
            "Agnes Varda est l'une des plus grandes scenaristes du cinema francais.",
          english:
            'Agnes Varda is one of the greatest scriptwriters of French cinema.',
          pronunciation:
            'ah-NYES var-DAH eh loon day ploo grahnd say-nah-REEST doo see-nay-MAH frahn-SAY',
        },
        {
          french: "Fais une liste de tout ce dont on a besoin d'acheter.",
          english: 'Make a list of everything we need to buy.',
          pronunciation:
            'fay oon leest duh too suh dohn ohn ah buh-ZWAN dahsh-TAY',
        },
      ],
    },

    // 8. Nouns Derived from Past Participles
    {
      id: 'past-participles-intro',
      title: 'Nouns Derived from Past Participles',
      type: 'explanation',
      content:
        'Nouns derived from adjectives and the masculine forms of the past participle are masculine. Nouns derived from adjectives and the feminine forms of past participles are feminine.',
    },
    {
      id: 'past-part-masc-vocab',
      title: 'Masculine Nouns from Past Participles',
      type: 'vocabulary',
      vocabularyItems: [
        { french: "l'aine", english: 'the oldest', pronunciation: 'lay-NAY' },
        { french: 'le beau', english: 'the handsome one', pronunciation: 'luh boh' },
        { french: 'le bien', english: 'good', pronunciation: 'luh byan' },
        { french: 'le detenu', english: 'prisoner', pronunciation: 'luh day-tuh-NOO' },
        { french: 'le favori', english: 'the favorite', pronunciation: 'luh fah-voh-REE' },
        { french: "l'inconnu", english: 'the unknown', pronunciation: 'lan-koh-NOO' },
        { french: 'le mal', english: 'evil', pronunciation: 'luh mal' },
        { french: 'le nu', english: 'naked', pronunciation: 'luh noo' },
        { french: 'le vecu', english: 'lived experience', pronunciation: 'luh vay-KOO' },
        { french: 'le vieux', english: 'the old one', pronunciation: 'luh vyuh' },
      ],
    },
    {
      id: 'past-part-fem-vocab',
      title: 'Feminine Nouns from Past Participles',
      type: 'vocabulary',
      vocabularyItems: [
        { french: 'la belle', english: 'the beautiful', pronunciation: 'lah bel' },
        { french: 'la crue', english: 'flood', pronunciation: 'lah kroo' },
        { french: 'la disparue', english: 'the vanished one', pronunciation: 'lah dees-pah-ROO' },
        { french: 'la mariee', english: 'the bride', pronunciation: 'lah mah-RYAY' },
        { french: 'la petite', english: 'the little one', pronunciation: 'lah puh-TEET' },
        { french: 'la retraitee', english: 'the retiree', pronunciation: 'lah ruh-tray-TAY' },
        { french: 'la venue', english: 'the coming', pronunciation: 'lah vuh-NOO' },
        { french: 'la vue', english: 'vision', pronunciation: 'lah voo' },
      ],
    },
    {
      id: 'past-part-examples',
      title: 'Nouns from Past Participles -- Examples',
      type: 'examples',
      examples: [
        {
          french: "Ce que le lecteur veut, c'est du vecu.",
          english: 'What the reader wants is real-life experience.',
          pronunciation: 'suh kuh luh lek-TUHR vuh say doo vay-KOO',
        },
        {
          french: "La mariee etait si belle dans sa robe d'organdi.",
          english: 'The bride was so beautiful in her organdy dress.',
          pronunciation: 'lah mah-RYAY ay-TAY see bel dahn sah rob dor-gahn-DEE',
        },
      ],
    },
  ],

  exercises: [
    // Exercise 2.1
    {
      id: 'ex-2-1',
      title: 'Exercise 2.1: Gender and Article',
      subtitle: 'Indicate the gender and definite article for each noun.',
      type: 'fill-in-blank',
      fillInBlankQuestions: [
        { id: 'ex-2-1-q1', before: '', after: 'tolerance', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-1-q2', before: '', after: 'pain', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-1-q3', before: '', after: 'compliment', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-1-q4', before: '', after: 'sapin', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-1-q5', before: '', after: 'presence', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-1-q6', before: '', after: 'courage', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-1-q7', before: '', after: 'agneau', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-1-q8', before: '', after: 'orangeraie', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-1-q9', before: '', after: 'chaine', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-1-q10', before: '', after: 'plage', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-1-q11', before: '', after: 'ruisseau', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-1-q12', before: '', after: 'architecture', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-1-q13', before: '', after: 'classement', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-1-q14', before: '', after: 'symbolisme', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-1-q15', before: '', after: 'egalite', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-1-q16', before: '', after: 'odeur', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-1-q17', before: '', after: 'pudeur', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-1-q18', before: '', after: 'vignoble', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-1-q19', before: '', after: 'paille', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-1-q20', before: '', after: 'calepin', options: ['le', 'la', "l'"], correctAnswer: 'le' },
      ],
    },

    // Exercise 2.2
    {
      id: 'ex-2-2',
      title: 'Exercise 2.2: Complete the Nursery Rhyme',
      subtitle:
        'Complete this nursery rhyme with the definite article, masculine or feminine, and translate the possessive adjectives.',
      type: 'fill-in-blank',
      fillInBlankQuestions: [
        { id: 'ex-2-2-q1', before: "J'aime", after: 'eau', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-2-q2', before: "J'aime", after: 'eau dans', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-2-q3', before: "J'aime l'eau dans", after: 'baignoire', options: ['ma', 'mon', 'mes'], correctAnswer: 'ma' },
        { id: 'ex-2-2-q4', before: 'Et sur', after: 'carrelage de', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-2-q5', before: 'Et sur le carrelage de', after: 'cuisine quand maman le nettoie', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-2-q6', before: "J'aime", after: 'eau sur', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-2-q7', before: "J'aime l'eau sur", after: 'plage', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-2-q8', before: "Et s'en vont avec", after: 'maree', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-2-q9', before: "J'aime", after: 'eau des flaques et des etangs', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-2-q10', before: "J'aime", after: 'pluie qui me mouille', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-2-q11', before: "J'aime la pluie qui me mouille", after: 'langue', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-2-q12', before: 'Et qui fait pousser les plantes dans', after: 'jardin', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-2-q13', before: "J'aime", after: 'eau des fleuves', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-2-q14', before: "J'aime", after: "eau quand elle est bien chaude", options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-2-q15', before: '', after: 'matin dans', options: ['Le', 'La', "L'"], correctAnswer: 'Le' },
        { id: 'ex-2-2-q16', before: 'Le matin dans', after: 'lavabo', options: ['mon', 'ma', 'mes'], correctAnswer: 'mon' },
        { id: 'ex-2-2-q17', before: "J'aime", after: 'eau quand elle est gelee', options: ['le', 'la', "l'"], correctAnswer: "l'" },
      ],
    },

    // Exercise 2.3
    {
      id: 'ex-2-3',
      title: 'Exercise 2.3: More Gender and Articles',
      subtitle: 'Indicate the gender of the nouns and the definite article.',
      type: 'fill-in-blank',
      fillInBlankQuestions: [
        { id: 'ex-2-3-q1', before: '', after: 'meuble', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q2', before: '', after: 'soja', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q3', before: '', after: 'reference', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-3-q4', before: '', after: 'cocktail', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q5', before: '', after: 'rail', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q6', before: '', after: 'fin', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-3-q7', before: '', after: 'attitude', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-3-q8', before: '', after: 'lainage', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q9', before: '', after: 'parlement', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q10', before: '', after: 'centaine', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-3-q11', before: '', after: 'sculpture', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-3-q12', before: '', after: 'liberalisme', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q13', before: '', after: 'signal', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q14', before: '', after: 'delicatesse', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-3-q15', before: '', after: 'horlogerie', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-3-q16', before: '', after: 'citadin', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q17', before: '', after: 'tact', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q18', before: '', after: 'orthographe', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-3-q19', before: '', after: 'clavecin', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-3-q20', before: '', after: 'fraternite', options: ['le', 'la', "l'"], correctAnswer: 'la' },
      ],
    },

    // Exercise 2.4
    {
      id: 'ex-2-4',
      title: 'Exercise 2.4: Advanced Gender and Articles',
      subtitle: 'Indicate the gender of the nouns and the definite article.',
      type: 'fill-in-blank',
      fillInBlankQuestions: [
        { id: 'ex-2-4-q1', before: '', after: 'acacia', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-4-q2', before: '', after: 'chanson', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-4-q3', before: '', after: 'portefeuille', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-4-q4', before: '', after: 'domino', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-4-q5', before: '', after: 'signature', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-4-q6', before: '', after: 'ecaille', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-4-q7', before: '', after: 'millefeuille', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-4-q8', before: '', after: 'cinema', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-4-q9', before: '', after: 'tribu', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-4-q10', before: '', after: 'tracteur', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-4-q11', before: '', after: 'etablissement', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-4-q12', before: '', after: 'altitude', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-4-q13', before: '', after: 'hamac', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-4-q14', before: '', after: 'ghetto', options: ['le', 'la', "l'"], correctAnswer: 'le' },
        { id: 'ex-2-4-q15', before: '', after: 'confirmation', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-4-q16', before: '', after: 'noix', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-4-q17', before: '', after: 'main', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-4-q18', before: '', after: 'inclinaison', options: ['le', 'la', "l'"], correctAnswer: "l'" },
        { id: 'ex-2-4-q19', before: '', after: 'soif', options: ['le', 'la', "l'"], correctAnswer: 'la' },
        { id: 'ex-2-4-q20', before: '', after: 'faim', options: ['le', 'la', "l'"], correctAnswer: 'la' },
      ],
    },
  ],
};
