'use strict';
/* v6 strings: contact without a role, "By hand / With AI agents", agent tasks, kill / scale / iterate,
   the ad-account screenshots and the "What I bring" block. All 12 languages, one array per language, in v6Keys order.
   Loaded after copy-v5.js, so a key here replaces the same key there. */
const v6Keys = [
  'contactTitle', 'contactText', 'modeHand', 'modeAgents', 's5t', 's5x',
  's1a', 's2a', 's3a', 's4a', 's5a',
  't1a', 't1b', 't1c', 't2a', 't2b', 't2c', 't3a', 't3b', 't3c', 't4a', 't4b', 't4c', 't5a', 't5b', 't5c',
  'adsTitle', 'bringTitle', 'bringSub', 'b1t', 'b1x', 'b2t', 'b2x', 'b3t', 'b3x',
  'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8',
  'fTrained', 'fConcepts', 'fGenAI', 'fViews'
];

const v6Locales = {
en: [
  'Have a role or a project in mind?', 'Email me or message me on LinkedIn.', 'By hand', 'With AI agents',
  'Analysis: kill, scale, iterate',
  'I go through every creative, not only the winners: hook rate, hold rate, CTR, CVR, CPA and ROAS show what works and what doesn’t. Then each ad gets a call: kill it, scale it, or iterate with a new hook or format.',
  'An agent gathers reviews, comments and competitor ads, groups them by objection and phrasing, and hands me a shortlist of angles with sources.',
  'Agents draft many hooks per angle and rank them against patterns from past winners. I pick and rewrite the strongest.',
  'A pipeline turns scripts into shot prompts and batch-renders frames, clips, voice and music, so I start the edit from a rough cut.',
  'Agents name and tag creatives, prepare the launch sheet and flag early outliers for the media team.',
  'A reporting agent pulls ad-account data every day, compares winners and losers by hook, format and angle, and proposes what to kill, scale or iterate.',
  'Collect reviews, comments and competitor ads', 'Cluster objections and customer phrases', 'Draft angles with sources',
  'Generate hooks for each angle', 'Score hooks against past winners', 'Write scripts in the brand voice',
  'Turn the script into shot prompts', 'Batch-render frames and clips', 'Assemble voice, music and a rough cut',
  'Name and tag every creative', 'Build the launch sheet for the media team', 'Watch early signals and flag outliers',
  'Pull results from the ad accounts daily', 'Tag what the winners have in common', 'Suggest kill, scale or iterate',
  'From the ad account', 'What I bring', 'One person who can cover the whole cycle, lead a team and automate it.',
  'The full cycle, hands-on', 'From research to the final edit and the landing page, I can take an ad through every step myself.',
  'Leading creative teams', 'I hire, train and run creative teams, and set up workflows and review standards.',
  'AI and automation', 'I build AI production workflows, prompt libraries and agents that take over the repetitive work.',
  'Research', 'Strategy', 'Scripts', 'Design', 'AI video', 'Editing', 'Landing pages', 'Analytics',
  'People trained in AI video ads', 'New concepts a month, on average', 'Years in generative AI', 'Organic views on AI-made Shorts'
],
de: [
  'Eine Stelle oder ein Projekt im Blick?', 'Schreiben Sie mir per E-Mail oder auf LinkedIn.', 'Von Hand', 'Mit KI-Agenten',
  'Analyse: stoppen, skalieren, iterieren',
  'Ich prüfe jedes Creative, nicht nur die Gewinner: Hook-Rate, Hold-Rate, CTR, CVR, CPA und ROAS zeigen, was funktioniert und was nicht. Dann bekommt jede Anzeige eine Entscheidung: stoppen, skalieren oder mit neuem Hook oder Format iterieren.',
  'Ein Agent sammelt Bewertungen, Kommentare und Anzeigen der Konkurrenz, gruppiert sie nach Einwänden und Formulierungen und liefert mir eine Auswahl an Angles mit Quellen.',
  'Agenten schreiben viele Hooks pro Angle und ordnen sie nach Mustern früherer Gewinner. Ich wähle die stärksten aus und schreibe sie um.',
  'Eine Pipeline macht aus Skripten Shot-Prompts und rendert Frames, Clips, Stimme und Musik im Batch, sodass ich mit einem Rohschnitt beginne.',
  'Agenten benennen und taggen Creatives, bereiten das Launch-Sheet vor und markieren frühe Ausreißer für das Media-Team.',
  'Ein Reporting-Agent zieht täglich Daten aus den Werbekonten, vergleicht Gewinner und Verlierer nach Hook, Format und Angle und schlägt vor, was gestoppt, skaliert oder iteriert wird.',
  'Bewertungen, Kommentare und Konkurrenzanzeigen sammeln', 'Einwände und Kundenformulierungen clustern', 'Angles mit Quellen entwerfen',
  'Hooks für jeden Angle generieren', 'Hooks an früheren Gewinnern messen', 'Skripte in der Markenstimme schreiben',
  'Skript in Shot-Prompts zerlegen', 'Frames und Clips im Batch rendern', 'Stimme, Musik und Rohschnitt zusammenführen',
  'Jedes Creative benennen und taggen', 'Launch-Sheet für das Media-Team erstellen', 'Frühe Signale beobachten und Ausreißer markieren',
  'Täglich Ergebnisse aus den Werbekonten ziehen', 'Gemeinsamkeiten der Gewinner taggen', 'Stoppen, skalieren oder iterieren vorschlagen',
  'Aus dem Werbekonto', 'Was ich mitbringe', 'Eine Person, die den ganzen Zyklus abdeckt, ein Team führt und es automatisiert.',
  'Der ganze Zyklus, selbst gemacht', 'Von der Recherche bis zum finalen Schnitt und zur Landingpage kann ich eine Anzeige selbst durch jeden Schritt bringen.',
  'Kreativteams führen', 'Ich stelle Kreativteams ein, bilde sie aus und führe sie, baue Workflows und Review-Standards auf.',
  'KI und Automatisierung', 'Ich baue KI-Produktionsworkflows, Prompt-Bibliotheken und Agenten, die die wiederkehrende Arbeit übernehmen.',
  'Recherche', 'Strategie', 'Skripte', 'Design', 'KI-Video', 'Schnitt', 'Landingpages', 'Analyse',
  'Geschulte Personen für KI-Videoanzeigen', 'Neue Konzepte pro Monat im Schnitt', 'Jahre mit generativer KI', 'Organische Aufrufe von KI-Shorts'
],
fr: [
  'Un poste ou un projet en tête ?', 'Écrivez-moi par e-mail ou sur LinkedIn.', 'À la main', 'Avec des agents IA',
  'Analyse : couper, scaler, itérer',
  'J’analyse chaque créa, pas seulement les gagnantes : hook rate, hold rate, CTR, CVR, CPA et ROAS montrent ce qui marche et ce qui ne marche pas. Chaque pub reçoit ensuite une décision : couper, scaler ou itérer avec un nouveau hook ou format.',
  'Un agent collecte avis, commentaires et publicités concurrentes, les regroupe par objection et formulation, et me remet une sélection d’angles avec leurs sources.',
  'Des agents rédigent de nombreux hooks par angle et les classent selon les schémas des gagnantes passées. Je choisis et réécris les meilleurs.',
  'Un pipeline transforme les scripts en prompts de plans et génère en lot images, clips, voix et musique : je commence le montage à partir d’un premier jet.',
  'Des agents nomment et taguent les créas, préparent la feuille de lancement et signalent les premiers écarts à l’équipe média.',
  'Un agent de reporting récupère chaque jour les données des comptes publicitaires, compare gagnantes et perdantes par hook, format et angle, et propose quoi couper, scaler ou itérer.',
  'Collecter avis, commentaires et pubs concurrentes', 'Regrouper objections et formulations clients', 'Proposer des angles avec leurs sources',
  'Générer des hooks pour chaque angle', 'Noter les hooks face aux gagnantes passées', 'Écrire les scripts dans le ton de la marque',
  'Découper le script en prompts de plans', 'Générer images et clips en lot', 'Assembler voix, musique et premier montage',
  'Nommer et taguer chaque créa', 'Préparer la feuille de lancement pour l’équipe média', 'Suivre les premiers signaux et repérer les écarts',
  'Récupérer chaque jour les résultats des comptes', 'Repérer ce que les gagnantes ont en commun', 'Proposer de couper, scaler ou itérer',
  'Depuis le compte publicitaire', 'Ce que j’apporte', 'Une seule personne pour couvrir tout le cycle, diriger une équipe et l’automatiser.',
  'Tout le cycle, de mes mains', 'De la recherche au montage final et à la landing page, je peux mener une publicité à travers chaque étape moi-même.',
  'Diriger des équipes créatives', 'Je recrute, forme et dirige des équipes créatives, et mets en place workflows et standards de validation.',
  'IA et automatisation', 'Je construis des workflows de production IA, des bibliothèques de prompts et des agents qui prennent en charge le travail répétitif.',
  'Recherche', 'Stratégie', 'Scripts', 'Design', 'Vidéo IA', 'Montage', 'Landing pages', 'Analyse',
  'Personnes formées aux pubs vidéo IA', 'Nouveaux concepts par mois en moyenne', 'Années d’IA générative', 'Vues organiques de Shorts créés avec l’IA'
],
es: [
  '¿Tienes un puesto o un proyecto en mente?', 'Escríbeme por email o en LinkedIn.', 'A mano', 'Con agentes de IA',
  'Análisis: pausar, escalar, iterar',
  'Reviso cada creativo, no solo los ganadores: hook rate, hold rate, CTR, CVR, CPA y ROAS muestran qué funciona y qué no. Luego cada anuncio recibe una decisión: pausar, escalar o iterar con un nuevo hook o formato.',
  'Un agente reúne reseñas, comentarios y anuncios de la competencia, los agrupa por objeción y forma de hablar, y me entrega una selección de ángulos con fuentes.',
  'Los agentes redactan muchos hooks por ángulo y los ordenan según patrones de ganadores anteriores. Yo elijo y reescribo los mejores.',
  'Un pipeline convierte los guiones en prompts de planos y genera en lote fotogramas, clips, voz y música, así empiezo la edición desde un primer corte.',
  'Los agentes nombran y etiquetan los creativos, preparan la hoja de lanzamiento y señalan los primeros valores atípicos al equipo de medios.',
  'Un agente de reporting extrae cada día los datos de las cuentas publicitarias, compara ganadores y perdedores por hook, formato y ángulo, y propone qué pausar, escalar o iterar.',
  'Reunir reseñas, comentarios y anuncios de la competencia', 'Agrupar objeciones y frases de clientes', 'Proponer ángulos con fuentes',
  'Generar hooks para cada ángulo', 'Puntuar hooks frente a ganadores anteriores', 'Escribir guiones con la voz de la marca',
  'Convertir el guion en prompts de planos', 'Renderizar fotogramas y clips en lote', 'Unir voz, música y un primer corte',
  'Nombrar y etiquetar cada creativo', 'Preparar la hoja de lanzamiento para medios', 'Vigilar las primeras señales y marcar atípicos',
  'Extraer resultados de las cuentas cada día', 'Etiquetar lo que comparten los ganadores', 'Proponer pausar, escalar o iterar',
  'De la cuenta publicitaria', 'Lo que aporto', 'Una persona que cubre todo el ciclo, dirige un equipo y lo automatiza.',
  'Todo el ciclo, en primera persona', 'Desde la investigación hasta la edición final y la landing page, puedo llevar un anuncio por cada paso yo mismo.',
  'Dirigir equipos creativos', 'Contrato, formo y dirijo equipos creativos, y creo flujos de trabajo y estándares de revisión.',
  'IA y automatización', 'Construyo flujos de producción con IA, bibliotecas de prompts y agentes que se encargan del trabajo repetitivo.',
  'Investigación', 'Estrategia', 'Guiones', 'Diseño', 'Vídeo IA', 'Edición', 'Landing pages', 'Analítica',
  'Personas formadas en anuncios de vídeo con IA', 'Conceptos nuevos al mes, de media', 'Años con IA generativa', 'Vistas orgánicas de Shorts hechos con IA'
],
pt: [
  'Tem uma vaga ou um projeto em mente?', 'Escreva-me por email ou no LinkedIn.', 'À mão', 'Com agentes de IA',
  'Análise: pausar, escalar, iterar',
  'Analiso cada criativo, não só os vencedores: hook rate, hold rate, CTR, CVR, CPA e ROAS mostram o que funciona e o que não funciona. Depois cada anúncio recebe uma decisão: pausar, escalar ou iterar com um novo hook ou formato.',
  'Um agente recolhe avaliações, comentários e anúncios da concorrência, agrupa-os por objeção e forma de falar, e entrega-me uma seleção de ângulos com fontes.',
  'Agentes escrevem muitos hooks por ângulo e ordenam-nos segundo padrões de vencedores anteriores. Eu escolho e reescrevo os melhores.',
  'Um pipeline transforma guiões em prompts de planos e gera em lote frames, clips, voz e música, para eu começar a edição a partir de um primeiro corte.',
  'Agentes nomeiam e etiquetam criativos, preparam a folha de lançamento e assinalam os primeiros desvios à equipa de media.',
  'Um agente de reporting recolhe todos os dias os dados das contas de anúncios, compara vencedores e perdedores por hook, formato e ângulo, e propõe o que pausar, escalar ou iterar.',
  'Recolher avaliações, comentários e anúncios da concorrência', 'Agrupar objeções e frases dos clientes', 'Propor ângulos com fontes',
  'Gerar hooks para cada ângulo', 'Pontuar hooks face a vencedores anteriores', 'Escrever guiões na voz da marca',
  'Transformar o guião em prompts de planos', 'Gerar frames e clips em lote', 'Juntar voz, música e um primeiro corte',
  'Nomear e etiquetar cada criativo', 'Preparar a folha de lançamento para a media', 'Acompanhar os primeiros sinais e assinalar desvios',
  'Recolher resultados das contas todos os dias', 'Etiquetar o que os vencedores têm em comum', 'Propor pausar, escalar ou iterar',
  'Da conta de anúncios', 'O que trago', 'Uma pessoa que cobre todo o ciclo, lidera uma equipa e o automatiza.',
  'Todo o ciclo, feito por mim', 'Da pesquisa à edição final e à landing page, consigo levar um anúncio por cada passo sozinho.',
  'Liderar equipas criativas', 'Contrato, formo e lidero equipas criativas, e crio fluxos de trabalho e padrões de revisão.',
  'IA e automação', 'Crio fluxos de produção com IA, bibliotecas de prompts e agentes que assumem o trabalho repetitivo.',
  'Pesquisa', 'Estratégia', 'Guiões', 'Design', 'Vídeo IA', 'Edição', 'Landing pages', 'Análise',
  'Pessoas formadas em anúncios de vídeo com IA', 'Novos conceitos por mês, em média', 'Anos com IA generativa', 'Visualizações orgânicas de Shorts feitos com IA'
],
nl: [
  'Een functie of project in gedachten?', 'Mail me of stuur een bericht via LinkedIn.', 'Met de hand', 'Met AI-agents',
  'Analyse: stoppen, opschalen, itereren',
  'Ik bekijk elke creative, niet alleen de winnaars: hook rate, hold rate, CTR, CVR, CPA en ROAS laten zien wat werkt en wat niet. Daarna krijgt elke advertentie een besluit: stoppen, opschalen of itereren met een nieuwe hook of een nieuw format.',
  'Een agent verzamelt reviews, reacties en advertenties van concurrenten, groepeert ze op bezwaar en formulering en levert me een shortlist van invalshoeken met bronnen.',
  'Agents schrijven veel hooks per invalshoek en rangschikken ze op patronen van eerdere winnaars. Ik kies en herschrijf de sterkste.',
  'Een pipeline maakt van scripts shot-prompts en rendert frames, clips, stem en muziek in batches, zodat ik de montage begin vanuit een ruwe versie.',
  'Agents benoemen en taggen creatives, bereiden de launch-sheet voor en markeren vroege uitschieters voor het mediateam.',
  'Een rapportage-agent haalt dagelijks data uit de advertentieaccounts, vergelijkt winnaars en verliezers op hook, format en invalshoek en stelt voor wat te stoppen, op te schalen of te itereren.',
  'Reviews, reacties en concurrentieadvertenties verzamelen', 'Bezwaren en klantformuleringen clusteren', 'Invalshoeken met bronnen opstellen',
  'Hooks genereren per invalshoek', 'Hooks scoren tegen eerdere winnaars', 'Scripts schrijven in de merkstem',
  'Het script omzetten in shot-prompts', 'Frames en clips in batches renderen', 'Stem, muziek en een ruwe montage samenvoegen',
  'Elke creative benoemen en taggen', 'De launch-sheet voor het mediateam maken', 'Vroege signalen volgen en uitschieters markeren',
  'Dagelijks resultaten uit de accounts halen', 'Taggen wat winnaars gemeen hebben', 'Stoppen, opschalen of itereren voorstellen',
  'Uit het advertentieaccount', 'Wat ik meebreng', 'Eén persoon die de hele cyclus dekt, een team leidt en het automatiseert.',
  'De hele cyclus, zelf gedaan', 'Van onderzoek tot de eindmontage en de landingspagina kan ik een advertentie zelf door elke stap brengen.',
  'Creatieve teams leiden', 'Ik werf, train en leid creatieve teams en zet workflows en reviewstandaarden op.',
  'AI en automatisering', 'Ik bouw AI-productieworkflows, promptbibliotheken en agents die het repetitieve werk overnemen.',
  'Onderzoek', 'Strategie', 'Scripts', 'Design', 'AI-video', 'Montage', 'Landingspagina’s', 'Analyse',
  'Mensen getraind in AI-videoadvertenties', 'Nieuwe concepten per maand, gemiddeld', 'Jaar met generatieve AI', 'Organische views op AI-Shorts'
],
da: [
  'Har du en stilling eller et projekt i tankerne?', 'Skriv til mig på e-mail eller LinkedIn.', 'I hånden', 'Med AI-agenter',
  'Analyse: stop, skaler, iterer',
  'Jeg gennemgår hver kreativ, ikke kun vinderne: hook rate, hold rate, CTR, CVR, CPA og ROAS viser, hvad der virker, og hvad der ikke gør. Derefter får hver annonce en beslutning: stop, skaler eller iterer med et nyt hook eller format.',
  'En agent samler anmeldelser, kommentarer og konkurrenters annoncer, grupperer dem efter indvendinger og formuleringer og giver mig en shortlist af vinkler med kilder.',
  'Agenter skriver mange hooks pr. vinkel og rangerer dem efter mønstre fra tidligere vindere. Jeg vælger og omskriver de stærkeste.',
  'En pipeline gør manuskripter til shot-prompts og renderer billeder, klip, stemme og musik i batches, så jeg starter redigeringen fra en grovklipning.',
  'Agenter navngiver og tagger kreativer, forbereder launch-arket og markerer tidlige afvigere for medieteamet.',
  'En rapporteringsagent henter dagligt data fra annoncekontiene, sammenligner vindere og tabere efter hook, format og vinkel og foreslår, hvad der skal stoppes, skaleres eller itereres.',
  'Indsamle anmeldelser, kommentarer og konkurrentannoncer', 'Gruppere indvendinger og kundernes formuleringer', 'Udkaste vinkler med kilder',
  'Generere hooks til hver vinkel', 'Score hooks mod tidligere vindere', 'Skrive manuskripter i brandets stemme',
  'Omsætte manuskriptet til shot-prompts', 'Rendere billeder og klip i batches', 'Samle stemme, musik og en grovklipning',
  'Navngive og tagge hver kreativ', 'Lave launch-arket til medieteamet', 'Følge tidlige signaler og markere afvigere',
  'Hente resultater fra kontiene dagligt', 'Tagge hvad vinderne har til fælles', 'Foreslå stop, skalering eller iteration',
  'Fra annoncekontoen', 'Det bringer jeg med', 'Én person, der dækker hele cyklussen, leder et team og automatiserer det.',
  'Hele cyklussen, selv', 'Fra research til den endelige redigering og landingssiden kan jeg selv føre en annonce gennem hvert trin.',
  'Leder kreative teams', 'Jeg ansætter, træner og leder kreative teams og sætter workflows og reviewstandarder op.',
  'AI og automatisering', 'Jeg bygger AI-produktionsworkflows, promptbiblioteker og agenter, der overtager det gentagne arbejde.',
  'Research', 'Strategi', 'Manuskripter', 'Design', 'AI-video', 'Redigering', 'Landingssider', 'Analyse',
  'Personer trænet i AI-videoannoncer', 'Nye koncepter om måneden i snit', 'År med generativ AI', 'Organiske visninger på AI-Shorts'
],
nb: [
  'Har du en stilling eller et prosjekt i tankene?', 'Skriv til meg på e-post eller LinkedIn.', 'For hånd', 'Med AI-agenter',
  'Analyse: stopp, skaler, iterer',
  'Jeg går gjennom hver kreativ, ikke bare vinnerne: hook rate, hold rate, CTR, CVR, CPA og ROAS viser hva som fungerer og hva som ikke gjør det. Deretter får hver annonse en beslutning: stopp, skaler eller iterer med en ny hook eller et nytt format.',
  'En agent samler anmeldelser, kommentarer og konkurrentenes annonser, grupperer dem etter innvendinger og formuleringer og gir meg en kortliste med vinkler og kilder.',
  'Agenter skriver mange hooks per vinkel og rangerer dem etter mønstre fra tidligere vinnere. Jeg velger og skriver om de sterkeste.',
  'En pipeline gjør manus om til shot-prompter og rendrer bilder, klipp, stemme og musikk i batcher, slik at jeg starter klippingen fra et grovklipp.',
  'Agenter navngir og tagger kreativer, forbereder lanseringsarket og markerer tidlige avvik for medieteamet.',
  'En rapporteringsagent henter daglig data fra annonsekontoene, sammenligner vinnere og tapere etter hook, format og vinkel og foreslår hva som skal stoppes, skaleres eller itereres.',
  'Samle anmeldelser, kommentarer og konkurrentannonser', 'Gruppere innvendinger og kundenes formuleringer', 'Lage utkast til vinkler med kilder',
  'Generere hooks for hver vinkel', 'Score hooks mot tidligere vinnere', 'Skrive manus i merkevarens stemme',
  'Gjøre manuset om til shot-prompter', 'Rendre bilder og klipp i batcher', 'Sette sammen stemme, musikk og grovklipp',
  'Navngi og tagge hver kreativ', 'Lage lanseringsarket til medieteamet', 'Følge tidlige signaler og markere avvik',
  'Hente resultater fra kontoene daglig', 'Tagge hva vinnerne har felles', 'Foreslå stopp, skalering eller iterasjon',
  'Fra annonsekontoen', 'Dette tar jeg med meg', 'Én person som dekker hele syklusen, leder et team og automatiserer det.',
  'Hele syklusen, selv', 'Fra research til endelig klipp og landingsside kan jeg selv ta en annonse gjennom hvert steg.',
  'Leder kreative team', 'Jeg ansetter, lærer opp og leder kreative team og setter opp arbeidsflyt og standarder for gjennomgang.',
  'AI og automatisering', 'Jeg bygger AI-produksjonsflyt, promptbiblioteker og agenter som tar over det repeterende arbeidet.',
  'Research', 'Strategi', 'Manus', 'Design', 'AI-video', 'Klipping', 'Landingssider', 'Analyse',
  'Personer opplært i AI-videoannonser', 'Nye konsepter i måneden i snitt', 'År med generativ AI', 'Organiske visninger på AI-Shorts'
],
sv: [
  'Har du en tjänst eller ett projekt i åtanke?', 'Skriv till mig via e-post eller LinkedIn.', 'För hand', 'Med AI-agenter',
  'Analys: stoppa, skala, iterera',
  'Jag går igenom varje kreativ, inte bara vinnarna: hook rate, hold rate, CTR, CVR, CPA och ROAS visar vad som fungerar och vad som inte gör det. Sedan får varje annons ett beslut: stoppa, skala eller iterera med en ny hook eller ett nytt format.',
  'En agent samlar recensioner, kommentarer och konkurrenters annonser, grupperar dem efter invändningar och formuleringar och ger mig en kortlista med vinklar och källor.',
  'Agenter skriver många hooks per vinkel och rangordnar dem efter mönster från tidigare vinnare. Jag väljer och skriver om de starkaste.',
  'En pipeline gör manus till shot-promptar och renderar bilder, klipp, röst och musik i batcher, så att jag börjar redigeringen från en grovklippning.',
  'Agenter namnger och taggar kreativer, förbereder lanseringsarket och flaggar tidiga avvikelser för medieteamet.',
  'En rapportagent hämtar dagligen data från annonskontona, jämför vinnare och förlorare efter hook, format och vinkel och föreslår vad som ska stoppas, skalas eller itereras.',
  'Samla recensioner, kommentarer och konkurrentannonser', 'Gruppera invändningar och kundernas formuleringar', 'Skissa vinklar med källor',
  'Generera hooks för varje vinkel', 'Poängsätta hooks mot tidigare vinnare', 'Skriva manus i varumärkets röst',
  'Göra om manuset till shot-promptar', 'Rendera bilder och klipp i batcher', 'Sätta ihop röst, musik och grovklipp',
  'Namnge och tagga varje kreativ', 'Ta fram lanseringsarket till medieteamet', 'Bevaka tidiga signaler och flagga avvikelser',
  'Hämta resultat från kontona dagligen', 'Tagga vad vinnarna har gemensamt', 'Föreslå stopp, skalning eller iteration',
  'Från annonskontot', 'Det här tar jag med mig', 'En person som täcker hela cykeln, leder ett team och automatiserar det.',
  'Hela cykeln, själv', 'Från research till slutredigering och landningssida kan jag själv ta en annons genom varje steg.',
  'Leder kreativa team', 'Jag rekryterar, utbildar och leder kreativa team och sätter upp arbetsflöden och granskningsstandarder.',
  'AI och automatisering', 'Jag bygger AI-produktionsflöden, promptbibliotek och agenter som tar över det repetitiva arbetet.',
  'Research', 'Strategi', 'Manus', 'Design', 'AI-video', 'Redigering', 'Landningssidor', 'Analys',
  'Personer utbildade i AI-videoannonser', 'Nya koncept per månad i snitt', 'År med generativ AI', 'Organiska visningar på AI-Shorts'
],
fi: [
  'Onko mielessä tehtävä tai projekti?', 'Kirjoita minulle sähköpostilla tai LinkedInissä.', 'Käsin', 'AI-agenteilla',
  'Analyysi: lopeta, skaalaa, iteroi',
  'Käyn läpi jokaisen mainoksen, en vain voittajia: hook rate, hold rate, CTR, CVR, CPA ja ROAS näyttävät, mikä toimii ja mikä ei. Sitten jokainen mainos saa päätöksen: lopeta, skaalaa tai iteroi uudella koukulla tai formaatilla.',
  'Agentti kerää arvosteluja, kommentteja ja kilpailijoiden mainoksia, ryhmittelee ne vastaväitteiden ja sanavalintojen mukaan ja antaa minulle lyhytlistan kulmista lähteineen.',
  'Agentit kirjoittavat useita koukkuja kulmaa kohden ja järjestävät ne aiempien voittajien mallien mukaan. Valitsen ja kirjoitan vahvimmat uudelleen.',
  'Putki muuttaa käsikirjoitukset kuvaprompteiksi ja renderöi kuvat, klipit, äänen ja musiikin erissä, joten aloitan editoinnin raakaversiosta.',
  'Agentit nimeävät ja tägäävät mainokset, valmistelevat julkaisutaulukon ja merkitsevät varhaiset poikkeamat mediatiimille.',
  'Raportointiagentti hakee päivittäin datan mainostileiltä, vertaa voittajia ja häviäjiä koukun, formaatin ja kulman mukaan ja ehdottaa, mitä lopetetaan, skaalataan tai iteroidaan.',
  'Kerää arvostelut, kommentit ja kilpailijoiden mainokset', 'Ryhmittele vastaväitteet ja asiakkaiden ilmaisut', 'Luonnostele kulmat lähteineen',
  'Luo koukut jokaiselle kulmalle', 'Pisteytä koukut aiempia voittajia vasten', 'Kirjoita käsikirjoitukset brändin äänellä',
  'Muuta käsikirjoitus kuvaprompteiksi', 'Renderöi kuvat ja klipit erissä', 'Kokoa ääni, musiikki ja raakaversio',
  'Nimeä ja tägää jokainen mainos', 'Laadi julkaisutaulukko mediatiimille', 'Seuraa varhaisia signaaleja ja merkitse poikkeamat',
  'Hae tulokset tileiltä päivittäin', 'Tägää voittajien yhteiset piirteet', 'Ehdota lopetusta, skaalausta tai iterointia',
  'Mainostililtä', 'Mitä tuon mukanani', 'Yksi ihminen, joka kattaa koko syklin, johtaa tiimiä ja automatisoi sen.',
  'Koko sykli, itse tehtynä', 'Tutkimuksesta viimeiseen editointiin ja laskeutumissivuun vien mainoksen itse jokaisen vaiheen läpi.',
  'Luovien tiimien johtaminen', 'Rekrytoin, koulutan ja johdan luovia tiimejä sekä rakennan työnkulut ja tarkastusstandardit.',
  'AI ja automaatio', 'Rakennan AI-tuotannon työnkulkuja, promptikirjastoja ja agentteja, jotka hoitavat toistuvan työn.',
  'Tutkimus', 'Strategia', 'Käsikirjoitukset', 'Design', 'AI-video', 'Editointi', 'Laskeutumissivut', 'Analytiikka',
  'AI-videomainoksiin koulutetut henkilöt', 'Uutta konseptia kuukaudessa keskimäärin', 'Vuotta generatiivista AI:ta', 'Orgaanista katselukertaa AI-Shortseilla'
],
uk: [
  'Маєте вакансію чи проєкт?', 'Напишіть мені поштою або в LinkedIn.', 'Вручну', 'З AI-агентами',
  'Аналіз: вимкнути, масштабувати, ітерувати',
  'Я розбираю кожен креатив, а не лише переможців: hook rate, hold rate, CTR, CVR, CPA і ROAS показують, що працює, а що ні. Потім кожна реклама отримує рішення: вимкнути, масштабувати або ітерувати з новим хуком чи форматом.',
  'Агент збирає відгуки, коментарі та рекламу конкурентів, групує їх за запереченнями й формулюваннями та віддає мені добірку кутів із джерелами.',
  'Агенти пишуть багато хуків на кожен кут і ранжують їх за патернами минулих переможців. Я обираю й переписую найсильніші.',
  'Пайплайн перетворює сценарії на промпти для кадрів і пакетно рендерить кадри, кліпи, голос і музику, тож монтаж я починаю з чорнового збирання.',
  'Агенти називають і тегують креативи, готують таблицю запуску та позначають ранні відхилення для медійної команди.',
  'Агент звітності щодня забирає дані з рекламних кабінетів, порівнює переможців і невдалі креативи за хуком, форматом і кутом та пропонує, що вимкнути, масштабувати чи ітерувати.',
  'Зібрати відгуки, коментарі й рекламу конкурентів', 'Згрупувати заперечення й слова клієнтів', 'Запропонувати кути з джерелами',
  'Згенерувати хуки для кожного кута', 'Оцінити хуки за минулими переможцями', 'Написати сценарії голосом бренду',
  'Розкласти сценарій на промпти кадрів', 'Пакетно відрендерити кадри й кліпи', 'Зібрати голос, музику й чорновий монтаж',
  'Назвати й протегувати кожен креатив', 'Підготувати таблицю запуску для медійників', 'Стежити за ранніми сигналами й позначати відхилення',
  'Щодня забирати результати з кабінетів', 'Тегувати спільне в переможців', 'Пропонувати вимкнути, масштабувати чи ітерувати',
  'З рекламного кабінету', 'Що я даю команді', 'Одна людина, яка закриває весь цикл, керує командою й автоматизує роботу.',
  'Повний цикл власноруч', 'Від дослідження до фінального монтажу й лендингу я можу сам провести рекламу через кожен етап.',
  'Керую креативними командами', 'Наймаю, навчаю й веду креативні команди, вибудовую процеси та стандарти перевірки.',
  'AI та автоматизація', 'Будую AI-процеси продакшну, бібліотеки промптів і агентів, які беруть на себе рутину.',
  'Дослідження', 'Стратегія', 'Сценарії', 'Дизайн', 'AI-відео', 'Монтаж', 'Лендинги', 'Аналітика',
  'Людей навчив AI-відеорекламі', 'Нових концепцій на місяць у середньому', 'Роки в генеративному AI', 'Органічних переглядів AI-Shorts'
],
pl: [
  'Masz na myśli stanowisko lub projekt?', 'Napisz do mnie mailem albo na LinkedIn.', 'Ręcznie', 'Z agentami AI',
  'Analiza: wyłącz, skaluj, iteruj',
  'Analizuję każdą kreację, nie tylko zwycięskie: hook rate, hold rate, CTR, CVR, CPA i ROAS pokazują, co działa, a co nie. Potem każda reklama dostaje decyzję: wyłączyć, skalować albo iterować z nowym hookiem lub formatem.',
  'Agent zbiera opinie, komentarze i reklamy konkurencji, grupuje je według obiekcji i sformułowań i przekazuje mi listę kątów ze źródłami.',
  'Agenci piszą wiele hooków na każdy kąt i układają je według wzorców wcześniejszych zwycięzców. Ja wybieram i przepisuję najmocniejsze.',
  'Pipeline zamienia scenariusze w prompty ujęć i hurtowo renderuje kadry, klipy, głos i muzykę, więc montaż zaczynam od wstępnej wersji.',
  'Agenci nazywają i tagują kreacje, przygotowują arkusz startowy i oznaczają wczesne odchylenia dla zespołu mediowego.',
  'Agent raportowy codziennie pobiera dane z kont reklamowych, porównuje zwycięzców i przegranych według hooka, formatu i kąta i proponuje, co wyłączyć, skalować lub iterować.',
  'Zebrać opinie, komentarze i reklamy konkurencji', 'Pogrupować obiekcje i słowa klientów', 'Zaproponować kąty ze źródłami',
  'Wygenerować hooki dla każdego kąta', 'Ocenić hooki względem wcześniejszych zwycięzców', 'Napisać scenariusze głosem marki',
  'Rozpisać scenariusz na prompty ujęć', 'Hurtowo wyrenderować kadry i klipy', 'Złożyć głos, muzykę i wstępny montaż',
  'Nazwać i otagować każdą kreację', 'Przygotować arkusz startowy dla zespołu mediowego', 'Śledzić wczesne sygnały i oznaczać odchylenia',
  'Codziennie pobierać wyniki z kont', 'Tagować, co łączy zwycięzców', 'Proponować wyłączenie, skalowanie lub iterację',
  'Z konta reklamowego', 'Co wnoszę', 'Jedna osoba, która obejmuje cały cykl, prowadzi zespół i go automatyzuje.',
  'Cały cykl, samodzielnie', 'Od researchu po finalny montaż i landing page mogę sam przeprowadzić reklamę przez każdy etap.',
  'Prowadzę zespoły kreatywne', 'Rekrutuję, szkolę i prowadzę zespoły kreatywne, ustawiam procesy i standardy akceptacji.',
  'AI i automatyzacja', 'Buduję procesy produkcji z AI, biblioteki promptów i agentów, którzy przejmują powtarzalną pracę.',
  'Research', 'Strategia', 'Scenariusze', 'Design', 'Wideo AI', 'Montaż', 'Landing page', 'Analityka',
  'Osób przeszkolonych z reklam wideo AI', 'Nowych koncepcji miesięcznie średnio', 'Lata z generatywnym AI', 'Organicznych wyświetleń Shorts z AI'
]
};

for (const [code, values] of Object.entries(v6Locales)) {
  if (values.length !== v6Keys.length) console.warn('copy-v6: key count mismatch in', code, values.length);
  v6Keys.forEach((key, index) => { locales[code].ui[key] = values[index]; });
}

/* 13 Dec 2026: team facts reworded on Barys's request, Aesop films in the case sheet. */
const v6bKeys = ['fUgc', 'fCreatives', 'filmsTitle'];
const v6b = {
  en: ['UGC creators I directed', 'Creatives a week with my team, at peak', 'The films I made'],
  de: ['UGC-Creator unter meiner Regie', 'Creatives pro Woche mit meinem Team, in der Spitze', 'Meine Filme'],
  fr: ['Créateurs UGC que j’ai dirigés', 'Créas par semaine avec mon équipe, au pic', 'Les films que j’ai réalisés'],
  es: ['Creadores UGC que dirigí', 'Creatividades por semana con mi equipo, en el pico', 'Las películas que hice'],
  pt: ['Criadores UGC que dirigi', 'Criativos por semana com a minha equipa, no pico', 'Os filmes que fiz'],
  nl: ['UGC-creators die ik regisseerde', 'Creatives per week met mijn team, op de piek', 'De films die ik maakte'],
  da: ['UGC-skabere, jeg instruerede', 'Kreativer om ugen med mit team, på toppen', 'Filmene, jeg lavede'],
  nb: ['UGC-skapere jeg regisserte', 'Kreativer i uken med teamet mitt, på topp', 'Filmene jeg laget'],
  sv: ['UGC-kreatörer jag regisserade', 'Kreativ i veckan med mitt team, som mest', 'Filmerna jag gjorde'],
  fi: ['Ohjaamani UGC-tekijät', 'Mainosta viikossa tiimini kanssa, huipussaan', 'Tekemäni elokuvat'],
  uk: ['UGC-креаторів під моєю режисурою', 'Креативів на тиждень з командою, на піку', 'Фільми, які я зробив'],
  pl: ['Twórców UGC, których reżyserowałem', 'Kreacji tygodniowo z moim zespołem, w szczycie', 'Filmy, które zrobiłem']
};
Object.entries(v6b).forEach(([code, values]) => {
  if (!locales[code]) return;
  v6bKeys.forEach((key, index) => { locales[code].ui[key] = values[index]; });
});

/* 13 Dec 2026: the samples section says plainly that these are Barys's own ads. */
const v6c = {
  en: ['Video ads I made', 'My ads'],
  de: ['Videoanzeigen, die ich gemacht habe', 'Meine Ads'],
  fr: ['Publicités vidéo que j’ai créées', 'Mes pubs'],
  es: ['Anuncios en vídeo que he creado', 'Mis anuncios'],
  pt: ['Anúncios em vídeo que criei', 'Os meus anúncios'],
  nl: ['Videoadvertenties die ik heb gemaakt', 'Mijn ads'],
  da: ['Videoannoncer, jeg har lavet', 'Mine annoncer'],
  nb: ['Videoannonser jeg har laget', 'Mine annonser'],
  sv: ['Videoannonser jag har gjort', 'Mina annonser'],
  fi: ['Tekemiäni videomainoksia', 'Mainokseni'],
  uk: ['Відеореклама, яку я створив', 'Моя реклама'],
  pl: ['Reklamy wideo, które stworzyłem', 'Moje reklamy']
};
Object.entries(v6c).forEach(([code, [title, nav]]) => {
  if (!locales[code]) return;
  locales[code].ui.reelTitle = title;
  locales[code].ui.creative = nav;
});

const adResultsTitles = {
  en: 'Creative performance', de: 'Performance der Werbemittel', fr: 'Performances des créations publicitaires',
  es: 'Rendimiento de las creatividades', pt: 'Desempenho dos criativos', nl: 'Prestaties van advertentiecreaties',
  da: 'Annoncematerialets resultater', nb: 'Resultater for annonsemateriell', sv: 'Resultat för annonsmaterial',
  fi: 'Mainosaineistojen tulokset', uk: 'Результати креативів', pl: 'Wyniki kreacji reklamowych'
};
for (const [code, title] of Object.entries(adResultsTitles)) locales[code].ui.adResults = title;
