/* Peta soal -> topik materi Basic English (Teguh 2026-12-16): dipakai hasil Latihan Soal untuk menyarankan materi yang perlu dipelajari.
   Soal di bank belum bertanda topik, jadi dikenali dari kata kunci pada soal, pilihan, dan pembahasan. Urutan aturan = prioritas. */
(function(){
  var R=[
    ["l3",/\b(hardly|scarcely|no sooner|not only|never have i|seldom|rarely had|were i to|had i known|if only|i wish|wish i|mixed conditional|inversion|would rather)\b/i],
    ["l2",/\b(hedg|tend to|appears? to|seems? to|it is possible that|may suggest|might suggest|could suggest|suggests? that|likely to|tentative|cautious)\b/i],
    ["l1",/\b(nominali[sz]|complex sentence|subordinate|noun phrase|which means that|the (increase|decrease|rise|fall|growth|reduction) (in|of))\b/i],
    ["l5",/\b(task 1|task 2|essay|introduction|conclusion|paragraph|thesis|overview|writing|bar chart|line graph|pie chart|trend)\b/i],
    ["l6",/\b(speaking|part [123]|examiner|fluency|interview)\b/i],
    ["l7",/\b(listening|reading|skim|scan|true\/false|not given|heading|keyword)\b/i],
    ["l4",/\b(academic|paraphrase|formal (word|synonym)|synonym|vocabulary|substantial|significant|considerable|numerous|approximately)\b/i],
    ["l8",/\b(mining|mine|haul|pit|excavator|dump truck|breakdown|downtime|maintenance (plan|schedule)|work order|safety|hazard|ppe|toolbox|shutdown|mtbf)\b/i],
    ["m4",/\b(if|unless|otherwise|provided that|as long as|conditional)\b.*\b(would|will|had|were|could|might|'d)\b|\bwould have\b|\bconditional\b/i],
    ["m3",/\b(passive|was|were|is|are|been|being|be) (built|made|done|repaired|checked|replaced|written|taken|given|used|known|installed|cleaned|fixed|completed|reported|inspected|delivered|sent|found|held|seen)\b|\bby (the|a|an) \w+\b.*\b(passive|aktif|pasif)\b|\bpasif\b|\bpassive\b/i],
    ["m5",/\b(who|whom|whose|which|that) (is|was|are|were|has|have|had|works?|lives?|broke|caused|makes?|made)\b|\b(said|told|asked|reported|explained) (that|me|him|her|us|them|if|whether)\b|\breported speech\b|\brelative\b|\bindirect\b/i],
    ["m2",/\b(past perfect|past continuous|had (already )?\w+(ed|en)\b|was (driving|working|running|sleeping|cooking|walking|repairing)|were (driving|working|running|sleeping|repairing)|by the time|when .* (was|were) \w+ing|while .* (was|were))\b/i],
    ["m1",/\b(present perfect|have (already |just |never |ever )?\w+(ed|en)\b|has (already |just |never |ever )?\w+(ed|en)\b|since|for (two|three|four|five|\d+|a long)|already|yet|ever|never been|so far|recently|just )\b/i],
    ["m6",/\b(gerund|infinitive|enjoy|avoid|suggest|mind|finish|keep|decide|plan|hope|want|refuse|manage|look (for|after|up|into)|give up|turn (on|off|down)|put off|carry on|come (up|across)|find out|set up|run out|break down|phrasal)\b/i],
    ["m7",/\b(however|although|though|despite|in spite of|because of|because|therefore|moreover|furthermore|while|whereas|nevertheless|consequently|as a result|in addition|on the other hand|so that|linking)\b/i],
    ["m8",/\b(report|request|could you|would you|may i|please|email|inform|update|notify|apologi[sz]e|kindly|regards|dear)\b/i],
    ["d5",/\b(a|an|the|some|any|much|many|a lot of|a few|few|little|a little|how (much|many)|article|countable|uncountable|a\/an)\b.*\b(water|oil|fuel|truck|trucks|equipment|information|advice|furniture|money|people|engine|engines|spare|parts?|apple|hour|egg|umbrella|university)\b|\bhow (much|many)\b|\barticle\b|\b(much|many|few|little)\b/i],
    ["d6",/\b(in|on|at)\b.*\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|morning|afternoon|evening|night|noon|midnight|weekend|january|february|march|april|may|june|july|august|september|october|november|december|\d{4}|the table|the wall|the office|the site|home|work|school|the corner|the airport|the station|the second floor)\b|\bpreposition\b|\bin\/on\/at\b/i],
    ["d8",/\b(than|the (most|least|best|worst|biggest|smallest|largest|fastest|cheapest|oldest|newest)|more \w+ than|as \w+ as|-er\b|comparative|superlative|better|worse|bigger|smaller|taller|faster|cheaper|older|newer|stronger)\b/i],
    ["d7",/\b(can|could|must|mustn't|should|shouldn't|have to|has to|had to|don't have to|ought to|may|might|modal|boleh|harus|sebaiknya)\b/i],
    ["d4",/\b(will|won't|going to|tomorrow|next (week|month|year|monday|friday)|tonight|soon|future|in the future|later)\b/i],
    ["d3",/\b(yesterday|last (week|month|year|night|monday|friday|sunday)|ago|simple past|did (not|n't)|didn't|went|saw|took|came|bought|ate|wrote|broke)\b/i],
    ["d2",/\b(now|at the moment|currently|right now|today is|this week|look!|listen!|present continuous|am \w+ing|is \w+ing|are \w+ing|sedang)\b/i],
    ["d1",/\b(every (day|week|month|morning|year)|always|usually|often|never|sometimes|rarely|seldom|generally|normally|each day|on (mondays|weekdays)|simple present|doesn't|does not|don't|do not|he|she|it|goes|works|works|likes|starts|opens|closes|runs|needs|has|does)\b/i]
  ];
  /* kecocokan dibaca dari pembahasan lebih dulu (paling jelas), lalu dari soal+pilihan */
  var NAMA={"Simple Present":"d1","Present Continuous":"d2","Simple Past":"d3","Future":"d4","Present Perfect":"m1","Past Perfect":"m2","Past Continuous":"m2","Passive":"m3","Conditional":"m4","Relative":"m5","Reported":"m5","Gerund":"m6","Infinitive":"m6","Phrasal":"m6","Article":"d5","Preposisi":"d6","Modal":"d7","Perbandingan":"d8","Comparative":"d8","Superlative":"d8","Hedging":"l2","Inversion":"l3","Nominalis":"l1"};
  /* tingkat soal membatasi topik yang masuk akal: soal Dasar tidak disarankan ke materi Lanjut, dsb. */
  function cocokLv(id,lv){var h=id.charAt(0);return lv==="dasar"?h==="d":lv==="menengah"?h==="m"||h==="d":h==="l"||h==="m"}
  function cocok(teks,lv){for(var i=0;i<R.length;i++)if(R[i][1].test(teks)&&(!lv||cocokLv(R[i][0],lv)))return R[i][0];return ""}
  window.BE_TOPIK=function(q){
    var ex=String(q[4]||""),pil=Array.isArray(q[1])?q[1].join(" | "):"";
    for(var k in NAMA)if(ex.indexOf(k)>=0&&cocokLv(NAMA[k],q[3]))return NAMA[k];
    var t=cocok(ex,q[3]);if(t)return t;
    /* pilihan jawaban berbentuk pola khas lebih dipercaya daripada kata di soal */
    if(/^(in|on|at)$/i.test(String(q[1][0]).trim())&&/^(in|on|at)$/i.test(String(q[1][1]||"").trim()))return "d6";
    if(/^(a|an|the|some|any)$/i.test(String(q[1][0]).trim()))return "d5";
    if(/^(much|many)$/i.test(String(q[1][0]).trim()))return "d5";
    var tk=cocok(String(q[0])+" "+pil,q[3]);if(tk)return tk;
    /* soal arti kata / istilah: kosakata per tingkat */
    if(/means|closest in meaning|\barti\b|artinya|kata yang tepat|istilah|opposite|synonym|antonym|^'[^']+'/i.test(String(q[0])+" "+ex))return q[3]==="lanjut"?"l4":"d9";
    return "";
  };
})();
