'use strict';
/* v7 strings (16 Dec 2026): "My case studies", the AI-and-automation diagram and the concrete examples in
   How I work (Research, Concepts and hooks). The quotes and hooks are sample phrasings, not client quotes.
   Loaded last, after copy-ru.js, so it covers all 13 languages. */
const v7Keys = ['selected', 'vBrief', 'vAgent', 'srcReviews', 'srcComments', 'srcAds', 'q1', 'q2', 'q3', 'angleEx', 'h1', 'h2', 'h3'];
const v7Locales = {
  en: ['My case studies', 'Brief', 'AI agent', 'Reviews', 'Comments', 'Competitor ads', '“Too pricey for me”', '“I never have time for this”', '“Does it actually work?”', '“Results in 10 minutes a day”', '“Stop wasting money on…”', '“I tried it for 30 days”', '“Nobody tells you this”'],
  de: ['Meine Case Studies', 'Briefing', 'KI-Agent', 'Bewertungen', 'Kommentare', 'Anzeigen der Konkurrenz', '„Zu teuer für mich“', '„Dafür habe ich nie Zeit“', '„Funktioniert das wirklich?“', '„Ergebnisse mit 10 Minuten am Tag“', '„Hör auf, Geld zu verschwenden für…“', '„Ich habe es 30 Tage getestet“', '„Das sagt dir niemand“'],
  fr: ['Mes études de cas', 'Brief', 'Agent IA', 'Avis', 'Commentaires', 'Pubs des concurrents', '« Trop cher pour moi »', '« Je n’ai jamais le temps »', '« Ça marche vraiment ? »', '« Des résultats en 10 minutes par jour »', '« Arrêtez de gaspiller votre argent… »', '« Je l’ai testé 30 jours »', '« Personne ne vous le dit »'],
  es: ['Mis casos', 'Brief', 'Agente de IA', 'Reseñas', 'Comentarios', 'Anuncios de la competencia', '«Demasiado caro para mí»', '«Nunca tengo tiempo para esto»', '«¿De verdad funciona?»', '«Resultados con 10 minutos al día»', '«Deja de gastar dinero en…»', '«Lo probé durante 30 días»', '«Nadie te cuenta esto»'],
  pt: ['Os meus casos', 'Briefing', 'Agente de IA', 'Avaliações', 'Comentários', 'Anúncios da concorrência', '«Demasiado caro para mim»', '«Nunca tenho tempo para isto»', '«Funciona mesmo?»', '«Resultados com 10 minutos por dia»', '«Pare de gastar dinheiro em…»', '«Experimentei durante 30 dias»', '«Ninguém te diz isto»'],
  nl: ['Mijn cases', 'Briefing', 'AI-agent', 'Reviews', 'Reacties', 'Advertenties van concurrenten', '‘Te duur voor mij’', '‘Ik heb hier nooit tijd voor’', '‘Werkt het echt?’', '‘Resultaat met 10 minuten per dag’', '‘Stop met geld verspillen aan…’', '‘Ik heb het 30 dagen geprobeerd’', '‘Niemand vertelt je dit’'],
  da: ['Mine cases', 'Brief', 'AI-agent', 'Anmeldelser', 'Kommentarer', 'Konkurrenters annoncer', '»For dyrt for mig«', '»Jeg har aldrig tid til det«', '»Virker det virkelig?«', '»Resultater med 10 minutter om dagen«', '»Stop med at spilde penge på…«', '»Jeg prøvede det i 30 dage«', '»Det er der ingen, der fortæller dig«'],
  nb: ['Mine caser', 'Brief', 'KI-agent', 'Anmeldelser', 'Kommentarer', 'Konkurrentenes annonser', '«For dyrt for meg»', '«Jeg har aldri tid til dette»', '«Fungerer det virkelig?»', '«Resultater med 10 minutter om dagen»', '«Slutt å kaste bort penger på …»', '«Jeg testet det i 30 dager»', '«Ingen forteller deg dette»'],
  sv: ['Mina case', 'Brief', 'AI-agent', 'Recensioner', 'Kommentarer', 'Konkurrenters annonser', '”För dyrt för mig”', '”Jag har aldrig tid med det här”', '”Funkar det verkligen?”', '”Resultat med 10 minuter om dagen”', '”Sluta slösa pengar på …”', '”Jag testade det i 30 dagar”', '”Ingen berättar det här för dig”'],
  fi: ['Asiakastyöni', 'Brief', 'Tekoälyagentti', 'Arvostelut', 'Kommentit', 'Kilpailijoiden mainokset', '”Liian kallis minulle”', '”Minulla ei ole tähän koskaan aikaa”', '”Toimiiko se oikeasti?”', '”Tuloksia 10 minuutilla päivässä”', '”Lopeta rahan tuhlaaminen…”', '”Testasin sitä 30 päivää”', '”Tätä kukaan ei kerro”'],
  uk: ['Мої кейси', 'Бриф', 'ШІ-агент', 'Відгуки', 'Коментарі', 'Реклама конкурентів', '«Задорого для мене»', '«У мене ніколи немає на це часу»', '«Це справді працює?»', '«Результат за 10 хвилин на день»', '«Годі витрачати гроші на…»', '«Я тестував це 30 днів»', '«Про це ніхто не каже»'],
  pl: ['Moje case studies', 'Brief', 'Agent AI', 'Opinie', 'Komentarze', 'Reklamy konkurencji', '„Za drogie dla mnie”', '„Nigdy nie mam na to czasu”', '„Czy to naprawdę działa?”', '„Efekty w 10 minut dziennie”', '„Przestań wydawać pieniądze na…”', '„Testowałem to przez 30 dni”', '„Nikt ci tego nie powie”'],
  ru: ['Мои кейсы', 'Бриф', 'ИИ-агент', 'Отзывы', 'Комментарии', 'Реклама конкурентов', '«Слишком дорого для меня»', '«У меня никогда нет на это времени»', '«Это правда работает?»', '«Результат за 10 минут в день»', '«Хватит тратить деньги на…»', '«Я тестировал это 30 дней»', '«Об этом никто не говорит»']
};
for (const [code, values] of Object.entries(v7Locales)) {
  if (!locales[code]) continue;
  v7Keys.forEach((key, i) => { locales[code].ui[key] = values[i]; });
}
