// Voice-over scènes (eigen tekst, geïnspireerd op de personages; geen citaten uit de serie)
const CAST = {
  lorelai:{name:'Lorelai',emoji:'☕',color:'#e11d48',pitch:1.15,rate:1.08,male:false},
  rory:   {name:'Rory',   emoji:'📚',color:'#3b82f6',pitch:1.25,rate:1.0, male:false},
  luke:   {name:'Luke',   emoji:'🧢',color:'#16a34a',pitch:0.75,rate:0.95,male:true},
  paris:  {name:'Paris',  emoji:'📋',color:'#a855f7',pitch:1.1, rate:1.15,male:false},
  kirk:   {name:'Kirk',   emoji:'🤓',color:'#eab308',pitch:0.95,rate:1.05,male:true},
  sookie: {name:'Sookie', emoji:'🧁',color:'#f97316',pitch:1.3, rate:1.1, male:false}
};

const SCENES = {
 start:{title:'Pilot: Welkom in Stars Hollow',lines:[
  ['lorelai','Hoi! Welkom in Stars Hollow. Ik ben Lorelai, en dit is mijn dochter Rory. Ja, we lijken op zussen. Dat hoor ik vaker.'],
  ['rory','Mam. Ze komt hier voor natuurkunde. Hoofdstuk drie, paragraaf één tot en met drie: krachten.'],
  ['lorelai','Krachten! Zoals de kracht die mij elke ochtend naar Luke trekt, voor koffie.'],
  ['luke','Dat is geen kracht, dat is een verslaving. En je rekening staat nog open.'],
  ['rory','Elke aflevering levert koffiepunten op. Met genoeg punten stijg je van nieuwkomer in Stars Hollow tot valedictorian.'],
  ['paris','En aan het eind neem ík de oefentoets af. Drie levens. Geen excuses. Ik heb een kleurgecodeerd schema, dus wees voorbereid.'],
  ['lorelai','Ze meent het. Ze heeft ook een schema voor haar schema\'s.'],
  ['rory','Mijn tip: gebruik bij elke rekenopgave het stappenplan. Gegeven, gevraagd, formule, invullen, antwoord. En reken eerst alles om naar kilogram, meter en seconde.'],
  ['lorelai','Kom op. Pak je rekenmachine, zet hem op graden, en pak koffie. Vooral koffie.']]},
 p31:{title:'Aflevering 1: Krachten bij Luke\'s',lines:[
  ['luke','Oké. Aflevering één: krachten. In mijn diner. Raak niks aan.'],
  ['rory','Een kracht kun je niet zien, maar wel wat hij doet. Een voorwerp kan op zijn plaats blijven, vervormen, van snelheid veranderen of van richting veranderen.'],
  ['lorelai','Zoals mijn gezicht vervormt als Luke zegt dat de koffie op is.'],
  ['rory','Je tekent een kracht als een pijl. De lengte is de grootte, via de krachtenschaal. Het beginpunt is het aangrijpingspunt. De stippellijn door de pijl is de werklijn. Langs die werklijn mag je de pijl verschuiven.'],
  ['luke','Kracht meet je in newton. Symbool F. Als ik een krat koffie optil, is dat spierkracht.'],
  ['rory','De zwaartekracht reken je uit met: F z is m keer g. Massa in kilogram, g is negen komma eenentachtig. Hij begint in het zwaartepunt en wijst altijd recht omlaag. Ook op een helling!'],
  ['lorelai','De normaalkracht is de kracht van de vloer terug. Die staat altijd loodrecht op het vlak. Op een helling is hij kleiner dan de zwaartekracht.'],
  ['kirk','Ik ben Kirk. Ik heb zevenendertig bijbanen, waaronder veren testen. Veerkracht: F v is C keer u. C is de veerconstante, u is de uitrekking in meter. Een stugge veer heeft een grote C.'],
  ['luke','Als ik een kist bonen over de vloer duw, werkt de schuifwrijving tegen. Zolang hij stilstaat, is de wrijving precies even groot als mijn duwkracht. Pas boven de maximale wrijving, f keer F n, gaat hij schuiven.'],
  ['rory','Let op: het contactoppervlak maakt voor de wrijving niet uit. Alleen het materiaal en de normaalkracht.'],
  ['lorelai','En luchtweerstand: een half keer rho keer C w keer A keer v kwadraat. Twee keer zo hard is vier keer zoveel luchtweerstand. Daarom fiets ik nooit hard. Officieel om die reden.'],
  ['rory','Speel met de labs, en klik op de figuren uit het boek om ze te vergroten.']]},
 p32:{title:'Aflevering 2: Paul Anka en de resulterende kracht',lines:[
  ['lorelai','Aflevering twee! Ik laat Paul Anka uit. Hij wil de ene kant op, de hond van de buren de andere kant op.'],
  ['rory','Die twee krachten kun je vervangen door één kracht met hetzelfde effect: de resulterende kracht. Dat heet samenstellen.'],
  ['luke','Touwtrekken op het stadsfeest. Twee man aan dezelfde kant: optellen. Tegen elkaar in: aftrekken. En zeg erbij welke kant hij op wijst.'],
  ['rory','Maken de krachten een hoek? Dan mag je niet gewoon optellen. Dan gebruik je de parallellogrammethode.'],
  ['paris','Stap één: teken beide krachten op schaal vanuit hetzelfde punt. Stap twee en drie: trek door elke pijlpunt een stippellijn, evenwijdig aan de andere kracht. Stap vier: de diagonaal naar het snijpunt is de resulterende kracht. Meten, omrekenen met de schaal. Klaar.'],
  ['lorelai','Ze heeft het zelfs gelamineerd.'],
  ['rory','Staan de twee krachten loodrecht op elkaar? Dan is het parallellogram een rechthoek en kun je rekenen. De grootte met Pythagoras, de hoek met de tangens: overstaand gedeeld door aanliggend.'],
  ['kirk','Voorbeeld: drie newton en vier newton, loodrecht. De wortel uit negen plus zestien is vijf newton. Ik heb het drie keer nagerekend. Met drie verschillende rekenmachines.'],
  ['paris','Onthoud: hoe groter de hoek tussen de krachten, hoe kleiner de resulterende kracht. En zet je rekenmachine op graden.']]},
 p33:{title:'Aflevering 3: Sneeuw in Stars Hollow',lines:[
  ['lorelai','Aflevering drie. Het sneeuwt in Stars Hollow! Ik ben dol op sneeuw.'],
  ['rory','Ontbinden is het omgekeerde van samenstellen. Je hebt één kracht, en je splitst hem in twee componenten die samen hetzelfde effect hebben.'],
  ['paris','Omgekeerde parallellogrammethode. De gegeven kracht is de diagonaal. Teken vanuit de pijlpunt lijnen evenwijdig aan de twee werklijnen. Waar ze snijden, eindigen de componenten. Vanuit de pijlpunt. Niet vanuit het beginpunt.'],
  ['luke','Ik trek de slee van de kerstbomenverkoop met een touw schuin omhoog. Alleen het horizontale deel helpt om de slee vooruit te krijgen.'],
  ['rory','De component die aan de hoek ligt, krijgt de cosinus. De component tegenover de hoek krijgt de sinus. Horizontaal is dus F keer cosinus alfa, verticaal F keer sinus alfa.'],
  ['lorelai','Op een helling splits je de zwaartekracht. Eén deel langs de helling trekt je naar beneden: F z keer sinus alfa. Eén deel loodrecht op de helling drukt je in de sneeuw: F z keer cosinus alfa.'],
  ['rory','Controle-truc: op een vlakke weg moet het deel langs de helling nul zijn. Sinus nul is nul. Klopt.'],
  ['kirk','Weetje: als twee touwdelen ver uit elkaar staan, kunnen de spankrachten groter zijn dan de kracht zelf. Zo heb ik ooit een auto uit de modder getrokken. Met een boom. Het was niet mijn auto.'],
  ['paris','En let op de toetswoorden. Bepaal: je mag meten in een tekening. Bereken: rekenen met sinus, cosinus of tangens.']]},
 pex:{title:'Sookie\'s keuken: rekenen als een recept',lines:[
  ['sookie','Welkom in mijn keuken! Rekenen is net als bakken: je volgt het recept, stap voor stap.'],
  ['rory','Probeer elke opgave eerst zelf op papier. Klik dan op volgende stap. Als de voice-over aan staat, lezen we elke stap voor.'],
  ['luke','En niet tussendoor afronden. Pas aan het eind, met de juiste significante cijfers en de eenheid erbij.'],
  ['sookie','Precies! Je haalt de taart ook niet halverwege uit de oven.']]},
 ptoets:{title:'Finale: de overhoring van Paris',lines:[
  ['paris','Goed. Ik ben Paris Geller en ik neem deze toets af. Achttien vragen. Drie levens. Elke fout kost een leven.'],
  ['paris','Een hint kost de helft van je punten. Fout? Dan krijg je één herkansing voor halve punten. Daarna lees je de uitwerking. Grondig.'],
  ['lorelai','Ze bedoelt het lief. Echt. Diep vanbinnen.'],
  ['paris','Ik bedoel het niet lief, ik bedoel het effectief. Pen, papier, rekenmachine op graden, Binas. Begin.']]}
};

const REACT = {
  quizRight:[['lorelai','Ja! Dat verdient koffie.'],['lorelai','Kijk jou nou. Rory-niveau.'],['rory','Goed zo!'],['sookie','Heerlijk! Helemaal goed.']],
  quizWrong:[['luke','Nee. Kijk nog eens.'],['luke','Bijna. Lees de vraag nog eens rustig.'],['paris','Fout. Nog een keer.']],
  toetsRight:[['paris','Correct. Ga door.'],['paris','Juist. Niet verslappen.'],['paris','Goed. Ik ben bijna onder de indruk.']],
  toetsWrong:[['paris','Fout. Dat kost je een leven.'],['paris','Nee. Lees de vraag beter.']],
  resultGood:['lorelai','Feest! Dit vieren we met koffie en taart bij Luke.'],
  resultBad:['rory','Geeft niks. Lees de uitwerkingen nog eens en probeer het opnieuw. Jij kunt dit.']
};
const STEP_VOICE = {ex1:'luke',ex2:'kirk',ex3:'luke',ex4:'lorelai',ex5:'luke',ex6:'paris',ex7:'rory',ex8:'paris',ex9:'luke',ex10:'rory',ex11:'rory',ex12:'kirk'};
