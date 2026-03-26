import { VocabLevel } from './types';

export const level2: VocabLevel = {
  id: 'level-2',
  level: 2,
  title: 'Expanding Your French',
  description: 'Build on basics with 500 more words for real conversations',
  wordCount: 500,
  topics: [
    // ─── 1. Emotions & Personality (~30 words) ───
    {
      id: 'l2-emotions',
      name: 'Emotions & Personality',
      description: 'Express how you feel and describe people around you',
      words: [
        {
          id: 'l2-emotions-1',
          french: 'heureux',
          english: 'happy',
          pronunciation: 'uh-RUH',
          examples: [
            { french: 'Je suis heureux de te voir.', english: 'I am happy to see you.' },
            { french: 'Elle est heureuse aujourd\'hui.', english: 'She is happy today.' },
          ],
        },
        {
          id: 'l2-emotions-2',
          french: 'malheureux',
          english: 'unhappy',
          pronunciation: 'mal-uh-RUH',
          examples: [
            { french: 'Il est malheureux depuis hier.', english: 'He has been unhappy since yesterday.' },
            { french: 'Ne sois pas malheureux.', english: 'Don\'t be unhappy.' },
          ],
        },
        {
          id: 'l2-emotions-3',
          french: 'inquiet',
          english: 'worried',
          pronunciation: 'an-kee-AY',
          examples: [
            { french: 'Je suis inquiet pour toi.', english: 'I am worried about you.' },
            { french: 'Elle est inquiète de la situation.', english: 'She is worried about the situation.' },
          ],
        },
        {
          id: 'l2-emotions-4',
          french: 'surpris',
          english: 'surprised',
          pronunciation: 'soor-PREE',
          examples: [
            { french: 'Je suis surpris par la nouvelle.', english: 'I am surprised by the news.' },
            { french: 'Elle était surprise de me voir.', english: 'She was surprised to see me.' },
          ],
        },
        {
          id: 'l2-emotions-5',
          french: 'ennuyé',
          english: 'bored / annoyed',
          pronunciation: 'on-nwee-YAY',
          examples: [
            { french: 'Je suis ennuyé par ce film.', english: 'I am bored by this movie.' },
            { french: 'Il a l\'air ennuyé.', english: 'He looks annoyed.' },
          ],
        },
        {
          id: 'l2-emotions-6',
          french: 'fier',
          english: 'proud',
          pronunciation: 'fee-AIR',
          examples: [
            { french: 'Je suis fier de toi.', english: 'I am proud of you.' },
            { french: 'Elle est fière de son travail.', english: 'She is proud of her work.' },
          ],
        },
        {
          id: 'l2-emotions-7',
          french: 'jaloux',
          english: 'jealous',
          pronunciation: 'zha-LOO',
          examples: [
            { french: 'Il est jaloux de son frère.', english: 'He is jealous of his brother.' },
            { french: 'Ne sois pas jalouse.', english: 'Don\'t be jealous.' },
          ],
        },
        {
          id: 'l2-emotions-8',
          french: 'gêné',
          english: 'embarrassed',
          pronunciation: 'zhay-NAY',
          examples: [
            { french: 'Je suis gêné de demander.', english: 'I am embarrassed to ask.' },
            { french: 'Elle était gênée devant tout le monde.', english: 'She was embarrassed in front of everyone.' },
          ],
        },
        {
          id: 'l2-emotions-9',
          french: 'amoureux',
          english: 'in love',
          pronunciation: 'ah-moo-RUH',
          examples: [
            { french: 'Il est amoureux de Marie.', english: 'He is in love with Marie.' },
            { french: 'Ils sont amoureux depuis un an.', english: 'They have been in love for a year.' },
          ],
        },
        {
          id: 'l2-emotions-10',
          french: 'courageux',
          english: 'brave / courageous',
          pronunciation: 'koo-rah-ZHUH',
          examples: [
            { french: 'Tu es très courageux.', english: 'You are very brave.' },
            { french: 'C\'est une femme courageuse.', english: 'She is a courageous woman.' },
          ],
        },
        {
          id: 'l2-emotions-11',
          french: 'timide',
          english: 'shy',
          pronunciation: 'tee-MEED',
          examples: [
            { french: 'Elle est timide avec les inconnus.', english: 'She is shy with strangers.' },
            { french: 'Ne sois pas timide.', english: 'Don\'t be shy.' },
          ],
        },
        {
          id: 'l2-emotions-12',
          french: 'gentil',
          english: 'kind / nice',
          pronunciation: 'zhon-TEE',
          examples: [
            { french: 'Il est très gentil avec moi.', english: 'He is very kind to me.' },
            { french: 'C\'est gentil de ta part.', english: 'That\'s nice of you.' },
          ],
        },
        {
          id: 'l2-emotions-13',
          french: 'méchant',
          english: 'mean / nasty',
          pronunciation: 'may-SHON',
          examples: [
            { french: 'Ce garçon est méchant.', english: 'This boy is mean.' },
            { french: 'Ne sois pas méchant avec elle.', english: 'Don\'t be mean to her.' },
          ],
        },
        {
          id: 'l2-emotions-14',
          french: 'drôle',
          english: 'funny',
          pronunciation: 'DROHL',
          examples: [
            { french: 'Cette histoire est drôle.', english: 'This story is funny.' },
            { french: 'Il est très drôle.', english: 'He is very funny.' },
          ],
        },
        {
          id: 'l2-emotions-15',
          french: 'sérieux',
          english: 'serious',
          pronunciation: 'say-ree-UH',
          examples: [
            { french: 'C\'est un problème sérieux.', english: 'It\'s a serious problem.' },
            { french: 'Tu es sérieux ?', english: 'Are you serious?' },
          ],
        },
        {
          id: 'l2-emotions-16',
          french: 'patient',
          english: 'patient',
          pronunciation: 'pah-see-ON',
          examples: [
            { french: 'Sois patient, ça va arriver.', english: 'Be patient, it will come.' },
            { french: 'Elle est très patiente.', english: 'She is very patient.' },
          ],
        },
        {
          id: 'l2-emotions-17',
          french: 'impatient',
          english: 'impatient',
          pronunciation: 'am-pah-see-ON',
          examples: [
            { french: 'Je suis impatient de commencer.', english: 'I am impatient to start.' },
            { french: 'Il est impatient de te voir.', english: 'He is impatient to see you.' },
          ],
        },
        {
          id: 'l2-emotions-18',
          french: 'curieux',
          english: 'curious',
          pronunciation: 'koo-ree-UH',
          examples: [
            { french: 'Je suis curieux de savoir.', english: 'I am curious to know.' },
            { french: 'C\'est un enfant curieux.', english: 'He is a curious child.' },
          ],
        },
        {
          id: 'l2-emotions-19',
          french: 'honnête',
          english: 'honest',
          pronunciation: 'oh-NET',
          examples: [
            { french: 'Il est toujours honnête.', english: 'He is always honest.' },
            { french: 'Sois honnête avec moi.', english: 'Be honest with me.' },
          ],
        },
        {
          id: 'l2-emotions-20',
          french: 'généreux',
          english: 'generous',
          pronunciation: 'zhay-nay-RUH',
          examples: [
            { french: 'Elle est très généreuse.', english: 'She is very generous.' },
            { french: 'C\'est un geste généreux.', english: 'It\'s a generous gesture.' },
          ],
        },
        {
          id: 'l2-emotions-21',
          french: 'égoïste',
          english: 'selfish',
          pronunciation: 'ay-go-EEST',
          examples: [
            { french: 'Ne sois pas égoïste.', english: 'Don\'t be selfish.' },
            { french: 'Il est un peu égoïste.', english: 'He is a bit selfish.' },
          ],
        },
        {
          id: 'l2-emotions-22',
          french: 'intelligent',
          english: 'intelligent',
          pronunciation: 'an-tel-ee-ZHON',
          examples: [
            { french: 'C\'est une fille intelligente.', english: 'She is an intelligent girl.' },
            { french: 'Il est très intelligent.', english: 'He is very intelligent.' },
          ],
        },
        {
          id: 'l2-emotions-23',
          french: 'stupide',
          english: 'stupid',
          pronunciation: 'stoo-PEED',
          examples: [
            { french: 'C\'est une idée stupide.', english: 'It\'s a stupid idea.' },
            { french: 'Je me sens stupide.', english: 'I feel stupid.' },
          ],
        },
        {
          id: 'l2-emotions-24',
          french: 'bizarre',
          english: 'strange / weird',
          pronunciation: 'bee-ZAR',
          examples: [
            { french: 'C\'est bizarre, non ?', english: 'That\'s strange, right?' },
            { french: 'Il a un comportement bizarre.', english: 'He has strange behavior.' },
          ],
        },
        {
          id: 'l2-emotions-25',
          french: 'normal',
          english: 'normal',
          pronunciation: 'nor-MAL',
          examples: [
            { french: 'C\'est tout à fait normal.', english: 'It\'s completely normal.' },
            { french: 'Est-ce que c\'est normal ?', english: 'Is that normal?' },
          ],
        },
        {
          id: 'l2-emotions-26',
          french: 'fou',
          english: 'crazy',
          pronunciation: 'FOO',
          examples: [
            { french: 'Tu es fou !', english: 'You are crazy!' },
            { french: 'C\'est une idée folle.', english: 'It\'s a crazy idea.' },
          ],
        },
        {
          id: 'l2-emotions-27',
          french: 'calme',
          english: 'calm',
          pronunciation: 'KALM',
          examples: [
            { french: 'Reste calme.', english: 'Stay calm.' },
            { french: 'La mer est calme ce soir.', english: 'The sea is calm tonight.' },
          ],
        },
        {
          id: 'l2-emotions-28',
          french: 'nerveux',
          english: 'nervous',
          pronunciation: 'nair-VUH',
          examples: [
            { french: 'Je suis nerveux avant l\'examen.', english: 'I am nervous before the exam.' },
            { french: 'Elle est nerveuse.', english: 'She is nervous.' },
          ],
        },
        {
          id: 'l2-emotions-29',
          french: 'paresseux',
          english: 'lazy',
          pronunciation: 'pah-reh-SUH',
          examples: [
            { french: 'Il est un peu paresseux.', english: 'He is a bit lazy.' },
            { french: 'Ne sois pas paresseuse.', english: 'Don\'t be lazy.' },
          ],
        },
        {
          id: 'l2-emotions-30',
          french: 'ambitieux',
          english: 'ambitious',
          pronunciation: 'on-bee-see-UH',
          examples: [
            { french: 'C\'est un projet ambitieux.', english: 'It\'s an ambitious project.' },
            { french: 'Elle est très ambitieuse.', english: 'She is very ambitious.' },
          ],
        },
        {
          id: 'l2-emotions-31',
          french: 'déçu',
          english: 'disappointed',
          pronunciation: 'day-SOO',
          examples: [
            { french: 'Je suis déçu du résultat.', english: 'I am disappointed with the result.' },
            { french: 'Elle est très déçue.', english: 'She is very disappointed.' },
          ],
        },
        {
          id: 'l2-emotions-32',
          french: 'satisfait',
          english: 'satisfied',
          pronunciation: 'sah-tees-FAY',
          examples: [
            { french: 'Je suis satisfait de mon travail.', english: 'I am satisfied with my work.' },
            { french: 'Le client est satisfait.', english: 'The customer is satisfied.' },
          ],
        },
        {
          id: 'l2-emotions-33',
          french: 'enthousiaste',
          english: 'enthusiastic',
          pronunciation: 'on-too-zee-AST',
          examples: [
            { french: 'Il est enthousiaste à propos du projet.', english: 'He is enthusiastic about the project.' },
            { french: 'Elle est toujours enthousiaste.', english: 'She is always enthusiastic.' },
          ],
        },
        {
          id: 'l2-emotions-34',
          french: 'reconnaissant',
          english: 'grateful',
          pronunciation: 'ruh-koh-nay-SON',
          examples: [
            { french: 'Je suis reconnaissant de ton aide.', english: 'I am grateful for your help.' },
            { french: 'Elle est reconnaissante envers ses parents.', english: 'She is grateful to her parents.' },
          ],
        },
        {
          id: 'l2-emotions-35',
          french: 'sensible',
          english: 'sensitive',
          pronunciation: 'son-SEE-bluh',
          examples: [
            { french: 'Elle est très sensible.', english: 'She is very sensitive.' },
            { french: 'C\'est un sujet sensible.', english: 'It\'s a sensitive subject.' },
          ],
        },
      ],
    },

    // ─── 2. Health & Body (~30 words) ───
    {
      id: 'l2-health',
      name: 'Health & Body',
      description: 'Talk about your body, health, and medical situations',
      words: [
        {
          id: 'l2-health-1',
          french: 'tête',
          english: 'head',
          pronunciation: 'TET',
          examples: [
            { french: 'J\'ai mal à la tête.', english: 'I have a headache.' },
            { french: 'Il a tourné la tête.', english: 'He turned his head.' },
          ],
        },
        {
          id: 'l2-health-2',
          french: 'bras',
          english: 'arm',
          pronunciation: 'BRAH',
          examples: [
            { french: 'J\'ai mal au bras.', english: 'My arm hurts.' },
            { french: 'Elle a levé le bras.', english: 'She raised her arm.' },
          ],
        },
        {
          id: 'l2-health-3',
          french: 'jambe',
          english: 'leg',
          pronunciation: 'ZHOMB',
          examples: [
            { french: 'Il s\'est cassé la jambe.', english: 'He broke his leg.' },
            { french: 'J\'ai mal aux jambes.', english: 'My legs hurt.' },
          ],
        },
        {
          id: 'l2-health-4',
          french: 'main',
          english: 'hand',
          pronunciation: 'MAN',
          examples: [
            { french: 'Donne-moi la main.', english: 'Give me your hand.' },
            { french: 'Elle a les mains froides.', english: 'She has cold hands.' },
          ],
        },
        {
          id: 'l2-health-5',
          french: 'pied',
          english: 'foot',
          pronunciation: 'pee-AY',
          examples: [
            { french: 'J\'ai mal au pied.', english: 'My foot hurts.' },
            { french: 'Il est à pied.', english: 'He is on foot.' },
          ],
        },
        {
          id: 'l2-health-6',
          french: 'dos',
          english: 'back',
          pronunciation: 'DOH',
          examples: [
            { french: 'J\'ai mal au dos.', english: 'My back hurts.' },
            { french: 'Il a tourné le dos.', english: 'He turned his back.' },
          ],
        },
        {
          id: 'l2-health-7',
          french: 'coeur',
          english: 'heart',
          pronunciation: 'KUHR',
          examples: [
            { french: 'Mon coeur bat vite.', english: 'My heart is beating fast.' },
            { french: 'Elle a bon coeur.', english: 'She has a good heart.' },
          ],
        },
        {
          id: 'l2-health-8',
          french: 'sang',
          english: 'blood',
          pronunciation: 'SON',
          examples: [
            { french: 'Il y a du sang partout.', english: 'There is blood everywhere.' },
            { french: 'Je donne mon sang.', english: 'I donate my blood.' },
          ],
        },
        {
          id: 'l2-health-9',
          french: 'dent',
          english: 'tooth',
          pronunciation: 'DON',
          examples: [
            { french: 'J\'ai mal aux dents.', english: 'My teeth hurt.' },
            { french: 'Il se brosse les dents.', english: 'He brushes his teeth.' },
          ],
        },
        {
          id: 'l2-health-10',
          french: 'cheveux',
          english: 'hair',
          pronunciation: 'shuh-VUH',
          examples: [
            { french: 'Elle a les cheveux longs.', english: 'She has long hair.' },
            { french: 'Je me coupe les cheveux.', english: 'I\'m getting a haircut.' },
          ],
        },
        {
          id: 'l2-health-11',
          french: 'yeux',
          english: 'eyes',
          pronunciation: 'YUH',
          examples: [
            { french: 'Il a les yeux bleus.', english: 'He has blue eyes.' },
            { french: 'Ferme les yeux.', english: 'Close your eyes.' },
          ],
        },
        {
          id: 'l2-health-12',
          french: 'oreille',
          english: 'ear',
          pronunciation: 'oh-RAY',
          examples: [
            { french: 'J\'ai mal à l\'oreille.', english: 'My ear hurts.' },
            { french: 'Il a de grandes oreilles.', english: 'He has big ears.' },
          ],
        },
        {
          id: 'l2-health-13',
          french: 'bouche',
          english: 'mouth',
          pronunciation: 'BOOSH',
          examples: [
            { french: 'Ouvre la bouche.', english: 'Open your mouth.' },
            { french: 'Il parle la bouche pleine.', english: 'He talks with his mouth full.' },
          ],
        },
        {
          id: 'l2-health-14',
          french: 'nez',
          english: 'nose',
          pronunciation: 'NAY',
          examples: [
            { french: 'J\'ai le nez qui coule.', english: 'My nose is running.' },
            { french: 'Elle a un petit nez.', english: 'She has a small nose.' },
          ],
        },
        {
          id: 'l2-health-15',
          french: 'estomac',
          english: 'stomach',
          pronunciation: 'es-toh-MAH',
          examples: [
            { french: 'J\'ai mal à l\'estomac.', english: 'I have a stomachache.' },
            { french: 'Il a l\'estomac vide.', english: 'His stomach is empty.' },
          ],
        },
        {
          id: 'l2-health-16',
          french: 'malade',
          english: 'sick / ill',
          pronunciation: 'mah-LAD',
          examples: [
            { french: 'Je suis malade.', english: 'I am sick.' },
            { french: 'Elle est tombée malade.', english: 'She fell ill.' },
          ],
        },
        {
          id: 'l2-health-17',
          french: 'sain',
          english: 'healthy',
          pronunciation: 'SAN',
          examples: [
            { french: 'Il mène une vie saine.', english: 'He leads a healthy life.' },
            { french: 'C\'est un repas sain.', english: 'It\'s a healthy meal.' },
          ],
        },
        {
          id: 'l2-health-18',
          french: 'douleur',
          english: 'pain',
          pronunciation: 'doo-LUHR',
          examples: [
            { french: 'J\'ai une douleur au genou.', english: 'I have pain in my knee.' },
            { french: 'La douleur est forte.', english: 'The pain is strong.' },
          ],
        },
        {
          id: 'l2-health-19',
          french: 'fièvre',
          english: 'fever',
          pronunciation: 'fee-EV-ruh',
          examples: [
            { french: 'J\'ai de la fièvre.', english: 'I have a fever.' },
            { french: 'La fièvre est montée.', english: 'The fever went up.' },
          ],
        },
        {
          id: 'l2-health-20',
          french: 'rhume',
          english: 'cold (illness)',
          pronunciation: 'ROOM',
          examples: [
            { french: 'J\'ai attrapé un rhume.', english: 'I caught a cold.' },
            { french: 'Mon rhume est presque guéri.', english: 'My cold is almost cured.' },
          ],
        },
        {
          id: 'l2-health-21',
          french: 'médicament',
          english: 'medicine / medication',
          pronunciation: 'may-dee-kah-MON',
          examples: [
            { french: 'Je prends un médicament.', english: 'I am taking medicine.' },
            { french: 'N\'oublie pas tes médicaments.', english: 'Don\'t forget your medication.' },
          ],
        },
        {
          id: 'l2-health-22',
          french: 'médecin',
          english: 'doctor',
          pronunciation: 'mayd-SAN',
          examples: [
            { french: 'Je vais chez le médecin.', english: 'I\'m going to the doctor.' },
            { french: 'Le médecin m\'a examiné.', english: 'The doctor examined me.' },
          ],
        },
        {
          id: 'l2-health-23',
          french: 'pharmacie',
          english: 'pharmacy',
          pronunciation: 'far-mah-SEE',
          examples: [
            { french: 'Je vais à la pharmacie.', english: 'I\'m going to the pharmacy.' },
            { french: 'La pharmacie est fermée.', english: 'The pharmacy is closed.' },
          ],
        },
        {
          id: 'l2-health-24',
          french: 'hôpital',
          english: 'hospital',
          pronunciation: 'oh-pee-TAL',
          examples: [
            { french: 'Il est à l\'hôpital.', english: 'He is in the hospital.' },
            { french: 'On l\'a emmené à l\'hôpital.', english: 'He was taken to the hospital.' },
          ],
        },
        {
          id: 'l2-health-25',
          french: 'blesser',
          english: 'to injure / to hurt',
          pronunciation: 'bleh-SAY',
          examples: [
            { french: 'Il s\'est blessé au genou.', english: 'He injured his knee.' },
            { french: 'Ne me blesse pas.', english: 'Don\'t hurt me.' },
          ],
        },
        {
          id: 'l2-health-26',
          french: 'guérir',
          english: 'to heal / to cure',
          pronunciation: 'gay-REER',
          examples: [
            { french: 'Le médecin va te guérir.', english: 'The doctor will cure you.' },
            { french: 'La blessure a guéri.', english: 'The wound healed.' },
          ],
        },
        {
          id: 'l2-health-27',
          french: 'tousser',
          english: 'to cough',
          pronunciation: 'too-SAY',
          examples: [
            { french: 'Il tousse beaucoup.', english: 'He coughs a lot.' },
            { french: 'J\'ai toussé toute la nuit.', english: 'I coughed all night.' },
          ],
        },
        {
          id: 'l2-health-28',
          french: 'respirer',
          english: 'to breathe',
          pronunciation: 'res-pee-RAY',
          examples: [
            { french: 'Respire profondément.', english: 'Breathe deeply.' },
            { french: 'J\'ai du mal à respirer.', english: 'I have trouble breathing.' },
          ],
        },
        {
          id: 'l2-health-29',
          french: 'régime',
          english: 'diet',
          pronunciation: 'ray-ZHEEM',
          examples: [
            { french: 'Je suis au régime.', english: 'I am on a diet.' },
            { french: 'C\'est un régime sans sucre.', english: 'It\'s a sugar-free diet.' },
          ],
        },
        {
          id: 'l2-health-30',
          french: 'exercice',
          english: 'exercise',
          pronunciation: 'ex-air-SEES',
          examples: [
            { french: 'Je fais de l\'exercice chaque jour.', english: 'I exercise every day.' },
            { french: 'L\'exercice est bon pour la santé.', english: 'Exercise is good for health.' },
          ],
        },
        {
          id: 'l2-health-31',
          french: 'ordonnance',
          english: 'prescription',
          pronunciation: 'or-doh-NONS',
          examples: [
            { french: 'Le médecin m\'a donné une ordonnance.', english: 'The doctor gave me a prescription.' },
            { french: 'Ce médicament est sur ordonnance.', english: 'This medicine requires a prescription.' },
          ],
        },
        {
          id: 'l2-health-32',
          french: 'opération',
          english: 'surgery / operation',
          pronunciation: 'oh-pay-rah-see-ON',
          examples: [
            { french: 'Il a subi une opération.', english: 'He had surgery.' },
            { french: 'L\'opération a réussi.', english: 'The operation was successful.' },
          ],
        },
        {
          id: 'l2-health-33',
          french: 'urgence',
          english: 'emergency',
          pronunciation: 'oor-ZHONS',
          examples: [
            { french: 'C\'est une urgence.', english: 'It\'s an emergency.' },
            { french: 'Il est aux urgences.', english: 'He is in the emergency room.' },
          ],
        },
        {
          id: 'l2-health-34',
          french: 'allergie',
          english: 'allergy',
          pronunciation: 'ah-lair-ZHEE',
          examples: [
            { french: 'J\'ai une allergie au pollen.', english: 'I have a pollen allergy.' },
            { french: 'Elle a des allergies alimentaires.', english: 'She has food allergies.' },
          ],
        },
        {
          id: 'l2-health-35',
          french: 'pansement',
          english: 'bandage',
          pronunciation: 'pons-MON',
          examples: [
            { french: 'Mets un pansement sur la blessure.', english: 'Put a bandage on the wound.' },
            { french: 'Le pansement doit être changé.', english: 'The bandage needs to be changed.' },
          ],
        },
        {
          id: 'l2-health-36',
          french: 'symptôme',
          english: 'symptom',
          pronunciation: 'san-PTOHM',
          examples: [
            { french: 'Quels sont les symptômes ?', english: 'What are the symptoms?' },
            { french: 'Les symptômes sont légers.', english: 'The symptoms are mild.' },
          ],
        },
        {
          id: 'l2-health-37',
          french: 'traitement',
          english: 'treatment',
          pronunciation: 'tret-MON',
          examples: [
            { french: 'Le traitement dure un mois.', english: 'The treatment lasts one month.' },
            { french: 'Il suit un traitement.', english: 'He is undergoing treatment.' },
          ],
        },
        {
          id: 'l2-health-38',
          french: 'tension',
          english: 'blood pressure',
          pronunciation: 'ton-see-ON',
          examples: [
            { french: 'Ma tension est normale.', english: 'My blood pressure is normal.' },
            { french: 'Il a de la tension.', english: 'He has high blood pressure.' },
          ],
        },
        {
          id: 'l2-health-39',
          french: 'vaccin',
          english: 'vaccine',
          pronunciation: 'vak-SAN',
          examples: [
            { french: 'J\'ai reçu mon vaccin.', english: 'I got my vaccine.' },
            { french: 'Le vaccin est obligatoire.', english: 'The vaccine is mandatory.' },
          ],
        },
        {
          id: 'l2-health-40',
          french: 'santé',
          english: 'health',
          pronunciation: 'son-TAY',
          examples: [
            { french: 'La santé est importante.', english: 'Health is important.' },
            { french: 'À ta santé !', english: 'To your health! (Cheers!)' },
          ],
        },
      ],
    },

    // ─── 3. Education & Work (~35 words) ───
    {
      id: 'l2-education',
      name: 'Education & Work',
      description: 'Navigate school, university, and professional life',
      words: [
        {
          id: 'l2-education-1',
          french: 'étudiant',
          english: 'student',
          pronunciation: 'ay-too-dee-ON',
          examples: [
            { french: 'Je suis étudiant en médecine.', english: 'I am a medical student.' },
            { french: 'Les étudiants sont en classe.', english: 'The students are in class.' },
          ],
        },
        {
          id: 'l2-education-2',
          french: 'professeur',
          english: 'teacher / professor',
          pronunciation: 'pro-feh-SUHR',
          examples: [
            { french: 'Le professeur est absent.', english: 'The teacher is absent.' },
            { french: 'Mon professeur est excellent.', english: 'My teacher is excellent.' },
          ],
        },
        {
          id: 'l2-education-3',
          french: 'cours',
          english: 'class / course',
          pronunciation: 'KOOR',
          examples: [
            { french: 'J\'ai cours à neuf heures.', english: 'I have class at nine.' },
            { french: 'Ce cours est intéressant.', english: 'This course is interesting.' },
          ],
        },
        {
          id: 'l2-education-4',
          french: 'examen',
          english: 'exam',
          pronunciation: 'eg-zah-MAN',
          examples: [
            { french: 'L\'examen est demain.', english: 'The exam is tomorrow.' },
            { french: 'J\'ai réussi mon examen.', english: 'I passed my exam.' },
          ],
        },
        {
          id: 'l2-education-5',
          french: 'note',
          english: 'grade / mark',
          pronunciation: 'NOT',
          examples: [
            { french: 'J\'ai eu une bonne note.', english: 'I got a good grade.' },
            { french: 'Mes notes sont excellentes.', english: 'My grades are excellent.' },
          ],
        },
        {
          id: 'l2-education-6',
          french: 'diplôme',
          english: 'diploma / degree',
          pronunciation: 'dee-PLOHM',
          examples: [
            { french: 'J\'ai obtenu mon diplôme.', english: 'I got my degree.' },
            { french: 'Il a un diplôme d\'ingénieur.', english: 'He has an engineering degree.' },
          ],
        },
        {
          id: 'l2-education-7',
          french: 'université',
          english: 'university',
          pronunciation: 'oo-nee-vair-see-TAY',
          examples: [
            { french: 'Je suis à l\'université.', english: 'I am at university.' },
            { french: 'L\'université est grande.', english: 'The university is large.' },
          ],
        },
        {
          id: 'l2-education-8',
          french: 'classe',
          english: 'class / classroom',
          pronunciation: 'KLAS',
          examples: [
            { french: 'La classe commence à huit heures.', english: 'Class starts at eight.' },
            { french: 'Il y a vingt élèves dans la classe.', english: 'There are twenty students in the class.' },
          ],
        },
        {
          id: 'l2-education-9',
          french: 'devoirs',
          english: 'homework',
          pronunciation: 'duh-VWAR',
          examples: [
            { french: 'J\'ai beaucoup de devoirs.', english: 'I have a lot of homework.' },
            { french: 'Fais tes devoirs.', english: 'Do your homework.' },
          ],
        },
        {
          id: 'l2-education-10',
          french: 'réussir',
          english: 'to succeed / to pass',
          pronunciation: 'ray-oo-SEER',
          examples: [
            { french: 'J\'ai réussi l\'examen.', english: 'I passed the exam.' },
            { french: 'Il va réussir dans la vie.', english: 'He will succeed in life.' },
          ],
        },
        {
          id: 'l2-education-11',
          french: 'échouer',
          english: 'to fail',
          pronunciation: 'ay-shoo-AY',
          examples: [
            { french: 'J\'ai échoué à l\'examen.', english: 'I failed the exam.' },
            { french: 'Il ne faut pas avoir peur d\'échouer.', english: 'You shouldn\'t be afraid of failing.' },
          ],
        },
        {
          id: 'l2-education-12',
          french: 'apprendre',
          english: 'to learn',
          pronunciation: 'ah-PROND-ruh',
          examples: [
            { french: 'J\'apprends le français.', english: 'I\'m learning French.' },
            { french: 'Il faut apprendre la patience.', english: 'You must learn patience.' },
          ],
        },
        {
          id: 'l2-education-13',
          french: 'enseigner',
          english: 'to teach',
          pronunciation: 'on-say-NYAY',
          examples: [
            { french: 'Elle enseigne les maths.', english: 'She teaches math.' },
            { french: 'J\'aime enseigner.', english: 'I like to teach.' },
          ],
        },
        {
          id: 'l2-education-14',
          french: 'emploi',
          english: 'job / employment',
          pronunciation: 'on-PLWAH',
          examples: [
            { french: 'Je cherche un emploi.', english: 'I\'m looking for a job.' },
            { french: 'Il a trouvé un bon emploi.', english: 'He found a good job.' },
          ],
        },
        {
          id: 'l2-education-15',
          french: 'patron',
          english: 'boss',
          pronunciation: 'pah-TRON',
          examples: [
            { french: 'Mon patron est strict.', english: 'My boss is strict.' },
            { french: 'Le patron a convoqué une réunion.', english: 'The boss called a meeting.' },
          ],
        },
        {
          id: 'l2-education-16',
          french: 'collègue',
          english: 'colleague',
          pronunciation: 'koh-LEG',
          examples: [
            { french: 'Mon collègue est sympathique.', english: 'My colleague is nice.' },
            { french: 'J\'ai déjeuné avec mes collègues.', english: 'I had lunch with my colleagues.' },
          ],
        },
        {
          id: 'l2-education-17',
          french: 'salaire',
          english: 'salary',
          pronunciation: 'sah-LAIR',
          examples: [
            { french: 'Mon salaire est correct.', english: 'My salary is decent.' },
            { french: 'Il veut un meilleur salaire.', english: 'He wants a better salary.' },
          ],
        },
        {
          id: 'l2-education-18',
          french: 'réunion',
          english: 'meeting',
          pronunciation: 'ray-oo-nee-ON',
          examples: [
            { french: 'J\'ai une réunion à dix heures.', english: 'I have a meeting at ten.' },
            { french: 'La réunion est annulée.', english: 'The meeting is cancelled.' },
          ],
        },
        {
          id: 'l2-education-19',
          french: 'projet',
          english: 'project',
          pronunciation: 'pro-ZHAY',
          examples: [
            { french: 'Je travaille sur un projet.', english: 'I\'m working on a project.' },
            { french: 'Ce projet est important.', english: 'This project is important.' },
          ],
        },
        {
          id: 'l2-education-20',
          french: 'entreprise',
          english: 'company / business',
          pronunciation: 'on-truh-PREEZ',
          examples: [
            { french: 'Il travaille dans une grande entreprise.', english: 'He works in a large company.' },
            { french: 'L\'entreprise a été créée en 2010.', english: 'The company was created in 2010.' },
          ],
        },
        {
          id: 'l2-education-21',
          french: 'bureau',
          english: 'office / desk',
          pronunciation: 'boo-ROH',
          examples: [
            { french: 'Je suis au bureau.', english: 'I am at the office.' },
            { french: 'Mon bureau est rangé.', english: 'My desk is tidy.' },
          ],
        },
        {
          id: 'l2-education-22',
          french: 'carrière',
          english: 'career',
          pronunciation: 'kah-ree-AIR',
          examples: [
            { french: 'Elle a une belle carrière.', english: 'She has a great career.' },
            { french: 'Je veux changer de carrière.', english: 'I want to change careers.' },
          ],
        },
        {
          id: 'l2-education-23',
          french: 'compétence',
          english: 'skill / competence',
          pronunciation: 'kon-pay-TONS',
          examples: [
            { french: 'Il a beaucoup de compétences.', english: 'He has many skills.' },
            { french: 'C\'est une compétence utile.', english: 'It\'s a useful skill.' },
          ],
        },
        {
          id: 'l2-education-24',
          french: 'expérience',
          english: 'experience',
          pronunciation: 'ex-pay-ree-ONS',
          examples: [
            { french: 'J\'ai cinq ans d\'expérience.', english: 'I have five years of experience.' },
            { french: 'C\'était une bonne expérience.', english: 'It was a good experience.' },
          ],
        },
        {
          id: 'l2-education-25',
          french: 'formation',
          english: 'training',
          pronunciation: 'for-mah-see-ON',
          examples: [
            { french: 'Je suis en formation.', english: 'I am in training.' },
            { french: 'La formation dure deux semaines.', english: 'The training lasts two weeks.' },
          ],
        },
        {
          id: 'l2-education-26',
          french: 'entretien',
          english: 'interview',
          pronunciation: 'on-truh-TYAN',
          examples: [
            { french: 'J\'ai un entretien demain.', english: 'I have an interview tomorrow.' },
            { french: 'L\'entretien s\'est bien passé.', english: 'The interview went well.' },
          ],
        },
        {
          id: 'l2-education-27',
          french: 'embaucher',
          english: 'to hire',
          pronunciation: 'on-boh-SHAY',
          examples: [
            { french: 'Ils vont m\'embaucher.', english: 'They are going to hire me.' },
            { french: 'L\'entreprise embauche des jeunes.', english: 'The company hires young people.' },
          ],
        },
        {
          id: 'l2-education-28',
          french: 'licencier',
          english: 'to fire / to lay off',
          pronunciation: 'lee-son-see-AY',
          examples: [
            { french: 'Il a été licencié.', english: 'He was fired.' },
            { french: 'L\'entreprise a licencié dix personnes.', english: 'The company laid off ten people.' },
          ],
        },
        {
          id: 'l2-education-29',
          french: 'démissionner',
          english: 'to resign',
          pronunciation: 'day-mee-see-oh-NAY',
          examples: [
            { french: 'Il a démissionné hier.', english: 'He resigned yesterday.' },
            { french: 'Je veux démissionner.', english: 'I want to resign.' },
          ],
        },
        {
          id: 'l2-education-30',
          french: 'stage',
          english: 'internship',
          pronunciation: 'STAZH',
          examples: [
            { french: 'Je fais un stage en entreprise.', english: 'I\'m doing an internship at a company.' },
            { french: 'Le stage dure trois mois.', english: 'The internship lasts three months.' },
          ],
        },
        {
          id: 'l2-education-31',
          french: 'lettre',
          english: 'letter',
          pronunciation: 'LET-ruh',
          examples: [
            { french: 'J\'ai écrit une lettre de motivation.', english: 'I wrote a cover letter.' },
            { french: 'La lettre est arrivée.', english: 'The letter arrived.' },
          ],
        },
        {
          id: 'l2-education-32',
          french: 'candidature',
          english: 'application / candidacy',
          pronunciation: 'kon-dee-dah-TOOR',
          examples: [
            { french: 'J\'ai envoyé ma candidature.', english: 'I sent my application.' },
            { french: 'Sa candidature a été acceptée.', english: 'His application was accepted.' },
          ],
        },
        {
          id: 'l2-education-33',
          french: 'objectif',
          english: 'objective / goal',
          pronunciation: 'ob-zhek-TEEF',
          examples: [
            { french: 'Mon objectif est de réussir.', english: 'My goal is to succeed.' },
            { french: 'Nous avons atteint nos objectifs.', english: 'We reached our goals.' },
          ],
        },
        {
          id: 'l2-education-34',
          french: 'responsabilité',
          english: 'responsibility',
          pronunciation: 'res-pon-sah-bee-lee-TAY',
          examples: [
            { french: 'C\'est une grande responsabilité.', english: 'It\'s a big responsibility.' },
            { french: 'Il a beaucoup de responsabilités.', english: 'He has many responsibilities.' },
          ],
        },
        {
          id: 'l2-education-35',
          french: 'décision',
          english: 'decision',
          pronunciation: 'day-see-zee-ON',
          examples: [
            { french: 'C\'est une décision difficile.', english: 'It\'s a difficult decision.' },
            { french: 'J\'ai pris ma décision.', english: 'I made my decision.' },
          ],
        },
      ],
    },

    // ─── 4. Shopping & Money (~25 words) ───
    {
      id: 'l2-shopping',
      name: 'Shopping & Money',
      description: 'Handle purchases, payments, and financial matters',
      words: [
        {
          id: 'l2-shopping-1',
          french: 'prix',
          english: 'price',
          pronunciation: 'PREE',
          examples: [
            { french: 'Quel est le prix ?', english: 'What is the price?' },
            { french: 'Le prix est trop élevé.', english: 'The price is too high.' },
          ],
        },
        {
          id: 'l2-shopping-2',
          french: 'cher',
          english: 'expensive',
          pronunciation: 'SHAIR',
          examples: [
            { french: 'C\'est trop cher.', english: 'It\'s too expensive.' },
            { french: 'Ce restaurant est cher.', english: 'This restaurant is expensive.' },
          ],
        },
        {
          id: 'l2-shopping-3',
          french: 'bon marché',
          english: 'cheap / affordable',
          pronunciation: 'bon mar-SHAY',
          examples: [
            { french: 'Ce magasin est bon marché.', english: 'This store is cheap.' },
            { french: 'Je cherche quelque chose de bon marché.', english: 'I\'m looking for something affordable.' },
          ],
        },
        {
          id: 'l2-shopping-4',
          french: 'gratuit',
          english: 'free (no cost)',
          pronunciation: 'grah-TWEE',
          examples: [
            { french: 'L\'entrée est gratuite.', english: 'Admission is free.' },
            { french: 'Ce service est gratuit.', english: 'This service is free.' },
          ],
        },
        {
          id: 'l2-shopping-5',
          french: 'compte',
          english: 'account',
          pronunciation: 'KONT',
          examples: [
            { french: 'J\'ai un compte en banque.', english: 'I have a bank account.' },
            { french: 'Vérifie ton compte.', english: 'Check your account.' },
          ],
        },
        {
          id: 'l2-shopping-6',
          french: 'banque',
          english: 'bank',
          pronunciation: 'BONK',
          examples: [
            { french: 'Je vais à la banque.', english: 'I\'m going to the bank.' },
            { french: 'La banque est fermée.', english: 'The bank is closed.' },
          ],
        },
        {
          id: 'l2-shopping-7',
          french: 'billet',
          english: 'bill / banknote',
          pronunciation: 'bee-YAY',
          examples: [
            { french: 'J\'ai un billet de vingt euros.', english: 'I have a twenty-euro bill.' },
            { french: 'Il a payé avec un billet.', english: 'He paid with a banknote.' },
          ],
        },
        {
          id: 'l2-shopping-8',
          french: 'pièce',
          english: 'coin',
          pronunciation: 'pee-ES',
          examples: [
            { french: 'J\'ai une pièce de deux euros.', english: 'I have a two-euro coin.' },
            { french: 'Il manque des pièces.', english: 'There are coins missing.' },
          ],
        },
        {
          id: 'l2-shopping-9',
          french: 'carte',
          english: 'card',
          pronunciation: 'KART',
          examples: [
            { french: 'Je paie par carte.', english: 'I pay by card.' },
            { french: 'Vous acceptez la carte ?', english: 'Do you accept cards?' },
          ],
        },
        {
          id: 'l2-shopping-10',
          french: 'payer',
          english: 'to pay',
          pronunciation: 'pay-YAY',
          examples: [
            { french: 'Je vais payer la facture.', english: 'I will pay the bill.' },
            { french: 'Tu as payé combien ?', english: 'How much did you pay?' },
          ],
        },
        {
          id: 'l2-shopping-11',
          french: 'dépenser',
          english: 'to spend',
          pronunciation: 'day-pon-SAY',
          examples: [
            { french: 'J\'ai dépensé trop d\'argent.', english: 'I spent too much money.' },
            { french: 'Ne dépense pas tout.', english: 'Don\'t spend everything.' },
          ],
        },
        {
          id: 'l2-shopping-12',
          french: 'économiser',
          english: 'to save (money)',
          pronunciation: 'ay-koh-noh-mee-ZAY',
          examples: [
            { french: 'Je veux économiser de l\'argent.', english: 'I want to save money.' },
            { french: 'Il économise pour voyager.', english: 'He saves up to travel.' },
          ],
        },
        {
          id: 'l2-shopping-13',
          french: 'rembourser',
          english: 'to reimburse / to pay back',
          pronunciation: 'ron-boor-SAY',
          examples: [
            { french: 'Je vais te rembourser.', english: 'I will pay you back.' },
            { french: 'Ils m\'ont remboursé.', english: 'They reimbursed me.' },
          ],
        },
        {
          id: 'l2-shopping-14',
          french: 'caisse',
          english: 'cash register / checkout',
          pronunciation: 'KES',
          examples: [
            { french: 'Passez à la caisse.', english: 'Go to the checkout.' },
            { french: 'Il y a la queue à la caisse.', english: 'There is a line at the register.' },
          ],
        },
        {
          id: 'l2-shopping-15',
          french: 'soldes',
          english: 'sales (discounts)',
          pronunciation: 'SOLD',
          examples: [
            { french: 'Les soldes commencent demain.', english: 'The sales start tomorrow.' },
            { french: 'J\'ai acheté ça en soldes.', english: 'I bought this on sale.' },
          ],
        },
        {
          id: 'l2-shopping-16',
          french: 'boutique',
          english: 'shop / boutique',
          pronunciation: 'boo-TEEK',
          examples: [
            { french: 'Cette boutique est jolie.', english: 'This shop is lovely.' },
            { french: 'J\'ai trouvé une belle boutique.', english: 'I found a nice boutique.' },
          ],
        },
        {
          id: 'l2-shopping-17',
          french: 'rayon',
          english: 'aisle / department',
          pronunciation: 'ray-ON',
          examples: [
            { french: 'C\'est au rayon fruits.', english: 'It\'s in the fruit aisle.' },
            { french: 'Quel rayon cherchez-vous ?', english: 'Which department are you looking for?' },
          ],
        },
        {
          id: 'l2-shopping-18',
          french: 'taille',
          english: 'size',
          pronunciation: 'TAH-yuh',
          examples: [
            { french: 'Quelle est votre taille ?', english: 'What is your size?' },
            { french: 'Ce n\'est pas la bonne taille.', english: 'It\'s not the right size.' },
          ],
        },
        {
          id: 'l2-shopping-19',
          french: 'essayer',
          english: 'to try / to try on',
          pronunciation: 'eh-say-YAY',
          examples: [
            { french: 'Je peux essayer cette robe ?', english: 'Can I try on this dress?' },
            { french: 'Il faut essayer.', english: 'You have to try.' },
          ],
        },
        {
          id: 'l2-shopping-20',
          french: 'marque',
          english: 'brand',
          pronunciation: 'MARK',
          examples: [
            { french: 'C\'est une bonne marque.', english: 'It\'s a good brand.' },
            { french: 'Quelle marque préfères-tu ?', english: 'Which brand do you prefer?' },
          ],
        },
        {
          id: 'l2-shopping-21',
          french: 'produit',
          english: 'product',
          pronunciation: 'pro-DWEE',
          examples: [
            { french: 'Ce produit est naturel.', english: 'This product is natural.' },
            { french: 'Nous avons de bons produits.', english: 'We have good products.' },
          ],
        },
        {
          id: 'l2-shopping-22',
          french: 'client',
          english: 'customer / client',
          pronunciation: 'klee-ON',
          examples: [
            { french: 'Le client a toujours raison.', english: 'The customer is always right.' },
            { french: 'Nous avons beaucoup de clients.', english: 'We have many customers.' },
          ],
        },
        {
          id: 'l2-shopping-23',
          french: 'vendeur',
          english: 'salesperson',
          pronunciation: 'von-DUHR',
          examples: [
            { french: 'Le vendeur est aimable.', english: 'The salesperson is friendly.' },
            { french: 'Demande au vendeur.', english: 'Ask the salesperson.' },
          ],
        },
        {
          id: 'l2-shopping-24',
          french: 'facture',
          english: 'bill / invoice',
          pronunciation: 'fak-TOOR',
          examples: [
            { french: 'J\'ai reçu la facture.', english: 'I received the invoice.' },
            { french: 'La facture est élevée.', english: 'The bill is high.' },
          ],
        },
        {
          id: 'l2-shopping-25',
          french: 'monnaie',
          english: 'change / currency',
          pronunciation: 'moh-NAY',
          examples: [
            { french: 'Vous avez la monnaie ?', english: 'Do you have change?' },
            { french: 'Gardez la monnaie.', english: 'Keep the change.' },
          ],
        },
        {
          id: 'l2-shopping-26',
          french: 'réduction',
          english: 'discount',
          pronunciation: 'ray-dook-see-ON',
          examples: [
            { french: 'Il y a une réduction de vingt pour cent.', english: 'There is a twenty percent discount.' },
            { french: 'Je cherche une réduction.', english: 'I\'m looking for a discount.' },
          ],
        },
        {
          id: 'l2-shopping-27',
          french: 'achat',
          english: 'purchase',
          pronunciation: 'ah-SHAH',
          examples: [
            { french: 'J\'ai fait un bon achat.', english: 'I made a good purchase.' },
            { french: 'Les achats en ligne sont pratiques.', english: 'Online purchases are convenient.' },
          ],
        },
        {
          id: 'l2-shopping-28',
          french: 'vendre',
          english: 'to sell',
          pronunciation: 'VON-druh',
          examples: [
            { french: 'Il veut vendre sa voiture.', english: 'He wants to sell his car.' },
            { french: 'On vend des fruits ici.', english: 'They sell fruit here.' },
          ],
        },
        {
          id: 'l2-shopping-29',
          french: 'acheter',
          english: 'to buy',
          pronunciation: 'ash-TAY',
          examples: [
            { french: 'Je vais acheter du pain.', english: 'I\'m going to buy bread.' },
            { french: 'Elle a acheté une robe.', english: 'She bought a dress.' },
          ],
        },
        {
          id: 'l2-shopping-30',
          french: 'dette',
          english: 'debt',
          pronunciation: 'DET',
          examples: [
            { french: 'Il a des dettes.', english: 'He has debts.' },
            { french: 'Je veux rembourser ma dette.', english: 'I want to pay off my debt.' },
          ],
        },
        {
          id: 'l2-shopping-31',
          french: 'prêt',
          english: 'loan',
          pronunciation: 'PRAY',
          examples: [
            { french: 'J\'ai demandé un prêt à la banque.', english: 'I asked the bank for a loan.' },
            { french: 'Le prêt est sur vingt ans.', english: 'The loan is for twenty years.' },
          ],
        },
        {
          id: 'l2-shopping-32',
          french: 'portefeuille',
          english: 'wallet',
          pronunciation: 'port-FUH-yuh',
          examples: [
            { french: 'J\'ai perdu mon portefeuille.', english: 'I lost my wallet.' },
            { french: 'Mon portefeuille est vide.', english: 'My wallet is empty.' },
          ],
        },
        {
          id: 'l2-shopping-33',
          french: 'reçu',
          english: 'receipt',
          pronunciation: 'ruh-SOO',
          examples: [
            { french: 'Gardez le reçu.', english: 'Keep the receipt.' },
            { french: 'J\'ai besoin du reçu.', english: 'I need the receipt.' },
          ],
        },
        {
          id: 'l2-shopping-34',
          french: 'livraison',
          english: 'delivery',
          pronunciation: 'lee-vray-ZON',
          examples: [
            { french: 'La livraison est gratuite.', english: 'Delivery is free.' },
            { french: 'J\'attends une livraison.', english: 'I\'m expecting a delivery.' },
          ],
        },
        {
          id: 'l2-shopping-35',
          french: 'commande',
          english: 'order',
          pronunciation: 'koh-MOND',
          examples: [
            { french: 'J\'ai passé une commande.', english: 'I placed an order.' },
            { french: 'La commande est prête.', english: 'The order is ready.' },
          ],
        },
      ],
    },

    // ─── 5. Travel & Transport (~30 words) ───
    {
      id: 'l2-travel',
      name: 'Travel & Transport',
      description: 'Get around and explore in French-speaking countries',
      words: [
        {
          id: 'l2-travel-1',
          french: 'voyage',
          english: 'trip / travel',
          pronunciation: 'vwah-YAZH',
          examples: [
            { french: 'Bon voyage !', english: 'Have a good trip!' },
            { french: 'Le voyage a duré cinq heures.', english: 'The trip lasted five hours.' },
          ],
        },
        {
          id: 'l2-travel-2',
          french: 'vacances',
          english: 'vacation / holiday',
          pronunciation: 'vah-KONS',
          examples: [
            { french: 'Je suis en vacances.', english: 'I am on vacation.' },
            { french: 'Les vacances commencent demain.', english: 'The holidays start tomorrow.' },
          ],
        },
        {
          id: 'l2-travel-3',
          french: 'passeport',
          english: 'passport',
          pronunciation: 'pas-POR',
          examples: [
            { french: 'Où est mon passeport ?', english: 'Where is my passport?' },
            { french: 'Ton passeport est expiré.', english: 'Your passport is expired.' },
          ],
        },
        {
          id: 'l2-travel-4',
          french: 'valise',
          english: 'suitcase',
          pronunciation: 'vah-LEEZ',
          examples: [
            { french: 'J\'ai fait ma valise.', english: 'I packed my suitcase.' },
            { french: 'La valise est lourde.', english: 'The suitcase is heavy.' },
          ],
        },
        {
          id: 'l2-travel-5',
          french: 'réservation',
          english: 'reservation / booking',
          pronunciation: 'ray-zair-vah-see-ON',
          examples: [
            { french: 'J\'ai une réservation.', english: 'I have a reservation.' },
            { french: 'La réservation est confirmée.', english: 'The booking is confirmed.' },
          ],
        },
        {
          id: 'l2-travel-6',
          french: 'hôtel',
          english: 'hotel',
          pronunciation: 'oh-TEL',
          examples: [
            { french: 'L\'hôtel est confortable.', english: 'The hotel is comfortable.' },
            { french: 'Nous sommes à l\'hôtel.', english: 'We are at the hotel.' },
          ],
        },
        {
          id: 'l2-travel-7',
          french: 'touriste',
          english: 'tourist',
          pronunciation: 'too-REEST',
          examples: [
            { french: 'Il y a beaucoup de touristes.', english: 'There are many tourists.' },
            { french: 'Je ne suis pas touriste.', english: 'I am not a tourist.' },
          ],
        },
        {
          id: 'l2-travel-8',
          french: 'guide',
          english: 'guide',
          pronunciation: 'GEED',
          examples: [
            { french: 'Le guide est intéressant.', english: 'The guide is interesting.' },
            { french: 'On a pris un guide touristique.', english: 'We got a tourist guide.' },
          ],
        },
        {
          id: 'l2-travel-9',
          french: 'découvrir',
          english: 'to discover',
          pronunciation: 'day-koo-VREER',
          examples: [
            { french: 'J\'aime découvrir de nouveaux endroits.', english: 'I like discovering new places.' },
            { french: 'Nous avons découvert un joli village.', english: 'We discovered a pretty village.' },
          ],
        },
        {
          id: 'l2-travel-10',
          french: 'visiter',
          english: 'to visit (a place)',
          pronunciation: 'vee-zee-TAY',
          examples: [
            { french: 'Je veux visiter Paris.', english: 'I want to visit Paris.' },
            { french: 'Nous avons visité le musée.', english: 'We visited the museum.' },
          ],
        },
        {
          id: 'l2-travel-11',
          french: 'train',
          english: 'train',
          pronunciation: 'TRAN',
          examples: [
            { french: 'Le train arrive à midi.', english: 'The train arrives at noon.' },
            { french: 'J\'ai raté le train.', english: 'I missed the train.' },
          ],
        },
        {
          id: 'l2-travel-12',
          french: 'avion',
          english: 'airplane',
          pronunciation: 'ah-vee-ON',
          examples: [
            { french: 'L\'avion décolle dans une heure.', english: 'The plane takes off in one hour.' },
            { french: 'J\'ai peur en avion.', english: 'I\'m afraid of flying.' },
          ],
        },
        {
          id: 'l2-travel-13',
          french: 'bateau',
          english: 'boat',
          pronunciation: 'bah-TOH',
          examples: [
            { french: 'On va en bateau.', english: 'We\'re going by boat.' },
            { french: 'Le bateau est grand.', english: 'The boat is big.' },
          ],
        },
        {
          id: 'l2-travel-14',
          french: 'métro',
          english: 'subway / metro',
          pronunciation: 'may-TROH',
          examples: [
            { french: 'Je prends le métro.', english: 'I take the metro.' },
            { french: 'Le métro est bondé.', english: 'The subway is packed.' },
          ],
        },
        {
          id: 'l2-travel-15',
          french: 'bus',
          english: 'bus',
          pronunciation: 'BOOS',
          examples: [
            { french: 'J\'attends le bus.', english: 'I\'m waiting for the bus.' },
            { french: 'Le bus est en retard.', english: 'The bus is late.' },
          ],
        },
        {
          id: 'l2-travel-16',
          french: 'taxi',
          english: 'taxi',
          pronunciation: 'tak-SEE',
          examples: [
            { french: 'Appelez un taxi.', english: 'Call a taxi.' },
            { french: 'Le taxi arrive.', english: 'The taxi is coming.' },
          ],
        },
        {
          id: 'l2-travel-17',
          french: 'conduire',
          english: 'to drive',
          pronunciation: 'kon-DWEER',
          examples: [
            { french: 'Je sais conduire.', english: 'I know how to drive.' },
            { french: 'Il conduit trop vite.', english: 'He drives too fast.' },
          ],
        },
        {
          id: 'l2-travel-18',
          french: 'permis',
          english: 'license / permit',
          pronunciation: 'pair-MEE',
          examples: [
            { french: 'J\'ai mon permis de conduire.', english: 'I have my driver\'s license.' },
            { french: 'Il a passé son permis.', english: 'He took his driving test.' },
          ],
        },
        {
          id: 'l2-travel-19',
          french: 'parking',
          english: 'parking lot',
          pronunciation: 'par-KEENG',
          examples: [
            { french: 'Le parking est complet.', english: 'The parking lot is full.' },
            { french: 'J\'ai garé la voiture au parking.', english: 'I parked the car in the lot.' },
          ],
        },
        {
          id: 'l2-travel-20',
          french: 'essence',
          english: 'gasoline / petrol',
          pronunciation: 'eh-SONS',
          examples: [
            { french: 'Il faut prendre de l\'essence.', english: 'We need to get gas.' },
            { french: 'L\'essence est chère.', english: 'Gas is expensive.' },
          ],
        },
        {
          id: 'l2-travel-21',
          french: 'route',
          english: 'road',
          pronunciation: 'ROOT',
          examples: [
            { french: 'La route est longue.', english: 'The road is long.' },
            { french: 'Fais attention sur la route.', english: 'Be careful on the road.' },
          ],
        },
        {
          id: 'l2-travel-22',
          french: 'autoroute',
          english: 'highway / motorway',
          pronunciation: 'oh-toh-ROOT',
          examples: [
            { french: 'L\'autoroute est gratuite ici.', english: 'The highway is free here.' },
            { french: 'Il y a un accident sur l\'autoroute.', english: 'There is an accident on the highway.' },
          ],
        },
        {
          id: 'l2-travel-23',
          french: 'direction',
          english: 'direction',
          pronunciation: 'dee-rek-see-ON',
          examples: [
            { french: 'Quelle direction ?', english: 'Which direction?' },
            { french: 'C\'est dans la bonne direction.', english: 'It\'s in the right direction.' },
          ],
        },
        {
          id: 'l2-travel-24',
          french: 'plan',
          english: 'map / plan',
          pronunciation: 'PLON',
          examples: [
            { french: 'J\'ai un plan de la ville.', english: 'I have a map of the city.' },
            { french: 'Quel est le plan ?', english: 'What is the plan?' },
          ],
        },
        {
          id: 'l2-travel-25',
          french: 'frontière',
          english: 'border',
          pronunciation: 'fron-tee-AIR',
          examples: [
            { french: 'Nous sommes à la frontière.', english: 'We are at the border.' },
            { french: 'La frontière est fermée.', english: 'The border is closed.' },
          ],
        },
        {
          id: 'l2-travel-26',
          french: 'douane',
          english: 'customs',
          pronunciation: 'DWAHN',
          examples: [
            { french: 'Nous devons passer la douane.', english: 'We have to go through customs.' },
            { french: 'La douane a vérifié mes bagages.', english: 'Customs checked my luggage.' },
          ],
        },
        {
          id: 'l2-travel-27',
          french: 'étranger',
          english: 'foreigner / abroad',
          pronunciation: 'ay-tron-ZHAY',
          examples: [
            { french: 'Il vit à l\'étranger.', english: 'He lives abroad.' },
            { french: 'C\'est un pays étranger.', english: 'It\'s a foreign country.' },
          ],
        },
        {
          id: 'l2-travel-28',
          french: 'arrivée',
          english: 'arrival',
          pronunciation: 'ah-ree-VAY',
          examples: [
            { french: 'L\'heure d\'arrivée est midi.', english: 'The arrival time is noon.' },
            { french: 'Les arrivées sont au premier étage.', english: 'Arrivals are on the first floor.' },
          ],
        },
        {
          id: 'l2-travel-29',
          french: 'départ',
          english: 'departure',
          pronunciation: 'day-PAR',
          examples: [
            { french: 'Le départ est à huit heures.', english: 'Departure is at eight.' },
            { french: 'Le hall des départs est au rez-de-chaussée.', english: 'The departures hall is on the ground floor.' },
          ],
        },
        {
          id: 'l2-travel-30',
          french: 'bagages',
          english: 'luggage',
          pronunciation: 'bah-GAZH',
          examples: [
            { french: 'Où sont mes bagages ?', english: 'Where is my luggage?' },
            { french: 'J\'ai perdu mes bagages.', english: 'I lost my luggage.' },
          ],
        },
      ],
    },

    // ─── 6. Technology & Media (~25 words) ───
    {
      id: 'l2-technology',
      name: 'Technology & Media',
      description: 'Navigate the digital world and discuss media in French',
      words: [
        {
          id: 'l2-technology-1',
          french: 'internet',
          english: 'internet',
          pronunciation: 'an-tair-NET',
          examples: [
            { french: 'J\'ai besoin d\'internet.', english: 'I need the internet.' },
            { french: 'Internet ne marche pas.', english: 'The internet is not working.' },
          ],
        },
        {
          id: 'l2-technology-2',
          french: 'site',
          english: 'website',
          pronunciation: 'SEET',
          examples: [
            { french: 'Visite ce site.', english: 'Visit this website.' },
            { french: 'Le site est en maintenance.', english: 'The site is under maintenance.' },
          ],
        },
        {
          id: 'l2-technology-3',
          french: 'application',
          english: 'app / application',
          pronunciation: 'ah-plee-kah-see-ON',
          examples: [
            { french: 'Télécharge cette application.', english: 'Download this app.' },
            { french: 'L\'application est gratuite.', english: 'The app is free.' },
          ],
        },
        {
          id: 'l2-technology-4',
          french: 'écran',
          english: 'screen',
          pronunciation: 'ay-KRON',
          examples: [
            { french: 'L\'écran est cassé.', english: 'The screen is broken.' },
            { french: 'Regarde l\'écran.', english: 'Look at the screen.' },
          ],
        },
        {
          id: 'l2-technology-5',
          french: 'clavier',
          english: 'keyboard',
          pronunciation: 'klah-vee-AY',
          examples: [
            { french: 'Le clavier est neuf.', english: 'The keyboard is new.' },
            { french: 'J\'ai renversé du café sur le clavier.', english: 'I spilled coffee on the keyboard.' },
          ],
        },
        {
          id: 'l2-technology-6',
          french: 'souris',
          english: 'mouse (computer)',
          pronunciation: 'soo-REE',
          examples: [
            { french: 'La souris ne marche plus.', english: 'The mouse doesn\'t work anymore.' },
            { french: 'Clique avec la souris.', english: 'Click with the mouse.' },
          ],
        },
        {
          id: 'l2-technology-7',
          french: 'mot de passe',
          english: 'password',
          pronunciation: 'moh duh PAS',
          examples: [
            { french: 'J\'ai oublié mon mot de passe.', english: 'I forgot my password.' },
            { french: 'Change ton mot de passe.', english: 'Change your password.' },
          ],
        },
        {
          id: 'l2-technology-8',
          french: 'télécharger',
          english: 'to download',
          pronunciation: 'tay-lay-shar-ZHAY',
          examples: [
            { french: 'Je vais télécharger le fichier.', english: 'I\'m going to download the file.' },
            { french: 'Le film est long à télécharger.', english: 'The movie takes long to download.' },
          ],
        },
        {
          id: 'l2-technology-9',
          french: 'envoyer',
          english: 'to send',
          pronunciation: 'on-vwah-YAY',
          examples: [
            { french: 'Je vais t\'envoyer un message.', english: 'I\'m going to send you a message.' },
            { french: 'Envoie-moi le document.', english: 'Send me the document.' },
          ],
        },
        {
          id: 'l2-technology-10',
          french: 'recevoir',
          english: 'to receive',
          pronunciation: 'ruh-suh-VWAR',
          examples: [
            { french: 'J\'ai reçu ton message.', english: 'I received your message.' },
            { french: 'Tu vas recevoir un courriel.', english: 'You will receive an email.' },
          ],
        },
        {
          id: 'l2-technology-11',
          french: 'message',
          english: 'message',
          pronunciation: 'meh-SAZH',
          examples: [
            { french: 'J\'ai un nouveau message.', english: 'I have a new message.' },
            { french: 'Laisse-moi un message.', english: 'Leave me a message.' },
          ],
        },
        {
          id: 'l2-technology-12',
          french: 'courriel',
          english: 'email',
          pronunciation: 'koo-ree-EL',
          examples: [
            { french: 'J\'ai envoyé un courriel.', english: 'I sent an email.' },
            { french: 'Vérifie tes courriels.', english: 'Check your emails.' },
          ],
        },
        {
          id: 'l2-technology-13',
          french: 'réseau',
          english: 'network',
          pronunciation: 'ray-ZOH',
          examples: [
            { french: 'Le réseau est lent.', english: 'The network is slow.' },
            { french: 'Je n\'ai pas de réseau.', english: 'I don\'t have any signal.' },
          ],
        },
        {
          id: 'l2-technology-14',
          french: 'journal',
          english: 'newspaper',
          pronunciation: 'zhoor-NAL',
          examples: [
            { french: 'J\'ai lu le journal.', english: 'I read the newspaper.' },
            { french: 'Le journal de ce matin.', english: 'This morning\'s newspaper.' },
          ],
        },
        {
          id: 'l2-technology-15',
          french: 'magazine',
          english: 'magazine',
          pronunciation: 'mah-gah-ZEEN',
          examples: [
            { french: 'Je lis un magazine de mode.', english: 'I\'m reading a fashion magazine.' },
            { french: 'Ce magazine est mensuel.', english: 'This magazine is monthly.' },
          ],
        },
        {
          id: 'l2-technology-16',
          french: 'radio',
          english: 'radio',
          pronunciation: 'rah-dee-OH',
          examples: [
            { french: 'J\'écoute la radio.', english: 'I listen to the radio.' },
            { french: 'Mets la radio.', english: 'Turn on the radio.' },
          ],
        },
        {
          id: 'l2-technology-17',
          french: 'émission',
          english: 'show / broadcast',
          pronunciation: 'ay-mee-see-ON',
          examples: [
            { french: 'J\'aime cette émission.', english: 'I like this show.' },
            { french: 'L\'émission commence à vingt heures.', english: 'The show starts at eight PM.' },
          ],
        },
        {
          id: 'l2-technology-18',
          french: 'chaîne',
          english: 'channel',
          pronunciation: 'SHEN',
          examples: [
            { french: 'Change de chaîne.', english: 'Change the channel.' },
            { french: 'C\'est sur quelle chaîne ?', english: 'What channel is it on?' },
          ],
        },
        {
          id: 'l2-technology-19',
          french: 'film',
          english: 'movie / film',
          pronunciation: 'FEELM',
          examples: [
            { french: 'On regarde un film ?', english: 'Shall we watch a movie?' },
            { french: 'Ce film est génial.', english: 'This movie is great.' },
          ],
        },
        {
          id: 'l2-technology-20',
          french: 'série',
          english: 'series / TV show',
          pronunciation: 'say-REE',
          examples: [
            { french: 'Je regarde une série française.', english: 'I\'m watching a French series.' },
            { french: 'Cette série a dix épisodes.', english: 'This series has ten episodes.' },
          ],
        },
        {
          id: 'l2-technology-21',
          french: 'acteur',
          english: 'actor',
          pronunciation: 'ak-TUHR',
          examples: [
            { french: 'Cet acteur est célèbre.', english: 'This actor is famous.' },
            { french: 'Elle est une bonne actrice.', english: 'She is a good actress.' },
          ],
        },
        {
          id: 'l2-technology-22',
          french: 'musique',
          english: 'music',
          pronunciation: 'moo-ZEEK',
          examples: [
            { french: 'J\'aime la musique classique.', english: 'I like classical music.' },
            { french: 'Mets de la musique.', english: 'Put on some music.' },
          ],
        },
        {
          id: 'l2-technology-23',
          french: 'chanson',
          english: 'song',
          pronunciation: 'shon-SON',
          examples: [
            { french: 'J\'aime cette chanson.', english: 'I like this song.' },
            { french: 'C\'est une chanson française.', english: 'It\'s a French song.' },
          ],
        },
        {
          id: 'l2-technology-24',
          french: 'photo',
          english: 'photo',
          pronunciation: 'foh-TOH',
          examples: [
            { french: 'Je prends une photo.', english: 'I\'m taking a photo.' },
            { french: 'Regarde cette photo.', english: 'Look at this photo.' },
          ],
        },
        {
          id: 'l2-technology-25',
          french: 'vidéo',
          english: 'video',
          pronunciation: 'vee-day-OH',
          examples: [
            { french: 'J\'ai regardé une vidéo.', english: 'I watched a video.' },
            { french: 'Cette vidéo est drôle.', english: 'This video is funny.' },
          ],
        },
      ],
    },

    // ─── 7. Cooking & Kitchen (~25 words) ───
    {
      id: 'l2-cooking',
      name: 'Cooking & Kitchen',
      description: 'Cook, prepare meals, and navigate the kitchen in French',
      words: [
        {
          id: 'l2-cooking-1',
          french: 'cuisiner',
          english: 'to cook',
          pronunciation: 'kwee-zee-NAY',
          examples: [
            { french: 'J\'aime cuisiner.', english: 'I like to cook.' },
            { french: 'Elle cuisine très bien.', english: 'She cooks very well.' },
          ],
        },
        {
          id: 'l2-cooking-2',
          french: 'recette',
          english: 'recipe',
          pronunciation: 'ruh-SET',
          examples: [
            { french: 'Tu as une bonne recette ?', english: 'Do you have a good recipe?' },
            { french: 'Je suis cette recette.', english: 'I\'m following this recipe.' },
          ],
        },
        {
          id: 'l2-cooking-3',
          french: 'ingrédient',
          english: 'ingredient',
          pronunciation: 'an-gray-dee-ON',
          examples: [
            { french: 'Il me manque un ingrédient.', english: 'I\'m missing an ingredient.' },
            { french: 'Les ingrédients sont sur la table.', english: 'The ingredients are on the table.' },
          ],
        },
        {
          id: 'l2-cooking-4',
          french: 'casserole',
          english: 'saucepan',
          pronunciation: 'kas-ROLE',
          examples: [
            { french: 'Mets l\'eau dans la casserole.', english: 'Put the water in the saucepan.' },
            { french: 'La casserole est sur le feu.', english: 'The saucepan is on the stove.' },
          ],
        },
        {
          id: 'l2-cooking-5',
          french: 'poêle',
          english: 'frying pan',
          pronunciation: 'PWAHL',
          examples: [
            { french: 'Fais chauffer la poêle.', english: 'Heat up the frying pan.' },
            { french: 'Mets du beurre dans la poêle.', english: 'Put butter in the pan.' },
          ],
        },
        {
          id: 'l2-cooking-6',
          french: 'four',
          english: 'oven',
          pronunciation: 'FOOR',
          examples: [
            { french: 'Le gâteau est au four.', english: 'The cake is in the oven.' },
            { french: 'Préchauffe le four à 180 degrés.', english: 'Preheat the oven to 180 degrees.' },
          ],
        },
        {
          id: 'l2-cooking-7',
          french: 'frigo',
          english: 'fridge',
          pronunciation: 'FREE-goh',
          examples: [
            { french: 'Mets le lait au frigo.', english: 'Put the milk in the fridge.' },
            { french: 'Le frigo est vide.', english: 'The fridge is empty.' },
          ],
        },
        {
          id: 'l2-cooking-8',
          french: 'couteau',
          english: 'knife',
          pronunciation: 'koo-TOH',
          examples: [
            { french: 'Passe-moi le couteau.', english: 'Pass me the knife.' },
            { french: 'Ce couteau est bien aiguisé.', english: 'This knife is well sharpened.' },
          ],
        },
        {
          id: 'l2-cooking-9',
          french: 'fourchette',
          english: 'fork',
          pronunciation: 'foor-SHET',
          examples: [
            { french: 'Il me faut une fourchette.', english: 'I need a fork.' },
            { french: 'Mange avec ta fourchette.', english: 'Eat with your fork.' },
          ],
        },
        {
          id: 'l2-cooking-10',
          french: 'cuillère',
          english: 'spoon',
          pronunciation: 'kwee-AIR',
          examples: [
            { french: 'Donne-moi une cuillère.', english: 'Give me a spoon.' },
            { french: 'Une cuillère à soupe de sucre.', english: 'A tablespoon of sugar.' },
          ],
        },
        {
          id: 'l2-cooking-11',
          french: 'assiette',
          english: 'plate',
          pronunciation: 'ah-see-ET',
          examples: [
            { french: 'Mets les assiettes sur la table.', english: 'Put the plates on the table.' },
            { french: 'L\'assiette est sale.', english: 'The plate is dirty.' },
          ],
        },
        {
          id: 'l2-cooking-12',
          french: 'verre',
          english: 'glass',
          pronunciation: 'VAIR',
          examples: [
            { french: 'Un verre d\'eau, s\'il vous plaît.', english: 'A glass of water, please.' },
            { french: 'J\'ai cassé un verre.', english: 'I broke a glass.' },
          ],
        },
        {
          id: 'l2-cooking-13',
          french: 'tasse',
          english: 'cup / mug',
          pronunciation: 'TAS',
          examples: [
            { french: 'Une tasse de café.', english: 'A cup of coffee.' },
            { french: 'La tasse est chaude.', english: 'The cup is hot.' },
          ],
        },
        {
          id: 'l2-cooking-14',
          french: 'bouteille',
          english: 'bottle',
          pronunciation: 'boo-TAY',
          examples: [
            { french: 'Ouvre la bouteille.', english: 'Open the bottle.' },
            { french: 'Une bouteille de vin rouge.', english: 'A bottle of red wine.' },
          ],
        },
        {
          id: 'l2-cooking-15',
          french: 'huile',
          english: 'oil',
          pronunciation: 'WHEEL',
          examples: [
            { french: 'Ajoute de l\'huile d\'olive.', english: 'Add some olive oil.' },
            { french: 'L\'huile est chaude.', english: 'The oil is hot.' },
          ],
        },
        {
          id: 'l2-cooking-16',
          french: 'beurre',
          english: 'butter',
          pronunciation: 'BUHR',
          examples: [
            { french: 'Mets du beurre sur le pain.', english: 'Put butter on the bread.' },
            { french: 'Je préfère le beurre salé.', english: 'I prefer salted butter.' },
          ],
        },
        {
          id: 'l2-cooking-17',
          french: 'farine',
          english: 'flour',
          pronunciation: 'fah-REEN',
          examples: [
            { french: 'Il faut de la farine pour le gâteau.', english: 'You need flour for the cake.' },
            { french: 'Ajoute deux cent grammes de farine.', english: 'Add two hundred grams of flour.' },
          ],
        },
        {
          id: 'l2-cooking-18',
          french: 'oeuf',
          english: 'egg',
          pronunciation: 'UHF',
          examples: [
            { french: 'Je mange un oeuf au petit déjeuner.', english: 'I eat an egg for breakfast.' },
            { french: 'Ajoute trois oeufs.', english: 'Add three eggs.' },
          ],
        },
        {
          id: 'l2-cooking-19',
          french: 'cru',
          english: 'raw',
          pronunciation: 'KROO',
          examples: [
            { french: 'Le poisson est cru.', english: 'The fish is raw.' },
            { french: 'Je n\'aime pas la viande crue.', english: 'I don\'t like raw meat.' },
          ],
        },
        {
          id: 'l2-cooking-20',
          french: 'cuit',
          english: 'cooked',
          pronunciation: 'KWEE',
          examples: [
            { french: 'Le poulet est bien cuit.', english: 'The chicken is well cooked.' },
            { french: 'Les légumes sont cuits.', english: 'The vegetables are cooked.' },
          ],
        },
        {
          id: 'l2-cooking-21',
          french: 'bouillir',
          english: 'to boil',
          pronunciation: 'boo-YEER',
          examples: [
            { french: 'L\'eau bout.', english: 'The water is boiling.' },
            { french: 'Fais bouillir les pâtes.', english: 'Boil the pasta.' },
          ],
        },
        {
          id: 'l2-cooking-22',
          french: 'griller',
          english: 'to grill / to toast',
          pronunciation: 'gree-YAY',
          examples: [
            { french: 'Je vais griller la viande.', english: 'I\'m going to grill the meat.' },
            { french: 'Le pain est grillé.', english: 'The bread is toasted.' },
          ],
        },
        {
          id: 'l2-cooking-23',
          french: 'couper',
          english: 'to cut',
          pronunciation: 'koo-PAY',
          examples: [
            { french: 'Coupe les légumes.', english: 'Cut the vegetables.' },
            { french: 'Je me suis coupé le doigt.', english: 'I cut my finger.' },
          ],
        },
        {
          id: 'l2-cooking-24',
          french: 'mélanger',
          english: 'to mix',
          pronunciation: 'may-lon-ZHAY',
          examples: [
            { french: 'Mélange bien la pâte.', english: 'Mix the batter well.' },
            { french: 'Il faut mélanger les ingrédients.', english: 'You need to mix the ingredients.' },
          ],
        },
        {
          id: 'l2-cooking-25',
          french: 'ajouter',
          english: 'to add',
          pronunciation: 'ah-zhoo-TAY',
          examples: [
            { french: 'Ajoute du sel.', english: 'Add some salt.' },
            { french: 'J\'ai ajouté trop de sucre.', english: 'I added too much sugar.' },
          ],
        },
        {
          id: 'l2-cooking-26',
          french: 'épice',
          english: 'spice',
          pronunciation: 'ay-PEES',
          examples: [
            { french: 'J\'aime les épices.', english: 'I like spices.' },
            { french: 'Ajoute des épices au plat.', english: 'Add spices to the dish.' },
          ],
        },
        {
          id: 'l2-cooking-27',
          french: 'goûter',
          english: 'to taste',
          pronunciation: 'goo-TAY',
          examples: [
            { french: 'Goûte la soupe.', english: 'Taste the soup.' },
            { french: 'Tu veux goûter ?', english: 'Do you want to taste?' },
          ],
        },
        {
          id: 'l2-cooking-28',
          french: 'servir',
          english: 'to serve',
          pronunciation: 'sair-VEER',
          examples: [
            { french: 'Je vais servir le dîner.', english: 'I\'m going to serve dinner.' },
            { french: 'On sert le dessert.', english: 'We\'re serving dessert.' },
          ],
        },
        {
          id: 'l2-cooking-29',
          french: 'congeler',
          english: 'to freeze',
          pronunciation: 'kon-zhuh-LAY',
          examples: [
            { french: 'Je vais congeler la viande.', english: 'I\'m going to freeze the meat.' },
            { french: 'Les légumes sont congelés.', english: 'The vegetables are frozen.' },
          ],
        },
        {
          id: 'l2-cooking-30',
          french: 'pâte',
          english: 'dough / pastry',
          pronunciation: 'PAHT',
          examples: [
            { french: 'La pâte est prête.', english: 'The dough is ready.' },
            { french: 'Étale la pâte sur la table.', english: 'Roll out the dough on the table.' },
          ],
        },
      ],
    },

    // ─── 8. Clothing & Appearance (~25 words) ───
    {
      id: 'l2-clothing',
      name: 'Clothing & Appearance',
      description: 'Describe what people wear and how they look',
      words: [
        {
          id: 'l2-clothing-1',
          french: 'vêtement',
          english: 'clothing / garment',
          pronunciation: 'vet-MON',
          examples: [
            { french: 'J\'ai acheté de nouveaux vêtements.', english: 'I bought new clothes.' },
            { french: 'Ce vêtement est confortable.', english: 'This garment is comfortable.' },
          ],
        },
        {
          id: 'l2-clothing-2',
          french: 'chemise',
          english: 'shirt',
          pronunciation: 'shuh-MEEZ',
          examples: [
            { french: 'Il porte une chemise blanche.', english: 'He wears a white shirt.' },
            { french: 'Cette chemise est trop grande.', english: 'This shirt is too big.' },
          ],
        },
        {
          id: 'l2-clothing-3',
          french: 'pantalon',
          english: 'pants / trousers',
          pronunciation: 'pon-tah-LON',
          examples: [
            { french: 'Ce pantalon est neuf.', english: 'These pants are new.' },
            { french: 'J\'ai besoin d\'un pantalon noir.', english: 'I need black pants.' },
          ],
        },
        {
          id: 'l2-clothing-4',
          french: 'robe',
          english: 'dress',
          pronunciation: 'ROB',
          examples: [
            { french: 'Elle porte une belle robe.', english: 'She wears a beautiful dress.' },
            { french: 'Cette robe est élégante.', english: 'This dress is elegant.' },
          ],
        },
        {
          id: 'l2-clothing-5',
          french: 'jupe',
          english: 'skirt',
          pronunciation: 'ZHOOP',
          examples: [
            { french: 'Elle porte une jupe courte.', english: 'She wears a short skirt.' },
            { french: 'Cette jupe est à la mode.', english: 'This skirt is fashionable.' },
          ],
        },
        {
          id: 'l2-clothing-6',
          french: 'manteau',
          english: 'coat',
          pronunciation: 'mon-TOH',
          examples: [
            { french: 'Mets ton manteau, il fait froid.', english: 'Put on your coat, it\'s cold.' },
            { french: 'J\'ai un nouveau manteau.', english: 'I have a new coat.' },
          ],
        },
        {
          id: 'l2-clothing-7',
          french: 'veste',
          english: 'jacket',
          pronunciation: 'VEST',
          examples: [
            { french: 'J\'ai oublié ma veste.', english: 'I forgot my jacket.' },
            { french: 'Cette veste te va bien.', english: 'This jacket suits you.' },
          ],
        },
        {
          id: 'l2-clothing-8',
          french: 'chaussure',
          english: 'shoe',
          pronunciation: 'shoh-SOOR',
          examples: [
            { french: 'Mets tes chaussures.', english: 'Put on your shoes.' },
            { french: 'Ces chaussures sont confortables.', english: 'These shoes are comfortable.' },
          ],
        },
        {
          id: 'l2-clothing-9',
          french: 'chapeau',
          english: 'hat',
          pronunciation: 'shah-POH',
          examples: [
            { french: 'Il porte un chapeau.', english: 'He wears a hat.' },
            { french: 'Enlève ton chapeau.', english: 'Take off your hat.' },
          ],
        },
        {
          id: 'l2-clothing-10',
          french: 'ceinture',
          english: 'belt',
          pronunciation: 'san-TOOR',
          examples: [
            { french: 'J\'ai besoin d\'une ceinture.', english: 'I need a belt.' },
            { french: 'La ceinture est en cuir.', english: 'The belt is made of leather.' },
          ],
        },
        {
          id: 'l2-clothing-11',
          french: 'lunettes',
          english: 'glasses',
          pronunciation: 'loo-NET',
          examples: [
            { french: 'Je porte des lunettes.', english: 'I wear glasses.' },
            { french: 'Où sont mes lunettes ?', english: 'Where are my glasses?' },
          ],
        },
        {
          id: 'l2-clothing-12',
          french: 'bijou',
          english: 'jewel / jewelry',
          pronunciation: 'bee-ZHOO',
          examples: [
            { french: 'Elle porte de beaux bijoux.', english: 'She wears beautiful jewelry.' },
            { french: 'C\'est un bijou précieux.', english: 'It\'s a precious jewel.' },
          ],
        },
        {
          id: 'l2-clothing-13',
          french: 'mode',
          english: 'fashion',
          pronunciation: 'MOD',
          examples: [
            { french: 'C\'est à la mode.', english: 'It\'s fashionable.' },
            { french: 'Elle suit la mode.', english: 'She follows fashion.' },
          ],
        },
        {
          id: 'l2-clothing-14',
          french: 'élégant',
          english: 'elegant',
          pronunciation: 'ay-lay-GON',
          examples: [
            { french: 'Tu es très élégant ce soir.', english: 'You are very elegant tonight.' },
            { french: 'C\'est un restaurant élégant.', english: 'It\'s an elegant restaurant.' },
          ],
        },
        {
          id: 'l2-clothing-15',
          french: 'porter',
          english: 'to wear / to carry',
          pronunciation: 'por-TAY',
          examples: [
            { french: 'Je porte un pull bleu.', english: 'I\'m wearing a blue sweater.' },
            { french: 'Porte cette valise.', english: 'Carry this suitcase.' },
          ],
        },
        {
          id: 'l2-clothing-16',
          french: 'habiller',
          english: 'to dress',
          pronunciation: 'ah-bee-YAY',
          examples: [
            { french: 'Je m\'habille vite.', english: 'I get dressed quickly.' },
            { french: 'Elle habille ses enfants.', english: 'She dresses her children.' },
          ],
        },
        {
          id: 'l2-clothing-17',
          french: 'déshabiller',
          english: 'to undress',
          pronunciation: 'day-zah-bee-YAY',
          examples: [
            { french: 'Le bébé se déshabille tout seul.', english: 'The baby undresses by himself.' },
            { french: 'Déshabille-toi et mets ton pyjama.', english: 'Get undressed and put on your pajamas.' },
          ],
        },
        {
          id: 'l2-clothing-18',
          french: 'couleur',
          english: 'color',
          pronunciation: 'koo-LUHR',
          examples: [
            { french: 'Quelle couleur préfères-tu ?', english: 'Which color do you prefer?' },
            { french: 'J\'aime les couleurs vives.', english: 'I like bright colors.' },
          ],
        },
        {
          id: 'l2-clothing-19',
          french: 'tissu',
          english: 'fabric / cloth',
          pronunciation: 'tee-SOO',
          examples: [
            { french: 'Ce tissu est doux.', english: 'This fabric is soft.' },
            { french: 'C\'est un tissu naturel.', english: 'It\'s a natural fabric.' },
          ],
        },
        {
          id: 'l2-clothing-20',
          french: 'coton',
          english: 'cotton',
          pronunciation: 'koh-TON',
          examples: [
            { french: 'Cette chemise est en coton.', english: 'This shirt is made of cotton.' },
            { french: 'Je préfère le coton.', english: 'I prefer cotton.' },
          ],
        },
        {
          id: 'l2-clothing-21',
          french: 'laine',
          english: 'wool',
          pronunciation: 'LEN',
          examples: [
            { french: 'Ce pull est en laine.', english: 'This sweater is made of wool.' },
            { french: 'La laine tient chaud.', english: 'Wool keeps you warm.' },
          ],
        },
        {
          id: 'l2-clothing-22',
          french: 'cuir',
          english: 'leather',
          pronunciation: 'KWEER',
          examples: [
            { french: 'Une veste en cuir.', english: 'A leather jacket.' },
            { french: 'Le cuir est résistant.', english: 'Leather is durable.' },
          ],
        },
        {
          id: 'l2-clothing-23',
          french: 'soie',
          english: 'silk',
          pronunciation: 'SWAH',
          examples: [
            { french: 'Une écharpe en soie.', english: 'A silk scarf.' },
            { french: 'La soie est douce.', english: 'Silk is soft.' },
          ],
        },
        {
          id: 'l2-clothing-24',
          french: 'rayé',
          english: 'striped',
          pronunciation: 'ray-YAY',
          examples: [
            { french: 'Il porte une chemise rayée.', english: 'He wears a striped shirt.' },
            { french: 'J\'aime les motifs rayés.', english: 'I like striped patterns.' },
          ],
        },
        {
          id: 'l2-clothing-25',
          french: 'serré',
          english: 'tight',
          pronunciation: 'say-RAY',
          examples: [
            { french: 'Ce pantalon est trop serré.', english: 'These pants are too tight.' },
            { french: 'La jupe est un peu serrée.', english: 'The skirt is a bit tight.' },
          ],
        },
      ],
    },

    // ─── 9. Nature & Environment (~25 words) ───
    {
      id: 'l2-nature',
      name: 'Nature & Environment',
      description: 'Talk about the natural world and environmental issues',
      words: [
        {
          id: 'l2-nature-1',
          french: 'montagne',
          english: 'mountain',
          pronunciation: 'mon-TAH-nyuh',
          examples: [
            { french: 'La montagne est haute.', english: 'The mountain is high.' },
            { french: 'Nous allons à la montagne.', english: 'We\'re going to the mountains.' },
          ],
        },
        {
          id: 'l2-nature-2',
          french: 'rivière',
          english: 'river',
          pronunciation: 'ree-vee-AIR',
          examples: [
            { french: 'La rivière coule doucement.', english: 'The river flows gently.' },
            { french: 'On a nagé dans la rivière.', english: 'We swam in the river.' },
          ],
        },
        {
          id: 'l2-nature-3',
          french: 'lac',
          english: 'lake',
          pronunciation: 'LAK',
          examples: [
            { french: 'Le lac est magnifique.', english: 'The lake is magnificent.' },
            { french: 'On se promène autour du lac.', english: 'We walk around the lake.' },
          ],
        },
        {
          id: 'l2-nature-4',
          french: 'forêt',
          english: 'forest',
          pronunciation: 'foh-RAY',
          examples: [
            { french: 'La forêt est dense.', english: 'The forest is dense.' },
            { french: 'On se promène dans la forêt.', english: 'We walk in the forest.' },
          ],
        },
        {
          id: 'l2-nature-5',
          french: 'campagne',
          english: 'countryside',
          pronunciation: 'kon-PAH-nyuh',
          examples: [
            { french: 'J\'aime la campagne.', english: 'I love the countryside.' },
            { french: 'On vit à la campagne.', english: 'We live in the countryside.' },
          ],
        },
        {
          id: 'l2-nature-6',
          french: 'île',
          english: 'island',
          pronunciation: 'EEL',
          examples: [
            { french: 'C\'est une petite île.', english: 'It\'s a small island.' },
            { french: 'Nous avons visité une île.', english: 'We visited an island.' },
          ],
        },
        {
          id: 'l2-nature-7',
          french: 'désert',
          english: 'desert',
          pronunciation: 'day-ZAIR',
          examples: [
            { french: 'Le désert est immense.', english: 'The desert is immense.' },
            { french: 'Il fait très chaud dans le désert.', english: 'It\'s very hot in the desert.' },
          ],
        },
        {
          id: 'l2-nature-8',
          french: 'climat',
          english: 'climate',
          pronunciation: 'klee-MAH',
          examples: [
            { french: 'Le climat est tropical.', english: 'The climate is tropical.' },
            { french: 'Le climat change.', english: 'The climate is changing.' },
          ],
        },
        {
          id: 'l2-nature-9',
          french: 'saison',
          english: 'season',
          pronunciation: 'say-ZON',
          examples: [
            { french: 'Quelle est ta saison préférée ?', english: 'What is your favorite season?' },
            { french: 'Il y a quatre saisons.', english: 'There are four seasons.' },
          ],
        },
        {
          id: 'l2-nature-10',
          french: 'printemps',
          english: 'spring',
          pronunciation: 'pran-TON',
          examples: [
            { french: 'Le printemps est ma saison préférée.', english: 'Spring is my favorite season.' },
            { french: 'Au printemps, les fleurs poussent.', english: 'In spring, flowers grow.' },
          ],
        },
        {
          id: 'l2-nature-11',
          french: 'été',
          english: 'summer',
          pronunciation: 'ay-TAY',
          examples: [
            { french: 'En été, il fait chaud.', english: 'In summer, it\'s hot.' },
            { french: 'J\'adore l\'été.', english: 'I love summer.' },
          ],
        },
        {
          id: 'l2-nature-12',
          french: 'automne',
          english: 'autumn / fall',
          pronunciation: 'oh-TON',
          examples: [
            { french: 'En automne, les feuilles tombent.', english: 'In autumn, the leaves fall.' },
            { french: 'L\'automne est beau.', english: 'Autumn is beautiful.' },
          ],
        },
        {
          id: 'l2-nature-13',
          french: 'hiver',
          english: 'winter',
          pronunciation: 'ee-VAIR',
          examples: [
            { french: 'En hiver, il fait froid.', english: 'In winter, it\'s cold.' },
            { french: 'Cet hiver est rude.', english: 'This winter is harsh.' },
          ],
        },
        {
          id: 'l2-nature-14',
          french: 'pollution',
          english: 'pollution',
          pronunciation: 'poh-loo-see-ON',
          examples: [
            { french: 'La pollution est un problème.', english: 'Pollution is a problem.' },
            { french: 'Il faut réduire la pollution.', english: 'We must reduce pollution.' },
          ],
        },
        {
          id: 'l2-nature-15',
          french: 'environnement',
          english: 'environment',
          pronunciation: 'on-vee-ron-MON',
          examples: [
            { french: 'Protégeons l\'environnement.', english: 'Let\'s protect the environment.' },
            { french: 'L\'environnement est en danger.', english: 'The environment is in danger.' },
          ],
        },
        {
          id: 'l2-nature-16',
          french: 'protéger',
          english: 'to protect',
          pronunciation: 'pro-tay-ZHAY',
          examples: [
            { french: 'Il faut protéger la nature.', english: 'We must protect nature.' },
            { french: 'On doit protéger les animaux.', english: 'We must protect animals.' },
          ],
        },
        {
          id: 'l2-nature-17',
          french: 'recycler',
          english: 'to recycle',
          pronunciation: 'ruh-see-KLAY',
          examples: [
            { french: 'Je recycle le papier et le verre.', english: 'I recycle paper and glass.' },
            { french: 'Il est important de recycler.', english: 'It\'s important to recycle.' },
          ],
        },
        {
          id: 'l2-nature-18',
          french: 'énergie',
          english: 'energy',
          pronunciation: 'ay-nair-ZHEE',
          examples: [
            { french: 'L\'énergie solaire est propre.', english: 'Solar energy is clean.' },
            { french: 'Il faut économiser l\'énergie.', english: 'We must save energy.' },
          ],
        },
        {
          id: 'l2-nature-19',
          french: 'plante',
          english: 'plant',
          pronunciation: 'PLONT',
          examples: [
            { french: 'J\'arrose mes plantes.', english: 'I water my plants.' },
            { french: 'Cette plante est belle.', english: 'This plant is beautiful.' },
          ],
        },
        {
          id: 'l2-nature-20',
          french: 'terre',
          english: 'earth / ground',
          pronunciation: 'TAIR',
          examples: [
            { french: 'La Terre tourne autour du soleil.', english: 'The Earth revolves around the sun.' },
            { french: 'Il est tombé par terre.', english: 'He fell to the ground.' },
          ],
        },
        {
          id: 'l2-nature-21',
          french: 'pierre',
          english: 'stone / rock',
          pronunciation: 'pee-AIR',
          examples: [
            { french: 'Il a lancé une pierre.', english: 'He threw a stone.' },
            { french: 'La maison est en pierre.', english: 'The house is made of stone.' },
          ],
        },
        {
          id: 'l2-nature-22',
          french: 'sable',
          english: 'sand',
          pronunciation: 'SAH-bluh',
          examples: [
            { french: 'Les enfants jouent dans le sable.', english: 'The children play in the sand.' },
            { french: 'La plage a du sable blanc.', english: 'The beach has white sand.' },
          ],
        },
        {
          id: 'l2-nature-23',
          french: 'vague',
          english: 'wave',
          pronunciation: 'VAG',
          examples: [
            { french: 'Les vagues sont grandes aujourd\'hui.', english: 'The waves are big today.' },
            { french: 'J\'aime regarder les vagues.', english: 'I like watching the waves.' },
          ],
        },
        {
          id: 'l2-nature-24',
          french: 'étoile',
          english: 'star',
          pronunciation: 'ay-TWAHL',
          examples: [
            { french: 'Les étoiles brillent.', english: 'The stars are shining.' },
            { french: 'Il y a beaucoup d\'étoiles ce soir.', english: 'There are many stars tonight.' },
          ],
        },
        {
          id: 'l2-nature-25',
          french: 'lune',
          english: 'moon',
          pronunciation: 'LOON',
          examples: [
            { french: 'La lune est pleine ce soir.', english: 'The moon is full tonight.' },
            { french: 'Regarde la lune.', english: 'Look at the moon.' },
          ],
        },
        {
          id: 'l2-nature-26',
          french: 'nuage',
          english: 'cloud',
          pronunciation: 'noo-AZH',
          examples: [
            { french: 'Il y a des nuages dans le ciel.', english: 'There are clouds in the sky.' },
            { french: 'Les nuages sont gris.', english: 'The clouds are grey.' },
          ],
        },
        {
          id: 'l2-nature-27',
          french: 'orage',
          english: 'storm',
          pronunciation: 'oh-RAZH',
          examples: [
            { french: 'Il y a un orage ce soir.', english: 'There is a storm tonight.' },
            { french: 'L\'orage approche.', english: 'The storm is coming.' },
          ],
        },
        {
          id: 'l2-nature-28',
          french: 'arc-en-ciel',
          english: 'rainbow',
          pronunciation: 'ark-on-see-EL',
          examples: [
            { french: 'Il y a un arc-en-ciel.', english: 'There is a rainbow.' },
            { french: 'L\'arc-en-ciel est magnifique.', english: 'The rainbow is magnificent.' },
          ],
        },
        {
          id: 'l2-nature-29',
          french: 'inondation',
          english: 'flood',
          pronunciation: 'ee-non-dah-see-ON',
          examples: [
            { french: 'Il y a eu une inondation.', english: 'There was a flood.' },
            { french: 'Les inondations sont fréquentes ici.', english: 'Floods are frequent here.' },
          ],
        },
        {
          id: 'l2-nature-30',
          french: 'côte',
          english: 'coast',
          pronunciation: 'KOHT',
          examples: [
            { french: 'Nous habitons sur la côte.', english: 'We live on the coast.' },
            { french: 'La côte est belle.', english: 'The coast is beautiful.' },
          ],
        },
      ],
    },

    // ─── 10. House & Furniture (~25 words) ───
    {
      id: 'l2-house',
      name: 'House & Furniture',
      description: 'Describe your home, rooms, and household items',
      words: [
        {
          id: 'l2-house-1',
          french: 'salon',
          english: 'living room',
          pronunciation: 'sah-LON',
          examples: [
            { french: 'On est dans le salon.', english: 'We are in the living room.' },
            { french: 'Le salon est spacieux.', english: 'The living room is spacious.' },
          ],
        },
        {
          id: 'l2-house-2',
          french: 'salle à manger',
          english: 'dining room',
          pronunciation: 'sal ah mon-ZHAY',
          examples: [
            { french: 'On mange dans la salle à manger.', english: 'We eat in the dining room.' },
            { french: 'La salle à manger est grande.', english: 'The dining room is large.' },
          ],
        },
        {
          id: 'l2-house-3',
          french: 'couloir',
          english: 'hallway / corridor',
          pronunciation: 'koo-LWAR',
          examples: [
            { french: 'Le couloir est étroit.', english: 'The hallway is narrow.' },
            { french: 'Il y a un tableau dans le couloir.', english: 'There is a painting in the hallway.' },
          ],
        },
        {
          id: 'l2-house-4',
          french: 'escalier',
          english: 'stairs / staircase',
          pronunciation: 'es-kah-lee-AY',
          examples: [
            { french: 'Monte les escaliers.', english: 'Go up the stairs.' },
            { french: 'L\'escalier est raide.', english: 'The staircase is steep.' },
          ],
        },
        {
          id: 'l2-house-5',
          french: 'étage',
          english: 'floor / story',
          pronunciation: 'ay-TAZH',
          examples: [
            { french: 'J\'habite au troisième étage.', english: 'I live on the third floor.' },
            { french: 'La maison a deux étages.', english: 'The house has two floors.' },
          ],
        },
        {
          id: 'l2-house-6',
          french: 'cave',
          english: 'cellar / basement',
          pronunciation: 'KAV',
          examples: [
            { french: 'Le vin est dans la cave.', english: 'The wine is in the cellar.' },
            { french: 'La cave est humide.', english: 'The basement is damp.' },
          ],
        },
        {
          id: 'l2-house-7',
          french: 'grenier',
          english: 'attic',
          pronunciation: 'gruh-nee-AY',
          examples: [
            { french: 'Il y a de vieilles choses au grenier.', english: 'There are old things in the attic.' },
            { french: 'Le grenier est poussiéreux.', english: 'The attic is dusty.' },
          ],
        },
        {
          id: 'l2-house-8',
          french: 'toit',
          english: 'roof',
          pronunciation: 'TWAH',
          examples: [
            { french: 'Le toit est rouge.', english: 'The roof is red.' },
            { french: 'Il faut réparer le toit.', english: 'The roof needs to be repaired.' },
          ],
        },
        {
          id: 'l2-house-9',
          french: 'mur',
          english: 'wall',
          pronunciation: 'MOOR',
          examples: [
            { french: 'Le mur est blanc.', english: 'The wall is white.' },
            { french: 'Il y a un tableau sur le mur.', english: 'There is a painting on the wall.' },
          ],
        },
        {
          id: 'l2-house-10',
          french: 'sol',
          english: 'floor / ground',
          pronunciation: 'SOL',
          examples: [
            { french: 'Le sol est propre.', english: 'The floor is clean.' },
            { french: 'Il y a un tapis sur le sol.', english: 'There is a rug on the floor.' },
          ],
        },
        {
          id: 'l2-house-11',
          french: 'plafond',
          english: 'ceiling',
          pronunciation: 'plah-FON',
          examples: [
            { french: 'Le plafond est haut.', english: 'The ceiling is high.' },
            { french: 'Il y a une tache au plafond.', english: 'There is a stain on the ceiling.' },
          ],
        },
        {
          id: 'l2-house-12',
          french: 'canapé',
          english: 'sofa / couch',
          pronunciation: 'kah-nah-PAY',
          examples: [
            { french: 'Je suis assis sur le canapé.', english: 'I\'m sitting on the couch.' },
            { french: 'Le canapé est confortable.', english: 'The sofa is comfortable.' },
          ],
        },
        {
          id: 'l2-house-13',
          french: 'armoire',
          english: 'wardrobe / closet',
          pronunciation: 'ar-MWAR',
          examples: [
            { french: 'Mes vêtements sont dans l\'armoire.', english: 'My clothes are in the wardrobe.' },
            { french: 'L\'armoire est pleine.', english: 'The closet is full.' },
          ],
        },
        {
          id: 'l2-house-14',
          french: 'étagère',
          english: 'shelf',
          pronunciation: 'ay-tah-ZHAIR',
          examples: [
            { french: 'Les livres sont sur l\'étagère.', english: 'The books are on the shelf.' },
            { french: 'J\'ai monté une étagère.', english: 'I put up a shelf.' },
          ],
        },
        {
          id: 'l2-house-15',
          french: 'miroir',
          english: 'mirror',
          pronunciation: 'mee-RWAR',
          examples: [
            { french: 'Je me regarde dans le miroir.', english: 'I look at myself in the mirror.' },
            { french: 'Le miroir est cassé.', english: 'The mirror is broken.' },
          ],
        },
        {
          id: 'l2-house-16',
          french: 'rideau',
          english: 'curtain',
          pronunciation: 'ree-DOH',
          examples: [
            { french: 'Ouvre les rideaux.', english: 'Open the curtains.' },
            { french: 'Les rideaux sont bleus.', english: 'The curtains are blue.' },
          ],
        },
        {
          id: 'l2-house-17',
          french: 'tapis',
          english: 'rug / carpet',
          pronunciation: 'tah-PEE',
          examples: [
            { french: 'Le tapis est doux.', english: 'The rug is soft.' },
            { french: 'Il y a un tapis dans le salon.', english: 'There is a rug in the living room.' },
          ],
        },
        {
          id: 'l2-house-18',
          french: 'lampe',
          english: 'lamp',
          pronunciation: 'LOMP',
          examples: [
            { french: 'Allume la lampe.', english: 'Turn on the lamp.' },
            { french: 'La lampe est éteinte.', english: 'The lamp is off.' },
          ],
        },
        {
          id: 'l2-house-19',
          french: 'chauffage',
          english: 'heating',
          pronunciation: 'shoh-FAZH',
          examples: [
            { french: 'Mets le chauffage.', english: 'Turn on the heating.' },
            { french: 'Le chauffage ne marche pas.', english: 'The heating isn\'t working.' },
          ],
        },
        {
          id: 'l2-house-20',
          french: 'climatisation',
          english: 'air conditioning',
          pronunciation: 'klee-mah-tee-zah-see-ON',
          examples: [
            { french: 'La climatisation est en panne.', english: 'The air conditioning is broken.' },
            { french: 'Mets la climatisation.', english: 'Turn on the air conditioning.' },
          ],
        },
        {
          id: 'l2-house-21',
          french: 'propre',
          english: 'clean',
          pronunciation: 'PROP-ruh',
          examples: [
            { french: 'La maison est propre.', english: 'The house is clean.' },
            { french: 'Tes mains sont propres ?', english: 'Are your hands clean?' },
          ],
        },
        {
          id: 'l2-house-22',
          french: 'sale',
          english: 'dirty',
          pronunciation: 'SAL',
          examples: [
            { french: 'La cuisine est sale.', english: 'The kitchen is dirty.' },
            { french: 'Ne touche pas, c\'est sale.', english: 'Don\'t touch, it\'s dirty.' },
          ],
        },
        {
          id: 'l2-house-23',
          french: 'ranger',
          english: 'to tidy up',
          pronunciation: 'ron-ZHAY',
          examples: [
            { french: 'Range ta chambre.', english: 'Tidy up your room.' },
            { french: 'J\'ai rangé la cuisine.', english: 'I tidied up the kitchen.' },
          ],
        },
        {
          id: 'l2-house-24',
          french: 'nettoyer',
          english: 'to clean',
          pronunciation: 'neh-twah-YAY',
          examples: [
            { french: 'Je nettoie la maison.', english: 'I\'m cleaning the house.' },
            { french: 'Il faut nettoyer le sol.', english: 'The floor needs to be cleaned.' },
          ],
        },
        {
          id: 'l2-house-25',
          french: 'déménager',
          english: 'to move (house)',
          pronunciation: 'day-may-nah-ZHAY',
          examples: [
            { french: 'Nous allons déménager.', english: 'We are going to move.' },
            { french: 'J\'ai déménagé le mois dernier.', english: 'I moved last month.' },
          ],
        },
      ],
    },

    // ─── 11. Social & Relationships (~25 words) ───
    {
      id: 'l2-social',
      name: 'Social & Relationships',
      description: 'Discuss relationships, events, and social interactions',
      words: [
        {
          id: 'l2-social-1',
          french: 'rencontre',
          english: 'meeting / encounter',
          pronunciation: 'ron-KONT-ruh',
          examples: [
            { french: 'C\'est une belle rencontre.', english: 'It\'s a beautiful encounter.' },
            { french: 'Notre rencontre a changé ma vie.', english: 'Our meeting changed my life.' },
          ],
        },
        {
          id: 'l2-social-2',
          french: 'relation',
          english: 'relationship',
          pronunciation: 'ruh-lah-see-ON',
          examples: [
            { french: 'Ils ont une bonne relation.', english: 'They have a good relationship.' },
            { french: 'La relation est compliquée.', english: 'The relationship is complicated.' },
          ],
        },
        {
          id: 'l2-social-3',
          french: 'mariage',
          english: 'marriage / wedding',
          pronunciation: 'mah-ree-AZH',
          examples: [
            { french: 'Le mariage est samedi.', english: 'The wedding is on Saturday.' },
            { french: 'Ils fêtent leur mariage.', english: 'They are celebrating their wedding.' },
          ],
        },
        {
          id: 'l2-social-4',
          french: 'divorce',
          english: 'divorce',
          pronunciation: 'dee-VORS',
          examples: [
            { french: 'Ils sont en instance de divorce.', english: 'They are in the process of divorcing.' },
            { french: 'Le divorce a été difficile.', english: 'The divorce was difficult.' },
          ],
        },
        {
          id: 'l2-social-5',
          french: 'fête',
          english: 'party / celebration',
          pronunciation: 'FET',
          examples: [
            { french: 'On organise une fête.', english: 'We\'re organizing a party.' },
            { french: 'Bonne fête !', english: 'Happy celebration!' },
          ],
        },
        {
          id: 'l2-social-6',
          french: 'invitation',
          english: 'invitation',
          pronunciation: 'an-vee-tah-see-ON',
          examples: [
            { french: 'J\'ai reçu une invitation.', english: 'I received an invitation.' },
            { french: 'Merci pour l\'invitation.', english: 'Thank you for the invitation.' },
          ],
        },
        {
          id: 'l2-social-7',
          french: 'cadeau',
          english: 'gift / present',
          pronunciation: 'kah-DOH',
          examples: [
            { french: 'J\'ai un cadeau pour toi.', english: 'I have a gift for you.' },
            { french: 'C\'est un beau cadeau.', english: 'It\'s a nice present.' },
          ],
        },
        {
          id: 'l2-social-8',
          french: 'anniversaire',
          english: 'birthday / anniversary',
          pronunciation: 'ah-nee-vair-SAIR',
          examples: [
            { french: 'Bon anniversaire !', english: 'Happy birthday!' },
            { french: 'C\'est l\'anniversaire de Paul.', english: 'It\'s Paul\'s birthday.' },
          ],
        },
        {
          id: 'l2-social-9',
          french: 'naissance',
          english: 'birth',
          pronunciation: 'nay-SONS',
          examples: [
            { french: 'La naissance du bébé est prévue en juin.', english: 'The baby\'s birth is expected in June.' },
            { french: 'Quelle est ta date de naissance ?', english: 'What is your date of birth?' },
          ],
        },
        {
          id: 'l2-social-10',
          french: 'mort',
          english: 'death',
          pronunciation: 'MOR',
          examples: [
            { french: 'La mort fait partie de la vie.', english: 'Death is part of life.' },
            { french: 'Sa mort nous a choqués.', english: 'His death shocked us.' },
          ],
        },
        {
          id: 'l2-social-11',
          french: 'amitié',
          english: 'friendship',
          pronunciation: 'ah-mee-tee-AY',
          examples: [
            { french: 'L\'amitié est importante.', english: 'Friendship is important.' },
            { french: 'Notre amitié est solide.', english: 'Our friendship is strong.' },
          ],
        },
        {
          id: 'l2-social-12',
          french: 'confiance',
          english: 'trust / confidence',
          pronunciation: 'kon-fee-ONS',
          examples: [
            { french: 'J\'ai confiance en toi.', english: 'I trust you.' },
            { french: 'La confiance se construit.', english: 'Trust is built over time.' },
          ],
        },
        {
          id: 'l2-social-13',
          french: 'respect',
          english: 'respect',
          pronunciation: 'res-PAY',
          examples: [
            { french: 'Le respect est essentiel.', english: 'Respect is essential.' },
            { french: 'J\'ai beaucoup de respect pour lui.', english: 'I have a lot of respect for him.' },
          ],
        },
        {
          id: 'l2-social-14',
          french: 'dispute',
          english: 'argument / quarrel',
          pronunciation: 'dees-POOT',
          examples: [
            { french: 'Ils ont eu une dispute.', english: 'They had an argument.' },
            { french: 'La dispute est terminée.', english: 'The argument is over.' },
          ],
        },
        {
          id: 'l2-social-15',
          french: 'réconciliation',
          english: 'reconciliation',
          pronunciation: 'ray-kon-see-lee-ah-see-ON',
          examples: [
            { french: 'La réconciliation a été rapide.', english: 'The reconciliation was quick.' },
            { french: 'Ils espèrent une réconciliation.', english: 'They hope for a reconciliation.' },
          ],
        },
        {
          id: 'l2-social-16',
          french: 'voisin',
          english: 'neighbor',
          pronunciation: 'vwah-ZAN',
          examples: [
            { french: 'Mon voisin est sympathique.', english: 'My neighbor is friendly.' },
            { french: 'Les voisins font du bruit.', english: 'The neighbors are being noisy.' },
          ],
        },
        {
          id: 'l2-social-17',
          french: 'communauté',
          english: 'community',
          pronunciation: 'koh-moo-noh-TAY',
          examples: [
            { french: 'La communauté est soudée.', english: 'The community is close-knit.' },
            { french: 'Il fait partie de la communauté.', english: 'He is part of the community.' },
          ],
        },
        {
          id: 'l2-social-18',
          french: 'association',
          english: 'association / organization',
          pronunciation: 'ah-soh-see-ah-see-ON',
          examples: [
            { french: 'Je fais partie d\'une association.', english: 'I\'m part of an organization.' },
            { french: 'L\'association aide les enfants.', english: 'The organization helps children.' },
          ],
        },
        {
          id: 'l2-social-19',
          french: 'membre',
          english: 'member',
          pronunciation: 'MOM-bruh',
          examples: [
            { french: 'Je suis membre du club.', english: 'I am a member of the club.' },
            { french: 'Tous les membres sont invités.', english: 'All members are invited.' },
          ],
        },
        {
          id: 'l2-social-20',
          french: 'participer',
          english: 'to participate',
          pronunciation: 'par-tee-see-PAY',
          examples: [
            { french: 'Je veux participer.', english: 'I want to participate.' },
            { french: 'Elle participe au concours.', english: 'She participates in the contest.' },
          ],
        },
        {
          id: 'l2-social-21',
          french: 'organiser',
          english: 'to organize',
          pronunciation: 'or-gah-nee-ZAY',
          examples: [
            { french: 'On organise une fête surprise.', english: 'We\'re organizing a surprise party.' },
            { french: 'Il sait bien organiser.', english: 'He knows how to organize well.' },
          ],
        },
        {
          id: 'l2-social-22',
          french: 'célébrer',
          english: 'to celebrate',
          pronunciation: 'say-lay-BRAY',
          examples: [
            { french: 'On célèbre son anniversaire.', english: 'We\'re celebrating his birthday.' },
            { french: 'Il faut célébrer cette victoire.', english: 'We must celebrate this victory.' },
          ],
        },
        {
          id: 'l2-social-23',
          french: 'remercier',
          english: 'to thank',
          pronunciation: 'ruh-mair-see-AY',
          examples: [
            { french: 'Je te remercie beaucoup.', english: 'I thank you very much.' },
            { french: 'N\'oublie pas de le remercier.', english: 'Don\'t forget to thank him.' },
          ],
        },
        {
          id: 'l2-social-24',
          french: 'féliciter',
          english: 'to congratulate',
          pronunciation: 'fay-lee-see-TAY',
          examples: [
            { french: 'Je te félicite !', english: 'I congratulate you!' },
            { french: 'Il m\'a félicité pour ma réussite.', english: 'He congratulated me on my success.' },
          ],
        },
        {
          id: 'l2-social-25',
          french: 'présenter',
          english: 'to introduce / to present',
          pronunciation: 'pray-zon-TAY',
          examples: [
            { french: 'Je te présente mon ami.', english: 'Let me introduce you to my friend.' },
            { french: 'Il a présenté son projet.', english: 'He presented his project.' },
          ],
        },
      ],
    },

    // ─── 12. Legal & Administrative (~20 words) ───
    {
      id: 'l2-legal',
      name: 'Legal & Administrative',
      description: 'Handle paperwork, laws, and official matters',
      words: [
        {
          id: 'l2-legal-1',
          french: 'loi',
          english: 'law',
          pronunciation: 'LWAH',
          examples: [
            { french: 'C\'est la loi.', english: 'It\'s the law.' },
            { french: 'Il faut respecter la loi.', english: 'You must respect the law.' },
          ],
        },
        {
          id: 'l2-legal-2',
          french: 'droit',
          english: 'right / law (field)',
          pronunciation: 'DRWAH',
          examples: [
            { french: 'Tu as le droit de refuser.', english: 'You have the right to refuse.' },
            { french: 'Il étudie le droit.', english: 'He studies law.' },
          ],
        },
        {
          id: 'l2-legal-3',
          french: 'règlement',
          english: 'regulation / rules',
          pronunciation: 'reg-luh-MON',
          examples: [
            { french: 'C\'est le règlement.', english: 'Those are the rules.' },
            { french: 'Il faut suivre le règlement.', english: 'You must follow the rules.' },
          ],
        },
        {
          id: 'l2-legal-4',
          french: 'document',
          english: 'document',
          pronunciation: 'doh-koo-MON',
          examples: [
            { french: 'J\'ai besoin de ce document.', english: 'I need this document.' },
            { french: 'Signe ce document.', english: 'Sign this document.' },
          ],
        },
        {
          id: 'l2-legal-5',
          french: 'formulaire',
          english: 'form (document)',
          pronunciation: 'for-moo-LAIR',
          examples: [
            { french: 'Remplis ce formulaire.', english: 'Fill out this form.' },
            { french: 'Le formulaire est en ligne.', english: 'The form is online.' },
          ],
        },
        {
          id: 'l2-legal-6',
          french: 'signature',
          english: 'signature',
          pronunciation: 'see-nyah-TOOR',
          examples: [
            { french: 'Mets ta signature ici.', english: 'Put your signature here.' },
            { french: 'La signature est obligatoire.', english: 'The signature is required.' },
          ],
        },
        {
          id: 'l2-legal-7',
          french: 'pièce d\'identité',
          english: 'identification / ID',
          pronunciation: 'pee-es dee-don-tee-TAY',
          examples: [
            { french: 'Montrez votre pièce d\'identité.', english: 'Show your ID.' },
            { french: 'J\'ai oublié ma pièce d\'identité.', english: 'I forgot my ID.' },
          ],
        },
        {
          id: 'l2-legal-8',
          french: 'assurance',
          english: 'insurance',
          pronunciation: 'ah-soo-RONS',
          examples: [
            { french: 'Tu as une assurance ?', english: 'Do you have insurance?' },
            { french: 'L\'assurance couvre les frais.', english: 'The insurance covers the costs.' },
          ],
        },
        {
          id: 'l2-legal-9',
          french: 'impôt',
          english: 'tax',
          pronunciation: 'am-POH',
          examples: [
            { french: 'Je paie mes impôts.', english: 'I pay my taxes.' },
            { french: 'Les impôts sont élevés.', english: 'Taxes are high.' },
          ],
        },
        {
          id: 'l2-legal-10',
          french: 'vote',
          english: 'vote',
          pronunciation: 'VOT',
          examples: [
            { french: 'Le vote a lieu dimanche.', english: 'The vote takes place on Sunday.' },
            { french: 'Chaque vote compte.', english: 'Every vote counts.' },
          ],
        },
        {
          id: 'l2-legal-11',
          french: 'élection',
          english: 'election',
          pronunciation: 'ay-lek-see-ON',
          examples: [
            { french: 'Les élections sont en mai.', english: 'Elections are in May.' },
            { french: 'Il a gagné l\'élection.', english: 'He won the election.' },
          ],
        },
        {
          id: 'l2-legal-12',
          french: 'gouvernement',
          english: 'government',
          pronunciation: 'goo-vair-nuh-MON',
          examples: [
            { french: 'Le gouvernement a décidé.', english: 'The government decided.' },
            { french: 'Le nouveau gouvernement est en place.', english: 'The new government is in place.' },
          ],
        },
        {
          id: 'l2-legal-13',
          french: 'maire',
          english: 'mayor',
          pronunciation: 'MAIR',
          examples: [
            { french: 'Le maire de la ville.', english: 'The mayor of the city.' },
            { french: 'Le maire a été réélu.', english: 'The mayor was reelected.' },
          ],
        },
        {
          id: 'l2-legal-14',
          french: 'citoyen',
          english: 'citizen',
          pronunciation: 'see-twah-YAN',
          examples: [
            { french: 'Je suis citoyen français.', english: 'I am a French citizen.' },
            { french: 'Les citoyens ont des droits.', english: 'Citizens have rights.' },
          ],
        },
        {
          id: 'l2-legal-15',
          french: 'plainte',
          english: 'complaint',
          pronunciation: 'PLANT',
          examples: [
            { french: 'Je veux déposer une plainte.', english: 'I want to file a complaint.' },
            { french: 'La plainte a été rejetée.', english: 'The complaint was rejected.' },
          ],
        },
        {
          id: 'l2-legal-16',
          french: 'amende',
          english: 'fine (penalty)',
          pronunciation: 'ah-MOND',
          examples: [
            { french: 'J\'ai reçu une amende.', english: 'I received a fine.' },
            { french: 'L\'amende est de cent euros.', english: 'The fine is one hundred euros.' },
          ],
        },
        {
          id: 'l2-legal-17',
          french: 'tribunal',
          english: 'court (legal)',
          pronunciation: 'tree-boo-NAL',
          examples: [
            { french: 'L\'affaire est au tribunal.', english: 'The case is in court.' },
            { french: 'Il doit aller au tribunal.', english: 'He has to go to court.' },
          ],
        },
        {
          id: 'l2-legal-18',
          french: 'avocat',
          english: 'lawyer',
          pronunciation: 'ah-voh-KAH',
          examples: [
            { french: 'J\'ai besoin d\'un avocat.', english: 'I need a lawyer.' },
            { french: 'Mon avocat est compétent.', english: 'My lawyer is competent.' },
          ],
        },
        {
          id: 'l2-legal-19',
          french: 'jugement',
          english: 'judgment / verdict',
          pronunciation: 'zhuzh-MON',
          examples: [
            { french: 'Le jugement sera rendu demain.', english: 'The verdict will be delivered tomorrow.' },
            { french: 'Le jugement est sévère.', english: 'The judgment is harsh.' },
          ],
        },
        {
          id: 'l2-legal-20',
          french: 'témoin',
          english: 'witness',
          pronunciation: 'tay-MWAN',
          examples: [
            { french: 'Il est témoin de l\'accident.', english: 'He is a witness to the accident.' },
            { french: 'Le témoin a parlé.', english: 'The witness spoke.' },
          ],
        },
        {
          id: 'l2-legal-21',
          french: 'contrat',
          english: 'contract',
          pronunciation: 'kon-TRAH',
          examples: [
            { french: 'J\'ai signé le contrat.', english: 'I signed the contract.' },
            { french: 'Le contrat expire en juin.', english: 'The contract expires in June.' },
          ],
        },
        {
          id: 'l2-legal-22',
          french: 'preuve',
          english: 'proof / evidence',
          pronunciation: 'PRUHV',
          examples: [
            { french: 'Il n\'y a pas de preuve.', english: 'There is no proof.' },
            { french: 'C\'est la preuve de son innocence.', english: 'It\'s proof of his innocence.' },
          ],
        },
        {
          id: 'l2-legal-23',
          french: 'déclarer',
          english: 'to declare',
          pronunciation: 'day-klah-RAY',
          examples: [
            { french: 'Je n\'ai rien à déclarer.', english: 'I have nothing to declare.' },
            { french: 'Il a déclaré ses revenus.', english: 'He declared his income.' },
          ],
        },
        {
          id: 'l2-legal-24',
          french: 'interdire',
          english: 'to forbid / to ban',
          pronunciation: 'an-tair-DEER',
          examples: [
            { french: 'Il est interdit de fumer.', english: 'Smoking is forbidden.' },
            { french: 'On lui a interdit de sortir.', english: 'He was forbidden to go out.' },
          ],
        },
        {
          id: 'l2-legal-25',
          french: 'autoriser',
          english: 'to authorize / to allow',
          pronunciation: 'oh-toh-ree-ZAY',
          examples: [
            { french: 'Vous êtes autorisé à entrer.', english: 'You are authorized to enter.' },
            { french: 'Le directeur a autorisé le projet.', english: 'The director authorized the project.' },
          ],
        },
        {
          id: 'l2-legal-26',
          french: 'obligation',
          english: 'obligation',
          pronunciation: 'oh-blee-gah-see-ON',
          examples: [
            { french: 'C\'est une obligation légale.', english: 'It\'s a legal obligation.' },
            { french: 'Je n\'ai aucune obligation.', english: 'I have no obligation.' },
          ],
        },
        {
          id: 'l2-legal-27',
          french: 'amender',
          english: 'to amend',
          pronunciation: 'ah-mon-DAY',
          examples: [
            { french: 'Il faut amender la loi.', english: 'The law needs to be amended.' },
            { french: 'Le texte a été amendé.', english: 'The text was amended.' },
          ],
        },
        {
          id: 'l2-legal-28',
          french: 'réclamer',
          english: 'to claim / to demand',
          pronunciation: 'ray-klah-MAY',
          examples: [
            { french: 'Il réclame une compensation.', english: 'He is claiming compensation.' },
            { french: 'Je réclame mes droits.', english: 'I\'m demanding my rights.' },
          ],
        },
        {
          id: 'l2-legal-29',
          french: 'coupable',
          english: 'guilty',
          pronunciation: 'koo-PAH-bluh',
          examples: [
            { french: 'Il est coupable.', english: 'He is guilty.' },
            { french: 'L\'accusé n\'est pas coupable.', english: 'The defendant is not guilty.' },
          ],
        },
        {
          id: 'l2-legal-30',
          french: 'innocent',
          english: 'innocent',
          pronunciation: 'ee-noh-SON',
          examples: [
            { french: 'Il est innocent.', english: 'He is innocent.' },
            { french: 'Elle a prouvé qu\'elle est innocente.', english: 'She proved she is innocent.' },
          ],
        },
      ],
    },

    // ─── 13. Sports & Leisure (~25 words) ───
    {
      id: 'l2-sports',
      name: 'Sports & Leisure',
      description: 'Talk about sports, games, and fun activities',
      words: [
        {
          id: 'l2-sports-1',
          french: 'sport',
          english: 'sport',
          pronunciation: 'SPOR',
          examples: [
            { french: 'Je fais du sport.', english: 'I do sports.' },
            { french: 'Le sport est bon pour la santé.', english: 'Sport is good for health.' },
          ],
        },
        {
          id: 'l2-sports-2',
          french: 'match',
          english: 'match / game',
          pronunciation: 'MATCH',
          examples: [
            { french: 'Le match commence à vingt heures.', english: 'The match starts at eight PM.' },
            { french: 'On a gagné le match.', english: 'We won the match.' },
          ],
        },
        {
          id: 'l2-sports-3',
          french: 'équipe',
          english: 'team',
          pronunciation: 'ay-KEEP',
          examples: [
            { french: 'Notre équipe est la meilleure.', english: 'Our team is the best.' },
            { french: 'Il fait partie de l\'équipe.', english: 'He is part of the team.' },
          ],
        },
        {
          id: 'l2-sports-4',
          french: 'joueur',
          english: 'player',
          pronunciation: 'zhoo-UHR',
          examples: [
            { french: 'C\'est un bon joueur.', english: 'He is a good player.' },
            { french: 'Les joueurs sont fatigués.', english: 'The players are tired.' },
          ],
        },
        {
          id: 'l2-sports-5',
          french: 'entraînement',
          english: 'training / practice',
          pronunciation: 'on-tren-MON',
          examples: [
            { french: 'L\'entraînement est à six heures.', english: 'Training is at six.' },
            { french: 'Il a raté l\'entraînement.', english: 'He missed practice.' },
          ],
        },
        {
          id: 'l2-sports-6',
          french: 'gagner',
          english: 'to win',
          pronunciation: 'gah-NYAY',
          examples: [
            { french: 'On va gagner !', english: 'We are going to win!' },
            { french: 'Elle a gagné la course.', english: 'She won the race.' },
          ],
        },
        {
          id: 'l2-sports-7',
          french: 'perdre',
          english: 'to lose',
          pronunciation: 'PAIR-druh',
          examples: [
            { french: 'On a perdu le match.', english: 'We lost the match.' },
            { french: 'Je n\'aime pas perdre.', english: 'I don\'t like to lose.' },
          ],
        },
        {
          id: 'l2-sports-8',
          french: 'score',
          english: 'score',
          pronunciation: 'SKOR',
          examples: [
            { french: 'Quel est le score ?', english: 'What is the score?' },
            { french: 'Le score est de trois à un.', english: 'The score is three to one.' },
          ],
        },
        {
          id: 'l2-sports-9',
          french: 'stade',
          english: 'stadium',
          pronunciation: 'STAD',
          examples: [
            { french: 'Le stade est plein.', english: 'The stadium is full.' },
            { french: 'On va au stade ce soir.', english: 'We\'re going to the stadium tonight.' },
          ],
        },
        {
          id: 'l2-sports-10',
          french: 'terrain',
          english: 'field / ground',
          pronunciation: 'teh-RAN',
          examples: [
            { french: 'Les joueurs sont sur le terrain.', english: 'The players are on the field.' },
            { french: 'Le terrain est mouillé.', english: 'The field is wet.' },
          ],
        },
        {
          id: 'l2-sports-11',
          french: 'ballon',
          english: 'ball',
          pronunciation: 'bah-LON',
          examples: [
            { french: 'Passe-moi le ballon.', english: 'Pass me the ball.' },
            { french: 'Le ballon est dégonflé.', english: 'The ball is deflated.' },
          ],
        },
        {
          id: 'l2-sports-12',
          french: 'natation',
          english: 'swimming',
          pronunciation: 'nah-tah-see-ON',
          examples: [
            { french: 'J\'aime la natation.', english: 'I like swimming.' },
            { french: 'La natation est un bon exercice.', english: 'Swimming is good exercise.' },
          ],
        },
        {
          id: 'l2-sports-13',
          french: 'course',
          english: 'race / running',
          pronunciation: 'KOORS',
          examples: [
            { french: 'Je fais de la course à pied.', english: 'I go running.' },
            { french: 'Il a gagné la course.', english: 'He won the race.' },
          ],
        },
        {
          id: 'l2-sports-14',
          french: 'ski',
          english: 'skiing',
          pronunciation: 'SKEE',
          examples: [
            { french: 'On va faire du ski.', english: 'We\'re going skiing.' },
            { french: 'J\'aime le ski en hiver.', english: 'I like skiing in winter.' },
          ],
        },
        {
          id: 'l2-sports-15',
          french: 'tennis',
          english: 'tennis',
          pronunciation: 'teh-NEES',
          examples: [
            { french: 'Je joue au tennis.', english: 'I play tennis.' },
            { french: 'Le match de tennis est demain.', english: 'The tennis match is tomorrow.' },
          ],
        },
        {
          id: 'l2-sports-16',
          french: 'football',
          english: 'soccer / football',
          pronunciation: 'foot-BOL',
          examples: [
            { french: 'Je joue au football.', english: 'I play soccer.' },
            { french: 'Le football est populaire en France.', english: 'Soccer is popular in France.' },
          ],
        },
        {
          id: 'l2-sports-17',
          french: 'gymnastique',
          english: 'gymnastics',
          pronunciation: 'zheem-nas-TEEK',
          examples: [
            { french: 'Elle fait de la gymnastique.', english: 'She does gymnastics.' },
            { french: 'La gymnastique demande de la souplesse.', english: 'Gymnastics requires flexibility.' },
          ],
        },
        {
          id: 'l2-sports-18',
          french: 'randonnée',
          english: 'hike / hiking',
          pronunciation: 'ron-doh-NAY',
          examples: [
            { french: 'On fait une randonnée demain.', english: 'We\'re going on a hike tomorrow.' },
            { french: 'J\'aime la randonnée en montagne.', english: 'I like mountain hiking.' },
          ],
        },
        {
          id: 'l2-sports-19',
          french: 'pêche',
          english: 'fishing',
          pronunciation: 'PESH',
          examples: [
            { french: 'Il aime la pêche.', english: 'He likes fishing.' },
            { french: 'On va à la pêche dimanche.', english: 'We\'re going fishing on Sunday.' },
          ],
        },
        {
          id: 'l2-sports-20',
          french: 'camping',
          english: 'camping',
          pronunciation: 'kom-PEENG',
          examples: [
            { french: 'On fait du camping cet été.', english: 'We\'re going camping this summer.' },
            { french: 'Le camping est près de la rivière.', english: 'The campsite is near the river.' },
          ],
        },
        {
          id: 'l2-sports-21',
          french: 'cinéma',
          english: 'cinema / movies',
          pronunciation: 'see-nay-MAH',
          examples: [
            { french: 'On va au cinéma ?', english: 'Shall we go to the movies?' },
            { french: 'Le cinéma est fermé.', english: 'The cinema is closed.' },
          ],
        },
        {
          id: 'l2-sports-22',
          french: 'théâtre',
          english: 'theater',
          pronunciation: 'tay-AH-truh',
          examples: [
            { french: 'J\'aime aller au théâtre.', english: 'I like going to the theater.' },
            { french: 'La pièce de théâtre est géniale.', english: 'The play is great.' },
          ],
        },
        {
          id: 'l2-sports-23',
          french: 'concert',
          english: 'concert',
          pronunciation: 'kon-SAIR',
          examples: [
            { french: 'Le concert est ce soir.', english: 'The concert is tonight.' },
            { french: 'On va à un concert.', english: 'We\'re going to a concert.' },
          ],
        },
        {
          id: 'l2-sports-24',
          french: 'exposition',
          english: 'exhibition',
          pronunciation: 'ex-poh-zee-see-ON',
          examples: [
            { french: 'L\'exposition est gratuite.', english: 'The exhibition is free.' },
            { french: 'J\'ai visité une exposition d\'art.', english: 'I visited an art exhibition.' },
          ],
        },
        {
          id: 'l2-sports-25',
          french: 'spectacle',
          english: 'show / performance',
          pronunciation: 'spek-TAH-kluh',
          examples: [
            { french: 'Le spectacle était magnifique.', english: 'The show was magnificent.' },
            { french: 'On va voir un spectacle.', english: 'We\'re going to see a show.' },
          ],
        },
      ],
    },

    // ─── 14. Abstract & Intellectual (~30 words) ───
    {
      id: 'l2-abstract',
      name: 'Abstract & Intellectual',
      description: 'Express ideas, opinions, and discuss complex topics',
      words: [
        {
          id: 'l2-abstract-1',
          french: 'idée',
          english: 'idea',
          pronunciation: 'ee-DAY',
          examples: [
            { french: 'C\'est une bonne idée.', english: 'It\'s a good idea.' },
            { french: 'J\'ai une idée.', english: 'I have an idea.' },
          ],
        },
        {
          id: 'l2-abstract-2',
          french: 'problème',
          english: 'problem',
          pronunciation: 'pro-BLEM',
          examples: [
            { french: 'Il y a un problème.', english: 'There is a problem.' },
            { french: 'Ce n\'est pas un problème.', english: 'It\'s not a problem.' },
          ],
        },
        {
          id: 'l2-abstract-3',
          french: 'solution',
          english: 'solution',
          pronunciation: 'soh-loo-see-ON',
          examples: [
            { french: 'J\'ai trouvé une solution.', english: 'I found a solution.' },
            { french: 'Quelle est la solution ?', english: 'What is the solution?' },
          ],
        },
        {
          id: 'l2-abstract-4',
          french: 'question',
          english: 'question',
          pronunciation: 'kes-tee-ON',
          examples: [
            { french: 'J\'ai une question.', english: 'I have a question.' },
            { french: 'C\'est une bonne question.', english: 'That\'s a good question.' },
          ],
        },
        {
          id: 'l2-abstract-5',
          french: 'réponse',
          english: 'answer',
          pronunciation: 'ray-PONS',
          examples: [
            { french: 'Je n\'ai pas la réponse.', english: 'I don\'t have the answer.' },
            { french: 'La réponse est oui.', english: 'The answer is yes.' },
          ],
        },
        {
          id: 'l2-abstract-6',
          french: 'raison',
          english: 'reason',
          pronunciation: 'ray-ZON',
          examples: [
            { french: 'Tu as raison.', english: 'You are right.' },
            { french: 'Quelle est la raison ?', english: 'What is the reason?' },
          ],
        },
        {
          id: 'l2-abstract-7',
          french: 'cause',
          english: 'cause',
          pronunciation: 'KOHZ',
          examples: [
            { french: 'Quelle est la cause ?', english: 'What is the cause?' },
            { french: 'C\'est la cause du problème.', english: 'It\'s the cause of the problem.' },
          ],
        },
        {
          id: 'l2-abstract-8',
          french: 'conséquence',
          english: 'consequence',
          pronunciation: 'kon-say-KONS',
          examples: [
            { french: 'Les conséquences sont graves.', english: 'The consequences are serious.' },
            { french: 'C\'est une conséquence directe.', english: 'It\'s a direct consequence.' },
          ],
        },
        {
          id: 'l2-abstract-9',
          french: 'exemple',
          english: 'example',
          pronunciation: 'eg-ZOMP-luh',
          examples: [
            { french: 'Par exemple, le français.', english: 'For example, French.' },
            { french: 'Donne-moi un exemple.', english: 'Give me an example.' },
          ],
        },
        {
          id: 'l2-abstract-10',
          french: 'différence',
          english: 'difference',
          pronunciation: 'dee-fay-RONS',
          examples: [
            { french: 'Quelle est la différence ?', english: 'What is the difference?' },
            { french: 'Il n\'y a pas de différence.', english: 'There is no difference.' },
          ],
        },
        {
          id: 'l2-abstract-11',
          french: 'opinion',
          english: 'opinion',
          pronunciation: 'oh-pee-nee-ON',
          examples: [
            { french: 'Quelle est ton opinion ?', english: 'What is your opinion?' },
            { french: 'Chacun a son opinion.', english: 'Everyone has their opinion.' },
          ],
        },
        {
          id: 'l2-abstract-12',
          french: 'avis',
          english: 'opinion / view',
          pronunciation: 'ah-VEE',
          examples: [
            { french: 'À mon avis, c\'est vrai.', english: 'In my opinion, it\'s true.' },
            { french: 'Quel est ton avis ?', english: 'What is your view?' },
          ],
        },
        {
          id: 'l2-abstract-13',
          french: 'accord',
          english: 'agreement',
          pronunciation: 'ah-KOR',
          examples: [
            { french: 'Je suis d\'accord.', english: 'I agree.' },
            { french: 'Nous avons trouvé un accord.', english: 'We found an agreement.' },
          ],
        },
        {
          id: 'l2-abstract-14',
          french: 'désaccord',
          english: 'disagreement',
          pronunciation: 'day-zah-KOR',
          examples: [
            { french: 'Il y a un désaccord entre eux.', english: 'There is a disagreement between them.' },
            { french: 'Je suis en désaccord.', english: 'I disagree.' },
          ],
        },
        {
          id: 'l2-abstract-15',
          french: 'sujet',
          english: 'subject / topic',
          pronunciation: 'soo-ZHAY',
          examples: [
            { french: 'Quel est le sujet ?', english: 'What is the topic?' },
            { french: 'Changeons de sujet.', english: 'Let\'s change the subject.' },
          ],
        },
        {
          id: 'l2-abstract-16',
          french: 'thème',
          english: 'theme',
          pronunciation: 'TEM',
          examples: [
            { french: 'Le thème du cours est l\'histoire.', english: 'The theme of the class is history.' },
            { french: 'Quel est le thème de la fête ?', english: 'What is the theme of the party?' },
          ],
        },
        {
          id: 'l2-abstract-17',
          french: 'point de vue',
          english: 'point of view',
          pronunciation: 'pwan duh VOO',
          examples: [
            { french: 'De mon point de vue, c\'est correct.', english: 'From my point of view, it\'s correct.' },
            { french: 'Il a un autre point de vue.', english: 'He has a different point of view.' },
          ],
        },
        {
          id: 'l2-abstract-18',
          french: 'argument',
          english: 'argument (reasoning)',
          pronunciation: 'ar-goo-MON',
          examples: [
            { french: 'C\'est un bon argument.', english: 'It\'s a good argument.' },
            { french: 'Ton argument est convaincant.', english: 'Your argument is convincing.' },
          ],
        },
        {
          id: 'l2-abstract-19',
          french: 'discussion',
          english: 'discussion',
          pronunciation: 'dees-koo-see-ON',
          examples: [
            { french: 'On a eu une longue discussion.', english: 'We had a long discussion.' },
            { french: 'La discussion est intéressante.', english: 'The discussion is interesting.' },
          ],
        },
        {
          id: 'l2-abstract-20',
          french: 'débat',
          english: 'debate',
          pronunciation: 'day-BAH',
          examples: [
            { french: 'Le débat est animé.', english: 'The debate is lively.' },
            { french: 'Il y a un débat ce soir.', english: 'There is a debate tonight.' },
          ],
        },
        {
          id: 'l2-abstract-21',
          french: 'progrès',
          english: 'progress',
          pronunciation: 'pro-GRAY',
          examples: [
            { french: 'Tu fais des progrès.', english: 'You are making progress.' },
            { french: 'Le progrès est lent.', english: 'Progress is slow.' },
          ],
        },
        {
          id: 'l2-abstract-22',
          french: 'changement',
          english: 'change',
          pronunciation: 'shonzh-MON',
          examples: [
            { french: 'Il y a eu un changement.', english: 'There was a change.' },
            { french: 'Le changement est nécessaire.', english: 'Change is necessary.' },
          ],
        },
        {
          id: 'l2-abstract-23',
          french: 'développement',
          english: 'development',
          pronunciation: 'day-vlop-MON',
          examples: [
            { french: 'Le développement est rapide.', english: 'The development is rapid.' },
            { french: 'C\'est un pays en développement.', english: 'It\'s a developing country.' },
          ],
        },
        {
          id: 'l2-abstract-24',
          french: 'situation',
          english: 'situation',
          pronunciation: 'see-too-ah-see-ON',
          examples: [
            { french: 'La situation est grave.', english: 'The situation is serious.' },
            { french: 'C\'est une situation difficile.', english: 'It\'s a difficult situation.' },
          ],
        },
        {
          id: 'l2-abstract-25',
          french: 'condition',
          english: 'condition',
          pronunciation: 'kon-dee-see-ON',
          examples: [
            { french: 'Sous certaines conditions.', english: 'Under certain conditions.' },
            { french: 'Les conditions sont favorables.', english: 'The conditions are favorable.' },
          ],
        },
        {
          id: 'l2-abstract-26',
          french: 'résultat',
          english: 'result',
          pronunciation: 'ray-zool-TAH',
          examples: [
            { french: 'Les résultats sont bons.', english: 'The results are good.' },
            { french: 'Quel est le résultat ?', english: 'What is the result?' },
          ],
        },
        {
          id: 'l2-abstract-27',
          french: 'effet',
          english: 'effect',
          pronunciation: 'eh-FAY',
          examples: [
            { french: 'L\'effet est immédiat.', english: 'The effect is immediate.' },
            { french: 'En effet, tu as raison.', english: 'Indeed, you are right.' },
          ],
        },
        {
          id: 'l2-abstract-28',
          french: 'influence',
          english: 'influence',
          pronunciation: 'an-floo-ONS',
          examples: [
            { french: 'Il a beaucoup d\'influence.', english: 'He has a lot of influence.' },
            { french: 'L\'influence des médias est forte.', english: 'The influence of media is strong.' },
          ],
        },
        {
          id: 'l2-abstract-29',
          french: 'importance',
          english: 'importance',
          pronunciation: 'am-por-TONS',
          examples: [
            { french: 'C\'est d\'une grande importance.', english: 'It is of great importance.' },
            { french: 'L\'importance de l\'éducation.', english: 'The importance of education.' },
          ],
        },
        {
          id: 'l2-abstract-30',
          french: 'valeur',
          english: 'value',
          pronunciation: 'vah-LUHR',
          examples: [
            { french: 'C\'est une valeur importante.', english: 'It\'s an important value.' },
            { french: 'La valeur de cet objet est élevée.', english: 'The value of this object is high.' },
          ],
        },
        {
          id: 'l2-abstract-31',
          french: 'vérité',
          english: 'truth',
          pronunciation: 'vay-ree-TAY',
          examples: [
            { french: 'Dis-moi la vérité.', english: 'Tell me the truth.' },
            { french: 'La vérité est difficile à entendre.', english: 'The truth is hard to hear.' },
          ],
        },
        {
          id: 'l2-abstract-32',
          french: 'mensonge',
          english: 'lie',
          pronunciation: 'mon-SONZH',
          examples: [
            { french: 'C\'est un mensonge.', english: 'It\'s a lie.' },
            { french: 'Je déteste les mensonges.', english: 'I hate lies.' },
          ],
        },
        {
          id: 'l2-abstract-33',
          french: 'connaissance',
          english: 'knowledge',
          pronunciation: 'koh-nay-SONS',
          examples: [
            { french: 'Il a de bonnes connaissances en histoire.', english: 'He has good knowledge of history.' },
            { french: 'La connaissance est un pouvoir.', english: 'Knowledge is power.' },
          ],
        },
        {
          id: 'l2-abstract-34',
          french: 'mémoire',
          english: 'memory',
          pronunciation: 'may-MWAR',
          examples: [
            { french: 'J\'ai une bonne mémoire.', english: 'I have a good memory.' },
            { french: 'En mémoire de nos ancêtres.', english: 'In memory of our ancestors.' },
          ],
        },
        {
          id: 'l2-abstract-35',
          french: 'principe',
          english: 'principle',
          pronunciation: 'pran-SEEP',
          examples: [
            { french: 'C\'est une question de principe.', english: 'It\'s a matter of principle.' },
            { french: 'En principe, c\'est possible.', english: 'In principle, it\'s possible.' },
          ],
        },
        {
          id: 'l2-abstract-36',
          french: 'liberté',
          english: 'freedom / liberty',
          pronunciation: 'lee-bair-TAY',
          examples: [
            { french: 'La liberté est un droit fondamental.', english: 'Freedom is a fundamental right.' },
            { french: 'Liberté, égalité, fraternité.', english: 'Liberty, equality, fraternity.' },
          ],
        },
        {
          id: 'l2-abstract-37',
          french: 'justice',
          english: 'justice',
          pronunciation: 'zhoos-TEES',
          examples: [
            { french: 'La justice doit être rendue.', english: 'Justice must be served.' },
            { french: 'Il croit en la justice.', english: 'He believes in justice.' },
          ],
        },
        {
          id: 'l2-abstract-38',
          french: 'pouvoir',
          english: 'power',
          pronunciation: 'poo-VWAR',
          examples: [
            { french: 'Le pouvoir corrompt.', english: 'Power corrupts.' },
            { french: 'Il a beaucoup de pouvoir.', english: 'He has a lot of power.' },
          ],
        },
        {
          id: 'l2-abstract-39',
          french: 'objectivité',
          english: 'objectivity',
          pronunciation: 'ob-zhek-tee-vee-TAY',
          examples: [
            { french: 'L\'objectivité est importante.', english: 'Objectivity is important.' },
            { french: 'Il manque d\'objectivité.', english: 'He lacks objectivity.' },
          ],
        },
        {
          id: 'l2-abstract-40',
          french: 'réalité',
          english: 'reality',
          pronunciation: 'ray-ah-lee-TAY',
          examples: [
            { french: 'La réalité est différente.', english: 'Reality is different.' },
            { french: 'Il faut accepter la réalité.', english: 'You must accept reality.' },
          ],
        },
      ],
    },

    // ─── 15. Communication Verbs (~25 words) ───
    {
      id: 'l2-communication',
      name: 'Communication Verbs',
      description: 'Express yourself with precision using advanced verbs',
      words: [
        {
          id: 'l2-communication-1',
          french: 'expliquer',
          english: 'to explain',
          pronunciation: 'ex-plee-KAY',
          examples: [
            { french: 'Peux-tu m\'expliquer ?', english: 'Can you explain to me?' },
            { french: 'Il m\'a expliqué la situation.', english: 'He explained the situation to me.' },
          ],
        },
        {
          id: 'l2-communication-2',
          french: 'raconter',
          english: 'to tell (a story)',
          pronunciation: 'rah-kon-TAY',
          examples: [
            { french: 'Raconte-moi une histoire.', english: 'Tell me a story.' },
            { french: 'Il m\'a raconté ses vacances.', english: 'He told me about his vacation.' },
          ],
        },
        {
          id: 'l2-communication-3',
          french: 'décrire',
          english: 'to describe',
          pronunciation: 'day-KREER',
          examples: [
            { french: 'Peux-tu décrire cette personne ?', english: 'Can you describe this person?' },
            { french: 'Il a décrit la scène.', english: 'He described the scene.' },
          ],
        },
        {
          id: 'l2-communication-4',
          french: 'annoncer',
          english: 'to announce',
          pronunciation: 'ah-non-SAY',
          examples: [
            { french: 'J\'ai une nouvelle à annoncer.', english: 'I have news to announce.' },
            { french: 'Le président a annoncé sa décision.', english: 'The president announced his decision.' },
          ],
        },
        {
          id: 'l2-communication-5',
          french: 'proposer',
          english: 'to propose / to suggest',
          pronunciation: 'pro-poh-ZAY',
          examples: [
            { french: 'Je propose une solution.', english: 'I propose a solution.' },
            { french: 'Qu\'est-ce que tu proposes ?', english: 'What do you suggest?' },
          ],
        },
        {
          id: 'l2-communication-6',
          french: 'suggérer',
          english: 'to suggest',
          pronunciation: 'soo-zhay-RAY',
          examples: [
            { french: 'Je suggère de partir tôt.', english: 'I suggest leaving early.' },
            { french: 'Qu\'est-ce que tu suggères ?', english: 'What do you suggest?' },
          ],
        },
        {
          id: 'l2-communication-7',
          french: 'refuser',
          english: 'to refuse',
          pronunciation: 'ruh-foo-ZAY',
          examples: [
            { french: 'Il a refusé mon offre.', english: 'He refused my offer.' },
            { french: 'Je refuse de partir.', english: 'I refuse to leave.' },
          ],
        },
        {
          id: 'l2-communication-8',
          french: 'accepter',
          english: 'to accept',
          pronunciation: 'ak-sep-TAY',
          examples: [
            { french: 'J\'accepte ton invitation.', english: 'I accept your invitation.' },
            { french: 'Elle a accepté le poste.', english: 'She accepted the position.' },
          ],
        },
        {
          id: 'l2-communication-9',
          french: 'promettre',
          english: 'to promise',
          pronunciation: 'pro-MET-ruh',
          examples: [
            { french: 'Je te promets.', english: 'I promise you.' },
            { french: 'Il a promis de venir.', english: 'He promised to come.' },
          ],
        },
        {
          id: 'l2-communication-10',
          french: 'confirmer',
          english: 'to confirm',
          pronunciation: 'kon-feer-MAY',
          examples: [
            { french: 'Peux-tu confirmer la date ?', english: 'Can you confirm the date?' },
            { french: 'La réservation est confirmée.', english: 'The reservation is confirmed.' },
          ],
        },
        {
          id: 'l2-communication-11',
          french: 'annuler',
          english: 'to cancel',
          pronunciation: 'ah-noo-LAY',
          examples: [
            { french: 'Je dois annuler le rendez-vous.', english: 'I have to cancel the appointment.' },
            { french: 'Le vol a été annulé.', english: 'The flight was cancelled.' },
          ],
        },
        {
          id: 'l2-communication-12',
          french: 'informer',
          english: 'to inform',
          pronunciation: 'an-for-MAY',
          examples: [
            { french: 'Je t\'informe de ma décision.', english: 'I\'m informing you of my decision.' },
            { french: 'Il faut informer le directeur.', english: 'We must inform the director.' },
          ],
        },
        {
          id: 'l2-communication-13',
          french: 'prévenir',
          english: 'to warn / to notify',
          pronunciation: 'pray-vuh-NEER',
          examples: [
            { french: 'Préviens-moi si tu es en retard.', english: 'Let me know if you are late.' },
            { french: 'On l\'a prévenu du danger.', english: 'They warned him of the danger.' },
          ],
        },
        {
          id: 'l2-communication-14',
          french: 'rappeler',
          english: 'to remind / to call back',
          pronunciation: 'rah-play',
          examples: [
            { french: 'Rappelle-moi demain.', english: 'Call me back tomorrow.' },
            { french: 'Je te rappelle ce soir.', english: 'I\'ll call you back tonight.' },
          ],
        },
        {
          id: 'l2-communication-15',
          french: 'insister',
          english: 'to insist',
          pronunciation: 'an-sees-TAY',
          examples: [
            { french: 'J\'insiste, c\'est important.', english: 'I insist, it\'s important.' },
            { french: 'Il insiste pour payer.', english: 'He insists on paying.' },
          ],
        },
        {
          id: 'l2-communication-16',
          french: 'convaincre',
          english: 'to convince',
          pronunciation: 'kon-VAN-kruh',
          examples: [
            { french: 'Il m\'a convaincu.', english: 'He convinced me.' },
            { french: 'Je n\'arrive pas à le convaincre.', english: 'I can\'t convince him.' },
          ],
        },
        {
          id: 'l2-communication-17',
          french: 'encourager',
          english: 'to encourage',
          pronunciation: 'on-koo-rah-ZHAY',
          examples: [
            { french: 'Je t\'encourage à continuer.', english: 'I encourage you to continue.' },
            { french: 'Ses parents l\'encouragent.', english: 'His parents encourage him.' },
          ],
        },
        {
          id: 'l2-communication-18',
          french: 'critiquer',
          english: 'to criticize',
          pronunciation: 'kree-tee-KAY',
          examples: [
            { french: 'Il critique tout le monde.', english: 'He criticizes everyone.' },
            { french: 'Ne me critique pas.', english: 'Don\'t criticize me.' },
          ],
        },
        {
          id: 'l2-communication-19',
          french: 'complimenter',
          english: 'to compliment',
          pronunciation: 'kom-plee-mon-TAY',
          examples: [
            { french: 'Il m\'a complimentée.', english: 'He complimented me.' },
            { french: 'Elle aime complimenter les gens.', english: 'She likes to compliment people.' },
          ],
        },
        {
          id: 'l2-communication-20',
          french: 'excuser',
          english: 'to excuse / to apologize',
          pronunciation: 'ex-koo-ZAY',
          examples: [
            { french: 'Excusez-moi.', english: 'Excuse me.' },
            { french: 'Je m\'excuse du retard.', english: 'I apologize for the delay.' },
          ],
        },
        {
          id: 'l2-communication-21',
          french: 'reprocher',
          english: 'to blame / to reproach',
          pronunciation: 'ruh-pro-SHAY',
          examples: [
            { french: 'Ne me reproche rien.', english: 'Don\'t blame me for anything.' },
            { french: 'Elle lui reproche son absence.', english: 'She blames him for his absence.' },
          ],
        },
        {
          id: 'l2-communication-22',
          french: 'avouer',
          english: 'to confess / to admit',
          pronunciation: 'ah-voo-AY',
          examples: [
            { french: 'Il a avoué son erreur.', english: 'He admitted his mistake.' },
            { french: 'J\'avoue que c\'est difficile.', english: 'I admit it\'s difficult.' },
          ],
        },
        {
          id: 'l2-communication-23',
          french: 'nier',
          english: 'to deny',
          pronunciation: 'nee-AY',
          examples: [
            { french: 'Il nie tout.', english: 'He denies everything.' },
            { french: 'Elle a nié les accusations.', english: 'She denied the accusations.' },
          ],
        },
        {
          id: 'l2-communication-24',
          french: 'exagérer',
          english: 'to exaggerate',
          pronunciation: 'eg-zah-zhay-RAY',
          examples: [
            { french: 'Tu exagères !', english: 'You\'re exaggerating!' },
            { french: 'Il ne faut pas exagérer.', english: 'You mustn\'t exaggerate.' },
          ],
        },
        {
          id: 'l2-communication-25',
          french: 'murmurer',
          english: 'to whisper / to murmur',
          pronunciation: 'moor-moo-RAY',
          examples: [
            { french: 'Elle m\'a murmuré un secret.', english: 'She whispered a secret to me.' },
            { french: 'Il murmure quelque chose.', english: 'He is murmuring something.' },
          ],
        },
        {
          id: 'l2-communication-26',
          french: 'mentir',
          english: 'to lie',
          pronunciation: 'mon-TEER',
          examples: [
            { french: 'Ne me mens pas.', english: 'Don\'t lie to me.' },
            { french: 'Il a menti à tout le monde.', english: 'He lied to everyone.' },
          ],
        },
        {
          id: 'l2-communication-27',
          french: 'jurer',
          english: 'to swear',
          pronunciation: 'zhoo-RAY',
          examples: [
            { french: 'Je te jure que c\'est vrai.', english: 'I swear to you it\'s true.' },
            { french: 'Il a juré de dire la vérité.', english: 'He swore to tell the truth.' },
          ],
        },
        {
          id: 'l2-communication-28',
          french: 'supplier',
          english: 'to beg',
          pronunciation: 'soo-plee-AY',
          examples: [
            { french: 'Je t\'en supplie.', english: 'I beg you.' },
            { french: 'Il a supplié pour un délai.', english: 'He begged for more time.' },
          ],
        },
        {
          id: 'l2-communication-29',
          french: 'protester',
          english: 'to protest',
          pronunciation: 'pro-tes-TAY',
          examples: [
            { french: 'Les gens protestent dans la rue.', english: 'People are protesting in the street.' },
            { french: 'Il a protesté contre la décision.', english: 'He protested against the decision.' },
          ],
        },
        {
          id: 'l2-communication-30',
          french: 'répondre',
          english: 'to answer / to reply',
          pronunciation: 'ray-POND-ruh',
          examples: [
            { french: 'Réponds à ma question.', english: 'Answer my question.' },
            { french: 'Elle n\'a pas répondu.', english: 'She didn\'t reply.' },
          ],
        },
        {
          id: 'l2-communication-31',
          french: 'discuter',
          english: 'to discuss',
          pronunciation: 'dees-koo-TAY',
          examples: [
            { french: 'On peut en discuter.', english: 'We can discuss it.' },
            { french: 'Ils discutent du problème.', english: 'They are discussing the problem.' },
          ],
        },
        {
          id: 'l2-communication-32',
          french: 'bavarder',
          english: 'to chat',
          pronunciation: 'bah-var-DAY',
          examples: [
            { french: 'On a bavardé pendant des heures.', english: 'We chatted for hours.' },
            { french: 'Arrête de bavarder en classe.', english: 'Stop chatting in class.' },
          ],
        },
        {
          id: 'l2-communication-33',
          french: 'interroger',
          english: 'to question / to interrogate',
          pronunciation: 'an-teh-roh-ZHAY',
          examples: [
            { french: 'La police l\'a interrogé.', english: 'The police questioned him.' },
            { french: 'Le professeur interroge les élèves.', english: 'The teacher questions the students.' },
          ],
        },
        {
          id: 'l2-communication-34',
          french: 'préciser',
          english: 'to specify / to clarify',
          pronunciation: 'pray-see-ZAY',
          examples: [
            { french: 'Je voudrais préciser un point.', english: 'I would like to clarify a point.' },
            { french: 'Peux-tu préciser ta demande ?', english: 'Can you specify your request?' },
          ],
        },
        {
          id: 'l2-communication-35',
          french: 'résumer',
          english: 'to summarize',
          pronunciation: 'ray-zoo-MAY',
          examples: [
            { french: 'Peux-tu résumer l\'histoire ?', english: 'Can you summarize the story?' },
            { french: 'Pour résumer, c\'est simple.', english: 'To summarize, it\'s simple.' },
          ],
        },
      ],
    },

    // ─── 16. Miscellaneous Useful (~30 words) ───
    {
      id: 'l2-misc',
      name: 'Miscellaneous Useful',
      description: 'Essential everyday words that tie everything together',
      words: [
        {
          id: 'l2-misc-1',
          french: 'besoin',
          english: 'need',
          pronunciation: 'buh-ZWAN',
          examples: [
            { french: 'J\'ai besoin d\'aide.', english: 'I need help.' },
            { french: 'Tu as besoin de quelque chose ?', english: 'Do you need something?' },
          ],
        },
        {
          id: 'l2-misc-2',
          french: 'envie',
          english: 'desire / craving',
          pronunciation: 'on-VEE',
          examples: [
            { french: 'J\'ai envie de dormir.', english: 'I feel like sleeping.' },
            { french: 'Tu as envie d\'un café ?', english: 'Do you feel like a coffee?' },
          ],
        },
        {
          id: 'l2-misc-3',
          french: 'habitude',
          english: 'habit',
          pronunciation: 'ah-bee-TOOD',
          examples: [
            { french: 'J\'ai l\'habitude.', english: 'I\'m used to it.' },
            { french: 'C\'est une mauvaise habitude.', english: 'It\'s a bad habit.' },
          ],
        },
        {
          id: 'l2-misc-4',
          french: 'chance',
          english: 'luck',
          pronunciation: 'SHONS',
          examples: [
            { french: 'Bonne chance !', english: 'Good luck!' },
            { french: 'J\'ai eu de la chance.', english: 'I was lucky.' },
          ],
        },
        {
          id: 'l2-misc-5',
          french: 'risque',
          english: 'risk',
          pronunciation: 'REESK',
          examples: [
            { french: 'C\'est un risque.', english: 'It\'s a risk.' },
            { french: 'Il y a un risque de pluie.', english: 'There is a risk of rain.' },
          ],
        },
        {
          id: 'l2-misc-6',
          french: 'effort',
          english: 'effort',
          pronunciation: 'eh-FOR',
          examples: [
            { french: 'Fais un effort.', english: 'Make an effort.' },
            { french: 'L\'effort en vaut la peine.', english: 'The effort is worth it.' },
          ],
        },
        {
          id: 'l2-misc-7',
          french: 'avantage',
          english: 'advantage',
          pronunciation: 'ah-von-TAZH',
          examples: [
            { french: 'C\'est un avantage.', english: 'It\'s an advantage.' },
            { french: 'Il y a beaucoup d\'avantages.', english: 'There are many advantages.' },
          ],
        },
        {
          id: 'l2-misc-8',
          french: 'inconvénient',
          english: 'disadvantage / drawback',
          pronunciation: 'an-kon-vay-nee-ON',
          examples: [
            { french: 'L\'inconvénient est le prix.', english: 'The drawback is the price.' },
            { french: 'Il y a des inconvénients.', english: 'There are drawbacks.' },
          ],
        },
        {
          id: 'l2-misc-9',
          french: 'conseil',
          english: 'advice',
          pronunciation: 'kon-SAY',
          examples: [
            { french: 'J\'ai besoin d\'un conseil.', english: 'I need some advice.' },
            { french: 'Écoute mon conseil.', english: 'Listen to my advice.' },
          ],
        },
        {
          id: 'l2-misc-10',
          french: 'aide',
          english: 'help',
          pronunciation: 'ED',
          examples: [
            { french: 'J\'ai besoin d\'aide.', english: 'I need help.' },
            { french: 'Merci pour ton aide.', english: 'Thank you for your help.' },
          ],
        },
        {
          id: 'l2-misc-11',
          french: 'soutien',
          english: 'support',
          pronunciation: 'soo-TYAN',
          examples: [
            { french: 'Merci pour ton soutien.', english: 'Thank you for your support.' },
            { french: 'J\'ai besoin de soutien.', english: 'I need support.' },
          ],
        },
        {
          id: 'l2-misc-12',
          french: 'erreur',
          english: 'mistake / error',
          pronunciation: 'eh-RUHR',
          examples: [
            { french: 'J\'ai fait une erreur.', english: 'I made a mistake.' },
            { french: 'C\'est une erreur courante.', english: 'It\'s a common mistake.' },
          ],
        },
        {
          id: 'l2-misc-13',
          french: 'succès',
          english: 'success',
          pronunciation: 'sook-SAY',
          examples: [
            { french: 'C\'est un grand succès.', english: 'It\'s a great success.' },
            { french: 'Le succès est mérité.', english: 'The success is deserved.' },
          ],
        },
        {
          id: 'l2-misc-14',
          french: 'échec',
          english: 'failure',
          pronunciation: 'ay-SHEK',
          examples: [
            { french: 'L\'échec fait partie de la vie.', english: 'Failure is part of life.' },
            { french: 'Ce n\'est pas un échec.', english: 'It\'s not a failure.' },
          ],
        },
        {
          id: 'l2-misc-15',
          french: 'essai',
          english: 'attempt / trial',
          pronunciation: 'eh-SAY',
          examples: [
            { french: 'C\'est mon premier essai.', english: 'It\'s my first attempt.' },
            { french: 'La période d\'essai dure trois mois.', english: 'The trial period lasts three months.' },
          ],
        },
        {
          id: 'l2-misc-16',
          french: 'tentative',
          english: 'attempt',
          pronunciation: 'ton-tah-TEEV',
          examples: [
            { french: 'C\'est une tentative courageuse.', english: 'It\'s a brave attempt.' },
            { french: 'Après plusieurs tentatives.', english: 'After several attempts.' },
          ],
        },
        {
          id: 'l2-misc-17',
          french: 'choix',
          english: 'choice',
          pronunciation: 'SHWAH',
          examples: [
            { french: 'Tu as le choix.', english: 'You have a choice.' },
            { french: 'C\'est un bon choix.', english: 'It\'s a good choice.' },
          ],
        },
        {
          id: 'l2-misc-18',
          french: 'préférence',
          english: 'preference',
          pronunciation: 'pray-fay-RONS',
          examples: [
            { french: 'Quelle est ta préférence ?', english: 'What is your preference?' },
            { french: 'Je n\'ai pas de préférence.', english: 'I don\'t have a preference.' },
          ],
        },
        {
          id: 'l2-misc-19',
          french: 'occasion',
          english: 'opportunity / occasion',
          pronunciation: 'oh-kah-zee-ON',
          examples: [
            { french: 'C\'est une bonne occasion.', english: 'It\'s a good opportunity.' },
            { french: 'À l\'occasion de son anniversaire.', english: 'On the occasion of his birthday.' },
          ],
        },
        {
          id: 'l2-misc-20',
          french: 'moment',
          english: 'moment',
          pronunciation: 'moh-MON',
          examples: [
            { french: 'Un moment, s\'il vous plaît.', english: 'One moment, please.' },
            { french: 'C\'est le bon moment.', english: 'It\'s the right moment.' },
          ],
        },
        {
          id: 'l2-misc-21',
          french: 'période',
          english: 'period',
          pronunciation: 'pay-ree-OD',
          examples: [
            { french: 'C\'est une période difficile.', english: 'It\'s a difficult period.' },
            { french: 'La période des examens.', english: 'The exam period.' },
          ],
        },
        {
          id: 'l2-misc-22',
          french: 'durée',
          english: 'duration',
          pronunciation: 'doo-RAY',
          examples: [
            { french: 'Quelle est la durée du film ?', english: 'How long is the movie?' },
            { french: 'La durée du voyage est de trois heures.', english: 'The trip duration is three hours.' },
          ],
        },
        {
          id: 'l2-misc-23',
          french: 'début',
          english: 'beginning / start',
          pronunciation: 'day-BOO',
          examples: [
            { french: 'C\'est le début du film.', english: 'It\'s the beginning of the movie.' },
            { french: 'Au début, c\'était difficile.', english: 'In the beginning, it was difficult.' },
          ],
        },
        {
          id: 'l2-misc-24',
          french: 'fin',
          english: 'end',
          pronunciation: 'FAN',
          examples: [
            { french: 'C\'est la fin du cours.', english: 'It\'s the end of class.' },
            { french: 'À la fin de la journée.', english: 'At the end of the day.' },
          ],
        },
        {
          id: 'l2-misc-25',
          french: 'suite',
          english: 'continuation / sequel',
          pronunciation: 'SWEET',
          examples: [
            { french: 'La suite demain.', english: 'The rest tomorrow.' },
            { french: 'J\'attends la suite avec impatience.', english: 'I\'m waiting for the continuation eagerly.' },
          ],
        },
        {
          id: 'l2-misc-26',
          french: 'reste',
          english: 'rest / remainder',
          pronunciation: 'REST',
          examples: [
            { french: 'Mange le reste.', english: 'Eat the rest.' },
            { french: 'Le reste de la journée.', english: 'The rest of the day.' },
          ],
        },
        {
          id: 'l2-misc-27',
          french: 'partie',
          english: 'part',
          pronunciation: 'par-TEE',
          examples: [
            { french: 'C\'est une grande partie du travail.', english: 'It\'s a big part of the work.' },
            { french: 'La première partie du livre.', english: 'The first part of the book.' },
          ],
        },
        {
          id: 'l2-misc-28',
          french: 'moitié',
          english: 'half',
          pronunciation: 'mwah-tee-AY',
          examples: [
            { french: 'J\'ai mangé la moitié.', english: 'I ate half.' },
            { french: 'La moitié du chemin.', english: 'Half of the way.' },
          ],
        },
        {
          id: 'l2-misc-29',
          french: 'total',
          english: 'total',
          pronunciation: 'toh-TAL',
          examples: [
            { french: 'Le total est de cinquante euros.', english: 'The total is fifty euros.' },
            { french: 'Au total, nous sommes dix.', english: 'In total, there are ten of us.' },
          ],
        },
        {
          id: 'l2-misc-30',
          french: 'ensemble',
          english: 'together',
          pronunciation: 'on-SOM-bluh',
          examples: [
            { french: 'On va travailler ensemble.', english: 'We\'re going to work together.' },
            { french: 'Ils vivent ensemble.', english: 'They live together.' },
          ],
        },
        {
          id: 'l2-misc-31',
          french: 'doute',
          english: 'doubt',
          pronunciation: 'DOOT',
          examples: [
            { french: 'J\'ai un doute.', english: 'I have a doubt.' },
            { french: 'Sans aucun doute.', english: 'Without any doubt.' },
          ],
        },
        {
          id: 'l2-misc-32',
          french: 'certitude',
          english: 'certainty',
          pronunciation: 'sair-tee-TOOD',
          examples: [
            { french: 'J\'ai la certitude qu\'il viendra.', english: 'I am certain he will come.' },
            { french: 'Avec certitude.', english: 'With certainty.' },
          ],
        },
        {
          id: 'l2-misc-33',
          french: 'surprise',
          english: 'surprise',
          pronunciation: 'soor-PREEZ',
          examples: [
            { french: 'Quelle surprise !', english: 'What a surprise!' },
            { french: 'C\'est une bonne surprise.', english: 'It\'s a nice surprise.' },
          ],
        },
        {
          id: 'l2-misc-34',
          french: 'secret',
          english: 'secret',
          pronunciation: 'suh-KRAY',
          examples: [
            { french: 'C\'est un secret.', english: 'It\'s a secret.' },
            { french: 'Garde le secret.', english: 'Keep the secret.' },
          ],
        },
        {
          id: 'l2-misc-35',
          french: 'but',
          english: 'goal / aim',
          pronunciation: 'BOOT',
          examples: [
            { french: 'Mon but est de réussir.', english: 'My goal is to succeed.' },
            { french: 'Quel est ton but ?', english: 'What is your aim?' },
          ],
        },
      ],
    },
  ],
};
