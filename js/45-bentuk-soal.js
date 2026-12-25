/* Bentuk soal Basic English (Teguh 2026-12-25): setelah menjawab, benar atau salah, tampil "Bentuk: Simple Past" + polanya.
   Tiap soal di bank (js/08, 09, 09b) membawa kode di elemen ke-6. Soal baru: pakai salah satu kode di bawah.
   Format: kode: [nama bentuk, pola atau ciri singkat]. */
(function(){
  var B={
    /* tense */
    SP:["Simple Present","S + V1 (s/es) · don't/doesn't + V1 · Do/Does + S + V1?"],
    SPB:["Simple Present (to be)","S + am/is/are · am/is/are + not · Am/Is/Are + S?"],
    PC:["Present Continuous","S + am/is/are + V-ing"],
    PA:["Simple Past","S + V2 · didn't + V1 · Did + S + V1?"],
    PAB:["Simple Past (to be)","S + was/were · was/were + not · Was/Were + S?"],
    PAC:["Past Continuous","S + was/were + V-ing"],
    PCP:["Past Continuous + Simple Past","was/were + V-ing (sedang berlangsung) + when/while + V2 (kejadian yang menyela)"],
    PP:["Present Perfect","S + have/has + V3"],
    PPC:["Present Perfect Continuous","S + have/has + been + V-ing"],
    PAP:["Past Perfect","S + had + V3 (terjadi lebih dulu dari kejadian lampau lain)"],
    PAPC:["Past Perfect Continuous","S + had + been + V-ing"],
    FW:["Simple Future (will)","S + will + V1 · won't + V1 · Will + S + V1?"],
    FG:["Future (be going to)","S + am/is/are + going to + V1"],
    FC:["Future Continuous","S + will + be + V-ing"],
    FP:["Future Perfect","S + will + have + V3"],
    /* passive */
    PVS:["Passive Voice · Simple Present","S + am/is/are + V3"],
    PVP:["Passive Voice · Simple Past","S + was/were + V3"],
    PVF:["Passive Voice · Simple Future","S + will be + V3"],
    PVC:["Passive Voice · Present Continuous","S + am/is/are + being + V3"],
    PVPP:["Passive Voice · Present Perfect","S + have/has + been + V3"],
    PVFP:["Passive Voice · Future Perfect","S + will have been + V3"],
    PVM:["Passive Voice · Modal","S + modal + be + V3"],
    PASR:["Passive Reporting","It is/has been said that … · S + is said + to V1 / to have + V3"],
    /* conditional & pengandaian */
    C0:["Zero Conditional","If + Simple Present, Simple Present (fakta umum)"],
    C1:["First Conditional","If/Unless + Simple Present, will + V1 (mungkin terjadi)"],
    C2:["Second Conditional","If + V2/were, would + V1 (pengandaian sekarang)"],
    C3:["Third Conditional","If + had + V3, would have + V3 (pengandaian lampau)"],
    CM:["Mixed Conditional","syarat dan akibat beda waktu, mis. If + had + V3, would + V1"],
    INVC:["Conditional Inversion","Had/Were/Should di depan sebagai pengganti If"],
    WISH:["Wish / If only","wish + V2 (sekarang) · wish + had + V3 (lampau) · wish + would/could + V1"],
    UNR:["Unreal Past","would rather + S + V2 · it's high time + S + V2 · as if + S + were"],
    SUBJ:["Subjunctive","suggest/insist/essential + that + S + V1 (tanpa s)"],
    /* struktur kalimat */
    INV:["Inversion","kata negatif/pembatas di depan + kata bantu + S"],
    CLEFT:["Cleft Sentence","It is/was … that … · What … is … (memberi penekanan)"],
    RC:["Relative Clause","kata benda + who/which/that/whose/where/when/why + klausa"],
    NC:["Noun Clause","that/what/how/whether/if + S + V, berfungsi sebagai kata benda"],
    IQ:["Indirect Question","kata tanya + S + V (urutannya tidak dibalik)"],
    RS:["Reported Speech","tense mundur satu tingkat: am/is → was, will → would, have → had · perintah: told + to V1"],
    PART:["Participle","V-ing (aktif) · V3 (pasif) · Having + V3 (sudah selesai)"],
    CPX:["Complex Sentence","klausa utama + klausa anak (although, because, when, …)"],
    TQ:["Question Tag","kalimat positif + tag negatif, atau sebaliknya"],
    TH:["There is / There are","There is/was + tunggal · There are/were + jamak"],
    IMP:["Imperative (kalimat perintah)","V1 di depan · Don't + V1"],
    SV:["Subject-Verb Agreement","kata kerja mengikuti subjek inti: tunggal atau jamak"],
    NOM:["Nominalisation","kata kerja diubah jadi kata benda: increase rapidly → a rapid increase"],
    /* bentuk kata kerja */
    GER:["Gerund","kata kerja/preposisi tertentu + V-ing"],
    INF:["To Infinitive","kata kerja/kata sifat tertentu + to + V1"],
    BI:["Bare Infinitive","would rather / had better / let + V1 (tanpa to)"],
    CAU:["Causative","make/have + orang + V1 · get + orang + to V1 · have/get + benda + V3"],
    MOD:["Modal","can/could/must/should/may/might + V1 · have to + V1"],
    MODP:["Modal Perfect","must/should/can't/needn't + have + V3"],
    SUPP:["Be supposed to","S + be + supposed to + V1 · pasif: supposed to be + V3"],
    USED:["Used to / Be used to","used to + V1 (dulu) · be used to + V-ing (terbiasa)"],
    PHR:["Phrasal Verb","kata kerja + partikel dengan arti baru, mis. set up, run out of"],
    /* perbandingan & jumlah */
    CMP:["Comparative (lebih …)","-er than · more + sifat + than"],
    SUP:["Superlative (paling …)","the + -est · the most + sifat"],
    EQ:["Perbandingan setara","as + sifat + as"],
    DC:["Double Comparative","the + comparative …, the + comparative …"],
    QTY:["Quantifier (kata jumlah)","much/little + tak terhitung · many/few + jamak · some (+) · any (− ?)"],
    NEI:["Either / Neither / Both","either = salah satu · neither = tidak keduanya · both = keduanya"],
    CORR:["Correlative Conjunction","neither … nor · either … or · not … but"],
    SOI:["So / Neither + kata bantu","So do I (setuju +) · Neither do I (setuju −)"],
    SO:["So / Such","so + sifat + that · such + (a/an) + sifat + benda + that"],
    TOO:["Too / Enough","too + sifat + to V1 · sifat + enough + to V1"],
    /* kata */
    ART:["Article (a / an / the)","a + bunyi konsonan · an + bunyi vokal · the = tertentu"],
    PT:["Preposisi waktu, tempat & cara","in/on/at untuk waktu dan tempat · by + kendaraan"],
    DP:["Preposisi pasangan tetap","pasangan yang perlu dihafal, mis. good at, depend on, due to"],
    PRO:["Pronoun & Possessive","I / me / my / mine · they / them / their / theirs"],
    DEM:["This / That / These / Those","dekat: this/these · jauh: that/those"],
    PLU:["Plural Noun (kata benda jamak)","-s/-es/-ies/-ves · tidak beraturan: children, men, feet"],
    NOUN:["Uncountable Noun","tanpa a/an dan tanpa -s: information, news, advice, equipment"],
    FREQ:["Adverb of Frequency","sebelum kata kerja utama · sesudah to be"],
    WH:["Question Word (kata tanya)","What, Who, Where, When, Why, How, Whose"],
    CON:["Conjunction (kata hubung)","and · but · or · so (jadi) · because (karena)"],
    LNK:["Linking Word (kata penghubung)","although + klausa · despite + benda/V-ing · However/Therefore, + kalimat"],
    WF:["Word Form (bentuk kata)","sifat menerangkan benda · adverb (-ly) menerangkan kata kerja"],
    ED:["Adjective -ed / -ing","-ed = yang dirasakan · -ing = penyebab rasa itu"],
    POS:["Part of Speech (jenis kata)","noun = benda · verb = kerja · adjective = sifat · adverb = keterangan"],
    NUM:["Ordinal Number (urutan)","first, second, third, fourth, …"],
    TIME:["Telling Time (membaca jam)","past = lewat · to = kurang"],
    EJ:["Ejaan","bukan soal tense"],
    VOC:["Kosakata","arti kata, bukan soal tense"],
    COL:["Collocation (pasangan kata)","mis. make a decision, take measures, pay attention"],
    EXP:["Ungkapan percakapan","bukan soal tense"],
    POL:["Polite Request","Could you + V1? · Would you mind + V-ing?"],
    /* IELTS & gaya tulis */
    HED:["Hedging (bahasa hati-hati)","may, might, be likely to, many (bukan all)"],
    FOR:["Formal English","gaya bahasa resmi: tanpa slang dan singkatan"],
    PAR:["Paraphrase","arti sama dengan kata atau susunan berbeda"],
    PUN:["Punctuation (tanda baca)","kata penghubung di awal kalimat diikuti koma"],
    DAT:["Bahasa data (IELTS Task 1)","by = selisih · to = nilai akhir · of = besarnya · in = hal yang berubah"],
    IEL:["Strategi & format IELTS","bukan soal tense"]
  };
  window.BENTUK_SOAL=B;
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
  var peta=null;
  /* sesi latihan yang tersimpan sebelum label ada tidak membawa kode: dicari lagi di bank lewat teks soal dan jawabannya */
  function kunci(q){return q[3]+"|"+q[0]+"|"+q[1][q[2]]}
  function kode(q){
    if(q[5])return q[5];
    if(!peta){peta={};(window.BANK_SOAL||[]).forEach(function(x){if(x[5])peta[kunci(x)]=x[5]})}
    return peta[kunci(q)]||"";
  }
  window.BE_BENTUK=function(q){
    var b=B[kode(q)];if(!b)return "";
    return '<div class="be-bentuk"><span class="be-bentuk-n">Bentuk: <b>'+esc(b[0])+'</b></span><span class="be-bentuk-p">'+esc(b[1])+'</span></div>';
  };
})();
