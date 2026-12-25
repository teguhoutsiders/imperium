/* Bank soal 600 (Teguh 2026-11-29: "grammar dasar, menengah & lanjut IELTS masing-masing minimal 200 soal, total 600").
   Ditambahkan ke window.BANK_SOAL (file 08 + 09), jadi otomatis ikut Latihan Soal, Tes Level, dan tombol latihan di tiap tingkat.
   Format ringkas: Q(tingkat, soal, [JAWABAN BENAR, pilihan salah...], pembahasan, kode bentuk). Daftar kode bentuk ada di js/45-bentuk-soal.js. Jawaban benar selalu ditulis pertama;
   urutan pilihan diacak otomatis saat soal tampil (soalAcak di file 11), jadi tidak terlihat. Soal yang teksnya sama dengan soal lama dilewati. */
(function () {
  var S = window.BANK_SOAL = window.BANK_SOAL || [];
  var ada = {}; S.forEach(function (q) { ada[q[0] + "|" + q[3]] = 1; });
  function Q(lv, soal, op, bahas, bentuk) { var k = soal + "|" + lv; if (ada[k]) return; ada[k] = 1; S.push([soal, op, 0, lv, bahas, bentuk]); }
  var D = Q.bind(null, "dasar"), M = Q.bind(null, "menengah"), L = Q.bind(null, "lanjut");

  /* ===================== DASAR ===================== */
  /* to be */
  D("I ___ a planner at a mining company.", ["am", "is", "are"], "Subjek I selalu memakai to be 'am'.", "SPB");
  D("You ___ late again today.", ["are", "is", "am"], "Subjek you memakai 'are', baik tunggal maupun jamak.", "SPB");
  D("The trucks ___ ready for the shift.", ["are", "is", "am"], "'The trucks' jamak (ada -s), jadi to be-nya 'are'.", "SPB");
  D("It ___ very hot in the pit today.", ["is", "are", "am"], "Subjek it memakai 'is'.", "SPB");
  D("My father and I ___ from Ketapang.", ["are", "is", "am"], "Dua orang (my father and I) = jamak, jadi 'are'.", "SPB");
  D("___ she your new supervisor?", ["Is", "Are", "Am"], "Kalimat tanya to be: to be pindah ke depan. She → Is.", "SPB");
  D("We ___ not at home yesterday.", ["were", "was", "are"], "'Yesterday' = lampau. Bentuk lampau to be untuk we/you/they adalah 'were'.", "PAB");
  D("He ___ sick last week.", ["was", "were", "is"], "'Last week' = lampau. Untuk I/he/she/it bentuk lampaunya 'was'.", "PAB");
  D("___ you at the site last night?", ["Were", "Was", "Did"], "Pertanyaan lampau dengan to be: you → Were. 'Did' dipakai bila ada kata kerja utama.", "PAB");
  D("The parts ___ expensive last year.", ["were", "was", "are"], "'The parts' jamak dan 'last year' lampau → were.", "PAB");
  /* simple present */
  D("He ___ his car every Sunday.", ["washes", "wash", "washing"], "He + kata kerja + s/es. Kata berakhiran -sh diberi -es: washes.", "SP");
  D("The bus ___ at 6 a.m.", ["leaves", "leave", "leaving"], "Jadwal tetap pakai Simple Present; subjek tunggal (the bus) → leaves.", "SP");
  D("My sister ___ English very well.", ["speaks", "speak", "speaking"], "Subjek tunggal (my sister = she) → speaks.", "SP");
  D("Water ___ at 100 degrees Celsius.", ["boils", "boil", "is boil"], "Fakta ilmiah memakai Simple Present. Water = it → boils.", "SP");
  D("The operator ___ a lot of coffee.", ["drinks", "drink", "drinking"], "Kebiasaan + subjek tunggal → drinks.", "SP");
  D("She ___ in Pontianak.", ["lives", "live", "living"], "She + V1 + s → lives.", "SP");
  D("He ___ to the gym twice a week.", ["goes", "go", "gos"], "Kata kerja berakhiran -o diberi -es: go → goes.", "SP");
  D("My son ___ his homework after dinner.", ["does", "do", "dos"], "do untuk he/she/it menjadi 'does'.", "SP");
  D("The trainer ___ safety classes on Fridays.", ["teaches", "teach", "teachs"], "Berakhiran -ch diberi -es: teaches.", "SP");
  D("The baby ___ a lot at night.", ["cries", "crys", "cry"], "Konsonan + y → ganti y dengan -ies: cry → cries.", "SP");
  D("___ your brother work on Saturdays?", ["Does", "Do", "Is"], "Tanya Simple Present untuk he/she/it pakai Does, kata kerjanya tetap V1 (work).", "SP");
  D("Where ___ they live?", ["do", "does", "are"], "They memakai 'do' dalam kalimat tanya Simple Present.", "SP");
  D("My friends ___ not like spicy food.", ["do", "does", "are"], "'My friends' jamak → do not (don't) + V1.", "SP");
  D("It ___ not snow in Indonesia.", ["does", "do", "is"], "Negatif Simple Present untuk it: does not + V1.", "SP");
  D("What time ___ the shift start?", ["does", "do", "is"], "'The shift' tunggal; tanya Simple Present → does + V1 (start).", "SP");
  D("He ___ not have a car.", ["does", "do", "is"], "He + does not + have. 'Has' kembali ke 'have' setelah does.", "SP");
  D("I ___ not understand this word.", ["do", "does", "am"], "I memakai 'do not' (don't) untuk negatif Simple Present.", "SP");
  /* adverb of frequency */
  D("Which sentence is correct? (letak 'always')", ["I always check the oil.", "I check always the oil.", "Always I am check the oil."], "Adverb frekuensi (always, usually, never) diletakkan sebelum kata kerja utama.", "FREQ");
  D("He is ___ late. He arrives on time every day.", ["never", "always", "usually"], "Datang tepat waktu setiap hari berarti tidak pernah terlambat: never.", "FREQ");
  D("'Sometimes' artinya:", ["kadang-kadang", "selalu", "tidak pernah"], "Sometimes = kadang-kadang. Always = selalu, never = tidak pernah.", "FREQ");
  D("Which sentence is correct? (letak 'always' dengan to be)", ["She is always busy.", "She always busy.", "Always she busy is."], "Dengan to be, adverb frekuensi diletakkan sesudahnya: is always.", "FREQ");
  D("We ___ eat rice for breakfast. (biasanya)", ["usually", "never", "rarely"], "Biasanya = usually.", "FREQ");
  /* present continuous */
  D("I ___ for the bus right now.", ["am waiting", "wait", "waits"], "'Right now' = sedang terjadi → am/is/are + V-ing.", "PC");
  D("Listen! Someone ___ at the door.", ["is knocking", "knocks", "knock"], "'Listen!' menandakan sedang terjadi saat ini → is knocking.", "PC");
  D("The mechanics ___ the engine at the moment.", ["are repairing", "repairs", "is repairing"], "'At the moment' + subjek jamak → are + V-ing.", "PC");
  D("What ___ she doing?", ["is", "are", "does"], "Present Continuous: is/am/are + V-ing. She → is.", "PC");
  D("We ___ not working today. It's a holiday.", ["are", "is", "do"], "Negatif Present Continuous: we are not + V-ing.", "PC");
  D("Be quiet! The baby ___.", ["is sleeping", "sleeps", "sleep"], "Perintah 'Be quiet!' menunjukkan kegiatan sedang berlangsung.", "PC");
  D("He ___ next to me now. (sit)", ["is sitting", "is siting", "sits"], "Kata satu suku dengan pola konsonan-vokal-konsonan: huruf akhir digandakan → sitting.", "PC");
  D("They ___ in the park now. (run)", ["are running", "are runing", "run"], "run → running (n digandakan).", "PC");
  D("She ___ dinner right now. (make)", ["is making", "is makeing", "makes"], "Kata berakhiran -e: buang e lalu tambah -ing → making.", "PC");
  D("Which verb is NOT normally used in the continuous form?", ["know", "work", "drive"], "Kata kerja keadaan (know, like, want, need) biasanya tidak dipakai dalam bentuk -ing.", "PC");
  /* simple past */
  D("I ___ my keys yesterday.", ["lost", "lose", "losed"], "lose → lost (tidak beraturan).", "PA");
  D("We ___ a new truck last month.", ["bought", "buyed", "buy"], "buy → bought (tidak beraturan).", "PA");
  D("He ___ a letter to the manager two days ago.", ["wrote", "writed", "write"], "write → wrote. 'Two days ago' = lampau.", "PA");
  D("She ___ the bus this morning.", ["took", "taked", "take"], "take → took (tidak beraturan).", "PA");
  D("They ___ the game last night.", ["won", "winned", "win"], "win → won.", "PA");
  D("I ___ my friend at the market yesterday.", ["met", "meeted", "meet"], "meet → met.", "PA");
  D("The truck ___ down last week.", ["broke", "breaked", "break"], "break → broke. Break down = rusak/mogok.", "PA");
  D("We ___ dinner at 7 last night.", ["had", "have", "haved"], "have → had.", "PA");
  D("He ___ a mistake in the report.", ["made", "maked", "make"], "make → made.", "PA");
  D("I ___ English last night. (study)", ["studied", "studyed", "study"], "Konsonan + y → ganti jadi -ied: studied.", "PA");
  D("She ___ the engine. (stop)", ["stopped", "stoped", "stop"], "stop → stopped (p digandakan).", "PA");
  D("___ they finish the job on time?", ["Did", "Do", "Were"], "Tanya Simple Past: Did + subjek + V1.", "PA");
  D("I didn't ___ the email.", ["read", "reads", "readed"], "Setelah didn't, kata kerja kembali ke V1: read.", "PA");
  D("Where ___ you go last weekend?", ["did", "do", "were"], "'Last weekend' = lampau → did + V1 (go).", "PA");
  D("She ___ not come to work yesterday.", ["did", "does", "was"], "Negatif Simple Past: did not + V1.", "PA");
  D("We ___ in Sandai two years ago.", ["lived", "live", "living"], "'Two years ago' = lampau → lived.", "PA");
  D("Yesterday the meeting ___ for two hours.", ["lasted", "lasts", "last"], "'Yesterday' = lampau → lasted.", "PA");
  D("He ___ to Jakarta by plane last month. (fly)", ["flew", "flied", "flown"], "fly → flew (V2). 'Flown' adalah V3.", "PA");
  D("I ___ a strange noise from the engine. (hear)", ["heard", "heared", "hear"], "hear → heard.", "PA");
  D("She ___ me the answer yesterday. (tell)", ["told", "telled", "tell"], "tell → told.", "PA");
  /* future */
  D("The phone is ringing. — I ___ answer it.", ["will", "am going to", "did"], "Keputusan spontan saat itu juga memakai 'will'.", "FW");
  D("We ___ going to visit my grandmother next week.", ["are", "will", "do"], "Rencana yang sudah diputuskan: am/is/are going to + V1.", "FG");
  D("She ___ going to start a new job in January.", ["is", "are", "will"], "She + is going to.", "FG");
  D("Next year, I ___ 30 years old.", ["will be", "will", "am be"], "Will selalu diikuti V1; to be bentuk dasarnya 'be' → will be.", "FW");
  D("They won't ___ the meeting tomorrow.", ["attend", "attending", "attends"], "Won't (will not) + V1.", "FW");
  D("___ you come to the party tomorrow?", ["Will", "Do", "Did"], "Pertanyaan masa depan: Will + subjek + V1.", "FW");
  /* articles */
  D("I saw ___ elephant at the zoo.", ["an", "a", "many"], "Elephant diawali bunyi vokal (e) → an.", "ART");
  D("He wants to be ___ doctor.", ["a", "an", "the"], "Profesi tunggal memakai a/an. Doctor diawali bunyi konsonan → a.", "ART");
  D("It takes ___ hour to get there.", ["an", "a", "the"], "Hour dibaca 'aur' (h tidak dibunyikan), diawali bunyi vokal → an.", "ART");
  D("She is ___ best student in the class.", ["the", "a", "an"], "Superlatif (best, biggest) selalu memakai 'the'.", "ART");
  D("___ sun rises in the east.", ["The", "A", "An"], "Benda yang hanya ada satu (the sun, the moon) memakai 'the'.", "ART");
  D("I need ___ umbrella.", ["an", "a", "many"], "Umbrella diawali bunyi vokal → an.", "ART");
  D("He works at ___ university in Pontianak.", ["a", "an", "many"], "University dibaca 'yu-ni...' (bunyi konsonan y) → a, bukan an.", "ART");
  /* plural */
  D("Plural of 'child':", ["children", "childs", "childrens"], "Child → children (jamak tidak beraturan).", "PLU");
  D("Plural of 'box':", ["boxes", "boxs", "boxies"], "Kata berakhiran -x diberi -es: boxes.", "PLU");
  D("Plural of 'knife':", ["knives", "knifes", "knive"], "Kata berakhiran -fe/-f biasanya menjadi -ves: knives.", "PLU");
  D("Plural of 'man':", ["men", "mans", "mens"], "Man → men (tidak beraturan).", "PLU");
  D("Plural of 'battery':", ["batteries", "batterys", "battery"], "Konsonan + y → -ies: batteries.", "PLU");
  D("Plural of 'foot':", ["feet", "foots", "feets"], "Foot → feet (tidak beraturan).", "PLU");
  D("Plural of 'woman':", ["women", "womans", "womens"], "Woman → women.", "PLU");
  /* pronouns */
  D("Rudi is my friend. I see ___ every day.", ["him", "he", "his"], "Setelah kata kerja (see) dipakai kata ganti objek: him.", "PRO");
  D("Please give ___ the report. (kepada saya)", ["me", "I", "my"], "Objek dari 'give' → me.", "PRO");
  D("This bag is ___. (milik saya)", ["mine", "my", "me"], "Di akhir kalimat tanpa kata benda sesudahnya pakai 'mine'. 'My' harus diikuti kata benda (my bag).", "PRO");
  D("That house is ___. (milik mereka)", ["theirs", "their", "them"], "Possessive pronoun berdiri sendiri: theirs.", "PRO");
  D("The dog is eating ___ food.", ["its", "it's", "it"], "'Its' = miliknya (benda/hewan). 'It's' = it is.", "PRO");
  D("___ are my colleagues, Andi and Budi.", ["They", "Them", "Their"], "Sebagai subjek pakai 'They'.", "PRO");
  D("Can you help ___? We are lost.", ["us", "we", "our"], "Objek dari 'help' untuk 'we' adalah 'us'.", "PRO");
  D("Is this pen ___? (milikmu)", ["yours", "your", "you"], "Possessive pronoun berdiri sendiri: yours.", "PRO");
  D("My wife and ___ live in Ketapang.", ["I", "me", "my"], "Bagian dari subjek kalimat → I (bukan me).", "PRO");
  /* prepositions */
  D("We have a meeting ___ Friday morning.", ["on", "in", "at"], "Hari (termasuk 'Friday morning') memakai 'on'.", "PT");
  D("I go to bed ___ night.", ["at", "in", "on"], "Ungkapan tetap: at night. Tapi in the morning / in the afternoon.", "PT");
  D("She was born ___ 15 March.", ["on", "in", "at"], "Tanggal memakai 'on'.", "PT");
  D("I'll see you ___ the afternoon.", ["in", "on", "at"], "In the morning / in the afternoon / in the evening.", "PT");
  D("He lives ___ Ketapang.", ["in", "on", "at"], "Kota/negara memakai 'in'.", "PT");
  D("The cat is hiding ___ the bed.", ["under", "between", "among"], "Under = di bawah. Between = di antara dua, among = di antara banyak.", "PT");
  D("The office is ___ the bank and the post office.", ["between", "among", "under"], "Di antara DUA tempat → between.", "PT");
  D("The keys are ___ my pocket.", ["in", "on", "at"], "Di dalam sesuatu (saku, kotak, ruangan) → in.", "PT");
  D("He is afraid ___ dogs.", ["of", "from", "with"], "Pasangan tetap: afraid of.", "DP");
  D("She is interested ___ music.", ["in", "on", "at"], "Pasangan tetap: interested in.", "DP");
  D("Wait ___ me, please.", ["for", "to", "at"], "Pasangan tetap: wait for.", "DP");
  D("Listen ___ the instructor.", ["to", "at", "for"], "Pasangan tetap: listen to.", "DP");
  D("I go to work ___ motorbike.", ["by", "with", "on the"], "Alat transportasi umumnya memakai 'by': by bus, by car, by motorbike.", "PT");
  /* there is/are */
  D("There ___ a mistake in this report.", ["is", "are", "be"], "'A mistake' tunggal → There is.", "TH");
  D("There ___ many people at the market.", ["are", "is", "has"], "'Many people' jamak → There are.", "TH");
  D("___ there any milk in the fridge?", ["Is", "Are", "Do"], "Milk tidak bisa dihitung (uncountable) → Is there.", "TH");
  D("There ___ some problems yesterday.", ["were", "was", "are"], "Jamak + lampau → There were.", "TH");
  /* modals */
  D("She ___ swim very well.", ["can", "cans", "can to"], "Modal (can, must, should) tidak diberi -s dan langsung diikuti V1.", "MOD");
  D("I ___ drive when I was 15.", ["could", "can", "could to"], "Kemampuan di masa lampau → could + V1.", "MOD");
  D("You ___ not use your phone while driving.", ["must", "do", "are"], "Larangan keras: must not + V1.", "MOD");
  D("___ I borrow your pen?", ["Can", "Do", "Am"], "Meminta izin: Can I ...? / May I ...?", "MOD");
  D("He ___ see a doctor. He looks sick.", ["should", "should to", "shoulds"], "Saran → should + V1 (tanpa 'to').", "MOD");
  D("You don't ___ to come tomorrow. It's a holiday.", ["have", "must", "should"], "Don't have to = tidak perlu (tidak wajib).", "MOD");
  /* comparison */
  D("My car is ___ than yours.", ["faster", "more fast", "fastest"], "Kata sifat pendek + -er + than: faster than.", "CMP");
  D("This road is ___ than the old one.", ["better", "gooder", "more good"], "Good → better → best (tidak beraturan).", "CMP");
  D("Today is the ___ day of the year.", ["hottest", "hotter", "most hot"], "Superlatif kata pendek: the + -est. Hot → hottest (t digandakan).", "SUP");
  D("This exam is ___ than the last one.", ["more difficult", "difficulter", "most difficult"], "Kata sifat panjang (2+ suku kata) memakai more ... than.", "CMP");
  D("He is ___ worker in the team.", ["the worst", "the baddest", "the most bad"], "Bad → worse → worst.", "SUP");
  D("Ani is as tall ___ Budi.", ["as", "than", "like"], "Perbandingan setara: as + adjective + as.", "EQ");
  D("The new pump is ___ than the old one. (cheap)", ["cheaper", "more cheap", "cheapest"], "Cheap pendek → cheaper than.", "CMP");
  D("Which is the ___ way? (easy)", ["easiest", "easyest", "most easy"], "Easy → easiest (y jadi i).", "SUP");
  /* countable / uncountable */
  D("There isn't ___ sugar left.", ["much", "many", "a"], "Sugar tidak bisa dihitung → much.", "QTY");
  D("Can I have ___ water, please?", ["some", "a", "many"], "Permintaan sopan dengan benda tak terhitung → some.", "QTY");
  D("I have ___ friends in Jakarta.", ["a few", "a little", "much"], "Friends dapat dihitung → a few. A little untuk benda tak terhitung.", "QTY");
  D("There is ___ fuel in the tank. We need to refill soon.", ["a little", "a few", "many"], "Fuel tak terhitung → a little (sedikit).", "QTY");
  /* question words */
  D("___ do you live? — In Ketapang.", ["Where", "When", "Who"], "Jawaban tempat → Where.", "WH");
  D("___ is the meeting? — At 2 p.m.", ["When", "Where", "Who"], "Jawaban waktu → When.", "WH");
  D("___ bag is this? — It's Rina's.", ["Whose", "Who", "Who's"], "Menanyakan kepemilikan → Whose.", "WH");
  D("___ did you come late? — Because of the rain.", ["Why", "How", "What"], "Jawaban alasan (because) → Why.", "WH");
  D("___ do you go to work? — By motorbike.", ["How", "What", "Where"], "Menanyakan cara → How.", "WH");
  D("___ old are you?", ["How", "What", "Which"], "Menanyakan umur: How old.", "WH");
  D("___ is your favorite food?", ["What", "Who", "Where"], "Menanyakan benda → What.", "WH");
  D("___ often do you check the tires?", ["How", "What", "When"], "Menanyakan seberapa sering: How often.", "WH");
  /* conjunction, this/that, imperative */
  D("I like tea, ___ I don't like coffee.", ["but", "and", "so"], "Dua hal berlawanan → but.", "CON");
  D("Do you want tea ___ coffee?", ["or", "but", "so"], "Pilihan → or.", "CON");
  D("He worked hard, ___ he got a bonus.", ["so", "but", "or"], "Akibat → so.", "CON");
  D("___ shoes are new. (dekat, jamak)", ["These", "This", "That"], "Dekat + jamak → these.", "DEM");
  D("___ is my office over there.", ["That", "These", "Those"], "Jauh (over there) + tunggal → that.", "DEM");
  D("Please ___ your helmet on site.", ["wear", "wears", "wearing"], "Kalimat perintah dimulai dengan V1.", "IMP");
  D("___ touch the hot engine!", ["Don't", "Not", "No"], "Larangan: Don't + V1.", "IMP");
  /* kata dan ungkapan */
  D("'Wrench' di bengkel artinya:", ["kunci pas", "palu", "obeng"], "Wrench = kunci pas/kunci inggris. Palu = hammer, obeng = screwdriver.", "VOC");
  D("'Tire' artinya:", ["ban", "rem", "setir"], "Tire (AS) / tyre (Inggris) = ban. Rem = brake, setir = steering wheel.", "VOC");
  D("The opposite of 'cheap' is:", ["expensive", "small", "easy"], "Cheap (murah) lawannya expensive (mahal).", "VOC");
  D("The opposite of 'early' is:", ["late", "fast", "slow"], "Early (awal/cepat datang) lawannya late (terlambat).", "VOC");
  D("'Yesterday' artinya:", ["kemarin", "besok", "hari ini"], "Yesterday = kemarin, tomorrow = besok, today = hari ini.", "VOC");
  D("'Warehouse' artinya:", ["gudang", "kantor", "bengkel"], "Warehouse = gudang. Bengkel = workshop.", "VOC");
  D("Which day comes after Tuesday?", ["Wednesday", "Thursday", "Monday"], "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.", "VOC");
  D("'Twelve' adalah angka:", ["12", "20", "2"], "Twelve = 12, twenty = 20, two = 2.", "VOC");
  D("Which word is a verb?", ["arrive", "arrival", "early"], "Arrive (tiba) kata kerja; arrival kata benda; early kata sifat/keterangan.", "POS");
  D("Which word is an adjective?", ["heavy", "heavily", "weight"], "Heavy (berat) kata sifat; heavily kata keterangan; weight kata benda.", "POS");
  D("He drives very ___.", ["carefully", "careful", "care"], "Menerangkan kata kerja (drives) → adverb: carefully.", "WF");
  D("She is a ___ driver.", ["careful", "carefully", "care"], "Menerangkan kata benda (driver) → adjective: careful.", "WF");
  D("Which sentence is correct? (any)", ["I don't have any money.", "I don't have no money.", "I doesn't have any money."], "Kalimat negatif cukup satu kata negatif + any. I memakai don't.", "QTY");
  D("Which sentence is correct? (can)", ["She can speak English.", "She can speaks English.", "She cans speak English."], "Setelah can, kata kerja tetap V1 tanpa -s.", "MOD");
  D("Which sentence is correct? (question)", ["Where do you work?", "Where you work?", "Where does you work?"], "Tanya Simple Present butuh do/does; you → do.", "SP");
  D("Which sentence is correct? (past)", ["He went home early yesterday.", "He goed home early yesterday.", "He go home early yesterday."], "Go → went (V2).", "PA");
  D("'How are you?' — The best reply:", ["I'm fine, thank you.", "I'm 30 years old.", "I'm a planner."], "Menanyakan kabar dijawab dengan keadaan: I'm fine / I'm good.", "EXP");
  D("'Nice to meet you.' — The best reply:", ["Nice to meet you too.", "You're welcome.", "I'm sorry."], "Balasan perkenalan: Nice to meet you too.", "EXP");
  D("'Excuse me' dipakai untuk:", ["minta permisi atau minta perhatian dengan sopan", "mengucapkan selamat tinggal", "berterima kasih"], "Excuse me = permisi. Terima kasih = thank you.", "EXP");
  D("Jam 7:30 dibaca:", ["half past seven", "half past eight", "seven fifteen"], "Half past seven = setengah delapan (7:30).", "TIME");
  D("Jam 9:15 dibaca:", ["a quarter past nine", "a quarter to nine", "nine fifty"], "A quarter past nine = 9:15. A quarter to nine = 8:45.", "TIME");
  D("Jam 10:45 dibaca:", ["a quarter to eleven", "a quarter past ten", "ten fifteen"], "A quarter to eleven = 15 menit sebelum jam 11 = 10:45.", "TIME");
  D("'Can you repeat that, please?' artinya:", ["Bisa diulang?", "Bisa dipercepat?", "Bisa dibatalkan?"], "Repeat = mengulang. Kalimat sopan saat tidak menangkap ucapan orang.", "EXP");
  D("Which is correct? (umur)", ["She is 25 years old.", "She has 25 years old.", "She have 25 years."], "Umur dalam bahasa Inggris memakai to be: She is 25 (years old).", "SPB");
  D("Which is correct? (pekerjaan)", ["My brother is a mechanic.", "My brother mechanic.", "My brother is mechanic a."], "Subjek + to be + a + profesi.", "SPB");
  D("The meeting room is on the ___ floor. (lantai 3)", ["third", "three", "thirdth"], "Bilangan urutan: first, second, third.", "NUM");
  D("I usually ___ up at 5 a.m.", ["get", "gets", "getting"], "Subjek I → V1 tanpa -s.", "SP");
  D("Does she ___ in the office?", ["work", "works", "working"], "Setelah does, kata kerja kembali ke V1.", "SP");
  D("My manager ___ two cars.", ["has", "have", "haves"], "He/she/it memakai 'has'.", "SP");
  D("We ___ busy yesterday, so we didn't call you.", ["were", "are", "was"], "Lampau + we → were.", "PAB");
  D("He ___ watching TV when I came home.", ["was", "were", "is"], "Past Continuous: he + was + V-ing.", "PCP");
  D("Which is correct? (plural noun)", ["two trucks", "two truck", "twos truck"], "Setelah angka lebih dari satu, kata benda diberi -s.", "PLU");
  D("I am ___ tired to work. (terlalu)", ["too", "to", "two"], "Too = terlalu. To = ke/untuk. Two = dua.", "TOO");
  D("Choose the correct spelling:", ["Wednesday", "Wensday", "Wednesdey"], "Ejaan benar: Wednesday (huruf d tidak dibaca).", "EJ");

  /* ===================== MENENGAH ===================== */
  /* present perfect vs simple past */
  M("I ___ never ___ to Bali.", ["have / been", "has / been", "did / go"], "Pengalaman hidup tanpa waktu spesifik → Present Perfect: have + been.", "PP");
  M("She ___ in this company since she graduated.", ["has worked", "worked", "works"], "'Since' + titik waktu, masih berlangsung sampai sekarang → Present Perfect.", "PP");
  M("We ___ the project last year.", ["completed", "have completed", "has completed"], "Ada waktu lampau yang jelas (last year) → Simple Past, bukan Present Perfect.", "PA");
  M("How long ___ you known him?", ["have", "did", "are"], "How long + Present Perfect untuk keadaan yang masih berlangsung.", "PP");
  M("I ___ my wallet. I can't find it anywhere.", ["have lost", "lose", "was losing"], "Kejadian lampau yang akibatnya masih terasa sekarang → Present Perfect.", "PP");
  M("He ___ just ___ the office.", ["has / left", "have / left", "is / leave"], "'Just' (baru saja) + Present Perfect; he → has.", "PP");
  M("They ___ already ___ the new filter.", ["have / installed", "has / installed", "did / install"], "'Already' umumnya dengan Present Perfect; they → have.", "PP");
  M("Have you finished the report ___?", ["yet", "since", "ago"], "'Yet' dipakai di akhir kalimat tanya/negatif Present Perfect.", "PP");
  M("I bought this laptop two years ___.", ["ago", "since", "for"], "'Ago' (yang lalu) dipakai dengan Simple Past.", "PA");
  M("We have been waiting ___ two hours.", ["for", "since", "ago"], "For + lama waktu (two hours). Since + titik waktu (since 8 a.m.).", "PPC");
  M("She ___ English for three years and she still studies every day.", ["has been studying", "studied", "is studying"], "Mulai di masa lalu dan masih berlanjut → Present Perfect Continuous.", "PPC");
  M("It ___ since this morning, and it's still raining.", ["has been raining", "rained", "rains"], "Sejak pagi dan masih berlangsung → has been + V-ing.", "PPC");
  /* past continuous / past perfect */
  M("What ___ you doing at 8 p.m. last night?", ["were", "did", "are"], "Kegiatan yang sedang berlangsung pada jam tertentu di masa lalu → Past Continuous.", "PAC");
  M("I was driving home when the tire ___.", ["burst", "was bursting", "bursts"], "Kejadian singkat yang menyela kegiatan panjang → Simple Past.", "PCP");
  M("While she was cooking, the phone ___.", ["rang", "was ringing", "rings"], "Kegiatan panjang (was cooking) disela kejadian singkat (rang).", "PCP");
  M("They ___ football when it started to rain.", ["were playing", "played", "are playing"], "Kegiatan yang sedang berlangsung saat disela → Past Continuous.", "PCP");
  M("When we arrived, the train ___ already ___.", ["had / left", "has / left", "was / leave"], "Kejadian yang terjadi lebih dulu sebelum kejadian lampau lain → Past Perfect.", "PAP");
  M("She was tired because she ___ all night.", ["had worked", "has worked", "works"], "Penyebab yang terjadi sebelum keadaan lampau → Past Perfect.", "PAP");
  M("After he ___ the oil, he started the engine.", ["had changed", "has changed", "changes"], "Urutan dua kejadian lampau: yang pertama memakai Past Perfect.", "PAP");
  /* passive */
  M("English ___ all over the world.", ["is spoken", "speaks", "is speaking"], "Passive Simple Present: is/are + V3. English tidak bisa 'berbicara'.", "PVS");
  M("The bridge ___ in 1998.", ["was built", "built", "is built"], "Passive Simple Past: was/were + V3.", "PVP");
  M("The new parts ___ next week.", ["will be delivered", "will deliver", "are delivering"], "Passive masa depan: will be + V3.", "PVF");
  M("The unit ___ right now.", ["is being repaired", "is repairing", "repairs"], "Passive Present Continuous: is being + V3.", "PVC");
  M("The report ___ already ___.", ["has / been sent", "has / sent", "is / sent"], "Passive Present Perfect: has been + V3.", "PVPP");
  M("The tires must ___ every week.", ["be checked", "check", "be check"], "Passive dengan modal: must be + V3.", "PVM");
  M("My bag ___ at the airport last month.", ["was stolen", "stole", "was stealing"], "Tas dicuri (pasif), lampau → was + V3.", "PVP");
  M("This road ___ by trucks every day.", ["is used", "uses", "is using"], "Jalan dipakai oleh truk → Passive: is used.", "PVS");
  M("The meeting ___ until Monday.", ["has been postponed", "has postponed", "is postponing"], "Rapat ditunda (pasif) → has been postponed.", "PVPP");
  M("Active: 'They repair the trucks.' → Passive:", ["The trucks are repaired.", "The trucks repaired.", "The trucks are repair."], "Passive: objek pindah ke depan + is/are + V3.", "PVS");
  /* conditionals */
  M("If you heat ice, it ___.", ["melts", "will melted", "melted"], "Conditional 0 (fakta): If + present, present.", "C0");
  M("If I see him, I ___ him the news.", ["will tell", "would tell", "told"], "Conditional 1 (mungkin terjadi): If + present, will + V1.", "C1");
  M("If she ___ harder, she will pass the test.", ["studies", "will study", "studied"], "Setelah 'if' pada Conditional 1 pakai Simple Present, bukan will.", "C1");
  M("If I ___ rich, I would buy a new house.", ["were", "am", "will be"], "Conditional 2 (khayalan sekarang): If + past (were), would + V1.", "C2");
  M("What would you do if you ___ the lottery?", ["won", "win", "will win"], "Conditional 2: if + Simple Past.", "C2");
  M("We ___ the train if we don't hurry.", ["will miss", "would miss", "missed"], "Conditional 1: akibat nyata di masa depan → will + V1.", "C1");
  M("Unless you ___ now, you will be late.", ["leave", "don't leave", "will leave"], "Unless = if not. Setelah unless pakai bentuk positif: unless you leave.", "C1");
  M("If I had a car, I ___ drive you home.", ["would", "will", "won't"], "Conditional 2 → would + V1.", "C2");
  /* relative clause */
  M("The woman ___ lives next door is a nurse.", ["who", "which", "whose"], "Who untuk orang.", "RC");
  M("The truck ___ we bought last year is very reliable.", ["that", "who", "whose"], "That/which untuk benda.", "RC");
  M("I know a man ___ son works in Australia.", ["whose", "who", "which"], "Whose = yang ... -nya (kepemilikan).", "RC");
  M("This is the year ___ I started my career.", ["when", "where", "who"], "When untuk waktu.", "RC");
  M("Ketapang, ___ I was born, is in West Kalimantan.", ["where", "which", "that"], "Where untuk tempat; 'that' tidak boleh dipakai setelah koma.", "RC");
  M("The engineer ___ I spoke to was very helpful.", ["who", "which", "whose"], "Orang → who (atau whom dalam bahasa formal).", "RC");
  M("The parts, ___ were ordered last week, have arrived.", ["which", "that", "who"], "Klausa tambahan berkoma (non-defining) memakai which, bukan that.", "RC");
  M("He is the man ___ helped me yesterday.", ["who", "which", "whose"], "Orang sebagai subjek klausa → who.", "RC");
  /* reported speech */
  M("He said, 'I will call you.' → He said he ___ call me.", ["would", "will", "can"], "Kalimat tidak langsung: will mundur menjadi would.", "RS");
  M("She said, 'I am tired.' → She said she ___ tired.", ["was", "is", "were"], "Am/is mundur menjadi was.", "RS");
  M("He asked, 'Where do you work?' → He asked me where I ___.", ["worked", "do work", "did I work"], "Pertanyaan tidak langsung memakai susunan kalimat biasa (subjek + kata kerja) dan tense mundur.", "RS");
  M("'Close the door,' he said. → He told me ___ the door.", ["to close", "close", "closing"], "Perintah tidak langsung: told + orang + to + V1.", "RS");
  M("She said, 'I have finished.' → She said she ___ finished.", ["had", "has", "have"], "Present Perfect mundur menjadi Past Perfect.", "RS");
  M("He asked me ___ I liked my new job.", ["if", "that", "what"], "Pertanyaan ya/tidak dalam kalimat tidak langsung memakai if/whether.", "RS");
  /* gerund / infinitive */
  M("I want ___ a new job.", ["to find", "finding", "find"], "Want + to + V1.", "INF");
  M("She avoided ___ the question.", ["answering", "to answer", "answer"], "Avoid + V-ing.", "GER");
  M("We plan ___ the workshop next month.", ["to expand", "expanding", "expand"], "Plan + to + V1.", "INF");
  M("He finished ___ the report at midnight.", ["writing", "to write", "write"], "Finish + V-ing.", "GER");
  M("I can't afford ___ a new car.", ["to buy", "buying", "buy"], "Afford + to + V1.", "INF");
  M("Do you mind ___ the window?", ["opening", "to open", "open"], "Mind + V-ing.", "GER");
  M("She promised ___ me the file.", ["to send", "sending", "send"], "Promise + to + V1.", "INF");
  M("I stopped ___ two years ago. Now I'm healthier.", ["smoking", "to smoke", "smoke"], "Stop + V-ing = berhenti melakukan. Stop + to V = berhenti untuk melakukan hal lain.", "GER");
  M("He kept ___ about the noise.", ["complaining", "to complain", "complain"], "Keep + V-ing = terus-menerus.", "GER");
  M("They agreed ___ the price.", ["to lower", "lowering", "lower"], "Agree + to + V1.", "INF");
  M("It's no use ___ about it now.", ["worrying", "to worry", "worry"], "Ungkapan tetap: it's no use + V-ing.", "GER");
  M("I'd rather ___ at home tonight.", ["stay", "to stay", "staying"], "Would rather + V1 tanpa 'to'.", "BI");
  M("You had better ___ a doctor.", ["see", "to see", "seeing"], "Had better + V1 tanpa 'to'.", "BI");
  M("Let me ___ you with that.", ["help", "to help", "helping"], "Let + orang + V1.", "BI");
  M("Would you like ___ some tea?", ["to have", "having", "have"], "Would like + to + V1.", "INF");
  M("It took us three hours ___ the engine.", ["to fix", "fixing", "fix"], "It takes/took + waktu + to + V1.", "INF");
  /* phrasal verbs */
  M("Please fill ___ this form.", ["in", "at", "on"], "Fill in (a form) = mengisi formulir.", "PHR");
  M("I need to pick ___ my son from school.", ["up", "on", "off"], "Pick up = menjemput.", "PHR");
  M("Don't give ___. You can do it!", ["up", "out", "off"], "Give up = menyerah.", "PHR");
  M("Can you find ___ when the parts will arrive?", ["out", "up", "off"], "Find out = mencari tahu.", "PHR");
  M("We have run ___ of diesel.", ["out", "off", "away"], "Run out of = kehabisan.", "PHR");
  M("The meeting was called ___ because of the storm.", ["off", "out", "up"], "Call off = membatalkan.", "PHR");
  M("Please turn ___ the light. It's dark.", ["on", "off", "out"], "Gelap → nyalakan: turn on.", "PHR");
  M("I'm looking ___ my glasses. Have you seen them?", ["for", "at", "after"], "Look for = mencari.", "PHR");
  M("She looks ___ her younger brother after school.", ["after", "for", "at"], "Look after = menjaga/merawat.", "PHR");
  M("He came ___ a good idea.", ["up with", "up to", "down with"], "Come up with = mendapatkan/mencetuskan (ide).", "PHR");
  M("Let's go ___ the plan again before the meeting.", ["over", "off", "out"], "Go over = memeriksa/meninjau ulang.", "PHR");
  M("The price of fuel went ___ last month.", ["up", "on", "off"], "Go up = naik (harga).", "PHR");
  /* linking words */
  M("___ it was raining, they continued working.", ["Although", "Despite", "Because"], "Although + kalimat lengkap (subjek + kata kerja). Despite + kata benda/V-ing.", "LNK");
  M("He was late ___ the traffic jam.", ["because of", "because", "although"], "Because of + kata benda. Because + kalimat.", "LNK");
  M("The truck is old. ___, it still runs well.", ["Nevertheless", "Because", "So that"], "Nevertheless = namun demikian (pertentangan).", "LNK");
  M("We need more data ___ we can decide.", ["before", "despite", "however"], "Before = sebelum (penghubung waktu antar-kalimat).", "LNK");
  M("Bring a jacket ___ it gets cold.", ["in case", "so", "despite"], "In case = untuk berjaga-jaga kalau.", "LNK");
  M("He saved money ___ he could buy a motorbike.", ["so that", "because of", "although"], "So that = supaya (tujuan).", "LNK");
  M("___ working hard, he didn't get promoted.", ["Despite", "Although", "However"], "Despite + V-ing.", "LNK");
  M("The engine overheated. ___, we had to stop.", ["Therefore", "However", "Although"], "Therefore = oleh karena itu (akibat).", "LNK");
  M("I'll call you ___ I arrive.", ["as soon as", "despite", "so"], "As soon as = segera setelah.", "LNK");
  /* modal */
  M("She isn't answering. She ___ be busy.", ["might", "mustn't", "shouldn't"], "Might = mungkin (dugaan yang tidak pasti).", "MOD");
  M("That ___ be Andi. He is in Jakarta today.", ["can't", "must", "should"], "Can't be = tidak mungkin (yakin tidak benar).", "MOD");
  M("You ___ have finished the job earlier. Now we are late.", ["should", "must", "can"], "Should have + V3 = seharusnya (tapi tidak dilakukan).", "MODP");
  M("I ___ work yesterday because it was a holiday.", ["didn't have to", "mustn't", "don't have to"], "Tidak wajib di masa lampau → didn't have to.", "MOD");
  M("He ___ have taken the keys. They aren't here and he was the last one in the room.", ["must", "can't", "needn't"], "Must have + V3 = pasti sudah (kesimpulan kuat tentang masa lalu).", "MODP");
  M("You ___ wear a tie. It's optional.", ["don't have to", "mustn't", "can't"], "Don't have to = tidak harus. Mustn't = dilarang.", "MOD");
  /* used to */
  M("I ___ play football every day when I was young.", ["used to", "use to", "am used to"], "Used to + V1 = dulu biasa (sekarang tidak lagi).", "USED");
  M("Did you ___ live in Pontianak?", ["use to", "used to", "using to"], "Setelah did, 'used' kembali menjadi 'use': Did you use to ...?", "USED");
  M("She ___ to working night shifts now.", ["is used", "used", "uses"], "Be used to + V-ing = sudah terbiasa.", "USED");
  /* so/such, too/enough */
  M("It was ___ a hot day that we stayed inside.", ["such", "so", "too"], "Such + a + adjective + noun + that.", "SO");
  M("The box is ___ heavy for me to lift.", ["too", "enough", "so much"], "Too + adjective = terlalu (sehingga tidak bisa).", "TOO");
  M("He isn't old ___ to drive.", ["enough", "too", "so"], "Adjective + enough = cukup.", "TOO");
  M("The coffee was ___ hot that I couldn't drink it.", ["so", "such", "too"], "So + adjective + that.", "SO");
  /* question tags, so/neither */
  M("You work here, ___?", ["don't you", "do you", "aren't you"], "Kalimat positif → tag negatif dengan kata bantu yang sama (do).", "TQ");
  M("She isn't coming, ___?", ["is she", "isn't she", "does she"], "Kalimat negatif → tag positif.", "TQ");
  M("They finished the job, ___?", ["didn't they", "did they", "haven't they"], "Simple Past positif → didn't they.", "TQ");
  M("Let's start, ___?", ["shall we", "will we", "don't we"], "Let's ... selalu ditutup dengan 'shall we?'.", "TQ");
  M("___ of the two trucks is working. Both are broken.", ["Neither", "Either", "Both"], "Neither = tidak satu pun dari keduanya.", "NEI");
  M("I don't like tea. — ___ do I.", ["Neither", "So", "Either"], "Setuju dengan kalimat negatif: Neither do I.", "SOI");
  M("I like coffee. — ___ do I.", ["So", "Neither", "Too"], "Setuju dengan kalimat positif: So do I.", "SOI");
  M("You can take ___ road. Both go to the site.", ["either", "neither", "both of"], "Either = salah satu dari dua (yang mana pun).", "NEI");
  /* wish */
  M("I wish I ___ speak English fluently.", ["could", "can", "will"], "Wish (sekarang) + past: can → could.", "WISH");
  M("I wish it ___ raining. I want to go out.", ["would stop", "stops", "will stop"], "Wish + would untuk berharap sesuatu berubah.", "WISH");
  /* quantifiers */
  M("___ the workers wear helmets. It's mandatory.", ["All", "Every", "Much"], "All + kata benda jamak. Every + kata benda tunggal.", "QTY");
  M("___ employee must attend the safety briefing.", ["Every", "All", "Many"], "Every + kata benda tunggal (employee).", "QTY");
  M("There were very ___ people at the meeting, only three.", ["few", "little", "much"], "Few untuk yang bisa dihitung (people).", "QTY");
  M("I have ___ time, so I can help you.", ["a little", "a few", "many"], "Time tak terhitung → a little (sedikit, tapi cukup).", "QTY");
  M("We have ___ trucks than last year.", ["fewer", "less", "little"], "Dalam bahasa baku: fewer untuk benda terhitung, less untuk tak terhitung.", "QTY");
  /* preposition pairs */
  M("She is responsible ___ the maintenance schedule.", ["for", "of", "to"], "Responsible for = bertanggung jawab atas.", "DP");
  M("He depends ___ his parents.", ["on", "of", "from"], "Depend on = bergantung pada.", "DP");
  M("I'm worried ___ the test.", ["about", "on", "at"], "Worried about = khawatir tentang.", "DP");
  M("This tool is different ___ that one.", ["from", "of", "at"], "Different from = berbeda dari.", "DP");
  M("We are proud ___ our team.", ["of", "for", "with"], "Proud of = bangga akan.", "DP");
  M("He apologized ___ being late.", ["for", "of", "to"], "Apologize for + V-ing.", "DP");
  M("The delivery is free ___ charge.", ["of", "from", "with"], "Ungkapan tetap: free of charge = gratis.", "DP");
  M("She is married ___ an engineer.", ["to", "with", "for"], "Married to = menikah dengan.", "DP");
  /* comparison */
  M("This truck is ___ more powerful than the old one.", ["much", "very", "more"], "Menguatkan perbandingan: much/far + comparative. 'Very more' salah.", "CMP");
  M("The second test was ___ easier than the first.", ["a bit", "very", "too"], "A bit/slightly + comparative = sedikit lebih.", "CMP");
  M("He works ___ than anyone else.", ["harder", "more hard", "hardly"], "Hard (keras) → harder. Hardly = hampir tidak.", "CMP");
  M("'Hardly' artinya:", ["hampir tidak", "dengan keras", "sangat"], "Hardly = hampir tidak. Contoh: I could hardly hear him.", "VOC");
  /* vocabulary kerja */
  M("'Deadline' artinya:", ["batas waktu", "rapat", "gaji"], "Deadline = batas waktu terakhir.", "VOC");
  M("'Overtime' artinya:", ["lembur", "istirahat", "cuti"], "Overtime = jam kerja lembur.", "VOC");
  M("'Shortage' artinya:", ["kekurangan", "kelebihan", "pengiriman"], "Shortage = kekurangan (stok, tenaga, dll).", "VOC");
  M("'Maintain' paling dekat artinya:", ["keep in good condition", "break", "buy"], "Maintain = merawat/menjaga tetap baik.", "VOC");
  M("'Estimate' artinya:", ["perkiraan", "hasil pasti", "tagihan"], "Estimate = perkiraan (biaya, waktu).", "VOC");
  M("'Inspect' paling dekat artinya:", ["examine carefully", "ignore", "repair"], "Inspect = memeriksa dengan teliti.", "VOC");
  M("'Purchase' paling dekat artinya:", ["buy", "sell", "borrow"], "Purchase = membeli (lebih formal).", "VOC");
  M("Lawan kata 'increase':", ["decrease", "raise", "grow"], "Increase (naik) lawannya decrease (turun).", "VOC");
  M("'Available' artinya:", ["tersedia", "mahal", "rusak"], "Available = tersedia/siap.", "VOC");
  M("'Workload' artinya:", ["beban kerja", "jam istirahat", "tempat kerja"], "Workload = jumlah pekerjaan yang harus diselesaikan.", "VOC");
  M("'Spare' dalam 'spare time' artinya:", ["luang", "sibuk", "tambahan gaji"], "Spare time = waktu luang.", "VOC");
  /* kalimat benar */
  M("Which sentence is correct? (for/since)", ["I have lived here for ten years.", "I am living here since ten years.", "I live here for ten years."], "Masih berlangsung sejak dulu → Present Perfect + for + lama waktu.", "PP");
  M("Which sentence is correct? (say/tell)", ["She told me that she was busy.", "She said me that she was busy.", "She told that she was busy."], "Tell + orang; say tanpa orang (atau say to someone).", "RS");
  M("Which sentence is correct? (make)", ["He made me wait for an hour.", "He made me to wait for an hour.", "He made me waiting for an hour."], "Make + orang + V1 (tanpa to).", "CAU");
  M("Which sentence is correct? (news)", ["The news is good.", "The news are good.", "The newses are good."], "News tak terhitung dan dianggap tunggal.", "NOUN");
  M("Which sentence is correct? (interested)", ["I'm interested in learning English.", "I'm interesting in learning English.", "I'm interested to learning English."], "Interested (merasa tertarik) in + V-ing. Interesting = menarik (sifat bendanya).", "ED");
  M("Which sentence is correct? (negative)", ["I didn't see anybody.", "I didn't see nobody.", "I saw not anybody."], "Hindari dua kata negatif: didn't + anybody.", "QTY");
  M("Which is the most polite?", ["Would you mind waiting a moment?", "Wait.", "You must wait."], "Would you mind + V-ing adalah permintaan yang sangat sopan.", "POL");
  M("Which sentence is correct? (conditional)", ["If I were you, I would apologize.", "If I was you, I will apologize.", "If I am you, I would apologize."], "Memberi saran: If I were you, I would ...", "C2");
  M("Which sentence is correct? (each)", ["Each worker has a locker.", "Each workers have a locker.", "Each worker have a locker."], "Each + kata benda tunggal + kata kerja tunggal.", "SV");
  M("Not only the operator but also the mechanics ___ trained.", ["were", "was", "has"], "Kata kerja mengikuti subjek terdekat (the mechanics = jamak) → were.", "SV");
  M("Which sentence is correct? (bored/boring)", ["The training was boring, so I felt bored.", "The training was bored, so I felt boring.", "The training was boring, so I felt boring."], "-ing = sifat penyebab (boring); -ed = perasaan orang (bored).", "ED");
  M("Which sentence is correct? (advice)", ["She gave me some useful advice.", "She gave me some useful advices.", "She gave me an useful advice."], "Advice tak terhitung: tidak diberi -s dan tidak memakai a/an.", "NOUN");
  M("Which sentence is correct? (equipment)", ["We need new equipment.", "We need new equipments.", "We need a new equipments."], "Equipment tak terhitung: tidak diberi -s.", "NOUN");
  M("I look forward to ___ from you.", ["hearing", "hear", "heard"], "Look forward to + V-ing ('to' di sini kata depan).", "GER");
  M("She has been working here ___ last March.", ["since", "for", "from"], "Since + titik waktu (last March).", "PPC");
  M("By the time we got there, the shop ___.", ["had closed", "has closed", "closes"], "Terjadi sebelum kejadian lampau lain → Past Perfect.", "PAP");
  M("The machine ___ by the operator every morning.", ["is cleaned", "cleans", "cleaned"], "Mesin dibersihkan oleh operator → Passive Simple Present.", "PVS");
  M("If the parts ___ on time, we will finish today.", ["arrive", "will arrive", "arrived"], "Conditional 1: if + Simple Present.", "C1");
  M("The manager ___ office is upstairs wants to see you.", ["whose", "who", "which"], "Whose = yang kantornya.", "RC");
  M("She asked me what time ___.", ["it was", "was it", "is it"], "Pertanyaan tidak langsung: subjek + kata kerja (it was).", "RS");
  M("He suggested that we ___ a break.", ["take", "to take", "taking"], "Suggest that + subjek + V1.", "SUBJ");
  M("I'm not sure ___ he will come.", ["whether", "that", "what"], "Whether = apakah (ketidakpastian).", "NC");

  /* ===================== LANJUT & IELTS ===================== */
  /* conditional campuran, wish, would rather */
  L("If I had studied harder at school, I ___ a better job now.", ["would have", "would have had", "will have"], "Mixed conditional: syarat masa lalu (had studied) + akibat sekarang (now) → would + V1.", "CM");
  L("If she weren't so busy, she ___ to the party last night.", ["would have come", "would come", "will come"], "Mixed conditional: keadaan sekarang + akibat lampau (last night) → would have + V3.", "CM");
  L("If only I ___ more carefully yesterday.", ["had driven", "drove", "would drive"], "If only + Past Perfect = menyesali hal di masa lalu.", "WISH");
  L("I'd rather you ___ smoke in the office.", ["didn't", "don't", "won't"], "Would rather + orang lain + past (didn't) untuk keinginan sekarang.", "UNR");
  L("It's high time we ___ the old system.", ["replaced", "replace", "will replace"], "It's (high) time + subjek + past = sudah waktunya (seharusnya sudah).", "UNR");
  L("Were it not for your help, I ___.", ["would fail", "will fail", "had failed"], "Inversi conditional 2: Were it not for = If it were not for → would + V1.", "INVC");
  L("Should you need further information, please ___ contact me.", ["do not hesitate to", "not hesitate", "don't hesitating"], "Should you need = If you need (formal). Ungkapan baku: do not hesitate to contact me.", "INVC");
  L("He acted as if he ___ the boss.", ["were", "is", "will be"], "As if + past (were) untuk hal yang tidak nyata.", "UNR");
  L("Suppose you ___ the job, would you move to Australia?", ["got", "will get", "getting"], "Suppose + past + would = pengandaian.", "C2");
  /* inversion */
  L("Little ___ that he was being watched.", ["did he know", "he knew", "he did know"], "Inversi setelah kata negatif di depan (Little): did + subjek + V1.", "INV");
  L("Under no circumstances ___ the emergency exit be blocked.", ["should", "it should", "does"], "Under no circumstances + inversi: should + subjek + V1.", "INV");
  L("Seldom ___ such a detailed report.", ["do we receive", "we receive", "we do receive"], "Seldom di awal kalimat → inversi: do + subjek + V1.", "INV");
  L("No sooner had the meeting started ___ the power went off.", ["than", "when", "then"], "Pasangan tetap: No sooner ... than.", "INV");
  L("So severe ___ the damage that the unit was scrapped.", ["was", "it was", "were"], "Inversi So + adjective + to be + subjek + that.", "INV");
  L("Only by checking the data carefully ___ the root cause.", ["can we find", "we can find", "can find we"], "Only by ... di awal kalimat → inversi: can + subjek + V1.", "INV");
  L("Not a single complaint ___ received this month.", ["was", "were", "did"], "Subjek tunggal (a single complaint) + passive → was received.", "SV");
  /* cleft, noun clause */
  L("It was the hydraulic pump ___ caused the breakdown.", ["that", "what", "where"], "Cleft sentence: It was + X + that ... untuk menekankan X.", "CLEFT");
  L("What we need ___ more reliable data.", ["is", "are", "be"], "Klausa 'What we need' dianggap tunggal → is.", "CLEFT");
  L("I don't know ___ the meeting starts.", ["when", "when does", "when do"], "Pertanyaan di dalam kalimat (noun clause) memakai susunan biasa tanpa do/does.", "IQ");
  L("Could you tell me where ___?", ["the office is", "is the office", "does the office"], "Pertanyaan tidak langsung: subjek + kata kerja.", "IQ");
  L("___ he said surprised everyone.", ["What", "That what", "Which"], "What he said = apa yang ia katakan (noun clause sebagai subjek).", "NC");
  L("Whether we succeed ___ on teamwork.", ["depends", "depend", "depending"], "Klausa 'Whether we succeed' tunggal → depends.", "NC");
  L("The reason ___ he left is unclear.", ["why", "because", "for"], "The reason why ... = alasan mengapa.", "RC");
  /* participle clause */
  L("___ the report, she sent it to the manager.", ["Having finished", "Finished", "Having finish"], "Having + V3 = setelah melakukan (kejadian lebih dulu).", "PART");
  L("___ in 1990, the plant is now outdated.", ["Built", "Building", "Having building"], "Participle pasif (V3): pabrik dibangun tahun 1990.", "PART");
  L("The man ___ near the truck is the supervisor.", ["standing", "stood", "stands"], "Present participle (V-ing) menggantikan 'who is standing'.", "PART");
  L("___ by the results, the team celebrated.", ["Encouraged", "Encouraging", "Encourage"], "Tim yang didorong/disemangati → bentuk pasif V3.", "PART");
  /* passive lanjutan, causative */
  L("The engine is believed ___ damaged during transport.", ["to have been", "to be been", "having been"], "Passive reporting untuk masa lalu: is believed + to have been + V3.", "PASR");
  L("It is reported that the mine ___ next year.", ["will reopen", "reopening", "to reopen"], "Setelah 'It is reported that' muncul kalimat lengkap: subjek + will + V1.", "PASR");
  L("The CEO is expected ___ his resignation today.", ["to announce", "announcing", "announce"], "Be expected + to + V1.", "PASR");
  L("He is thought ___ the country last week.", ["to have left", "to leave", "having left"], "Hal di masa lalu (last week) → to have + V3.", "PASR");
  L("We had the contract ___ by a lawyer.", ["checked", "check", "to check"], "Causative pasif: have + objek + V3.", "CAU");
  L("I got my brother ___ me move the furniture.", ["to help", "help", "helped"], "Get + orang + to + V1 (membujuk/menyuruh).", "CAU");
  L("The unit was supposed ___ yesterday, but it's still in the workshop.", ["to be repaired", "to repair", "being repaired"], "Unit diperbaiki (pasif): be supposed to be + V3.", "SUPP");
  /* modal perfect */
  L("She must have ___ the bus. She's not here yet.", ["missed", "miss", "missing"], "Must have + V3 = pasti sudah (dugaan kuat tentang masa lalu).", "MODP");
  L("You needn't have ___ so much food. Only five people came.", ["bought", "buy", "buying"], "Needn't have + V3 = sudah dilakukan padahal tidak perlu.", "MODP");
  L("He can't have ___ the email. He was offline all day.", ["read", "reading", "reads"], "Can't have + V3 = tidak mungkin sudah (V3 dari read adalah read).", "MODP");
  /* subjunctive */
  L("The suggestion that the meeting ___ postponed was accepted.", ["be", "is", "will be"], "Subjunctive setelah suggestion/recommendation that: be + V3.", "SUBJ");
  L("I insist that he ___ present at the hearing.", ["be", "is", "was"], "Insist that + subjek + V1 dasar (be), tanpa -s.", "SUBJ");
  /* future perfect / continuous, gerund */
  L("By the end of this year, I ___ here for five years.", ["will have worked", "will work", "have worked"], "By + waktu depan + lama waktu → Future Perfect.", "FP");
  L("This time next week, I ___ on the beach.", ["will be lying", "will lie", "am lying"], "Kegiatan yang sedang berlangsung pada waktu tertentu di masa depan → Future Continuous.", "FC");
  L("She regrets not ___ the offer.", ["accepting", "to accept", "accept"], "Regret + V-ing = menyesal telah (tidak) melakukan.", "GER");
  L("I remember ___ the door, so it should be locked.", ["locking", "to lock", "lock"], "Remember + V-ing = ingat sudah melakukan.", "GER");
  L("Remember ___ the door when you leave.", ["to lock", "locking", "lock"], "Remember + to V1 = jangan lupa melakukan.", "INF");
  /* agreement */
  L("The more you practise speaking, ___ confident you will become.", ["the more", "more", "the most"], "Pola The more ..., the more ... .", "DC");
  L("The criteria for selection ___ clearly explained.", ["were", "was", "has"], "Criteria adalah bentuk jamak (tunggalnya criterion) → were.", "SV");
  L("The phenomena ___ in the report are rare.", ["described", "describing", "describe"], "Fenomena yang dijelaskan (pasif) → described. Phenomena jamak dari phenomenon.", "PART");
  L("Hardly anyone ___ the new policy.", ["supports", "support", "don't support"], "Anyone tunggal → supports. Hardly sudah negatif, jangan tambah don't.", "SV");
  L("___ is known about the long-term effects.", ["Little", "Few", "A few"], "Little (sedikit sekali) untuk tak terhitung; di sini bermakna hampir tidak ada.", "QTY");
  L("It is not the cost ___ the delay that worries me.", ["but", "and", "nor"], "Pola not X but Y = bukan X melainkan Y.", "CORR");
  L("The manager, along with his team, ___ attending the conference.", ["is", "are", "were"], "Subjek utama the manager (tunggal); 'along with' tidak menjadikannya jamak.", "SV");
  L("A number of trucks ___ out of service.", ["are", "is", "was"], "A number of + jamak = banyak → kata kerja jamak.", "SV");
  L("The number of trucks out of service ___ increasing.", ["is", "are", "were"], "The number of = jumlahnya (tunggal) → is.", "SV");
  L("Which sentence is correct? (abstract noun)", ["Unemployment has risen in recent years.", "The unemployment has risen in recent years.", "An unemployment has risen in recent years."], "Kata benda abstrak umum biasanya tanpa artikel.", "ART");
  /* word form */
  L("There has been a significant ___ in productivity.", ["improvement", "improve", "improved"], "Setelah adjective (significant) dibutuhkan kata benda: improvement.", "WF");
  L("The results were highly ___.", ["significant", "significance", "signify"], "Setelah adverb (highly) dibutuhkan adjective.", "WF");
  L("The government should take ___ action.", ["immediate", "immediately", "immediacy"], "Menerangkan kata benda (action) → adjective.", "WF");
  L("This approach is not economically ___.", ["viable", "viability", "viably"], "Setelah adverb (economically) → adjective: viable (layak).", "WF");
  L("The ___ of the new system took six months.", ["implementation", "implement", "implemented"], "Setelah 'The' dan sebelum 'of' dibutuhkan kata benda.", "WF");
  L("Fuel consumption fell ___ after the upgrade.", ["dramatically", "dramatic", "drama"], "Menerangkan kata kerja (fell) → adverb.", "WF");
  L("There was a ___ rise in costs.", ["steady", "steadily", "steadiness"], "Menerangkan kata benda (rise) → adjective.", "WF");
  L("Costs rose ___ over the decade.", ["steadily", "steady", "steadiness"], "Menerangkan kata kerja (rose) → adverb.", "WF");
  L("The new rules had a positive ___ on safety.", ["impact", "impactful", "impacted"], "Have an impact on = berdampak pada. Setelah adjective dibutuhkan kata benda.", "WF");
  /* IELTS Writing Task 1 */
  L("The chart shows that sales ___ a peak in July.", ["reached", "reach to", "arrived"], "Reach a peak = mencapai puncak (tanpa 'to').", "PA");
  L("The number of visitors ___ at around 500 per day.", ["remained stable", "remained stably", "stayed stability"], "Remain + adjective (stable), bukan adverb.", "DAT");
  L("Production ___ from 200 to 150 tonnes.", ["fell", "felt", "fallen"], "Fall → fell (turun). Felt adalah bentuk lampau feel.", "PA");
  L("75% of the respondents agreed = ___ of the respondents agreed.", ["three quarters", "three quarter", "third quarters"], "75% = three quarters (jamak).", "DAT");
  L("Exports accounted ___ 40% of total revenue.", ["for", "to", "with"], "Account for = menyumbang/membentuk (porsi).", "DP");
  L("Coal production was twice ___ high as gas production.", ["as", "so", "than"], "Pola twice as + adjective + as.", "EQ");
  L("Which phrase best describes 48%?", ["just under half", "just over half", "roughly a quarter"], "48% sedikit di bawah 50% = just under half.", "DAT");
  L("Which phrase best describes 26%?", ["just over a quarter", "just under a quarter", "about a third"], "26% sedikit di atas 25% = just over a quarter.", "DAT");
  L("Which phrase best describes 66%?", ["about two thirds", "about a third", "about three quarters"], "66% ≈ dua pertiga = two thirds.", "DAT");
  L("Overall, the most striking feature ___ the sharp drop in 2020.", ["is", "are", "being"], "Subjek 'the most striking feature' tunggal → is.", "SV");
  L("Sales rose ___ 10%. (besarnya kenaikan)", ["by", "to", "at"], "Rise by = naik sebesar (selisih). Rise to = naik menjadi (nilai akhir).", "DAT");
  L("Prices rose ___ $50. (nilai akhirnya)", ["to", "by", "at"], "Rise to + nilai akhir.", "DAT");
  L("There was an increase ___ 15%.", ["of", "in", "with"], "An increase OF + jumlah. An increase IN + hal yang naik.", "DAT");
  L("There has been an increase ___ the number of accidents.", ["in", "of", "on"], "An increase IN + hal yang naik.", "DAT");
  L("Which is the best synonym for 'shows' in 'The graph shows...'?", ["illustrates", "looks", "sees"], "Pengganti 'shows' di Task 1: illustrates, depicts, presents, compares.", "VOC");
  L("In IELTS Writing Task 1, the overview should:", ["summarise the main trends without detailed figures", "give your personal opinion", "list every number in the chart"], "Overview = gambaran tren utama; tanpa opini dan tidak perlu angka rinci.", "IEL");
  /* IELTS format */
  L("IELTS Writing Task 2 requires at least:", ["250 words", "150 words", "400 words"], "Task 2 minimal 250 kata; Task 1 minimal 150 kata.", "IEL");
  L("IELTS Writing Task 1 requires at least:", ["150 words", "250 words", "100 words"], "Task 1 minimal 150 kata.", "IEL");
  L("In IELTS Speaking Part 2, preparation time is:", ["1 minute", "3 minutes", "5 minutes"], "Part 2: 1 menit persiapan, lalu bicara sampai 2 menit.", "IEL");
  L("In IELTS Speaking Part 2, you speak for up to:", ["2 minutes", "30 seconds", "10 minutes"], "Kandidat bicara 1-2 menit tentang topik di kartu.", "IEL");
  L("IELTS Listening has how many parts?", ["4", "3", "6"], "Listening terdiri dari 4 bagian (parts).", "IEL");
  L("In IELTS Reading, 'skimming' means:", ["reading quickly to get the general idea", "reading every word slowly", "looking for one number only"], "Skimming = membaca cepat untuk ide pokok. Scanning = mencari info spesifik.", "IEL");
  L("IELTS band scores range from:", ["0 to 9", "1 to 10", "0 to 100"], "Skor IELTS memakai band 0-9, bisa setengah (mis. 6.5).", "IEL");
  L("Which is NOT an IELTS Writing assessment criterion?", ["Handwriting style", "Coherence and Cohesion", "Lexical Resource"], "Empat kriteria Writing: Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy.", "IEL");
  L("In IELTS Speaking, 'Fluency and Coherence' means:", ["speaking smoothly with logically linked ideas", "using only long words", "speaking as fast as possible"], "Fluency & Coherence = lancar dan ide tersambung logis, bukan sekadar cepat.", "IEL");
  L("IELTS Speaking has how many parts?", ["3", "2", "4"], "Speaking: Part 1 (perkenalan), Part 2 (kartu topik), Part 3 (diskusi).", "IEL");
  L("In True/False/Not Given, 'False' means:", ["the text says the opposite", "the text has no information", "the statement is partly true"], "False = teks menyatakan kebalikannya. Not Given = tidak ada informasinya.", "IEL");
  L("In IELTS Listening, the recording is played:", ["only once", "twice", "three times"], "Rekaman Listening hanya diputar satu kali.", "IEL");
  /* academic vocabulary */
  L("'Significant' is closest in meaning to:", ["notable / important", "small", "similar"], "Significant = signifikan, cukup besar atau penting.", "VOC");
  L("'Fluctuate' means:", ["rise and fall irregularly", "stay the same", "disappear"], "Fluctuate = naik turun tidak teratur (sering dipakai di Task 1).", "VOC");
  L("'Consecutive' means:", ["following one after another", "happening only once", "very large"], "Consecutive = berturut-turut. Contoh: three consecutive years.", "VOC");
  L("'Detrimental' means:", ["harmful", "helpful", "neutral"], "Detrimental = merugikan/berbahaya.", "VOC");
  L("'Feasible' means:", ["possible to do", "impossible", "expensive"], "Feasible = layak/bisa dilaksanakan.", "VOC");
  L("'Inevitable' means:", ["certain to happen", "unlikely", "unnecessary"], "Inevitable = tak terhindarkan.", "VOC");
  L("'Advocate' (verb) means:", ["publicly support", "oppose", "ignore"], "Advocate = mendukung secara terbuka.", "VOC");
  L("'Prevalent' means:", ["widespread", "rare", "dangerous"], "Prevalent = umum/tersebar luas.", "VOC");
  L("'Enhance' means:", ["improve", "reduce", "remove"], "Enhance = meningkatkan kualitas.", "VOC");
  L("'Constraint' means:", ["limitation", "advantage", "decision"], "Constraint = batasan/kendala.", "VOC");
  L("'Ambiguous' means:", ["having more than one possible meaning", "very clear", "completely wrong"], "Ambiguous = bermakna ganda/tidak jelas.", "VOC");
  L("'Compensate' means:", ["make up for a loss", "punish", "borrow"], "Compensate = mengganti kerugian/mengimbangi.", "VOC");
  L("'Diminish' means:", ["become smaller", "grow", "stay the same"], "Diminish = berkurang/mengecil.", "VOC");
  L("'Undermine' means:", ["weaken gradually", "support", "build"], "Undermine = melemahkan secara perlahan.", "VOC");
  L("'Scrutinise' means:", ["examine closely", "ignore", "praise"], "Scrutinise = memeriksa dengan sangat teliti.", "VOC");
  L("'Plausible' means:", ["seeming reasonable", "certainly false", "very funny"], "Plausible = masuk akal.", "VOC");
  L("'Proportion' artinya:", ["bagian dari keseluruhan", "jumlah total", "perkiraan kasar"], "Proportion = bagian/perbandingan terhadap keseluruhan.", "VOC");
  L("'Sustainable' artinya:", ["berkelanjutan", "sementara", "mahal"], "Sustainable = dapat berlangsung lama tanpa merusak.", "VOC");
  L("'Hazard' artinya:", ["bahaya / sumber bahaya", "hadiah", "keuntungan"], "Hazard = potensi bahaya (istilah K3).", "VOC");
  L("'Compliance' artinya:", ["kepatuhan terhadap aturan", "keluhan", "penolakan"], "Compliance = kepatuhan. Complaint = keluhan.", "VOC");
  L("'Throughput' dalam operasi artinya:", ["jumlah output per satuan waktu", "biaya perawatan", "waktu istirahat"], "Throughput = hasil/output per periode.", "VOC");
  L("'Physical Availability' dalam maintenance mengukur:", ["persentase waktu unit siap dipakai", "jumlah unit dalam armada", "harga suku cadang"], "PA = waktu unit siap operasi dibanding total waktu.", "VOC");
  L("'Contingency plan' artinya:", ["rencana cadangan untuk keadaan darurat", "rencana anggaran tahunan", "jadwal lembur"], "Contingency = kemungkinan tak terduga; contingency plan = rencana cadangan.", "VOC");
  L("'Mandatory' is closest in meaning to:", ["compulsory", "optional", "temporary"], "Mandatory = wajib = compulsory.", "VOC");
  L("'Obsolete' means:", ["no longer used / out of date", "brand new", "very expensive"], "Obsolete = usang, tidak dipakai lagi.", "VOC");
  /* collocation */
  L("We need to ___ a decision by Friday.", ["make", "do", "create"], "Kolokasi: make a decision.", "COL");
  L("The company ___ a profit last year.", ["made", "did", "took"], "Kolokasi: make a profit/loss.", "COL");
  L("Please ___ attention to the safety signs.", ["pay", "make", "do"], "Kolokasi: pay attention.", "COL");
  L("Air pollution ___ a serious threat to health.", ["poses", "makes", "does"], "Kolokasi: pose a threat/risk.", "COL");
  L("The new policy will ___ effect next month.", ["take", "make", "do"], "Kolokasi: take effect = mulai berlaku.", "COL");
  L("We should ___ measures to reduce accidents.", ["take", "do", "make"], "Kolokasi: take measures/steps.", "COL");
  L("This problem has ___ attention from the media.", ["attracted", "pulled", "made"], "Kolokasi: attract attention.", "COL");
  L("There is a strong ___ between exercise and health.", ["correlation", "correlate", "correlated"], "Setelah 'a strong' dibutuhkan kata benda: correlation.", "WF");
  L("The study ___ light on the causes of failure.", ["sheds", "gives", "makes"], "Idiom: shed light on = menjelaskan/menerangi.", "COL");
  L("The company needs to ___ costs by 10%.", ["cut", "fall", "drop down"], "Cut costs = memangkas biaya (transitif). Fall tidak bisa punya objek.", "COL");
  /* academic style, cohesion */
  L("Which is the most academic opening?", ["It could be argued that", "I think obviously", "Everybody knows that"], "Gaya akademik memakai hedging dan bentuk impersonal.", "FOR");
  L("Which word adds information?", ["Furthermore", "Nevertheless", "Whereas"], "Furthermore = selain itu (menambah). Nevertheless/whereas = pertentangan.", "LNK");
  L("Which phrase introduces an example?", ["For instance", "In contrast", "As a result"], "For instance = sebagai contoh.", "LNK");
  L("Which phrase introduces a conclusion?", ["In conclusion", "For example", "Moreover"], "In conclusion / To conclude untuk penutup.", "LNK");
  L("'Whereas' is used to:", ["contrast two facts", "give a reason", "add an example"], "Whereas = sedangkan (membandingkan dua fakta berbeda).", "LNK");
  L("Which is the best paraphrase of 'important'?", ["crucial", "tiny", "ordinary"], "Sinonim akademik: crucial, vital, essential, significant.", "PAR");
  L("Best paraphrase: 'The government should spend more on education.'", ["Greater investment in education should be made by the government.", "The government spends money for school.", "Education is the government."], "Parafrase yang baik mempertahankan makna, mengubah kata dan struktur.", "PAR");
  L("Which statement avoids overgeneralisation?", ["Many young people prefer online shopping.", "All young people love online shopping.", "Young people always shop online."], "Hindari 'all/always'; pakai many/most/tend to.", "HED");
  L("In formal academic writing, you should avoid:", ["contractions like 'don't'", "complex sentences", "linking words"], "Tulis do not, cannot, it is (bukan don't, can't, it's).", "FOR");
  L("Which sentence uses the passive appropriately for academic writing?", ["It has been suggested that costs will rise.", "Somebody says costs go up.", "People they say costs rising."], "Passive impersonal (It has been suggested that...) terdengar objektif dan formal.", "PASR");
  L("Which is a complex sentence?", ["Although the cost was high, the project went ahead.", "The cost was high.", "The project went ahead."], "Kalimat kompleks = klausa utama + klausa anak (although ...). Penting untuk skor Grammatical Range.", "CPX");
  L("Choose the correctly punctuated sentence.", ["However, the results were disappointing.", "However the results, were disappointing.", "However; the results were disappointing."], "Kata penghubung di awal kalimat diikuti koma.", "PUN");
  L("Choose the correctly punctuated relative clause.", ["The pump, which was replaced in May, is working well.", "The pump which, was replaced in May is working well.", "The pump, which was replaced in May is working well."], "Klausa tambahan (non-defining) diapit dua koma.", "RC");
  L("Which phrase best introduces your opinion in Task 2?", ["In my view,", "Me think,", "My opinion is obviously"], "Ungkapan opini formal: In my view, / I would argue that / I firmly believe that.", "FOR");
  /* preposition lanjut */
  L("The decision was made ___ accordance with the safety policy.", ["in", "on", "by"], "Ungkapan tetap: in accordance with = sesuai dengan.", "DP");
  L("___ behalf of the team, I would like to thank you.", ["On", "In", "By"], "Ungkapan tetap: on behalf of = atas nama.", "DP");
  L("The project was delayed ___ to bad weather.", ["due", "because", "since"], "Due to + kata benda = karena.", "DP");
  L("The price is subject ___ change.", ["to", "of", "for"], "Subject to = dapat berubah/tergantung pada.", "DP");
  L("He was accused ___ stealing fuel.", ["of", "for", "with"], "Accuse someone of + V-ing.", "DP");
  L("___ the whole, the results were positive.", ["On", "In", "At"], "On the whole = secara keseluruhan.", "DP");
  L("The plan is ___ odds with company policy.", ["at", "in", "on"], "At odds with = bertentangan dengan.", "DP");
  L("___ spite of the high cost, the project was approved.", ["In", "On", "Despite"], "In spite of = despite (tanpa 'of').", "DP");
  /* speaking & interview */
  L("IELTS Speaking: the best answer to 'Do you like your job?' is:", ["Yes, I do, mainly because it lets me solve problems every day.", "Yes.", "Job is good."], "Jawaban Part 1 yang baik: jawab langsung + alasan + sedikit detail.", "IEL");
  L("Which is a natural way to buy time in IELTS Speaking?", ["That's an interesting question. Let me think...", "Uhh... next question please.", "I don't know."], "Pakai frasa pengisi yang alami agar tetap lancar.", "IEL");
  L("In a job interview, 'What is your greatest weakness?' Best approach:", ["name a real weakness and how you are improving it", "say you have no weaknesses", "criticise your former boss"], "Jujur, spesifik, dan tunjukkan langkah perbaikan.", "EXP");
  L("Choose the most formal email closing:", ["Yours sincerely,", "See ya,", "Bye bye,"], "Penutup formal: Yours sincerely / Kind regards.", "FOR");
  L("Choose the best sentence for a report:", ["The unit was out of service for 36 hours due to a hydraulic leak.", "The unit was broken for a long time because of something.", "Unit rusak lama karena bocor."], "Laporan yang baik: spesifik (angka, penyebab) dan memakai bahasa Inggris baku.", "FOR");
})();
