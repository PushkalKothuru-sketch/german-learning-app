// German Language Learning App - Vocabulary Database

const vocabData = [
  // --- ESSENTIALS ---
  {
    id: "ess_1",
    german: "Hallo",
    english: "Hello",
    pronunciation: "hah-loh",
    category: "essentials",
    pos: "phrase",
    example: "Hallo! Wie geht es dir?",
    exampleEnglish: "Hello! How are you?"
  },
  {
    id: "ess_2",
    german: "Bitte",
    english: "Please / You're welcome",
    pronunciation: "bit-teh",
    category: "essentials",
    pos: "phrase",
    example: "Ein Bier, bitte.",
    exampleEnglish: "A beer, please."
  },
  {
    id: "ess_3",
    german: "Danke",
    english: "Thank you",
    pronunciation: "dahn-keh",
    category: "essentials",
    pos: "phrase",
    example: "Danke für das Essen.",
    exampleEnglish: "Thank you for the food."
  },
  {
    id: "ess_4",
    german: "Ja",
    english: "Yes",
    pronunciation: "yah",
    category: "essentials",
    pos: "phrase",
    example: "Ja, ich spreche ein bisschen Deutsch.",
    exampleEnglish: "Yes, I speak a little German."
  },
  {
    id: "ess_5",
    german: "Nein",
    english: "No",
    pronunciation: "nine",
    category: "essentials",
    pos: "phrase",
    example: "Nein, danke.",
    exampleEnglish: "No, thank you."
  },
  {
    id: "ess_6",
    german: "Guten Morgen",
    english: "Good morning",
    pronunciation: "gooten mor-gen",
    category: "essentials",
    pos: "phrase",
    example: "Guten Morgen, mein Freund!",
    exampleEnglish: "Good morning, my friend!"
  },
  {
    id: "ess_7",
    german: "Auf Wiedersehen",
    english: "Goodbye",
    pronunciation: "owf vee-der-zay-en",
    category: "essentials",
    pos: "phrase",
    example: "Auf Wiedersehen! Bis bald!",
    exampleEnglish: "Goodbye! See you soon!"
  },

  // --- NOUNS (with gender info) ---
  {
    id: "noun_1",
    german: "der Hund",
    english: "the dog",
    pronunciation: "dehr hoont",
    category: "essentials",
    pos: "noun",
    gender: "masculine",
    example: "Der Hund läuft im Garten.",
    exampleEnglish: "The dog runs in the garden."
  },
  {
    id: "noun_2",
    german: "die Katze",
    english: "the cat",
    pronunciation: "dee kaht-tseh",
    category: "essentials",
    pos: "noun",
    gender: "feminine",
    example: "Die Katze schläft auf dem Sofa.",
    exampleEnglish: "The cat is sleeping on the sofa."
  },
  {
    id: "noun_3",
    german: "das Auto",
    english: "the car",
    pronunciation: "dahs ow-toh",
    category: "essentials",
    pos: "noun",
    gender: "neuter",
    example: "Das Auto ist rot und sehr schnell.",
    exampleEnglish: "The car is red and very fast."
  },

  // --- FOOD & DRINK ---
  {
    id: "food_1",
    german: "das Wasser",
    english: "the water",
    pronunciation: "dahs vahs-ser",
    category: "food",
    pos: "noun",
    gender: "neuter",
    example: "Ich trinke ein Glas Wasser.",
    exampleEnglish: "I am drinking a glass of water."
  },
  {
    id: "food_2",
    german: "das Brot",
    english: "the bread",
    pronunciation: "dahs broht",
    category: "food",
    pos: "noun",
    gender: "neuter",
    example: "Frisches Brot schmeckt lecker.",
    exampleEnglish: "Fresh bread tastes delicious."
  },
  {
    id: "food_3",
    german: "der Kaffee",
    english: "the coffee",
    pronunciation: "dehr kah-fay",
    category: "food",
    pos: "noun",
    gender: "masculine",
    example: "Ich trinke morgens schwarzen Kaffee.",
    exampleEnglish: "I drink black coffee in the morning."
  },
  {
    id: "food_4",
    german: "das Essen",
    english: "the food / the meal",
    pronunciation: "dahs es-sen",
    category: "food",
    pos: "noun",
    gender: "neuter",
    example: "Das Essen in diesem Restaurant ist wunderbar.",
    exampleEnglish: "The food in this restaurant is wonderful."
  },
  {
    id: "food_5",
    german: "lecker",
    english: "delicious",
    pronunciation: "leck-uhr",
    category: "food",
    pos: "adjective",
    example: "Die Pizza ist wirklich lecker!",
    exampleEnglish: "The pizza is really delicious!"
  },
  {
    id: "food_6",
    german: "die Milch",
    english: "the milk",
    pronunciation: "dee milsh",
    category: "food",
    pos: "noun",
    gender: "feminine",
    example: "Ich trinke Kaffee mit Milch.",
    exampleEnglish: "I drink coffee with milk."
  },
  {
    id: "food_7",
    german: "der Apfel",
    english: "the apple",
    pronunciation: "dehr ahp-fel",
    category: "food",
    pos: "noun",
    gender: "masculine",
    example: "Ein Apfel am Tag hält den Arzt weg.",
    exampleEnglish: "An apple a day keeps the doctor away."
  },

  // --- TRAVEL ---
  {
    id: "travel_1",
    german: "der Bahnhof",
    english: "the train station",
    pronunciation: "dehr bahn-hohf",
    category: "travel",
    pos: "noun",
    gender: "masculine",
    example: "Wo ist der Bahnhof?",
    exampleEnglish: "Where is the train station?"
  },
  {
    id: "travel_2",
    german: "das Ticket",
    english: "the ticket",
    pronunciation: "dahs tik-et",
    category: "travel",
    pos: "noun",
    gender: "neuter",
    example: "Ich muss ein Ticket kaufen.",
    exampleEnglish: "I need to buy a ticket."
  },
  {
    id: "travel_3",
    german: "der Flughafen",
    english: "the airport",
    pronunciation: "dehr floog-hah-fen",
    category: "travel",
    pos: "noun",
    gender: "masculine",
    example: "Wir fahren zum Flughafen.",
    exampleEnglish: "We are driving to the airport."
  },
  {
    id: "travel_4",
    german: "das Hotel",
    english: "the hotel",
    pronunciation: "dahs ho-tel",
    category: "travel",
    pos: "noun",
    gender: "neuter",
    example: "Das Hotel hat ein großes Zimmer.",
    exampleEnglish: "The hotel has a large room."
  },
  {
    id: "travel_5",
    german: "die Fahrkarte",
    english: "the travel ticket",
    pronunciation: "dee fahr-kar-teh",
    category: "travel",
    pos: "noun",
    gender: "feminine",
    example: "Zeigen Sie mir bitte Ihre Fahrkarte.",
    exampleEnglish: "Please show me your transit ticket."
  },
  {
    id: "travel_6",
    german: "reisen",
    english: "to travel",
    pronunciation: "rye-zen",
    category: "travel",
    pos: "verb",
    example: "Ich reise gerne nach Deutschland.",
    exampleEnglish: "I like to travel to Germany."
  },

  // --- CONVERSATION ---
  {
    id: "conv_1",
    german: "Wie heißt du?",
    english: "What is your name?",
    pronunciation: "vee heist doo",
    category: "conversation",
    pos: "phrase",
    example: "Hallo, ich bin Max. Wie heißt du?",
    exampleEnglish: "Hello, I am Max. What is your name?"
  },
  {
    id: "conv_2",
    german: "Freut mich",
    english: "Nice to meet you",
    pronunciation: "froit mish",
    category: "conversation",
    pos: "phrase",
    example: "Ich heiße Anna. — Freut mich, Anna!",
    exampleEnglish: "My name is Anna. — Nice to meet you, Anna!"
  },
  {
    id: "conv_3",
    german: "Wie geht es dir?",
    english: "How are you? (informal)",
    pronunciation: "vee gayt es deer",
    category: "conversation",
    pos: "phrase",
    example: "Wie geht es dir? — Mir geht's gut, danke!",
    exampleEnglish: "How are you? — I am doing well, thank you!"
  },
  {
    id: "conv_4",
    german: "Entschuldigung",
    english: "Excuse me / Sorry",
    pronunciation: "ent-shool-dee-goong",
    category: "conversation",
    pos: "phrase",
    example: "Entschuldigung, wo sind die Toiletten?",
    exampleEnglish: "Excuse me, where are the restrooms?"
  },
  {
    id: "conv_5",
    german: "Sprechen Sie Englisch?",
    english: "Do you speak English? (formal)",
    pronunciation: "shprekh-en zee eng-lish",
    category: "conversation",
    pos: "phrase",
    example: "Entschuldigung, sprechen Sie Englisch?",
    exampleEnglish: "Excuse me, do you speak English?"
  },
  {
    id: "conv_6",
    german: "Ich verstehe nicht",
    english: "I don't understand",
    pronunciation: "ikh fer-shtay-eh nikht",
    category: "conversation",
    pos: "phrase",
    example: "Können Sie das wiederholen? Ich verstehe nicht.",
    exampleEnglish: "Could you repeat that? I don't understand."
  }
];

// Helper sentence building challenges
const sentenceChallenges = [
  {
    id: "sc_1",
    german: "Ich trinke ein Glas Wasser",
    english: "I am drinking a glass of water",
    words: ["Ich", "trinke", "ein", "Glas", "Wasser"],
    hint: "Subject + Verb + Object"
  },
  {
    id: "sc_2",
    german: "Der Hund läuft im Garten",
    english: "The dog runs in the garden",
    words: ["Der", "Hund", "läuft", "im", "Garten"],
    hint: "Start with the subject 'Der Hund'"
  },
  {
    id: "sc_3",
    german: "Ich reise gerne nach Deutschland",
    english: "I like to travel to Germany",
    words: ["Ich", "reise", "gerne", "nach", "Deutschland"],
    hint: "Gerne (gladly) comes directly after the verb"
  },
  {
    id: "sc_4",
    german: "Wir fahren zum Flughafen",
    english: "We are driving to the airport",
    words: ["Wir", "fahren", "zum", "Flughafen"],
    hint: "We drive to-the airport"
  },
  {
    id: "sc_5",
    german: "Die Katze schläft auf dem Sofa",
    english: "The cat is sleeping on the sofa",
    words: ["Die", "Katze", "schläft", "auf", "dem", "Sofa"],
    hint: "The cat sleeps on the sofa"
  }
];

// Scenario-based phrases dataset
const scenarioPhrases = {
  restaurant: [
    { german: "Ich möchte bitte bestellen.", english: "I would like to order, please.", pronunciation: "ikh moersh-teh bit-teh beh-shtel-len" },
    { german: "Die Rechnung, bitte.", english: "The bill, please.", pronunciation: "dee rekh-noong bit-teh" },
    { german: "Haben Sie ein vegetarisches Gericht?", english: "Do you have a vegetarian dish?", pronunciation: "hah-ben zee ine vey-gey-tah-rish-es geh-rikht" },
    { german: "Ein Wasser ohne Kohlensäure, bitte.", english: "A still water, please.", pronunciation: "ine vahs-ser oh-neh koh-len-zoy-reh bit-teh" },
    { german: "Guten Appetit!", english: "Enjoy your meal!", pronunciation: "gooten ahp-peh-teet" },
    { german: "Ist dieser Tisch frei?", english: "Is this table free?", pronunciation: "ist dee-zer tish fry" },
    { german: "Können wir getrennt bezahlen?", english: "Can we pay separately?", pronunciation: "koen-nen veer geh-trent beh-tsah-len" },
    { german: "Es hat sehr gut geschmeckt!", english: "It tasted very good!", pronunciation: "es haht zair goot geh-shmekt" }
  ],
  supermarket: [
    { german: "Wo finde ich das Brot?", english: "Where do I find the bread?", pronunciation: "voh fin-deh ikh dahs broht" },
    { german: "Ich zahle mit Karte.", english: "I am paying by card.", pronunciation: "ikh tsah-leh mit kar-teh" },
    { german: "Brauchen Sie eine Tüte?", english: "Do you need a bag?", pronunciation: "brow-khen zee eye-neh tu-teh" },
    { german: "Ist das im Angebot?", english: "Is this on sale?", pronunciation: "ist dahs im ahn-geh-boht" },
    { german: "Wo ist die Kasse?", english: "Where is the checkout?", pronunciation: "voh ist dee kahs-seh" },
    { german: "Haben Sie frische Brötchen?", english: "Do you have fresh bread rolls?", pronunciation: "hah-ben zee frish-eh broet-khen" },
    { german: "Das macht zusammen zehn Euro.", english: "That makes ten euros in total.", pronunciation: "dahs makht tsoo-zahm-men tsayn oy-roh" },
    { german: "Ich habe kein Kleingeld.", english: "I have no change.", pronunciation: "ikh hah-beh kyne kline-gelt" }
  ],
  directions: [
    { german: "Wie komme ich zum Bahnhof?", english: "How do I get to the train station?", pronunciation: "vee koh-meh ikh tsoom bahn-hohf" },
    { german: "Geradeaus und dann links.", english: "Straight ahead and then left.", pronunciation: "geh-rah-deh-ows oond dahn links" },
    { german: "Ist es weit von hier?", english: "Is it far from here?", pronunciation: "ist es vite fon heer" },
    { german: "Biegen Sie rechts ab.", english: "Turn right.", pronunciation: "bee-gen zee rekhts ahp" },
    { german: "Wo ist die nächste Bushaltestelle?", english: "Where is the nearest bus stop?", pronunciation: "voh ist dee nekh-steh boos-hahl-teh-shtel-leh" },
    { german: "Biegen Sie an der Kreuzung links ab.", english: "Turn left at the intersection.", pronunciation: "bee-gen zee ahn dehr kroy-tsoong links ahp" },
    { german: "Gehen Sie geradeaus bis zur Ampel.", english: "Go straight ahead until the traffic light.", pronunciation: "gay-en zee geh-rah-deh-ows bis tsoor ahm-pel" },
    { german: "Der Bahnhof ist auf der rechten Seite.", english: "The train station is on the right side.", pronunciation: "dehr bahn-hohf ist owf dehr rekh-ten zy-teh" }
  ],
  emergency: [
    { german: "Ich brauche Hilfe.", english: "I need help.", pronunciation: "ikh brow-khe hil-feh" },
    { german: "Rufen Sie einen Arzt!", english: "Call a doctor!", pronunciation: "roo-fen zee eye-nen artst" },
    { german: "Ich habe meinen Pass verloren.", english: "I have lost my passport.", pronunciation: "ikh hah-beh my-nen pahs fer-loh-ren" },
    { german: "Es brennt!", english: "It's on fire!", pronunciation: "es brent" },
    { german: "Halt! Bleiben Sie stehen!", english: "Stop! Stand still!", pronunciation: "hahlt bly-ben zee shtay-en" },
    { german: "Es gab einen Unfall!", english: "There was an accident!", pronunciation: "es gahbp eye-nen oon-fahl" },
    { german: "Halt den Dieb!", english: "Stop the thief!", pronunciation: "hahlt deyn deep" },
    { german: "Wo ist das nächste Krankenhaus?", english: "Where is the nearest hospital?", pronunciation: "voh ist dahs nekh-steh krahn-ken-hows" }
  ],
  hotel: [
    { german: "Ich habe ein Zimmer reserviert.", english: "I have reserved a room.", pronunciation: "ikh hah-beh eye-nen tsim-mer reh-zair-veert" },
    { german: "Ist das Frühstück inklusive?", english: "Is breakfast included?", pronunciation: "ist dahs frooh-shtook in-kloo-zee-veh" },
    { german: "Wie ist das WLAN-Passwort?", english: "What is the Wi-Fi password?", pronunciation: "vee ist dahs vay-lahn pahs-vort" },
    { german: "Wann muss ich auschecken?", english: "When do I need to check out?", pronunciation: "vahn moos ikh ows-chek-ken" },
    { german: "Können Sie mein Gepäck aufbewahren?", english: "Can you store my luggage?", pronunciation: "koen-nen zee mine geh-peck owf-beh-vah-ren" },
    { german: "Gibt es einen Zimmerservice?", english: "Is there room service?", pronunciation: "geepe-t es eye-nen tsim-mer-ser-vis" }
  ],
  doctor: [
    { german: "Ich habe einen Termin.", english: "I have an appointment.", pronunciation: "ikh hah-beh eye-nen tair-meen" },
    { german: "Ich fühle mich nicht wohl.", english: "I do not feel well.", pronunciation: "ikh fooh-leh mish nikht vohl" },
    { german: "Wo tut es weh?", english: "Where does it hurt?", pronunciation: "voh toot es vay" },
    { german: "Ich habe Kopfschmerzen.", english: "I have a headache.", pronunciation: "ikh hah-beh kopf-shmair-tsen" },
    { german: "Nehmen Sie dieses Medikament ein.", english: "Take this medicine.", pronunciation: "nay-men zee dee-zes meh-dee-kah-ment ine" },
    { german: "Gute Besserung!", english: "Get well soon!", pronunciation: "gooteh behs-seh-roong" }
  ]
};

// Exporting data for use in script tags (vanilla architecture)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { vocabData, sentenceChallenges, scenarioPhrases };
}

