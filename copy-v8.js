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
