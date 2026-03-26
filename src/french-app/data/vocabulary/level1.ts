import { VocabLevel } from './types';

export const level1: VocabLevel = {
  id: 'level-1',
  level: 1,
  title: 'Essential French',
  description: 'The 300 most used French words to get you started',
  wordCount: 300,
  topics: [
    // ─────────────────────────────────────────────
    // TOPIC 1: Greetings & Basics (20 words)
    // ─────────────────────────────────────────────
    {
      id: 'greetings-basics',
      name: 'Greetings & Basics',
      description: 'Essential greetings and polite expressions for everyday interactions',
      words: [
        {
          id: 'l1-greetings-1',
          french: 'bonjour',
          english: 'hello, good morning',
          pronunciation: 'bohn-ZHOOR',
          examples: [
            { french: 'Bonjour, comment allez-vous?', english: 'Hello, how are you?' },
            { french: 'Je dis bonjour a mes voisins.', english: 'I say hello to my neighbors.' },
          ],
        },
        {
          id: 'l1-greetings-2',
          french: 'bonsoir',
          english: 'good evening',
          pronunciation: 'bohn-SWAHR',
          examples: [
            { french: 'Bonsoir, madame.', english: 'Good evening, madam.' },
            { french: 'Il dit bonsoir avant de partir.', english: 'He says good evening before leaving.' },
          ],
        },
        {
          id: 'l1-greetings-3',
          french: 'salut',
          english: 'hi, bye (informal)',
          pronunciation: 'sah-LU',
          examples: [
            { french: 'Salut, ca va?', english: 'Hi, how are you?' },
            { french: 'Salut, a demain!', english: 'Bye, see you tomorrow!' },
          ],
        },
        {
          id: 'l1-greetings-4',
          french: 'merci',
          english: 'thank you',
          pronunciation: 'mehr-SEE',
          examples: [
            { french: 'Merci beaucoup pour le cadeau.', english: 'Thank you very much for the gift.' },
            { french: 'Merci, c\'est tres gentil.', english: 'Thank you, that\'s very kind.' },
          ],
        },
        {
          id: 'l1-greetings-5',
          french: 's\'il vous plait',
          english: 'please (formal)',
          pronunciation: 'seel voo PLEH',
          examples: [
            { french: 'Un cafe, s\'il vous plait.', english: 'A coffee, please.' },
            { french: 'S\'il vous plait, fermez la porte.', english: 'Please, close the door.' },
          ],
        },
        {
          id: 'l1-greetings-6',
          french: 'oui',
          english: 'yes',
          pronunciation: 'WEE',
          examples: [
            { french: 'Oui, je comprends.', english: 'Yes, I understand.' },
            { french: 'Oui, c\'est correct.', english: 'Yes, that\'s correct.' },
          ],
        },
        {
          id: 'l1-greetings-7',
          french: 'non',
          english: 'no',
          pronunciation: 'NOHN',
          examples: [
            { french: 'Non, je ne veux pas.', english: 'No, I don\'t want to.' },
            { french: 'Non merci, ca va.', english: 'No thank you, I\'m fine.' },
          ],
        },
        {
          id: 'l1-greetings-8',
          french: 'excusez-moi',
          english: 'excuse me',
          pronunciation: 'ex-ku-ZAY mwah',
          examples: [
            { french: 'Excusez-moi, ou est la gare?', english: 'Excuse me, where is the station?' },
            { french: 'Excusez-moi, je suis en retard.', english: 'Excuse me, I am late.' },
          ],
        },
        {
          id: 'l1-greetings-9',
          french: 'au revoir',
          english: 'goodbye',
          pronunciation: 'oh ruh-VWAHR',
          examples: [
            { french: 'Au revoir et bonne journee!', english: 'Goodbye and have a good day!' },
            { french: 'Il dit au revoir a ses amis.', english: 'He says goodbye to his friends.' },
          ],
        },
        {
          id: 'l1-greetings-10',
          french: 'bienvenue',
          english: 'welcome',
          pronunciation: 'byehn-vuh-NU',
          examples: [
            { french: 'Bienvenue en France!', english: 'Welcome to France!' },
            { french: 'Bienvenue dans notre maison.', english: 'Welcome to our house.' },
          ],
        },
        {
          id: 'l1-greetings-11',
          french: 'comment',
          english: 'how',
          pronunciation: 'koh-MAHN',
          examples: [
            { french: 'Comment tu t\'appelles?', english: 'What is your name?' },
            { french: 'Comment allez-vous?', english: 'How are you?' },
          ],
        },
        {
          id: 'l1-greetings-12',
          french: 'pourquoi',
          english: 'why',
          pronunciation: 'poor-KWAH',
          examples: [
            { french: 'Pourquoi tu es triste?', english: 'Why are you sad?' },
            { french: 'Pourquoi pas?', english: 'Why not?' },
          ],
        },
        {
          id: 'l1-greetings-13',
          french: 'quand',
          english: 'when',
          pronunciation: 'KAHN',
          examples: [
            { french: 'Quand est-ce que tu arrives?', english: 'When are you arriving?' },
            { french: 'Quand commence le film?', english: 'When does the movie start?' },
          ],
        },
        {
          id: 'l1-greetings-14',
          french: 'combien',
          english: 'how much, how many',
          pronunciation: 'kohm-BYEHN',
          examples: [
            { french: 'Combien ca coute?', english: 'How much does it cost?' },
            { french: 'Combien de personnes viennent?', english: 'How many people are coming?' },
          ],
        },
        {
          id: 'l1-greetings-15',
          french: 'pardon',
          english: 'sorry, pardon',
          pronunciation: 'par-DOHN',
          examples: [
            { french: 'Pardon, je ne comprends pas.', english: 'Sorry, I don\'t understand.' },
            { french: 'Pardon, vous pouvez repeter?', english: 'Pardon, can you repeat?' },
          ],
        },
        {
          id: 'l1-greetings-16',
          french: 'monsieur',
          english: 'sir, mister',
          pronunciation: 'muh-SYUH',
          examples: [
            { french: 'Bonjour, monsieur Dupont.', english: 'Hello, Mr. Dupont.' },
            { french: 'Monsieur, votre table est prete.', english: 'Sir, your table is ready.' },
          ],
        },
        {
          id: 'l1-greetings-17',
          french: 'madame',
          english: 'madam, mrs.',
          pronunciation: 'mah-DAHM',
          examples: [
            { french: 'Madame, puis-je vous aider?', english: 'Madam, may I help you?' },
            { french: 'Bonjour, madame Martin.', english: 'Hello, Mrs. Martin.' },
          ],
        },
        {
          id: 'l1-greetings-18',
          french: 'ca va',
          english: 'how are you / I\'m fine',
          pronunciation: 'sah VAH',
          examples: [
            { french: 'Ca va? Oui, ca va bien.', english: 'How are you? Yes, I\'m fine.' },
            { french: 'Ca va, merci, et toi?', english: 'I\'m fine, thanks, and you?' },
          ],
        },
        {
          id: 'l1-greetings-19',
          french: 'd\'accord',
          english: 'okay, agreed',
          pronunciation: 'dah-KOHR',
          examples: [
            { french: 'D\'accord, on y va!', english: 'Okay, let\'s go!' },
            { french: 'Tu viens demain? D\'accord.', english: 'You\'re coming tomorrow? Okay.' },
          ],
        },
        {
          id: 'l1-greetings-20',
          french: 'voila',
          english: 'there you go, here it is',
          pronunciation: 'vwah-LAH',
          examples: [
            { french: 'Voila votre commande.', english: 'Here is your order.' },
            { french: 'Et voila, c\'est fini!', english: 'And there you go, it\'s done!' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 2: Pronouns & Determiners (20 words)
    // ─────────────────────────────────────────────
    {
      id: 'pronouns-determiners',
      name: 'Pronouns & Determiners',
      description: 'Subject pronouns and possessive determiners you will use in every sentence',
      words: [
        {
          id: 'l1-pronouns-1',
          french: 'je',
          english: 'I',
          pronunciation: 'ZHUH',
          examples: [
            { french: 'Je suis etudiant.', english: 'I am a student.' },
            { french: 'Je parle francais.', english: 'I speak French.' },
          ],
        },
        {
          id: 'l1-pronouns-2',
          french: 'tu',
          english: 'you (informal)',
          pronunciation: 'TU',
          examples: [
            { french: 'Tu viens avec moi?', english: 'Are you coming with me?' },
            { french: 'Tu es tres gentil.', english: 'You are very kind.' },
          ],
        },
        {
          id: 'l1-pronouns-3',
          french: 'il',
          english: 'he, it',
          pronunciation: 'EEL',
          examples: [
            { french: 'Il travaille a Paris.', english: 'He works in Paris.' },
            { french: 'Il fait beau aujourd\'hui.', english: 'It\'s nice weather today.' },
          ],
        },
        {
          id: 'l1-pronouns-4',
          french: 'elle',
          english: 'she, it',
          pronunciation: 'ELL',
          examples: [
            { french: 'Elle aime la musique.', english: 'She likes music.' },
            { french: 'Elle est tres grande.', english: 'She is very tall.' },
          ],
        },
        {
          id: 'l1-pronouns-5',
          french: 'nous',
          english: 'we',
          pronunciation: 'NOO',
          examples: [
            { french: 'Nous allons au cinema.', english: 'We are going to the cinema.' },
            { french: 'Nous habitons a Lyon.', english: 'We live in Lyon.' },
          ],
        },
        {
          id: 'l1-pronouns-6',
          french: 'vous',
          english: 'you (formal/plural)',
          pronunciation: 'VOO',
          examples: [
            { french: 'Vous parlez anglais?', english: 'Do you speak English?' },
            { french: 'Vous etes les bienvenus.', english: 'You are welcome.' },
          ],
        },
        {
          id: 'l1-pronouns-7',
          french: 'ils',
          english: 'they (masculine)',
          pronunciation: 'EEL',
          examples: [
            { french: 'Ils jouent au football.', english: 'They play football.' },
            { french: 'Ils arrivent demain.', english: 'They arrive tomorrow.' },
          ],
        },
        {
          id: 'l1-pronouns-8',
          french: 'elles',
          english: 'they (feminine)',
          pronunciation: 'ELL',
          examples: [
            { french: 'Elles sont tres contentes.', english: 'They are very happy.' },
            { french: 'Elles parlent ensemble.', english: 'They talk together.' },
          ],
        },
        {
          id: 'l1-pronouns-9',
          french: 'on',
          english: 'one, we (informal)',
          pronunciation: 'OHN',
          examples: [
            { french: 'On va au parc?', english: 'Shall we go to the park?' },
            { french: 'En France, on mange bien.', english: 'In France, one eats well.' },
          ],
        },
        {
          id: 'l1-pronouns-10',
          french: 'ce',
          english: 'this, that (masc.)',
          pronunciation: 'SUH',
          examples: [
            { french: 'Ce livre est interessant.', english: 'This book is interesting.' },
            { french: 'Ce matin, il pleut.', english: 'This morning, it\'s raining.' },
          ],
        },
        {
          id: 'l1-pronouns-11',
          french: 'cette',
          english: 'this, that (fem.)',
          pronunciation: 'SET',
          examples: [
            { french: 'Cette maison est belle.', english: 'This house is beautiful.' },
            { french: 'J\'aime cette chanson.', english: 'I like this song.' },
          ],
        },
        {
          id: 'l1-pronouns-12',
          french: 'ces',
          english: 'these, those',
          pronunciation: 'SAY',
          examples: [
            { french: 'Ces fleurs sont jolies.', english: 'These flowers are pretty.' },
            { french: 'Ces enfants jouent dehors.', english: 'These children play outside.' },
          ],
        },
        {
          id: 'l1-pronouns-13',
          french: 'mon',
          english: 'my (masc.)',
          pronunciation: 'MOHN',
          examples: [
            { french: 'Mon pere est medecin.', english: 'My father is a doctor.' },
            { french: 'C\'est mon livre prefere.', english: 'It\'s my favorite book.' },
          ],
        },
        {
          id: 'l1-pronouns-14',
          french: 'ma',
          english: 'my (fem.)',
          pronunciation: 'MAH',
          examples: [
            { french: 'Ma mere cuisine bien.', english: 'My mother cooks well.' },
            { french: 'C\'est ma voiture.', english: 'It\'s my car.' },
          ],
        },
        {
          id: 'l1-pronouns-15',
          french: 'mes',
          english: 'my (plural)',
          pronunciation: 'MAY',
          examples: [
            { french: 'Mes amis arrivent ce soir.', english: 'My friends arrive tonight.' },
            { french: 'Ou sont mes cles?', english: 'Where are my keys?' },
          ],
        },
        {
          id: 'l1-pronouns-16',
          french: 'ton',
          english: 'your (masc., informal)',
          pronunciation: 'TOHN',
          examples: [
            { french: 'Ton frere est sympa.', english: 'Your brother is nice.' },
            { french: 'C\'est ton tour.', english: 'It\'s your turn.' },
          ],
        },
        {
          id: 'l1-pronouns-17',
          french: 'ta',
          english: 'your (fem., informal)',
          pronunciation: 'TAH',
          examples: [
            { french: 'Ta soeur est la?', english: 'Is your sister here?' },
            { french: 'Ou est ta maison?', english: 'Where is your house?' },
          ],
        },
        {
          id: 'l1-pronouns-18',
          french: 'tes',
          english: 'your (plural, informal)',
          pronunciation: 'TAY',
          examples: [
            { french: 'Tes parents sont gentils.', english: 'Your parents are kind.' },
            { french: 'Ce sont tes livres?', english: 'Are these your books?' },
          ],
        },
        {
          id: 'l1-pronouns-19',
          french: 'son',
          english: 'his, her, its (masc.)',
          pronunciation: 'SOHN',
          examples: [
            { french: 'Son chien est adorable.', english: 'His/Her dog is adorable.' },
            { french: 'C\'est son probleme.', english: 'It\'s his/her problem.' },
          ],
        },
        {
          id: 'l1-pronouns-20',
          french: 'sa',
          english: 'his, her, its (fem.)',
          pronunciation: 'SAH',
          examples: [
            { french: 'Sa maison est grande.', english: 'His/Her house is big.' },
            { french: 'Il aime sa ville.', english: 'He likes his city.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 3: Common Verbs (40 words)
    // ─────────────────────────────────────────────
    {
      id: 'common-verbs',
      name: 'Common Verbs',
      description: 'The most frequently used French verbs in their infinitive form',
      words: [
        {
          id: 'l1-verbs-1',
          french: 'etre',
          english: 'to be',
          pronunciation: 'EH-truh',
          examples: [
            { french: 'Je veux etre heureux.', english: 'I want to be happy.' },
            { french: 'Il est professeur.', english: 'He is a teacher.' },
          ],
        },
        {
          id: 'l1-verbs-2',
          french: 'avoir',
          english: 'to have',
          pronunciation: 'ah-VWAHR',
          examples: [
            { french: 'J\'ai deux freres.', english: 'I have two brothers.' },
            { french: 'Elle a une belle maison.', english: 'She has a beautiful house.' },
          ],
        },
        {
          id: 'l1-verbs-3',
          french: 'faire',
          english: 'to do, to make',
          pronunciation: 'FEHR',
          examples: [
            { french: 'Qu\'est-ce que tu fais?', english: 'What are you doing?' },
            { french: 'Je fais un gateau.', english: 'I\'m making a cake.' },
          ],
        },
        {
          id: 'l1-verbs-4',
          french: 'aller',
          english: 'to go',
          pronunciation: 'ah-LAY',
          examples: [
            { french: 'Je vais a l\'ecole.', english: 'I go to school.' },
            { french: 'Nous allons en vacances.', english: 'We are going on vacation.' },
          ],
        },
        {
          id: 'l1-verbs-5',
          french: 'venir',
          english: 'to come',
          pronunciation: 'vuh-NEER',
          examples: [
            { french: 'Tu viens avec nous?', english: 'Are you coming with us?' },
            { french: 'Il vient de Paris.', english: 'He comes from Paris.' },
          ],
        },
        {
          id: 'l1-verbs-6',
          french: 'pouvoir',
          english: 'to be able to, can',
          pronunciation: 'poo-VWAHR',
          examples: [
            { french: 'Je peux t\'aider.', english: 'I can help you.' },
            { french: 'Vous pouvez entrer.', english: 'You can come in.' },
          ],
        },
        {
          id: 'l1-verbs-7',
          french: 'vouloir',
          english: 'to want',
          pronunciation: 'voo-LWAHR',
          examples: [
            { french: 'Je veux un cafe.', english: 'I want a coffee.' },
            { french: 'Elle veut partir.', english: 'She wants to leave.' },
          ],
        },
        {
          id: 'l1-verbs-8',
          french: 'devoir',
          english: 'to have to, must',
          pronunciation: 'duh-VWAHR',
          examples: [
            { french: 'Je dois travailler demain.', english: 'I have to work tomorrow.' },
            { french: 'Tu dois faire attention.', english: 'You must pay attention.' },
          ],
        },
        {
          id: 'l1-verbs-9',
          french: 'savoir',
          english: 'to know (a fact)',
          pronunciation: 'sah-VWAHR',
          examples: [
            { french: 'Je sais ou il habite.', english: 'I know where he lives.' },
            { french: 'Tu sais nager?', english: 'Do you know how to swim?' },
          ],
        },
        {
          id: 'l1-verbs-10',
          french: 'connaitre',
          english: 'to know (a person/place)',
          pronunciation: 'koh-NEH-truh',
          examples: [
            { french: 'Tu connais Marie?', english: 'Do you know Marie?' },
            { french: 'Je connais bien cette ville.', english: 'I know this city well.' },
          ],
        },
        {
          id: 'l1-verbs-11',
          french: 'voir',
          english: 'to see',
          pronunciation: 'VWAHR',
          examples: [
            { french: 'Je vois la mer.', english: 'I see the sea.' },
            { french: 'Tu vois ce que je veux dire?', english: 'Do you see what I mean?' },
          ],
        },
        {
          id: 'l1-verbs-12',
          french: 'dire',
          english: 'to say, to tell',
          pronunciation: 'DEER',
          examples: [
            { french: 'Qu\'est-ce que tu dis?', english: 'What are you saying?' },
            { french: 'Il dit la verite.', english: 'He tells the truth.' },
          ],
        },
        {
          id: 'l1-verbs-13',
          french: 'prendre',
          english: 'to take',
          pronunciation: 'PRAHN-druh',
          examples: [
            { french: 'Je prends le bus.', english: 'I take the bus.' },
            { french: 'Prends ton temps.', english: 'Take your time.' },
          ],
        },
        {
          id: 'l1-verbs-14',
          french: 'donner',
          english: 'to give',
          pronunciation: 'doh-NAY',
          examples: [
            { french: 'Il me donne un cadeau.', english: 'He gives me a gift.' },
            { french: 'Donne-moi ta main.', english: 'Give me your hand.' },
          ],
        },
        {
          id: 'l1-verbs-15',
          french: 'parler',
          english: 'to speak, to talk',
          pronunciation: 'par-LAY',
          examples: [
            { french: 'Je parle un peu francais.', english: 'I speak a little French.' },
            { french: 'Nous parlons de nos vacances.', english: 'We talk about our vacation.' },
          ],
        },
        {
          id: 'l1-verbs-16',
          french: 'manger',
          english: 'to eat',
          pronunciation: 'mahn-ZHAY',
          examples: [
            { french: 'Nous mangeons a midi.', english: 'We eat at noon.' },
            { french: 'Tu veux manger quelque chose?', english: 'Do you want to eat something?' },
          ],
        },
        {
          id: 'l1-verbs-17',
          french: 'boire',
          english: 'to drink',
          pronunciation: 'BWAHR',
          examples: [
            { french: 'Je bois de l\'eau.', english: 'I drink water.' },
            { french: 'Qu\'est-ce que vous buvez?', english: 'What are you drinking?' },
          ],
        },
        {
          id: 'l1-verbs-18',
          french: 'dormir',
          english: 'to sleep',
          pronunciation: 'dohr-MEER',
          examples: [
            { french: 'Je dors huit heures par nuit.', english: 'I sleep eight hours per night.' },
            { french: 'Le bebe dort bien.', english: 'The baby sleeps well.' },
          ],
        },
        {
          id: 'l1-verbs-19',
          french: 'travailler',
          english: 'to work',
          pronunciation: 'trah-vah-YAY',
          examples: [
            { french: 'Je travaille dans un bureau.', english: 'I work in an office.' },
            { french: 'Elle travaille beaucoup.', english: 'She works a lot.' },
          ],
        },
        {
          id: 'l1-verbs-20',
          french: 'jouer',
          english: 'to play',
          pronunciation: 'zhoo-AY',
          examples: [
            { french: 'Les enfants jouent dans le jardin.', english: 'The children play in the garden.' },
            { french: 'Il joue de la guitare.', english: 'He plays the guitar.' },
          ],
        },
        {
          id: 'l1-verbs-21',
          french: 'acheter',
          english: 'to buy',
          pronunciation: 'ash-TAY',
          examples: [
            { french: 'Je veux acheter du pain.', english: 'I want to buy some bread.' },
            { french: 'Elle achete des fleurs.', english: 'She buys flowers.' },
          ],
        },
        {
          id: 'l1-verbs-22',
          french: 'vendre',
          english: 'to sell',
          pronunciation: 'VAHN-druh',
          examples: [
            { french: 'Il vend sa voiture.', english: 'He is selling his car.' },
            { french: 'Ce magasin vend des livres.', english: 'This store sells books.' },
          ],
        },
        {
          id: 'l1-verbs-23',
          french: 'ecrire',
          english: 'to write',
          pronunciation: 'ay-KREER',
          examples: [
            { french: 'J\'ecris une lettre.', english: 'I\'m writing a letter.' },
            { french: 'Elle ecrit un roman.', english: 'She is writing a novel.' },
          ],
        },
        {
          id: 'l1-verbs-24',
          french: 'lire',
          english: 'to read',
          pronunciation: 'LEER',
          examples: [
            { french: 'Je lis le journal chaque matin.', english: 'I read the newspaper every morning.' },
            { french: 'Tu aimes lire?', english: 'Do you like to read?' },
          ],
        },
        {
          id: 'l1-verbs-25',
          french: 'comprendre',
          english: 'to understand',
          pronunciation: 'kohm-PRAHN-druh',
          examples: [
            { french: 'Je comprends le francais.', english: 'I understand French.' },
            { french: 'Tu comprends ce que je dis?', english: 'Do you understand what I\'m saying?' },
          ],
        },
        {
          id: 'l1-verbs-26',
          french: 'aimer',
          english: 'to love, to like',
          pronunciation: 'eh-MAY',
          examples: [
            { french: 'J\'aime la France.', english: 'I love France.' },
            { french: 'Tu aimes le chocolat?', english: 'Do you like chocolate?' },
          ],
        },
        {
          id: 'l1-verbs-27',
          french: 'detester',
          english: 'to hate',
          pronunciation: 'day-teh-STAY',
          examples: [
            { french: 'Je deteste le froid.', english: 'I hate the cold.' },
            { french: 'Il deteste attendre.', english: 'He hates waiting.' },
          ],
        },
        {
          id: 'l1-verbs-28',
          french: 'preferer',
          english: 'to prefer',
          pronunciation: 'pray-fay-RAY',
          examples: [
            { french: 'Je prefere le the au cafe.', english: 'I prefer tea to coffee.' },
            { french: 'Elle prefere rester a la maison.', english: 'She prefers to stay at home.' },
          ],
        },
        {
          id: 'l1-verbs-29',
          french: 'chercher',
          english: 'to look for, to search',
          pronunciation: 'shehr-SHAY',
          examples: [
            { french: 'Je cherche mes cles.', english: 'I\'m looking for my keys.' },
            { french: 'Elle cherche un emploi.', english: 'She is looking for a job.' },
          ],
        },
        {
          id: 'l1-verbs-30',
          french: 'trouver',
          english: 'to find',
          pronunciation: 'troo-VAY',
          examples: [
            { french: 'J\'ai trouve la reponse.', english: 'I found the answer.' },
            { french: 'Tu trouves ca interessant?', english: 'Do you find that interesting?' },
          ],
        },
        {
          id: 'l1-verbs-31',
          french: 'attendre',
          english: 'to wait',
          pronunciation: 'ah-TAHN-druh',
          examples: [
            { french: 'J\'attends le bus.', english: 'I\'m waiting for the bus.' },
            { french: 'Attendez-moi, s\'il vous plait.', english: 'Wait for me, please.' },
          ],
        },
        {
          id: 'l1-verbs-32',
          french: 'repondre',
          english: 'to answer, to reply',
          pronunciation: 'ray-POHN-druh',
          examples: [
            { french: 'Il repond a ma question.', english: 'He answers my question.' },
            { french: 'Reponds au telephone!', english: 'Answer the phone!' },
          ],
        },
        {
          id: 'l1-verbs-33',
          french: 'demander',
          english: 'to ask',
          pronunciation: 'duh-mahn-DAY',
          examples: [
            { french: 'Je demande l\'addition.', english: 'I\'m asking for the bill.' },
            { french: 'Il demande de l\'aide.', english: 'He asks for help.' },
          ],
        },
        {
          id: 'l1-verbs-34',
          french: 'penser',
          english: 'to think',
          pronunciation: 'pahn-SAY',
          examples: [
            { french: 'Je pense que c\'est vrai.', english: 'I think it\'s true.' },
            { french: 'A quoi tu penses?', english: 'What are you thinking about?' },
          ],
        },
        {
          id: 'l1-verbs-35',
          french: 'croire',
          english: 'to believe',
          pronunciation: 'KRWAHR',
          examples: [
            { french: 'Je crois que oui.', english: 'I believe so.' },
            { french: 'Tu crois a la chance?', english: 'Do you believe in luck?' },
          ],
        },
        {
          id: 'l1-verbs-36',
          french: 'commencer',
          english: 'to begin, to start',
          pronunciation: 'koh-mahn-SAY',
          examples: [
            { french: 'Le film commence a huit heures.', english: 'The movie starts at eight.' },
            { french: 'Je commence un nouveau travail.', english: 'I\'m starting a new job.' },
          ],
        },
        {
          id: 'l1-verbs-37',
          french: 'finir',
          english: 'to finish',
          pronunciation: 'fee-NEER',
          examples: [
            { french: 'J\'ai fini mes devoirs.', english: 'I finished my homework.' },
            { french: 'Le cours finit a cinq heures.', english: 'The class finishes at five.' },
          ],
        },
        {
          id: 'l1-verbs-38',
          french: 'ouvrir',
          english: 'to open',
          pronunciation: 'oo-VREER',
          examples: [
            { french: 'Ouvre la fenetre, s\'il te plait.', english: 'Open the window, please.' },
            { french: 'Le magasin ouvre a neuf heures.', english: 'The store opens at nine.' },
          ],
        },
        {
          id: 'l1-verbs-39',
          french: 'fermer',
          english: 'to close',
          pronunciation: 'fehr-MAY',
          examples: [
            { french: 'Ferme la porte!', english: 'Close the door!' },
            { french: 'Le restaurant ferme a minuit.', english: 'The restaurant closes at midnight.' },
          ],
        },
        {
          id: 'l1-verbs-40',
          french: 'mettre',
          english: 'to put, to put on',
          pronunciation: 'MEH-truh',
          examples: [
            { french: 'Je mets mon manteau.', english: 'I\'m putting on my coat.' },
            { french: 'Mets le livre sur la table.', english: 'Put the book on the table.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 4: Numbers (20 words)
    // ─────────────────────────────────────────────
    {
      id: 'numbers',
      name: 'Numbers',
      description: 'Essential numbers and counting words',
      words: [
        {
          id: 'l1-numbers-1',
          french: 'zero',
          english: 'zero',
          pronunciation: 'zay-ROH',
          examples: [
            { french: 'La temperature est de zero degre.', english: 'The temperature is zero degrees.' },
            { french: 'J\'ai zero erreur.', english: 'I have zero errors.' },
          ],
        },
        {
          id: 'l1-numbers-2',
          french: 'un',
          english: 'one',
          pronunciation: 'UHN',
          examples: [
            { french: 'J\'ai un frere.', english: 'I have one brother.' },
            { french: 'Il reste un gateau.', english: 'There is one cake left.' },
          ],
        },
        {
          id: 'l1-numbers-3',
          french: 'deux',
          english: 'two',
          pronunciation: 'DUH',
          examples: [
            { french: 'J\'ai deux chats.', english: 'I have two cats.' },
            { french: 'Deux cafes, s\'il vous plait.', english: 'Two coffees, please.' },
          ],
        },
        {
          id: 'l1-numbers-4',
          french: 'trois',
          english: 'three',
          pronunciation: 'TWAH',
          examples: [
            { french: 'Il y a trois enfants.', english: 'There are three children.' },
            { french: 'J\'arrive dans trois minutes.', english: 'I\'ll arrive in three minutes.' },
          ],
        },
        {
          id: 'l1-numbers-5',
          french: 'quatre',
          english: 'four',
          pronunciation: 'KAH-truh',
          examples: [
            { french: 'Il y a quatre saisons.', english: 'There are four seasons.' },
            { french: 'J\'ai quatre cours aujourd\'hui.', english: 'I have four classes today.' },
          ],
        },
        {
          id: 'l1-numbers-6',
          french: 'cinq',
          english: 'five',
          pronunciation: 'SAHNK',
          examples: [
            { french: 'J\'ai cinq doigts.', english: 'I have five fingers.' },
            { french: 'Il est cinq heures.', english: 'It is five o\'clock.' },
          ],
        },
        {
          id: 'l1-numbers-7',
          french: 'six',
          english: 'six',
          pronunciation: 'SEES',
          examples: [
            { french: 'Il y a six oeufs.', english: 'There are six eggs.' },
            { french: 'J\'ai six ans d\'experience.', english: 'I have six years of experience.' },
          ],
        },
        {
          id: 'l1-numbers-8',
          french: 'sept',
          english: 'seven',
          pronunciation: 'SET',
          examples: [
            { french: 'Il y a sept jours dans une semaine.', english: 'There are seven days in a week.' },
            { french: 'Mon fils a sept ans.', english: 'My son is seven years old.' },
          ],
        },
        {
          id: 'l1-numbers-9',
          french: 'huit',
          english: 'eight',
          pronunciation: 'WEET',
          examples: [
            { french: 'Le film commence a huit heures.', english: 'The movie starts at eight.' },
            { french: 'J\'ai mange huit fraises.', english: 'I ate eight strawberries.' },
          ],
        },
        {
          id: 'l1-numbers-10',
          french: 'neuf',
          english: 'nine',
          pronunciation: 'NUHF',
          examples: [
            { french: 'Le magasin ouvre a neuf heures.', english: 'The store opens at nine.' },
            { french: 'Il y a neuf planetes... ou huit.', english: 'There are nine planets... or eight.' },
          ],
        },
        {
          id: 'l1-numbers-11',
          french: 'dix',
          english: 'ten',
          pronunciation: 'DEES',
          examples: [
            { french: 'J\'ai dix euros.', english: 'I have ten euros.' },
            { french: 'Il arrive dans dix minutes.', english: 'He arrives in ten minutes.' },
          ],
        },
        {
          id: 'l1-numbers-12',
          french: 'vingt',
          english: 'twenty',
          pronunciation: 'VAHN',
          examples: [
            { french: 'J\'ai vingt ans.', english: 'I am twenty years old.' },
            { french: 'Il y a vingt eleves dans la classe.', english: 'There are twenty students in the class.' },
          ],
        },
        {
          id: 'l1-numbers-13',
          french: 'trente',
          english: 'thirty',
          pronunciation: 'TRAHNT',
          examples: [
            { french: 'Il a trente ans.', english: 'He is thirty years old.' },
            { french: 'Le mois a trente jours.', english: 'The month has thirty days.' },
          ],
        },
        {
          id: 'l1-numbers-14',
          french: 'cinquante',
          english: 'fifty',
          pronunciation: 'sahn-KAHNT',
          examples: [
            { french: 'Ma grand-mere a cinquante ans.', english: 'My grandmother is fifty years old.' },
            { french: 'Ca coute cinquante euros.', english: 'It costs fifty euros.' },
          ],
        },
        {
          id: 'l1-numbers-15',
          french: 'cent',
          english: 'one hundred',
          pronunciation: 'SAHN',
          examples: [
            { french: 'J\'ai cent euros.', english: 'I have one hundred euros.' },
            { french: 'Il y a cent personnes.', english: 'There are one hundred people.' },
          ],
        },
        {
          id: 'l1-numbers-16',
          french: 'mille',
          english: 'one thousand',
          pronunciation: 'MEEL',
          examples: [
            { french: 'Ca coute mille euros.', english: 'It costs one thousand euros.' },
            { french: 'Il habite a mille kilometres.', english: 'He lives a thousand kilometers away.' },
          ],
        },
        {
          id: 'l1-numbers-17',
          french: 'premier',
          english: 'first',
          pronunciation: 'pruh-MYAY',
          examples: [
            { french: 'C\'est mon premier jour.', english: 'It\'s my first day.' },
            { french: 'Le premier etage est en haut.', english: 'The first floor is upstairs.' },
          ],
        },
        {
          id: 'l1-numbers-18',
          french: 'deuxieme',
          english: 'second',
          pronunciation: 'duh-ZYEM',
          examples: [
            { french: 'C\'est la deuxieme fois.', english: 'It\'s the second time.' },
            { french: 'Il habite au deuxieme etage.', english: 'He lives on the second floor.' },
          ],
        },
        {
          id: 'l1-numbers-19',
          french: 'dernier',
          english: 'last',
          pronunciation: 'dehr-NYAY',
          examples: [
            { french: 'C\'est le dernier jour.', english: 'It\'s the last day.' },
            { french: 'Le dernier train part a minuit.', english: 'The last train leaves at midnight.' },
          ],
        },
        {
          id: 'l1-numbers-20',
          french: 'demi',
          english: 'half',
          pronunciation: 'duh-MEE',
          examples: [
            { french: 'Il est trois heures et demie.', english: 'It is half past three.' },
            { french: 'Je veux un demi-litre d\'eau.', english: 'I want half a liter of water.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 5: Time & Calendar (25 words)
    // ─────────────────────────────────────────────
    {
      id: 'time-calendar',
      name: 'Time & Calendar',
      description: 'Days, months, and time-related vocabulary',
      words: [
        {
          id: 'l1-time-1',
          french: 'aujourd\'hui',
          english: 'today',
          pronunciation: 'oh-zhoor-DWEE',
          examples: [
            { french: 'Aujourd\'hui, c\'est lundi.', english: 'Today is Monday.' },
            { french: 'Qu\'est-ce qu\'on fait aujourd\'hui?', english: 'What are we doing today?' },
          ],
        },
        {
          id: 'l1-time-2',
          french: 'demain',
          english: 'tomorrow',
          pronunciation: 'duh-MAHN',
          examples: [
            { french: 'A demain!', english: 'See you tomorrow!' },
            { french: 'Demain, je vais au marche.', english: 'Tomorrow, I\'m going to the market.' },
          ],
        },
        {
          id: 'l1-time-3',
          french: 'hier',
          english: 'yesterday',
          pronunciation: 'ee-EHR',
          examples: [
            { french: 'Hier, il a plu.', english: 'Yesterday, it rained.' },
            { french: 'J\'ai vu Marie hier.', english: 'I saw Marie yesterday.' },
          ],
        },
        {
          id: 'l1-time-4',
          french: 'maintenant',
          english: 'now',
          pronunciation: 'mehn-NAHN',
          examples: [
            { french: 'Je veux partir maintenant.', english: 'I want to leave now.' },
            { french: 'Maintenant, c\'est ton tour.', english: 'Now, it\'s your turn.' },
          ],
        },
        {
          id: 'l1-time-5',
          french: 'toujours',
          english: 'always, still',
          pronunciation: 'too-ZHOOR',
          examples: [
            { french: 'Il est toujours en retard.', english: 'He is always late.' },
            { french: 'Tu es toujours la?', english: 'Are you still there?' },
          ],
        },
        {
          id: 'l1-time-6',
          french: 'jamais',
          english: 'never',
          pronunciation: 'zhah-MEH',
          examples: [
            { french: 'Je ne suis jamais alle en France.', english: 'I have never been to France.' },
            { french: 'Il ne mange jamais de viande.', english: 'He never eats meat.' },
          ],
        },
        {
          id: 'l1-time-7',
          french: 'souvent',
          english: 'often',
          pronunciation: 'soo-VAHN',
          examples: [
            { french: 'Je vais souvent au cinema.', english: 'I often go to the cinema.' },
            { french: 'Il pleut souvent en automne.', english: 'It often rains in autumn.' },
          ],
        },
        {
          id: 'l1-time-8',
          french: 'lundi',
          english: 'Monday',
          pronunciation: 'luhn-DEE',
          examples: [
            { french: 'Lundi, je commence le travail.', english: 'Monday, I start work.' },
            { french: 'On se voit lundi.', english: 'See you Monday.' },
          ],
        },
        {
          id: 'l1-time-9',
          french: 'mardi',
          english: 'Tuesday',
          pronunciation: 'mar-DEE',
          examples: [
            { french: 'Le cours est le mardi.', english: 'The class is on Tuesday.' },
            { french: 'Mardi, j\'ai un rendez-vous.', english: 'Tuesday, I have an appointment.' },
          ],
        },
        {
          id: 'l1-time-10',
          french: 'mercredi',
          english: 'Wednesday',
          pronunciation: 'mehr-kruh-DEE',
          examples: [
            { french: 'Les enfants n\'ont pas ecole le mercredi.', english: 'Children don\'t have school on Wednesday.' },
            { french: 'Mercredi, on va au parc.', english: 'Wednesday, we go to the park.' },
          ],
        },
        {
          id: 'l1-time-11',
          french: 'jeudi',
          english: 'Thursday',
          pronunciation: 'zhuh-DEE',
          examples: [
            { french: 'Jeudi, c\'est mon jour prefere.', english: 'Thursday is my favorite day.' },
            { french: 'On dine ensemble jeudi?', english: 'Shall we have dinner together Thursday?' },
          ],
        },
        {
          id: 'l1-time-12',
          french: 'vendredi',
          english: 'Friday',
          pronunciation: 'vahn-druh-DEE',
          examples: [
            { french: 'Vendredi soir, on sort!', english: 'Friday evening, we go out!' },
            { french: 'Le vendredi, je finis tot.', english: 'On Fridays, I finish early.' },
          ],
        },
        {
          id: 'l1-time-13',
          french: 'samedi',
          english: 'Saturday',
          pronunciation: 'sahm-DEE',
          examples: [
            { french: 'Samedi, je fais les courses.', english: 'Saturday, I do the shopping.' },
            { french: 'On se retrouve samedi matin.', english: 'Let\'s meet Saturday morning.' },
          ],
        },
        {
          id: 'l1-time-14',
          french: 'dimanche',
          english: 'Sunday',
          pronunciation: 'dee-MAHNSH',
          examples: [
            { french: 'Le dimanche, je me repose.', english: 'On Sundays, I rest.' },
            { french: 'Dimanche, les magasins sont fermes.', english: 'Sunday, the stores are closed.' },
          ],
        },
        {
          id: 'l1-time-15',
          french: 'janvier',
          english: 'January',
          pronunciation: 'zhahn-VYAY',
          examples: [
            { french: 'Mon anniversaire est en janvier.', english: 'My birthday is in January.' },
            { french: 'En janvier, il fait froid.', english: 'In January, it is cold.' },
          ],
        },
        {
          id: 'l1-time-16',
          french: 'mois',
          english: 'month',
          pronunciation: 'MWAH',
          examples: [
            { french: 'Il y a douze mois dans une annee.', english: 'There are twelve months in a year.' },
            { french: 'Le mois prochain, je voyage.', english: 'Next month, I\'m traveling.' },
          ],
        },
        {
          id: 'l1-time-17',
          french: 'annee',
          english: 'year',
          pronunciation: 'ah-NAY',
          examples: [
            { french: 'Bonne annee!', english: 'Happy New Year!' },
            { french: 'Cette annee, j\'apprends le francais.', english: 'This year, I\'m learning French.' },
          ],
        },
        {
          id: 'l1-time-18',
          french: 'semaine',
          english: 'week',
          pronunciation: 'suh-MEN',
          examples: [
            { french: 'La semaine prochaine, je suis en vacances.', english: 'Next week, I\'m on vacation.' },
            { french: 'Il travaille cinq jours par semaine.', english: 'He works five days a week.' },
          ],
        },
        {
          id: 'l1-time-19',
          french: 'heure',
          english: 'hour, time',
          pronunciation: 'UHR',
          examples: [
            { french: 'Quelle heure est-il?', english: 'What time is it?' },
            { french: 'Le film dure deux heures.', english: 'The movie lasts two hours.' },
          ],
        },
        {
          id: 'l1-time-20',
          french: 'minute',
          english: 'minute',
          pronunciation: 'mee-NUT',
          examples: [
            { french: 'Attends une minute.', english: 'Wait a minute.' },
            { french: 'J\'arrive dans cinq minutes.', english: 'I\'ll be there in five minutes.' },
          ],
        },
        {
          id: 'l1-time-21',
          french: 'matin',
          english: 'morning',
          pronunciation: 'mah-TAHN',
          examples: [
            { french: 'Je me leve le matin a sept heures.', english: 'I get up in the morning at seven.' },
            { french: 'Ce matin, j\'ai pris le bus.', english: 'This morning, I took the bus.' },
          ],
        },
        {
          id: 'l1-time-22',
          french: 'soir',
          english: 'evening',
          pronunciation: 'SWAHR',
          examples: [
            { french: 'Ce soir, on regarde un film.', english: 'Tonight, we watch a movie.' },
            { french: 'Le soir, je lis un livre.', english: 'In the evening, I read a book.' },
          ],
        },
        {
          id: 'l1-time-23',
          french: 'nuit',
          english: 'night',
          pronunciation: 'NWEE',
          examples: [
            { french: 'Bonne nuit!', english: 'Good night!' },
            { french: 'La nuit, il fait noir.', english: 'At night, it is dark.' },
          ],
        },
        {
          id: 'l1-time-24',
          french: 'tot',
          english: 'early',
          pronunciation: 'TOH',
          examples: [
            { french: 'Je me leve tot le matin.', english: 'I wake up early in the morning.' },
            { french: 'Il est trop tot pour partir.', english: 'It\'s too early to leave.' },
          ],
        },
        {
          id: 'l1-time-25',
          french: 'tard',
          english: 'late',
          pronunciation: 'TAHR',
          examples: [
            { french: 'Il est tard, je vais dormir.', english: 'It\'s late, I\'m going to sleep.' },
            { french: 'Ne rentre pas trop tard.', english: 'Don\'t come home too late.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 6: Family & People (20 words)
    // ─────────────────────────────────────────────
    {
      id: 'family-people',
      name: 'Family & People',
      description: 'Words for family members and people in general',
      words: [
        {
          id: 'l1-family-1',
          french: 'homme',
          english: 'man',
          pronunciation: 'OHM',
          examples: [
            { french: 'Cet homme est grand.', english: 'This man is tall.' },
            { french: 'L\'homme porte un chapeau.', english: 'The man is wearing a hat.' },
          ],
        },
        {
          id: 'l1-family-2',
          french: 'femme',
          english: 'woman, wife',
          pronunciation: 'FAHM',
          examples: [
            { french: 'Cette femme est ma voisine.', english: 'This woman is my neighbor.' },
            { french: 'Sa femme travaille a l\'hopital.', english: 'His wife works at the hospital.' },
          ],
        },
        {
          id: 'l1-family-3',
          french: 'enfant',
          english: 'child',
          pronunciation: 'ahn-FAHN',
          examples: [
            { french: 'L\'enfant joue dans le jardin.', english: 'The child plays in the garden.' },
            { french: 'Ils ont trois enfants.', english: 'They have three children.' },
          ],
        },
        {
          id: 'l1-family-4',
          french: 'fille',
          english: 'girl, daughter',
          pronunciation: 'FEE-yuh',
          examples: [
            { french: 'Ma fille a cinq ans.', english: 'My daughter is five years old.' },
            { french: 'La fille lit un livre.', english: 'The girl is reading a book.' },
          ],
        },
        {
          id: 'l1-family-5',
          french: 'garcon',
          english: 'boy',
          pronunciation: 'gar-SOHN',
          examples: [
            { french: 'Le garcon joue au football.', english: 'The boy plays football.' },
            { french: 'C\'est un gentil garcon.', english: 'He\'s a nice boy.' },
          ],
        },
        {
          id: 'l1-family-6',
          french: 'pere',
          english: 'father',
          pronunciation: 'PEHR',
          examples: [
            { french: 'Mon pere est medecin.', english: 'My father is a doctor.' },
            { french: 'Son pere habite a Lyon.', english: 'His father lives in Lyon.' },
          ],
        },
        {
          id: 'l1-family-7',
          french: 'mere',
          english: 'mother',
          pronunciation: 'MEHR',
          examples: [
            { french: 'Ma mere cuisine tres bien.', english: 'My mother cooks very well.' },
            { french: 'La mere et son fils sont au parc.', english: 'The mother and her son are at the park.' },
          ],
        },
        {
          id: 'l1-family-8',
          french: 'frere',
          english: 'brother',
          pronunciation: 'FREHR',
          examples: [
            { french: 'Mon frere est plus jeune que moi.', english: 'My brother is younger than me.' },
            { french: 'J\'ai un frere et une soeur.', english: 'I have one brother and one sister.' },
          ],
        },
        {
          id: 'l1-family-9',
          french: 'soeur',
          english: 'sister',
          pronunciation: 'SUHR',
          examples: [
            { french: 'Ma soeur habite a Paris.', english: 'My sister lives in Paris.' },
            { french: 'C\'est la soeur de Marc.', english: 'She is Marc\'s sister.' },
          ],
        },
        {
          id: 'l1-family-10',
          french: 'ami',
          english: 'friend',
          pronunciation: 'ah-MEE',
          examples: [
            { french: 'C\'est mon meilleur ami.', english: 'He\'s my best friend.' },
            { french: 'Je sors avec mes amis ce soir.', english: 'I\'m going out with my friends tonight.' },
          ],
        },
        {
          id: 'l1-family-11',
          french: 'famille',
          english: 'family',
          pronunciation: 'fah-MEE-yuh',
          examples: [
            { french: 'Ma famille est grande.', english: 'My family is big.' },
            { french: 'On mange en famille le dimanche.', english: 'We eat as a family on Sundays.' },
          ],
        },
        {
          id: 'l1-family-12',
          french: 'bebe',
          english: 'baby',
          pronunciation: 'bay-BAY',
          examples: [
            { french: 'Le bebe dort tranquillement.', english: 'The baby sleeps peacefully.' },
            { french: 'Ils ont un nouveau bebe.', english: 'They have a new baby.' },
          ],
        },
        {
          id: 'l1-family-13',
          french: 'mari',
          english: 'husband',
          pronunciation: 'mah-REE',
          examples: [
            { french: 'Mon mari travaille a la banque.', english: 'My husband works at the bank.' },
            { french: 'Son mari est tres sympa.', english: 'Her husband is very nice.' },
          ],
        },
        {
          id: 'l1-family-14',
          french: 'epouse',
          english: 'spouse, wife (formal)',
          pronunciation: 'ay-POOZ',
          examples: [
            { french: 'Son epouse est professeur.', english: 'His wife is a teacher.' },
            { french: 'Je vous presente mon epouse.', english: 'Let me introduce my wife.' },
          ],
        },
        {
          id: 'l1-family-15',
          french: 'fils',
          english: 'son',
          pronunciation: 'FEES',
          examples: [
            { french: 'Mon fils a dix ans.', english: 'My son is ten years old.' },
            { french: 'Leur fils est a l\'universite.', english: 'Their son is at university.' },
          ],
        },
        {
          id: 'l1-family-16',
          french: 'voisin',
          english: 'neighbor',
          pronunciation: 'vwah-ZAHN',
          examples: [
            { french: 'Mon voisin est tres gentil.', english: 'My neighbor is very kind.' },
            { french: 'Les voisins font du bruit.', english: 'The neighbors are making noise.' },
          ],
        },
        {
          id: 'l1-family-17',
          french: 'personne',
          english: 'person, nobody',
          pronunciation: 'pehr-SUHN',
          examples: [
            { french: 'Cette personne est sympathique.', english: 'This person is nice.' },
            { french: 'Il n\'y a personne ici.', english: 'There is nobody here.' },
          ],
        },
        {
          id: 'l1-family-18',
          french: 'gens',
          english: 'people',
          pronunciation: 'ZHAHN',
          examples: [
            { french: 'Les gens sont gentils ici.', english: 'People are kind here.' },
            { french: 'Beaucoup de gens parlent francais.', english: 'Many people speak French.' },
          ],
        },
        {
          id: 'l1-family-19',
          french: 'monde',
          english: 'world, people',
          pronunciation: 'MOHND',
          examples: [
            { french: 'Le monde est beau.', english: 'The world is beautiful.' },
            { french: 'Il y a du monde dans ce restaurant.', english: 'There are a lot of people in this restaurant.' },
          ],
        },
        {
          id: 'l1-family-20',
          french: 'tout le monde',
          english: 'everyone, everybody',
          pronunciation: 'too luh MOHND',
          examples: [
            { french: 'Tout le monde est la?', english: 'Is everyone here?' },
            { french: 'Tout le monde aime le chocolat.', english: 'Everyone likes chocolate.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 7: Food & Drink (25 words)
    // ─────────────────────────────────────────────
    {
      id: 'food-drink',
      name: 'Food & Drink',
      description: 'Essential vocabulary for eating, drinking, and dining out',
      words: [
        {
          id: 'l1-food-1',
          french: 'pain',
          english: 'bread',
          pronunciation: 'PAHN',
          examples: [
            { french: 'Je veux du pain, s\'il vous plait.', english: 'I want some bread, please.' },
            { french: 'Le pain frais est delicieux.', english: 'Fresh bread is delicious.' },
          ],
        },
        {
          id: 'l1-food-2',
          french: 'eau',
          english: 'water',
          pronunciation: 'OH',
          examples: [
            { french: 'Un verre d\'eau, s\'il vous plait.', english: 'A glass of water, please.' },
            { french: 'Je bois beaucoup d\'eau.', english: 'I drink a lot of water.' },
          ],
        },
        {
          id: 'l1-food-3',
          french: 'lait',
          english: 'milk',
          pronunciation: 'LEH',
          examples: [
            { french: 'Je prends du lait dans mon cafe.', english: 'I take milk in my coffee.' },
            { french: 'Les enfants boivent du lait.', english: 'Children drink milk.' },
          ],
        },
        {
          id: 'l1-food-4',
          french: 'cafe',
          english: 'coffee',
          pronunciation: 'kah-FAY',
          examples: [
            { french: 'Un cafe, s\'il vous plait.', english: 'A coffee, please.' },
            { french: 'Je bois du cafe le matin.', english: 'I drink coffee in the morning.' },
          ],
        },
        {
          id: 'l1-food-5',
          french: 'the',
          english: 'tea',
          pronunciation: 'TAY',
          examples: [
            { french: 'Tu veux du the?', english: 'Do you want some tea?' },
            { french: 'Le the vert est bon pour la sante.', english: 'Green tea is good for health.' },
          ],
        },
        {
          id: 'l1-food-6',
          french: 'vin',
          english: 'wine',
          pronunciation: 'VAHN',
          examples: [
            { french: 'Un verre de vin rouge, s\'il vous plait.', english: 'A glass of red wine, please.' },
            { french: 'La France produit beaucoup de vin.', english: 'France produces a lot of wine.' },
          ],
        },
        {
          id: 'l1-food-7',
          french: 'biere',
          english: 'beer',
          pronunciation: 'bee-EHR',
          examples: [
            { french: 'Une biere, s\'il vous plait.', english: 'A beer, please.' },
            { french: 'Il boit de la biere le soir.', english: 'He drinks beer in the evening.' },
          ],
        },
        {
          id: 'l1-food-8',
          french: 'fromage',
          english: 'cheese',
          pronunciation: 'froh-MAHZH',
          examples: [
            { french: 'Le fromage francais est delicieux.', english: 'French cheese is delicious.' },
            { french: 'Tu veux du fromage?', english: 'Do you want some cheese?' },
          ],
        },
        {
          id: 'l1-food-9',
          french: 'viande',
          english: 'meat',
          pronunciation: 'vee-AHND',
          examples: [
            { french: 'Je ne mange pas de viande.', english: 'I don\'t eat meat.' },
            { french: 'La viande est bien cuite.', english: 'The meat is well done.' },
          ],
        },
        {
          id: 'l1-food-10',
          french: 'poisson',
          english: 'fish',
          pronunciation: 'pwah-SOHN',
          examples: [
            { french: 'Je prefere le poisson a la viande.', english: 'I prefer fish to meat.' },
            { french: 'Le poisson est frais.', english: 'The fish is fresh.' },
          ],
        },
        {
          id: 'l1-food-11',
          french: 'poulet',
          english: 'chicken',
          pronunciation: 'poo-LEH',
          examples: [
            { french: 'On mange du poulet ce soir.', english: 'We\'re eating chicken tonight.' },
            { french: 'Le poulet roti est bon.', english: 'Roast chicken is good.' },
          ],
        },
        {
          id: 'l1-food-12',
          french: 'riz',
          english: 'rice',
          pronunciation: 'REE',
          examples: [
            { french: 'Je mange du riz avec du poulet.', english: 'I eat rice with chicken.' },
            { french: 'Le riz est pret.', english: 'The rice is ready.' },
          ],
        },
        {
          id: 'l1-food-13',
          french: 'legume',
          english: 'vegetable',
          pronunciation: 'lay-GUM',
          examples: [
            { french: 'Mange tes legumes!', english: 'Eat your vegetables!' },
            { french: 'Les legumes sont bons pour la sante.', english: 'Vegetables are good for health.' },
          ],
        },
        {
          id: 'l1-food-14',
          french: 'fruit',
          english: 'fruit',
          pronunciation: 'FRWEE',
          examples: [
            { french: 'Je mange un fruit le matin.', english: 'I eat a fruit in the morning.' },
            { french: 'Les fruits sont delicieux en ete.', english: 'Fruits are delicious in summer.' },
          ],
        },
        {
          id: 'l1-food-15',
          french: 'pomme',
          english: 'apple',
          pronunciation: 'PUHM',
          examples: [
            { french: 'Je mange une pomme par jour.', english: 'I eat an apple a day.' },
            { french: 'Tu veux une pomme rouge ou verte?', english: 'Do you want a red or green apple?' },
          ],
        },
        {
          id: 'l1-food-16',
          french: 'salade',
          english: 'salad',
          pronunciation: 'sah-LAHD',
          examples: [
            { french: 'Je prends une salade pour le dejeuner.', english: 'I\'m having a salad for lunch.' },
            { french: 'La salade nicoise est delicieuse.', english: 'Nicoise salad is delicious.' },
          ],
        },
        {
          id: 'l1-food-17',
          french: 'soupe',
          english: 'soup',
          pronunciation: 'SOOP',
          examples: [
            { french: 'La soupe est chaude.', english: 'The soup is hot.' },
            { french: 'Je fais une soupe de legumes.', english: 'I\'m making a vegetable soup.' },
          ],
        },
        {
          id: 'l1-food-18',
          french: 'gateau',
          english: 'cake',
          pronunciation: 'gah-TOH',
          examples: [
            { french: 'C\'est mon gateau d\'anniversaire.', english: 'It\'s my birthday cake.' },
            { french: 'Le gateau au chocolat est mon prefere.', english: 'Chocolate cake is my favorite.' },
          ],
        },
        {
          id: 'l1-food-19',
          french: 'sucre',
          english: 'sugar',
          pronunciation: 'SU-kruh',
          examples: [
            { french: 'Tu veux du sucre dans ton cafe?', english: 'Do you want sugar in your coffee?' },
            { french: 'Je n\'aime pas trop de sucre.', english: 'I don\'t like too much sugar.' },
          ],
        },
        {
          id: 'l1-food-20',
          french: 'sel',
          english: 'salt',
          pronunciation: 'SEL',
          examples: [
            { french: 'Passe-moi le sel, s\'il te plait.', english: 'Pass me the salt, please.' },
            { french: 'Il y a trop de sel dans la soupe.', english: 'There is too much salt in the soup.' },
          ],
        },
        {
          id: 'l1-food-21',
          french: 'repas',
          english: 'meal',
          pronunciation: 'ruh-PAH',
          examples: [
            { french: 'Le repas est delicieux.', english: 'The meal is delicious.' },
            { french: 'On prend trois repas par jour.', english: 'We have three meals a day.' },
          ],
        },
        {
          id: 'l1-food-22',
          french: 'petit-dejeuner',
          english: 'breakfast',
          pronunciation: 'puh-tee day-zhuh-NAY',
          examples: [
            { french: 'Je prends le petit-dejeuner a sept heures.', english: 'I have breakfast at seven.' },
            { french: 'Le petit-dejeuner est inclus.', english: 'Breakfast is included.' },
          ],
        },
        {
          id: 'l1-food-23',
          french: 'dejeuner',
          english: 'lunch',
          pronunciation: 'day-zhuh-NAY',
          examples: [
            { french: 'On dejeuner ensemble?', english: 'Shall we have lunch together?' },
            { french: 'Le dejeuner est a midi.', english: 'Lunch is at noon.' },
          ],
        },
        {
          id: 'l1-food-24',
          french: 'diner',
          english: 'dinner',
          pronunciation: 'dee-NAY',
          examples: [
            { french: 'Le diner est pret.', english: 'Dinner is ready.' },
            { french: 'On dine a huit heures.', english: 'We have dinner at eight.' },
          ],
        },
        {
          id: 'l1-food-25',
          french: 'restaurant',
          english: 'restaurant',
          pronunciation: 'reh-stoh-RAHN',
          examples: [
            { french: 'Ce restaurant est tres bon.', english: 'This restaurant is very good.' },
            { french: 'On va au restaurant ce soir?', english: 'Shall we go to the restaurant tonight?' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 8: Home & Objects (20 words)
    // ─────────────────────────────────────────────
    {
      id: 'home-objects',
      name: 'Home & Objects',
      description: 'Vocabulary for things around the house and everyday objects',
      words: [
        {
          id: 'l1-home-1',
          french: 'maison',
          english: 'house',
          pronunciation: 'meh-ZOHN',
          examples: [
            { french: 'Ma maison est petite mais jolie.', english: 'My house is small but pretty.' },
            { french: 'On rentre a la maison.', english: 'We\'re going home.' },
          ],
        },
        {
          id: 'l1-home-2',
          french: 'appartement',
          english: 'apartment',
          pronunciation: 'ah-par-tuh-MAHN',
          examples: [
            { french: 'Mon appartement est au troisieme etage.', english: 'My apartment is on the third floor.' },
            { french: 'Je cherche un nouvel appartement.', english: 'I\'m looking for a new apartment.' },
          ],
        },
        {
          id: 'l1-home-3',
          french: 'chambre',
          english: 'bedroom, room',
          pronunciation: 'SHAHM-bruh',
          examples: [
            { french: 'Ma chambre est grande.', english: 'My bedroom is big.' },
            { french: 'Les enfants sont dans leur chambre.', english: 'The children are in their room.' },
          ],
        },
        {
          id: 'l1-home-4',
          french: 'cuisine',
          english: 'kitchen, cooking',
          pronunciation: 'kwee-ZEEN',
          examples: [
            { french: 'Je suis dans la cuisine.', english: 'I\'m in the kitchen.' },
            { french: 'La cuisine francaise est celebre.', english: 'French cuisine is famous.' },
          ],
        },
        {
          id: 'l1-home-5',
          french: 'salle de bain',
          english: 'bathroom',
          pronunciation: 'sahl duh BAHN',
          examples: [
            { french: 'La salle de bain est propre.', english: 'The bathroom is clean.' },
            { french: 'Il y a deux salles de bain.', english: 'There are two bathrooms.' },
          ],
        },
        {
          id: 'l1-home-6',
          french: 'porte',
          english: 'door',
          pronunciation: 'POHRT',
          examples: [
            { french: 'Ferme la porte, s\'il te plait.', english: 'Close the door, please.' },
            { french: 'La porte est ouverte.', english: 'The door is open.' },
          ],
        },
        {
          id: 'l1-home-7',
          french: 'fenetre',
          english: 'window',
          pronunciation: 'fuh-NEH-truh',
          examples: [
            { french: 'Ouvre la fenetre, il fait chaud.', english: 'Open the window, it\'s hot.' },
            { french: 'Je regarde par la fenetre.', english: 'I\'m looking through the window.' },
          ],
        },
        {
          id: 'l1-home-8',
          french: 'table',
          english: 'table',
          pronunciation: 'TAH-bluh',
          examples: [
            { french: 'Le livre est sur la table.', english: 'The book is on the table.' },
            { french: 'On met la table pour le diner.', english: 'We set the table for dinner.' },
          ],
        },
        {
          id: 'l1-home-9',
          french: 'chaise',
          english: 'chair',
          pronunciation: 'SHEHZ',
          examples: [
            { french: 'Assieds-toi sur la chaise.', english: 'Sit on the chair.' },
            { french: 'Il y a quatre chaises autour de la table.', english: 'There are four chairs around the table.' },
          ],
        },
        {
          id: 'l1-home-10',
          french: 'lit',
          english: 'bed',
          pronunciation: 'LEE',
          examples: [
            { french: 'Je vais au lit a dix heures.', english: 'I go to bed at ten.' },
            { french: 'Le lit est confortable.', english: 'The bed is comfortable.' },
          ],
        },
        {
          id: 'l1-home-11',
          french: 'cle',
          english: 'key',
          pronunciation: 'CLAY',
          examples: [
            { french: 'Ou est ma cle?', english: 'Where is my key?' },
            { french: 'J\'ai perdu mes cles.', english: 'I lost my keys.' },
          ],
        },
        {
          id: 'l1-home-12',
          french: 'telephone',
          english: 'telephone, phone',
          pronunciation: 'tay-lay-FUHN',
          examples: [
            { french: 'Mon telephone sonne.', english: 'My phone is ringing.' },
            { french: 'Quel est ton numero de telephone?', english: 'What is your phone number?' },
          ],
        },
        {
          id: 'l1-home-13',
          french: 'ordinateur',
          english: 'computer',
          pronunciation: 'or-dee-nah-TUHR',
          examples: [
            { french: 'Je travaille sur mon ordinateur.', english: 'I work on my computer.' },
            { french: 'L\'ordinateur est en panne.', english: 'The computer is broken.' },
          ],
        },
        {
          id: 'l1-home-14',
          french: 'livre',
          english: 'book',
          pronunciation: 'LEE-vruh',
          examples: [
            { french: 'Ce livre est tres interessant.', english: 'This book is very interesting.' },
            { french: 'Je lis un livre en francais.', english: 'I\'m reading a book in French.' },
          ],
        },
        {
          id: 'l1-home-15',
          french: 'sac',
          english: 'bag',
          pronunciation: 'SAHK',
          examples: [
            { french: 'Mon sac est lourd.', english: 'My bag is heavy.' },
            { french: 'Ou est mon sac a dos?', english: 'Where is my backpack?' },
          ],
        },
        {
          id: 'l1-home-16',
          french: 'voiture',
          english: 'car',
          pronunciation: 'vwah-TUR',
          examples: [
            { french: 'Ma voiture est garee dehors.', english: 'My car is parked outside.' },
            { french: 'Je vais au travail en voiture.', english: 'I go to work by car.' },
          ],
        },
        {
          id: 'l1-home-17',
          french: 'velo',
          english: 'bicycle',
          pronunciation: 'vay-LOH',
          examples: [
            { french: 'Je vais a l\'ecole a velo.', english: 'I go to school by bicycle.' },
            { french: 'J\'ai un nouveau velo.', english: 'I have a new bicycle.' },
          ],
        },
        {
          id: 'l1-home-18',
          french: 'argent',
          english: 'money, silver',
          pronunciation: 'ar-ZHAHN',
          examples: [
            { french: 'Je n\'ai pas assez d\'argent.', english: 'I don\'t have enough money.' },
            { french: 'L\'argent ne fait pas le bonheur.', english: 'Money doesn\'t buy happiness.' },
          ],
        },
        {
          id: 'l1-home-19',
          french: 'chose',
          english: 'thing',
          pronunciation: 'SHOHZ',
          examples: [
            { french: 'C\'est une bonne chose.', english: 'It\'s a good thing.' },
            { french: 'J\'ai beaucoup de choses a faire.', english: 'I have a lot of things to do.' },
          ],
        },
        {
          id: 'l1-home-20',
          french: 'place',
          english: 'place, seat, square',
          pronunciation: 'PLAHS',
          examples: [
            { french: 'Il n\'y a plus de place.', english: 'There is no more room.' },
            { french: 'La place est tres grande.', english: 'The square is very big.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 9: Colors & Description (20 words)
    // ─────────────────────────────────────────────
    {
      id: 'colors-description',
      name: 'Colors & Description',
      description: 'Basic adjectives for describing people, things, and colors',
      words: [
        {
          id: 'l1-colors-1',
          french: 'grand',
          english: 'big, tall',
          pronunciation: 'GRAHN',
          examples: [
            { french: 'Il est tres grand.', english: 'He is very tall.' },
            { french: 'C\'est une grande ville.', english: 'It\'s a big city.' },
          ],
        },
        {
          id: 'l1-colors-2',
          french: 'petit',
          english: 'small, short',
          pronunciation: 'puh-TEE',
          examples: [
            { french: 'Le chat est petit.', english: 'The cat is small.' },
            { french: 'J\'habite dans un petit village.', english: 'I live in a small village.' },
          ],
        },
        {
          id: 'l1-colors-3',
          french: 'bon',
          english: 'good',
          pronunciation: 'BOHN',
          examples: [
            { french: 'Ce gateau est bon.', english: 'This cake is good.' },
            { french: 'C\'est une bonne idee.', english: 'It\'s a good idea.' },
          ],
        },
        {
          id: 'l1-colors-4',
          french: 'mauvais',
          english: 'bad',
          pronunciation: 'moh-VEH',
          examples: [
            { french: 'Le temps est mauvais.', english: 'The weather is bad.' },
            { french: 'Ce n\'est pas une mauvaise idee.', english: 'It\'s not a bad idea.' },
          ],
        },
        {
          id: 'l1-colors-5',
          french: 'beau',
          english: 'beautiful, handsome',
          pronunciation: 'BOH',
          examples: [
            { french: 'Il fait beau aujourd\'hui.', english: 'The weather is nice today.' },
            { french: 'C\'est un beau pays.', english: 'It\'s a beautiful country.' },
          ],
        },
        {
          id: 'l1-colors-6',
          french: 'nouveau',
          english: 'new',
          pronunciation: 'noo-VOH',
          examples: [
            { french: 'J\'ai un nouveau telephone.', english: 'I have a new phone.' },
            { french: 'Il y a une nouvelle eleve.', english: 'There is a new student.' },
          ],
        },
        {
          id: 'l1-colors-7',
          french: 'vieux',
          english: 'old',
          pronunciation: 'VYUH',
          examples: [
            { french: 'C\'est un vieux batiment.', english: 'It\'s an old building.' },
            { french: 'Mon vieux chien dort beaucoup.', english: 'My old dog sleeps a lot.' },
          ],
        },
        {
          id: 'l1-colors-8',
          french: 'jeune',
          english: 'young',
          pronunciation: 'ZHUHN',
          examples: [
            { french: 'Elle est encore tres jeune.', english: 'She is still very young.' },
            { french: 'Les jeunes aiment la musique.', english: 'Young people like music.' },
          ],
        },
        {
          id: 'l1-colors-9',
          french: 'chaud',
          english: 'hot, warm',
          pronunciation: 'SHOH',
          examples: [
            { french: 'Il fait chaud en ete.', english: 'It\'s hot in summer.' },
            { french: 'Le cafe est trop chaud.', english: 'The coffee is too hot.' },
          ],
        },
        {
          id: 'l1-colors-10',
          french: 'froid',
          english: 'cold',
          pronunciation: 'FRWAH',
          examples: [
            { french: 'Il fait froid en hiver.', english: 'It\'s cold in winter.' },
            { french: 'L\'eau est froide.', english: 'The water is cold.' },
          ],
        },
        {
          id: 'l1-colors-11',
          french: 'blanc',
          english: 'white',
          pronunciation: 'BLAHN',
          examples: [
            { french: 'La neige est blanche.', english: 'Snow is white.' },
            { french: 'Je porte une chemise blanche.', english: 'I\'m wearing a white shirt.' },
          ],
        },
        {
          id: 'l1-colors-12',
          french: 'noir',
          english: 'black',
          pronunciation: 'NWAHR',
          examples: [
            { french: 'Le chat noir est beau.', english: 'The black cat is beautiful.' },
            { french: 'Elle porte une robe noire.', english: 'She is wearing a black dress.' },
          ],
        },
        {
          id: 'l1-colors-13',
          french: 'rouge',
          english: 'red',
          pronunciation: 'ROOZH',
          examples: [
            { french: 'J\'aime le vin rouge.', english: 'I like red wine.' },
            { french: 'La rose est rouge.', english: 'The rose is red.' },
          ],
        },
        {
          id: 'l1-colors-14',
          french: 'bleu',
          english: 'blue',
          pronunciation: 'BLUH',
          examples: [
            { french: 'Le ciel est bleu.', english: 'The sky is blue.' },
            { french: 'J\'ai les yeux bleus.', english: 'I have blue eyes.' },
          ],
        },
        {
          id: 'l1-colors-15',
          french: 'vert',
          english: 'green',
          pronunciation: 'VEHR',
          examples: [
            { french: 'L\'herbe est verte.', english: 'The grass is green.' },
            { french: 'Je prefere le the vert.', english: 'I prefer green tea.' },
          ],
        },
        {
          id: 'l1-colors-16',
          french: 'jaune',
          english: 'yellow',
          pronunciation: 'ZHOHN',
          examples: [
            { french: 'Le soleil est jaune.', english: 'The sun is yellow.' },
            { french: 'J\'aime les fleurs jaunes.', english: 'I like yellow flowers.' },
          ],
        },
        {
          id: 'l1-colors-17',
          french: 'facile',
          english: 'easy',
          pronunciation: 'fah-SEEL',
          examples: [
            { french: 'Cet exercice est facile.', english: 'This exercise is easy.' },
            { french: 'Le francais n\'est pas facile.', english: 'French is not easy.' },
          ],
        },
        {
          id: 'l1-colors-18',
          french: 'difficile',
          english: 'difficult',
          pronunciation: 'dee-fee-SEEL',
          examples: [
            { french: 'La grammaire est difficile.', english: 'Grammar is difficult.' },
            { french: 'C\'est un examen difficile.', english: 'It\'s a difficult exam.' },
          ],
        },
        {
          id: 'l1-colors-19',
          french: 'important',
          english: 'important',
          pronunciation: 'ahm-por-TAHN',
          examples: [
            { french: 'C\'est tres important.', english: 'It\'s very important.' },
            { french: 'La sante est importante.', english: 'Health is important.' },
          ],
        },
        {
          id: 'l1-colors-20',
          french: 'different',
          english: 'different',
          pronunciation: 'dee-fay-RAHN',
          examples: [
            { french: 'C\'est completement different.', english: 'It\'s completely different.' },
            { french: 'Ils sont tres differents.', english: 'They are very different.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 10: Places & Directions (20 words)
    // ─────────────────────────────────────────────
    {
      id: 'places-directions',
      name: 'Places & Directions',
      description: 'Locations, places, and spatial vocabulary for getting around',
      words: [
        {
          id: 'l1-places-1',
          french: 'ville',
          english: 'city, town',
          pronunciation: 'VEEL',
          examples: [
            { french: 'Paris est une grande ville.', english: 'Paris is a big city.' },
            { french: 'J\'habite en ville.', english: 'I live in the city.' },
          ],
        },
        {
          id: 'l1-places-2',
          french: 'rue',
          english: 'street',
          pronunciation: 'RU',
          examples: [
            { french: 'J\'habite dans cette rue.', english: 'I live on this street.' },
            { french: 'La rue est tres calme.', english: 'The street is very quiet.' },
          ],
        },
        {
          id: 'l1-places-3',
          french: 'magasin',
          english: 'store, shop',
          pronunciation: 'mah-gah-ZAHN',
          examples: [
            { french: 'Le magasin ferme a sept heures.', english: 'The store closes at seven.' },
            { french: 'Il y a un magasin de vetements.', english: 'There is a clothing store.' },
          ],
        },
        {
          id: 'l1-places-4',
          french: 'ecole',
          english: 'school',
          pronunciation: 'ay-KOHL',
          examples: [
            { french: 'Les enfants vont a l\'ecole.', english: 'The children go to school.' },
            { french: 'L\'ecole commence a huit heures.', english: 'School starts at eight.' },
          ],
        },
        {
          id: 'l1-places-5',
          french: 'travail',
          english: 'work, job',
          pronunciation: 'trah-VAH-yuh',
          examples: [
            { french: 'Je vais au travail en metro.', english: 'I go to work by subway.' },
            { french: 'J\'ai beaucoup de travail.', english: 'I have a lot of work.' },
          ],
        },
        {
          id: 'l1-places-6',
          french: 'bureau',
          english: 'office, desk',
          pronunciation: 'bu-ROH',
          examples: [
            { french: 'Mon bureau est au centre-ville.', english: 'My office is downtown.' },
            { french: 'Il est a son bureau.', english: 'He is at his desk.' },
          ],
        },
        {
          id: 'l1-places-7',
          french: 'hopital',
          english: 'hospital',
          pronunciation: 'oh-pee-TAHL',
          examples: [
            { french: 'Il est a l\'hopital.', english: 'He is in the hospital.' },
            { french: 'L\'hopital est pres d\'ici.', english: 'The hospital is near here.' },
          ],
        },
        {
          id: 'l1-places-8',
          french: 'gare',
          english: 'train station',
          pronunciation: 'GAHR',
          examples: [
            { french: 'Le train part de la gare.', english: 'The train leaves from the station.' },
            { french: 'La gare est loin d\'ici.', english: 'The station is far from here.' },
          ],
        },
        {
          id: 'l1-places-9',
          french: 'aeroport',
          english: 'airport',
          pronunciation: 'ah-ay-roh-POHR',
          examples: [
            { french: 'L\'avion part de l\'aeroport.', english: 'The plane leaves from the airport.' },
            { french: 'L\'aeroport est a trente kilometres.', english: 'The airport is thirty kilometers away.' },
          ],
        },
        {
          id: 'l1-places-10',
          french: 'ici',
          english: 'here',
          pronunciation: 'ee-SEE',
          examples: [
            { french: 'Viens ici!', english: 'Come here!' },
            { french: 'Il fait beau ici.', english: 'The weather is nice here.' },
          ],
        },
        {
          id: 'l1-places-11',
          french: 'la',
          english: 'there',
          pronunciation: 'LAH',
          examples: [
            { french: 'Le restaurant est la-bas.', english: 'The restaurant is over there.' },
            { french: 'Qui est la?', english: 'Who is there?' },
          ],
        },
        {
          id: 'l1-places-12',
          french: 'ou',
          english: 'where',
          pronunciation: 'OO',
          examples: [
            { french: 'Ou est la gare?', english: 'Where is the station?' },
            { french: 'Ou habites-tu?', english: 'Where do you live?' },
          ],
        },
        {
          id: 'l1-places-13',
          french: 'devant',
          english: 'in front of',
          pronunciation: 'duh-VAHN',
          examples: [
            { french: 'Il est devant la porte.', english: 'He is in front of the door.' },
            { french: 'La voiture est devant la maison.', english: 'The car is in front of the house.' },
          ],
        },
        {
          id: 'l1-places-14',
          french: 'derriere',
          english: 'behind',
          pronunciation: 'deh-ree-EHR',
          examples: [
            { french: 'Le jardin est derriere la maison.', english: 'The garden is behind the house.' },
            { french: 'Cache-toi derriere l\'arbre.', english: 'Hide behind the tree.' },
          ],
        },
        {
          id: 'l1-places-15',
          french: 'gauche',
          english: 'left',
          pronunciation: 'GOHSH',
          examples: [
            { french: 'Tournez a gauche.', english: 'Turn left.' },
            { french: 'La boulangerie est a gauche.', english: 'The bakery is on the left.' },
          ],
        },
        {
          id: 'l1-places-16',
          french: 'droite',
          english: 'right',
          pronunciation: 'DRWAHT',
          examples: [
            { french: 'Tournez a droite.', english: 'Turn right.' },
            { french: 'C\'est la premiere rue a droite.', english: 'It\'s the first street on the right.' },
          ],
        },
        {
          id: 'l1-places-17',
          french: 'pres',
          english: 'near, close',
          pronunciation: 'PREH',
          examples: [
            { french: 'L\'ecole est pres de chez moi.', english: 'The school is near my home.' },
            { french: 'Il habite tout pres.', english: 'He lives very close.' },
          ],
        },
        {
          id: 'l1-places-18',
          french: 'loin',
          english: 'far',
          pronunciation: 'LWAHN',
          examples: [
            { french: 'C\'est loin d\'ici?', english: 'Is it far from here?' },
            { french: 'Il habite loin du centre.', english: 'He lives far from the center.' },
          ],
        },
        {
          id: 'l1-places-19',
          french: 'entre',
          english: 'between',
          pronunciation: 'AHN-truh',
          examples: [
            { french: 'Le parc est entre l\'ecole et la gare.', english: 'The park is between the school and the station.' },
            { french: 'C\'est entre nous.', english: 'It\'s between us.' },
          ],
        },
        {
          id: 'l1-places-20',
          french: 'sous',
          english: 'under',
          pronunciation: 'SOO',
          examples: [
            { french: 'Le chat est sous la table.', english: 'The cat is under the table.' },
            { french: 'Mes cles sont sous le lit.', english: 'My keys are under the bed.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 11: Weather & Nature (15 words)
    // ─────────────────────────────────────────────
    {
      id: 'weather-nature',
      name: 'Weather & Nature',
      description: 'Words for weather, seasons, and the natural world',
      words: [
        {
          id: 'l1-weather-1',
          french: 'temps',
          english: 'weather, time',
          pronunciation: 'TAHN',
          examples: [
            { french: 'Quel temps fait-il?', english: 'What\'s the weather like?' },
            { french: 'Je n\'ai pas le temps.', english: 'I don\'t have time.' },
          ],
        },
        {
          id: 'l1-weather-2',
          french: 'soleil',
          english: 'sun',
          pronunciation: 'soh-LAY',
          examples: [
            { french: 'Il y a du soleil aujourd\'hui.', english: 'It\'s sunny today.' },
            { french: 'Le soleil se couche a huit heures.', english: 'The sun sets at eight.' },
          ],
        },
        {
          id: 'l1-weather-3',
          french: 'pluie',
          english: 'rain',
          pronunciation: 'PLWEE',
          examples: [
            { french: 'Il y a de la pluie ce soir.', english: 'There is rain this evening.' },
            { french: 'J\'aime la pluie en ete.', english: 'I like rain in summer.' },
          ],
        },
        {
          id: 'l1-weather-4',
          french: 'neige',
          english: 'snow',
          pronunciation: 'NEHZH',
          examples: [
            { french: 'Il y a de la neige en montagne.', english: 'There is snow in the mountains.' },
            { french: 'Les enfants jouent dans la neige.', english: 'The children play in the snow.' },
          ],
        },
        {
          id: 'l1-weather-5',
          french: 'vent',
          english: 'wind',
          pronunciation: 'VAHN',
          examples: [
            { french: 'Il y a beaucoup de vent.', english: 'It\'s very windy.' },
            { french: 'Le vent souffle fort.', english: 'The wind blows hard.' },
          ],
        },
        {
          id: 'l1-weather-6',
          french: 'ciel',
          english: 'sky',
          pronunciation: 'SYEL',
          examples: [
            { french: 'Le ciel est bleu.', english: 'The sky is blue.' },
            { french: 'Il y a des nuages dans le ciel.', english: 'There are clouds in the sky.' },
          ],
        },
        {
          id: 'l1-weather-7',
          french: 'arbre',
          english: 'tree',
          pronunciation: 'AHR-bruh',
          examples: [
            { french: 'L\'arbre est tres grand.', english: 'The tree is very tall.' },
            { french: 'Il y a des arbres dans le parc.', english: 'There are trees in the park.' },
          ],
        },
        {
          id: 'l1-weather-8',
          french: 'fleur',
          english: 'flower',
          pronunciation: 'FLUHR',
          examples: [
            { french: 'Les fleurs sont belles au printemps.', english: 'Flowers are beautiful in spring.' },
            { french: 'Il m\'a offert des fleurs.', english: 'He gave me flowers.' },
          ],
        },
        {
          id: 'l1-weather-9',
          french: 'mer',
          english: 'sea',
          pronunciation: 'MEHR',
          examples: [
            { french: 'La mer est calme aujourd\'hui.', english: 'The sea is calm today.' },
            { french: 'On va a la mer cet ete.', english: 'We\'re going to the sea this summer.' },
          ],
        },
        {
          id: 'l1-weather-10',
          french: 'plage',
          english: 'beach',
          pronunciation: 'PLAHZH',
          examples: [
            { french: 'La plage est magnifique.', english: 'The beach is magnificent.' },
            { french: 'On passe la journee a la plage.', english: 'We spend the day at the beach.' },
          ],
        },
        {
          id: 'l1-weather-11',
          french: 'jardin',
          english: 'garden',
          pronunciation: 'zhar-DAHN',
          examples: [
            { french: 'Les enfants jouent dans le jardin.', english: 'The children play in the garden.' },
            { french: 'Mon jardin est plein de fleurs.', english: 'My garden is full of flowers.' },
          ],
        },
        {
          id: 'l1-weather-12',
          french: 'animal',
          english: 'animal',
          pronunciation: 'ah-nee-MAHL',
          examples: [
            { french: 'J\'aime les animaux.', english: 'I like animals.' },
            { french: 'Quel est ton animal prefere?', english: 'What is your favorite animal?' },
          ],
        },
        {
          id: 'l1-weather-13',
          french: 'chien',
          english: 'dog',
          pronunciation: 'SHYEHN',
          examples: [
            { french: 'Mon chien s\'appelle Max.', english: 'My dog\'s name is Max.' },
            { french: 'Le chien court dans le parc.', english: 'The dog runs in the park.' },
          ],
        },
        {
          id: 'l1-weather-14',
          french: 'chat',
          english: 'cat',
          pronunciation: 'SHAH',
          examples: [
            { french: 'Le chat dort sur le canape.', english: 'The cat sleeps on the couch.' },
            { french: 'J\'ai un chat noir.', english: 'I have a black cat.' },
          ],
        },
        {
          id: 'l1-weather-15',
          french: 'montagne',
          english: 'mountain',
          pronunciation: 'mohn-TAH-nyuh',
          examples: [
            { french: 'On va a la montagne en hiver.', english: 'We go to the mountains in winter.' },
            { french: 'La montagne est couverte de neige.', english: 'The mountain is covered in snow.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 12: Common Adjectives & Adverbs (25 words)
    // ─────────────────────────────────────────────
    {
      id: 'adjectives-adverbs',
      name: 'Common Adjectives & Adverbs',
      description: 'Frequently used modifiers to express degree, manner, and feeling',
      words: [
        {
          id: 'l1-adjadv-1',
          french: 'tres',
          english: 'very',
          pronunciation: 'TREH',
          examples: [
            { french: 'C\'est tres bon.', english: 'It\'s very good.' },
            { french: 'Je suis tres fatigue.', english: 'I am very tired.' },
          ],
        },
        {
          id: 'l1-adjadv-2',
          french: 'bien',
          english: 'well, good',
          pronunciation: 'BYEHN',
          examples: [
            { french: 'Ca va bien, merci.', english: 'I\'m doing well, thanks.' },
            { french: 'Tu parles bien francais.', english: 'You speak French well.' },
          ],
        },
        {
          id: 'l1-adjadv-3',
          french: 'mal',
          english: 'badly, poorly',
          pronunciation: 'MAHL',
          examples: [
            { french: 'J\'ai mal a la tete.', english: 'I have a headache.' },
            { french: 'Il dort mal.', english: 'He sleeps poorly.' },
          ],
        },
        {
          id: 'l1-adjadv-4',
          french: 'aussi',
          english: 'also, too, as',
          pronunciation: 'oh-SEE',
          examples: [
            { french: 'Moi aussi, j\'aime le chocolat.', english: 'Me too, I like chocolate.' },
            { french: 'Il est aussi grand que moi.', english: 'He is as tall as me.' },
          ],
        },
        {
          id: 'l1-adjadv-5',
          french: 'plus',
          english: 'more, most',
          pronunciation: 'PLU',
          examples: [
            { french: 'Je veux plus de temps.', english: 'I want more time.' },
            { french: 'C\'est le plus beau pays.', english: 'It\'s the most beautiful country.' },
          ],
        },
        {
          id: 'l1-adjadv-6',
          french: 'moins',
          english: 'less, fewer',
          pronunciation: 'MWAHN',
          examples: [
            { french: 'C\'est moins cher ici.', english: 'It\'s less expensive here.' },
            { french: 'Il y a moins de monde.', english: 'There are fewer people.' },
          ],
        },
        {
          id: 'l1-adjadv-7',
          french: 'trop',
          english: 'too much, too',
          pronunciation: 'TROH',
          examples: [
            { french: 'C\'est trop cher.', english: 'It\'s too expensive.' },
            { french: 'Je mange trop.', english: 'I eat too much.' },
          ],
        },
        {
          id: 'l1-adjadv-8',
          french: 'assez',
          english: 'enough, rather',
          pronunciation: 'ah-SAY',
          examples: [
            { french: 'J\'ai assez mange.', english: 'I\'ve eaten enough.' },
            { french: 'C\'est assez facile.', english: 'It\'s rather easy.' },
          ],
        },
        {
          id: 'l1-adjadv-9',
          french: 'beaucoup',
          english: 'a lot, much',
          pronunciation: 'boh-KOO',
          examples: [
            { french: 'Merci beaucoup!', english: 'Thank you very much!' },
            { french: 'Il pleut beaucoup.', english: 'It rains a lot.' },
          ],
        },
        {
          id: 'l1-adjadv-10',
          french: 'peu',
          english: 'a little, few',
          pronunciation: 'PUH',
          examples: [
            { french: 'Je parle un peu francais.', english: 'I speak a little French.' },
            { french: 'Il y a peu de temps.', english: 'There is little time.' },
          ],
        },
        {
          id: 'l1-adjadv-11',
          french: 'vite',
          english: 'quickly, fast',
          pronunciation: 'VEET',
          examples: [
            { french: 'Il marche vite.', english: 'He walks fast.' },
            { french: 'Vite, on est en retard!', english: 'Quick, we\'re late!' },
          ],
        },
        {
          id: 'l1-adjadv-12',
          french: 'lentement',
          english: 'slowly',
          pronunciation: 'lahnt-MAHN',
          examples: [
            { french: 'Parlez lentement, s\'il vous plait.', english: 'Speak slowly, please.' },
            { french: 'Il conduit lentement.', english: 'He drives slowly.' },
          ],
        },
        {
          id: 'l1-adjadv-13',
          french: 'ensemble',
          english: 'together',
          pronunciation: 'ahn-SAHM-bluh',
          examples: [
            { french: 'On travaille ensemble.', english: 'We work together.' },
            { french: 'Ils vivent ensemble.', english: 'They live together.' },
          ],
        },
        {
          id: 'l1-adjadv-14',
          french: 'seul',
          english: 'alone, only',
          pronunciation: 'SUHL',
          examples: [
            { french: 'Il vit seul.', english: 'He lives alone.' },
            { french: 'Je suis seul a la maison.', english: 'I\'m alone at home.' },
          ],
        },
        {
          id: 'l1-adjadv-15',
          french: 'possible',
          english: 'possible',
          pronunciation: 'poh-SEE-bluh',
          examples: [
            { french: 'C\'est possible de venir demain.', english: 'It\'s possible to come tomorrow.' },
            { french: 'Tout est possible.', english: 'Everything is possible.' },
          ],
        },
        {
          id: 'l1-adjadv-16',
          french: 'necessaire',
          english: 'necessary',
          pronunciation: 'nay-seh-SEHR',
          examples: [
            { french: 'C\'est necessaire de partir tot.', english: 'It\'s necessary to leave early.' },
            { french: 'Ce n\'est pas necessaire.', english: 'It\'s not necessary.' },
          ],
        },
        {
          id: 'l1-adjadv-17',
          french: 'vrai',
          english: 'true, real',
          pronunciation: 'VREH',
          examples: [
            { french: 'C\'est vrai?', english: 'Is that true?' },
            { french: 'C\'est une vraie histoire.', english: 'It\'s a true story.' },
          ],
        },
        {
          id: 'l1-adjadv-18',
          french: 'faux',
          english: 'false, wrong',
          pronunciation: 'FOH',
          examples: [
            { french: 'C\'est faux!', english: 'That\'s false!' },
            { french: 'C\'est un faux numero.', english: 'It\'s a wrong number.' },
          ],
        },
        {
          id: 'l1-adjadv-19',
          french: 'sur',
          english: 'sure, certain',
          pronunciation: 'SUR',
          examples: [
            { french: 'Tu es sur?', english: 'Are you sure?' },
            { french: 'Je suis sur que c\'est correct.', english: 'I\'m sure it\'s correct.' },
          ],
        },
        {
          id: 'l1-adjadv-20',
          french: 'content',
          english: 'happy, pleased',
          pronunciation: 'kohn-TAHN',
          examples: [
            { french: 'Je suis content de te voir.', english: 'I\'m happy to see you.' },
            { french: 'Elle est tres contente.', english: 'She is very happy.' },
          ],
        },
        {
          id: 'l1-adjadv-21',
          french: 'triste',
          english: 'sad',
          pronunciation: 'TREEST',
          examples: [
            { french: 'Pourquoi tu es triste?', english: 'Why are you sad?' },
            { french: 'C\'est une histoire triste.', english: 'It\'s a sad story.' },
          ],
        },
        {
          id: 'l1-adjadv-22',
          french: 'fatigue',
          english: 'tired',
          pronunciation: 'fah-tee-GAY',
          examples: [
            { french: 'Je suis tres fatigue.', english: 'I\'m very tired.' },
            { french: 'Les enfants sont fatigues.', english: 'The children are tired.' },
          ],
        },
        {
          id: 'l1-adjadv-23',
          french: 'pret',
          english: 'ready',
          pronunciation: 'PREH',
          examples: [
            { french: 'Tu es pret?', english: 'Are you ready?' },
            { french: 'Le diner est pret.', english: 'Dinner is ready.' },
          ],
        },
        {
          id: 'l1-adjadv-24',
          french: 'libre',
          english: 'free, available',
          pronunciation: 'LEE-bruh',
          examples: [
            { french: 'Tu es libre ce soir?', english: 'Are you free tonight?' },
            { french: 'Cette place est libre.', english: 'This seat is available.' },
          ],
        },
        {
          id: 'l1-adjadv-25',
          french: 'occupe',
          english: 'busy, occupied',
          pronunciation: 'oh-ku-PAY',
          examples: [
            { french: 'Je suis occupe en ce moment.', english: 'I\'m busy right now.' },
            { french: 'La ligne est occupee.', english: 'The line is busy.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 13: Everyday Actions (15 words)
    // ─────────────────────────────────────────────
    {
      id: 'everyday-actions',
      name: 'Everyday Actions',
      description: 'Verbs for physical activities and movement',
      words: [
        {
          id: 'l1-actions-1',
          french: 'marcher',
          english: 'to walk',
          pronunciation: 'mar-SHAY',
          examples: [
            { french: 'Je marche tous les jours.', english: 'I walk every day.' },
            { french: 'On marche dans le parc.', english: 'We walk in the park.' },
          ],
        },
        {
          id: 'l1-actions-2',
          french: 'courir',
          english: 'to run',
          pronunciation: 'koo-REER',
          examples: [
            { french: 'Il court tres vite.', english: 'He runs very fast.' },
            { french: 'Je cours chaque matin.', english: 'I run every morning.' },
          ],
        },
        {
          id: 'l1-actions-3',
          french: 'nager',
          english: 'to swim',
          pronunciation: 'nah-ZHAY',
          examples: [
            { french: 'J\'aime nager dans la mer.', english: 'I like to swim in the sea.' },
            { french: 'Elle nage tres bien.', english: 'She swims very well.' },
          ],
        },
        {
          id: 'l1-actions-4',
          french: 'conduire',
          english: 'to drive',
          pronunciation: 'kohn-DWEER',
          examples: [
            { french: 'Tu sais conduire?', english: 'Do you know how to drive?' },
            { french: 'Il conduit une voiture rouge.', english: 'He drives a red car.' },
          ],
        },
        {
          id: 'l1-actions-5',
          french: 'porter',
          english: 'to carry, to wear',
          pronunciation: 'pohr-TAY',
          examples: [
            { french: 'Elle porte une robe bleue.', english: 'She is wearing a blue dress.' },
            { french: 'Je porte les sacs.', english: 'I carry the bags.' },
          ],
        },
        {
          id: 'l1-actions-6',
          french: 'regarder',
          english: 'to watch, to look at',
          pronunciation: 'ruh-gar-DAY',
          examples: [
            { french: 'Je regarde la television.', english: 'I\'m watching television.' },
            { french: 'Regarde cette photo!', english: 'Look at this photo!' },
          ],
        },
        {
          id: 'l1-actions-7',
          french: 'ecouter',
          english: 'to listen to',
          pronunciation: 'ay-koo-TAY',
          examples: [
            { french: 'J\'ecoute de la musique.', english: 'I listen to music.' },
            { french: 'Ecoute bien le professeur.', english: 'Listen to the teacher carefully.' },
          ],
        },
        {
          id: 'l1-actions-8',
          french: 'entendre',
          english: 'to hear',
          pronunciation: 'ahn-TAHN-druh',
          examples: [
            { french: 'Tu entends ce bruit?', english: 'Do you hear that noise?' },
            { french: 'Je n\'entends rien.', english: 'I don\'t hear anything.' },
          ],
        },
        {
          id: 'l1-actions-9',
          french: 'sentir',
          english: 'to smell, to feel',
          pronunciation: 'sahn-TEER',
          examples: [
            { french: 'Les fleurs sentent bon.', english: 'The flowers smell good.' },
            { french: 'Je me sens bien.', english: 'I feel good.' },
          ],
        },
        {
          id: 'l1-actions-10',
          french: 'toucher',
          english: 'to touch',
          pronunciation: 'too-SHAY',
          examples: [
            { french: 'Ne touche pas a ca!', english: 'Don\'t touch that!' },
            { french: 'Le tissu est doux au toucher.', english: 'The fabric is soft to the touch.' },
          ],
        },
        {
          id: 'l1-actions-11',
          french: 'tomber',
          english: 'to fall',
          pronunciation: 'tohm-BAY',
          examples: [
            { french: 'Fais attention, tu vas tomber!', english: 'Be careful, you\'re going to fall!' },
            { french: 'Les feuilles tombent en automne.', english: 'Leaves fall in autumn.' },
          ],
        },
        {
          id: 'l1-actions-12',
          french: 'monter',
          english: 'to go up, to climb',
          pronunciation: 'mohn-TAY',
          examples: [
            { french: 'Je monte les escaliers.', english: 'I go up the stairs.' },
            { french: 'Monte dans la voiture.', english: 'Get in the car.' },
          ],
        },
        {
          id: 'l1-actions-13',
          french: 'descendre',
          english: 'to go down, to get off',
          pronunciation: 'day-SAHN-druh',
          examples: [
            { french: 'Je descends a la prochaine station.', english: 'I\'m getting off at the next stop.' },
            { french: 'Descends les escaliers doucement.', english: 'Go down the stairs carefully.' },
          ],
        },
        {
          id: 'l1-actions-14',
          french: 'entrer',
          english: 'to enter, to come in',
          pronunciation: 'ahn-TRAY',
          examples: [
            { french: 'Entrez, s\'il vous plait.', english: 'Come in, please.' },
            { french: 'Il entre dans la maison.', english: 'He enters the house.' },
          ],
        },
        {
          id: 'l1-actions-15',
          french: 'sortir',
          english: 'to go out, to leave',
          pronunciation: 'sohr-TEER',
          examples: [
            { french: 'Je sors ce soir.', english: 'I\'m going out tonight.' },
            { french: 'Sortez par la porte de droite.', english: 'Exit through the right door.' },
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────
    // TOPIC 14: Connecting Words (15 words)
    // ─────────────────────────────────────────────
    {
      id: 'connecting-words',
      name: 'Connecting Words',
      description: 'Conjunctions and prepositions to link ideas and build sentences',
      words: [
        {
          id: 'l1-connect-1',
          french: 'et',
          english: 'and',
          pronunciation: 'AY',
          examples: [
            { french: 'J\'ai un frere et une soeur.', english: 'I have a brother and a sister.' },
            { french: 'Il mange et il boit.', english: 'He eats and he drinks.' },
          ],
        },
        {
          id: 'l1-connect-2',
          french: 'ou',
          english: 'or',
          pronunciation: 'OO',
          examples: [
            { french: 'Tu veux du the ou du cafe?', english: 'Do you want tea or coffee?' },
            { french: 'On sort ou on reste a la maison?', english: 'Do we go out or stay home?' },
          ],
        },
        {
          id: 'l1-connect-3',
          french: 'mais',
          english: 'but',
          pronunciation: 'MEH',
          examples: [
            { french: 'Je veux venir, mais je ne peux pas.', english: 'I want to come, but I can\'t.' },
            { french: 'C\'est bon, mais c\'est cher.', english: 'It\'s good, but it\'s expensive.' },
          ],
        },
        {
          id: 'l1-connect-4',
          french: 'donc',
          english: 'therefore, so',
          pronunciation: 'DOHNK',
          examples: [
            { french: 'Il pleut, donc je prends un parapluie.', english: 'It\'s raining, so I take an umbrella.' },
            { french: 'Je pense, donc je suis.', english: 'I think, therefore I am.' },
          ],
        },
        {
          id: 'l1-connect-5',
          french: 'parce que',
          english: 'because',
          pronunciation: 'par-suh KUH',
          examples: [
            { french: 'Je reste parce que je suis fatigue.', english: 'I\'m staying because I\'m tired.' },
            { french: 'Pourquoi? Parce que c\'est comme ca.', english: 'Why? Because that\'s how it is.' },
          ],
        },
        {
          id: 'l1-connect-6',
          french: 'si',
          english: 'if, so',
          pronunciation: 'SEE',
          examples: [
            { french: 'Si tu veux, on peut partir.', english: 'If you want, we can leave.' },
            { french: 'C\'est si beau!', english: 'It\'s so beautiful!' },
          ],
        },
        {
          id: 'l1-connect-7',
          french: 'comme',
          english: 'like, as',
          pronunciation: 'KUHM',
          examples: [
            { french: 'Il est grand comme son pere.', english: 'He is tall like his father.' },
            { french: 'Comme tu veux.', english: 'As you wish.' },
          ],
        },
        {
          id: 'l1-connect-8',
          french: 'avec',
          english: 'with',
          pronunciation: 'ah-VEK',
          examples: [
            { french: 'Je vais au cinema avec mes amis.', english: 'I\'m going to the cinema with my friends.' },
            { french: 'Un cafe avec du lait, s\'il vous plait.', english: 'A coffee with milk, please.' },
          ],
        },
        {
          id: 'l1-connect-9',
          french: 'sans',
          english: 'without',
          pronunciation: 'SAHN',
          examples: [
            { french: 'Un cafe sans sucre.', english: 'A coffee without sugar.' },
            { french: 'Il part sans dire au revoir.', english: 'He leaves without saying goodbye.' },
          ],
        },
        {
          id: 'l1-connect-10',
          french: 'pour',
          english: 'for, in order to',
          pronunciation: 'POOR',
          examples: [
            { french: 'C\'est pour toi.', english: 'It\'s for you.' },
            { french: 'J\'etudie pour reussir.', english: 'I study in order to succeed.' },
          ],
        },
        {
          id: 'l1-connect-11',
          french: 'dans',
          english: 'in, inside',
          pronunciation: 'DAHN',
          examples: [
            { french: 'Les cles sont dans mon sac.', english: 'The keys are in my bag.' },
            { french: 'J\'arrive dans cinq minutes.', english: 'I\'ll arrive in five minutes.' },
          ],
        },
        {
          id: 'l1-connect-12',
          french: 'sur',
          english: 'on, upon',
          pronunciation: 'SUR',
          examples: [
            { french: 'Le livre est sur la table.', english: 'The book is on the table.' },
            { french: 'J\'ai lu un article sur la France.', english: 'I read an article about France.' },
          ],
        },
        {
          id: 'l1-connect-13',
          french: 'avant',
          english: 'before',
          pronunciation: 'ah-VAHN',
          examples: [
            { french: 'Avant le diner, je me lave les mains.', english: 'Before dinner, I wash my hands.' },
            { french: 'Arrive avant huit heures.', english: 'Arrive before eight.' },
          ],
        },
        {
          id: 'l1-connect-14',
          french: 'apres',
          english: 'after',
          pronunciation: 'ah-PREH',
          examples: [
            { french: 'Apres le travail, je rentre chez moi.', english: 'After work, I go home.' },
            { french: 'A apres!', english: 'See you later!' },
          ],
        },
        {
          id: 'l1-connect-15',
          french: 'pendant',
          english: 'during, for (duration)',
          pronunciation: 'pahn-DAHN',
          examples: [
            { french: 'Pendant les vacances, je voyage.', english: 'During the holidays, I travel.' },
            { french: 'J\'ai attendu pendant une heure.', english: 'I waited for an hour.' },
          ],
        },
      ],
    },
  ],
};
