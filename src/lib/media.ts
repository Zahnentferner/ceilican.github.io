import podcastData from '#lib/data/podcasts.json';
import type { Talk } from '#lib/talks.ts';

/** Generated from the CV by scripts/import-cv.mjs. */
export const podcasts: Talk[] = podcastData;

export type Article = {
	/** ISO date, as far as it is known: year, month or day. */
	date: string;
	language: keyof typeof codes;
	outlet: string;
	kind?: string;
	title: string;
	/** A copy in the Internet Archive where the article is no longer online; none if there is no copy either. */
	url?: string;
};

const codes = {
	English: 'en',
	German: 'de',
	Spanish: 'es',
	Portuguese: 'pt',
	Italian: 'it',
	Russian: 'ru',
	French: 'fr',
	Dutch: 'nl',
	Slovak: 'sk',
	Romanian: 'ro',
	Indonesian: 'id',
	Bulgarian: 'bg'
};

/** Reports on the verification of Gödel's ontological argument, newest first. */
export const press: Article[] = [
	{
		date: '2022-12-25',
		language: 'German',
		outlet: 'Der Standard',
		title: 'Lässt sich Gott mittels Computern beweisen?',
		url: 'https://www.derstandard.at/story/2000142065338/laesst-sich-gott-mittels-computern-beweisen'
	},
	{
		date: '2022-10-08',
		language: 'Italian',
		outlet: 'Libero Tecnologia',
		title: "Hanno cercato di provare l'esistenza di Dio: ecco cosa hanno scoperto",
		url: 'https://www.libero.it/tecnologia/hanno-cercato-provare-esistenza-dio-62554'
	},
	{
		date: '2022-10-04',
		language: 'English',
		outlet: 'Scientific American',
		title: 'Can God Be Proved Mathematically?',
		url: 'https://www.scientificamerican.com/article/can-god-be-proved-mathematically/'
	},
	{
		date: '2022-09-02',
		language: 'German',
		outlet: 'Spektrum der Wissenschaft',
		title: 'Ontologischer Beweis: Gödel zeigt, dass Gott existiert – oder nicht',
		url: 'https://www.spektrum.de/kolumne/ontologischer-beweis-goedel-zeigt-dass-gott-existiert-oder-nicht/2052687'
	},
	{
		date: '2020-10-08',
		language: 'German',
		outlet: 'Die Tagespost',
		title: 'Kann man Gott mathematisch beweisen?',
		url: 'https://www.die-tagespost.de/kultur/bildung/gott-logisch-art-212649'
	},
	{
		date: '2020-08-03',
		language: 'French',
		outlet: 'Science & Vie',
		title: 'Existence de Dieu : les mathématiques ont enfin la réponse',
		url: 'https://www.science-et-vie.com/article-magazine/existence-de-dieu-ce-quen-disent-les-mathematiques'
	},
	{
		date: '2019-10-16',
		language: 'German',
		outlet: 'Spektrum der Wissenschaft',
		title: 'Ist die Existenz Gottes logisch?',
		url: 'https://www.spektrum.de/magazin/ist-die-existenz-gottes-logisch/1675662'
	},
	{
		date: '2019-09-08',
		language: 'German',
		outlet: 'Spektrum der Wissenschaft',
		title: 'Gibt es eine Logik des Glaubens?',
		url: 'https://www.spektrum.de/kolumne/freistetters-formelwelt-gibt-es-eine-logik-des-glaubens/1670946'
	},
	{
		date: '2017-01-22',
		language: 'Italian',
		outlet: 'CN24',
		title: 'Un calcolo matematico dimostra l’esistenza di Dio',
		url: 'https://web.archive.org/web/20181027103930/http://www.cn24tv.it/news/147822/un-calcolo-matematico-dimostra-l-esistenza-di-dio.html'
	},
	{
		date: '2015-09',
		language: 'German',
		outlet: 'Albert, Einstein Stiftung Berlin',
		kind: 'Interview',
		title: 'G(x) = Gott',
		url: 'https://www.einsteinfoundation.de/albert/albert-nr-1-mathematik/gx-gott/'
	},
	{
		date: '2014-10-07',
		language: 'German',
		outlet: 'Zeit Magazin',
		title: 'Harald Martenstein: Über Gott und die Welt der Journalisten',
		url: 'https://web.archive.org/web/20150110143247/http://www.zeit.de/zeit-magazin/2014/39/harald-martenstein-gott-journalismus'
	},
	{
		date: '2014-08-22',
		language: 'German',
		outlet: 'Zeit Online',
		title: 'Existenz Gottes mathematisch bewiesen',
		url: 'https://web.archive.org/web/20150115234249/http://blog.zeit.de/mathe/allgemein/gott-existenz-mathe/'
	},
	{
		date: '2014-07-01',
		language: 'German',
		outlet: 'ORF Science',
		kind: 'Interview',
		title: 'Logiker beweist Existenz eines Fußballgotts',
		url: 'https://web.archive.org/web/20160112025440/http://science.orf.at/stories/1741595'
	},
	{
		date: '2014-07-01',
		language: 'German',
		outlet: 'ORF Radio Ö1',
		kind: 'Radio',
		title: 'Wissen aktuell',
		url: 'https://oe1.orf.at/programm/20140701/352850/Wissen-aktuell'
	},
	{
		date: '2014-05-03',
		language: 'German',
		outlet: 'ORF Radio Ö1',
		kind: 'Radio',
		title: 'Logos – Theologie und Leben',
		url: 'https://oe1.orf.at/programm/20140503/348376/Logos-Theologie-und-Leben'
	},
	{
		date: '2014-04-26',
		language: 'German',
		outlet: 'Focus Online',
		title: 'Gottesbeweis per Computer? Warum sich Gott mathematisch nicht belegen lässt',
		url: 'http://www.focus.de/wissen/experten/heinz_oberhummer/gottesbeweis-per-computer-naturwissenschaft-und-religion-gehen-nicht-zusammen_id_3711166.html'
	},
	{
		date: '2014-02-06',
		language: 'English',
		outlet: 'pc.sk',
		kind: 'Interview',
		title: 'Interview with Christoph Benzmüller (English version)',
		url: 'https://web.archive.org/web/20140306205200/http://pc.zoznam.sk/interview-christoph-benzmueller-potom-pocitac-dokazal-boh-existuje?page=1'
	},
	{
		date: '2014-02-06',
		language: 'Slovak',
		outlet: 'pc.sk',
		kind: 'Interview',
		title: 'Interview: Christoph Benzmueller ... potom počítač dokázal: Boh existuje',
		url: 'https://web.archive.org/web/20140319163126/http://pc.zoznam.sk/interview-christoph-benzmueller-potom-pocitac-dokazal-boh-existuje?page=0'
	},
	{
		date: '2014-02',
		language: 'Spanish',
		outlet: 'TulaTV',
		title: 'Alemania: Científicos ya demostraron la existencia de Dios. ¿Cómo así lo lograron?',
		url: 'https://web.archive.org/web/20140209080619/http://tulatv.com/2014/02/alemania-cientificos-ya-demostraron-la-existencia-de-dios-como-asi-lo-lograron/'
	},
	{
		date: '2013-12-23',
		language: 'German',
		outlet: 'Berliner Zeitung',
		title: 'Gott existiert!',
		url: 'https://web.archive.org/web/20141223031136/http://www.berliner-zeitung.de/wissen/gottesbeweis-gott-existiert-,10808894,25720994.html'
	},
	{
		date: '2013-12-14',
		language: 'English',
		outlet: 'Anglican Patrimony',
		title: 'Gödel’s Ontological Proof',
		url: 'https://web.archive.org/web/20150615065956/https://anglicanpatrimony.wordpress.com/2013/12/14/godels-ontological-proof/'
	},
	{
		date: '2013-11-18',
		language: 'English',
		outlet: 'Harmonist',
		title: 'God, Gödel, and Gigabytes',
		url: 'https://web.archive.org/web/20240520090328/https://harmonist.us/2013/11/god-godel-and-gigabytes/'
	},
	{
		date: '2013-11-14',
		language: 'English',
		outlet: 'United Academics Magazine',
		title: 'God’s Existence Theorem Is Correct',
		url: 'https://web.archive.org/web/20151215130948/http://www.united-academics.org/magazine/getting-right/gods-existence-theorem-is-correct/'
	},
	{
		date: '2013-11-11',
		language: 'German',
		outlet: 'Beetlebum',
		kind: 'Comic',
		title: 'Philosophie vs. Kampf-Roboter',
		url: 'http://blog.beetlebum.de/2013/11/11/philosophie-vss-kampfroboter/'
	},
	{
		date: '2013-11-03',
		language: 'Spanish',
		outlet: 'Tendencias 21',
		title: '"Verificación informática de la existencia de Dios"… y filosofía asistida por ordenadores',
		url: 'https://www.tendencias21.es/Verificacion-informatica-de-la-existencia-de-Dios-y-filosofia-asistida-por-ordenadores_a26482.html'
	},
	{
		date: '2013-11-03',
		language: 'Italian',
		outlet: 'la Repubblica',
		title: 'Se un computer pensa di voler dimostrare',
		url: 'http://ricerca.repubblica.it/repubblica/archivio/repubblica/2013/11/03/se-un-computer-pensa-di-voler-dimostrare.html'
	},
	{
		date: '2013-11-01',
		language: 'Portuguese',
		outlet: 'History Channel Latin America',
		title: 'Cientistas "comprovam" a existência de Deus com matemática e um simples notebook',
		url: 'https://web.archive.org/web/20140423110414/http://noticias.seuhistory.com/cientistas-comprovam-existencia-de-deus-com-matematica-e-um-simples-notebook'
	},
	{
		date: '2013-10-31',
		language: 'English',
		outlet: 'InvestorPlace',
		title: 'Did Computer Scientists Just Prove God Exists?',
		url: 'https://investorplace.com/2013/10/computer-scientists-just-prove-god-exists/'
	},
	{
		date: '2013-10-31',
		language: 'Italian',
		outlet: 'Leonardo Hi-Tech',
		title: 'Dio esiste: calcolata l’esistenza di Dio al computer',
		url: 'https://web.archive.org/web/20161024090754/http://hi-tech.leonardo.it/dio-esiste-calcolata-lesistenza-di-dio-al-computer/'
	},
	{
		date: '2013-10-31',
		language: 'Bulgarian',
		outlet: 'Epoch Times Bulgaria',
		title: 'Учените доказаха теоремата на Гьодел, която предполага, че Висше същество наистина има',
		url: 'https://web.archive.org/web/20140102035406/http://www.epochtimes-bg.com/2013-04/2013-10-30_15.html'
	},
	{
		date: '2013-10-30',
		language: 'English',
		outlet: 'MSN',
		title: "Christoph Benzmüller and Bruno Woltzenlogel Paleo, scientists, say they've proved God exists",
		url: 'https://web.archive.org/web/20131111013038/http://now.msn.com/christoph-benzm%C3%BCller-and-bruno-woltzenlogel-paleo-scientists-say-theyve-proved-god-exists'
	},
	{
		date: '2013-10-30',
		language: 'English',
		outlet: 'Parent Herald',
		title: "Scientists Prove God Exists and Here's the Proof",
		url: 'https://www.parentherald.com/articles/2840/20131030/scientists-prove-god-exists-and-heres-the-proof.htm'
	},
	{
		date: '2013-10-30',
		language: 'English',
		outlet: 'Free-i-News',
		title: 'Scientists Prove God Exists? German Scientists Say They Have',
		url: 'https://web.archive.org/web/20131206022601/http://www.freeinews.com/science-and-beyond/scientists-prove-god-exists-german-scientists-say-they-have'
	},
	{
		date: '2013-10-30',
		language: 'Italian',
		outlet: 'La Stampa',
		title: 'Gödel e Dio: la dimostrazione adesso c’è',
		url: 'https://web.archive.org/web/20131204133409/http://rassegnastampa.unipi.it/rassegna/archivio/2013/10/30SIJ3117.PDF'
	},
	{
		date: '2013-10-30',
		language: 'Russian',
		outlet: 'News2',
		title: 'Ученые смогли доказать теорему Гёделя, из которой следует, что некое высшее существо действительно есть',
		url: 'https://web.archive.org/web/20251013191922/https://www.news2.ru/story/393276/'
	},
	{
		date: '2013-10-30',
		language: 'English',
		outlet: 'The Epoch Times',
		title: 'Scientists Prove God Exists? German Scientists Say They Have',
		url: 'https://www.theepochtimes.com/scientists-prove-god-exists-german-scientists-say-they-have_335543.html'
	},
	{
		date: '2013-10-30',
		language: 'English',
		outlet: 'Jobs & Hire',
		title: 'Scientists Prove God Exists With Ordinary MacBook',
		url: 'https://www.jobsnhire.com/articles/6508/20131030/scientists-prove-god-exists-ordinary-macbooks-help.htm'
	},
	{
		date: '2013-10-29',
		language: 'English',
		outlet: 'International Business Times',
		title: 'Is God Real? Scientists ‘Prove’ His Existence With Godel’s Theory And MacBooks',
		url: 'https://www.ibtimes.com/god-real-scientists-prove-his-existence-godels-theory-macbooks-1446396'
	},
	{
		date: '2013-10-29',
		language: 'English',
		outlet: 'HNGN',
		title: "Scientists 'Prove' God's Existence With A MacBook",
		url: 'https://www.hngn.com/articles/16125/20131029/scientists-prove-gods-existence-with-a-macbook.htm'
	},
	{
		date: '2013-10-29',
		language: 'English',
		outlet: 'Examiner (Boston)',
		title: "Scientists 'prove' God exists: 2 scientists analyze theory to prove God is real",
		url: 'https://web.archive.org/web/20131102025203/http://www.examiner.com/article/scientists-prove-god-exists-2-scientists-analyze-theory-to-prove-god-is-real'
	},
	{
		date: '2013-10-29',
		language: 'English',
		outlet: 'Examiner (Spokane)',
		title: "Scientists 'prove' God exists: Scientific theory states higher being must exist",
		url: 'https://web.archive.org/web/20131101223520/http://www.examiner.com/article/scientists-prove-god-exists-scientific-theory-states-higher-being-must-exist'
	},
	{
		date: '2013-10-29',
		language: 'Spanish',
		outlet: 'Agencia SINC',
		title: 'Falsa polémica por la demostración informática de la existencia de Dios con un ‘teorema’ de Gödel',
		url: 'https://www.agenciasinc.es/Noticias/Falsa-polemica-por-la-demostracion-informatica-de-la-existencia-de-Dios-con-un-teorema-de-Goedel'
	},
	{
		date: '2013-10-29',
		language: 'Portuguese',
		outlet: 'Instituto Humanitas Unisinos',
		title: 'Cientistas da computação "provam" existência de Deus',
		url: 'https://ihu.unisinos.br/noticias/525076-cientistas-da-computacao-qprovamq-existencia-de-deus'
	},
	{
		date: '2013-10-29',
		language: 'English',
		outlet: 'International Business Times Australia',
		title: "Apple's MacBook Helped Researchers Proved Mathematical Model for God is Correct, Goedel's God theorem is True",
		url: 'https://ibtimes.com.au/apples-macbook-helped-researchers-proved-mathematical-model-god-correct-goedels-god-theorem-true'
	},
	{
		date: '2013-10-28',
		language: 'English',
		outlet: '23ABC News',
		title: "Computer Scientists 'Prove' God Exists",
		url: 'https://web.archive.org/web/20131102011018/http://www.turnto23.com/news/us-world/computer-scientists-prove-god-exists'
	},
	{
		date: '2013-10-28',
		language: 'Spanish',
		outlet: 'La Vanguardia',
		title: 'Dos científicos demuestran informáticamente la existencia de un ser superior',
		url: 'https://www.lavanguardia.com/vida/20131028/54392787484/cientificos-demostrar-informaticamente-existencia-ser-supremo.html'
	},
	{
		date: '2013-10-28',
		language: 'Spanish',
		outlet: 'La Voz de Galicia',
		title: 'Logran probar el Teorema de Gödel, que sostiene que existe un ser superior',
		url: 'https://www.lavozdegalicia.es/noticia/sociedad/2013/10/28/logran-probar-teorema-godel-sostiene-existe-superior/00031382958446357261349.htm'
	},
	{
		date: '2013-10-28',
		language: 'Spanish',
		outlet: 'Telemadrid',
		title: 'Prueban informáticamente que existe un ser superior',
		url: 'https://www.telemadrid.es/noticias/sociedad/Prueban-informaticamente-existe-superior-0-1514548561--20131028013152.html'
	},
	{
		date: '2013-10-28',
		language: 'Russian',
		outlet: 'Onliner',
		title: 'С помощью MacBook ученые «доказали» существование бога',
		url: 'https://web.archive.org/web/20131101190607/http://tech.onliner.by/2013/10/28/gode'
	},
	{
		date: '2013-10-28',
		language: 'Russian',
		outlet: 'MacDigger',
		title: 'Ученые доказали существование Бога с помощью MacBook',
		url: 'https://web.archive.org/web/20180823162710/http://www.macdigger.ru/macall/uchenye-dokazali-sushhestvovanie-boga-s-pomoshhyu-macbook.html'
	},
	{
		date: '2013-10-28',
		language: 'English',
		outlet: 'Transcend Media Service',
		title: 'Holy Logic: Computer Scientists ‘Prove’ God Exists',
		url: 'https://www.transcend.org/tms/?p=35458'
	},
	{
		date: '2013-10-28',
		language: 'Spanish',
		outlet: 'eju.tv',
		title: 'Científicos informáticos prueban el ‘teorema de Dios’ de Gödel',
		url: 'https://eju.tv/?p=344317'
	},
	{
		date: '2013-10-27',
		language: 'English',
		outlet: 'ABC News',
		title: "Computer Scientists 'Prove' God Exists",
		url: 'https://abcnews.com/Technology/computer-scientists-prove-god-exists/story?id=20678984'
	},
	{
		date: '2013-10-27',
		language: 'Portuguese',
		outlet: 'Gospel+',
		title: 'Cientistas resolvem teorema matemático que prova a existência de Deus',
		url: 'https://gospelmais.com/noticias/cientistas-resolvem-teorema-matematico-prova-existencia-deus-61861'
	},
	{
		date: '2013-10-26',
		language: 'English',
		outlet: 'India Today',
		title: "Apple MacBook help researchers to find proof of God's existence",
		url: 'https://www.indiatoday.in/world/europe/story/apple-macbook-help-researchers-to-find-proof-of-god-s-existence-215585-2013-10-25'
	},
	{
		date: '2013-10-26',
		language: 'English',
		outlet: 'DNA India',
		title: 'Researchers claim to have proven that God exists',
		url: 'https://web.archive.org/web/20131030141430/http://www.dnaindia.com/scitech/report-researchers-claim-to-have-proven-that-god-exists-1909038'
	},
	{
		date: '2013-10-26',
		language: 'Italian',
		outlet: 'Il Post',
		title: 'Gödel, Dio e Repubblica',
		url: 'https://web.archive.org/web/20140913214342/http://www.ilpost.it/mauriziocodogno/2013/10/26/godel-dio-e-repubblica/'
	},
	{
		date: '2013-10-26',
		language: 'English',
		outlet: 'Zee News',
		title: 'Researchers use Apple MacBook to prove God exists',
		url: 'https://zeenews.india.com/news/world/researchers-use-apple-macbook-to-prove-god-exists_886051.html'
	},
	{
		date: '2013-10-26',
		language: 'English',
		outlet: 'Business Standard',
		title: 'Researchers use Apple MacBook to prove God exists',
		url: 'https://www.business-standard.com/article/news-ani/researchers-use-apple-macbook-to-prove-god-exists-113102600200_1.html'
	},
	{
		date: '2013-10-25',
		language: 'English',
		outlet: 'CNET',
		title: 'God exists, say Apple fanboy scientists',
		url: 'https://web.archive.org/web/20151013020025/http://www.cnet.com/news/god-exists-say-apple-fanboy-scientists/'
	},
	{
		date: '2013-10-24',
		language: 'English',
		outlet: 'Breaking Christian News',
		title: 'Scientists "Prove" God Exists',
		url: 'https://www.breakingchristiannews.com/articles/display_art.html?ID=12667'
	},
	{
		date: '2013-10-24',
		language: 'Italian',
		outlet: 'la Repubblica',
		title: '"Sì, il teorema di Dio è corretto": due matematici fanno rivivere l\'opera di Gödel',
		url: 'https://www.repubblica.it/scienze/2013/10/24/news/dimostrato_teorema_godel-69340116/'
	},
	{
		date: '2013-10-24',
		language: 'Italian',
		outlet: 'Today.it',
		title: 'Dimostrato Teorema Godel dio esiste',
		url: 'https://www.today.it/tech/godel-teorema-dio-esiste.html'
	},
	{
		date: '2013-10-24',
		language: 'Italian',
		outlet: 'Il Sussidiario',
		title: 'Due scienziati tedeschi formalizzano il teorema di Kurt Gödel',
		url: 'https://web.archive.org/web/20210424193814/https://www.ilsussidiario.net/news/scienze/2013/10/24/esistenza-di-dio-due-scienziati-tedeschi-formalizzano-il-teorema-di-kurt-g'
	},
	{
		date: '2013-10-24',
		language: 'Romanian',
		outlet: 'Adevărul',
		title: 'O teoremă demonstrează existenţa lui Dumnezeu, dar provoacă un conflict în rândul matematicienilor',
		url: 'https://adevarul.ro/stil-de-viata/stiinta/o-teorema-demonstreaza-existenta-lui-dumnezeu-dar-1484574.html'
	},
	{
		date: '2013-10-23',
		language: 'English',
		outlet: 'Spiegel International',
		title: 'Scientists Use Computer to Mathematically Prove Gödel God Theorem',
		url: 'https://www.spiegel.de/international/germany/scientists-use-computer-to-mathematically-prove-goedel-god-theorem-a-928668.html'
	},
	{
		date: '2013-10-23',
		language: 'English',
		outlet: 'UPI',
		title: "Mathematician says proof of Goedel's God theorem shows computer power",
		url: 'https://web.archive.org/web/20140703110618/http://www.upi.com/Science_News/2013/10/23/Researchers-say-they-used-MacBook-to-prove-Goedels-God-theorem/UPI-85301382573640'
	},
	{
		date: '2013-10-23',
		language: 'English',
		outlet: 'Space Daily',
		title: "Researchers say they used MacBook to prove Goedel's God theorem",
		url: 'https://web.archive.org/web/20201112015709/https://www.spacedaily.com/reports/Researchers_say_they_used_MacBook_to_prove_Goedels_God_theorem_999.html'
	},
	{
		date: '2013-10-23',
		language: 'English',
		outlet: 'The Muslim Times',
		title: "Computer Scientists 'Prove' mathematically God Exists",
		url: 'https://themuslimtimes.info/2013/10/23/computer-scientists-prove-mathematically-god-exists/'
	},
	{
		date: '2013-10-20',
		language: 'German',
		outlet: 'Die Presse',
		title: 'Mathematiker prüften Gödels Gottesbeweis',
		url: 'https://www.diepresse.com/1450597/mathematiker-prueften-goedels-gottesbeweis'
	},
	{
		date: '2013-10-18',
		language: 'German',
		outlet: 'Die Welt',
		kind: 'Print, scan',
		title: 'Titelseite der Druckausgabe',
		url: 'https://github.com/FormalTheology/GoedelGod/blob/master/Press/WeltCover.pdf'
	},
	{
		date: '2013-10-17',
		language: 'English',
		outlet: 'Freie Universität Berlin',
		kind: 'University news',
		title: 'Independent Confirmation for Gödel\'s "Proof" of Existence of God',
		url: 'https://web.archive.org/web/20131126033838/http://www.fu-berlin.de/en/presse/informationen/fup/2013/fup_13_308/index.html'
	},
	{
		date: '2013-10-17',
		language: 'German',
		outlet: 'Die Welt',
		title: 'Forscher beweisen Existenz Gottes am Computer',
		url: 'https://www.welt.de/wissenschaft/article120995923/Algorithmen-Forscher-beweisen-Existenz-Gottes-am-Computer.html'
	},
	{
		date: '2013-10-17',
		language: 'German',
		outlet: 'Freie Universität Berlin',
		kind: 'University news',
		title: 'Gödels „Gottesbeweis“ bestätigt',
		url: 'https://www.fu-berlin.de/presse/informationen/fup/2013/fup_13_308/index.html'
	},
	{
		date: '2013-10',
		language: 'English',
		outlet: 'Yahoo Finance',
		title: 'Researchers say Apple MacBook prove God exists'
	},
	{
		date: '2013-10',
		language: 'English',
		outlet: 'ANI News',
		title: 'Researchers use Apple MacBook to prove God exists',
		url: 'https://web.archive.org/web/20131029181007/http://aninews.in/newsdetail4/story137524/researchers-use-apple-macbook-to-prove-god-exists.html'
	},
	{
		date: '2013-10',
		language: 'English',
		outlet: 'Decoded Science',
		title: "God Exists, Says Math: Modal Logic and Software Prove Gödel's Logic",
		url: 'https://web.archive.org/web/20131106101100/http://www.decodedscience.com/modal-logic-proved-godel-right-god-exists/38801'
	},
	{
		date: '2013-10',
		language: 'English',
		outlet: 'TechEye',
		title: 'Apple fanboys prove the existence of God',
		url: 'https://web.archive.org/web/20131028044242/http://news.techeye.net/science/apple-fanboys-prove-the-existence-of-god'
	},
	{
		date: '2013-10',
		language: 'English',
		outlet: 'iReporterstv',
		title: 'Computer Scientists ‘Prove’ God Exists',
		url: 'https://web.archive.org/web/20140221111420/http://ireporterstv.co/computer-scientists-prove-god-exists/'
	},
	{
		date: '2013-10',
		language: 'Portuguese',
		outlet: 'Hosana News',
		title: 'Cientistas anunciam terem resolvido teorema matemático que “prova” a existência de Deus',
		url: 'https://hosanaproducoes.blogspot.com/2013/10/cientistas-anunciam-terem-resolvido.html'
	},
	{
		date: '2013-10',
		language: 'Russian',
		outlet: 'Неужели?',
		title: 'Компьютер доказывает существование Бога',
		url: 'https://web.archive.org/web/20131024180002/http://neuzhely.ru/?p=3862'
	},
	{
		date: '2013-10',
		language: 'Slovak',
		outlet: 'pc.sk',
		title: 'Gödelov dôkaz existencie Boha potvrdený',
		url: 'https://web.archive.org/web/20131030215607/http://pc.zoznam.sk/novinka/godelov-dokaz-existencie-boha-potvrdeny'
	},
	{
		date: '2013-09-26',
		language: 'German',
		outlet: 'Motherboard (VICE)',
		title: 'Gottesbeweis auf dem MacBook',
		url: 'https://www.vice.com/de/article/gottesbeweis-auf-dem-macbook/'
	},
	{
		date: '2013-09-25',
		language: 'German',
		outlet: 'Die Tagespost',
		title: 'Ein Mathematiker wollte Gott beweisen',
		url: 'https://www.die-tagespost.de/kultur/ein-mathematiker-wollte-gott-beweisen-art-146262'
	},
	{
		date: '2013-09-23',
		language: 'German',
		outlet: 'TU Wien Informatics',
		kind: 'University news',
		title: 'Deus Ex Machina?',
		url: 'https://informatics.tuwien.ac.at/news/792'
	},
	{
		date: '2013-09-20',
		language: 'German',
		outlet: 'TU Wien',
		kind: 'University news',
		title: 'Deus Ex Machina?',
		url: 'https://www.tuwien.at/en/all-news?tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=8388&cHash=c9fc860b72d668e979849d1e4de84418'
	},
	{
		date: '2013-09-20',
		language: 'German',
		outlet: 'myScience',
		title: 'Deus Ex Machina?',
		url: 'https://web.archive.org/web/20140130044058/http://www.myscience.at/news/2013/deus_ex_machina-2013-tuwien'
	},
	{
		date: '2013-09-12',
		language: 'German',
		outlet: 'Jewish News Service (ISRASWISS)',
		title: 'Existenz Gottes, wissenschaftlich bewiesen',
		url: 'https://israswiss.me/2013/09/12/existenz-gottes-wissenschaftlich-bewiesen/'
	},
	{
		date: '2013-09-11',
		language: 'German',
		outlet: 'ScienceBlogs, Astrodicticum Simplex',
		title: 'Mathematiker beweisen die Existenz Gottes? Nicht wirklich…',
		url: 'https://scienceblogs.de/astrodicticum-simplex/2013/09/11/mathematiker-beweisen-die-existenz-gottes-nicht-wirklich/'
	},
	{
		date: '2013-09-11',
		language: 'German',
		outlet: 'ORF Science',
		title: 'Computer bestätigt Gottesbeweis',
		url: 'https://web.archive.org/web/20150712233109/http://science.orf.at/stories/1724627'
	},
	{
		date: '2013-09-10',
		language: 'German',
		outlet: 'silicon.de',
		title: 'MacBook beweist Existenz Gottes',
		url: 'https://www.silicon.de/41589138/macbook-beweist-existenz-gottes'
	},
	{
		date: '2013-09-09',
		language: 'German',
		outlet: 'Spiegel Online',
		title: 'Formel von Kurt Gödel: Mathematiker bestätigen Gottesbeweis',
		url: 'https://www.spiegel.de/wissenschaft/mensch/formel-von-kurt-goedel-mathematiker-bestaetigen-gottesbeweis-a-920455.html'
	},
	{
		date: '2013-09-09',
		language: 'German',
		outlet: 'Wiener Zeitung',
		title: 'Gottesbeweis eines Logikgenies',
		url: 'https://web.archive.org/web/20180113145205/http://www.wienerzeitung.at/themen_channel/wissen/geschichte/574012_Gottesbeweis-eines-Logikgenies.html'
	},
	{
		date: '2013-09-05',
		language: 'German',
		outlet: 'evangelisch.de',
		title: 'Ein Computer findet zum Glauben',
		url: 'https://www.evangelisch.de/blogs/stilvoll-glauben/115268/05-09-2013'
	},
	{
		date: '2013-09-02',
		language: 'German',
		outlet: 'Frankfurter Allgemeine Zeitung',
		title: 'Intelligenzforschung: Gott lebt',
		url: 'https://web.archive.org/web/20230426150757/https://www.faz.net/aktuell/feuilleton/intelligenzforschung-gott-lebt-12557007.html'
	},
	{
		date: '2013-08-26',
		language: 'German',
		outlet: 'heise online',
		title: 'Computerprogramm bestätigt Gödels Gottesbeweis',
		url: 'https://www.heise.de/news/Computerprogramm-bestaetigt-Goedels-Gottesbeweis-1942504.html'
	},
	{
		date: '2013-08-26',
		language: 'German',
		outlet: 'Telepolis',
		title: 'Computer beweist die Existenz Gottes',
		url: 'https://web.archive.org/web/20140118083632/http://www.heise.de/tp/artikel/39/39766/1.html'
	},
	{
		date: '2013',
		language: 'Spanish',
		outlet: 'ACI Prensa',
		title: 'Científicos prueban informáticamente que existe Dios',
		url: 'https://web.archive.org/web/20140614190756/http://www.aciprensa.com/noticias/cientificos-prueban-informaticamente-que-existe-dios-50505/'
	},
	{
		date: '2013',
		language: 'Dutch',
		outlet: 'BdSpinoza',
		title: 'Computer bevestigt dat Gödels godsbewijs logisch klopt',
		url: 'https://web.archive.org/web/20150512144630/http://spinoza.blogse.nl/log/computer-bevestigt-dat-godels-godsbewijs-logisch-klopt.html'
	},
	{
		date: '2013',
		language: 'Indonesian',
		outlet: 'AndaiKata',
		title: 'Membuktikan Keberadaan Tuhan Secara Ilmiah',
		url: 'https://web.archive.org/web/20251118133346/https://www.andaikata.com/dunia/membuktikan-keberadaan-tuhan-secara-ilmiah.html'
	},
	{
		date: '2013',
		language: 'Spanish',
		outlet: 'Marabilias',
		title: 'Demostrado científicamente, Dios existe',
		url: 'https://web.archive.org/web/20140820173257/http://tendencias.vozpopuli.com/cultura/1957-demostrado-cientificamente-dios-existe'
	}
];

/** [language, its code, its articles] */
export const pressByLanguage = Object.entries(codes).map(
	([language, code]) => [language, code, press.filter((a) => a.language === language)] as const
);

export function formatDate(date: string) {
	const [year, month, day] = date.split('-');
	if (!month) return year;
	return new Date(`${date}${day ? '' : '-01'}T00:00:00Z`).toLocaleDateString('en-GB', {
		year: 'numeric',
		month: 'long',
		day: day ? 'numeric' : undefined,
		timeZone: 'UTC'
	});
}
