'use strict';
/* Strings added in the 2026 redesign, in all 12 site languages. Facts come from Barys's CV.
   roles: one entry per row of #experience, in the order of `experience` in app.js: "Role|One line". */
const moreKeys = [
  'skipContent','menu','approachNav','experienceNav','notice','lead','email','seeCases','floatKicker','floatTitle',
  'stepResearchText','stepProductionText','stepTestsText','aboutName','aboutTag','bio1','bio2',
  'basedLabel','basedValue','langLabel','langValue','eduLabel','eduValue','cvLink','experienceTitle','experienceSub',
  'closeTitle','closeText','footerLede','portraitAlt','studioAlt','workNav','contactNav','toolsLabel','nextCase','prevItem','nextItem'
];

const moreLocales = {
en: {
  ui: 'Skip to content|Menu|Approach|Experience|Creative Strategist · Based in Portugal, working remotely|I turn audience research into ads, build AI production workflows and lead creative teams. Ads I created carry over $1M a month in media spend.|Email Barys|See case studies|Starleads · H1 2026|Monthly spend from $840K to $1.2M|I read reviews, comments and competitors’ ads to find the language, objections and angles that make a concept worth testing.|Briefs, scripts and UGC direction, plus AI image and video workflows that let one team ship about 20 new concepts a month.|I review concept-level results with the media team and decide what to iterate, pause or scale. My win rates run from 14% to 21%.|Barys Rylou.|Eight years in ad creative.|I have made ads for e-commerce and DTC, HealthTech, EdTech, apps and FinTech, for brands with 6- to 11-figure annual revenue.|My production background spans concepts, scripts, design and editing, with three years in generative AI. As Head of Content I hired, trained and led creative teams.|Based in|Portugal, open to remote work|Languages|English, Belarusian|Education|Bachelor’s in Marketing & Economics|Download CV (PDF)|Experience.|Nine teams since 2019.|Let’s talk about your ads|Open to full-time and contract roles, remote from Portugal.|Creative strategy, AI production and creative team leadership for performance ads.|Barys Rylou holding a laptop in a white studio|Barys Rylou in the studio, holding a laptop|Work|Contact|Tools|Next case|Previous|Next',
  roles: [
    'Creative Strategist & Team Lead|Led a 50-person team and grew monthly spend from $840K to $1.2M in H1 2026.',
    'AI Content Creator|Two AI product films with 180K and 371K Instagram views, 2.3× and 4.6× the brand’s usual.',
    'AI Video Ad Production Trainer|Trained a 12-person team to make photorealistic AI video ads.',
    'AI Content Creator & Team Lead|650M+ organic views across three YouTube Shorts channels.',
    'Creative Strategist|Purchase ROAS rose from 2.1× to 2.6× as spend grew to $200K a month.',
    'Creative Strategist & AI Content Creator|Cost per install fell 19%, from $4.00 to $3.25.',
    'Creative Strategist|Paid-subscription CPA fell 17%, from $60 to $50.',
    'Content Producer & Creative Strategist|Directed 40–60 UGC creators; cost per qualified lead fell 15%.',
    'Creative Strategist & Video Editor|Ad-driven bookings rose 86%, from 218 to 405 a month.'
  ]
},
de: {
  ui: 'Zum Inhalt|Menü|Arbeitsweise|Erfahrung|Creative Strategist · Lebt in Portugal, arbeitet remote|Ich mache aus Zielgruppenforschung Anzeigen, baue KI-Produktionsabläufe auf und führe Kreativteams. Meine Anzeigen tragen über 1 Mio. $ Mediabudget im Monat.|Barys schreiben|Fallstudien ansehen|Starleads · H1 2026|Monatsbudget von 840.000 $ auf 1,2 Mio. $|Ich lese Bewertungen, Kommentare und Anzeigen der Konkurrenz, um Sprache, Einwände und Ansätze zu finden, die ein Konzept testwürdig machen.|Briefings, Skripte und UGC-Regie sowie KI-Bild- und Videoabläufe, mit denen ein Team rund 20 neue Konzepte im Monat liefert.|Mit dem Media-Team prüfe ich Ergebnisse auf Konzeptebene und entscheide, was iteriert, pausiert oder skaliert wird. Meine Trefferquoten liegen bei 14 bis 21 %.|Barys Rylou.|Acht Jahre Anzeigenkreation.|Ich habe Anzeigen für E-Commerce und DTC, HealthTech, EdTech, Apps und FinTech gemacht, für Marken mit sechs- bis elfstelligem Jahresumsatz.|Ich komme aus der Produktion: Konzepte, Skripte, Design und Schnitt, davon drei Jahre mit generativer KI. Als Head of Content habe ich Kreativteams eingestellt, geschult und geführt.|Wohnort|Portugal, offen für Remote-Arbeit|Sprachen|Englisch, Belarussisch|Ausbildung|Bachelor in Marketing und Wirtschaft|Lebenslauf herunterladen (PDF)|Erfahrung.|Neun Teams seit 2019.|Lassen Sie uns über Ihre Anzeigen sprechen|Offen für Festanstellung und Projekte, remote aus Portugal.|Kreativstrategie, KI-Produktion und Führung von Kreativteams für Performance-Anzeigen.|Barys Rylou mit einem Laptop in einem weißen Studio|Barys Rylou im Studio mit einem Laptop|Arbeiten|Kontakt|Werkzeuge|Nächste Fallstudie|Zurück|Weiter',
  roles: [
    'Creative Strategist & Teamleiter|Führte ein Team von 50 Personen; Monatsbudget von 840.000 $ auf 1,2 Mio. $ im H1 2026.',
    'KI-Content-Creator|Zwei KI-Produktfilme mit 180.000 und 371.000 Instagram-Aufrufen, das 2,3- und 4,6-Fache des Üblichen.',
    'Trainer für KI-Videoanzeigen|Schulte ein Team von 12 Personen in fotorealistischen KI-Videoanzeigen.',
    'KI-Content-Creator & Teamleiter|Über 650 Mio. organische Aufrufe auf drei YouTube-Shorts-Kanälen.',
    'Creative Strategist|Kauf-ROAS stieg von 2,1× auf 2,6×, das Budget auf 200.000 $ im Monat.',
    'Creative Strategist & KI-Content-Creator|Kosten pro Installation sanken um 19 %, von 4,00 $ auf 3,25 $.',
    'Creative Strategist|CPA pro bezahltem Abo sank um 17 %, von 60 $ auf 50 $.',
    'Content Producer & Creative Strategist|Leitete 40–60 UGC-Creator; Kosten pro qualifiziertem Lead sanken um 15 %.',
    'Creative Strategist & Videoeditor|Buchungen über Anzeigen stiegen um 86 %, von 218 auf 405 im Monat.'
  ]
},
fr: {
  ui: 'Aller au contenu|Menu|Méthode|Parcours|Creative Strategist · Basé au Portugal, en télétravail|Je transforme la recherche d’audience en publicités, je construis des flux de production IA et je dirige des équipes créatives. Mes publicités portent plus d’1 M$ de dépenses média par mois.|Écrire à Barys|Voir les études de cas|Starleads · S1 2026|Budget mensuel de 840 k$ à 1,2 M$|Je lis les avis, les commentaires et les publicités des concurrents pour trouver le langage, les objections et les angles qui méritent un test.|Briefs, scripts et direction UGC, avec des flux d’images et de vidéos IA qui permettent à une équipe de sortir une vingtaine de concepts par mois.|J’analyse les résultats par concept avec l’équipe média et je décide quoi itérer, mettre en pause ou amplifier. Mes taux de réussite vont de 14 à 21 %.|Barys Rylou.|Huit ans de création publicitaire.|J’ai créé des publicités pour l’e-commerce et le DTC, la HealthTech, l’EdTech, les applications et la FinTech, pour des marques de 6 à 11 chiffres de chiffre d’affaires annuel.|Je viens de la production : concepts, scripts, design et montage, dont trois ans en IA générative. En tant que Head of Content, j’ai recruté, formé et dirigé des équipes créatives.|Basé à|Portugal, ouvert au télétravail|Langues|Anglais, biélorusse|Formation|Licence en marketing et économie|Télécharger le CV (PDF)|Parcours.|Neuf équipes depuis 2019.|Parlons de vos publicités|Ouvert aux postes en CDI et aux missions, en télétravail depuis le Portugal.|Stratégie créative, production IA et direction d’équipes créatives pour la publicité à la performance.|Barys Rylou tenant un ordinateur portable dans un studio blanc|Barys Rylou en studio, un ordinateur portable à la main|Projets|Contact|Outils|Étude de cas suivante|Précédent|Suivant',
  roles: [
    'Creative Strategist & chef d’équipe|A dirigé une équipe de 50 personnes ; budget mensuel de 840 k$ à 1,2 M$ au S1 2026.',
    'Créateur de contenu IA|Deux films produit en IA : 180 k et 371 k vues Instagram, soit 2,3× et 4,6× la moyenne de la marque.',
    'Formateur en publicité vidéo IA|A formé une équipe de 12 personnes aux publicités vidéo IA photoréalistes.',
    'Créateur de contenu IA & chef d’équipe|Plus de 650 M de vues organiques sur trois chaînes YouTube Shorts.',
    'Creative Strategist|ROAS d’achat de 2,1× à 2,6× pendant que le budget atteignait 200 k$ par mois.',
    'Creative Strategist & créateur de contenu IA|Coût par installation en baisse de 19 %, de 4,00 $ à 3,25 $.',
    'Creative Strategist|CPA par abonnement payant en baisse de 17 %, de 60 $ à 50 $.',
    'Producteur de contenu & Creative Strategist|A dirigé 40 à 60 créateurs UGC ; coût par lead qualifié en baisse de 15 %.',
    'Creative Strategist & monteur vidéo|Réservations issues des publicités en hausse de 86 %, de 218 à 405 par mois.'
  ]
},
es: {
  ui: 'Ir al contenido|Menú|Método|Experiencia|Creative Strategist · Vivo en Portugal y trabajo en remoto|Convierto la investigación de audiencia en anuncios, creo flujos de producción con IA y dirijo equipos creativos. Mis anuncios mueven más de 1 M$ al mes en inversión en medios.|Escribir a Barys|Ver casos|Starleads · S1 2026|Inversión mensual de 840 mil $ a 1,2 M$|Leo reseñas, comentarios y anuncios de la competencia para encontrar el lenguaje, las objeciones y los ángulos que hacen que un concepto merezca una prueba.|Briefs, guiones y dirección de UGC, además de flujos de imagen y vídeo con IA que permiten a un equipo lanzar unos 20 conceptos nuevos al mes.|Reviso los resultados por concepto con el equipo de medios y decido qué iterar, pausar o escalar. Mis tasas de acierto van del 14 al 21 %.|Barys Rylou.|Ocho años creando anuncios.|He creado anuncios para e-commerce y DTC, HealthTech, EdTech, apps y FinTech, para marcas con ingresos anuales de 6 a 11 cifras.|Vengo de la producción: conceptos, guiones, diseño y edición, con tres años en IA generativa. Como Head of Content contraté, formé y dirigí equipos creativos.|Ubicación|Portugal, abierto al trabajo en remoto|Idiomas|Inglés, bielorruso|Formación|Grado en Marketing y Economía|Descargar CV (PDF)|Experiencia.|Nueve equipos desde 2019.|Hablemos de tus anuncios|Abierto a puestos fijos y proyectos, en remoto desde Portugal.|Estrategia creativa, producción con IA y dirección de equipos creativos para anuncios de performance.|Barys Rylou con un portátil en un estudio blanco|Barys Rylou en el estudio con un portátil|Trabajo|Contacto|Herramientas|Siguiente caso|Anterior|Siguiente',
  roles: [
    'Creative Strategist y jefe de equipo|Dirigió un equipo de 50 personas; la inversión mensual pasó de 840 mil $ a 1,2 M$ en el S1 de 2026.',
    'Creador de contenido con IA|Dos películas de producto con IA: 180 mil y 371 mil visualizaciones en Instagram, 2,3× y 4,6× lo habitual.',
    'Formador en anuncios de vídeo con IA|Formó a un equipo de 12 personas en anuncios de vídeo con IA fotorrealistas.',
    'Creador de contenido con IA y jefe de equipo|Más de 650 M de visualizaciones orgánicas en tres canales de YouTube Shorts.',
    'Creative Strategist|El ROAS de compra subió de 2,1× a 2,6× con una inversión de 200 mil $ al mes.',
    'Creative Strategist y creador de contenido con IA|El coste por instalación bajó un 19 %, de 4,00 $ a 3,25 $.',
    'Creative Strategist|El CPA por suscripción de pago bajó un 17 %, de 60 $ a 50 $.',
    'Productor de contenido y Creative Strategist|Dirigió a 40–60 creadores UGC; el coste por lead cualificado bajó un 15 %.',
    'Creative Strategist y editor de vídeo|Las reservas desde anuncios subieron un 86 %, de 218 a 405 al mes.'
  ]
},
pt: {
  ui: 'Ir para o conteúdo|Menu|Método|Experiência|Creative Strategist · Em Portugal, a trabalhar remotamente|Transformo pesquisa de público em anúncios, crio fluxos de produção com IA e lidero equipas criativas. Os anúncios que criei movimentam mais de 1 M$ por mês em media.|Escrever ao Barys|Ver casos|Starleads · 1.º sem. 2026|Investimento mensal de 840 mil $ para 1,2 M$|Leio avaliações, comentários e anúncios da concorrência para encontrar a linguagem, as objeções e os ângulos que tornam um conceito digno de teste.|Briefings, guiões e direção de UGC, além de fluxos de imagem e vídeo com IA que permitem a uma equipa lançar cerca de 20 conceitos novos por mês.|Analiso os resultados por conceito com a equipa de media e decido o que iterar, pausar ou escalar. As minhas taxas de sucesso vão de 14% a 21%.|Barys Rylou.|Oito anos a criar anúncios.|Criei anúncios para e-commerce e DTC, HealthTech, EdTech, apps e FinTech, para marcas com faturação anual de 6 a 11 dígitos.|Venho da produção: conceitos, guiões, design e edição, com três anos em IA generativa. Como Head of Content recrutei, formei e liderei equipas criativas.|Onde estou|Portugal, disponível para trabalho remoto|Línguas|Inglês, bielorrusso|Formação|Licenciatura em Marketing e Economia|Descarregar CV (PDF)|Experiência.|Nove equipas desde 2019.|Vamos falar dos seus anúncios|Disponível para funções a tempo inteiro e projetos, em remoto a partir de Portugal.|Estratégia criativa, produção com IA e liderança de equipas criativas para anúncios de performance.|Barys Rylou a segurar um portátil num estúdio branco|Barys Rylou no estúdio, com um portátil|Trabalho|Contacto|Ferramentas|Próximo caso|Anterior|Seguinte',
  roles: [
    'Creative Strategist e líder de equipa|Liderou uma equipa de 50 pessoas; investimento mensal de 840 mil $ para 1,2 M$ no 1.º semestre de 2026.',
    'Criador de conteúdo com IA|Dois filmes de produto com IA: 180 mil e 371 mil visualizações no Instagram, 2,3× e 4,6× o habitual.',
    'Formador em anúncios de vídeo com IA|Formou uma equipa de 12 pessoas em anúncios de vídeo com IA fotorrealistas.',
    'Criador de conteúdo com IA e líder de equipa|Mais de 650 M de visualizações orgânicas em três canais de YouTube Shorts.',
    'Creative Strategist|ROAS de compra subiu de 2,1× para 2,6× com investimento de 200 mil $ por mês.',
    'Creative Strategist e criador de conteúdo com IA|Custo por instalação caiu 19%, de 4,00 $ para 3,25 $.',
    'Creative Strategist|CPA por subscrição paga caiu 17%, de 60 $ para 50 $.',
    'Produtor de conteúdo e Creative Strategist|Dirigiu 40–60 criadores de UGC; custo por lead qualificado caiu 15%.',
    'Creative Strategist e editor de vídeo|Marcações vindas de anúncios subiram 86%, de 218 para 405 por mês.'
  ]
},
nl: {
  ui: 'Naar de inhoud|Menu|Werkwijze|Ervaring|Creative Strategist · Woont in Portugal, werkt op afstand|Ik maak van doelgroeponderzoek advertenties, bouw AI-productieworkflows en leid creatieve teams. Mijn advertenties dragen ruim $1 mln mediabudget per maand.|Mail Barys|Bekijk de cases|Starleads · H1 2026|Maandbudget van $840K naar $1,2 mln|Ik lees reviews, reacties en advertenties van concurrenten om de taal, bezwaren en invalshoeken te vinden die een concept testwaardig maken.|Briefings, scripts en UGC-regie, plus AI-workflows voor beeld en video waarmee één team zo’n 20 nieuwe concepten per maand maakt.|Met het mediateam bekijk ik resultaten per concept en beslis ik wat we itereren, pauzeren of opschalen. Mijn winrates liggen tussen 14 en 21%.|Barys Rylou.|Acht jaar advertentiecreatie.|Ik maakte advertenties voor e-commerce en DTC, HealthTech, EdTech, apps en FinTech, voor merken met een jaaromzet van 6 tot 11 cijfers.|Ik kom uit de productie: concepten, scripts, design en montage, waarvan drie jaar met generatieve AI. Als Head of Content heb ik creatieve teams aangenomen, getraind en geleid.|Woonplaats|Portugal, open voor werk op afstand|Talen|Engels, Wit-Russisch|Opleiding|Bachelor Marketing en Economie|Cv downloaden (pdf)|Ervaring.|Negen teams sinds 2019.|Laten we het over je advertenties hebben|Open voor vaste functies en opdrachten, op afstand vanuit Portugal.|Creatieve strategie, AI-productie en leiding van creatieve teams voor performance-advertenties.|Barys Rylou met een laptop in een witte studio|Barys Rylou in de studio met een laptop|Werk|Contact|Tools|Volgende case|Vorige|Volgende',
  roles: [
    'Creative Strategist & teamleider|Leidde een team van 50; maandbudget van $840K naar $1,2 mln in H1 2026.',
    'AI-contentmaker|Twee AI-productfilms met 180K en 371K Instagram-weergaven, 2,3× en 4,6× het gebruikelijke.',
    'Trainer AI-videoadvertenties|Trainde een team van 12 in fotorealistische AI-videoadvertenties.',
    'AI-contentmaker & teamleider|Ruim 650 mln organische weergaven op drie YouTube Shorts-kanalen.',
    'Creative Strategist|Aankoop-ROAS steeg van 2,1× naar 2,6× terwijl het budget groeide tot $200K per maand.',
    'Creative Strategist & AI-contentmaker|Kosten per installatie daalden 19%, van $4,00 naar $3,25.',
    'Creative Strategist|CPA per betaald abonnement daalde 17%, van $60 naar $50.',
    'Contentproducent & Creative Strategist|Regisseerde 40–60 UGC-makers; kosten per gekwalificeerde lead daalden 15%.',
    'Creative Strategist & video-editor|Boekingen via advertenties stegen 86%, van 218 naar 405 per maand.'
  ]
},
da: {
  ui: 'Gå til indhold|Menu|Arbejdsmetode|Erfaring|Creative Strategist · Bor i Portugal og arbejder remote|Jeg gør målgruppeindsigt til annoncer, bygger AI-produktionsforløb og leder kreative teams. Mine annoncer bærer over 1 mio. $ i mediebudget om måneden.|Skriv til Barys|Se cases|Starleads · H1 2026|Månedsbudget fra 840.000 $ til 1,2 mio. $|Jeg læser anmeldelser, kommentarer og konkurrenters annoncer for at finde det sprog, de indvendinger og de vinkler, der gør et koncept værd at teste.|Briefs, manuskripter og UGC-instruktion samt AI-forløb for billeder og video, så ét team leverer omkring 20 nye koncepter om måneden.|Jeg gennemgår resultater på konceptniveau med medieteamet og beslutter, hvad der skal itereres, sættes på pause eller skaleres. Mine hitrater ligger på 14 til 21 %.|Barys Rylou.|Otte år med annoncer.|Jeg har lavet annoncer til e-handel og DTC, HealthTech, EdTech, apps og FinTech, for brands med en årlig omsætning på 6 til 11 cifre.|Jeg kommer fra produktion: koncepter, manuskripter, design og klipning, heraf tre år med generativ AI. Som Head of Content har jeg ansat, trænet og ledet kreative teams.|Bor i|Portugal, åben for remote arbejde|Sprog|Engelsk, hviderussisk|Uddannelse|Bachelor i marketing og økonomi|Hent CV (PDF)|Erfaring.|Ni teams siden 2019.|Lad os tale om dine annoncer|Åben for fastansættelse og projekter, remote fra Portugal.|Kreativ strategi, AI-produktion og ledelse af kreative teams til performance-annoncer.|Barys Rylou med en bærbar computer i et hvidt studie|Barys Rylou i studiet med en bærbar computer|Arbejde|Kontakt|Værktøjer|Næste case|Forrige|Næste',
  roles: [
    'Creative Strategist & teamleder|Ledede et team på 50; månedsbudget fra 840.000 $ til 1,2 mio. $ i H1 2026.',
    'AI-indholdsskaber|To AI-produktfilm med 180.000 og 371.000 Instagram-visninger, 2,3× og 4,6× det normale.',
    'Underviser i AI-videoannoncer|Trænede et team på 12 i fotorealistiske AI-videoannoncer.',
    'AI-indholdsskaber & teamleder|Over 650 mio. organiske visninger på tre YouTube Shorts-kanaler.',
    'Creative Strategist|Købs-ROAS steg fra 2,1× til 2,6×, mens budgettet voksede til 200.000 $ om måneden.',
    'Creative Strategist & AI-indholdsskaber|Pris pr. installation faldt 19 %, fra 4,00 $ til 3,25 $.',
    'Creative Strategist|CPA pr. betalt abonnement faldt 17 %, fra 60 $ til 50 $.',
    'Indholdsproducent & Creative Strategist|Instruerede 40–60 UGC-skabere; pris pr. kvalificeret lead faldt 15 %.',
    'Creative Strategist & videoredigerer|Bookinger fra annoncer steg 86 %, fra 218 til 405 om måneden.'
  ]
},
nb: {
  ui: 'Gå til innhold|Meny|Arbeidsmåte|Erfaring|Creative Strategist · Bor i Portugal og jobber eksternt|Jeg gjør målgruppeinnsikt om til annonser, bygger AI-produksjonsløp og leder kreative team. Annonsene mine bærer over 1 mill. $ i mediebudsjett i måneden.|Skriv til Barys|Se casene|Starleads · H1 2026|Månedsbudsjett fra 840 000 $ til 1,2 mill. $|Jeg leser anmeldelser, kommentarer og konkurrentenes annonser for å finne språket, innvendingene og vinklene som gjør et konsept verdt å teste.|Briefer, manus og UGC-regi, pluss AI-løp for bilde og video som lar ett team levere rundt 20 nye konsepter i måneden.|Jeg går gjennom resultater per konsept med medieteamet og bestemmer hva som skal videreutvikles, pauses eller skaleres. Treffraten min ligger på 14 til 21 %.|Barys Rylou.|Åtte år med annonser.|Jeg har laget annonser for netthandel og DTC, HealthTech, EdTech, apper og FinTech, for merkevarer med årlig omsetning på 6 til 11 sifre.|Jeg kommer fra produksjon: konsepter, manus, design og redigering, hvorav tre år med generativ AI. Som Head of Content har jeg ansatt, lært opp og ledet kreative team.|Bor i|Portugal, åpen for fjernarbeid|Språk|Engelsk, hviterussisk|Utdanning|Bachelor i markedsføring og økonomi|Last ned CV (PDF)|Erfaring.|Ni team siden 2019.|La oss snakke om annonsene dine|Åpen for faste stillinger og oppdrag, eksternt fra Portugal.|Kreativ strategi, AI-produksjon og ledelse av kreative team for resultatannonser.|Barys Rylou med en bærbar PC i et hvitt studio|Barys Rylou i studio med en bærbar PC|Arbeid|Kontakt|Verktøy|Neste case|Forrige|Neste',
  roles: [
    'Creative Strategist og teamleder|Ledet et team på 50; månedsbudsjett fra 840 000 $ til 1,2 mill. $ i H1 2026.',
    'AI-innholdsskaper|To AI-produktfilmer med 180 000 og 371 000 Instagram-visninger, 2,3× og 4,6× det vanlige.',
    'Instruktør i AI-videoannonser|Lærte opp et team på 12 i fotorealistiske AI-videoannonser.',
    'AI-innholdsskaper og teamleder|Over 650 mill. organiske visninger på tre YouTube Shorts-kanaler.',
    'Creative Strategist|Kjøps-ROAS steg fra 2,1× til 2,6× mens budsjettet vokste til 200 000 $ i måneden.',
    'Creative Strategist og AI-innholdsskaper|Kostnad per installasjon falt 19 %, fra 4,00 $ til 3,25 $.',
    'Creative Strategist|CPA per betalt abonnement falt 17 %, fra 60 $ til 50 $.',
    'Innholdsprodusent og Creative Strategist|Regisserte 40–60 UGC-skapere; kostnad per kvalifisert lead falt 15 %.',
    'Creative Strategist og videoredigerer|Bestillinger fra annonser økte 86 %, fra 218 til 405 i måneden.'
  ]
},
sv: {
  ui: 'Till innehållet|Meny|Arbetssätt|Erfarenhet|Creative Strategist · Bor i Portugal och jobbar på distans|Jag gör målgruppsinsikter till annonser, bygger AI-produktionsflöden och leder kreativa team. Mina annonser bär över 1 mn $ i mediebudget per månad.|Mejla Barys|Se fallstudierna|Starleads · H1 2026|Månadsbudget från 840 000 $ till 1,2 mn $|Jag läser recensioner, kommentarer och konkurrenternas annonser för att hitta språket, invändningarna och vinklarna som gör ett koncept värt att testa.|Briefar, manus och UGC-regi, plus AI-flöden för bild och video som låter ett team leverera runt 20 nya koncept i månaden.|Jag går igenom resultat per koncept med medieteamet och bestämmer vad som ska itereras, pausas eller skalas. Min träffsäkerhet ligger på 14 till 21 %.|Barys Rylou.|Åtta år med annonser.|Jag har gjort annonser för e-handel och DTC, HealthTech, EdTech, appar och FinTech, för varumärken med en årsomsättning på 6 till 11 siffror.|Jag kommer från produktion: koncept, manus, design och klippning, varav tre år med generativ AI. Som Head of Content har jag anställt, utbildat och lett kreativa team.|Bor i|Portugal, öppen för distansarbete|Språk|Engelska, belarusiska|Utbildning|Kandidatexamen i marknadsföring och ekonomi|Ladda ner CV (PDF)|Erfarenhet.|Nio team sedan 2019.|Låt oss prata om dina annonser|Öppen för fasta tjänster och uppdrag, på distans från Portugal.|Kreativ strategi, AI-produktion och ledning av kreativa team för resultatannonser.|Barys Rylou med en bärbar dator i en vit studio|Barys Rylou i studion med en bärbar dator|Arbete|Kontakt|Verktyg|Nästa projekt|Föregående|Nästa',
  roles: [
    'Creative Strategist och teamledare|Ledde ett team på 50; månadsbudget från 840 000 $ till 1,2 mn $ under H1 2026.',
    'AI-innehållsskapare|Två AI-produktfilmer med 180 000 och 371 000 Instagram-visningar, 2,3× och 4,6× det vanliga.',
    'Utbildare i AI-videoannonser|Utbildade ett team på 12 i fotorealistiska AI-videoannonser.',
    'AI-innehållsskapare och teamledare|Över 650 mn organiska visningar på tre YouTube Shorts-kanaler.',
    'Creative Strategist|Köp-ROAS steg från 2,1× till 2,6× medan budgeten växte till 200 000 $ i månaden.',
    'Creative Strategist och AI-innehållsskapare|Kostnad per installation sjönk 19 %, från 4,00 $ till 3,25 $.',
    'Creative Strategist|CPA per betald prenumeration sjönk 17 %, från 60 $ till 50 $.',
    'Innehållsproducent och Creative Strategist|Regisserade 40–60 UGC-skapare; kostnad per kvalificerad lead sjönk 15 %.',
    'Creative Strategist och videoredigerare|Bokningar från annonser ökade 86 %, från 218 till 405 i månaden.'
  ]
},
fi: {
  ui: 'Siirry sisältöön|Valikko|Työtapa|Kokemus|Creative Strategist · Asuu Portugalissa, työskentelee etänä|Teen kohderyhmätutkimuksesta mainoksia, rakennan tekoälytuotannon työnkulkuja ja johdan luovia tiimejä. Tekemäni mainokset kantavat yli miljoonan dollarin mediabudjetin kuukaudessa.|Lähetä viesti Barysille|Katso tapaukset|Starleads · H1 2026|Kuukausibudjetti 840 000 dollarista 1,2 miljoonaan|Luen arvosteluja, kommentteja ja kilpailijoiden mainoksia löytääkseni kielen, vastaväitteet ja näkökulmat, joiden vuoksi konsepti kannattaa testata.|Briefit, käsikirjoitukset ja UGC-ohjaus sekä tekoälyn kuva- ja videotyönkulut, joilla yksi tiimi tuottaa noin 20 uutta konseptia kuukaudessa.|Käyn mediatiimin kanssa läpi tulokset konseptitasolla ja päätän, mitä kehitetään, tauotetaan tai skaalataan. Onnistumisprosenttini on 14–21 %.|Barys Rylou.|Kahdeksan vuotta mainosluovaa.|Olen tehnyt mainoksia verkkokaupalle ja DTC:lle, HealthTechille, EdTechille, sovelluksille ja FinTechille, brändeille, joiden vuosiliikevaihto on 6–11-numeroinen.|Taustani on tuotannossa: konseptit, käsikirjoitukset, design ja editointi, joista kolme vuotta generatiivisen tekoälyn parissa. Head of Contentina palkkasin, koulutin ja johdin luovia tiimejä.|Asuinpaikka|Portugali, avoin etätyölle|Kielet|Englanti, valkovenäjä|Koulutus|Kandidaatti, markkinointi ja taloustiede|Lataa CV (PDF)|Kokemus.|Yhdeksän tiimiä vuodesta 2019.|Puhutaan mainoksistasi|Avoin vakituisille ja projektitöille, etänä Portugalista.|Luova strategia, tekoälytuotanto ja luovien tiimien johtaminen tulosmainontaan.|Barys Rylou kannettava tietokone kädessään valkoisessa studiossa|Barys Rylou studiossa kannettavan tietokoneen kanssa|Työt|Yhteys|Työkalut|Seuraava projekti|Edellinen|Seuraava',
  roles: [
    'Creative Strategist ja tiiminvetäjä|Johti 50 hengen tiimiä; kuukausibudjetti kasvoi 840 000 dollarista 1,2 miljoonaan H1 2026.',
    'Tekoälysisällön tekijä|Kaksi tekoälyllä tehtyä tuotefilmiä: 180 000 ja 371 000 Instagram-katselua, 2,3- ja 4,6-kertaisesti tavallista enemmän.',
    'Tekoälyvideomainosten kouluttaja|Koulutti 12 hengen tiimin tekemään fotorealistisia tekoälyvideomainoksia.',
    'Tekoälysisällön tekijä ja tiiminvetäjä|Yli 650 miljoonaa orgaanista katselua kolmella YouTube Shorts -kanavalla.',
    'Creative Strategist|Ostojen ROAS nousi 2,1:stä 2,6:een budjetin kasvaessa 200 000 dollariin kuukaudessa.',
    'Creative Strategist ja tekoälysisällön tekijä|Asennuskohtainen hinta laski 19 %, 4,00 dollarista 3,25 dollariin.',
    'Creative Strategist|Maksullisen tilauksen CPA laski 17 %, 60 dollarista 50 dollariin.',
    'Sisällöntuottaja ja Creative Strategist|Ohjasi 40–60 UGC-tekijää; laadukkaan liidin hinta laski 15 %.',
    'Creative Strategist ja videoeditoija|Mainoksista tulleet varaukset kasvoivat 86 %, 218:sta 405:een kuukaudessa.'
  ]
},
uk: {
  ui: 'Перейти до змісту|Меню|Підхід|Досвід|Creative Strategist · Живу в Португалії, працюю віддалено|Перетворюю дослідження аудиторії на рекламу, вибудовую AI-процеси продакшну та керую креативними командами. Мої оголошення тримають понад $1 млн медіабюджету на місяць.|Написати Барису|Переглянути кейси|Starleads · I півр. 2026|Місячний бюджет з $840 тис. до $1,2 млн|Читаю відгуки, коментарі та рекламу конкурентів, щоб знайти мову, заперечення й кути, заради яких концепцію варто тестувати.|Брифи, сценарії та режисура UGC, а також AI-процеси для зображень і відео, з якими одна команда випускає близько 20 нових концепцій на місяць.|Разом із медійною командою розбираю результати на рівні концепцій і вирішую, що доопрацювати, зупинити чи масштабувати. Мій win rate — від 14% до 21%.|Барис Рилоу.|Вісім років у рекламних креативах.|Я створював рекламу для e-commerce і DTC, HealthTech, EdTech, застосунків і FinTech, для брендів із річним доходом від 6 до 11 знаків.|Мій бекграунд — продакшн: концепції, сценарії, дизайн і монтаж, із них три роки в генеративному AI. Як Head of Content я наймав, навчав і очолював креативні команди.|Де живу|Португалія, відкритий до віддаленої роботи|Мови|Англійська, білоруська|Освіта|Бакалавр маркетингу та економіки|Завантажити CV (PDF)|Досвід.|Дев’ять команд з 2019 року.|Поговорімо про вашу рекламу|Відкритий до повної зайнятості та проєктів, віддалено з Португалії.|Креативна стратегія, AI-продакшн і керування креативними командами для performance-реклами.|Барис Рилоу з ноутбуком у білій студії|Барис Рилоу в студії з ноутбуком|Роботи|Контакти|Інструменти|Наступний кейс|Попередній|Наступний',
  roles: [
    'Creative Strategist і тимлід|Керував командою з 50 людей; місячний бюджет зріс з $840 тис. до $1,2 млн у I півріччі 2026.',
    'Автор AI-контенту|Два продуктові AI-фільми: 180 тис. і 371 тис. переглядів в Instagram, у 2,3 і 4,6 раза більше звичного.',
    'Тренер з AI-відеореклами|Навчив команду з 12 людей створювати фотореалістичну AI-відеорекламу.',
    'Автор AI-контенту і тимлід|Понад 650 млн органічних переглядів на трьох каналах YouTube Shorts.',
    'Creative Strategist|ROAS покупок зріс з 2,1× до 2,6×, а бюджет — до $200 тис. на місяць.',
    'Creative Strategist і автор AI-контенту|Вартість встановлення знизилася на 19%, з $4,00 до $3,25.',
    'Creative Strategist|CPA платної підписки знизився на 17%, з $60 до $50.',
    'Контент-продюсер і Creative Strategist|Керував 40–60 UGC-авторами; вартість кваліфікованого ліда знизилася на 15%.',
    'Creative Strategist і відеомонтажер|Записи з реклами зросли на 86%, з 218 до 405 на місяць.'
  ]
},
pl: {
  ui: 'Przejdź do treści|Menu|Metoda|Doświadczenie|Creative Strategist · Mieszkam w Portugalii, pracuję zdalnie|Zamieniam badania odbiorców w reklamy, buduję procesy produkcji z AI i prowadzę zespoły kreatywne. Moje reklamy niosą ponad 1 mln $ budżetu mediowego miesięcznie.|Napisz do Barysa|Zobacz case studies|Starleads · I półr. 2026|Budżet miesięczny z 840 tys. $ do 1,2 mln $|Czytam opinie, komentarze i reklamy konkurencji, by znaleźć język, obiekcje i kąty, dla których koncepcję warto przetestować.|Briefy, scenariusze i reżyseria UGC oraz procesy obrazu i wideo z AI, dzięki którym jeden zespół wypuszcza około 20 nowych koncepcji miesięcznie.|Z zespołem mediowym analizuję wyniki na poziomie koncepcji i decyduję, co rozwijać, wstrzymać lub skalować. Mój win rate to od 14 do 21%.|Barys Rylou.|Osiem lat w kreacji reklamowej.|Tworzyłem reklamy dla e-commerce i DTC, HealthTech, EdTech, aplikacji i FinTech, dla marek z rocznymi przychodami od 6 do 11 cyfr.|Wywodzę się z produkcji: koncepcje, scenariusze, projektowanie i montaż, w tym trzy lata z generatywną AI. Jako Head of Content rekrutowałem, szkoliłem i prowadziłem zespoły kreatywne.|Mieszkam|Portugalia, otwarty na pracę zdalną|Języki|Angielski, białoruski|Wykształcenie|Licencjat z marketingu i ekonomii|Pobierz CV (PDF)|Doświadczenie.|Dziewięć zespołów od 2019 roku.|Porozmawiajmy o Twoich reklamach|Otwarty na etat i projekty, zdalnie z Portugalii.|Strategia kreatywna, produkcja z AI i prowadzenie zespołów kreatywnych w reklamie efektywnościowej.|Barys Rylou z laptopem w białym studiu|Barys Rylou w studiu z laptopem|Projekty|Kontakt|Narzędzia|Następne studium przypadku|Poprzedni|Następny',
  roles: [
    'Creative Strategist i lider zespołu|Prowadził 50-osobowy zespół; budżet miesięczny wzrósł z 840 tys. $ do 1,2 mln $ w I półroczu 2026.',
    'Twórca treści AI|Dwa filmy produktowe z AI: 180 tys. i 371 tys. wyświetleń na Instagramie, 2,3× i 4,6× więcej niż zwykle.',
    'Trener produkcji reklam wideo z AI|Przeszkolił 12-osobowy zespół z fotorealistycznych reklam wideo z AI.',
    'Twórca treści AI i lider zespołu|Ponad 650 mln organicznych wyświetleń na trzech kanałach YouTube Shorts.',
    'Creative Strategist|ROAS zakupów wzrósł z 2,1× do 2,6×, a budżet do 200 tys. $ miesięcznie.',
    'Creative Strategist i twórca treści AI|Koszt instalacji spadł o 19%, z 4,00 $ do 3,25 $.',
    'Creative Strategist|CPA płatnej subskrypcji spadł o 17%, z 60 $ do 50 $.',
    'Producent treści i Creative Strategist|Reżyserował 40–60 twórców UGC; koszt kwalifikowanego leada spadł o 15%.',
    'Creative Strategist i montażysta wideo|Rezerwacje z reklam wzrosły o 86%, z 218 do 405 miesięcznie.'
  ]
}
};

for (const [code, more] of Object.entries(moreLocales)) {
  const ui = Object.fromEntries(more.ui.split('|').map((value, index) => [moreKeys[index], value]));
  if (Object.keys(ui).length !== moreKeys.length) console.warn('copy-more: key count mismatch in', code);
  Object.assign(locales[code].ui, ui);
  locales[code].roles = more.roles.map((entry) => entry.split('|'));
}
