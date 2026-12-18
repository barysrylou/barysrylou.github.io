'use strict';
/* v8 strings (17 Dec 2026): the VSL, static ads and creative briefs blocks. Loaded after copy-final.js. */
const v8Keys = ['vslTitle', 'vslSub', 'vslUgc', 'vslStory', 'vslTestimonial', 'vslDrama', 'vslLong', 'vslShort',
  'staticTitle', 'staticSub', 'concept', 'briefsTitle', 'briefsSub', 'readBrief', 'briefNote'];
const v8Locales = {
  en: ['Video sales letters', 'Longer ads that tell the whole story: a hook, the problem, proof and the offer.', 'UGC · reply to a comment', 'Story-led VSL', 'Testimonial-style VSL', 'Drama-style VSL', 'Long form', 'Short form',
    'Static ads', 'Image ads for Meta, from online courses to B2B software.', 'Concept', 'Creative briefs', 'How I brief an ad before production: audience, insight, hooks, structure and a test plan.', 'Read the brief', 'A sample brief written for this portfolio from public product facts. I write briefs in English, the way teams use them.'],
  de: ['Video Sales Letters', 'Längere Anzeigen, die die ganze Geschichte erzählen: Hook, Problem, Beweis und Angebot.', 'UGC · Antwort auf einen Kommentar', 'Story-VSL', 'VSL im Testimonial-Stil', 'VSL im Drama-Stil', 'Langform', 'Kurzform',
    'Statische Anzeigen', 'Bildanzeigen für Meta, von Onlinekursen bis B2B-Software.', 'Konzept', 'Creative Briefs', 'So briefe ich eine Anzeige vor der Produktion: Zielgruppe, Insight, Hooks, Aufbau und Testplan.', 'Briefing lesen', 'Ein Beispiel-Briefing für dieses Portfolio, auf Basis öffentlicher Produktinformationen. Briefings schreibe ich auf Englisch, so wie Teams sie nutzen.'],
  fr: ['Video sales letters', 'Des pubs plus longues qui racontent toute l’histoire : accroche, problème, preuve et offre.', 'UGC · réponse à un commentaire', 'VSL narrative', 'VSL façon témoignage', 'VSL façon fiction', 'Format long', 'Format court',
    'Pubs statiques', 'Des pubs image pour Meta, des formations en ligne aux logiciels B2B.', 'Concept', 'Briefs créatifs', 'Comment je briefe une pub avant la production : audience, insight, accroches, structure et plan de test.', 'Lire le brief', 'Un exemple de brief rédigé pour ce portfolio à partir d’informations publiques sur le produit. J’écris mes briefs en anglais, comme les équipes les utilisent.'],
  es: ['Video sales letters', 'Anuncios más largos que cuentan toda la historia: gancho, problema, prueba y oferta.', 'UGC · respuesta a un comentario', 'VSL narrativo', 'VSL tipo testimonio', 'VSL tipo drama', 'Formato largo', 'Formato corto',
    'Anuncios estáticos', 'Anuncios de imagen para Meta, de cursos online a software B2B.', 'Concepto', 'Briefs creativos', 'Cómo preparo el brief de un anuncio antes de producirlo: audiencia, insight, ganchos, estructura y plan de test.', 'Leer el brief', 'Un brief de ejemplo escrito para este portfolio con datos públicos del producto. Escribo los briefs en inglés, como los usan los equipos.'],
  pt: ['Video sales letters', 'Anúncios mais longos que contam a história toda: gancho, problema, prova e oferta.', 'UGC · resposta a um comentário', 'VSL narrativo', 'VSL estilo testemunho', 'VSL estilo drama', 'Formato longo', 'Formato curto',
    'Anúncios estáticos', 'Anúncios de imagem para a Meta, de cursos online a software B2B.', 'Conceito', 'Briefings criativos', 'Como faço o briefing de um anúncio antes da produção: público, insight, ganchos, estrutura e plano de teste.', 'Ler o briefing', 'Um briefing de exemplo escrito para este portfólio com informação pública do produto. Escrevo os briefings em inglês, como as equipas os usam.'],
  nl: ['Video sales letters', 'Langere advertenties die het hele verhaal vertellen: hook, probleem, bewijs en aanbod.', 'UGC · antwoord op een reactie', 'Story-VSL', 'VSL in testimonialstijl', 'VSL in dramastijl', 'Lang formaat', 'Kort formaat',
    'Statische advertenties', 'Beeldadvertenties voor Meta, van online cursussen tot B2B-software.', 'Concept', 'Creative briefs', 'Hoe ik een advertentie brief vóór de productie: doelgroep, insight, hooks, opbouw en testplan.', 'Lees de brief', 'Een voorbeeldbrief voor dit portfolio, op basis van openbare productinformatie. Ik schrijf briefs in het Engels, zoals teams ze gebruiken.'],
  da: ['Video sales letters', 'Længere annoncer, der fortæller hele historien: hook, problem, bevis og tilbud.', 'UGC · svar på en kommentar', 'Historiedrevet VSL', 'VSL i testimonial-stil', 'VSL i drama-stil', 'Langt format', 'Kort format',
    'Statiske annoncer', 'Billedannoncer til Meta, fra onlinekurser til B2B-software.', 'Koncept', 'Kreative briefs', 'Sådan brief’er jeg en annonce før produktion: målgruppe, indsigt, hooks, struktur og testplan.', 'Læs briefet', 'Et eksempel på et brief skrevet til denne portfolio ud fra offentlige produktoplysninger. Jeg skriver briefs på engelsk, som teams bruger dem.'],
  nb: ['Video sales letters', 'Lengre annonser som forteller hele historien: hook, problem, bevis og tilbud.', 'UGC · svar på en kommentar', 'Historiedrevet VSL', 'VSL i testimonial-stil', 'VSL i drama-stil', 'Langt format', 'Kort format',
    'Statiske annonser', 'Bildeannonser for Meta, fra nettkurs til B2B-programvare.', 'Konsept', 'Kreative briefer', 'Slik brifer jeg en annonse før produksjon: målgruppe, innsikt, hooks, struktur og testplan.', 'Les briefen', 'En eksempelbrief skrevet for denne porteføljen ut fra offentlig produktinformasjon. Jeg skriver briefer på engelsk, slik team bruker dem.'],
  sv: ['Video sales letters', 'Längre annonser som berättar hela historien: hook, problem, bevis och erbjudande.', 'UGC · svar på en kommentar', 'Berättande VSL', 'VSL i testimonial-stil', 'VSL i dramastil', 'Långt format', 'Kort format',
    'Statiska annonser', 'Bildannonser för Meta, från onlinekurser till B2B-mjukvara.', 'Koncept', 'Kreativa briefer', 'Så briefar jag en annons före produktion: målgrupp, insikt, hooks, struktur och testplan.', 'Läs briefen', 'En exempelbrief skriven för den här portfolion utifrån offentlig produktinformation. Jag skriver briefer på engelska, så som team använder dem.'],
  fi: ['Video sales letterit', 'Pidempiä mainoksia, jotka kertovat koko tarinan: koukku, ongelma, todiste ja tarjous.', 'UGC · vastaus kommenttiin', 'Tarinallinen VSL', 'Suosittelutyylinen VSL', 'Draamatyylinen VSL', 'Pitkä muoto', 'Lyhyt muoto',
    'Kuvamainokset', 'Kuvamainoksia Metaan verkkokursseista B2B-ohjelmistoihin.', 'Konsepti', 'Luovat briefit', 'Näin briiffaan mainoksen ennen tuotantoa: kohderyhmä, oivallus, koukut, rakenne ja testisuunnitelma.', 'Lue brief', 'Esimerkkibrief, jonka kirjoitin tätä portfoliota varten julkisten tuotetietojen pohjalta. Kirjoitan briefit englanniksi, kuten tiimit niitä käyttävät.'],
  uk: ['Video sales letters (VSL)', 'Довші ролики, що розповідають усю історію: хук, проблема, доказ і пропозиція.', 'UGC · відповідь на коментар', 'Сюжетний VSL', 'VSL у форматі відгуку', 'VSL у форматі драми', 'Довгий формат', 'Короткий формат',
    'Статична реклама', 'Банери для Meta: від онлайн-курсів до B2B-софту.', 'Концепт', 'Креативні брифи', 'Як я пишу бриф на рекламу до продакшену: аудиторія, інсайт, хуки, структура і план тесту.', 'Читати бриф', 'Приклад брифу, написаний для цього портфоліо на основі публічних даних про продукт. Брифи я пишу англійською, як ними користуються команди.'],
  pl: ['Video sales letters', 'Dłuższe reklamy, które opowiadają całą historię: hook, problem, dowód i ofertę.', 'UGC · odpowiedź na komentarz', 'Fabularny VSL', 'VSL w stylu opinii', 'VSL w stylu dramy', 'Długi format', 'Krótki format',
    'Reklamy statyczne', 'Reklamy graficzne na Metę: od kursów online po oprogramowanie B2B.', 'Koncept', 'Briefy kreatywne', 'Jak briefuję reklamę przed produkcją: grupa docelowa, insight, hooki, struktura i plan testów.', 'Czytaj brief', 'Przykładowy brief napisany do tego portfolio na podstawie publicznych informacji o produkcie. Briefy piszę po angielsku, tak jak korzystają z nich zespoły.'],
  ru: ['VSL-ролики', 'Длинные рекламные ролики, которые рассказывают всю историю: хук, проблема, доказательства и оффер.', 'UGC · ответ на комментарий', 'Сюжетный VSL', 'VSL в формате отзыва', 'VSL в формате драмы', 'Длинный формат', 'Короткий формат',
    'Статичные креативы', 'Баннеры для Meta: от онлайн-курсов до B2B-софта.', 'Концепт', 'Креативные брифы', 'Как я пишу бриф на рекламу до продакшна: аудитория, инсайт, хуки, структура и план теста.', 'Читать бриф', 'Пример брифа, написанный для этого портфолио на основе публичных данных о продукте. Брифы я пишу на английском, так ими пользуются команды.']
};
for (const [code, values] of Object.entries(v8Locales)) {
  if (!locales[code]) continue;
  v8Keys.forEach((key, i) => { locales[code].ui[key] = values[i]; });
}

/* Top menu (18 Dec 2026) and general VSL niches (Beauty, Anti-aging, Skincare, iGaming). */
const navKeys = ['navCases', 'navVideo', 'navVsl', 'navStatic', 'navBriefs', 'navSkills', 'navProcess', 'vslBeauty', 'vslAntiAge', 'vslSkincare', 'vslIgaming'];
const navLocales = {
  en: ['Cases', 'Video ads', 'VSL', 'Static ads', 'Briefs', 'Expertise', 'Process', 'Beauty', 'Anti-aging', 'Skincare', 'iGaming'],
  de: ['Cases', 'Videoanzeigen', 'VSL', 'Statische Anzeigen', 'Briefings', 'Expertise', 'Prozess', 'Beauty', 'Anti-Aging', 'Hautpflege', 'iGaming'],
  fr: ['Études de cas', 'Pubs vidéo', 'VSL', 'Pubs statiques', 'Briefs', 'Expertise', 'Méthode', 'Beauté', 'Anti-âge', 'Soin de la peau', 'iGaming'],
  es: ['Casos', 'Anuncios en vídeo', 'VSL', 'Anuncios estáticos', 'Briefs', 'Experiencia', 'Proceso', 'Belleza', 'Antiedad', 'Cuidado de la piel', 'iGaming'],
  pt: ['Casos', 'Anúncios em vídeo', 'VSL', 'Anúncios estáticos', 'Briefings', 'Competências', 'Processo', 'Beleza', 'Antienvelhecimento', 'Cuidados de pele', 'iGaming'],
  nl: ['Cases', 'Video-ads', 'VSL', 'Statische ads', 'Briefs', 'Expertise', 'Werkwijze', 'Beauty', 'Anti-aging', 'Huidverzorging', 'iGaming'],
  da: ['Cases', 'Videoannoncer', 'VSL', 'Statiske annoncer', 'Briefs', 'Kompetencer', 'Proces', 'Skønhed', 'Anti-age', 'Hudpleje', 'iGaming'],
  nb: ['Caser', 'Videoannonser', 'VSL', 'Statiske annonser', 'Briefer', 'Kompetanse', 'Prosess', 'Skjønnhet', 'Anti-age', 'Hudpleie', 'iGaming'],
  sv: ['Case', 'Videoannonser', 'VSL', 'Statiska annonser', 'Briefer', 'Kompetens', 'Process', 'Skönhet', 'Anti-age', 'Hudvård', 'iGaming'],
  fi: ['Asiakastyöt', 'Videomainokset', 'VSL', 'Kuvamainokset', 'Briefit', 'Osaaminen', 'Prosessi', 'Kauneus', 'Anti-age', 'Ihonhoito', 'iGaming'],
  uk: ['Кейси', 'Відеореклама', 'VSL', 'Статика', 'Брифи', 'Експертиза', 'Процес', 'Б’юті', 'Антиейдж', 'Догляд за шкірою', 'iGaming'],
  pl: ['Case studies', 'Reklamy wideo', 'VSL', 'Reklamy statyczne', 'Briefy', 'Kompetencje', 'Proces', 'Beauty', 'Anti-aging', 'Pielęgnacja skóry', 'iGaming'],
  ru: ['Кейсы', 'Видеореклама', 'VSL', 'Статика', 'Брифы', 'Экспертиза', 'Процесс', 'Бьюти', 'Антиэйдж', 'Уход за кожей', 'iGaming']
};
for (const [code, values] of Object.entries(navLocales)) {
  if (!locales[code]) continue;
  navKeys.forEach((key, i) => { locales[code].ui[key] = values[i]; });
}

/* VSL niche groups (18 Dec 2026): Beauty & Cosmetics, Skincare & Cosmetics, iGaming. */
const nicheLocales = {
  en: ['Beauty & Cosmetics', 'Skincare & Cosmetics'],
  de: ['Beauty & Kosmetik', 'Hautpflege & Kosmetik'],
  fr: ['Beauté & cosmétiques', 'Soins de la peau & cosmétiques'],
  es: ['Belleza y cosmética', 'Cuidado de la piel y cosmética'],
  pt: ['Beleza e cosmética', 'Cuidados de pele e cosmética'],
  nl: ['Beauty & cosmetica', 'Huidverzorging & cosmetica'],
  da: ['Skønhed & kosmetik', 'Hudpleje & kosmetik'],
  nb: ['Skjønnhet og kosmetikk', 'Hudpleie og kosmetikk'],
  sv: ['Skönhet & kosmetika', 'Hudvård & kosmetika'],
  fi: ['Kauneus ja kosmetiikka', 'Ihonhoito ja kosmetiikka'],
  uk: ['Б’юті та косметика', 'Догляд за шкірою та косметика'],
  pl: ['Beauty i kosmetyki', 'Pielęgnacja skóry i kosmetyki'],
  ru: ['Бьюти и косметика', 'Уход за кожей и косметика']
};
for (const [code, [beauty, skin]] of Object.entries(nicheLocales)) {
  if (!locales[code]) continue;
  locales[code].ui.vslBeauty = beauty;
  locales[code].ui.vslSkin = skin;
}

/* VSL niches, final (18 Dec 2026): vertical · sub-niche. */
const nicheFinal = {
  en: ['Beauty · Makeup', 'Beauty · Skincare', 'Mobile Gaming · iGaming'],
  de: ['Beauty · Make-up', 'Beauty · Hautpflege', 'Mobile Gaming · iGaming'],
  fr: ['Beauté · Maquillage', 'Beauté · Soin de la peau', 'Mobile Gaming · iGaming'],
  es: ['Belleza · Maquillaje', 'Belleza · Cuidado de la piel', 'Mobile Gaming · iGaming'],
  pt: ['Beleza · Maquilhagem', 'Beleza · Cuidados de pele', 'Mobile Gaming · iGaming'],
  nl: ['Beauty · Make-up', 'Beauty · Huidverzorging', 'Mobile Gaming · iGaming'],
  da: ['Skønhed · Makeup', 'Skønhed · Hudpleje', 'Mobile Gaming · iGaming'],
  nb: ['Skjønnhet · Sminke', 'Skjønnhet · Hudpleie', 'Mobile Gaming · iGaming'],
  sv: ['Skönhet · Smink', 'Skönhet · Hudvård', 'Mobile Gaming · iGaming'],
  fi: ['Kauneus · Meikit', 'Kauneus · Ihonhoito', 'Mobile Gaming · iGaming'],
  uk: ['Б’юті · Макіяж', 'Б’юті · Догляд за шкірою', 'Mobile Gaming · iGaming'],
  pl: ['Beauty · Makijaż', 'Beauty · Pielęgnacja skóry', 'Mobile Gaming · iGaming'],
  ru: ['Бьюти · Макияж', 'Бьюти · Уход за кожей', 'Mobile Gaming · iGaming']
};
for (const [code, [makeup, skin, gaming]] of Object.entries(nicheFinal)) {
  if (!locales[code]) continue;
  Object.assign(locales[code].ui, { vslBeauty: makeup, vslSkin: skin, vslIgaming: gaming });
}

/* Business model under each VSL niche (18 Dec 2026). */
const modelLocales = {
  en: ['DTC', 'B2C app'], de: ['DTC', 'B2C-App'], fr: ['DTC', 'Appli B2C'], es: ['DTC', 'App B2C'], pt: ['DTC', 'App B2C'],
  nl: ['DTC', 'B2C-app'], da: ['DTC', 'B2C-app'], nb: ['DTC', 'B2C-app'], sv: ['DTC', 'B2C-app'], fi: ['DTC', 'B2C-sovellus'],
  uk: ['DTC', 'B2C-застосунок'], pl: ['DTC', 'Aplikacja B2C'], ru: ['DTC', 'B2C-приложение']
};
for (const [code, [dtc, app]] of Object.entries(modelLocales)) {
  if (!locales[code]) continue;
  Object.assign(locales[code].ui, { modelDtc: dtc, modelApp: app });
}

/* Briefs v2 (18 Dec 2026): each brief is tied to the ad-account results of its case. */
const briefV2 = {
  en: ['Every brief starts from data and customer research, not taste. Next to each one: what its ads did in the ad account.', 'Written up for this portfolio in the format I brief editors with. Results are from the client’s ad account.', 'Read the brief behind these ads'],
  de: ['Jedes Briefing beginnt bei Daten und Kundenforschung, nicht beim Geschmack. Daneben: was die Anzeigen daraus im Werbekonto erreicht haben.', 'Für dieses Portfolio in dem Format aufgeschrieben, mit dem ich Editoren brief. Die Ergebnisse stammen aus dem Werbekonto des Kunden.', 'Das Briefing hinter diesen Anzeigen lesen'],
  fr: ['Chaque brief part des données et de la recherche client, pas des goûts. À côté : ce que ses pubs ont donné dans le compte publicitaire.', 'Rédigé pour ce portfolio au format que j’utilise pour briefer les monteurs. Les résultats viennent du compte publicitaire du client.', 'Lire le brief derrière ces pubs'],
  es: ['Cada brief parte de datos e investigación de clientes, no de gustos. Al lado: lo que lograron sus anuncios en la cuenta publicitaria.', 'Redactado para este portafolio en el formato con el que hago briefs a los editores. Los resultados son de la cuenta publicitaria del cliente.', 'Leer el brief detrás de estos anuncios'],
  pt: ['Cada brief parte de dados e pesquisa com clientes, não de gosto. Ao lado: o que os anúncios fizeram na conta de anúncios.', 'Escrito para este portefólio no formato com que faço briefs aos editores. Os resultados vêm da conta de anúncios do cliente.', 'Ler o brief por trás destes anúncios'],
  nl: ['Elke brief begint bij data en klantonderzoek, niet bij smaak. Ernaast: wat de advertenties ervan deden in het advertentieaccount.', 'Voor dit portfolio uitgeschreven in het format waarmee ik editors brief. De resultaten komen uit het advertentieaccount van de klant.', 'Lees de brief achter deze advertenties'],
  da: ['Hvert brief starter i data og kunderesearch, ikke i smag. Ved siden af: hvad annoncerne opnåede i annoncekontoen.', 'Skrevet til denne portefølje i det format, jeg briefer klippere med. Resultaterne er fra kundens annoncekonto.', 'Læs briefet bag disse annoncer'],
  nb: ['Hver brief starter i data og kundeinnsikt, ikke i smak. Ved siden av: hva annonsene oppnådde i annonsekontoen.', 'Skrevet for denne porteføljen i formatet jeg brifer klippere med. Resultatene er fra kundens annonsekonto.', 'Les briefen bak disse annonsene'],
  sv: ['Varje brief utgår från data och kundinsikter, inte smak. Bredvid: vad annonserna gjorde i annonskontot.', 'Skriven för den här portfolion i formatet jag briefar redigerare med. Resultaten kommer från kundens annonskonto.', 'Läs briefen bakom de här annonserna'],
  fi: ['Jokainen brief lähtee datasta ja asiakastutkimuksesta, ei mausta. Vieressä: mitä sen mainokset tekivät mainostilillä.', 'Kirjoitettu tähän portfolioon siinä muodossa, jolla briiffaan editoijia. Tulokset ovat asiakkaan mainostililtä.', 'Lue näiden mainosten brief'],
  uk: ['Кожен бриф починається з даних і досліджень аудиторії, а не зі смаку. Поруч: що його реклама показала в рекламному кабінеті.', 'Оформлено для цього портфоліо у форматі, яким я брифую монтажерів. Результати з рекламного кабінету клієнта.', 'Прочитати бриф цієї реклами'],
  pl: ['Każdy brief zaczyna się od danych i badań klientów, nie od gustu. Obok: co jego reklamy osiągnęły na koncie reklamowym.', 'Spisany do tego portfolio w formacie, w którym briefuję montażystów. Wyniki pochodzą z konta reklamowego klienta.', 'Przeczytaj brief tych reklam'],
  ru: ['Каждый бриф начинается с данных и исследования аудитории, а не со вкуса. Рядом: что его реклама показала в рекламном кабинете.', 'Оформлен для этого портфолио в формате, которым я брифую монтажёров. Результаты из рекламного кабинета клиента.', 'Читать бриф этой рекламы']
};
for (const [code, [sub, note, forCase]] of Object.entries(briefV2)) {
  if (!locales[code]) continue;
  Object.assign(locales[code].ui, { briefsSub: sub, briefNote: note, briefForCase: forCase });
}

/* v8c (18 Dec 2026): hero with a hard number, team volume stat, briefs line, VSL hold rate, niche labels for video and
   static ads. Order: hero, heroEnd, statWeekly, statWeeklyValue, briefsSub, vslHold, then niches and models. */
const v8cKeys = ['hero', 'heroEnd', 'statWeekly', 'statWeeklyValue', 'briefsSub', 'vslHold',
  'nicheMobility', 'nichePets', 'nicheWearables', 'nicheLips', 'nicheGut', 'nicheScales', 'nicheTelehealth',
  'nicheQigong', 'nicheArt', 'nicheDental', 'nicheEdtech', 'modelCourse', 'modelSaas'];
const v8cLocales = {
  en: ['Ads that scaled spend', 'from $840K to $1.2M a month.', 'Ad creatives a week with my team, at peak', '2,000',
    'Each brief starts from data and customer research, not taste, and ends with what its ads did in the ad account. At peak, my team turned briefs like these into up to 2,000 creatives a week.', 'Hold rate',
    'Wellness · Mobility', 'Pets · Apparel', 'HealthTech · Wearables', 'Beauty · Lip care', 'Wellness · Gut health', 'HealthTech · Smart scales', 'HealthTech · Telemedicine',
    'Wellness · Qigong', 'Wellness · Art therapy', 'HealthTech · Dental AI', 'EdTech · IT courses', 'Online course', 'B2B SaaS'],
  de: ['Anzeigen, die das Budget skalierten', 'von $840K auf $1,2M im Monat.', 'Werbemittel pro Woche mit meinem Team, in der Spitze', '2.000',
    'Jedes Briefing beginnt bei Daten und Kundenforschung, nicht beim Geschmack, und endet mit dem, was seine Anzeigen im Werbekonto erreicht haben. In der Spitze machte mein Team aus solchen Briefings bis zu 2.000 Werbemittel pro Woche.', 'Hold Rate',
    'Wellness · Mobilität', 'Haustiere · Bekleidung', 'HealthTech · Wearables', 'Beauty · Lippenpflege', 'Wellness · Verdauung', 'HealthTech · Smarte Waagen', 'HealthTech · Telemedizin',
    'Wellness · Qigong', 'Wellness · Kunsttherapie', 'HealthTech · Dental-KI', 'EdTech · IT-Kurse', 'Onlinekurs', 'B2B-SaaS'],
  fr: ['Des pubs qui ont fait passer le budget', 'de 840 k$ à 1,2 M$ par mois.', 'Créas par semaine avec mon équipe, au plus fort', '2 000',
    'Chaque brief part des données et de la recherche client, pas des goûts, et se termine par ce que ses pubs ont donné dans le compte publicitaire. Au plus fort, mon équipe tirait de briefs comme ceux-ci jusqu’à 2 000 créas par semaine.', 'Taux de rétention',
    'Bien-être · Mobilité', 'Animaux · Vêtements', 'HealthTech · Objets connectés', 'Beauté · Soin des lèvres', 'Bien-être · Digestion', 'HealthTech · Balances connectées', 'HealthTech · Téléconsultation',
    'Bien-être · Qi gong', 'Bien-être · Art-thérapie', 'HealthTech · IA dentaire', 'EdTech · Formations IT', 'Formation en ligne', 'SaaS B2B'],
  es: ['Anuncios que escalaron la inversión', 'de $840K a $1,2M al mes.', 'Creatividades por semana con mi equipo, en el pico', '2000',
    'Cada brief parte de datos e investigación de clientes, no de gustos, y termina con lo que lograron sus anuncios en la cuenta publicitaria. En el pico, mi equipo sacaba de briefs como estos hasta 2000 creatividades por semana.', 'Retención',
    'Bienestar · Movilidad', 'Mascotas · Ropa', 'HealthTech · Wearables', 'Belleza · Cuidado de labios', 'Bienestar · Digestión', 'HealthTech · Básculas inteligentes', 'HealthTech · Telemedicina',
    'Bienestar · Qigong', 'Bienestar · Arteterapia', 'HealthTech · IA dental', 'EdTech · Cursos de IT', 'Curso online', 'SaaS B2B'],
  pt: ['Anúncios que escalaram o investimento', 'de $840K para $1,2M por mês.', 'Criativos por semana com a minha equipa, no pico', '2000',
    'Cada brief parte de dados e pesquisa com clientes, não de gosto, e termina com o que os anúncios fizeram na conta de anúncios. No pico, a minha equipa transformava briefs como estes em até 2000 criativos por semana.', 'Retenção',
    'Bem-estar · Mobilidade', 'Animais · Roupa', 'HealthTech · Wearables', 'Beleza · Cuidado dos lábios', 'Bem-estar · Digestão', 'HealthTech · Balanças inteligentes', 'HealthTech · Telemedicina',
    'Bem-estar · Qigong', 'Bem-estar · Arteterapia', 'HealthTech · IA dentária', 'EdTech · Cursos de TI', 'Curso online', 'SaaS B2B'],
  nl: ['Advertenties die het budget opschaalden', 'van $840K naar $1,2M per maand.', 'Advertenties per week met mijn team, op het hoogtepunt', '2.000',
    'Elke brief begint bij data en klantonderzoek, niet bij smaak, en eindigt met wat de advertenties deden in het advertentieaccount. Op het hoogtepunt maakte mijn team van zulke briefs tot 2.000 advertenties per week.', 'Hold rate',
    'Wellness · Mobiliteit', 'Huisdieren · Kleding', 'HealthTech · Wearables', 'Beauty · Lipverzorging', 'Wellness · Spijsvertering', 'HealthTech · Slimme weegschalen', 'HealthTech · Telegeneeskunde',
    'Wellness · Qigong', 'Wellness · Kunsttherapie', 'HealthTech · Dentale AI', 'EdTech · IT-opleidingen', 'Online cursus', 'B2B-SaaS'],
  da: ['Annoncer, der skalerede budgettet', 'fra $840K til $1,2M om måneden.', 'Annoncer om ugen med mit team, på toppen', '2.000',
    'Hvert brief starter i data og kunderesearch, ikke i smag, og slutter med, hvad annoncerne opnåede i annoncekontoen. På toppen lavede mit team op til 2.000 annoncer om ugen ud fra briefs som disse.', 'Hold rate',
    'Wellness · Mobilitet', 'Kæledyr · Tøj', 'HealthTech · Wearables', 'Skønhed · Læbepleje', 'Wellness · Fordøjelse', 'HealthTech · Smarte vægte', 'HealthTech · Telemedicin',
    'Wellness · Qigong', 'Wellness · Kunstterapi', 'HealthTech · Dental AI', 'EdTech · IT-kurser', 'Onlinekursus', 'B2B-SaaS'],
  nb: ['Annonser som skalerte budsjettet', 'fra $840K til $1,2M i måneden.', 'Annonser i uka med teamet mitt, på topp', '2 000',
    'Hver brief starter i data og kundeinnsikt, ikke i smak, og slutter med hva annonsene oppnådde i annonsekontoen. På topp lagde teamet mitt opptil 2 000 annonser i uka fra briefer som disse.', 'Hold rate',
    'Velvære · Mobilitet', 'Kjæledyr · Klær', 'HealthTech · Wearables', 'Skjønnhet · Leppepleie', 'Velvære · Fordøyelse', 'HealthTech · Smarte vekter', 'HealthTech · Telemedisin',
    'Velvære · Qigong', 'Velvære · Kunstterapi', 'HealthTech · Dental KI', 'EdTech · IT-kurs', 'Nettkurs', 'B2B-SaaS'],
  sv: ['Annonser som skalade budgeten', 'från $840K till $1,2M i månaden.', 'Annonser i veckan med mitt team, som mest', '2 000',
    'Varje brief utgår från data och kundinsikter, inte smak, och slutar med vad annonserna gjorde i annonskontot. Som mest gjorde mitt team upp till 2 000 annonser i veckan från briefer som dessa.', 'Hold rate',
    'Välmående · Rörlighet', 'Husdjur · Kläder', 'HealthTech · Wearables', 'Skönhet · Läppvård', 'Välmående · Matsmältning', 'HealthTech · Smarta vågar', 'HealthTech · Telemedicin',
    'Välmående · Qigong', 'Välmående · Konstterapi', 'HealthTech · Dental AI', 'EdTech · IT-kurser', 'Onlinekurs', 'B2B-SaaS'],
  fi: ['Mainokset, jotka kasvattivat budjetin', '$840K:sta $1,2M:ään kuussa.', 'Mainosta viikossa tiimini kanssa, huipussaan', '2 000',
    'Jokainen brief lähtee datasta ja asiakastutkimuksesta, ei mausta, ja päättyy siihen, mitä sen mainokset tekivät mainostilillä. Huipussaan tiimini teki tällaisista briefeistä jopa 2 000 mainosta viikossa.', 'Pitoaste',
    'Hyvinvointi · Liikkuvuus', 'Lemmikit · Vaatteet', 'HealthTech · Puettavat', 'Kauneus · Huulten hoito', 'Hyvinvointi · Ruoansulatus', 'HealthTech · Älyvaa’at', 'HealthTech · Etälääkäri',
    'Hyvinvointi · Qigong', 'Hyvinvointi · Taideterapia', 'HealthTech · Hammas-AI', 'EdTech · IT-kurssit', 'Verkkokurssi', 'B2B-SaaS'],
  uk: ['Реклама, що масштабувала бюджет', 'з $840K до $1,2M на місяць.', 'Креативів на тиждень із моєю командою, на піку', '2 000',
    'Кожен бриф починається з даних і досліджень аудиторії, а не зі смаку, і закінчується тим, що його реклама показала в рекламному кабінеті. На піку моя команда робила з таких брифів до 2 000 креативів на тиждень.', 'Утримання',
    'Велнес · Мобільність', 'Тварини · Одяг', 'HealthTech · Носимі пристрої', 'Б’юті · Догляд за губами', 'Велнес · Травлення', 'HealthTech · Розумні ваги', 'HealthTech · Телемедицина',
    'Велнес · Цигун', 'Велнес · Арттерапія', 'HealthTech · ШІ для стоматології', 'EdTech · IT-курси', 'Онлайн-курс', 'B2B SaaS'],
  pl: ['Reklamy, które skalowały budżet', 'z $840K do $1,2M miesięcznie.', 'Kreacji tygodniowo z moim zespołem, w szczycie', '2000',
    'Każdy brief zaczyna się od danych i badań klientów, nie od gustu, i kończy się tym, co jego reklamy osiągnęły na koncie reklamowym. W szczycie mój zespół robił z takich briefów do 2000 kreacji tygodniowo.', 'Hold rate',
    'Wellness · Mobilność', 'Zwierzęta · Odzież', 'HealthTech · Wearables', 'Beauty · Pielęgnacja ust', 'Wellness · Trawienie', 'HealthTech · Inteligentne wagi', 'HealthTech · Telemedycyna',
    'Wellness · Qigong', 'Wellness · Arteterapia', 'HealthTech · AI w stomatologii', 'EdTech · Kursy IT', 'Kurs online', 'B2B SaaS'],
  ru: ['Реклама, которая масштабировала бюджет', 'с $840K до $1,2M в месяц.', 'Креативов в неделю с моей командой, на пике', '2 000',
    'Каждый бриф начинается с данных и исследования аудитории, а не со вкуса, и заканчивается тем, что его реклама показала в рекламном кабинете. На пике моя команда делала из таких брифов до 2 000 креативов в неделю.', 'Удержание',
    'Велнес · Мобильность', 'Питомцы · Одежда', 'HealthTech · Носимые устройства', 'Бьюти · Уход за губами', 'Велнес · Пищеварение', 'HealthTech · Умные весы', 'HealthTech · Телемедицина',
    'Велнес · Цигун', 'Велнес · Арт-терапия', 'HealthTech · ИИ для стоматологии', 'EdTech · IT-курсы', 'Онлайн-курс', 'B2B SaaS']
};
for (const [code, values] of Object.entries(v8cLocales)) {
  if (!locales[code]) continue;
  v8cKeys.forEach((key, i) => { locales[code].ui[key] = values[i]; });
}

/* Telemedicine in the reel is a website with online consultations on a subscription, not an app (Barys, 18 Dec 2026). */
const subscriptionModel = {
  en: 'Online consultations · subscription', de: 'Online-Sprechstunden · Abo', fr: 'Téléconsultations · abonnement',
  es: 'Consultas online · suscripción', pt: 'Consultas online · subscrição', nl: 'Online consulten · abonnement',
  da: 'Onlinekonsultationer · abonnement', nb: 'Nettkonsultasjoner · abonnement', sv: 'Onlinekonsultationer · prenumeration',
  fi: 'Etävastaanotto · tilaus', uk: 'Онлайн-консультації · підписка', pl: 'Konsultacje online · subskrypcja',
  ru: 'Онлайн-консультации · подписка'
};
for (const [code, value] of Object.entries(subscriptionModel)) {
  if (locales[code]) locales[code].ui.modelSubscription = value;
}

/* Client revenue on each case (18 Dec 2026). {n} = number of figures (English idiom), {amt} = $1M+ / $10M+ / $100M+. */
const revenueCase = {
  en: '{n}-figure annual revenue', de: 'Jahresumsatz {amt}', fr: 'CA annuel {amt}', es: 'Facturación anual {amt}',
  pt: 'Faturação anual {amt}', nl: 'Jaaromzet {amt}', da: 'Årlig omsætning {amt}', nb: 'Årsomsetning {amt}',
  sv: 'Årsomsättning {amt}', fi: 'Liikevaihto {amt} vuodessa', uk: 'Річна виручка {amt}', pl: 'Roczne przychody {amt}',
  ru: 'Годовая выручка {amt}'
};
for (const [code, value] of Object.entries(revenueCase)) {
  if (locales[code]) locales[code].ui.revenueCase = value;
}

/* VSL cost label (18 Dec 2026): the CPA there is a purchase (DTC) or a first deposit (iGaming app), not a lead. */
const vslCostLabels = {
  en: ['Cost per purchase', 'Cost per first deposit'], de: ['Kosten pro Kauf', 'Kosten pro Ersteinzahlung'],
  fr: ['Coût par achat', 'Coût par premier dépôt'], es: ['Coste por compra', 'Coste por primer depósito'],
  pt: ['Custo por compra', 'Custo por primeiro depósito'], nl: ['Kosten per aankoop', 'Kosten per eerste storting'],
  da: ['Pris pr. køb', 'Pris pr. første indbetaling'], nb: ['Kostnad per kjøp', 'Kostnad per første innskudd'],
  sv: ['Kostnad per köp', 'Kostnad per första insättning'], fi: ['Hinta per osto', 'Hinta per ensitalletus'],
  uk: ['Вартість покупки', 'Вартість першого депозиту'], pl: ['Koszt zakupu', 'Koszt pierwszego depozytu'],
  ru: ['Стоимость покупки', 'Стоимость первого депозита']
};
for (const [code, [purchase, ftd]] of Object.entries(vslCostLabels)) {
  if (locales[code]) Object.assign(locales[code].ui, { vslPurchase: purchase, vslFtd: ftd });
}
