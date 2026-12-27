// Original German learning material for a returning A2/B1 speaker.
// Route references and a small set of factual claims were checked on 6 December 2026.
// Example meeting times and plans are language exercises, not operating promises.

const lesson = (number, unitId, title, subtitle, tourId, level, tip, words, phrases, dialogue) => {
  const id = `lesson-${String(number).padStart(2, '0')}`;
  return {
    id, unitId, title, subtitle, tourId, level,
    tip: { title: tip[0], text: tip[1], example: tip[2], translation: tip[3] },
    words: words.map((w, index) => ({ id: `${id}-w${index + 1}`, de: w[0], en: w[1], plural: w[2], example: w[3], exampleEn: w[4], alternatives: w[5] || [] })),
    phrases: phrases.map((p, index) => ({ id: `${id}-p${index + 1}`, de: p[0], en: p[1], hint: p[2], alternatives: p[3] || [] })),
    dialogue: { title: dialogue[0], guest: dialogue[1], guestEn: dialogue[2], reply: dialogue[3], replyEn: dialogue[4], hint: dialogue[5], alternatives: dialogue[6] || [] }
  };
};

const lessons = [
  lesson(1, 'welcome', 'Your first passengers', 'Welcome guests and introduce yourself.', 'city', 'A2 refresh',
    ['A warm, formal welcome', 'Use capitalized Sie with guests. It takes plural verb forms, usually identical to the infinitive in the present: Sie kommen. The important exception is sein: Sie sind.', 'Sind Sie zum ersten Mal auf Madeira?', 'Is this your first time on Madeira?'],
    [
      ['der Reiseleiter', 'the tour guide', 'die Reiseleiter', 'Ich bin heute Ihr Reiseleiter.', 'I am your tour guide today.', ['der Tourguide', 'der Fremdenführer']],
      ['der Gast', 'the guest', 'die Gäste', 'Unsere Gäste kommen aus Deutschland.', 'Our guests come from Germany.'],
      ['willkommen', 'welcome', '', 'Herzlich willkommen in Funchal!', 'A warm welcome to Funchal!'],
      ['die Insel', 'the island', 'die Inseln', 'Madeira ist eine portugiesische Insel.', 'Madeira is a Portuguese island.'],
      ['kennenlernen', 'to get to know', '', 'Heute lernen Sie Funchal kennen.', 'Today you will get to know Funchal.', ['kennen lernen']]
    ],
    [
      ['Herzlich willkommen in Funchal!', 'A warm welcome to Funchal!', 'Herzlich + willkommen + in …', ['Willkommen in Funchal!']],
      ['Ich heiße Petr und bin heute Ihr Reiseleiter.', 'My name is Petr and I am your tour guide today.', 'Ich heiße … und bin heute Ihr …', ['Mein Name ist Petr und ich bin heute Ihr Reiseleiter.', 'Ich bin Petr und heute Ihr Reiseleiter.']]
    ],
    ['Meet your guests', 'Guten Morgen! Sind Sie unser Reiseleiter?', 'Good morning! Are you our tour guide?', 'Ja, ich heiße Petr. Herzlich willkommen!', 'Yes, my name is Petr. A warm welcome!', 'Ja, ich heiße … Herzlich …', ['Ja, mein Name ist Petr. Herzlich willkommen!', 'Ja, ich bin Petr. Herzlich willkommen!']]),

  lesson(2, 'welcome', 'Make yourself comfortable', 'Give polite instructions before setting off.', 'city', 'A2 refresh',
    ['Polite instructions', 'For a formal instruction, put the verb first, followed by Sie. Add bitte to soften it. Separable prefixes go at the end.', 'Steigen Sie bitte vorsichtig ein.', 'Please get in carefully.'],
    [
      ['einsteigen', 'to get in', '', 'Steigen Sie bitte hier ein.', 'Please get in here.'],
      ['aussteigen', 'to get out', '', 'Sie können hier aussteigen.', 'You can get out here.'],
      ['vorsichtig', 'careful / carefully', '', 'Steigen Sie bitte vorsichtig aus.', 'Please get out carefully.'],
      ['bequem', 'comfortable / comfortably', '', 'Sitzen Sie bequem?', 'Are you sitting comfortably?'],
      ['die Tasche', 'the bag', 'die Taschen', 'Bitte halten Sie Ihre Tasche fest.', 'Please hold on to your bag.']
    ],
    [
      ['Steigen Sie bitte vorsichtig ein.', 'Please get in carefully.', 'einsteigen splits: Steigen … ein.', ['Bitte steigen Sie vorsichtig ein.']],
      ['Sitzen Sie bequem?', 'Are you sitting comfortably?', 'Sitzen + Sie + bequem?']
    ],
    ['Before departure', 'Kann ich hier einsteigen?', 'Can I get in here?', 'Ja, steigen Sie bitte vorsichtig ein.', 'Yes, please get in carefully.', 'Ja, steigen Sie bitte … ein.', ['Ja, bitte steigen Sie vorsichtig ein.']]),

  lesson(3, 'welcome', 'Explain today’s route', 'Give a simple plan and arrange a meeting point.', 'city', 'A2 refresh',
    ['German uses the present for plans', 'Heute, gleich and danach often make the future clear. You can say Heute besuchen wir … without a separate future tense. Adjust all example plans to your actual tour.', 'Zuerst besuchen wir die Altstadt.', 'First we visit the old town.'],
    [
      ['die Rundfahrt', 'the sightseeing tour', 'die Rundfahrten', 'Unsere Rundfahrt beginnt hier.', 'Our sightseeing tour starts here.', ['die Stadtrundfahrt']],
      ['der Treffpunkt', 'the meeting point', 'die Treffpunkte', 'Unser Treffpunkt ist am Eingang.', 'Our meeting point is at the entrance.'],
      ['zuerst', 'first / first of all', '', 'Zuerst fahren wir durch die Stadt.', 'First we drive through the city.', ['als Erstes', 'zunächst']],
      ['danach', 'afterwards', '', 'Danach machen wir eine Pause.', 'Afterwards we take a break.', ['anschließend']],
      ['dauern', 'to last / to take time', '', 'Wie lange dauert die Fahrt?', 'How long does the journey take?']
    ],
    [
      ['Zuerst fahren wir durch die Altstadt.', 'First we drive through the old town.', 'Start with Zuerst; the verb stays second.', ['Wir fahren zuerst durch die Altstadt.', 'Zunächst fahren wir durch die Altstadt.']],
      ['Wir treffen uns wieder am Eingang.', 'We meet again at the entrance.', 'sich treffen → wir treffen uns', ['Wir treffen uns am Eingang wieder.']]
    ],
    ['Where do we meet?', 'Wo treffen wir uns nach der Pause?', 'Where do we meet after the break?', 'Wir treffen uns wieder am Eingang.', 'We meet again at the entrance.', 'Wir treffen uns wieder am …', ['Wir treffen uns am Eingang wieder.', 'Am Eingang treffen wir uns wieder.']]),

  lesson(4, 'welcome', 'Keep the conversation going', 'Ask for repetition and invite questions.', 'city', 'A2 → B1',
    ['A useful safety net', 'Könnten Sie …? is a polite way to ask for help. Put the main verb at the end: Könnten Sie das wiederholen?', 'Könnten Sie bitte langsamer sprechen?', 'Could you please speak more slowly?'],
    [
      ['die Frage', 'the question', 'die Fragen', 'Haben Sie eine Frage?', 'Do you have a question?'],
      ['wiederholen', 'to repeat', '', 'Könnten Sie das bitte wiederholen?', 'Could you please repeat that?'],
      ['langsamer', 'more slowly', '', 'Ich spreche gern etwas langsamer.', 'I am happy to speak a little more slowly.'],
      ['verstehen', 'to understand', '', 'Ich habe Ihre Frage verstanden.', 'I understood your question.'],
      ['erklären', 'to explain', '', 'Ich erkläre Ihnen den Weg.', 'I will explain the way to you.']
    ],
    [
      ['Könnten Sie das bitte wiederholen?', 'Could you please repeat that?', 'Könnten Sie … + infinitive at the end.', ['Könnten Sie bitte das wiederholen?', 'Können Sie das bitte wiederholen?']],
      ['Wenn Sie Fragen haben, fragen Sie mich gern.', 'If you have questions, feel free to ask me.', 'Wenn sends haben to the end of its clause.', ['Wenn Sie Fragen haben, können Sie mich gern fragen.', 'Wenn Sie Fragen haben, fragen Sie mich gerne.']]
    ],
    ['A guest speaks quickly', 'Entschuldigung, können Sie mich verstehen?', 'Excuse me, can you understand me?', 'Könnten Sie bitte langsamer sprechen?', 'Could you please speak more slowly?', 'Könnten Sie bitte … sprechen?', ['Können Sie bitte langsamer sprechen?', 'Könnten Sie etwas langsamer sprechen?']]),

  lesson(5, 'city', 'Through the old town', 'Describe Funchal’s narrow streets.', 'city', 'A2 → B1',
    ['Location: in der Altstadt', 'For a location, in takes the dative: in der Altstadt. For movement into it, use the accusative: in die Altstadt.', 'Wir sind jetzt in der Altstadt.', 'We are now in the old town.'],
    [
      ['die Altstadt', 'the old town', 'die Altstädte', 'Die Altstadt heißt hier Zona Velha.', 'The old town here is called Zona Velha.'],
      ['die Gasse', 'the narrow street / alley', 'die Gassen', 'Diese Gasse ist sehr schmal.', 'This street is very narrow.', ['die schmale Straße', 'die enge Straße']],
      ['das Kopfsteinpflaster', 'the cobblestones / cobbled paving', '', 'Achten Sie auf das Kopfsteinpflaster.', 'Watch out for the cobblestones.'],
      ['schmal', 'narrow', '', 'Die Straßen sind hier schmal.', 'The streets are narrow here.', ['eng']],
      ['entdecken', 'to discover', '', 'Hier können Sie viele Details entdecken.', 'You can discover many details here.']
    ],
    [
      ['Wir sind jetzt in der Altstadt.', 'We are now in the old town.', 'Location: in + dative → in der Altstadt.', ['Jetzt sind wir in der Altstadt.']],
      ['Achten Sie bitte auf das Kopfsteinpflaster.', 'Please watch out for the cobblestones.', 'achten auf + accusative', ['Bitte achten Sie auf das Kopfsteinpflaster.']]
    ],
    ['Name this part of town', 'Wie heißt dieses Viertel?', 'What is this district called?', 'Das ist die Altstadt, auch Zona Velha genannt.', 'This is the old town, also called Zona Velha.', 'Das ist die Altstadt, auch … genannt.', ['Das ist die Altstadt. Sie heißt auch Zona Velha.', 'Dieses Viertel heißt Zona Velha, die Altstadt.']]),

  lesson(6, 'city', 'Point out the landmarks', 'Direct attention to buildings and squares.', 'city', 'A2 → B1',
    ['The verb stays in second position', 'A phrase such as Auf der linken Seite can start a sentence. The verb still comes next: Auf der linken Seite sehen Sie …', 'Auf der linken Seite sehen Sie die Kirche.', 'On the left you can see the church.'],
    [
      ['die Kirche', 'the church', 'die Kirchen', 'Dort sehen Sie eine Kirche.', 'You can see a church over there.'],
      ['die Kathedrale', 'the cathedral', 'die Kathedralen', 'Die Kathedrale liegt im Zentrum.', 'The cathedral is in the centre.', ['der Dom']],
      ['der Platz', 'the square', 'die Plätze', 'Auf diesem Platz machen wir eine Pause.', 'We take a break in this square.'],
      ['das Gebäude', 'the building', 'die Gebäude', 'Dieses Gebäude ist sehr interessant.', 'This building is very interesting.'],
      ['auf der linken Seite', 'on the left-hand side', '', 'Auf der linken Seite sehen Sie den Hafen.', 'On the left-hand side you can see the harbour.', ['links']]
    ],
    [
      ['Auf der linken Seite sehen Sie die Kirche.', 'On the left-hand side you can see the church.', 'Auf der linken Seite + sehen + Sie …', ['Sie sehen die Kirche auf der linken Seite.']],
      ['Die Kathedrale liegt im Zentrum von Funchal.', 'The cathedral is in the centre of Funchal.', 'liegen can mean to be situated.', ['Die Kathedrale befindet sich im Zentrum von Funchal.', 'Die Kathedrale ist im Zentrum von Funchal.']]
    ],
    ['Which building?', 'Was ist das für ein Gebäude?', 'What kind of building is that?', 'Das ist die Kathedrale von Funchal.', 'That is Funchal’s cathedral.', 'Das ist die … von Funchal.', ['Das ist Funchals Kathedrale.']]),

  lesson(7, 'city', 'The painted doors', 'Talk about the art in Zona Velha.', 'market', 'B1',
    ['Describe a process with the passive', 'Use werden + past participle when the action matters more than who does it. Past: Die Türen wurden bemalt.', 'Die Türen wurden von Künstlern bemalt.', 'The doors were painted by artists.'],
    [
      ['die Tür', 'the door', 'die Türen', 'Jede Tür sieht anders aus.', 'Every door looks different.'],
      ['der Künstler', 'the artist', 'die Künstler', 'Viele Künstler haben hier gearbeitet.', 'Many artists have worked here.'],
      ['bemalen', 'to paint / decorate with paint', '', 'Künstler haben diese Türen bemalt.', 'Artists have painted these doors.'],
      ['das Kunstwerk', 'the work of art', 'die Kunstwerke', 'Diese Tür ist ein Kunstwerk.', 'This door is a work of art.'],
      ['bunt', 'colourful', '', 'Die bunten Türen sind beliebte Fotomotive.', 'The colourful doors are popular photo subjects.', ['farbenfroh']]
    ],
    [
      ['Die Türen wurden von Künstlern bemalt.', 'The doors were painted by artists.', 'wurden + von Künstlern + bemalt', ['Künstler haben die Türen bemalt.']],
      ['Hier wird die Straße zu einer Galerie.', 'Here the street becomes a gallery.', 'werden zu + dative → zu einer Galerie', ['Die Straße wird hier zu einer Galerie.']]
    ],
    ['Explain the art', 'Warum sind die Türen so bunt?', 'Why are the doors so colourful?', 'Künstler haben die Türen bemalt.', 'Artists have painted the doors.', 'Künstler + haben + die Türen + bemalt.', ['Die Türen wurden von Künstlern bemalt.']]),

  lesson(8, 'city', 'At the farmers’ market', 'Describe produce and help guests ask the price.', 'market', 'B1',
    ['One fruit, several fruits', 'Die Frucht becomes die Früchte. In conversation, das Obst refers to fruit as a category and is normally uncountable.', 'Hier können Sie verschiedene Früchte sehen.', 'Here you can see different fruits.'],
    [
      ['der Markt', 'the market', 'die Märkte', 'Der Mercado dos Lavradores ist ein Markt in Funchal.', 'The Mercado dos Lavradores is a market in Funchal.'],
      ['der Marktstand', 'the market stall', 'die Marktstände', 'An diesem Marktstand gibt es Obst.', 'There is fruit at this market stall.', ['der Stand']],
      ['die Passionsfrucht', 'the passion fruit', 'die Passionsfrüchte', 'Diese Passionsfrucht schmeckt süß.', 'This passion fruit tastes sweet.', ['die Maracuja']],
      ['probieren', 'to taste / to try', '', 'Möchten Sie diese Frucht probieren?', 'Would you like to try this fruit?', ['kosten']],
      ['der Preis', 'the price', 'die Preise', 'Fragen Sie zuerst nach dem Preis.', 'Ask the price first.']
    ],
    [
      ['Fragen Sie bitte zuerst nach dem Preis.', 'Please ask the price first.', 'fragen nach + dative → nach dem Preis', ['Bitte fragen Sie zuerst nach dem Preis.']],
      ['Der Markt wurde 1940 eröffnet.', 'The market opened in 1940.', 'Past passive: wurde … eröffnet.', ['Der Markt wurde im Jahr 1940 eröffnet.', 'Der Markt eröffnete 1940.']]
    ],
    ['Help a guest shop', 'Wie frage ich nach dem Preis?', 'How do I ask the price?', 'Sie können fragen: Wie viel kostet das?', 'You can ask: How much does that cost?', 'Sie können fragen: Wie viel … das?', ['Fragen Sie: Wie viel kostet das?', 'Sie können sagen: Wie viel kostet das?']]),

  lesson(9, 'monte', 'Up to Monte', 'Explain the climb and what guests can see.', 'monte', 'A2 → B1',
    ['Separable verbs on the road', 'Hinauffahren means to drive up. In a simple sentence, it separates: Wir fahren nach Monte hinauf. With a modal: Wir möchten hinauffahren.', 'Wir fahren jetzt nach Monte hinauf.', 'We are driving up to Monte now.'],
    [
      ['hinauffahren', 'to drive up', '', 'Wir fahren nach Monte hinauf.', 'We drive up to Monte.'],
      ['steil', 'steep', '', 'Die Straße ist ziemlich steil.', 'The road is quite steep.'],
      ['der Hügel', 'the hill', 'die Hügel', 'Die Häuser stehen auf den Hügeln.', 'The houses stand on the hills.'],
      ['die Seilbahn', 'the cable car', 'die Seilbahnen', 'Dort sehen Sie die Seilbahn.', 'You can see the cable car over there.'],
      ['oberhalb', 'above / higher up than', '', 'Monte liegt oberhalb von Funchal.', 'Monte is above Funchal.']
    ],
    [
      ['Wir fahren jetzt nach Monte hinauf.', 'We are driving up to Monte now.', 'hinauffahren splits into fahren … hinauf.', ['Jetzt fahren wir nach Monte hinauf.', 'Wir fahren jetzt hinauf nach Monte.']],
      ['Von hier aus können Sie Funchal sehen.', 'From here you can see Funchal.', 'Von hier aus + können + Sie … sehen.', ['Sie können von hier aus Funchal sehen.']]
    ],
    ['Are we going uphill?', 'Fahren wir jetzt nach Monte?', 'Are we driving to Monte now?', 'Ja, wir fahren jetzt nach Monte hinauf.', 'Yes, we are driving up to Monte now.', 'Ja, wir fahren jetzt nach Monte …', ['Ja, jetzt fahren wir nach Monte hinauf.', 'Ja, wir fahren jetzt hinauf nach Monte.']]),

  lesson(10, 'monte', 'The wicker toboggans', 'Explain the ride and where you will meet.', 'monte', 'B1',
    ['Say where you will wait', 'Auf jemanden warten uses auf + accusative: Ich warte auf Sie. Am Ende means at the end; der Fahrt is the genitive of die Fahrt.', 'Ich warte am Ende der Fahrt auf Sie.', 'I will wait for you at the end of the ride.'],
    [
      ['der Korbschlitten', 'the wicker toboggan', 'die Korbschlitten', 'Die Korbschlitten fahren bergab.', 'The wicker toboggans travel downhill.'],
      ['die Abfahrt', 'the descent / departure', 'die Abfahrten', 'Die Abfahrt beginnt in Monte.', 'The descent begins in Monte.'],
      ['bergab', 'downhill', '', 'Von Monte geht es bergab.', 'From Monte the route goes downhill.'],
      ['warten', 'to wait', '', 'Ich warte am Treffpunkt auf Sie.', 'I will wait for you at the meeting point.'],
      ['die Warteschlange', 'the queue', 'die Warteschlangen', 'Die Warteschlange kann lang sein.', 'The queue can be long.', ['die Schlange']]
    ],
    [
      ['Ich warte am Ende der Fahrt auf Sie.', 'I will wait for you at the end of the ride.', 'warten auf + accusative', ['Am Ende der Fahrt warte ich auf Sie.']],
      ['Die Korbschlitten fahren von Monte bergab.', 'The wicker toboggans travel downhill from Monte.', 'Die Korbschlitten + fahren + von Monte + bergab.', ['Von Monte fahren die Korbschlitten bergab.']]
    ],
    ['Reassure a guest about meeting up', 'Wo finden wir Sie nach der Fahrt?', 'Where do we find you after the ride?', 'Ich warte am Ende der Fahrt auf Sie.', 'I will wait for you at the end of the ride.', 'Ich warte am Ende … auf Sie.', ['Am Ende der Fahrt warte ich auf Sie.', 'Sie finden mich am Ende der Fahrt.']]),

  lesson(11, 'monte', 'The botanical garden', 'Describe plants and arrange the visit.', 'botanical', 'B1',
    ['Explain a purpose', 'Um … zu explains a purpose when the subject is the same: Wir halten hier, um Fotos zu machen. Keep the infinitive at the end.', 'Wir halten hier, um den Garten zu besuchen.', 'We stop here to visit the garden.'],
    [
      ['der Garten', 'the garden', 'die Gärten', 'Der botanische Garten liegt in Funchal.', 'The botanical garden is in Funchal.'],
      ['die Pflanze', 'the plant', 'die Pflanzen', 'Diese Pflanzen brauchen viel Licht.', 'These plants need a lot of light.'],
      ['die Blüte', 'the blossom / flower', 'die Blüten', 'Die Blüten haben kräftige Farben.', 'The blossoms have vivid colours.'],
      ['die Pflanzenart', 'the plant species', 'die Pflanzenarten', 'Im Garten gibt es viele Pflanzenarten.', 'There are many plant species in the garden.'],
      ['einheimisch', 'native / local', '', 'Auch einheimische Pflanzen sind interessant.', 'Native plants are interesting too.', ['heimisch']]
    ],
    [
      ['Hier wachsen Pflanzen aus verschiedenen Ländern.', 'Plants from different countries grow here.', 'wachsen = to grow; aus + dative plural.', ['Pflanzen aus verschiedenen Ländern wachsen hier.']],
      ['Wir halten hier, um den Garten zu besuchen.', 'We stop here to visit the garden.', 'um + object + zu besuchen', ['Hier halten wir, um den Garten zu besuchen.']]
    ],
    ['What is special about the garden?', 'Was können wir im Garten sehen?', 'What can we see in the garden?', 'Hier wachsen Pflanzen aus verschiedenen Ländern.', 'Plants from different countries grow here.', 'Hier wachsen Pflanzen aus … Ländern.', ['Sie können Pflanzen aus verschiedenen Ländern sehen.', 'Im Garten wachsen Pflanzen aus verschiedenen Ländern.']]),

  lesson(12, 'monte', 'Monte Palace', 'Introduce a garden full of art.', 'palace', 'B1',
    ['A short relative clause', 'A relative clause adds information about a noun. Here die refers to the plural Fliesen and is the object of sehen. The verb goes at the end: die Sie hier sehen.', 'Die Fliesen, die Sie hier sehen, erzählen Geschichten.', 'The tiles you see here tell stories.'],
    [
      ['die Fliese', 'the tile', 'die Fliesen', 'Die Fliesen zeigen historische Szenen.', 'The tiles show historical scenes.', ['die Kachel']],
      ['der Teich', 'the pond', 'die Teiche', 'Am Teich können Sie eine Pause machen.', 'You can take a break by the pond.'],
      ['die Sammlung', 'the collection', 'die Sammlungen', 'Der Garten besitzt eine Sammlung von Fliesen.', 'The garden has a collection of tiles.'],
      ['die Skulptur', 'the sculpture', 'die Skulpturen', 'Zwischen den Pflanzen stehen Skulpturen.', 'There are sculptures among the plants.'],
      ['erkunden', 'to explore', '', 'Sie können den Garten selbst erkunden.', 'You can explore the garden yourself.']
    ],
    [
      ['Sie können den Garten in Ihrem eigenen Tempo erkunden.', 'You can explore the garden at your own pace.', 'in Ihrem eigenen Tempo = at your own pace', ['Sie können den Garten in Ihrem eigenen Tempo entdecken.']],
      ['Die Fliesen erzählen Geschichten aus Portugal.', 'The tiles tell stories from Portugal.', 'die Fliesen + erzählen + Geschichten …', ['Die Kacheln erzählen Geschichten aus Portugal.']]
    ],
    ['Make the visit flexible', 'Müssen wir zusammen durch den Garten gehen?', 'Do we have to walk through the garden together?', 'Sie können den Garten in Ihrem eigenen Tempo erkunden.', 'You can explore the garden at your own pace.', 'Sie können den Garten in Ihrem eigenen Tempo …', ['Sie können den Garten selbst erkunden.', 'Sie können den Garten in Ihrem eigenen Tempo entdecken.']]),

  lesson(13, 'west', 'The fishing harbour', 'Introduce Câmara de Lobos and its boats.', 'camara', 'B1',
    ['Dative plurals: bei den Booten', 'Dative plurals normally add -n: die Boote → bei den Booten. Do not add -n to plurals already ending in -n or -s, such as die Gassen or die Fotos.', 'Wir treffen uns bei den bunten Booten.', 'We meet by the colourful boats.'],
    [
      ['der Fischer', 'the fisherman', 'die Fischer', 'Die Fischer arbeiten am Hafen.', 'The fishermen work at the harbour.'],
      ['das Fischerboot', 'the fishing boat', 'die Fischerboote', 'Im Hafen liegen bunte Fischerboote.', 'Colourful fishing boats lie in the harbour.'],
      ['der Hafen', 'the harbour', 'die Häfen', 'Wir gehen zum Hafen.', 'We walk to the harbour.'],
      ['die Bucht', 'the bay', 'die Buchten', 'Von hier sehen Sie die Bucht.', 'From here you can see the bay.'],
      ['die Fischerei', 'fishing / the fishing industry', '', 'Die Fischerei gehört zur Geschichte des Ortes.', 'Fishing is part of the town’s history.']
    ],
    [
      ['Im Hafen liegen bunte Fischerboote.', 'Colourful fishing boats lie in the harbour.', 'Im Hafen + liegen + bunte Fischerboote.', ['Bunte Fischerboote liegen im Hafen.']],
      ['Câmara de Lobos ist für seine Fischerboote bekannt.', 'Câmara de Lobos is known for its fishing boats.', 'bekannt sein für + accusative', ['Câmara de Lobos ist bekannt für seine Fischerboote.']]
    ],
    ['Introduce the boats', 'Was für Boote sind das?', 'What kind of boats are those?', 'Das sind traditionelle Fischerboote.', 'Those are traditional fishing boats.', 'Das sind traditionelle …', ['Das sind traditionelle Boote der Fischer.']]),

  lesson(14, 'west', 'A story about Churchill', 'Tell a short story in the past.', 'camara', 'B1',
    ['A spoken story in the Perfekt', 'Use haben + past participle for many actions: hat gemalt, hat besucht. The participle goes at the end. A year can start the sentence.', '1950 hat Churchill hier gemalt.', 'Churchill painted here in 1950.'],
    [
      ['das Gemälde', 'the painting', 'die Gemälde', 'Ein Gemälde zeigt die Landschaft.', 'A painting shows the landscape.'],
      ['malen', 'to paint', '', 'Churchill hat hier gemalt.', 'Churchill painted here.'],
      ['berühmt', 'famous', '', 'Churchill war ein berühmter Besucher.', 'Churchill was a famous visitor.'],
      ['die Geschichte', 'the story / history', 'die Geschichten', 'Ich erzähle Ihnen eine kurze Geschichte.', 'I will tell you a short story.'],
      ['besuchen', 'to visit', '', 'Churchill hat Madeira besucht.', 'Churchill visited Madeira.']
    ],
    [
      ['1950 hat Winston Churchill hier gemalt.', 'Winston Churchill painted here in 1950.', '1950 + hat + subject + hier + gemalt.', ['Winston Churchill hat 1950 hier gemalt.', 'Winston Churchill malte hier 1950.']],
      ['Ich erzähle Ihnen eine kurze Geschichte.', 'I will tell you a short story.', 'Ihnen = to you, formal.', ['Ich werde Ihnen eine kurze Geschichte erzählen.']]
    ],
    ['A famous visitor', 'Welcher berühmte Besucher hat hier gemalt?', 'Which famous visitor painted here?', 'Winston Churchill hat 1950 hier gemalt.', 'Winston Churchill painted here in 1950.', 'Winston Churchill + hat + 1950 + hier + gemalt.', ['1950 hat Winston Churchill hier gemalt.', 'Winston Churchill malte hier 1950.']]),

  lesson(15, 'west', 'Bananas and vineyards', 'Connect the landscape to farming.', 'cabo', 'B1',
    ['Give a result with deshalb', 'Deshalb means therefore. It starts a main clause, so the verb comes directly after it. Compare weil, which sends the verb to the end.', 'Die Hänge sind steil, deshalb gibt es Terrassen.', 'The slopes are steep, so there are terraces.'],
    [
      ['die Banane', 'the banana', 'die Bananen', 'Hier werden Bananen angebaut.', 'Bananas are grown here.'],
      ['der Weinberg', 'the vineyard', 'die Weinberge', 'Am Hang sehen Sie einen Weinberg.', 'You can see a vineyard on the slope.'],
      ['die Terrasse', 'the terrace', 'die Terrassen', 'Die Felder liegen auf Terrassen.', 'The fields are on terraces.'],
      ['anbauen', 'to grow / cultivate', '', 'Die Bauern bauen Obst an.', 'The farmers grow fruit.', ['kultivieren']],
      ['der Hang', 'the slope', 'die Hänge', 'Dieser Hang ist sehr steil.', 'This slope is very steep.']
    ],
    [
      ['Hier werden Bananen angebaut.', 'Bananas are grown here.', 'Passive: werden … angebaut.', ['Bananen werden hier angebaut.']],
      ['Die Hänge sind steil, deshalb gibt es Terrassen.', 'The slopes are steep, so there are terraces.', 'deshalb + gibt + es …', ['Die Hänge sind steil. Deshalb gibt es Terrassen.', 'Es gibt Terrassen, weil die Hänge steil sind.']]
    ],
    ['Explain the terraces', 'Warum gibt es hier so viele Terrassen?', 'Why are there so many terraces here?', 'Die Hänge sind steil, deshalb gibt es Terrassen.', 'The slopes are steep, so there are terraces.', 'Die Hänge sind steil, deshalb …', ['Weil die Hänge steil sind.', 'Es gibt Terrassen, weil die Hänge steil sind.', 'Die Hänge sind steil. Deshalb gibt es Terrassen.']]),

  lesson(16, 'west', 'Above the Atlantic', 'Describe Cabo Girão and reassure a nervous guest.', 'cabo', 'B1',
    ['Measurements without plural endings', 'After a number, measurement nouns such as Meter usually stay unchanged: 580 Meter. Say über dem Meer for above the sea.', 'Der Aussichtspunkt liegt etwa 580 Meter über dem Meer.', 'The viewpoint is about 580 metres above the sea.'],
    [
      ['die Steilklippe', 'the sheer cliff', 'die Steilklippen', 'Cabo Girão ist eine hohe Steilklippe.', 'Cabo Girão is a high sheer cliff.', ['die steile Klippe']],
      ['die Glasplattform', 'the glass platform', 'die Glasplattformen', 'Auf der Glasplattform können Sie nach unten schauen.', 'You can look down from the glass platform.'],
      ['die Höhe', 'the height / altitude', 'die Höhen', 'Die Höhe ist beeindruckend.', 'The height is impressive.'],
      ['die Höhenangst', 'the fear of heights', '', 'Haben Sie Höhenangst?', 'Are you afraid of heights?'],
      ['beeindruckend', 'impressive', '', 'Die Aussicht ist beeindruckend.', 'The view is impressive.', ['eindrucksvoll', 'imposant']]
    ],
    [
      ['Der Aussichtspunkt liegt etwa 580 Meter über dem Meer.', 'The viewpoint is about 580 metres above the sea.', 'liegt etwa … Meter über dem Meer', ['Der Aussichtspunkt liegt ungefähr 580 Meter über dem Meer.', 'Der Aussichtspunkt befindet sich etwa 580 Meter über dem Meer.']],
      ['Sie müssen nicht auf die Glasplattform gehen.', 'You do not have to walk onto the glass platform.', 'nicht müssen = not have to, not a prohibition.', ['Sie brauchen nicht auf die Glasplattform zu gehen.']]
    ],
    ['A guest is afraid of heights', 'Ich habe Höhenangst. Muss ich auf die Glasplattform?', 'I am afraid of heights. Do I have to go onto the glass platform?', 'Nein, Sie müssen nicht auf die Glasplattform gehen.', 'No, you do not have to walk onto the glass platform.', 'Nein, Sie müssen nicht … gehen.', ['Nein, Sie brauchen nicht auf die Glasplattform zu gehen.', 'Nein, das müssen Sie nicht.']]),

  lesson(17, 'east', 'Along the east coast', 'Use direction words and describe the coastline.', 'garajau', 'B1',
    ['Location and direction', 'Im Osten means in the east. Nach Osten means towards the east. Östlich von Funchal means east of Funchal.', 'Garajau liegt östlich von Funchal.', 'Garajau is east of Funchal.'],
    [
      ['die Küste', 'the coast', 'die Küsten', 'Wir fahren an der Küste entlang.', 'We drive along the coast.'],
      ['der Aussichtspunkt', 'the viewpoint', 'die Aussichtspunkte', 'Wir halten am Aussichtspunkt Pináculo.', 'We stop at the Pináculo viewpoint.'],
      ['östlich', 'eastern / easterly', '', 'Garajau liegt östlich von Funchal.', 'Garajau is east of Funchal.'],
      ['entlang', 'along', '', 'Wir fahren die Küste entlang.', 'We drive along the coast.'],
      ['der Atlantik', 'the Atlantic Ocean', '', 'Vor uns liegt der Atlantik.', 'The Atlantic lies before us.', ['der Atlantische Ozean']]
    ],
    [
      ['Garajau liegt östlich von Funchal.', 'Garajau is east of Funchal.', 'östlich von …', ['Garajau befindet sich östlich von Funchal.', 'Garajau ist östlich von Funchal.']],
      ['Wir fahren an der Küste entlang.', 'We drive along the coast.', 'an der Küste + entlang', ['Wir fahren die Küste entlang.']]
    ],
    ['Which direction?', 'Wo liegt Garajau?', 'Where is Garajau?', 'Garajau liegt östlich von Funchal.', 'Garajau is east of Funchal.', 'Garajau liegt … von Funchal.', ['Garajau ist östlich von Funchal.', 'Garajau befindet sich östlich von Funchal.']]),

  lesson(18, 'east', 'The Cristo Rei statue', 'Introduce a monument and its history.', 'garajau', 'B1',
    ['A date in the past passive', 'Wurde + past participle forms the past passive: Die Statue wurde errichtet. Add a year with or without im Jahr.', 'Die Statue wurde 1927 eingeweiht.', 'The statue was inaugurated in 1927.'],
    [
      ['die Statue', 'the statue', 'die Statuen', 'Die Statue blickt auf den Atlantik.', 'The statue looks out towards the Atlantic.'],
      ['das Denkmal', 'the monument', 'die Denkmäler', 'Dieses Denkmal heißt Cristo Rei.', 'This monument is called Cristo Rei.'],
      ['einweihen', 'to inaugurate', '', 'Die Statue wurde 1927 eingeweiht.', 'The statue was inaugurated in 1927.'],
      ['ausgebreitet', 'outstretched / spread out', '', 'Die Statue hat ausgebreitete Arme.', 'The statue has outstretched arms.', ['ausgestreckt']],
      ['blicken', 'to look / gaze', '', 'Von hier blicken wir auf das Meer.', 'From here we look out at the sea.', ['schauen']]
    ],
    [
      ['Die Statue wurde 1927 eingeweiht.', 'The statue was inaugurated in 1927.', 'wurde + year + eingeweiht', ['Die Statue wurde im Jahr 1927 eingeweiht.']],
      ['Die Statue hat ausgebreitete Arme.', 'The statue has outstretched arms.', 'ausgebreitete + plural noun', ['Die Arme der Statue sind ausgebreitet.']]
    ],
    ['When was it inaugurated?', 'Wann wurde die Statue eingeweiht?', 'When was the statue inaugurated?', 'Die Statue wurde 1927 eingeweiht.', 'The statue was inaugurated in 1927.', 'Die Statue wurde … eingeweiht.', ['Sie wurde 1927 eingeweiht.', 'Die Statue wurde im Jahr 1927 eingeweiht.', 'Sie wurde im Jahr 1927 eingeweiht.']]),

  lesson(19, 'east', 'A protected coastline', 'Describe nature without promising wildlife sightings.', 'garajau', 'B1',
    ['Possibility versus certainty', 'Vielleicht and manchmal keep a statement honest. Können can describe a possibility; it is not a guarantee. A good guide also says what is uncertain.', 'Vielleicht sehen wir heute Delfine.', 'Perhaps we will see dolphins today.'],
    [
      ['das Naturschutzgebiet', 'the nature reserve', 'die Naturschutzgebiete', 'Das Naturschutzgebiet bei Garajau schützt das Leben im Meer.', 'The nature reserve near Garajau protects marine life.'],
      ['schützen', 'to protect', '', 'Wir möchten die Natur schützen.', 'We want to protect nature.'],
      ['der Lebensraum', 'the habitat', 'die Lebensräume', 'Das Meer ist ein wichtiger Lebensraum.', 'The sea is an important habitat.', ['das Habitat']],
      ['beobachten', 'to observe / watch', '', 'Von hier können Sie die Boote beobachten.', 'From here you can watch the boats.'],
      ['vielleicht', 'perhaps / maybe', '', 'Vielleicht sehen wir ein Boot.', 'Perhaps we will see a boat.', ['möglicherweise', 'eventuell']]
    ],
    [
      ['Das Meer bei Garajau ist ein Schutzgebiet.', 'The sea near Garajau is a protected area.', 'Das Meer bei … ist ein Schutzgebiet.', ['Das Meer bei Garajau ist ein Naturschutzgebiet.', 'Das Meer bei Garajau ist ein Meeresschutzgebiet.']],
      ['Das kann ich leider nicht garantieren.', 'Unfortunately, I cannot guarantee that.', 'Das + kann + ich + leider + nicht + garantieren.', ['Leider kann ich das nicht garantieren.']]
    ],
    ['An uncertain sighting', 'Sehen wir heute bestimmt Delfine?', 'Will we definitely see dolphins today?', 'Das kann ich leider nicht garantieren.', 'Unfortunately, I cannot guarantee that.', 'Das kann ich leider nicht …', ['Leider kann ich das nicht garantieren.', 'Das kann ich nicht garantieren.']]),

  lesson(20, 'east', 'A good photo stop', 'Handle weather and offer to take a photo.', 'garajau', 'B1',
    ['If the weather changes', 'Wenn introduces a condition, and its verb goes last. If that clause comes first, the main clause starts with its verb.', 'Wenn es regnet, warten wir einen Moment.', 'If it rains, we wait a moment.'],
    [
      ['die Aussicht', 'the view', 'die Aussichten', 'Bei klarem Wetter ist die Aussicht besonders schön.', 'The view is especially beautiful in clear weather.'],
      ['die Wolke', 'the cloud', 'die Wolken', 'Die Wolken ziehen schnell vorbei.', 'The clouds pass by quickly.'],
      ['windig', 'windy', '', 'Hier oben kann es windig sein.', 'It can be windy up here.'],
      ['das Foto', 'the photo', 'die Fotos', 'Soll ich ein Foto von Ihnen machen?', 'Shall I take a photo of you?', ['das Bild']],
      ['der Schatten', 'the shade / shadow', 'die Schatten', 'Wir können im Schatten warten.', 'We can wait in the shade.']
    ],
    [
      ['Soll ich ein Foto von Ihnen machen?', 'Shall I take a photo of you?', 'Soll ich … machen?; von Ihnen = of you.', ['Möchten Sie, dass ich ein Foto von Ihnen mache?']],
      ['Wenn es regnet, warten wir einen Moment.', 'If it rains, we wait a moment.', 'Wenn … regnet, warten wir …', ['Wir warten einen Moment, wenn es regnet.']]
    ],
    ['Offer a photo', 'Wir hätten gern ein Foto zusammen.', 'We would like a photo together.', 'Soll ich ein Foto von Ihnen machen?', 'Shall I take a photo of you?', 'Soll ich ein Foto von Ihnen …?', ['Ich mache gern ein Foto von Ihnen.', 'Gern, ich mache ein Foto von Ihnen.', 'Gerne, ich mache ein Foto von Ihnen.']]),

  lesson(21, 'valley', 'Into the mountains', 'Explain bends, cool air and a steady pace.', 'valley', 'B1',
    ['Give a reason with weil', 'After weil, the conjugated verb comes last. Main clause: Es ist kurvig. Reason clause: weil es kurvig ist.', 'Ich fahre langsam, weil die Straße kurvig ist.', 'I drive slowly because the road is winding.'],
    [
      ['der Berg', 'the mountain', 'die Berge', 'Wir fahren in die Berge.', 'We are driving into the mountains.'],
      ['die Kurve', 'the bend / curve', 'die Kurven', 'Diese Straße hat viele Kurven.', 'This road has many bends.', ['die Biegung']],
      ['kurvig', 'winding / twisty', '', 'Die Bergstraße ist kurvig.', 'The mountain road is winding.'],
      ['kühler', 'cooler', '', 'In den Bergen kann es kühler sein.', 'It can be cooler in the mountains.'],
      ['die Jacke', 'the jacket', 'die Jacken', 'Nehmen Sie bitte eine Jacke mit.', 'Please bring a jacket.']
    ],
    [
      ['Ich fahre langsam, weil die Straße kurvig ist.', 'I drive slowly because the road is winding.', 'weil + subject + adjective + ist', ['Weil die Straße kurvig ist, fahre ich langsam.']],
      ['In den Bergen kann es kühler sein.', 'It can be cooler in the mountains.', 'In den Bergen + kann + es + kühler + sein.', ['Es kann in den Bergen kühler sein.']]
    ],
    ['Prepare for cooler air', 'Soll ich meine Jacke mitnehmen?', 'Should I bring my jacket?', 'Ja, in den Bergen kann es kühler sein.', 'Yes, it can be cooler in the mountains.', 'Ja, in den Bergen kann es … sein.', ['Ja, es kann in den Bergen kühler sein.', 'Ja, nehmen Sie bitte eine Jacke mit.']]),

  lesson(22, 'valley', 'The view from Eira', 'Describe the valley below the viewpoint.', 'valley', 'B1',
    ['A landscape in layers', 'Use unter uns, vor uns and in der Ferne to organize a description. These phrases help visitors connect what you say to what they see.', 'Unter uns liegt Curral das Freiras.', 'Curral das Freiras lies below us.'],
    [
      ['das Tal', 'the valley', 'die Täler', 'Das Dorf liegt in einem tiefen Tal.', 'The village is in a deep valley.'],
      ['der Gipfel', 'the summit / peak', 'die Gipfel', 'Die Gipfel sind manchmal in den Wolken.', 'The peaks are sometimes in the clouds.', ['die Bergspitze']],
      ['unter uns', 'below us', '', 'Unter uns liegt das Dorf.', 'The village lies below us.'],
      ['in der Ferne', 'in the distance', '', 'In der Ferne sehen Sie weitere Berge.', 'You can see more mountains in the distance.'],
      ['umgeben', 'surrounded', '', 'Das Dorf ist von Bergen umgeben.', 'The village is surrounded by mountains.']
    ],
    [
      ['Unter uns liegt Curral das Freiras.', 'Curral das Freiras lies below us.', 'Unter uns + liegt + place name.', ['Curral das Freiras liegt unter uns.']],
      ['Das Dorf ist von Bergen umgeben.', 'The village is surrounded by mountains.', 'ist von … umgeben', ['Von Bergen ist das Dorf umgeben.']]
    ],
    ['Identify the village', 'Wie heißt das Dorf dort unten?', 'What is the village down there called?', 'Das Dorf heißt Curral das Freiras.', 'The village is called Curral das Freiras.', 'Das Dorf heißt …', ['Es heißt Curral das Freiras.', 'Das ist Curral das Freiras.']]),

  lesson(23, 'valley', 'The story of the nuns', 'Tell a local story with careful wording.', 'valley', 'B1',
    ['Introduce a traditional account', 'Der Überlieferung nach means according to tradition. It is useful when telling a story rather than claiming that you witnessed or can prove every detail.', 'Der Überlieferung nach fanden Nonnen hier Zuflucht.', 'According to tradition, nuns found refuge here.'],
    [
      ['die Nonne', 'the nun', 'die Nonnen', 'Der Name des Ortes erinnert an Nonnen.', 'The town’s name recalls nuns.'],
      ['das Kloster', 'the convent / monastery', 'die Klöster', 'Die Nonnen kamen aus einem Kloster.', 'The nuns came from a convent.'],
      ['die Zuflucht', 'the refuge', '', 'Sie fanden im Tal Zuflucht.', 'They found refuge in the valley.'],
      ['sich verstecken', 'to hide oneself', '', 'Sie konnten sich im Tal verstecken.', 'They could hide in the valley.'],
      ['die Überlieferung', 'the tradition / handed-down account', 'die Überlieferungen', 'Der Überlieferung nach fanden sie hier Schutz.', 'According to tradition, they found shelter here.']
    ],
    [
      ['Der Überlieferung nach fanden Nonnen hier Zuflucht.', 'According to tradition, nuns found refuge here.', 'Der Überlieferung nach + fanden + Nonnen …', ['Der Überlieferung nach haben Nonnen hier Zuflucht gefunden.']],
      ['Das Tal war vom Meer aus nicht sichtbar.', 'The valley was not visible from the sea.', 'vom Meer aus = from the sea', ['Vom Meer aus war das Tal nicht sichtbar.']]
    ],
    ['Why the name?', 'Warum spricht man vom Tal der Nonnen?', 'Why do people speak of the Valley of the Nuns?', 'Der Überlieferung nach fanden Nonnen hier Zuflucht.', 'According to tradition, nuns found refuge here.', 'Der Überlieferung nach fanden … hier Zuflucht.', ['Der Überlieferung nach haben Nonnen hier Zuflucht gefunden.', 'Weil Nonnen hier der Überlieferung nach Zuflucht fanden.']]),

  lesson(24, 'valley', 'Chestnuts and local flavours', 'Describe a speciality and offer a choice.', 'valley', 'B1',
    ['What is it made from?', 'Use aus + dative to describe ingredients: aus Kastanien. With several ingredients, connect the last two with und.', 'Dieser Kuchen wird aus Kastanien gemacht.', 'This cake is made from chestnuts.'],
    [
      ['die Kastanie', 'the chestnut', 'die Kastanien', 'Kastanien sind eine Spezialität dieser Gegend.', 'Chestnuts are a speciality of this area.'],
      ['die Spezialität', 'the speciality', 'die Spezialitäten', 'Möchten Sie eine lokale Spezialität probieren?', 'Would you like to try a local speciality?'],
      ['der Kuchen', 'the cake', 'die Kuchen', 'Dieser Kuchen wird aus Kastanien gemacht.', 'This cake is made from chestnuts.'],
      ['die Zutat', 'the ingredient', 'die Zutaten', 'Fragen wir nach den Zutaten.', 'Let us ask about the ingredients.'],
      ['empfehlen', 'to recommend', '', 'Was können Sie empfehlen?', 'What can you recommend?']
    ],
    [
      ['Dieser Kuchen wird aus Kastanien gemacht.', 'This cake is made from chestnuts.', 'wird + aus Kastanien + gemacht', ['Dieser Kuchen wird mit Kastanien gemacht.', 'Man macht diesen Kuchen aus Kastanien.']],
      ['Möchten Sie eine lokale Spezialität probieren?', 'Would you like to try a local speciality?', 'Möchten Sie + object + probieren?', ['Möchten Sie eine regionale Spezialität probieren?']]
    ],
    ['Explain an ingredient', 'Woraus wird dieser Kuchen gemacht?', 'What is this cake made from?', 'Dieser Kuchen wird aus Kastanien gemacht.', 'This cake is made from chestnuts.', 'Dieser Kuchen wird aus … gemacht.', ['Er wird aus Kastanien gemacht.', 'Der Kuchen wird aus Kastanien gemacht.', 'Dieser Kuchen wird mit Kastanien gemacht.']]),

  lesson(25, 'guide', 'Adapt the plan', 'Offer alternatives without losing the thread.', 'palace', 'B1',
    ['Suggest rather than command', 'Wir könnten … means we could …. Put the main verb at the end. Lieber means rather or preferably and helps you ask about preferences.', 'Wir könnten stattdessen den Garten besuchen.', 'We could visit the garden instead.'],
    [
      ['die Alternative', 'the alternative', 'die Alternativen', 'Wir haben eine gute Alternative.', 'We have a good alternative.'],
      ['stattdessen', 'instead', '', 'Wir könnten stattdessen einen Spaziergang machen.', 'We could take a walk instead.'],
      ['lieber', 'rather / preferably', '', 'Möchten Sie lieber eine Pause machen?', 'Would you rather take a break?'],
      ['entscheiden', 'to decide', '', 'Sie können selbst entscheiden.', 'You can decide for yourself.'],
      ['geschlossen', 'closed', '', 'Wenn der Garten geschlossen ist, ändern wir den Plan.', 'If the garden is closed, we change the plan.']
    ],
    [
      ['Wir könnten stattdessen den Garten besuchen.', 'We could visit the garden instead.', 'Wir könnten + stattdessen + object + besuchen.', ['Stattdessen könnten wir den Garten besuchen.']],
      ['Möchten Sie lieber eine Pause machen?', 'Would you rather take a break?', 'Möchten Sie lieber … machen?', ['Würden Sie lieber eine Pause machen?']]
    ],
    ['The guests want a calmer option', 'Wir möchten lieber nicht mit dem Korbschlitten fahren.', 'We would rather not take the wicker toboggan.', 'Wir könnten stattdessen den Garten besuchen.', 'We could visit the garden instead.', 'Wir könnten stattdessen … besuchen.', ['Stattdessen könnten wir den Garten besuchen.', 'Dann könnten wir den Garten besuchen.']]),

  lesson(26, 'guide', 'Handle the unexpected', 'Respond honestly and offer a practical next step.', 'city', 'B1',
    ['A useful indirect question', 'After ob, put the verb at the end. Use ob for whether; use wenn for if in a condition. Ich prüfe, ob … = I will check whether …', 'Ich prüfe, ob der Eingang geöffnet ist.', 'I will check whether the entrance is open.'],
    [
      ['nachsehen', 'to check / look up', '', 'Ich sehe kurz nach.', 'I will quickly check.', ['nachschauen']],
      ['die Öffnungszeit', 'the opening time', 'die Öffnungszeiten', 'Ich prüfe die Öffnungszeiten.', 'I will check the opening times.'],
      ['die Verspätung', 'the delay', 'die Verspätungen', 'Wir haben eine kleine Verspätung.', 'We have a short delay.', ['die Verzögerung']],
      ['der Eingang', 'the entrance', 'die Eingänge', 'Der Eingang befindet sich dort.', 'The entrance is over there.'],
      ['Bescheid sagen', 'to let someone know', '', 'Ich sage Ihnen gleich Bescheid.', 'I will let you know in a moment.']
    ],
    [
      ['Das weiß ich nicht genau, aber ich sehe gern nach.', 'I do not know exactly, but I am happy to check.', 'aber keeps normal main-clause word order.', ['Das weiß ich nicht genau, aber ich sehe gerne nach.', 'Ich weiß das nicht genau, aber ich sehe gern nach.']],
      ['Ich prüfe, ob der Eingang geöffnet ist.', 'I will check whether the entrance is open.', 'ob + subject + geöffnet + ist', ['Ich sehe nach, ob der Eingang geöffnet ist.']]
    ],
    ['Do not guess an opening time', 'Ist der Garten morgen geöffnet?', 'Is the garden open tomorrow?', 'Das weiß ich nicht genau, aber ich sehe gern nach.', 'I do not know exactly, but I am happy to check.', 'Das weiß ich nicht genau, aber ich …', ['Das weiß ich nicht genau, aber ich sehe gerne nach.', 'Ich weiß das nicht genau, aber ich sehe gern nach.', 'Ich sehe gern nach, ob der Garten morgen geöffnet ist.']]),

  lesson(27, 'guide', 'Connect your story', 'Move naturally between sights and topics.', 'cabo', 'B1',
    ['Build a connected explanation', 'Zunächst, anschließend and zum Schluss give a story structure. Außerdem adds another point. Each can start a main clause with the verb immediately after it.', 'Anschließend fahren wir weiter nach Cabo Girão.', 'Afterwards we continue to Cabo Girão.'],
    [
      ['anschließend', 'subsequently / next', '', 'Anschließend fahren wir weiter.', 'Afterwards we continue.'],
      ['außerdem', 'in addition / furthermore', '', 'Außerdem können Sie hier Fotos machen.', 'You can also take photos here.'],
      ['zum Schluss', 'at the end / finally', '', 'Zum Schluss fahren wir zurück.', 'At the end we drive back.', ['abschließend']],
      ['die Landschaft', 'the landscape / scenery', 'die Landschaften', 'Die Landschaft verändert sich unterwegs.', 'The landscape changes along the way.'],
      ['unterwegs', 'on the way / en route', '', 'Unterwegs sehen Sie Bananen und Weinberge.', 'On the way you can see bananas and vineyards.']
    ],
    [
      ['Anschließend fahren wir weiter nach Cabo Girão.', 'Afterwards we continue to Cabo Girão.', 'Anschließend + fahren + wir + weiter …', ['Wir fahren anschließend weiter nach Cabo Girão.', 'Danach fahren wir weiter nach Cabo Girão.']],
      ['Unterwegs verändert sich die Landschaft.', 'The landscape changes on the way.', 'Unterwegs + verändert + sich + die Landschaft.', ['Die Landschaft verändert sich unterwegs.']]
    ],
    ['Link two tour stops', 'Und was machen wir nach Câmara de Lobos?', 'And what do we do after Câmara de Lobos?', 'Anschließend fahren wir weiter nach Cabo Girão.', 'Afterwards we continue to Cabo Girão.', 'Anschließend fahren wir weiter nach …', ['Danach fahren wir weiter nach Cabo Girão.', 'Wir fahren anschließend weiter nach Cabo Girão.']]),

  lesson(28, 'guide', 'Bring it all together', 'Finish a tour with confidence and warmth.', 'city', 'B1',
    ['Speak from adaptable building blocks', 'Combine a welcome, a clear plan, two facts and an invitation for questions. You do not need a memorized speech. Use the tour scripts as models and change them to fit the day.', 'Vielen Dank für Ihre Aufmerksamkeit!', 'Thank you very much for your attention!'],
    [
      ['die Aufmerksamkeit', 'the attention', '', 'Vielen Dank für Ihre Aufmerksamkeit.', 'Thank you very much for your attention.'],
      ['der Aufenthalt', 'the stay', 'die Aufenthalte', 'Ich wünsche Ihnen einen schönen Aufenthalt.', 'I wish you a pleasant stay.'],
      ['die Erinnerung', 'the memory', 'die Erinnerungen', 'Ich hoffe, Sie nehmen schöne Erinnerungen mit.', 'I hope you take home lovely memories.'],
      ['zurückfahren', 'to drive back', '', 'Wir fahren jetzt zum Hotel zurück.', 'We are driving back to the hotel now.'],
      ['sich bedanken', 'to say thank you / express thanks', '', 'Ich möchte mich bei Ihnen bedanken.', 'I would like to thank you.']
    ],
    [
      ['Ich wünsche Ihnen einen schönen Aufenthalt auf Madeira.', 'I wish you a pleasant stay on Madeira.', 'jemandem etwas wünschen → Ihnen + einen schönen Aufenthalt', ['Ich wünsche Ihnen einen angenehmen Aufenthalt auf Madeira.']],
      ['Vielen Dank für Ihre Aufmerksamkeit!', 'Thank you very much for your attention!', 'für + accusative → Ihre Aufmerksamkeit', ['Danke für Ihre Aufmerksamkeit!']]
    ],
    ['End the tour', 'Vielen Dank, das war eine schöne Tour!', 'Thank you very much, that was a lovely tour!', 'Sehr gern! Ich wünsche Ihnen einen schönen Aufenthalt auf Madeira.', 'My pleasure! I wish you a pleasant stay on Madeira.', 'Sehr gern! Ich wünsche Ihnen …', ['Sehr gerne! Ich wünsche Ihnen einen schönen Aufenthalt auf Madeira.', 'Gern geschehen! Ich wünsche Ihnen einen schönen Aufenthalt auf Madeira.', 'Gerne! Ich wünsche Ihnen einen schönen Aufenthalt auf Madeira.']]),

  // Additional island stories: preserve all existing lesson and card IDs.
  lesson(29, 'flavours', 'Poncha: the island in a glass', 'Explain the local drink and its ingredients.', 'camara', 'B1',
    ['Explain what something is made of', 'Use bestehen aus with the dative. Zum Beispiel introduces an example. Traditional poncha contains sugar cane spirit, honey and lemon juice; versions with orange or passion fruit also exist.', 'Poncha besteht aus Zuckerrohrschnaps, Honig und Zitronensaft.', 'Poncha consists of sugar cane spirit, honey and lemon juice.'],
    [
      ['der Zuckerrohrschnaps', 'the sugar cane spirit', '', 'Für Poncha verwendet man Zuckerrohrschnaps.', 'Sugar cane spirit is used for poncha.', ['der Zuckerrohrbrand']],
      ['der Honig', 'the honey', '', 'Der Honig macht das Getränk süß.', 'The honey makes the drink sweet.'],
      ['der Zitronensaft', 'the lemon juice', '', 'Traditionell kommt Zitronensaft dazu.', 'Traditionally, lemon juice is added.'],
      ['mischen', 'to mix', '', 'Man mischt die Zutaten mit einem Holzstab.', 'The ingredients are mixed with a wooden stick.', ['vermischen']],
      ['das Getränk', 'the drink / beverage', 'die Getränke', 'Poncha ist ein alkoholisches Getränk.', 'Poncha is an alcoholic drink.']
    ],
    [
      ['Poncha besteht aus Zuckerrohrschnaps, Honig und Zitronensaft.', 'Poncha consists of sugar cane spirit, honey and lemon juice.', 'bestehen aus + dative', ['Poncha wird aus Zuckerrohrschnaps, Honig und Zitronensaft gemacht.', 'Poncha enthält Zuckerrohrschnaps, Honig und Zitronensaft.']],
      ['Es gibt auch Poncha mit Passionsfrucht.', 'There is also poncha with passion fruit.', 'Es gibt auch … mit + dative', ['Poncha gibt es auch mit Passionsfrucht.', 'Es gibt auch Poncha mit Maracuja.']]
    ],
    ['What is poncha?', 'Was ist eigentlich Poncha?', 'What exactly is poncha?', 'Das ist ein traditionelles alkoholisches Getränk aus Madeira.', 'It is a traditional alcoholic drink from Madeira.', 'Das ist ein traditionelles … Getränk aus …', ['Poncha ist ein traditionelles alkoholisches Getränk aus Madeira.', 'Das ist ein traditionelles alkoholisches Getränk von Madeira.']]),

  lesson(30, 'flavours', 'Madeira wine: a voyage across the ocean', 'Tell how sea voyages helped shape the famous wine.', 'cabo', 'B1',
    ['Tell a discovery in the past', 'Als introduces a single event in the past and sends the verb to the end of its clause. In the main clause, bemerken and feststellen introduce what people discovered. Historically, barrels of wine sailed to warm regions and back; heat helped develop the characteristic flavour.', 'Als der Wein zurückkam, bemerkte man, dass er besser schmeckte.', 'When the wine returned, people noticed that it tasted better.'],
    [
      ['das Fass', 'the barrel / cask', 'die Fässer', 'Früher transportierte man Wein in Fässern.', 'Wine used to be transported in barrels.'],
      ['die Seereise', 'the sea voyage', 'die Seereisen', 'Der Wein machte eine lange Seereise.', 'The wine went on a long sea voyage.'],
      ['die Hitze', 'the heat', '', 'Die Hitze veränderte den Geschmack des Weins.', 'The heat changed the flavour of the wine.'],
      ['der Geschmack', 'the flavour / taste', 'die Geschmäcker', 'Der Wein entwickelte einen besonderen Geschmack.', 'The wine developed a distinctive flavour.'],
      ['reifen', 'to mature / age', '', 'Heute lässt man Madeirawein unter warmen Bedingungen reifen.', 'Today Madeira wine is aged in warm conditions.', ['altern']]
    ],
    [
      ['Früher brachte man Weinfässer auf Schiffen über den Atlantik.', 'In the past, wine barrels were carried across the Atlantic on ships.', 'Früher + brachte + man …', ['Früher transportierte man Weinfässer auf Schiffen über den Atlantik.']],
      ['Als der Wein zurückkam, bemerkte man, dass er besser schmeckte.', 'When the wine returned, people noticed that it tasted better.', 'Als … zurückkam, bemerkte man, dass … schmeckte.', ['Als der Wein zurückkam, stellte man fest, dass er besser schmeckte.']]
    ],
    ['Why is Madeira wine special?', 'Warum schmeckt Madeirawein so besonders?', 'Why does Madeira wine taste so distinctive?', 'Auf langen Seereisen veränderte die Hitze den Geschmack des Weins. Heute nutzt man Wärme bei der Reifung.', 'On long sea voyages, the heat changed the flavour of the wine. Today heat is used during ageing.', 'Auf langen Seereisen … die Hitze … Heute nutzt man …', ['Die Hitze veränderte auf langen Seereisen den Geschmack des Weins. Heute nutzt man Wärme bei der Reifung.']]),

  lesson(31, 'flavours', 'Espada: a fish from the deep sea', 'Distinguish black scabbardfish from swordfish and describe the dish.', 'market', 'B1',
    ['Describe food with the passive', 'Werden + past participle explains how food is caught or served. Espada preta is black scabbardfish, not swordfish. A classic version on Madeira is served with banana.', 'Der Fisch wird oft mit Banane serviert.', 'The fish is often served with banana.'],
    [
      ['der Schwarze Degenfisch', 'the black scabbardfish', 'die Schwarzen Degenfische', 'Der Schwarze Degenfisch lebt in der Tiefsee.', 'Black scabbardfish lives in the deep sea.', ['der schwarze Degenfisch', 'der Degenfisch']],
      ['die Tiefsee', 'the deep sea', '', 'Die Fischer fangen ihn in der Tiefsee.', 'The fishermen catch it in the deep sea.'],
      ['fangen', 'to catch', '', 'Die Fischer fangen den Fisch im Atlantik.', 'The fishermen catch the fish in the Atlantic.'],
      ['das Filet', 'the fillet', 'die Filets', 'Das Filet hat einen milden Geschmack.', 'The fillet has a mild flavour.'],
      ['servieren', 'to serve (food)', '', 'Man serviert den Fisch oft mit Banane.', 'The fish is often served with banana.']
    ],
    [
      ['Espada ist ein Schwarzer Degenfisch und kein Schwertfisch.', 'Espada is a black scabbardfish and not a swordfish.', 'ein … und kein …', ['Espada ist ein schwarzer Degenfisch, kein Schwertfisch.']],
      ['Der Fisch wird oft mit Banane serviert.', 'The fish is often served with banana.', 'wird + mit Banane + serviert', ['Man serviert den Fisch oft mit Banane.', 'Oft wird der Fisch mit Banane serviert.']]
    ],
    ['A question at the market', 'Was ist das für ein langer schwarzer Fisch?', 'What kind of long black fish is that?', 'Das ist der Schwarze Degenfisch. Er lebt in der Tiefsee.', 'That is the black scabbardfish. It lives in the deep sea.', 'Das ist der … Er lebt in der …', ['Das ist ein Schwarzer Degenfisch. Er lebt in der Tiefsee.']]),

  lesson(32, 'flavours', 'Espetada, bolo do caco and prego', 'Recommend classic meat dishes and the local bread.', 'city', 'B1',
    ['Explain how a dish is prepared', 'Use aus for ingredients and mit for accompaniments. Espetada is traditionally beef grilled on a laurel skewer. Bolo do caco is a round flatbread, often served with garlic butter; prego no bolo do caco is a steak sandwich in this bread.', 'Espetada ist gegrilltes Rindfleisch am Spieß.', 'Espetada is grilled beef on a skewer.'],
    [
      ['das Rindfleisch', 'the beef', '', 'Für Espetada nimmt man meistens Rindfleisch.', 'Espetada is usually made with beef.'],
      ['der Spieß', 'the skewer', 'die Spieße', 'Traditionell grillt man das Fleisch auf einem Lorbeerspieß.', 'Traditionally the meat is grilled on a laurel skewer.'],
      ['das Fladenbrot', 'the flatbread', 'die Fladenbrote', 'Bolo do caco ist ein rundes Fladenbrot.', 'Bolo do caco is a round flatbread.'],
      ['die Knoblauchbutter', 'the garlic butter', '', 'Dazu gibt es oft Brot mit Knoblauchbutter.', 'Bread with garlic butter is often served with it.'],
      ['das Steak', 'the steak', 'die Steaks', 'In einem Prego steckt ein dünnes Steak.', 'A prego contains a thin steak.']
    ],
    [
      ['Espetada ist gegrilltes Rindfleisch am Spieß.', 'Espetada is grilled beef on a skewer.', 'gegrilltes + neuter Rindfleisch', ['Espetada ist gegrilltes Rindfleisch auf einem Spieß.']],
      ['Bolo do caco ist ein Fladenbrot mit Knoblauchbutter.', 'Bolo do caco is a flatbread with garlic butter.', 'mit + Knoblauchbutter', ['Bolo do caco ist ein Fladenbrot, das man mit Knoblauchbutter isst.']]
    ],
    ['Lunch on the island', 'Was ist ein Prego no bolo do caco?', 'What is a prego no bolo do caco?', 'Das ist ein Steak-Sandwich im traditionellen Fladenbrot.', 'It is a steak sandwich in traditional flatbread.', 'Das ist ein … im traditionellen …', ['Das ist ein Sandwich mit Steak im traditionellen Fladenbrot.', 'Ein Prego ist ein Steak-Sandwich im traditionellen Fladenbrot.']]),

  lesson(33, 'environment', 'Four seasons in one day', 'Compare Madeira’s north, south, dry eastern tip and mountains.', 'valley', 'B1',
    ['Make comparisons with als and während', 'Use the comparative + als for direct comparisons and während for contrasting two places. The south is generally warmer and drier; the north gets more rain. The far eastern peninsula is relatively dry, while snow can fall on the highest peaks in winter.', 'Im Süden ist es meist wärmer und trockener als im Norden.', 'The south is usually warmer and drier than the north.'],
    [
      ['das Mikroklima', 'the microclimate', 'die Mikroklimata', 'Madeira hat viele verschiedene Mikroklimata.', 'Madeira has many different microclimates.', ['das Kleinklima']],
      ['feucht', 'humid / damp', '', 'Der Norden ist oft feucht.', 'The north is often humid.'],
      ['trocken', 'dry', '', 'Die Ostspitze ist relativ trocken.', 'The eastern tip is relatively dry.'],
      ['der Nebel', 'the fog', '', 'In den Bergen gibt es oft Nebel.', 'There is often fog in the mountains.'],
      ['der Schnee', 'the snow', '', 'Im Winter gibt es manchmal Schnee auf den höchsten Gipfeln.', 'In winter there is sometimes snow on the highest peaks.']
    ],
    [
      ['Im Süden ist es meist wärmer und trockener als im Norden.', 'The south is usually warmer and drier than the north.', 'wärmer und trockener als …', ['Im Süden ist es meistens wärmer und trockener als im Norden.']],
      ['Die Ostspitze ist trocken, während es im Norden häufiger regnet.', 'The eastern tip is dry, whereas it rains more often in the north.', 'während … regnet', ['Während es im Norden häufiger regnet, ist die Ostspitze trocken.']]
    ],
    ['Does it ever snow here?', 'Schneit es auf Madeira überhaupt?', 'Does it ever snow on Madeira?', 'Ja, auf den höchsten Gipfeln kann es im Winter schneien.', 'Yes, it can snow on the highest peaks in winter.', 'Ja, auf den höchsten … kann es …', ['Ja, im Winter kann es auf den höchsten Gipfeln schneien.']]),

  lesson(34, 'environment', 'An island of flowers and trees', 'Describe the diversity of vegetation and the island’s gardens.', 'botanical', 'B1',
    ['Explain origin with stammen aus', 'Stammen aus means to originate from; aus takes the dative. Contrast heimisch (native) and eingeführt (introduced). Madeira has endemic species as well as many plants brought from other regions, especially in gardens.', 'Viele Gartenpflanzen stammen aus anderen Teilen der Welt.', 'Many garden plants come from other parts of the world.'],
    [
      ['die Artenvielfalt', 'the diversity of species / biodiversity', '', 'Madeira hat eine große Artenvielfalt.', 'Madeira has great biodiversity.', ['die Biodiversität']],
      ['der Baum', 'the tree', 'die Bäume', 'Auf Madeira wachsen viele verschiedene Bäume.', 'Many different trees grow on Madeira.'],
      ['der Farn', 'the fern', 'die Farne', 'Farne wachsen besonders gut an feuchten Orten.', 'Ferns grow particularly well in damp places.'],
      ['eingeführt', 'introduced (from elsewhere)', '', 'Viele Zierpflanzen wurden eingeführt.', 'Many ornamental plants were introduced.'],
      ['endemisch', 'endemic', '', 'Manche Pflanzenarten sind auf Madeira endemisch.', 'Some plant species are endemic to Madeira.']
    ],
    [
      ['Viele Gartenpflanzen stammen aus anderen Teilen der Welt.', 'Many garden plants come from other parts of the world.', 'stammen aus + dative', ['Viele Gartenpflanzen kommen aus anderen Teilen der Welt.']],
      ['Manche Arten kommen nur auf Madeira vor.', 'Some species occur only on Madeira.', 'vorkommen → kommen … vor', ['Einige Arten kommen nur auf Madeira vor.', 'Manche Arten gibt es nur auf Madeira.']]
    ],
    ['Why so many plants?', 'Warum gibt es hier so viele verschiedene Pflanzen?', 'Why are there so many different plants here?', 'Das milde Klima und die unterschiedlichen Höhenlagen sorgen für eine große Vielfalt.', 'The mild climate and the different elevations create great diversity.', 'Das milde Klima und die unterschiedlichen … sorgen für …', ['Das milde Klima und die verschiedenen Höhenlagen sorgen für eine große Vielfalt.']]),

  lesson(35, 'environment', 'Laurisilva: the ancient laurel forest', 'Describe the protected forest, its loss and introduced trees.', 'botanical', 'B1',
    ['Contrast then and now', 'Use früher and heute to contrast past and present. Einst means once. Laurisilva once covered much of Madeira; today about one fifth of the island is covered by this forest. Land clearance and introduced trees, including eucalyptus in some areas, changed the vegetation. The remaining forest is a UNESCO World Heritage Site.', 'Heute bedeckt der Lorbeerwald noch etwa ein Fünftel der Insel.', 'Today the laurel forest still covers around one fifth of the island.'],
    [
      ['der Lorbeerwald', 'the laurel forest', 'die Lorbeerwälder', 'Die Laurisilva ist ein alter Lorbeerwald.', 'The Laurisilva is an ancient laurel forest.'],
      ['bedecken', 'to cover', '', 'Früher bedeckte der Wald große Teile der Insel.', 'The forest once covered large parts of the island.'],
      ['der Eukalyptus', 'the eucalyptus', 'die Eukalypten', 'Eukalyptus wurde aus anderen Regionen eingeführt.', 'Eucalyptus was introduced from other regions.'],
      ['verdrängen', 'to displace / crowd out', '', 'Eingeführte Arten können heimische Pflanzen verdrängen.', 'Introduced species can displace native plants.'],
      ['das Weltnaturerbe', 'the natural World Heritage', '', 'Die Laurisilva gehört seit 1999 zum UNESCO-Weltnaturerbe.', 'The Laurisilva has been part of UNESCO natural World Heritage since 1999.']
    ],
    [
      ['Früher bedeckte der Lorbeerwald große Teile der Insel.', 'The laurel forest once covered large parts of the island.', 'Früher + bedeckte + subject', ['Einst bedeckte der Lorbeerwald große Teile der Insel.']],
      ['Heute bedeckt der Lorbeerwald noch etwa ein Fünftel der Insel.', 'Today the laurel forest still covers around one fifth of the island.', 'noch etwa ein Fünftel', ['Heute bedeckt der Lorbeerwald noch rund zwanzig Prozent der Insel.', 'Heute bedeckt der Lorbeerwald noch etwa 20 Prozent der Insel.']]
    ],
    ['What is Laurisilva?', 'Was ist die Laurisilva?', 'What is the Laurisilva?', 'Das ist ein alter Lorbeerwald, der zum UNESCO-Weltnaturerbe gehört.', 'It is an ancient laurel forest that is part of UNESCO natural World Heritage.', 'Das ist ein alter …, der zum … gehört.', ['Die Laurisilva ist ein alter Lorbeerwald, der zum UNESCO-Weltnaturerbe gehört.']]),

  lesson(36, 'environment', 'Levadas: water and walking', 'Explain the irrigation channels and talk about exploring by rental car.', 'valley', 'B1',
    ['Explain a purpose with um … zu', 'Use um … zu + infinitive when explaining why something was built or why someone does something. Levadas carry water to agricultural areas, including from the wetter north to the drier south. Paths beside many channels are now popular walks.', 'Man baute die Levadas, um Felder zu bewässern.', 'The levadas were built to irrigate fields.'],
    [
      ['der Bewässerungskanal', 'the irrigation channel', 'die Bewässerungskanäle', 'Eine Levada ist ein Bewässerungskanal.', 'A levada is an irrigation channel.', ['der Bewässerungsgraben']],
      ['bewässern', 'to irrigate', '', 'Das Wasser dient dazu, die Felder zu bewässern.', 'The water is used to irrigate the fields.'],
      ['der Wanderweg', 'the hiking trail', 'die Wanderwege', 'Neben vielen Levadas verlaufen Wanderwege.', 'Hiking trails run alongside many levadas.'],
      ['der Mietwagen', 'the rental car', 'die Mietwagen', 'Viele Gäste erkunden die Insel mit einem Mietwagen.', 'Many visitors explore the island in a rental car.', ['das Mietauto']],
      ['wandern', 'to hike', '', 'Viele Touristen kommen nach Madeira, um zu wandern.', 'Many tourists come to Madeira to hike.']
    ],
    [
      ['Viele Levadas leiten Wasser vom feuchten Norden in den trockeneren Süden.', 'Many levadas carry water from the wet north to the drier south.', 'vom … Norden in den … Süden', ['Viele Levadas führen Wasser vom feuchten Norden in den trockeneren Süden.']],
      ['Viele Urlauber mieten ein Auto, um die Insel zu erkunden.', 'Many holidaymakers rent a car to explore the island.', 'um die Insel zu erkunden', ['Viele Touristen mieten ein Auto, um die Insel zu erkunden.']]
    ],
    ['A hike tomorrow', 'Wofür wurden die Levadas gebaut?', 'What were the levadas built for?', 'Man baute sie, um die Felder zu bewässern. Heute sind viele auch beliebte Wanderwege.', 'They were built to irrigate fields. Today many are also popular hiking trails.', 'Man baute sie, um … Heute sind viele …', ['Sie wurden gebaut, um die Felder zu bewässern. Heute sind viele auch beliebte Wanderwege.']]),

  lesson(37, 'heritage', 'Zarco, settlement and the sugar trade', 'Tell the story of Portuguese settlement and Madeira’s early economy.', 'city', 'B1',
    ['Tell island history with the simple past', 'Use the simple past to tell a compact historical story: erreichten, begann, wurde. Portuguese navigators João Gonçalves Zarco and Tristão Vaz Teixeira reached Madeira in 1419; organized settlement began in the 1420s. Sugar production later became a major source of wealth and relied in part on enslaved labour.', 'Im 15. Jahrhundert begann die portugiesische Besiedlung.', 'Portuguese settlement began in the 15th century.'],
    [
      ['der Seefahrer', 'the navigator / seafarer', 'die Seefahrer', 'Zarco war ein portugiesischer Seefahrer.', 'Zarco was a Portuguese navigator.'],
      ['die Besiedlung', 'the settlement (process)', '', 'Die portugiesische Besiedlung begann im 15. Jahrhundert.', 'Portuguese settlement began in the 15th century.'],
      ['das Zuckerrohr', 'the sugar cane', '', 'Auf Madeira wurde viel Zuckerrohr angebaut.', 'A lot of sugar cane was grown on Madeira.'],
      ['der Handel', 'the trade / commerce', '', 'Der Handel mit Zucker brachte der Insel Wohlstand.', 'The sugar trade brought prosperity to the island.'],
      ['die Zuckerproduktion', 'the sugar production', '', 'Die Zuckerproduktion war für Madeira sehr wichtig.', 'Sugar production was very important to Madeira.']
    ],
    [
      ['Zarco und Tristão Vaz Teixeira erreichten Madeira im Jahr 1419.', 'Zarco and Tristão Vaz Teixeira reached Madeira in 1419.', 'erreichten + Madeira + im Jahr …', ['Im Jahr 1419 erreichten Zarco und Tristão Vaz Teixeira Madeira.', 'Zarco und Tristao Vaz Teixeira erreichten Madeira 1419.']],
      ['Der Zuckerhandel brachte der Insel Wohlstand.', 'The sugar trade brought prosperity to the island.', 'brachte + der Insel + Wohlstand', ['Der Handel mit Zucker brachte der Insel Wohlstand.']]
    ],
    ['Who was Zarco?', 'Wer war João Gonçalves Zarco?', 'Who was João Gonçalves Zarco?', 'Er war ein portugiesischer Seefahrer und spielte eine wichtige Rolle bei der Besiedlung Madeiras.', 'He was a Portuguese navigator and played an important role in the settlement of Madeira.', 'Er war ein portugiesischer … und spielte …', ['Zarco war ein portugiesischer Seefahrer und spielte eine wichtige Rolle bei der Besiedlung Madeiras.']]),

  lesson(38, 'heritage', 'Pirates and the forts of Funchal', 'Explain the city’s historical coastal defences.', 'market', 'B1',
    ['Explain cause and purpose', 'Use deshalb for a result (verb second), or um … zu for a purpose. Funchal suffered corsair raids; coastal forts were built to protect the city and its harbour. Fortaleza de São Tiago dates from the early 17th century.', 'Die Festung wurde gebaut, um die Stadt zu schützen.', 'The fortress was built to protect the city.'],
    [
      ['der Pirat', 'the pirate', 'die Piraten', 'Früher bedrohten Piraten und Korsaren die Insel.', 'Pirates and corsairs once threatened the island.'],
      ['der Angriff', 'the attack', 'die Angriffe', 'Die Stadt musste sich vor Angriffen schützen.', 'The city had to protect itself against attacks.'],
      ['die Festung', 'the fortress / fort', 'die Festungen', 'In der Altstadt steht die Festung São Tiago.', 'The São Tiago fortress stands in the old town.', ['das Fort']],
      ['verteidigen', 'to defend', '', 'Die Festungen sollten den Hafen verteidigen.', 'The forts were intended to defend the harbour.'],
      ['errichten', 'to erect / build', '', 'Man errichtete mehrere Festungen an der Küste.', 'Several forts were built along the coast.', ['erbauen']]
    ],
    [
      ['Funchal wurde früher von Korsaren angegriffen.', 'Funchal was attacked by corsairs in the past.', 'wurde + von … + angegriffen', ['Früher wurde Funchal von Korsaren angegriffen.']],
      ['Die Festung wurde gebaut, um die Stadt zu schützen.', 'The fortress was built to protect the city.', 'wurde gebaut, um … zu schützen', ['Man baute die Festung, um die Stadt zu schützen.']]
    ],
    ['The yellow fort', 'Warum gibt es hier eine Festung?', 'Why is there a fortress here?', 'Sie sollte Funchal und den Hafen vor Angriffen schützen.', 'It was intended to protect Funchal and the harbour against attacks.', 'Sie sollte … vor Angriffen …', ['Die Festung sollte Funchal und den Hafen vor Angriffen schützen.']]),

  lesson(39, 'heritage', 'From winding roads to modern tunnels', 'Describe Madeira’s development, EU support and growing tourism.', 'valley', 'B1',
    ['Connect changes with seit and dadurch', 'Seit describes a starting point that remains relevant today. Portugal joined the European Communities in 1986. European funding helped Madeira improve infrastructure; tunnels and faster roads shortened journeys. Tourism had existed long before then, and improved access supported its growth.', 'Seit dem Beitritt Portugals zur Europäischen Gemeinschaft hat sich viel verändert.', 'A lot has changed since Portugal joined the European Community.'],
    [
      ['die Armut', 'the poverty', '', 'Früher lebten viele Menschen auf Madeira in Armut.', 'In the past, many people on Madeira lived in poverty.'],
      ['der Beitritt', 'the accession / joining', 'die Beitritte', 'Der Beitritt Portugals erfolgte 1986.', 'Portugal joined in 1986.'],
      ['die Infrastruktur', 'the infrastructure', '', 'Die Infrastruktur wurde modernisiert.', 'The infrastructure was modernised.'],
      ['der Tunnel', 'the tunnel', 'die Tunnel', 'Viele Tunnel verkürzen heute die Fahrzeiten.', 'Many tunnels now shorten journey times.'],
      ['der Tourismus', 'the tourism', '', 'Der Tourismus ist ein wichtiger Wirtschaftszweig.', 'Tourism is an important economic sector.']
    ],
    [
      ['Portugal trat 1986 der Europäischen Gemeinschaft bei.', 'Portugal joined the European Community in 1986.', 'beitreten + dative → trat … bei', ['1986 trat Portugal der Europäischen Gemeinschaft bei.']],
      ['Mit EU-Fördermitteln wurden neue Straßen und Tunnel gebaut.', 'New roads and tunnels were built with EU funding.', 'Mit EU-Fördermitteln + wurden … gebaut', ['Neue Straßen und Tunnel wurden mit EU-Fördermitteln gebaut.']]
    ],
    ['How the island changed', 'War es früher genauso einfach, über die Insel zu fahren?', 'Was it as easy to drive around the island in the past?', 'Nein, früher dauerte die Fahrt viel länger. Durch die neuen Tunnel kommt man heute schneller ans Ziel.', 'No, the journey used to take much longer. Thanks to the new tunnels, you can get to your destination faster today.', 'Nein, früher dauerte … Durch … kommt man …', ['Nein, früher dauerten die Fahrten viel länger. Durch die neuen Tunnel kommt man heute schneller ans Ziel.']]),

  lesson(40, 'heritage', 'The Atlantic and Madeira’s beaches', 'Describe warm Atlantic water, volcanic cliffs and imported sand.', 'garajau', 'B1',
    ['Contrast landscapes with statt and im Vergleich', 'Use im Vergleich zu to compare locations; statt contrasts alternatives. Madeira’s sea is often warmer than off western mainland Portugal, especially in winter. Rocky coasts dominate, with some dark volcanic sand beaches. Machico and Calheta have artificial golden sand beaches using sand imported from Morocco.', 'Auf Madeira gibt es mehr Felsenküsten als lange Sandstrände.', 'Madeira has more rocky coastline than long sandy beaches.'],
    [
      ['die Wassertemperatur', 'the water temperature', 'die Wassertemperaturen', 'Die Wassertemperatur ist hier oft höher als vor der portugiesischen Westküste.', 'The water temperature here is often higher than off Portugal’s west coast.'],
      ['die Felsenküste', 'the rocky coast', 'die Felsenküsten', 'Die Felsenküste ist sehr beeindruckend.', 'The rocky coast is very impressive.'],
      ['der Sandstrand', 'the sandy beach', 'die Sandstrände', 'Es gibt nur wenige lange Sandstrände auf Madeira.', 'There are only a few long sandy beaches on Madeira.'],
      ['der Kieselstein', 'the pebble', 'die Kieselsteine', 'Viele Strände bestehen aus Kieselsteinen.', 'Many beaches consist of pebbles.'],
      ['der Vulkansand', 'the volcanic sand', '', 'Einige Strände haben dunklen Vulkansand.', 'Some beaches have dark volcanic sand.', ['der vulkanische Sand']]
    ],
    [
      ['Das Meer ist hier oft wärmer als vor der Westküste des portugiesischen Festlands.', 'The sea here is often warmer than off the west coast of mainland Portugal.', 'oft wärmer als vor der Westküste …', ['Hier ist das Meer oft wärmer als vor der Westküste des portugiesischen Festlands.']],
      ['In Machico und Calheta wurde heller Sand aus Marokko aufgeschüttet.', 'In Machico and Calheta, light-coloured sand from Morocco was brought in to create beaches.', 'wurde … aufgeschüttet', ['Für die Strände in Machico und Calheta wurde heller Sand aus Marokko importiert.']]
    ],
    ['Where are the sandy beaches?', 'Warum gibt es auf Madeira so wenige helle Sandstrände?', 'Why are there so few light-coloured sandy beaches on Madeira?', 'Die Insel ist vulkanischen Ursprungs. Hier gibt es vor allem Felsen, Kieselsteine und manchmal schwarzen Sand.', 'The island is volcanic in origin. Here there are mainly rocks, pebbles and sometimes black sand.', 'Die Insel ist vulkanischen Ursprungs. Hier gibt es vor allem …', ['Die Insel ist vulkanischen Ursprungs. Es gibt hier vor allem Felsen, Kieselsteine und manchmal schwarzen Sand.']])
];

// Reviewed alternatives preserve the information in each English prompt.
// They intentionally do not attempt to judge arbitrary free-form German.
const phraseVariants = {
  'lesson-01-p2': ['Ich heiße Petr und ich bin heute Ihr Reiseleiter.', 'Ich bin Petr, Ihr Reiseleiter für heute.', 'Mein Name ist Petr, und heute bin ich Ihr Reiseleiter.'],
  'lesson-02-p1': ['Steigen Sie vorsichtig ein, bitte.'],
  'lesson-03-p1': ['Als Erstes fahren wir durch die Altstadt.', 'Zuerst werden wir durch die Altstadt fahren.'],
  'lesson-03-p2': ['Am Eingang treffen wir uns wieder.', 'Wir werden uns am Eingang wieder treffen.'],
  'lesson-04-p1': ['Würden Sie das bitte wiederholen?', 'Bitte könnten Sie das wiederholen?'],
  'lesson-04-p2': ['Falls Sie Fragen haben, fragen Sie mich gern.', 'Wenn Sie Fragen haben, können Sie mich gerne fragen.', 'Bei Fragen können Sie mich gern fragen.'],
  'lesson-05-p1': ['Wir befinden uns jetzt in der Altstadt.', 'Jetzt befinden wir uns in der Altstadt.'],
  'lesson-05-p2': ['Passen Sie bitte auf das Kopfsteinpflaster auf.', 'Bitte passen Sie auf das Kopfsteinpflaster auf.'],
  'lesson-06-p1': ['Auf der linken Seite können Sie die Kirche sehen.', 'Links sehen Sie die Kirche.', 'Links können Sie die Kirche sehen.'],
  'lesson-06-p2': ['Die Kathedrale liegt in Funchals Zentrum.', 'Im Zentrum von Funchal liegt die Kathedrale.', 'Die Kathedrale liegt im Stadtzentrum von Funchal.'],
  'lesson-07-p1': ['Die Türen sind von Künstlern bemalt worden.', 'Die Türen wurden von Künstlerinnen und Künstlern bemalt.'],
  'lesson-07-p2': ['Hier verwandelt sich die Straße in eine Galerie.', 'Die Straße verwandelt sich hier in eine Galerie.'],
  'lesson-08-p1': ['Fragen Sie bitte zunächst nach dem Preis.', 'Bitte fragen Sie erst nach dem Preis.', 'Bitte fragen Sie zuerst, wie viel es kostet.'],
  'lesson-08-p2': ['1940 wurde der Markt eröffnet.', 'Im Jahr 1940 wurde der Markt eröffnet.'],
  'lesson-09-p1': ['Wir fahren nun nach Monte hinauf.', 'Nun fahren wir nach Monte hinauf.', 'Wir fahren jetzt nach Monte hoch.'],
  'lesson-09-p2': ['Von hier können Sie Funchal sehen.', 'Sie können Funchal von hier aus sehen.', 'Von hier aus sehen Sie Funchal.'],
  'lesson-10-p1': ['Ich werde am Ende der Fahrt auf Sie warten.', 'Ich warte auf Sie am Ende der Fahrt.', 'Am Ende der Fahrt werde ich auf Sie warten.'],
  'lesson-10-p2': ['Die Korbschlitten fahren bergab von Monte.', 'Die Korbschlitten fahren von Monte aus bergab.'],
  'lesson-11-p1': ['Hier wachsen Pflanzen aus unterschiedlichen Ländern.', 'Hier wachsen Pflanzen, die aus verschiedenen Ländern stammen.'],
  'lesson-11-p2': ['Wir machen hier Halt, um den Garten zu besuchen.', 'Wir stoppen hier, um den Garten zu besuchen.'],
  'lesson-12-p1': ['In Ihrem eigenen Tempo können Sie den Garten erkunden.'],
  'lesson-13-p1': ['Im Hafen liegen farbenfrohe Fischerboote.', 'Bunte Fischerboote befinden sich im Hafen.'],
  'lesson-13-p2': ['Für seine Fischerboote ist Câmara de Lobos bekannt.'],
  'lesson-14-p1': ['Winston Churchill hat hier 1950 gemalt.', 'Winston Churchill malte 1950 hier.', '1950 malte Winston Churchill hier.', 'Im Jahr 1950 hat Winston Churchill hier gemalt.'],
  'lesson-14-p2': ['Eine kurze Geschichte werde ich Ihnen erzählen.'],
  'lesson-15-p1': ['Man baut hier Bananen an.', 'Hier baut man Bananen an.'],
  'lesson-15-p2': ['Die Hänge sind steil, deswegen gibt es Terrassen.', 'Weil die Hänge steil sind, gibt es Terrassen.', 'Die Hänge sind steil, daher gibt es Terrassen.'],
  'lesson-16-p1': ['Der Aussichtspunkt liegt circa 580 Meter über dem Meer.', 'Der Aussichtspunkt ist ungefähr 580 Meter über dem Meer.', 'Der Aussichtspunkt befindet sich ungefähr 580 Meter über dem Meer.', 'Der Aussichtspunkt liegt rund 580 Meter über dem Meer.', 'Der Aussichtspunkt liegt etwa 580 Meter über dem Meeresspiegel.'],
  'lesson-16-p2': ['Es ist nicht nötig, auf die Glasplattform zu gehen.', 'Sie müssen die Glasplattform nicht betreten.'],
  'lesson-17-p1': ['Östlich von Funchal liegt Garajau.'],
  'lesson-17-p2': ['Wir fahren entlang der Küste.', 'An der Küste entlang fahren wir.'],
  'lesson-18-p1': ['1927 wurde die Statue eingeweiht.', 'Im Jahr 1927 wurde die Statue eingeweiht.', 'Die Statue ist 1927 eingeweiht worden.'],
  'lesson-18-p2': ['Die Statue hält die Arme ausgebreitet.'],
  'lesson-19-p1': ['Das Meer in der Nähe von Garajau ist ein Schutzgebiet.', 'Das Meer vor Garajau ist ein Schutzgebiet.'],
  'lesson-19-p2': ['Ich kann das leider nicht garantieren.', 'Ich kann Ihnen das leider nicht garantieren.'],
  'lesson-20-p1': ['Soll ich Sie fotografieren?', 'Soll ich ein Bild von Ihnen machen?'],
  'lesson-20-p2': ['Falls es regnet, warten wir einen Moment.', 'Wenn es regnet, warten wir einen Augenblick.', 'Wenn es regnet, warten wir kurz.'],
  'lesson-21-p1': ['Ich fahre langsam, da die Straße kurvig ist.', 'Ich fahre langsam, weil die Straße viele Kurven hat.'],
  'lesson-21-p2': ['Es kann kühler in den Bergen sein.'],
  'lesson-22-p1': ['Unterhalb von uns liegt Curral das Freiras.', 'Curral das Freiras liegt unterhalb von uns.'],
  'lesson-22-p2': ['Berge umgeben das Dorf.', 'Das Dorf wird von Bergen umgeben.'],
  'lesson-23-p1': ['Nach der Überlieferung fanden Nonnen hier Zuflucht.', 'Der Überlieferung nach fanden hier Nonnen Zuflucht.', 'Der Überlieferung zufolge fanden Nonnen hier Zuflucht.'],
  'lesson-23-p2': ['Vom Meer konnte man das Tal nicht sehen.', 'Das Tal konnte man vom Meer aus nicht sehen.', 'Das Tal war vom Meer aus nicht zu sehen.'],
  'lesson-24-p1': ['Dieser Kuchen wird aus Kastanien hergestellt.', 'Dieser Kuchen ist aus Kastanien gemacht.', 'Diesen Kuchen macht man aus Kastanien.'],
  'lesson-24-p2': ['Würden Sie gern eine lokale Spezialität probieren?', 'Möchten Sie eine Spezialität aus der Region probieren?', 'Möchten Sie eine örtliche Spezialität probieren?'],
  'lesson-25-p1': ['Wir könnten den Garten stattdessen besuchen.', 'Wir könnten als Alternative den Garten besuchen.'],
  'lesson-25-p2': ['Wollen Sie lieber eine Pause machen?', 'Würden Sie lieber eine Pause einlegen?'],
  'lesson-26-p1': ['Ich weiß das nicht genau, aber ich schaue gern nach.', 'Das weiß ich nicht genau, aber ich schaue gern nach.', 'Ich weiß es nicht genau, aber ich sehe gern nach.'],
  'lesson-26-p2': ['Ich schaue nach, ob der Eingang geöffnet ist.', 'Ich werde prüfen, ob der Eingang geöffnet ist.', 'Ich überprüfe, ob der Eingang offen ist.', 'Ich prüfe, ob der Eingang offen ist.'],
  'lesson-27-p1': ['Danach fahren wir nach Cabo Girão weiter.', 'Anschließend geht es weiter nach Cabo Girão.', 'Wir fahren danach weiter nach Cabo Girão.'],
  'lesson-27-p2': ['Die Landschaft ändert sich unterwegs.', 'Unterwegs ändert sich die Landschaft.', 'Auf dem Weg verändert sich die Landschaft.'],
  'lesson-28-p1': ['Einen schönen Aufenthalt auf Madeira wünsche ich Ihnen.'],
  'lesson-28-p2': ['Herzlichen Dank für Ihre Aufmerksamkeit!', 'Ich danke Ihnen für Ihre Aufmerksamkeit.']
};

const dialogueVariants = {
  'lesson-01': ['Ja, ich bin Ihr Reiseleiter. Ich heiße Petr. Herzlich willkommen!', 'Ja, ich heiße Petr. Willkommen!'],
  'lesson-02': ['Ja, Sie können hier einsteigen. Bitte seien Sie vorsichtig.'],
  'lesson-03': ['Wir treffen uns nach der Pause am Eingang.', 'Nach der Pause treffen wir uns am Eingang.'],
  'lesson-04': ['Würden Sie bitte langsamer sprechen?', 'Bitte sprechen Sie etwas langsamer.'],
  'lesson-05': ['Das ist die Altstadt. Sie wird auch Zona Velha genannt.', 'Dieses Viertel ist die Altstadt und heißt Zona Velha.'],
  'lesson-06': ['Das Gebäude ist die Kathedrale von Funchal.', 'Das ist die Kathedrale in Funchal.'],
  'lesson-07': ['Weil Künstler die Türen bemalt haben.', 'Künstlerinnen und Künstler haben die Türen bemalt.'],
  'lesson-08': ['Fragen Sie einfach: Wie viel kostet das?', 'Sagen Sie: Wie viel kostet das?'],
  'lesson-09': ['Ja, wir fahren jetzt nach Monte hoch.'],
  'lesson-10': ['Ich werde am Ende der Fahrt auf Sie warten.', 'Ich warte auf Sie am Ende der Fahrt.'],
  'lesson-11': ['Sie sehen Pflanzen aus verschiedenen Ländern.', 'Hier wachsen Pflanzen aus unterschiedlichen Ländern.'],
  'lesson-12': ['Nein, Sie können den Garten in Ihrem eigenen Tempo erkunden.', 'Nein, Sie können den Garten selbst erkunden.'],
  'lesson-13': ['Es sind traditionelle Fischerboote.', 'Das sind traditionelle Boote zum Fischen.'],
  'lesson-14': ['Winston Churchill hat hier 1950 gemalt.', 'Winston Churchill malte 1950 hier.', 'Winston Churchill hat im Jahr 1950 hier gemalt.'],
  'lesson-15': ['Die Hänge sind steil, deswegen gibt es Terrassen.', 'Weil die Hänge hier steil sind.', 'Da die Hänge steil sind.'],
  'lesson-16': ['Nein, Sie müssen die Glasplattform nicht betreten.', 'Nein, es ist nicht nötig, auf die Glasplattform zu gehen.'],
  'lesson-17': ['Östlich von Funchal liegt Garajau.'],
  'lesson-18': ['1927 wurde die Statue eingeweiht.', 'Die Statue ist 1927 eingeweiht worden.'],
  'lesson-19': ['Ich kann das leider nicht garantieren.', 'Leider kann ich Ihnen das nicht garantieren.'],
  'lesson-20': ['Soll ich Sie fotografieren?', 'Ich mache gerne ein Foto von Ihnen.', 'Soll ich ein Bild von Ihnen machen?'],
  'lesson-21': ['Ja, in den Bergen ist es oft kühler.', 'Ja, nehmen Sie Ihre Jacke mit. In den Bergen kann es kühler sein.'],
  'lesson-22': ['Dieses Dorf heißt Curral das Freiras.', 'Das Dorf dort unten heißt Curral das Freiras.'],
  'lesson-23': ['Nach der Überlieferung fanden Nonnen hier Zuflucht.', 'Der Überlieferung zufolge fanden hier Nonnen Zuflucht.'],
  'lesson-24': ['Dieser Kuchen wird aus Kastanien hergestellt.', 'Er wird aus Kastanien hergestellt.', 'Aus Kastanien.'],
  'lesson-25': ['Wir könnten als Alternative den Garten besuchen.', 'Dann könnten wir stattdessen den Garten besuchen.'],
  'lesson-26': ['Das weiß ich nicht genau, aber ich schaue gern nach.', 'Ich weiß das nicht genau, aber ich schaue gern nach.', 'Ich prüfe gern, ob der Garten morgen geöffnet ist.'],
  'lesson-27': ['Danach fahren wir nach Cabo Girão weiter.', 'Anschließend geht es weiter nach Cabo Girão.'],
  'lesson-28': ['Gern geschehen! Ich wünsche Ihnen noch einen schönen Aufenthalt auf Madeira.', 'Sehr gern! Ich wünsche Ihnen einen angenehmen Aufenthalt auf Madeira.']
};

function acceptedVariants(canonical, existing, extra = []) {
  const result = new Set([canonical, ...existing, ...extra]);
  // These substitutions change spelling or register, never grammar or facts.
  const transforms = [
    text => text.replace(/\bgern\b/g, 'gerne'),
    text => text.replace(/Câmara/g, 'Camara').replace(/Girão/g, 'Girao').replace(/Pináculo/g, 'Pinaculo'),
    text => text.replace(/\b580\b/g, 'fünfhundertachtzig').replace(/\b1927\b/g, 'neunzehnhundertsiebenundzwanzig').replace(/\b1940\b/g, 'neunzehnhundertvierzig').replace(/\b1950\b/g, 'neunzehnhundertfünfzig')
  ];
  for (const transform of transforms) for (const text of [...result]) result.add(transform(text));
  result.delete(canonical);
  return [...result];
}

for (const item of lessons) {
  for (const word of item.words) word.alternatives = acceptedVariants(word.de, word.alternatives);
  for (const phrase of item.phrases) phrase.alternatives = acceptedVariants(phrase.de, phrase.alternatives, phraseVariants[phrase.id]);
  item.dialogue.alternatives = acceptedVariants(item.dialogue.reply, item.dialogue.alternatives, dialogueVariants[item.id]);
}

const unitSpecs = [
  ['welcome', 'Ready to welcome', 'Reactivate your German with your first passengers.', '#23775b', 'wave'],
  ['city', 'The heart of Funchal', 'Old streets, painted doors and market conversations.', '#bd6949', 'city'],
  ['monte', 'Up to Monte', 'Toboggans, gardens and looking after your guests.', '#668444', 'leaf'],
  ['west', 'Along the west coast', 'Fishing stories, vineyards and the Cabo Girão skywalk.', '#397b98', 'boat'],
  ['east', 'Out towards Garajau', 'Coastal views, Cristo Rei and a little uncertainty.', '#4f78a0', 'compass'],
  ['valley', 'Into the mountains', 'Eira do Serrado, the nuns’ valley and local flavours.', '#7c659c', 'mountain'],
  ['guide', 'Make it your tour', 'Adapt, explain and connect a complete B1 tour.', '#a57929', 'flag'],
  ['flavours', 'Flavours of Madeira', 'Poncha, wine, fish and local food.', '#b16d43', 'boat'],
  ['environment', 'Nature, weather and levadas', 'Microclimates, plants, laurel forest and walking.', '#4d825f', 'leaf'],
  ['heritage', 'History and the Atlantic', 'Settlement, forts, modern Madeira and the coast.', '#527996', 'globe']
];

const extraGuidingNotes = {
  camara: [
    { de: 'Poncha ist ein traditionelles alkoholisches Getränk. Sie besteht meist aus Zuckerrohrschnaps, Honig und Zitronensaft. Man mischt die Zutaten mit einem Holzstab, dem Mexelhote.', en: 'Poncha is a traditional alcoholic drink. It usually consists of sugar cane spirit, honey and lemon juice. The ingredients are mixed with a wooden stick called a mexelhote.' },
    { de: 'Es gibt auch Varianten mit Orange oder Passionsfrucht. Der Überlieferung nach ist Poncha eng mit den Fischern von Câmara de Lobos verbunden.', en: 'There are also versions with orange or passion fruit. Traditionally, poncha is closely associated with the fishermen of Câmara de Lobos.' }
  ],
  cabo: [
    { de: 'Früher nahm man Weinfässer auf lange Seereisen mit. Einige Fässer kamen nach einer Reise durch warme Regionen wieder nach Madeira zurück. Man stellte fest, dass der Wein einen besonderen Geschmack entwickelt hatte.', en: 'Wine barrels used to be taken on long sea voyages. Some returned to Madeira after travelling through warm regions. People discovered that the wine had developed a distinctive flavour.' },
    { de: 'Heute nutzt man Wärme bei der Reifung des Madeiraweins. Er ist ein mit Alkohol verstärkter Wein, den es von trocken bis süß gibt.', en: 'Today heat is used to age Madeira wine. It is a fortified wine available in styles ranging from dry to sweet.' }
  ],
  market: [
    { de: 'Der Schwarze Degenfisch heißt auf Portugiesisch Espada preta. Er lebt in der Tiefsee und wird oft als Filet mit Banane serviert. Er ist kein Schwertfisch.', en: 'Black scabbardfish is called espada preta in Portuguese. It lives in the deep sea and is often served as a fillet with banana. It is not swordfish.' },
    { de: 'Funchal war eine wichtige Handelsstadt. Zum Schutz vor Angriffen von Korsaren errichtete man mehrere Festungen. Die gelbe Festung São Tiago stammt aus dem frühen 17. Jahrhundert.', en: 'Funchal was an important trading city. Several forts were built to protect against corsair raids. The yellow São Tiago fortress dates from the early 17th century.' }
  ],
  city: [
    { de: 'Espetada ist gegrilltes Rindfleisch am Spieß, traditionell auf einem Lorbeerspieß. Dazu isst man oft Bolo do caco, ein rundes Fladenbrot mit Knoblauchbutter. Ein Prego no bolo do caco ist ein Steak-Sandwich in diesem Brot.', en: 'Espetada is grilled beef on a skewer, traditionally a laurel skewer. It is often accompanied by bolo do caco, a round flatbread with garlic butter. A prego no bolo do caco is a steak sandwich in this bread.' },
    { de: '1419 erreichten die portugiesischen Seefahrer João Gonçalves Zarco und Tristão Vaz Teixeira Madeira. In den 1420er-Jahren begann die planmäßige Besiedlung. Später brachte Zucker, das weiße Gold, der Insel Wohlstand. Auch versklavte Menschen mussten in der Zuckerproduktion arbeiten.', en: 'In 1419 the Portuguese navigators João Gonçalves Zarco and Tristão Vaz Teixeira reached Madeira. Organized settlement began in the 1420s. Later sugar, the white gold, brought prosperity to the island. Enslaved people were also forced to work in sugar production.' }
  ],
  botanical: [
    { de: 'Madeira hat eine große Artenvielfalt. Viele Gartenpflanzen stammen aus anderen Teilen der Welt, während manche einheimischen Arten nur auf Madeira vorkommen. Im feuchten Wald wachsen viele Farne, Moose und Lorbeerbäume.', en: 'Madeira has great biodiversity. Many garden plants come from other parts of the world, whereas some native species occur only on Madeira. Many ferns, mosses and laurel trees grow in the humid forest.' },
    { de: 'Der Lorbeerwald bedeckte früher große Teile der Insel. Heute nimmt er noch etwa zwanzig Prozent der Inselfläche ein. Rodung und eingeführte Bäume wie Eukalyptus haben die Vegetation verändert; sie können heimische Arten verdrängen. Die Laurisilva gehört seit 1999 zum UNESCO-Weltnaturerbe.', en: 'The laurel forest formerly covered large parts of the island. Today it occupies about twenty percent of the island’s area. Clearing and introduced trees such as eucalyptus have altered the vegetation; they can displace native species. The Laurisilva has been a UNESCO natural World Heritage Site since 1999.' }
  ],
  valley: [
    { de: 'Auf Madeira gibt es viele Mikroklimata. Im Süden ist es meist wärmer und trockener als im Norden. Ganz im Osten, auf der Halbinsel Ponta de São Lourenço, ist es relativ trocken. Auf den höchsten Gipfeln kann es im Winter sogar schneien.', en: 'Madeira has many microclimates. The south is usually warmer and drier than the north. At the far eastern tip, on the Ponta de São Lourenço peninsula, it is relatively dry. It can even snow on the highest peaks in winter.' },
    { de: 'Die Levadas sind Bewässerungskanäle. Viele leiten Wasser vom regenreichen Norden in den trockeneren Süden. Heute sind die Wege entlang der Kanäle bei Wanderern sehr beliebt. Viele Urlauber mieten ein Auto, erkunden damit die Insel und machen Levada-Wanderungen.', en: 'Levadas are irrigation channels. Many carry water from the rainy north to the drier south. Today the paths along the channels are very popular with hikers. Many holidaymakers rent a car, explore the island and go hiking along the levadas.' },
    { de: 'Früher lebten viele Menschen hier in Armut. Nach dem Beitritt Portugals zur Europäischen Gemeinschaft im Jahr 1986 halfen europäische Fördermittel beim Ausbau der Infrastruktur. Neue Straßen und Tunnel verkürzten die Fahrzeiten. Der Tourismus existierte schon vorher, entwickelte sich aber weiter.', en: 'In the past, many people here lived in poverty. After Portugal joined the European Community in 1986, European funding helped expand infrastructure. New roads and tunnels shortened journey times. Tourism already existed before that, but continued to develop.' }
  ],
  garajau: [
    { de: 'Das Meer ist hier oft wärmer als vor der Westküste des portugiesischen Festlands. Madeira hat eine zerklüftete Vulkanküste mit vielen Felsen und Klippen. Es gibt auch Kieselstrände und einige natürliche Strände mit schwarzem Sand.', en: 'The sea here is often warmer than off the west coast of mainland Portugal. Madeira has a rugged volcanic coastline with many rocks and cliffs. There are also pebble beaches and some natural black-sand beaches.' },
    { de: 'Helle Sandstrände sind auf Madeira selten. In Machico und Calheta wurde goldgelber Sand aus Marokko aufgeschüttet. Auf der Nachbarinsel Porto Santo gibt es dagegen einen langen natürlichen Sandstrand.', en: 'Light-coloured sandy beaches are rare on Madeira. Golden sand from Morocco was brought in at Machico and Calheta. By contrast, the neighbouring island of Porto Santo has a long natural sandy beach.' }
  ]
};

const tours = [
  {
    id: 'city', title: 'Funchal City + Old Town', shortTitle: 'Funchal city',
    description: 'Build your welcome, introduce the city, and guide guests through Zona Velha.',
    sourceUrl: 'https://www.tuktuking.pt/tours/city-tour',
    script: [
      { de: 'Herzlich willkommen in Funchal! Ich heiße Petr und bin heute Ihr Reiseleiter.', en: 'A warm welcome to Funchal! My name is Petr and I am your guide today.' },
      { de: 'Heute lernen wir die Stadt und ihre Altstadt kennen.', en: 'Today we will get to know the city and its old town.' },
      { de: 'Die Altstadt wird hier auch Zona Velha genannt.', en: 'The old town here is also called Zona Velha.' },
      { de: 'Achten Sie auf die schmalen Gassen und die alten Häuser.', en: 'Notice the narrow streets and the old houses.' },
      { de: 'Wenn Sie Fragen haben, fragen Sie mich gern.', en: 'If you have questions, feel free to ask me.' },
      { de: 'Sagen Sie bitte Bescheid, wenn Sie eine Pause brauchen.', en: 'Please let me know if you need a break.' }
    ]
  },
  {
    id: 'market', title: 'Funchal Old Town & Farmers Market', shortTitle: 'Old town & market',
    description: 'Talk about the painted doors, the market, local produce and a coastal viewpoint.',
    sourceUrl: 'https://www.tuktuking.pt/tours/old-town-market',
    script: [
      { de: 'Unser Thema heute ist die Altstadt mit ihren Farben und Geschichten.', en: 'Our theme today is the old town with its colours and stories.' },
      { de: 'Künstler haben hier Türen bemalt und die Straße in eine Galerie verwandelt.', en: 'Artists painted doors here and turned the street into a gallery.' },
      { de: 'Der Mercado dos Lavradores wurde 1940 eröffnet.', en: 'The Mercado dos Lavradores opened in 1940.' },
      { de: 'Auf dem Markt können Sie verschiedene Früchte entdecken.', en: 'You can discover different fruits at the market.' },
      { de: 'Fragen Sie bitte vor dem Kaufen nach dem Preis.', en: 'Please ask the price before buying.' },
      { de: 'Am Aussichtspunkt Pináculo können wir über Funchal und die Küste blicken.', en: 'At the Pináculo viewpoint we can look out over Funchal and the coast.' }
    ]
  },
  {
    id: 'monte', title: 'Monte Toboggan + Old Town', shortTitle: 'Monte & toboggans',
    description: 'Guide the climb to Monte, explain the basket ride, and arrange the reunion.',
    sourceUrl: 'https://www.tuktuking.pt/tours/monte-toboggan',
    script: [
      { de: 'Zuerst fahren wir durch die Altstadt und dann nach Monte hinauf.', en: 'First we drive through the old town and then up to Monte.' },
      { de: 'Monte liegt oberhalb von Funchal.', en: 'Monte is above Funchal.' },
      { de: 'Die Korbschlitten sind eine bekannte Tradition auf Madeira.', en: 'The wicker toboggans are a well-known tradition on Madeira.' },
      { de: 'Von Monte geht die Fahrt mit dem Korbschlitten bergab.', en: 'The wicker toboggan ride goes downhill from Monte.' },
      { de: 'Ich erkläre Ihnen vor der Fahrt unseren Treffpunkt.', en: 'Before the ride I will explain our meeting point.' },
      { de: 'Am Ende der Fahrt warte ich auf Sie.', en: 'I will wait for you at the end of the ride.' }
    ]
  },
  {
    id: 'botanical', title: 'Madeira Botanical Garden', shortTitle: 'Botanical garden',
    description: 'Learn plant vocabulary and give a clear introduction to the garden visit.',
    sourceUrl: 'https://www.tuktuking.pt/tours/botanical-garden',
    script: [
      { de: 'Wir fahren jetzt zum botanischen Garten von Madeira.', en: 'We are driving to Madeira’s botanical garden now.' },
      { de: 'Der Garten wurde 1960 eröffnet.', en: 'The garden opened in 1960.' },
      { de: 'Hier wachsen Pflanzen aus verschiedenen Teilen der Welt.', en: 'Plants from different parts of the world grow here.' },
      { de: 'Der Garten beschäftigt sich auch mit dem Schutz bedrohter Pflanzenarten.', en: 'The garden also works on conserving threatened plant species.' },
      { de: 'Sie können sich die Pflanzen in Ruhe ansehen.', en: 'You can take your time looking at the plants.' },
      { de: 'Lassen Sie uns vor dem Besuch einen Treffpunkt und eine Uhrzeit vereinbaren.', en: 'Let us agree on a meeting point and a time before the visit.' }
    ]
  },
  {
    id: 'palace', title: 'Monte Toboggan & Monte Palace', shortTitle: 'Monte Palace',
    description: 'Combine the wicker ride with a garden visit, art, and a flexible pace.',
    sourceUrl: 'https://www.tuktuking.pt/tours/funchal-monte-toboggan-monte-palace-tuk-tuk-tour',
    script: [
      { de: 'Heute verbinden wir Monte mit einem Besuch im Monte Palace Garten.', en: 'Today we combine Monte with a visit to the Monte Palace garden.' },
      { de: 'Vor der Korbschlittenfahrt erkläre ich Ihnen, wo wir uns wieder treffen.', en: 'Before the toboggan ride I will explain where we meet again.' },
      { de: 'Im Garten entdecken Sie Pflanzen, Teiche und Kunstwerke.', en: 'In the garden you will discover plants, ponds and works of art.' },
      { de: 'Die Fliesen zeigen unter anderem Szenen aus der Geschichte Portugals.', en: 'Among other things, the tiles show scenes from Portugal’s history.' },
      { de: 'Sie können den Garten in Ihrem eigenen Tempo erkunden.', en: 'You can explore the garden at your own pace.' },
      { de: 'Bitte merken Sie sich unseren vereinbarten Treffpunkt.', en: 'Please remember our agreed meeting point.' }
    ]
  },
  {
    id: 'camara', title: 'Câmara de Lobos Fishing Village', shortTitle: 'Câmara de Lobos',
    description: 'Describe the harbour and tell the story of Churchill painting the bay.',
    sourceUrl: 'https://www.tuktuking.pt/tours/camara-de-lobos',
    script: [
      { de: 'Wir fahren jetzt nach Câmara de Lobos, westlich von Funchal.', en: 'We are driving to Câmara de Lobos now, west of Funchal.' },
      { de: 'Die Fischerei gehört zur Geschichte dieses Ortes.', en: 'Fishing is part of this town’s history.' },
      { de: 'Im Hafen liegen die traditionellen bunten Fischerboote.', en: 'The traditional colourful fishing boats lie in the harbour.' },
      { de: 'Winston Churchill hat diese Bucht 1950 gemalt.', en: 'Winston Churchill painted this bay in 1950.' },
      { de: 'Nehmen Sie sich einen Moment Zeit, um die Aussicht zu genießen.', en: 'Take a moment to enjoy the view.' },
      { de: 'Soll ich ein Foto von Ihnen machen?', en: 'Shall I take a photo of you?' }
    ]
  },
  {
    id: 'cabo', title: 'Cabo Girão & Câmara de Lobos', shortTitle: 'Cabo Girão',
    description: 'Connect the fishing town, terraced slopes and the glass viewpoint.',
    sourceUrl: 'https://www.tuktuking.pt/tours/cabo-girao',
    script: [
      { de: 'Heute besuchen wir Câmara de Lobos und Cabo Girão.', en: 'Today we visit Câmara de Lobos and Cabo Girão.' },
      { de: 'Unterwegs sehen Sie Bananen und Weinberge.', en: 'On the way you can see bananas and vineyards.' },
      { de: 'Die steilen Hänge werden mithilfe von Terrassen bewirtschaftet.', en: 'The steep slopes are farmed using terraces.' },
      { de: 'Der Aussichtspunkt Cabo Girão liegt etwa 580 Meter über dem Meer.', en: 'The Cabo Girão viewpoint is about 580 metres above the sea.' },
      { de: 'Die Glasplattform bietet einen Blick nach unten.', en: 'The glass platform offers a view downwards.' },
      { de: 'Wenn Sie Höhenangst haben, müssen Sie nicht auf das Glas gehen.', en: 'If you are afraid of heights, you do not have to walk on the glass.' }
    ]
  },
  {
    id: 'garajau', title: 'Cristo Rei & Garajau', shortTitle: 'Cristo Rei & Garajau',
    description: 'Guide east from Funchal to coastal views and the Cristo Rei statue.',
    sourceUrl: 'https://www.tuktuking.pt/tours/cristo-rei',
    script: [
      { de: 'Wir fahren heute nach Osten in Richtung Garajau.', en: 'Today we drive east towards Garajau.' },
      { de: 'Vom Aussichtspunkt Pináculo blicken wir auf Funchal und die Küste.', en: 'From the Pináculo viewpoint we look out over Funchal and the coast.' },
      { de: 'Die Statue Cristo Rei wurde 1927 eingeweiht.', en: 'The Cristo Rei statue was inaugurated in 1927.' },
      { de: 'Sie steht mit ausgebreiteten Armen über dem Atlantik.', en: 'It stands above the Atlantic with outstretched arms.' },
      { de: 'Das Meer bei Garajau ist ein Schutzgebiet.', en: 'The sea near Garajau is a protected area.' },
      { de: 'Hier können wir die Aussicht genießen und Fotos machen.', en: 'Here we can enjoy the view and take photos.' }
    ]
  },
  {
    id: 'valley', title: 'Eira do Serrado & Nuns Valley', shortTitle: 'Eira & Nuns Valley',
    description: 'Move from city views into the mountains and explain the valley below.',
    sourceUrl: 'https://www.tuktuking.pt/tours/nuns-valley',
    script: [
      { de: 'Unsere Tour führt uns heute von Funchal in die Berge.', en: 'Our tour takes us from Funchal into the mountains today.' },
      { de: 'In den Bergen kann es kühler sein als an der Küste.', en: 'It can be cooler in the mountains than on the coast.' },
      { de: 'Vom Aussichtspunkt Eira do Serrado sehen Sie Curral das Freiras.', en: 'From the Eira do Serrado viewpoint you can see Curral das Freiras.' },
      { de: 'Das Dorf liegt in einem tiefen Tal und ist von Bergen umgeben.', en: 'The village lies in a deep valley and is surrounded by mountains.' },
      { de: 'Der Überlieferung nach fanden Nonnen hier Zuflucht.', en: 'According to tradition, nuns found refuge here.' },
      { de: 'Die Gegend ist auch für ihre Kastanienspezialitäten bekannt.', en: 'The area is also known for its chestnut specialities.' }
    ]
  }
].map(tour => ({ ...tour, script: [...tour.script, ...(extraGuidingNotes[tour.id] || [])], lessonIds: lessons.filter(l => l.tourId === tour.id).map(l => l.id) }));

export const course = {
  title: 'Madeira Deutsch',
  units: unitSpecs.map(([id, title, subtitle, color, icon]) => ({ id, title, subtitle, color, icon, lessonIds: lessons.filter(l => l.unitId === id).map(l => l.id) })),
  lessons,
  tours,
  sources: [
    { title: 'TukTuking — tour routes and itineraries', url: 'https://www.tuktuking.pt/tours' },
    { title: 'Visit Madeira — Funchal old town and painted doors', url: 'https://visitmadeira.com/en/what-to-do/experiencing-the-city-of-funchal/exploring-the-city/funchal-streets/funchal-downtown/' },
    { title: 'Visit Madeira — Mercado dos Lavradores (opened 1940)', url: 'https://www.visitmadeira.com/en/what-to-do/culture-passionates/heritage/monuments-and-architecture/mercado-dos-lavradores/' },
    { title: 'Visit Madeira — Madeira Botanical Garden (opened 1960)', url: 'https://www.visitmadeira.com/en/what-to-do/culture-passionates/gardens/madeira-botanical-garden/' },
    { title: 'Monte Palace — art and tiles in the garden', url: 'https://www.montepalace.com/en/art-in-the-garden/' },
    { title: 'Visit Madeira — Câmara de Lobos bay and Churchill (1950)', url: 'https://www.visitmadeira.com/pt/onde-ir/madeira/costa-sul/camara-de-lobos/baia-de-camara-de-lobos/' },
    { title: 'Visit Madeira — Cabo Girão viewpoint (580 m)', url: 'https://www.visitmadeira.com/pt/onde-ir/madeira/costa-sul/camara-de-lobos/cabo-girao' },
    { title: 'Visit Madeira — Cristo Rei (1927) and Garajau', url: 'https://visitmadeira.com/pt/o-que-fazer/apaixonados-por-cultura/patrimonio/monumentos-e-arquitetura/estatua-do-cristo-rei-do-garajau/' },
    { title: 'Visit Madeira — Curral das Freiras, local history and chestnuts', url: 'https://visitmadeira.com/en/where-to-go/madeira/south-coast/camara-de-lobos/curral-das-freiras/' },
    { title: 'Visit Madeira — Poncha', url: 'https://visitmadeira.com/pt/o-que-fazer/apreciadores-de-gastronomia-e-vinho/gastronomia-tradicional/poncha/' },
    { title: 'Elucidário Madeirense — round-trip wine', url: 'https://elucidariomadeirense.pt/en/a/vinho-de-roda/' },
    { title: 'Madeira Wine Company — Madeira wine', url: 'https://www.madeirawinecompany.com/en/madeira/madeira-wine.html' },
    { title: 'Visit Madeira — traditional food', url: 'https://visitmadeira.com/pt/o-que-fazer/apreciadores-de-gastronomia-e-vinho/gastronomia-tradicional/pratos-tipicos/' },
    { title: 'Visit Madeira — Bolo do Caco', url: 'https://visitmadeira.com/pt/o-que-fazer/apreciadores-de-gastronomia-e-vinho/gastronomia-tradicional/bolo-do-caco/' },
    { title: 'Visit Madeira — weather and microclimates', url: 'https://visitmadeira.com/en/travel-info/useful-information/weather-in-madeira/' },
    { title: 'Visit Madeira — Ponta de São Lourenço', url: 'https://visitmadeira.com/en/where-to-go/madeira/east-coast/machico/ponta-de-sao-lourenco/' },
    { title: 'UNESCO — Laurisilva of Madeira', url: 'https://whc.unesco.org/en/list/934/' },
    { title: 'IFCN — Madeira regional forest plan', url: 'https://ifcn.madeira.gov.pt/images/Doc_Artigos/Florestas/Profram/PROFRAM.pdf#page=85' },
    { title: 'Visit Madeira — levadas and walking', url: 'https://visitmadeira.com/en/blog/ellie-green/the-best-off-the-beaten-path-levada-hikes-in-madeira/' },
    { title: 'Visit Madeira — history of Madeira', url: 'https://www.visitmadeira.com/en/what-to-do/culture-passionates/history/' },
    { title: 'Visit Madeira — São Tiago fortress', url: 'https://www.visitmadeira.com/en/what-to-do/culture-passionates/heritage/monuments-and-architecture/fortress-of-sao-tiago/' },
    { title: 'European Commission — infrastructure support in Madeira', url: 'https://ec.europa.eu/regional_policy/projects/projects-database/the-cohesion-fund-a-lever-for-the-sustainable-development-of-the-outermost-regions_en' },
    { title: 'European Commission — Madeira road investments', url: 'https://eur-lex.europa.eu/legal-content/PT/ALL/?uri=CELEX%3A52024SC0227' },
    { title: 'Visit Madeira — Calheta sand beach', url: 'https://visitmadeira.com/en/where-to-go/madeira/west-coast/calheta/calheta-sand-beach/' },
    { title: 'Visit Madeira — Machico sand beach', url: 'https://www.visitmadeira.com/en/where-to-go/madeira/east-coast/machico/banda-dalem-beach' },
    { title: 'Visit Madeira — sand beaches', url: 'https://www.visitmadeira.com/en/what-to-do/sea-lovers/beaches/sand-beaches/' }
  ]
};
