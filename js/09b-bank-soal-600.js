/* Bank soal 600 (Teguh 2026-11-29: "grammar dasar, menengah & lanjut IELTS masing-masing minimal 200 soal, total 600").
   Ditambahkan ke window.BANK_SOAL (file 08 + 09), jadi otomatis ikut Latihan Soal, Tes Level, dan tombol latihan di tiap tingkat.
   Format ringkas: Q(tingkat, soal, [JAWABAN BENAR, pilihan salah...], pembahasan). Jawaban benar selalu ditulis pertama;
   urutan pilihan diacak otomatis saat soal tampil (soalAcak di file 11), jadi tidak terlihat. Soal yang teksnya sama dengan soal lama dilewati. */
(function () {
  var S = window.BANK_SOAL = window.BANK_SOAL || [];
  var ada = {}; S.forEach(function (q) { ada[q[0] + "|" + q[3]] = 1; });
  function Q(lv, soal, op, bahas) { var k = soal + "|" + lv; if (ada[k]) return; ada[k] = 1; S.push([soal, op, 0, lv, bahas]); }
  var D = Q.bind(null, "dasar"), M = Q.bind(null, "menengah"), L = Q.bind(null, "lanjut");

  /* ===================== DASAR ===================== */
  /* to be */
  D("I ___ a planner at a mining company.", ["am", "is", "are"], "Subjek I selalu memakai to be 'am'.");
  D("You ___ late again today.", ["are", "is", "am"], "Subjek you memakai 'are', baik tunggal maupun jamak.");
  D("The trucks ___ ready for the shift.", ["are", "is", "am"], "'The trucks' jamak (ada -s), jadi to be-nya 'are'.");
  D("It ___ very hot in the pit today.", ["is", "are", "am"], "Subjek it memakai 'is'.");
  D("My father and I ___ from Ketapang.", ["are", "is", "am"], "Dua orang (my father and I) = jamak, jadi 'are'.");
  D("___ she your new supervisor?", ["Is", "Are", "Am"], "Kalimat tanya to be: to be pindah ke depan. She → Is.");
  D("We ___ not at home yesterday.", ["were", "was", "are"], "'Yesterday' = lampau. Bentuk lampau to be untuk we/you/they adalah 'were'.");
  D("He ___ sick last week.", ["was", "were", "is"], "'Last week' = lampau. Untuk I/he/she/it bentuk lampaunya 'was'.");
  D("___ you at the site last night?", ["Were", "Was", "Did"], "Pertanyaan lampau dengan to be: you → Were. 'Did' dipakai bila ada kata kerja utama.");
  D("The parts ___ expensive last year.", ["were", "was", "are"], "'The parts' jamak dan 'last year' lampau → were.");
  /* simple present */
  D("He ___ his car every Sunday.", ["washes", "wash", "washing"], "He + kata kerja + s/es. Kata berakhiran -sh diberi -es: washes.");
  D("The bus ___ at 6 a.m.", ["leaves", "leave", "leaving"], "Jadwal tetap pakai Simple Present; subjek tunggal (the bus) → leaves.");
  D("My sister ___ English very well.", ["speaks", "speak", "speaking"], "Subjek tunggal (my sister = she) → speaks.");
  D("Water ___ at 100 degrees Celsius.", ["boils", "boil", "is boil"], "Fakta ilmiah memakai Simple Present. Water = it → boils.");
  D("The operator ___ a lot of coffee.", ["drinks", "drink", "drinking"], "Kebiasaan + subjek tunggal → drinks.");
  D("She ___ in Pontianak.", ["lives", "live", "living"], "She + V1 + s → lives.");
  D("He ___ to the gym twice a week.", ["goes", "go", "gos"], "Kata kerja berakhiran -o diberi -es: go → goes.");
  D("My son ___ his homework after dinner.", ["does", "do", "dos"], "do untuk he/she/it menjadi 'does'.");
  D("The trainer ___ safety classes on Fridays.", ["teaches", "teach", "teachs"], "Berakhiran -ch diberi -es: teaches.");
  D("The baby ___ a lot at night.", ["cries", "crys", "cry"], "Konsonan + y → ganti y dengan -ies: cry → cries.");
  D("___ your brother work on Saturdays?", ["Does", "Do", "Is"], "Tanya Simple Present untuk he/she/it pakai Does, kata kerjanya tetap V1 (work).");
  D("Where ___ they live?", ["do", "does", "are"], "They memakai 'do' dalam kalimat tanya Simple Present.");
  D("My friends ___ not like spicy food.", ["do", "does", "are"], "'My friends' jamak → do not (don't) + V1.");
  D("It ___ not snow in Indonesia.", ["does", "do", "is"], "Negatif Simple Present untuk it: does not + V1.");
  D("What time ___ the shift start?", ["does", "do", "is"], "'The shift' tunggal; tanya Simple Present → does + V1 (start).");
  D("He ___ not have a car.", ["does", "do", "is"], "He + does not + have. 'Has' kembali ke 'have' setelah does.");
  D("I ___ not understand this word.", ["do", "does", "am"], "I memakai 'do not' (don't) untuk negatif Simple Present.");
  /* adverb of frequency */
  D("Which sentence is correct? (letak 'always')", ["I always check the oil.", "I check always the oil.", "Always I am check the oil."], "Adverb frekuensi (always, usually, never) diletakkan sebelum kata kerja utama.");
  D("He is ___ late. He arrives on time every day.", ["never", "always", "usually"], "Datang tepat waktu setiap hari berarti tidak pernah terlambat: never.");
  D("'Sometimes' artinya:", ["kadang-kadang", "selalu", "tidak pernah"], "Sometimes = kadang-kadang. Always = selalu, never = tidak pernah.");
  D("Which sentence is correct? (letak 'always' dengan to be)", ["She is always busy.", "She always busy.", "Always she busy is."], "Dengan to be, adverb frekuensi diletakkan sesudahnya: is always.");
  D("We ___ eat rice for breakfast. (biasanya)", ["usually", "never", "rarely"], "Biasanya = usually.");
  /* present continuous */
  D("I ___ for the bus right now.", ["am waiting", "wait", "waits"], "'Right now' = sedang terjadi → am/is/are + V-ing.");
  D("Listen! Someone ___ at the door.", ["is knocking", "knocks", "knock"], "'Listen!' menandakan sedang terjadi saat ini → is knocking.");
  D("The mechanics ___ the engine at the moment.", ["are repairing", "repairs", "is repairing"], "'At the moment' + subjek jamak → are + V-ing.");
  D("What ___ she doing?", ["is", "are", "does"], "Present Continuous: is/am/are + V-ing. She → is.");
  D("We ___ not working today. It's a holiday.", ["are", "is", "do"], "Negatif Present Continuous: we are not + V-ing.");
  D("Be quiet! The baby ___.", ["is sleeping", "sleeps", "sleep"], "Perintah 'Be quiet!' menunjukkan kegiatan sedang berlangsung.");
  D("He ___ next to me now. (sit)", ["is sitting", "is siting", "sits"], "Kata satu suku dengan pola konsonan-vokal-konsonan: huruf akhir digandakan → sitting.");
  D("They ___ in the park now. (run)", ["are running", "are runing", "run"], "run → running (n digandakan).");
  D("She ___ dinner right now. (make)", ["is making", "is makeing", "makes"], "Kata berakhiran -e: buang e lalu tambah -ing → making.");
  D("Which verb is NOT normally used in the continuous form?", ["know", "work", "drive"], "Kata kerja keadaan (know, like, want, need) biasanya tidak dipakai dalam bentuk -ing.");
  /* simple past */
  D("I ___ my keys yesterday.", ["lost", "lose", "losed"], "lose → lost (tidak beraturan).");
  D("We ___ a new truck last month.", ["bought", "buyed", "buy"], "buy → bought (tidak beraturan).");
  D("He ___ a letter to the manager two days ago.", ["wrote", "writed", "write"], "write → wrote. 'Two days ago' = lampau.");
  D("She ___ the bus this morning.", ["took", "taked", "take"], "take → took (tidak beraturan).");
  D("They ___ the game last night.", ["won", "winned", "win"], "win → won.");
  D("I ___ my friend at the market yesterday.", ["met", "meeted", "meet"], "meet → met.");
  D("The truck ___ down last week.", ["broke", "breaked", "break"], "break → broke. Break down = rusak/mogok.");
  D("We ___ dinner at 7 last night.", ["had", "have", "haved"], "have → had.");
  D("He ___ a mistake in the report.", ["made", "maked", "make"], "make → made.");
  D("I ___ English last night. (study)", ["studied", "studyed", "study"], "Konsonan + y → ganti jadi -ied: studied.");
  D("She ___ the engine. (stop)", ["stopped", "stoped", "stop"], "stop → stopped (p digandakan).");
  D("___ they finish the job on time?", ["Did", "Do", "Were"], "Tanya Simple Past: Did + subjek + V1.");
  D("I didn't ___ the email.", ["read", "reads", "readed"], "Setelah didn't, kata kerja kembali ke V1: read.");
  D("Where ___ you go last weekend?", ["did", "do", "were"], "'Last weekend' = lampau → did + V1 (go).");
  D("She ___ not come to work yesterday.", ["did", "does", "was"], "Negatif Simple Past: did not + V1.");
  D("We ___ in Sandai two years ago.", ["lived", "live", "living"], "'Two years ago' = lampau → lived.");
  D("Yesterday the meeting ___ for two hours.", ["lasted", "lasts", "last"], "'Yesterday' = lampau → lasted.");
  D("He ___ to Jakarta by plane last month. (fly)", ["flew", "flied", "flown"], "fly → flew (V2). 'Flown' adalah V3.");
  D("I ___ a strange noise from the engine. (hear)", ["heard", "heared", "hear"], "hear → heard.");
  D("She ___ me the answer yesterday. (tell)", ["told", "telled", "tell"], "tell → told.");
  /* future */
  D("The phone is ringing. — I ___ answer it.", ["will", "am going to", "did"], "Keputusan spontan saat itu juga memakai 'will'.");
  D("We ___ going to visit my grandmother next week.", ["are", "will", "do"], "Rencana yang sudah diputuskan: am/is/are going to + V1.");
  D("She ___ going to start a new job in January.", ["is", "are", "will"], "She + is going to.");
  D("Next year, I ___ 30 years old.", ["will be", "will", "am be"], "Will selalu diikuti V1; to be bentuk dasarnya 'be' → will be.");
  D("They won't ___ the meeting tomorrow.", ["attend", "attending", "attends"], "Won't (will not) + V1.");
  D("___ you come to the party tomorrow?", ["Will", "Do", "Did"], "Pertanyaan masa depan: Will + subjek + V1.");
  /* articles */
  D("I saw ___ elephant at the zoo.", ["an", "a", "many"], "Elephant diawali bunyi vokal (e) → an.");
  D("He wants to be ___ doctor.", ["a", "an", "the"], "Profesi tunggal memakai a/an. Doctor diawali bunyi konsonan → a.");
  D("It takes ___ hour to get there.", ["an", "a", "the"], "Hour dibaca 'aur' (h tidak dibunyikan), diawali bunyi vokal → an.");
  D("She is ___ best student in the class.", ["the", "a", "an"], "Superlatif (best, biggest) selalu memakai 'the'.");
  D("___ sun rises in the east.", ["The", "A", "An"], "Benda yang hanya ada satu (the sun, the moon) memakai 'the'.");
  D("I need ___ umbrella.", ["an", "a", "many"], "Umbrella diawali bunyi vokal → an.");
  D("He works at ___ university in Pontianak.", ["a", "an", "many"], "University dibaca 'yu-ni...' (bunyi konsonan y) → a, bukan an.");
  /* plural */
  D("Plural of 'child':", ["children", "childs", "childrens"], "Child → children (jamak tidak beraturan).");
  D("Plural of 'box':", ["boxes", "boxs", "boxies"], "Kata berakhiran -x diberi -es: boxes.");
  D("Plural of 'knife':", ["knives", "knifes", "knive"], "Kata berakhiran -fe/-f biasanya menjadi -ves: knives.");
  D("Plural of 'man':", ["men", "mans", "mens"], "Man → men (tidak beraturan).");
  D("Plural of 'battery':", ["batteries", "batterys", "battery"], "Konsonan + y → -ies: batteries.");
  D("Plural of 'foot':", ["feet", "foots", "feets"], "Foot → feet (tidak beraturan).");
  D("Plural of 'woman':", ["women", "womans", "womens"], "Woman → women.");
  /* pronouns */
  D("Rudi is my friend. I see ___ every day.", ["him", "he", "his"], "Setelah kata kerja (see) dipakai kata ganti objek: him.");
  D("Please give ___ the report. (kepada saya)", ["me", "I", "my"], "Objek dari 'give' → me.");
  D("This bag is ___. (milik saya)", ["mine", "my", "me"], "Di akhir kalimat tanpa kata benda sesudahnya pakai 'mine'. 'My' harus diikuti kata benda (my bag).");
  D("That house is ___. (milik mereka)", ["theirs", "their", "them"], "Possessive pronoun berdiri sendiri: theirs.");
  D("The dog is eating ___ food.", ["its", "it's", "it"], "'Its' = miliknya (benda/hewan). 'It's' = it is.");
  D("___ are my colleagues, Andi and Budi.", ["They", "Them", "Their"], "Sebagai subjek pakai 'They'.");
  D("Can you help ___? We are lost.", ["us", "we", "our"], "Objek dari 'help' untuk 'we' adalah 'us'.");
  D("Is this pen ___? (milikmu)", ["yours", "your", "you"], "Possessive pronoun berdiri sendiri: yours.");
  D("My wife and ___ live in Ketapang.", ["I", "me", "my"], "Bagian dari subjek kalimat → I (bukan me).");
  /* prepositions */
  D("We have a meeting ___ Friday morning.", ["on", "in", "at"], "Hari (termasuk 'Friday morning') memakai 'on'.");
  D("I go to bed ___ night.", ["at", "in", "on"], "Ungkapan tetap: at night. Tapi in the morning / in the afternoon.");
  D("She was born ___ 15 March.", ["on", "in", "at"], "Tanggal memakai 'on'.");
  D("I'll see you ___ the afternoon.", ["in", "on", "at"], "In the morning / in the afternoon / in the evening.");
  D("He lives ___ Ketapang.", ["in", "on", "at"], "Kota/negara memakai 'in'.");
  D("The cat is hiding ___ the bed.", ["under", "between", "among"], "Under = di bawah. Between = di antara dua, among = di antara banyak.");
  D("The office is ___ the bank and the post office.", ["between", "among", "under"], "Di antara DUA tempat → between.");
  D("The keys are ___ my pocket.", ["in", "on", "at"], "Di dalam sesuatu (saku, kotak, ruangan) → in.");
  D("He is afraid ___ dogs.", ["of", "from", "with"], "Pasangan tetap: afraid of.");
  D("She is interested ___ music.", ["in", "on", "at"], "Pasangan tetap: interested in.");
  D("Wait ___ me, please.", ["for", "to", "at"], "Pasangan tetap: wait for.");
  D("Listen ___ the instructor.", ["to", "at", "for"], "Pasangan tetap: listen to.");
  D("I go to work ___ motorbike.", ["by", "with", "on the"], "Alat transportasi umumnya memakai 'by': by bus, by car, by motorbike.");
  /* there is/are */
  D("There ___ a mistake in this report.", ["is", "are", "be"], "'A mistake' tunggal → There is.");
  D("There ___ many people at the market.", ["are", "is", "has"], "'Many people' jamak → There are.");
  D("___ there any milk in the fridge?", ["Is", "Are", "Do"], "Milk tidak bisa dihitung (uncountable) → Is there.");
  D("There ___ some problems yesterday.", ["were", "was", "are"], "Jamak + lampau → There were.");
  /* modals */
  D("She ___ swim very well.", ["can", "cans", "can to"], "Modal (can, must, should) tidak diberi -s dan langsung diikuti V1.");
  D("I ___ drive when I was 15.", ["could", "can", "could to"], "Kemampuan di masa lampau → could + V1.");
  D("You ___ not use your phone while driving.", ["must", "do", "are"], "Larangan keras: must not + V1.");
  D("___ I borrow your pen?", ["Can", "Do", "Am"], "Meminta izin: Can I ...? / May I ...?");
  D("He ___ see a doctor. He looks sick.", ["should", "should to", "shoulds"], "Saran → should + V1 (tanpa 'to').");
  D("You don't ___ to come tomorrow. It's a holiday.", ["have", "must", "should"], "Don't have to = tidak perlu (tidak wajib).");
  /* comparison */
  D("My car is ___ than yours.", ["faster", "more fast", "fastest"], "Kata sifat pendek + -er + than: faster than.");
  D("This road is ___ than the old one.", ["better", "gooder", "more good"], "Good → better → best (tidak beraturan).");
  D("Today is the ___ day of the year.", ["hottest", "hotter", "most hot"], "Superlatif kata pendek: the + -est. Hot → hottest (t digandakan).");
  D("This exam is ___ than the last one.", ["more difficult", "difficulter", "most difficult"], "Kata sifat panjang (2+ suku kata) memakai more ... than.");
  D("He is ___ worker in the team.", ["the worst", "the baddest", "the most bad"], "Bad → worse → worst.");
  D("Ani is as tall ___ Budi.", ["as", "than", "like"], "Perbandingan setara: as + adjective + as.");
  D("The new pump is ___ than the old one. (cheap)", ["cheaper", "more cheap", "cheapest"], "Cheap pendek → cheaper than.");
  D("Which is the ___ way? (easy)", ["easiest", "easyest", "most easy"], "Easy → easiest (y jadi i).");
  /* countable / uncountable */
  D("There isn't ___ sugar left.", ["much", "many", "a"], "Sugar tidak bisa dihitung → much.");
  D("Can I have ___ water, please?", ["some", "a", "many"], "Permintaan sopan dengan benda tak terhitung → some.");
  D("I have ___ friends in Jakarta.", ["a few", "a little", "much"], "Friends dapat dihitung → a few. A little untuk benda tak terhitung.");
  D("There is ___ fuel in the tank. We need to refill soon.", ["a little", "a few", "many"], "Fuel tak terhitung → a little (sedikit).");
  /* question words */
  D("___ do you live? — In Ketapang.", ["Where", "When", "Who"], "Jawaban tempat → Where.");
  D("___ is the meeting? — At 2 p.m.", ["When", "Where", "Who"], "Jawaban waktu → When.");
  D("___ bag is this? — It's Rina's.", ["Whose", "Who", "Who's"], "Menanyakan kepemilikan → Whose.");
  D("___ did you come late? — Because of the rain.", ["Why", "How", "What"], "Jawaban alasan (because) → Why.");
  D("___ do you go to work? — By motorbike.", ["How", "What", "Where"], "Menanyakan cara → How.");
  D("___ old are you?", ["How", "What", "Which"], "Menanyakan umur: How old.");
  D("___ is your favorite food?", ["What", "Who", "Where"], "Menanyakan benda → What.");
  D("___ often do you check the tires?", ["How", "What", "When"], "Menanyakan seberapa sering: How often.");
  /* conjunction, this/that, imperative */
  D("I like tea, ___ I don't like coffee.", ["but", "and", "so"], "Dua hal berlawanan → but.");
  D("Do you want tea ___ coffee?", ["or", "but", "so"], "Pilihan → or.");
  D("He worked hard, ___ he got a bonus.", ["so", "but", "or"], "Akibat → so.");
  D("___ shoes are new. (dekat, jamak)", ["These", "This", "That"], "Dekat + jamak → these.");
  D("___ is my office over there.", ["That", "These", "Those"], "Jauh (over there) + tunggal → that.");
  D("Please ___ your helmet on site.", ["wear", "wears", "wearing"], "Kalimat perintah dimulai dengan V1.");
  D("___ touch the hot engine!", ["Don't", "Not", "No"], "Larangan: Don't + V1.");
  /* kata dan ungkapan */
  D("'Wrench' di bengkel artinya:", ["kunci pas", "palu", "obeng"], "Wrench = kunci pas/kunci inggris. Palu = hammer, obeng = screwdriver.");
  D("'Tire' artinya:", ["ban", "rem", "setir"], "Tire (AS) / tyre (Inggris) = ban. Rem = brake, setir = steering wheel.");
  D("The opposite of 'cheap' is:", ["expensive", "small", "easy"], "Cheap (murah) lawannya expensive (mahal).");
  D("The opposite of 'early' is:", ["late", "fast", "slow"], "Early (awal/cepat datang) lawannya late (terlambat).");
  D("'Yesterday' artinya:", ["kemarin", "besok", "hari ini"], "Yesterday = kemarin, tomorrow = besok, today = hari ini.");
  D("'Warehouse' artinya:", ["gudang", "kantor", "bengkel"], "Warehouse = gudang. Bengkel = workshop.");
  D("Which day comes after Tuesday?", ["Wednesday", "Thursday", "Monday"], "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.");
  D("'Twelve' adalah angka:", ["12", "20", "2"], "Twelve = 12, twenty = 20, two = 2.");
  D("Which word is a verb?", ["arrive", "arrival", "early"], "Arrive (tiba) kata kerja; arrival kata benda; early kata sifat/keterangan.");
  D("Which word is an adjective?", ["heavy", "heavily", "weight"], "Heavy (berat) kata sifat; heavily kata keterangan; weight kata benda.");
  D("He drives very ___.", ["carefully", "careful", "care"], "Menerangkan kata kerja (drives) → adverb: carefully.");
  D("She is a ___ driver.", ["careful", "carefully", "care"], "Menerangkan kata benda (driver) → adjective: careful.");
  D("Which sentence is correct? (any)", ["I don't have any money.", "I don't have no money.", "I doesn't have any money."], "Kalimat negatif cukup satu kata negatif + any. I memakai don't.");
  D("Which sentence is correct? (can)", ["She can speak English.", "She can speaks English.", "She cans speak English."], "Setelah can, kata kerja tetap V1 tanpa -s.");
  D("Which sentence is correct? (question)", ["Where do you work?", "Where you work?", "Where does you work?"], "Tanya Simple Present butuh do/does; you → do.");
  D("Which sentence is correct? (past)", ["He went home early yesterday.", "He goed home early yesterday.", "He go home early yesterday."], "Go → went (V2).");
  D("'How are you?' — The best reply:", ["I'm fine, thank you.", "I'm 30 years old.", "I'm a planner."], "Menanyakan kabar dijawab dengan keadaan: I'm fine / I'm good.");
  D("'Nice to meet you.' — The best reply:", ["Nice to meet you too.", "You're welcome.", "I'm sorry."], "Balasan perkenalan: Nice to meet you too.");
  D("'Excuse me' dipakai untuk:", ["minta permisi atau minta perhatian dengan sopan", "mengucapkan selamat tinggal", "berterima kasih"], "Excuse me = permisi. Terima kasih = thank you.");
  D("Jam 7:30 dibaca:", ["half past seven", "half past eight", "seven fifteen"], "Half past seven = setengah delapan (7:30).");
  D("Jam 9:15 dibaca:", ["a quarter past nine", "a quarter to nine", "nine fifty"], "A quarter past nine = 9:15. A quarter to nine = 8:45.");
  D("Jam 10:45 dibaca:", ["a quarter to eleven", "a quarter past ten", "ten fifteen"], "A quarter to eleven = 15 menit sebelum jam 11 = 10:45.");
  D("'Can you repeat that, please?' artinya:", ["Bisa diulang?", "Bisa dipercepat?", "Bisa dibatalkan?"], "Repeat = mengulang. Kalimat sopan saat tidak menangkap ucapan orang.");
  D("Which is correct? (umur)", ["She is 25 years old.", "She has 25 years old.", "She have 25 years."], "Umur dalam bahasa Inggris memakai to be: She is 25 (years old).");
  D("Which is correct? (pekerjaan)", ["My brother is a mechanic.", "My brother mechanic.", "My brother is mechanic a."], "Subjek + to be + a + profesi.");
  D("The meeting room is on the ___ floor. (lantai 3)", ["third", "three", "thirdth"], "Bilangan urutan: first, second, third.");
  D("I usually ___ up at 5 a.m.", ["get", "gets", "getting"], "Subjek I → V1 tanpa -s.");
  D("Does she ___ in the office?", ["work", "works", "working"], "Setelah does, kata kerja kembali ke V1.");
  D("My manager ___ two cars.", ["has", "have", "haves"], "He/she/it memakai 'has'.");
  D("We ___ busy yesterday, so we didn't call you.", ["were", "are", "was"], "Lampau + we → were.");
  D("He ___ watching TV when I came home.", ["was", "were", "is"], "Past Continuous: he + was + V-ing.");
  D("Which is correct? (plural noun)", ["two trucks", "two truck", "twos truck"], "Setelah angka lebih dari satu, kata benda diberi -s.");
  D("I am ___ tired to work. (terlalu)", ["too", "to", "two"], "Too = terlalu. To = ke/untuk. Two = dua.");
  D("Choose the correct spelling:", ["Wednesday", "Wensday", "Wednesdey"], "Ejaan benar: Wednesday (huruf d tidak dibaca).");

  /* ===================== MENENGAH ===================== */
  /* present perfect vs simple past */
  M("I ___ never ___ to Bali.", ["have / been", "has / been", "did / go"], "Pengalaman hidup tanpa waktu spesifik → Present Perfect: have + been.");
  M("She ___ in this company since she graduated.", ["has worked", "worked", "works"], "'Since' + titik waktu, masih berlangsung sampai sekarang → Present Perfect.");
  M("We ___ the project last year.", ["completed", "have completed", "has completed"], "Ada waktu lampau yang jelas (last year) → Simple Past, bukan Present Perfect.");
  M("How long ___ you known him?", ["have", "did", "are"], "How long + Present Perfect untuk keadaan yang masih berlangsung.");
  M("I ___ my wallet. I can't find it anywhere.", ["have lost", "lose", "was losing"], "Kejadian lampau yang akibatnya masih terasa sekarang → Present Perfect.");
  M("He ___ just ___ the office.", ["has / left", "have / left", "is / leave"], "'Just' (baru saja) + Present Perfect; he → has.");
  M("They ___ already ___ the new filter.", ["have / installed", "has / installed", "did / install"], "'Already' umumnya dengan Present Perfect; they → have.");
  M("Have you finished the report ___?", ["yet", "since", "ago"], "'Yet' dipakai di akhir kalimat tanya/negatif Present Perfect.");
  M("I bought this laptop two years ___.", ["ago", "since", "for"], "'Ago' (yang lalu) dipakai dengan Simple Past.");
  M("We have been waiting ___ two hours.", ["for", "since", "ago"], "For + lama waktu (two hours). Since + titik waktu (since 8 a.m.).");
  M("She ___ English for three years and she still studies every day.", ["has been studying", "studied", "is studying"], "Mulai di masa lalu dan masih berlanjut → Present Perfect Continuous.");
  M("It ___ since this morning, and it's still raining.", ["has been raining", "rained", "rains"], "Sejak pagi dan masih berlangsung → has been + V-ing.");
  /* past continuous / past perfect */
  M("What ___ you doing at 8 p.m. last night?", ["were", "did", "are"], "Kegiatan yang sedang berlangsung pada jam tertentu di masa lalu → Past Continuous.");
  M("I was driving home when the tire ___.", ["burst", "was bursting", "bursts"], "Kejadian singkat yang menyela kegiatan panjang → Simple Past.");
  M("While she was cooking, the phone ___.", ["rang", "was ringing", "rings"], "Kegiatan panjang (was cooking) disela kejadian singkat (rang).");
  M("They ___ football when it started to rain.", ["were playing", "played", "are playing"], "Kegiatan yang sedang berlangsung saat disela → Past Continuous.");
  M("When we arrived, the train ___ already ___.", ["had / left", "has / left", "was / leave"], "Kejadian yang terjadi lebih dulu sebelum kejadian lampau lain → Past Perfect.");
  M("She was tired because she ___ all night.", ["had worked", "has worked", "works"], "Penyebab yang terjadi sebelum keadaan lampau → Past Perfect.");
  M("After he ___ the oil, he started the engine.", ["had changed", "has changed", "changes"], "Urutan dua kejadian lampau: yang pertama memakai Past Perfect.");
  /* passive */
  M("English ___ all over the world.", ["is spoken", "speaks", "is speaking"], "Passive Simple Present: is/are + V3. English tidak bisa 'berbicara'.");
  M("The bridge ___ in 1998.", ["was built", "built", "is built"], "Passive Simple Past: was/were + V3.");
  M("The new parts ___ next week.", ["will be delivered", "will deliver", "are delivering"], "Passive masa depan: will be + V3.");
  M("The unit ___ right now.", ["is being repaired", "is repairing", "repairs"], "Passive Present Continuous: is being + V3.");
  M("The report ___ already ___.", ["has / been sent", "has / sent", "is / sent"], "Passive Present Perfect: has been + V3.");
  M("The tires must ___ every week.", ["be checked", "check", "be check"], "Passive dengan modal: must be + V3.");
  M("My bag ___ at the airport last month.", ["was stolen", "stole", "was stealing"], "Tas dicuri (pasif), lampau → was + V3.");
  M("This road ___ by trucks every day.", ["is used", "uses", "is using"], "Jalan dipakai oleh truk → Passive: is used.");
  M("The meeting ___ until Monday.", ["has been postponed", "has postponed", "is postponing"], "Rapat ditunda (pasif) → has been postponed.");
  M("Active: 'They repair the trucks.' → Passive:", ["The trucks are repaired.", "The trucks repaired.", "The trucks are repair."], "Passive: objek pindah ke depan + is/are + V3.");
  /* conditionals */
  M("If you heat ice, it ___.", ["melts", "will melted", "melted"], "Conditional 0 (fakta): If + present, present.");
  M("If I see him, I ___ him the news.", ["will tell", "would tell", "told"], "Conditional 1 (mungkin terjadi): If + present, will + V1.");
  M("If she ___ harder, she will pass the test.", ["studies", "will study", "studied"], "Setelah 'if' pada Conditional 1 pakai Simple Present, bukan will.");
  M("If I ___ rich, I would buy a new house.", ["were", "am", "will be"], "Conditional 2 (khayalan sekarang): If + past (were), would + V1.");
  M("What would you do if you ___ the lottery?", ["won", "win", "will win"], "Conditional 2: if + Simple Past.");
  M("We ___ the train if we don't hurry.", ["will miss", "would miss", "missed"], "Conditional 1: akibat nyata di masa depan → will + V1.");
  M("Unless you ___ now, you will be late.", ["leave", "don't leave", "will leave"], "Unless = if not. Setelah unless pakai bentuk positif: unless you leave.");
  M("If I had a car, I ___ drive you home.", ["would", "will", "won't"], "Conditional 2 → would + V1.");
  /* relative clause */
  M("The woman ___ lives next door is a nurse.", ["who", "which", "whose"], "Who untuk orang.");
  M("The truck ___ we bought last year is very reliable.", ["that", "who", "whose"], "That/which untuk benda.");
  M("I know a man ___ son works in Australia.", ["whose", "who", "which"], "Whose = yang ... -nya (kepemilikan).");
  M("This is the year ___ I started my career.", ["when", "where", "who"], "When untuk waktu.");
  M("Ketapang, ___ I was born, is in West Kalimantan.", ["where", "which", "that"], "Where untuk tempat; 'that' tidak boleh dipakai setelah koma.");
  M("The engineer ___ I spoke to was very helpful.", ["who", "which", "whose"], "Orang → who (atau whom dalam bahasa formal).");
  M("The parts, ___ were ordered last week, have arrived.", ["which", "that", "who"], "Klausa tambahan berkoma (non-defining) memakai which, bukan that.");
  M("He is the man ___ helped me yesterday.", ["who", "which", "whose"], "Orang sebagai subjek klausa → who.");
  /* reported speech */
  M("He said, 'I will call you.' → He said he ___ call me.", ["would", "will", "can"], "Kalimat tidak langsung: will mundur menjadi would.");
  M("She said, 'I am tired.' → She said she ___ tired.", ["was", "is", "were"], "Am/is mundur menjadi was.");
  M("He asked, 'Where do you work?' → He asked me where I ___.", ["worked", "do work", "did I work"], "Pertanyaan tidak langsung memakai susunan kalimat biasa (subjek + kata kerja) dan tense mundur.");
  M("'Close the door,' he said. → He told me ___ the door.", ["to close", "close", "closing"], "Perintah tidak langsung: told + orang + to + V1.");
  M("She said, 'I have finished.' → She said she ___ finished.", ["had", "has", "have"], "Present Perfect mundur menjadi Past Perfect.");
  M("He asked me ___ I liked my new job.", ["if", "that", "what"], "Pertanyaan ya/tidak dalam kalimat tidak langsung memakai if/whether.");
  /* gerund / infinitive */
  M("I want ___ a new job.", ["to find", "finding", "find"], "Want + to + V1.");
  M("She avoided ___ the question.", ["answering", "to answer", "answer"], "Avoid + V-ing.");
  M("We plan ___ the workshop next month.", ["to expand", "expanding", "expand"], "Plan + to + V1.");
  M("He finished ___ the report at midnight.", ["writing", "to write", "write"], "Finish + V-ing.");
  M("I can't afford ___ a new car.", ["to buy", "buying", "buy"], "Afford + to + V1.");
  M("Do you mind ___ the window?", ["opening", "to open", "open"], "Mind + V-ing.");
  M("She promised ___ me the file.", ["to send", "sending", "send"], "Promise + to + V1.");
  M("I stopped ___ two years ago. Now I'm healthier.", ["smoking", "to smoke", "smoke"], "Stop + V-ing = berhenti melakukan. Stop + to V = berhenti untuk melakukan hal lain.");
  M("He kept ___ about the noise.", ["complaining", "to complain", "complain"], "Keep + V-ing = terus-menerus.");
  M("They agreed ___ the price.", ["to lower", "lowering", "lower"], "Agree + to + V1.");
  M("It's no use ___ about it now.", ["worrying", "to worry", "worry"], "Ungkapan tetap: it's no use + V-ing.");
  M("I'd rather ___ at home tonight.", ["stay", "to stay", "staying"], "Would rather + V1 tanpa 'to'.");
  M("You had better ___ a doctor.", ["see", "to see", "seeing"], "Had better + V1 tanpa 'to'.");
  M("Let me ___ you with that.", ["help", "to help", "helping"], "Let + orang + V1.");
  M("Would you like ___ some tea?", ["to have", "having", "have"], "Would like + to + V1.");
  M("It took us three hours ___ the engine.", ["to fix", "fixing", "fix"], "It takes/took + waktu + to + V1.");
  /* phrasal verbs */
  M("Please fill ___ this form.", ["in", "at", "on"], "Fill in (a form) = mengisi formulir.");
  M("I need to pick ___ my son from school.", ["up", "on", "off"], "Pick up = menjemput.");
  M("Don't give ___. You can do it!", ["up", "out", "off"], "Give up = menyerah.");
  M("Can you find ___ when the parts will arrive?", ["out", "up", "off"], "Find out = mencari tahu.");
  M("We have run ___ of diesel.", ["out", "off", "away"], "Run out of = kehabisan.");
  M("The meeting was called ___ because of the storm.", ["off", "out", "up"], "Call off = membatalkan.");
  M("Please turn ___ the light. It's dark.", ["on", "off", "out"], "Gelap → nyalakan: turn on.");
  M("I'm looking ___ my glasses. Have you seen them?", ["for", "at", "after"], "Look for = mencari.");
  M("She looks ___ her younger brother after school.", ["after", "for", "at"], "Look after = menjaga/merawat.");
  M("He came ___ a good idea.", ["up with", "up to", "down with"], "Come up with = mendapatkan/mencetuskan (ide).");
  M("Let's go ___ the plan again before the meeting.", ["over", "off", "out"], "Go over = memeriksa/meninjau ulang.");
  M("The price of fuel went ___ last month.", ["up", "on", "off"], "Go up = naik (harga).");
  /* linking words */
  M("___ it was raining, they continued working.", ["Although", "Despite", "Because"], "Although + kalimat lengkap (subjek + kata kerja). Despite + kata benda/V-ing.");
  M("He was late ___ the traffic jam.", ["because of", "because", "although"], "Because of + kata benda. Because + kalimat.");
  M("The truck is old. ___, it still runs well.", ["Nevertheless", "Because", "So that"], "Nevertheless = namun demikian (pertentangan).");
  M("We need more data ___ we can decide.", ["before", "despite", "however"], "Before = sebelum (penghubung waktu antar-kalimat).");
  M("Bring a jacket ___ it gets cold.", ["in case", "so", "despite"], "In case = untuk berjaga-jaga kalau.");
  M("He saved money ___ he could buy a motorbike.", ["so that", "because of", "although"], "So that = supaya (tujuan).");
  M("___ working hard, he didn't get promoted.", ["Despite", "Although", "However"], "Despite + V-ing.");
  M("The engine overheated. ___, we had to stop.", ["Therefore", "However", "Although"], "Therefore = oleh karena itu (akibat).");
  M("I'll call you ___ I arrive.", ["as soon as", "despite", "so"], "As soon as = segera setelah.");
  /* modal */
  M("She isn't answering. She ___ be busy.", ["might", "mustn't", "shouldn't"], "Might = mungkin (dugaan yang tidak pasti).");
  M("That ___ be Andi. He is in Jakarta today.", ["can't", "must", "should"], "Can't be = tidak mungkin (yakin tidak benar).");
  M("You ___ have finished the job earlier. Now we are late.", ["should", "must", "can"], "Should have + V3 = seharusnya (tapi tidak dilakukan).");
  M("I ___ work yesterday because it was a holiday.", ["didn't have to", "mustn't", "don't have to"], "Tidak wajib di masa lampau → didn't have to.");
  M("He ___ have taken the keys. They aren't here and he was the last one in the room.", ["must", "can't", "needn't"], "Must have + V3 = pasti sudah (kesimpulan kuat tentang masa lalu).");
  M("You ___ wear a tie. It's optional.", ["don't have to", "mustn't", "can't"], "Don't have to = tidak harus. Mustn't = dilarang.");
  /* used to */
  M("I ___ play football every day when I was young.", ["used to", "use to", "am used to"], "Used to + V1 = dulu biasa (sekarang tidak lagi).");
  M("Did you ___ live in Pontianak?", ["use to", "used to", "using to"], "Setelah did, 'used' kembali menjadi 'use': Did you use to ...?");
  M("She ___ to working night shifts now.", ["is used", "used", "uses"], "Be used to + V-ing = sudah terbiasa.");
  /* so/such, too/enough */
  M("It was ___ a hot day that we stayed inside.", ["such", "so", "too"], "Such + a + adjective + noun + that.");
  M("The box is ___ heavy for me to lift.", ["too", "enough", "so much"], "Too + adjective = terlalu (sehingga tidak bisa).");
  M("He isn't old ___ to drive.", ["enough", "too", "so"], "Adjective + enough = cukup.");
  M("The coffee was ___ hot that I couldn't drink it.", ["so", "such", "too"], "So + adjective + that.");
  /* question tags, so/neither */
  M("You work here, ___?", ["don't you", "do you", "aren't you"], "Kalimat positif → tag negatif dengan kata bantu yang sama (do).");
  M("She isn't coming, ___?", ["is she", "isn't she", "does she"], "Kalimat negatif → tag positif.");
  M("They finished the job, ___?", ["didn't they", "did they", "haven't they"], "Simple Past positif → didn't they.");
  M("Let's start, ___?", ["shall we", "will we", "don't we"], "Let's ... selalu ditutup dengan 'shall we?'.");
  M("___ of the two trucks is working. Both are broken.", ["Neither", "Either", "Both"], "Neither = tidak satu pun dari keduanya.");
  M("I don't like tea. — ___ do I.", ["Neither", "So", "Either"], "Setuju dengan kalimat negatif: Neither do I.");
  M("I like coffee. — ___ do I.", ["So", "Neither", "Too"], "Setuju dengan kalimat positif: So do I.");
  M("You can take ___ road. Both go to the site.", ["either", "neither", "both of"], "Either = salah satu dari dua (yang mana pun).");
  /* wish */
  M("I wish I ___ speak English fluently.", ["could", "can", "will"], "Wish (sekarang) + past: can → could.");
  M("I wish it ___ raining. I want to go out.", ["would stop", "stops", "will stop"], "Wish + would untuk berharap sesuatu berubah.");
  /* quantifiers */
  M("___ the workers wear helmets. It's mandatory.", ["All", "Every", "Much"], "All + kata benda jamak. Every + kata benda tunggal.");
  M("___ employee must attend the safety briefing.", ["Every", "All", "Many"], "Every + kata benda tunggal (employee).");
  M("There were very ___ people at the meeting, only three.", ["few", "little", "much"], "Few untuk yang bisa dihitung (people).");
  M("I have ___ time, so I can help you.", ["a little", "a few", "many"], "Time tak terhitung → a little (sedikit, tapi cukup).");
  M("We have ___ trucks than last year.", ["fewer", "less", "little"], "Dalam bahasa baku: fewer untuk benda terhitung, less untuk tak terhitung.");
  /* preposition pairs */
  M("She is responsible ___ the maintenance schedule.", ["for", "of", "to"], "Responsible for = bertanggung jawab atas.");
  M("He depends ___ his parents.", ["on", "of", "from"], "Depend on = bergantung pada.");
  M("I'm worried ___ the test.", ["about", "on", "at"], "Worried about = khawatir tentang.");
  M("This tool is different ___ that one.", ["from", "of", "at"], "Different from = berbeda dari.");
  M("We are proud ___ our team.", ["of", "for", "with"], "Proud of = bangga akan.");
  M("He apologized ___ being late.", ["for", "of", "to"], "Apologize for + V-ing.");
  M("The delivery is free ___ charge.", ["of", "from", "with"], "Ungkapan tetap: free of charge = gratis.");
  M("She is married ___ an engineer.", ["to", "with", "for"], "Married to = menikah dengan.");
  /* comparison */
  M("This truck is ___ more powerful than the old one.", ["much", "very", "more"], "Menguatkan perbandingan: much/far + comparative. 'Very more' salah.");
  M("The second test was ___ easier than the first.", ["a bit", "very", "too"], "A bit/slightly + comparative = sedikit lebih.");
  M("He works ___ than anyone else.", ["harder", "more hard", "hardly"], "Hard (keras) → harder. Hardly = hampir tidak.");
  M("'Hardly' artinya:", ["hampir tidak", "dengan keras", "sangat"], "Hardly = hampir tidak. Contoh: I could hardly hear him.");
  /* vocabulary kerja */
  M("'Deadline' artinya:", ["batas waktu", "rapat", "gaji"], "Deadline = batas waktu terakhir.");
  M("'Overtime' artinya:", ["lembur", "istirahat", "cuti"], "Overtime = jam kerja lembur.");
  M("'Shortage' artinya:", ["kekurangan", "kelebihan", "pengiriman"], "Shortage = kekurangan (stok, tenaga, dll).");
  M("'Maintain' paling dekat artinya:", ["keep in good condition", "break", "buy"], "Maintain = merawat/menjaga tetap baik.");
  M("'Estimate' artinya:", ["perkiraan", "hasil pasti", "tagihan"], "Estimate = perkiraan (biaya, waktu).");
  M("'Inspect' paling dekat artinya:", ["examine carefully", "ignore", "repair"], "Inspect = memeriksa dengan teliti.");
  M("'Purchase' paling dekat artinya:", ["buy", "sell", "borrow"], "Purchase = membeli (lebih formal).");
  M("Lawan kata 'increase':", ["decrease", "raise", "grow"], "Increase (naik) lawannya decrease (turun).");
  M("'Available' artinya:", ["tersedia", "mahal", "rusak"], "Available = tersedia/siap.");
  M("'Workload' artinya:", ["beban kerja", "jam istirahat", "tempat kerja"], "Workload = jumlah pekerjaan yang harus diselesaikan.");
  M("'Spare' dalam 'spare time' artinya:", ["luang", "sibuk", "tambahan gaji"], "Spare time = waktu luang.");
  /* kalimat benar */
  M("Which sentence is correct? (for/since)", ["I have lived here for ten years.", "I am living here since ten years.", "I live here for ten years."], "Masih berlangsung sejak dulu → Present Perfect + for + lama waktu.");
  M("Which sentence is correct? (say/tell)", ["She told me that she was busy.", "She said me that she was busy.", "She told that she was busy."], "Tell + orang; say tanpa orang (atau say to someone).");
  M("Which sentence is correct? (make)", ["He made me wait for an hour.", "He made me to wait for an hour.", "He made me waiting for an hour."], "Make + orang + V1 (tanpa to).");
  M("Which sentence is correct? (news)", ["The news is good.", "The news are good.", "The newses are good."], "News tak terhitung dan dianggap tunggal.");
  M("Which sentence is correct? (interested)", ["I'm interested in learning English.", "I'm interesting in learning English.", "I'm interested to learning English."], "Interested (merasa tertarik) in + V-ing. Interesting = menarik (sifat bendanya).");
  M("Which sentence is correct? (negative)", ["I didn't see anybody.", "I didn't see nobody.", "I saw not anybody."], "Hindari dua kata negatif: didn't + anybody.");
  M("Which is the most polite?", ["Would you mind waiting a moment?", "Wait.", "You must wait."], "Would you mind + V-ing adalah permintaan yang sangat sopan.");
  M("Which sentence is correct? (conditional)", ["If I were you, I would apologize.", "If I was you, I will apologize.", "If I am you, I would apologize."], "Memberi saran: If I were you, I would ...");
  M("Which sentence is correct? (each)", ["Each worker has a locker.", "Each workers have a locker.", "Each worker have a locker."], "Each + kata benda tunggal + kata kerja tunggal.");
  M("Not only the operator but also the mechanics ___ trained.", ["were", "was", "has"], "Kata kerja mengikuti subjek terdekat (the mechanics = jamak) → were.");
  M("Which sentence is correct? (bored/boring)", ["The training was boring, so I felt bored.", "The training was bored, so I felt boring.", "The training was boring, so I felt boring."], "-ing = sifat penyebab (boring); -ed = perasaan orang (bored).");
  M("Which sentence is correct? (advice)", ["She gave me some useful advice.", "She gave me some useful advices.", "She gave me an useful advice."], "Advice tak terhitung: tidak diberi -s dan tidak memakai a/an.");
  M("Which sentence is correct? (equipment)", ["We need new equipment.", "We need new equipments.", "We need a new equipments."], "Equipment tak terhitung: tidak diberi -s.");
  M("I look forward to ___ from you.", ["hearing", "hear", "heard"], "Look forward to + V-ing ('to' di sini kata depan).");
  M("She has been working here ___ last March.", ["since", "for", "from"], "Since + titik waktu (last March).");
  M("By the time we got there, the shop ___.", ["had closed", "has closed", "closes"], "Terjadi sebelum kejadian lampau lain → Past Perfect.");
  M("The machine ___ by the operator every morning.", ["is cleaned", "cleans", "cleaned"], "Mesin dibersihkan oleh operator → Passive Simple Present.");
  M("If the parts ___ on time, we will finish today.", ["arrive", "will arrive", "arrived"], "Conditional 1: if + Simple Present.");
  M("The manager ___ office is upstairs wants to see you.", ["whose", "who", "which"], "Whose = yang kantornya.");
  M("She asked me what time ___.", ["it was", "was it", "is it"], "Pertanyaan tidak langsung: subjek + kata kerja (it was).");
  M("He suggested that we ___ a break.", ["take", "to take", "taking"], "Suggest that + subjek + V1.");
  M("I'm not sure ___ he will come.", ["whether", "that", "what"], "Whether = apakah (ketidakpastian).");

  /* ===================== LANJUT & IELTS ===================== */
  /* conditional campuran, wish, would rather */
  L("If I had studied harder at school, I ___ a better job now.", ["would have", "would have had", "will have"], "Mixed conditional: syarat masa lalu (had studied) + akibat sekarang (now) → would + V1.");
  L("If she weren't so busy, she ___ to the party last night.", ["would have come", "would come", "will come"], "Mixed conditional: keadaan sekarang + akibat lampau (last night) → would have + V3.");
  L("If only I ___ more carefully yesterday.", ["had driven", "drove", "would drive"], "If only + Past Perfect = menyesali hal di masa lalu.");
  L("I'd rather you ___ smoke in the office.", ["didn't", "don't", "won't"], "Would rather + orang lain + past (didn't) untuk keinginan sekarang.");
  L("It's high time we ___ the old system.", ["replaced", "replace", "will replace"], "It's (high) time + subjek + past = sudah waktunya (seharusnya sudah).");
  L("Were it not for your help, I ___.", ["would fail", "will fail", "had failed"], "Inversi conditional 2: Were it not for = If it were not for → would + V1.");
  L("Should you need further information, please ___ contact me.", ["do not hesitate to", "not hesitate", "don't hesitating"], "Should you need = If you need (formal). Ungkapan baku: do not hesitate to contact me.");
  L("He acted as if he ___ the boss.", ["were", "is", "will be"], "As if + past (were) untuk hal yang tidak nyata.");
  L("Suppose you ___ the job, would you move to Australia?", ["got", "will get", "getting"], "Suppose + past + would = pengandaian.");
  /* inversion */
  L("Little ___ that he was being watched.", ["did he know", "he knew", "he did know"], "Inversi setelah kata negatif di depan (Little): did + subjek + V1.");
  L("Under no circumstances ___ the emergency exit be blocked.", ["should", "it should", "does"], "Under no circumstances + inversi: should + subjek + V1.");
  L("Seldom ___ such a detailed report.", ["do we receive", "we receive", "we do receive"], "Seldom di awal kalimat → inversi: do + subjek + V1.");
  L("No sooner had the meeting started ___ the power went off.", ["than", "when", "then"], "Pasangan tetap: No sooner ... than.");
  L("So severe ___ the damage that the unit was scrapped.", ["was", "it was", "were"], "Inversi So + adjective + to be + subjek + that.");
  L("Only by checking the data carefully ___ the root cause.", ["can we find", "we can find", "can find we"], "Only by ... di awal kalimat → inversi: can + subjek + V1.");
  L("Not a single complaint ___ received this month.", ["was", "were", "did"], "Subjek tunggal (a single complaint) + passive → was received.");
  /* cleft, noun clause */
  L("It was the hydraulic pump ___ caused the breakdown.", ["that", "what", "where"], "Cleft sentence: It was + X + that ... untuk menekankan X.");
  L("What we need ___ more reliable data.", ["is", "are", "be"], "Klausa 'What we need' dianggap tunggal → is.");
  L("I don't know ___ the meeting starts.", ["when", "when does", "when do"], "Pertanyaan di dalam kalimat (noun clause) memakai susunan biasa tanpa do/does.");
  L("Could you tell me where ___?", ["the office is", "is the office", "does the office"], "Pertanyaan tidak langsung: subjek + kata kerja.");
  L("___ he said surprised everyone.", ["What", "That what", "Which"], "What he said = apa yang ia katakan (noun clause sebagai subjek).");
  L("Whether we succeed ___ on teamwork.", ["depends", "depend", "depending"], "Klausa 'Whether we succeed' tunggal → depends.");
  L("The reason ___ he left is unclear.", ["why", "because", "for"], "The reason why ... = alasan mengapa.");
  /* participle clause */
  L("___ the report, she sent it to the manager.", ["Having finished", "Finished", "Having finish"], "Having + V3 = setelah melakukan (kejadian lebih dulu).");
  L("___ in 1990, the plant is now outdated.", ["Built", "Building", "Having building"], "Participle pasif (V3): pabrik dibangun tahun 1990.");
  L("The man ___ near the truck is the supervisor.", ["standing", "stood", "stands"], "Present participle (V-ing) menggantikan 'who is standing'.");
  L("___ by the results, the team celebrated.", ["Encouraged", "Encouraging", "Encourage"], "Tim yang didorong/disemangati → bentuk pasif V3.");
  /* passive lanjutan, causative */
  L("The engine is believed ___ damaged during transport.", ["to have been", "to be been", "having been"], "Passive reporting untuk masa lalu: is believed + to have been + V3.");
  L("It is reported that the mine ___ next year.", ["will reopen", "reopening", "to reopen"], "Setelah 'It is reported that' muncul kalimat lengkap: subjek + will + V1.");
  L("The CEO is expected ___ his resignation today.", ["to announce", "announcing", "announce"], "Be expected + to + V1.");
  L("He is thought ___ the country last week.", ["to have left", "to leave", "having left"], "Hal di masa lalu (last week) → to have + V3.");
  L("We had the contract ___ by a lawyer.", ["checked", "check", "to check"], "Causative pasif: have + objek + V3.");
  L("I got my brother ___ me move the furniture.", ["to help", "help", "helped"], "Get + orang + to + V1 (membujuk/menyuruh).");
  L("The unit was supposed ___ yesterday, but it's still in the workshop.", ["to be repaired", "to repair", "being repaired"], "Unit diperbaiki (pasif): be supposed to be + V3.");
  /* modal perfect */
  L("She must have ___ the bus. She's not here yet.", ["missed", "miss", "missing"], "Must have + V3 = pasti sudah (dugaan kuat tentang masa lalu).");
  L("You needn't have ___ so much food. Only five people came.", ["bought", "buy", "buying"], "Needn't have + V3 = sudah dilakukan padahal tidak perlu.");
  L("He can't have ___ the email. He was offline all day.", ["read", "reading", "reads"], "Can't have + V3 = tidak mungkin sudah (V3 dari read adalah read).");
  /* subjunctive */
  L("The suggestion that the meeting ___ postponed was accepted.", ["be", "is", "will be"], "Subjunctive setelah suggestion/recommendation that: be + V3.");
  L("I insist that he ___ present at the hearing.", ["be", "is", "was"], "Insist that + subjek + V1 dasar (be), tanpa -s.");
  /* future perfect / continuous, gerund */
  L("By the end of this year, I ___ here for five years.", ["will have worked", "will work", "have worked"], "By + waktu depan + lama waktu → Future Perfect.");
  L("This time next week, I ___ on the beach.", ["will be lying", "will lie", "am lying"], "Kegiatan yang sedang berlangsung pada waktu tertentu di masa depan → Future Continuous.");
  L("She regrets not ___ the offer.", ["accepting", "to accept", "accept"], "Regret + V-ing = menyesal telah (tidak) melakukan.");
  L("I remember ___ the door, so it should be locked.", ["locking", "to lock", "lock"], "Remember + V-ing = ingat sudah melakukan.");
  L("Remember ___ the door when you leave.", ["to lock", "locking", "lock"], "Remember + to V1 = jangan lupa melakukan.");
  /* agreement */
  L("The more you practise speaking, ___ confident you will become.", ["the more", "more", "the most"], "Pola The more ..., the more ... .");
  L("The criteria for selection ___ clearly explained.", ["were", "was", "has"], "Criteria adalah bentuk jamak (tunggalnya criterion) → were.");
  L("The phenomena ___ in the report are rare.", ["described", "describing", "describe"], "Fenomena yang dijelaskan (pasif) → described. Phenomena jamak dari phenomenon.");
  L("Hardly anyone ___ the new policy.", ["supports", "support", "don't support"], "Anyone tunggal → supports. Hardly sudah negatif, jangan tambah don't.");
  L("___ is known about the long-term effects.", ["Little", "Few", "A few"], "Little (sedikit sekali) untuk tak terhitung; di sini bermakna hampir tidak ada.");
  L("It is not the cost ___ the delay that worries me.", ["but", "and", "nor"], "Pola not X but Y = bukan X melainkan Y.");
  L("The manager, along with his team, ___ attending the conference.", ["is", "are", "were"], "Subjek utama the manager (tunggal); 'along with' tidak menjadikannya jamak.");
  L("A number of trucks ___ out of service.", ["are", "is", "was"], "A number of + jamak = banyak → kata kerja jamak.");
  L("The number of trucks out of service ___ increasing.", ["is", "are", "were"], "The number of = jumlahnya (tunggal) → is.");
  L("Which sentence is correct? (abstract noun)", ["Unemployment has risen in recent years.", "The unemployment has risen in recent years.", "An unemployment has risen in recent years."], "Kata benda abstrak umum biasanya tanpa artikel.");
  /* word form */
  L("There has been a significant ___ in productivity.", ["improvement", "improve", "improved"], "Setelah adjective (significant) dibutuhkan kata benda: improvement.");
  L("The results were highly ___.", ["significant", "significance", "signify"], "Setelah adverb (highly) dibutuhkan adjective.");
  L("The government should take ___ action.", ["immediate", "immediately", "immediacy"], "Menerangkan kata benda (action) → adjective.");
  L("This approach is not economically ___.", ["viable", "viability", "viably"], "Setelah adverb (economically) → adjective: viable (layak).");
  L("The ___ of the new system took six months.", ["implementation", "implement", "implemented"], "Setelah 'The' dan sebelum 'of' dibutuhkan kata benda.");
  L("Fuel consumption fell ___ after the upgrade.", ["dramatically", "dramatic", "drama"], "Menerangkan kata kerja (fell) → adverb.");
  L("There was a ___ rise in costs.", ["steady", "steadily", "steadiness"], "Menerangkan kata benda (rise) → adjective.");
  L("Costs rose ___ over the decade.", ["steadily", "steady", "steadiness"], "Menerangkan kata kerja (rose) → adverb.");
  L("The new rules had a positive ___ on safety.", ["impact", "impactful", "impacted"], "Have an impact on = berdampak pada. Setelah adjective dibutuhkan kata benda.");
  /* IELTS Writing Task 1 */
  L("The chart shows that sales ___ a peak in July.", ["reached", "reach to", "arrived"], "Reach a peak = mencapai puncak (tanpa 'to').");
  L("The number of visitors ___ at around 500 per day.", ["remained stable", "remained stably", "stayed stability"], "Remain + adjective (stable), bukan adverb.");
  L("Production ___ from 200 to 150 tonnes.", ["fell", "felt", "fallen"], "Fall → fell (turun). Felt adalah bentuk lampau feel.");
  L("75% of the respondents agreed = ___ of the respondents agreed.", ["three quarters", "three quarter", "third quarters"], "75% = three quarters (jamak).");
  L("Exports accounted ___ 40% of total revenue.", ["for", "to", "with"], "Account for = menyumbang/membentuk (porsi).");
  L("Coal production was twice ___ high as gas production.", ["as", "so", "than"], "Pola twice as + adjective + as.");
  L("Which phrase best describes 48%?", ["just under half", "just over half", "roughly a quarter"], "48% sedikit di bawah 50% = just under half.");
  L("Which phrase best describes 26%?", ["just over a quarter", "just under a quarter", "about a third"], "26% sedikit di atas 25% = just over a quarter.");
  L("Which phrase best describes 66%?", ["about two thirds", "about a third", "about three quarters"], "66% ≈ dua pertiga = two thirds.");
  L("Overall, the most striking feature ___ the sharp drop in 2020.", ["is", "are", "being"], "Subjek 'the most striking feature' tunggal → is.");
  L("Sales rose ___ 10%. (besarnya kenaikan)", ["by", "to", "at"], "Rise by = naik sebesar (selisih). Rise to = naik menjadi (nilai akhir).");
  L("Prices rose ___ $50. (nilai akhirnya)", ["to", "by", "at"], "Rise to + nilai akhir.");
  L("There was an increase ___ 15%.", ["of", "in", "with"], "An increase OF + jumlah. An increase IN + hal yang naik.");
  L("There has been an increase ___ the number of accidents.", ["in", "of", "on"], "An increase IN + hal yang naik.");
  L("Which is the best synonym for 'shows' in 'The graph shows...'?", ["illustrates", "looks", "sees"], "Pengganti 'shows' di Task 1: illustrates, depicts, presents, compares.");
  L("In IELTS Writing Task 1, the overview should:", ["summarise the main trends without detailed figures", "give your personal opinion", "list every number in the chart"], "Overview = gambaran tren utama; tanpa opini dan tidak perlu angka rinci.");
  /* IELTS format */
  L("IELTS Writing Task 2 requires at least:", ["250 words", "150 words", "400 words"], "Task 2 minimal 250 kata; Task 1 minimal 150 kata.");
  L("IELTS Writing Task 1 requires at least:", ["150 words", "250 words", "100 words"], "Task 1 minimal 150 kata.");
  L("In IELTS Speaking Part 2, preparation time is:", ["1 minute", "3 minutes", "5 minutes"], "Part 2: 1 menit persiapan, lalu bicara sampai 2 menit.");
  L("In IELTS Speaking Part 2, you speak for up to:", ["2 minutes", "30 seconds", "10 minutes"], "Kandidat bicara 1-2 menit tentang topik di kartu.");
  L("IELTS Listening has how many parts?", ["4", "3", "6"], "Listening terdiri dari 4 bagian (parts).");
  L("In IELTS Reading, 'skimming' means:", ["reading quickly to get the general idea", "reading every word slowly", "looking for one number only"], "Skimming = membaca cepat untuk ide pokok. Scanning = mencari info spesifik.");
  L("IELTS band scores range from:", ["0 to 9", "1 to 10", "0 to 100"], "Skor IELTS memakai band 0-9, bisa setengah (mis. 6.5).");
  L("Which is NOT an IELTS Writing assessment criterion?", ["Handwriting style", "Coherence and Cohesion", "Lexical Resource"], "Empat kriteria Writing: Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy.");
  L("In IELTS Speaking, 'Fluency and Coherence' means:", ["speaking smoothly with logically linked ideas", "using only long words", "speaking as fast as possible"], "Fluency & Coherence = lancar dan ide tersambung logis, bukan sekadar cepat.");
  L("IELTS Speaking has how many parts?", ["3", "2", "4"], "Speaking: Part 1 (perkenalan), Part 2 (kartu topik), Part 3 (diskusi).");
  L("In True/False/Not Given, 'False' means:", ["the text says the opposite", "the text has no information", "the statement is partly true"], "False = teks menyatakan kebalikannya. Not Given = tidak ada informasinya.");
  L("In IELTS Listening, the recording is played:", ["only once", "twice", "three times"], "Rekaman Listening hanya diputar satu kali.");
  /* academic vocabulary */
  L("'Significant' is closest in meaning to:", ["notable / important", "small", "similar"], "Significant = signifikan, cukup besar atau penting.");
  L("'Fluctuate' means:", ["rise and fall irregularly", "stay the same", "disappear"], "Fluctuate = naik turun tidak teratur (sering dipakai di Task 1).");
  L("'Consecutive' means:", ["following one after another", "happening only once", "very large"], "Consecutive = berturut-turut. Contoh: three consecutive years.");
  L("'Detrimental' means:", ["harmful", "helpful", "neutral"], "Detrimental = merugikan/berbahaya.");
  L("'Feasible' means:", ["possible to do", "impossible", "expensive"], "Feasible = layak/bisa dilaksanakan.");
  L("'Inevitable' means:", ["certain to happen", "unlikely", "unnecessary"], "Inevitable = tak terhindarkan.");
  L("'Advocate' (verb) means:", ["publicly support", "oppose", "ignore"], "Advocate = mendukung secara terbuka.");
  L("'Prevalent' means:", ["widespread", "rare", "dangerous"], "Prevalent = umum/tersebar luas.");
  L("'Enhance' means:", ["improve", "reduce", "remove"], "Enhance = meningkatkan kualitas.");
  L("'Constraint' means:", ["limitation", "advantage", "decision"], "Constraint = batasan/kendala.");
  L("'Ambiguous' means:", ["having more than one possible meaning", "very clear", "completely wrong"], "Ambiguous = bermakna ganda/tidak jelas.");
  L("'Compensate' means:", ["make up for a loss", "punish", "borrow"], "Compensate = mengganti kerugian/mengimbangi.");
  L("'Diminish' means:", ["become smaller", "grow", "stay the same"], "Diminish = berkurang/mengecil.");
  L("'Undermine' means:", ["weaken gradually", "support", "build"], "Undermine = melemahkan secara perlahan.");
  L("'Scrutinise' means:", ["examine closely", "ignore", "praise"], "Scrutinise = memeriksa dengan sangat teliti.");
  L("'Plausible' means:", ["seeming reasonable", "certainly false", "very funny"], "Plausible = masuk akal.");
  L("'Proportion' artinya:", ["bagian dari keseluruhan", "jumlah total", "perkiraan kasar"], "Proportion = bagian/perbandingan terhadap keseluruhan.");
  L("'Sustainable' artinya:", ["berkelanjutan", "sementara", "mahal"], "Sustainable = dapat berlangsung lama tanpa merusak.");
  L("'Hazard' artinya:", ["bahaya / sumber bahaya", "hadiah", "keuntungan"], "Hazard = potensi bahaya (istilah K3).");
  L("'Compliance' artinya:", ["kepatuhan terhadap aturan", "keluhan", "penolakan"], "Compliance = kepatuhan. Complaint = keluhan.");
  L("'Throughput' dalam operasi artinya:", ["jumlah output per satuan waktu", "biaya perawatan", "waktu istirahat"], "Throughput = hasil/output per periode.");
  L("'Physical Availability' dalam maintenance mengukur:", ["persentase waktu unit siap dipakai", "jumlah unit dalam armada", "harga suku cadang"], "PA = waktu unit siap operasi dibanding total waktu.");
  L("'Contingency plan' artinya:", ["rencana cadangan untuk keadaan darurat", "rencana anggaran tahunan", "jadwal lembur"], "Contingency = kemungkinan tak terduga; contingency plan = rencana cadangan.");
  L("'Mandatory' is closest in meaning to:", ["compulsory", "optional", "temporary"], "Mandatory = wajib = compulsory.");
  L("'Obsolete' means:", ["no longer used / out of date", "brand new", "very expensive"], "Obsolete = usang, tidak dipakai lagi.");
  /* collocation */
  L("We need to ___ a decision by Friday.", ["make", "do", "create"], "Kolokasi: make a decision.");
  L("The company ___ a profit last year.", ["made", "did", "took"], "Kolokasi: make a profit/loss.");
  L("Please ___ attention to the safety signs.", ["pay", "make", "do"], "Kolokasi: pay attention.");
  L("Air pollution ___ a serious threat to health.", ["poses", "makes", "does"], "Kolokasi: pose a threat/risk.");
  L("The new policy will ___ effect next month.", ["take", "make", "do"], "Kolokasi: take effect = mulai berlaku.");
  L("We should ___ measures to reduce accidents.", ["take", "do", "make"], "Kolokasi: take measures/steps.");
  L("This problem has ___ attention from the media.", ["attracted", "pulled", "made"], "Kolokasi: attract attention.");
  L("There is a strong ___ between exercise and health.", ["correlation", "correlate", "correlated"], "Setelah 'a strong' dibutuhkan kata benda: correlation.");
  L("The study ___ light on the causes of failure.", ["sheds", "gives", "makes"], "Idiom: shed light on = menjelaskan/menerangi.");
  L("The company needs to ___ costs by 10%.", ["cut", "fall", "drop down"], "Cut costs = memangkas biaya (transitif). Fall tidak bisa punya objek.");
  /* academic style, cohesion */
  L("Which is the most academic opening?", ["It could be argued that", "I think obviously", "Everybody knows that"], "Gaya akademik memakai hedging dan bentuk impersonal.");
  L("Which word adds information?", ["Furthermore", "Nevertheless", "Whereas"], "Furthermore = selain itu (menambah). Nevertheless/whereas = pertentangan.");
  L("Which phrase introduces an example?", ["For instance", "In contrast", "As a result"], "For instance = sebagai contoh.");
  L("Which phrase introduces a conclusion?", ["In conclusion", "For example", "Moreover"], "In conclusion / To conclude untuk penutup.");
  L("'Whereas' is used to:", ["contrast two facts", "give a reason", "add an example"], "Whereas = sedangkan (membandingkan dua fakta berbeda).");
  L("Which is the best paraphrase of 'important'?", ["crucial", "tiny", "ordinary"], "Sinonim akademik: crucial, vital, essential, significant.");
  L("Best paraphrase: 'The government should spend more on education.'", ["Greater investment in education should be made by the government.", "The government spends money for school.", "Education is the government."], "Parafrase yang baik mempertahankan makna, mengubah kata dan struktur.");
  L("Which statement avoids overgeneralisation?", ["Many young people prefer online shopping.", "All young people love online shopping.", "Young people always shop online."], "Hindari 'all/always'; pakai many/most/tend to.");
  L("In formal academic writing, you should avoid:", ["contractions like 'don't'", "complex sentences", "linking words"], "Tulis do not, cannot, it is (bukan don't, can't, it's).");
  L("Which sentence uses the passive appropriately for academic writing?", ["It has been suggested that costs will rise.", "Somebody says costs go up.", "People they say costs rising."], "Passive impersonal (It has been suggested that...) terdengar objektif dan formal.");
  L("Which is a complex sentence?", ["Although the cost was high, the project went ahead.", "The cost was high.", "The project went ahead."], "Kalimat kompleks = klausa utama + klausa anak (although ...). Penting untuk skor Grammatical Range.");
  L("Choose the correctly punctuated sentence.", ["However, the results were disappointing.", "However the results, were disappointing.", "However; the results were disappointing."], "Kata penghubung di awal kalimat diikuti koma.");
  L("Choose the correctly punctuated relative clause.", ["The pump, which was replaced in May, is working well.", "The pump which, was replaced in May is working well.", "The pump, which was replaced in May is working well."], "Klausa tambahan (non-defining) diapit dua koma.");
  L("Which phrase best introduces your opinion in Task 2?", ["In my view,", "Me think,", "My opinion is obviously"], "Ungkapan opini formal: In my view, / I would argue that / I firmly believe that.");
  /* preposition lanjut */
  L("The decision was made ___ accordance with the safety policy.", ["in", "on", "by"], "Ungkapan tetap: in accordance with = sesuai dengan.");
  L("___ behalf of the team, I would like to thank you.", ["On", "In", "By"], "Ungkapan tetap: on behalf of = atas nama.");
  L("The project was delayed ___ to bad weather.", ["due", "because", "since"], "Due to + kata benda = karena.");
  L("The price is subject ___ change.", ["to", "of", "for"], "Subject to = dapat berubah/tergantung pada.");
  L("He was accused ___ stealing fuel.", ["of", "for", "with"], "Accuse someone of + V-ing.");
  L("___ the whole, the results were positive.", ["On", "In", "At"], "On the whole = secara keseluruhan.");
  L("The plan is ___ odds with company policy.", ["at", "in", "on"], "At odds with = bertentangan dengan.");
  L("___ spite of the high cost, the project was approved.", ["In", "On", "Despite"], "In spite of = despite (tanpa 'of').");
  /* speaking & interview */
  L("IELTS Speaking: the best answer to 'Do you like your job?' is:", ["Yes, I do, mainly because it lets me solve problems every day.", "Yes.", "Job is good."], "Jawaban Part 1 yang baik: jawab langsung + alasan + sedikit detail.");
  L("Which is a natural way to buy time in IELTS Speaking?", ["That's an interesting question. Let me think...", "Uhh... next question please.", "I don't know."], "Pakai frasa pengisi yang alami agar tetap lancar.");
  L("In a job interview, 'What is your greatest weakness?' Best approach:", ["name a real weakness and how you are improving it", "say you have no weaknesses", "criticise your former boss"], "Jujur, spesifik, dan tunjukkan langkah perbaikan.");
  L("Choose the most formal email closing:", ["Yours sincerely,", "See ya,", "Bye bye,"], "Penutup formal: Yours sincerely / Kind regards.");
  L("Choose the best sentence for a report:", ["The unit was out of service for 36 hours due to a hydraulic leak.", "The unit was broken for a long time because of something.", "Unit rusak lama karena bocor."], "Laporan yang baik: spesifik (angka, penyebab) dan memakai bahasa Inggris baku.");
})();
