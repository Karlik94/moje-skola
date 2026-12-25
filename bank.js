// BANKA OTÁZEK. Řádek: obtížnost|otázka|správně|špatně|špatně|špatně
// Mezera k doplnění = _ . Za obtížností: ~ = nedávat jako doplňovačku (víc možných odpovědí), ! = jen výběr z možností.
// m = dvojice na spojování, o = otevřené úkoly
const BANK = [
{id:'c-shoda',s:'cj',n:'Shoda přísudku s podmětem',g:[6,7,8,9],q:`
1|Děti si hrál_ na hřišti.|y|i|a|o
1|Psi hlasitě štěkal_.|i|y|a|o
1|Dívky zpíval_ ve sboru.|y|i|a|o
1|Města se přes léto vylidnil_.|a|y|i|o
1|Kluci hrál_ fotbal až do tmy.|i|y|a|o
1|Auta stál_ v dlouhé koloně.|a|y|i|o
2|Stromy se ve větru ohýbal_.|y|i|a|o
2|Rodiče odjel_ na dovolenou.|i|y|a|o
2|Koťata usnul_ v košíku.|a|y|i|o
2|Maminka a tatínek přijel_ pozdě.|i|y|a|o
2|Sestry a bratr šl_ do kina.|i|y|a|o
3|Koně se pásl_ na louce.|i|y|a|o
3|Lidé čekal_ ve frontě.|i|y|a|o
3|Holky a koťata usnul_ na gauči.|y|i|a|o
3|Kuřata a housata běhal_ po dvoře.|a|y|i|o
3|Oči jí zářil_ radostí.|y|i|a|o
3|Dny se krátil_ a večery byly chladné.|y|i|a|o`,
o:['Napiš tři věty v minulém čase s podměty: hoši, hvězdy, štěňata.','Vysvětli, proč píšeme „Petr a Jana přišli“ s měkkým i.']},

{id:'c-vyjm',s:'cj',n:'Vyjmenovaná slova a psaní i/y',g:[6,7],q:`
1|Na louce rostla vysoká b_lina.|y|i|ý|í
1|Babička b_dlí na vesnici.|y|i|ý|í
1|Koupili jsme nový náb_tek.|y|i|ý|í
1|Maminka um_vá nádobí.|ý|í|y|i
1|Vlak v_jel z nádraží.|y|i|ý|í
1|K obědu si vezmi nůž a v_dličku.|i|y|í|ý
2|V dálce začali v_t vlci.|ý|í|y|i
2|Celý příběh je sm_šlený.|y|i|ý|í
2|Kočka má drsný jaz_k.|y|i|ý|í
2|Sedláci vezli obilí do ml_na.|ý|í|y|i
2|P_cha předchází pád.|ý|í|y|i
2|V noci často sl_cháme sovu.|ý|í|y|i
3|Vítr roznesl p_l z květů.|y|i|ý|í
3|Včela op_lila květ.|y|i|ý|í
3|Stádo dob_tka se vrací z pastvy.|y|i|ý|í
3|V_r je velká sova.|ý|í|y|i
3|Na řece se točil nebezpečný v_r.|í|ý|i|y
3|Na obloze zářily třp_tivé hvězdy.|y|i|ý|í`,
o:['Vysvětli rozdíl ve významu slov: být × bít.','Napiš větu se slovem „výt“ a větu se slovem „vít“.']},

{id:'c-mne',s:'cj',n:'Psaní mě / mně',g:[6,7,8,9],q:`
1|Pes na _ zuřivě štěká.|mě|mně
1|Ten dárek je pro _.|mě|mně
1|Pojď ke _ blíž.|mně|mě
1|Hosté se příje_ bavili.|mně|mě
2|Včera si o _ vyprávěli.|mně|mě
2|Ve _ úplně hrklo.|mně|mě
2|Úplně jsem zapo_l na úkol.|mně|mě
2|V soutěži se zachoval rozu_.|mně|mě
2|Počasí je dnes pro_nlivé.|mě|mně
2|Turisté si spletli s_r.|mě|mně
3|Byla to jen pouhá do_nka.|mně|mě
3|Pravidla porušil vědo_.|mě|mně
3|Soukro_ mi řekl pravdu.|mě|mně
3|Zat_ní Slunce trvalo tři minuty.|mě|mně
3|Upří_ se na nás usmála.|mně|mě
3|Zřej_ už odešel domů.|mě|mně`,
o:['Napiš jednu větu se zájmenem „mě“ a jednu se zájmenem „mně“. U každého urči pád.']},

{id:'c-predpony',s:'cj',n:'Předpony s-, z-, vz-',g:[6,7,8,9],q:`
1|Kluk _běhl ze schodů.|s|z|vz
1|V dešti jsme celí _mokli.|z|s|vz
1|Chleba úplně _plesnivěl.|z|s|vz
1|Úředník _kontroloval doklady.|z|s|vz
2|Lidé se _hromáždili na náměstí.|s|z|vz
2|Před školou musíš _nížit rychlost.|s|z|vz
2|Zkouška se mu _dařila.|z|s|vz
2|Rodina se _ešla u stolu.|s|z|vz
2|Cestou v lese jsme _bloudili.|z|s|vz
3|Auto před zatáčkou _pomalilo.|z|s|vz
3|Vítr _foukl svíčku.|s|z|vz
3|Rádi bychom spolu _trávili víc času.|s|z|vz
3|Firma _měnila adresu.|z|s|vz
3|Letadlo se _neslo k obloze.|vz|s|z`,
o:['Vysvětli rozdíl: sběh × zběh.','Napiš dvě slova s předponou s- ve významu „dohromady“ a dvě ve významu „shora dolů“.']},

{id:'c-druhy',s:'cj',n:'Slovní druhy',g:[6,7],q:`
1|Urči slovní druh slova „rychle“: Kočka rychle utekla.|příslovce|přídavné jméno|částice|podstatné jméno
1|Urči slovní druh slova „krásná“: Byla krásná noc.|přídavné jméno|příslovce|podstatné jméno|zájmeno
1|Urči slovní druh slova „pod“: Míč leží pod stolem.|předložka|spojka|příslovce|částice
1|Urči slovní druh slova „ale“: Chtěl přijít, ale onemocněl.|spojka|předložka|částice|citoslovce
1|Urči slovní druh slova „třetí“: Doběhl jako třetí.|číslovka|přídavné jméno|zájmeno|příslovce
1|Urči slovní druh slova „bác“: Bác, a váza byla na zemi!|citoslovce|částice|příslovce|spojka
2|Urči slovní druh slova „nikdo“: Nikdo nepřišel.|zájmeno|číslovka|podstatné jméno|částice
2|Urči slovní druh slova „kéž“: Kéž by už bylo léto!|částice|citoslovce|spojka|příslovce
2|Urči slovní druh slova „běh“: Běh mě baví.|podstatné jméno|sloveso|příslovce|přídavné jméno
2|Urči slovní druh slova „několik“: Čekalo tam několik lidí.|číslovka|zájmeno|příslovce|přídavné jméno
2|Urči slovní druh slova „kolem“: Kolem domu roste živý plot.|předložka|příslovce|podstatné jméno|spojka
3|Urči slovní druh slova „kolem“: Auto projelo kolem.|příslovce|předložka|podstatné jméno|částice
3|Urči slovní druh slova „svůj“: Každý má svůj názor.|zájmeno|přídavné jméno|číslovka|příslovce
3|Urči slovní druh slova „ať“: Ať se ti daří!|částice|spojka|citoslovce|příslovce
3|Urči slovní druh slova „aby“: Přišel, aby nám pomohl.|spojka|částice|předložka|příslovce`,
m:['pes=podstatné jméno','zelený=přídavné jméno','my=zájmeno','pět=číslovka','běžet=sloveso','včera=příslovce','protože=spojka','haf=citoslovce'],
o:['Vymysli větu, ve které bude alespoň pět různých slovních druhů. Každé slovo urči.']},

{id:'c-pady',s:'cj',n:'Pády a vzory podstatných jmen',g:[6,7],q:`
1|Urči pád slova „babičce“: Jedu k babičce.|3. pád|6. pád|2. pád|4. pád
1|Urči pád slova „cukru“: Piju čaj bez cukru.|2. pád|3. pád|6. pád|4. pád
1|Urči pád slova „prázdninách“: Mluvili jsme o prázdninách.|6. pád|2. pád|3. pád|7. pád
1|Urči pád slova „kamarádem“: Šel ven s kamarádem.|7. pád|6. pád|3. pád|4. pád
1|Urči pád slova „horu“: V dálce vidím horu.|4. pád|1. pád|2. pád|7. pád
1|Urči pád slova „Petře“: Petře, pojď sem!|5. pád|1. pád|6. pád|3. pád
2|Podle kterého vzoru skloňujeme slovo „ulice“?|růže|píseň|kost|žena
2|Podle kterého vzoru skloňujeme slovo „báseň“?|píseň|kost|růže|žena
2|Podle kterého vzoru skloňujeme slovo „radost“?|kost|píseň|růže|žena
2|Podle kterého vzoru skloňujeme slovo „zloděj“?|muž|pán|soudce|předseda
2|Podle kterého vzoru skloňujeme slovo „hřiště“?|moře|město|kuře|stavení
2|Podle kterého vzoru skloňujeme slovo „nádraží“?|stavení|moře|město|kuře
3|Podle kterého vzoru skloňujeme slovo „hrdina“?|předseda|pán|muž|soudce
3|Podle kterého vzoru skloňujeme slovo „nůž“?|stroj|hrad|muž|pán
3|Podle kterého vzoru skloňujeme slovo „hříbě“?|kuře|moře|město|stavení`,
m:['škola=žena','ulice=růže','báseň=píseň','radost=kost','okno=město','hřiště=moře','kotě=kuře','nádraží=stavení'],
o:['Vyskloňuj slovní spojení „starý hrad“ v jednotném čísle ve všech pádech.']},

{id:'c-cleny',s:'cj',n:'Větné členy',g:[7,8,9],q:`
1|Urči větný člen „Petr“: Petr čte knihu.|podmět|předmět|přísudek|přívlastek
1|Urči větný člen „čte“: Petr čte knihu.|přísudek|podmět|předmět|doplněk
1|Urči větný člen „knihu“: Petr čte knihu.|předmět|podmět|přívlastek|přísudek
1|Které slovo je podmětem věty „Na zahradě kvetou růže“?|růže|zahradě|kvetou|na
2|Urči větný člen „večer“: Večer půjdeme do kina.|příslovečné určení času|příslovečné určení místa|příslovečné určení způsobu|předmět
2|Urči větný člen „do kina“: Večer půjdeme do kina.|příslovečné určení místa|příslovečné určení času|předmět|přívlastek neshodný
2|Urči větný člen „nová“: Nová učitelka se představila.|přívlastek shodný|přívlastek neshodný|podmět|doplněk
2|Urči větný člen „babičky“: Dům babičky stojí u lesa.|přívlastek neshodný|přívlastek shodný|předmět|podmět
2!|Ve které větě je nevyjádřený podmět?|Včera jsme hráli šachy.|Na střeše seděl kocour.|Přijela k nám teta.|Kdo to byl?
3|Urči větný člen „mi“: Půjčíš mi kolo?|předmět|podmět|přívlastek shodný|doplněk
3|Urči větný člen „pečlivě“: Úkol vypracovala pečlivě.|příslovečné určení způsobu|příslovečné určení míry|předmět|doplněk
3|Urči větný člen „kvůli nemoci“: Kvůli nemoci zůstal doma.|příslovečné určení příčiny|příslovečné určení účelu|příslovečné určení času|předmět
3|Urči větný člen „unavený“: Vrátil se domů unavený.|doplněk|přívlastek shodný|příslovečné určení způsobu|předmět`,
o:['Najdi základní skladební dvojici a urči zbylé větné členy: Můj starší bratr koupil včera nové kolo.']},

{id:'c-vv',s:'cj',n:'Druhy vedlejších vět',g:[8,9],q:`
1|Urči druh vedlejší věty: Nevím, kdy přijede.|předmětná|podmětná|časová|přívlastková
1|Urči druh vedlejší věty: Kniha, kterou čtu, je napínavá.|přívlastková|předmětná|podmětná|doplňková
1|Urči druh vedlejší věty: Nepřišel, protože byl nemocný.|příčinná|účelová|podmínková|přípustková
1|Urči druh vedlejší věty: Když jsme dorazili, už se stmívalo.|časová|podmínková|příčinná|místní
2|Urči druh vedlejší věty: Kdo lže, ten krade.|podmětná|předmětná|přívlastková|přísudková
2|Urči druh vedlejší věty: Bydlím tam, kde končí silnice.|místní|přívlastková|předmětná|způsobová
2|Urči druh vedlejší věty: Pospíšil si, aby stihl vlak.|účelová|příčinná|předmětná|podmínková
2|Urči druh vedlejší věty: Jestli budeš chtít, pomůžu ti.|podmínková|přípustková|časová|předmětná
3|Urči druh vedlejší věty: Ačkoli pršelo, šli jsme ven.|přípustková|podmínková|příčinná|časová
3|Urči druh vedlejší věty: Udělal to tak, jak jsem mu poradil.|způsobová|předmětná|doplňková|přívlastková
3|Urči druh vedlejší věty: Viděl jsem ho, jak utíká.|doplňková|způsobová|předmětná|přívlastková
3|Urči druh vedlejší věty: Bylo jasné, že prohrajeme.|podmětná|předmětná|přísudková|přívlastková`,
o:['Vytvoř souvětí s vedlejší větou přívlastkovou a podtrhni ji.','Nahraď vedlejší větu větným členem: Když svítalo, vyrazili jsme.']},

{id:'c-velka',s:'cj',n:'Velká písmena',g:[6,7,8,9],q:`
1!|Který zápis je správně?|Česká republika|Česká Republika|česká republika|česká Republika
1!|Který zápis je správně?|Karlův most|Karlův Most|karlův most|karlův Most
1!|Který zápis je správně?|Národní divadlo|Národní Divadlo|národní divadlo|národní Divadlo
2!|Který zápis je správně?|Krkonošský národní park|Krkonošský Národní Park|krkonošský národní park|Krkonošský Národní park
2!|Který zápis je správně?|Evropská unie|Evropská Unie|evropská unie|evropská Unie
2!|Který zápis je správně?|Tichý oceán|Tichý Oceán|tichý oceán|tichý Oceán
2~|Přejeme vám veselé _.|Vánoce|vánoce
2~|Mám moc ráda _ kuchyni.|italskou|Italskou
2~|Můj strýc je rodilý _.|Pražan|pražan
3!|Který zápis je správně?|druhá světová válka|Druhá světová válka|Druhá Světová válka|druhá Světová Válka
3!|Který zápis je správně?|Severní Amerika|severní Amerika|Severní amerika|severní amerika
3!|Který zápis je správně?|Nové Město nad Metují|Nové město nad Metují|nové město nad Metují|Nové Město Nad Metují
3~|Půjčil jsem si _ kolo.|Petrovo|petrovo`,
o:['Oprav chyby v psaní velkých písmen: v Létě pojedeme do německa a navštívíme i severní moře.']},

{id:'c-lit',s:'cj',n:'Literární pojmy a autoři',g:[6,7,8,9],q:`
1|Který básnický prostředek je ve spojení „silný jako lev“?|přirovnání|personifikace|nadsázka|zvukomalba
1|Který básnický prostředek je ve větě „Slunce se usmívalo na svět“?|personifikace|přirovnání|nadsázka|zvukomalba
1|Krátký příběh, ve kterém zvířata jednají jako lidé a plyne z něj ponaučení, je|bajka|pověst|balada|báje
1|Příběh vázaný ke skutečnému místu, osobě nebo události je|pověst|pohádka|bajka|báje
2|Příběh o bozích a hrdinech, který vysvětluje vznik světa, je|báje|bajka|pověst|povídka
2|Kdo napsal Kytici?|Karel Jaromír Erben|Božena Němcová|Karel Čapek|Jan Neruda
2|Kdo napsal Babičku?|Božena Němcová|Karolina Světlá|Karel Jaromír Erben|Alois Jirásek
2|Kdo napsal hru R.U.R.?|Karel Čapek|Jan Neruda|Josef Kajetán Tyl|Václav Havel
2|Kdo napsal Povídky malostranské?|Jan Neruda|Karel Čapek|Karel Hynek Mácha|Alois Jirásek
2|Který básnický prostředek je ve větě „Čekal jsem na tebe sto let“?|nadsázka|personifikace|přirovnání|zvukomalba
3|Kdo napsal báseň Máj?|Karel Hynek Mácha|Karel Jaromír Erben|Jan Neruda|Karel Havlíček Borovský
3|Báseň s ponurým dějem a zpravidla tragickým koncem je|balada|romance|óda|epigram
3|Vyprávění v 1. osobě se nazývá|ich-forma|er-forma|dialog|přímá řeč
3|Napodobení zvuků hromaděním hlásek se nazývá|zvukomalba|metafora|refrén|personifikace`,
m:['Kytice=K. J. Erben','Babička=B. Němcová','R.U.R.=K. Čapek','Máj=K. H. Mácha','Povídky malostranské=J. Neruda','Staré pověsti české=A. Jirásek'],
o:['Vysvětli rozdíl mezi bajkou a bájí.','Vymysli jedno přirovnání a jednu personifikaci o zimě.']},

{id:'a-pres',s:'aj',n:'Present simple × continuous',g:[6,7],q:`
1|She _ (walk) to school every day.|walks|walk|is walking|walking
1|Look! It _ (rain).|is raining|rains|rain|raining
1|They _ (not / like) spinach.|don't like|doesn't like|aren't liking|not like
1|Where _ he live?|does|do|is|are
1|We _ (play) football right now.|are playing|play|plays|is playing
2|My brother usually _ (get) up at seven.|gets|get|is getting|getting
2|Be quiet! The baby _ (sleep).|is sleeping|sleeps|sleep|are sleeping
2|How often _ you go swimming?|do|are|does|is
2|Water _ (boil) at 100 °C.|boils|is boiling|boil|boiling
3|I _ (not / understand) this question.|don't understand|am not understanding|doesn't understand|not understand
3|At the moment we _ (stay) with our grandparents.|are staying|stay|stays|is staying
3|The train to Prague _ (leave) at 6 p.m. every evening.|leaves|is leaving|leave|leaving`,
o:['Write three sentences about what you usually do on Saturday.','Look around the classroom. Write three sentences about what people are doing now.']},

{id:'a-past',s:'aj',n:'Past simple and continuous',g:[6,7,8],q:`
1|Yesterday we _ (go) to the cinema.|went|goed|gone|go
1|She _ (buy) a new bike last week.|bought|buyed|buys|brought
1|I _ (not / see) him yesterday.|didn't see|didn't saw|don't see|not saw
1|_ you at home last night?|Were|Was|Did|Are
1|They _ (play) tennis last Sunday.|played|plaied|play|were play
2|When _ you born?|were|was|did|are
2|He _ (write) three letters last night.|wrote|written|writed|writes
2|What time _ she arrive yesterday?|did|was|does|has
2|The film _ (begin) at eight yesterday.|began|begun|beginned|begins
3|While I _ (read), the phone rang.|was reading|were reading|am reading|reading
3|They _ (watch) TV when we arrived.|were watching|was watching|are watching|watching
3|Who _ (break) the window yesterday?|broke|did break|broken|breaked`,
m:['go=went','see=saw','take=took','think=thought','teach=taught','catch=caught','fly=flew','eat=ate'],
o:['Write four sentences about your last holiday.']},

{id:'a-perf',s:'aj',n:'Present perfect',g:[8,9],q:`
1|I _ (never / be) to London.|have never been|has never been|have never be|am never been
1|She _ (just / finish) her homework.|has just finished|have just finished|is just finished|just has finish
1~|Have you _ eaten sushi?|ever|yet|since|ago
2|We have lived here _ 2015.|since|for|ago|from
2|They have known each other _ ten years.|for|since|ago|from
2|I haven't done it _.|yet|already|just|ever
2|He _ (lose) his keys, so he can't get in.|has lost|have lost|loses|has lose
2|I _ (see) that film last week.|saw|have seen|has seen|seen
3|How long _ you had your phone?|have|has|did|do
3|When _ you start school?|did|have|has|were
3|She's not here. She _ (go) to the shop.|has gone|have gone|has been|has went
3|It's the best book I _ (ever / read).|have ever read|has ever read|am ever reading|have ever readed`,
m:['write=written','go=gone','see=seen','take=taken','eat=eaten','break=broken','speak=spoken','drive=driven'],
o:['Write three things you have done this week and two things you have never done.']},

{id:'a-comp',s:'aj',n:'Comparatives and superlatives',g:[6,7,8],q:`
1|My sister is _ (tall) than me.|taller|more tall|tallest|the tallest
1|This is _ (big) house in our street.|the biggest|bigger|the most big|the bigger
1|Your mark is _ (good) than mine.|better|gooder|best|more good
1|For me, maths is _ (difficult) than art.|more difficult|difficulter|most difficult|the most difficult
2|It was _ (bad) day of my life.|the worst|worse|the baddest|the most bad
2~|She is as _ as her mother.|tall|taller|tallest|the tallest
2|Today is _ (hot) than yesterday.|hotter|hoter|more hot|hottest
2|English is _ (easy) than German.|easier|easyer|more easy|easiest
3|He drives _ (carefully) than his brother.|more carefully|carefullier|most carefully|carefully
3~|The more you practise, _ you get.|the better|better|the best|the good
3|It's _ (crowded) beach in the area.|the most crowded|more crowded|the crowdedest|the more crowded
3~|This book is _ interesting than the last one.|less|least|fewer|little`,
m:['good=better','bad=worse','happy=happier','big=bigger','beautiful=more beautiful','thin=thinner'],
o:['Compare two animals. Write four sentences.']},

{id:'a-mod',s:'aj',n:'Modal verbs',g:[7,8,9],q:`
1~|You _ wear a seat belt. It's the law.|must|might|mustn't|couldn't
1~|I _ swim when I was five.|could|can|must|may
1~|My grandmother _ speak French, but she can speak German.|can't|can|must|mustn't
2~|It's Sunday, so I _ get up early.|don't have to|mustn't|must|have to
2~|You _ touch that! It's dangerous.|mustn't|don't have to|must|should
2~|You look ill. You _ see a doctor.|should|shouldn't|mustn't|can't
2~|_ I open the window, please?|Can|Must|Will|Would
2|He _ to do his homework every day.|has|have|must|should
3~|I don't know where she is. She _ be at school.|might|mustn't|shouldn't|can't
3~|Yesterday we _ stay at home because of the storm.|had to|must|have to|should
3~|You got all the answers right. You _ be very clever!|must|mustn't|can't|shouldn't`,
o:['Write five rules for your classroom. Use must, mustn\'t and don\'t have to.']},

{id:'a-quant',s:'aj',n:'Articles, some / any, much / many',g:[6,7],q:`
1|How _ sugar do you need?|much|many|few|a lot
1|How _ apples are there?|many|much|little|a lot
1~|There isn't _ milk in the fridge.|any|some|many|a
1~|I'd like _ orange, please.|an|a|any|much
1~|I've got _ friends in Brno.|some|any|much|a
2~|She doesn't eat _ sweets.|many|much|a little|an
2~|We have only _ time left.|a little|a few|many|few
2~|There are _ eggs in the fridge.|a few|a little|much|any
2|He plays _ guitar very well.|the|a|an|some
3~|My mother is _ engineer.|an|a|some|any
3~|There were too _ people there.|many|much|lot|little
3~|Would you like _ tea?|some|many|an|few`,
m:['a bottle of=water','a loaf of=bread','a bar of=chocolate','a packet of=crisps','a cup of=tea'],
o:['Write what there is in your fridge. Use some, any, a lot of.']},

{id:'a-prep',s:'aj',n:'Prepositions',g:[6,7,8],q:`
1|The lesson starts _ eight o'clock.|at|on|in|to
1|We don't go to school _ Sunday.|on|at|in|to
1|My birthday is _ May.|in|on|at|to
1|The picture is _ the wall.|on|in|at|to
1|I listen _ music every day.|to|at|on|for
2|I was born _ 2013.|in|on|at|from
2|She is good _ maths.|at|in|on|for
2|She's waiting _ the bus.|for|on|at|to
2|I'm interested _ history.|in|on|at|about
3|I'm afraid _ spiders.|of|from|at|about
3|We arrived _ the airport at noon.|at|to|in|on
3|_ Christmas Day we visit our grandparents.|On|At|In|To`,
m:['good=at','interested=in','afraid=of','famous=for','different=from'],
o:['Describe your room. Use at least five prepositions.']},

{id:'a-fut',s:'aj',n:'Future: will / going to',g:[7,8],q:`
1~|I think it _ (rain) tomorrow.|will rain|rains|rained|raining
1|She _ going to study medicine.|is|are|will|does
1|What _ you going to do after school?|are|do|will|is
2~|Look at those clouds! It _ (rain).|is going to rain|rains|rained|going to rain
2~|The phone's ringing. I _ (get) it!|'ll get|'m going to get|get|got
2~|We've got the tickets. We _ (fly) to Rome on Friday.|are flying|will to fly|flew|flying
2|I promise I _ (not / tell) anyone.|won't tell|don't tell|'m not telling|didn't tell
3~|_ you help me with this bag, please?|Will|Shall|Are|Do
3~|_ we go out tonight? Yes, good idea!|Shall|Will|Are|Have
3~|This time tomorrow we _ (lie) on the beach.|will be lying|lie|are lying|lay`,
o:['Write three plans for the summer (going to) and three predictions about the year 2050 (will).']},

{id:'a-cond',s:'aj',n:'First and second conditional',g:[8,9],q:`
1|If it rains, we _ (stay) at home.|will stay|would stay|stayed|are stay
1|If you _ (heat) ice, it melts.|heat|will heat|heated|would heat
2|If I _ (have) time tomorrow, I'll call you.|have|will have|had|would have
2|If I _ (be) you, I would apologise.|were|am|will be|would be
2|If she had a car, she _ (drive) to work.|would drive|will drive|drives|drove
2|We'll miss the bus if we _ (not / hurry).|don't hurry|won't hurry|didn't hurry|wouldn't hurry
2|What would you do if you _ (win) a million?|won|win|would win|will win
3~|You won't pass the exam _ you study harder.|unless|if|because|when
3|If he _ (know) the answer, he would tell us.|knew|knows|would know|known
3|I'll call you when I _ (get) home.|get|will get|got|would get
3|She would travel more if she _ (not / have) a dog.|didn't have|doesn't have|wouldn't have|won't have`,
o:['Finish the sentences: If I had a million crowns, … If it snows tomorrow, …']},

{id:'a-pass',s:'aj',n:'Passive voice',g:[8,9],q:`
1|The castle _ (build) in 1350.|was built|built|is built|were built
1|English _ (speak) all over the world.|is spoken|speaks|is speaking|spoke
2|These cars _ (make) in Japan.|are made|is made|make|are making
2|The letters _ (send) yesterday.|were sent|was sent|sent|are sent
2|Hamlet was written _ Shakespeare.|by|from|with|of
2|The window _ (break) last night.|was broken|broke|is broken|was broke
3~|The new school _ (open) next year.|will be opened|will opened|was opened|will be open up
3|The work _ (already / do).|has already been done|has already done|have already been done|is already do
3|Rice _ (grow) by farmers in China.|is grown|grows|is growing|are grown
3|Dinner _ (cook) by my dad every Sunday.|is cooked|cooks|is cooking|are cooked`,
o:['Rewrite in the passive: Shakespeare wrote Hamlet. People speak Czech in Czechia.']},

{id:'a-voc',s:'aj',n:'Slovíčka a zrádná slova',g:[6,7,8,9],q:`
1|Jak se anglicky řekne „knihovna“ (budova)?|library|bookshop|librarian|bookcase
1|Jak se anglicky řekne „kuchyně“ (místnost)?|kitchen|chicken|cooker|cook
1|Jak se anglicky řekne „mrkev“?|carrot|cucumber|potato|cabbage
1|Jak se anglicky řekne „počasí“?|weather|whether|feather|water
2|Jak se anglicky řekne „poušť“?|desert|dessert|forest|island
2|Jak se anglicky řekne „znečištění“?|pollution|solution|population|position
2|Jak se anglicky řekne „továrna“?|factory|fabric|farm|furniture
2|Jak se anglicky řekne „půjčit někomu“?|lend|borrow|return|earn
2|Jak se anglicky řekne „půjčit si od někoho“?|borrow|lend|return|earn
3|Jak se anglicky řekne „zkušenost“?|experience|experiment|expert|exercise
3|Jak se anglicky řekne „nakonec“?|eventually|actually|possibly|usually
3~|Jak se anglicky řekne „aktuální“?|current|actual|ancient|accurate
3|Jak se anglicky řekne „životní prostředí“?|environment|entertainment|equipment|experiment`,
m:['fast=slow','cheap=expensive','noisy=quiet','full=empty','early=late','safe=dangerous','strong=weak','ancient=modern'],
o:['Choose five new words from this unit and write a sentence with each.']},

{id:'a-do',s:'aj',n:'Do / does, don\'t / doesn\'t',g:[6,7],q:`
1|_ your cat sleep on the sofa?|Does|Do
1|_ you collect stamps?|Do|Does
1|_ penguins live in Africa?|Do|Does
1|_ your aunt drive a lorry?|Does|Do
1|My uncle _ eat cheese.|doesn't|don't
1|We _ have lessons on Saturday.|don't|doesn't
1|This robot _ speak Czech.|doesn't|don't
2|What time _ the museum open?|does|do
2|Why _ your friends laugh at me?|do|does
2|My grandparents _ use the internet.|don't|doesn't
2|Lucy and Max _ like horror films.|don't|doesn't
2|Our dog _ bite people.|doesn't|don't
3|Which bus _ go to the zoo?|does|do
3|Everybody knows that owls _ sleep at night.|don't|doesn't`,
o:['Write five questions with do or does for your classmate.']},

{id:'a-tag',s:'aj',n:'Tag questions',g:[8,9],q:`
1|The robot is broken, _?|isn't it|is it|doesn't it|wasn't it
1|You can keep a secret, _?|can't you|can you|don't you|aren't you
1|They live in a castle, _?|don't they|do they|aren't they|doesn't they
1|She isn't a spy, _?|is she|isn't she|does she|was she
2|The ghost disappeared, _?|didn't it|did it|doesn't it|wasn't it
2|You haven't seen my key, _?|have you|haven't you|do you|did you
2|We won't be late, _?|will we|won't we|do we|are we
2|Your sister plays the drums, _?|doesn't she|does she|isn't she|don't she
2|The pirates weren't afraid, _?|were they|weren't they|did they|are they
3|Nobody saw us, _?|did they|didn't they|do they|were they
3|Let's go home, _?|shall we|don't we|will we|do we
3|You'd like some cake, _?|wouldn't you|didn't you|don't you|hadn't you`,
o:['Write three questions with question tags for your teacher.']},

{id:'a-dis',s:'aj',n:'Natural disasters',g:[7,8],q:`
1~|The river was too high after the rain and there was a _ in the village.|flood|drought|volcano|fog
1~|The ground shook and houses fell down. It was an _.|earthquake|avalanche|eruption|umbrella
2~|A huge mass of snow came down the mountain. It was an _.|avalanche|earthquake|explosion|iceberg
2~|It didn't rain for six months, so there was a _.|drought|flood|tsunami|storm
2~|Smoke and hot lava came out of the _.|volcano|river|cloud|tornado
2~|There was thunder and _ in the sky.|lightning|lighting|flood|lava
3~|After the earthquake under the sea, a giant wave called a _ hit the coast.|tsunami|tornado|drought|wildfire
3~|Someone left a campfire burning and it started a forest _.|fire|flood|storm|wave`,
m:['flood=too much water','drought=no rain','avalanche=falling snow','earthquake=the ground shakes','eruption=lava and ash','tsunami=a giant sea wave'],
o:['You are a TV reporter. Describe a natural disaster in four sentences.']}
];

// AKTIVITY DO PŘÍPRAV. p = část hodiny, st = styl (prázdné = hodí se všude), {t} = téma
const ACTS = [
{p:0,n:'Dvě pravdy a jedna lež',x:'Napiš na tabuli tři tvrzení k tématu „{t}“, jedno je chybné. Žáci minutu přemýšlejí ve dvojicích, pak hlasují zvednutím ruky a zdůvodní.'},
{p:0,n:'Záhada na tabuli',x:'Na tabuli je jen jeden příklad k tématu „{t}“ bez nadpisu. Žáci hádají, co se bude dnes probírat a proč.'},
{p:0,n:'Vzpomínkový řetěz',x:'Každý řekne jednu věc, kterou si pamatuje k tématu „{t}“. Kdo opakuje už řečené, přidá vlastní příklad.'},
{p:1,n:'Živé rohy',x:'Rohy třídy jsou A, B, C a D. Čti otázky k tématu „{t}“, žáci se přesunou k odpovědi, kterou považují za správnou, a jeden z rohu ji obhájí.',m:'cedule A–D'},
{p:1,n:'Papírová bitva',x:'Každý napíše na lístek jeden příklad k tématu „{t}“, zmuchlá ho a na povel hodí. Každý si jeden sebere, vyřeší ho a nahlas zkontroluje.',m:'lístky papíru'},
{p:1,n:'Štafeta k tabuli',x:'Dvě řady, dvě křídy. Žáci po jednom běhají psát příklad k tématu „{t}“. Další smí opravit chybu předchozího místo psaní nového. Vyhrává víc správných příkladů.',m:'křídy nebo fixy'},
{p:2,st:'hra',n:'Týmový kvíz na plátně',x:'Rozděl třídu na 4 týmy, každý dostane kartičky A–D. Pusť kvízovou show k tématu „{t}“ z téhle appky (záložka Hry). Týmy zvedají kartičku až na povel. U každé otázky jeden tým vysvětlí proč.',m:'projektor, kartičky A–D'},
{p:2,st:'hra',n:'Aukce vět',x:'Každý tým má 1 000 fiktivních korun. Promítej věty k tématu „{t}“, některé s chybou. Týmy draží jen ty správné. Po dražbě se odhalí chyby a spočítá se zisk.',m:'8–10 vět, z toho půlka s chybou'},
{p:2,st:'unik',n:'Úniková hra',x:'Skupiny po 4 řeší zámky k tématu „{t}“ (záložka Hry, vytiskni zadání). Kód zámku vždy dojdou zadat k počítači. Pro rychlé skupiny měj připravenou otázku navíc.',m:'projektor nebo počítač, vytištěné zámky'},
{p:2,st:'unik',n:'Šifrovaná zásilka',x:'Do obálek dej 4 úkoly k tématu „{t}“. Každá správná odpověď dá jedno písmeno tajenky. Další obálku skupina dostane až po kontrole předchozí.',m:'4 obálky pro každou skupinu'},
{p:2,st:'skup',n:'Skládankové učení',x:'Rozděl téma „{t}“ na 4 části. Žáci nejdřív v expertních skupinách nastudují jednu část, pak se vrátí do domovské skupiny a naučí ji ostatní.',m:'4 krátké texty nebo stránky z učebnice'},
{p:2,st:'skup',n:'Plakát pro šesťáky',x:'Skupiny vytvoří plakát, který vysvětlí téma „{t}“ mladšímu žákovi: pravidlo, tři příklady, jedna častá chyba. Na závěr výstava, každý přidá jeden vzkaz k cizímu plakátu.',m:'velké papíry, fixy'},
{p:2,st:'drama',n:'Soud s pravidlem',x:'Obžalovaný: téma „{t}“ (obžaloba: je zbytečné a složité). Jedna skupina žaluje, druhá hájí, porota rozhoduje. Každý argument musí obsahovat konkrétní příklad.',m:'role na lístečkách'},
{p:2,st:'drama',n:'Scénka s podmínkou',x:'Trojice vymyslí minutovou scénku, ve které musí alespoň pětkrát správně zaznít jev z tématu „{t}“. Publikum počítá a hledá chyby.',m:'nic'},
{p:2,st:'klas',n:'Výklad ve třech krocích',x:'1) Pravidlo k tématu „{t}“ na dvou příkladech. 2) Tři příklady řešíte společně. 3) Pět příkladů řeší žáci samostatně a kontrolují se ve dvojici.',m:'učebnice, sešit'},
{p:2,st:'klas',n:'Objev pravidlo',x:'Dej žákům 8 vyřešených příkladů k tématu „{t}“. Ve dvojicích mají přijít na pravidlo a napsat ho vlastními slovy. Pak ho porovnejte s učebnicí.',m:'8 příkladů na tabuli'},
{p:3,n:'Detektiv chyb',x:'Rozdej krátký text k tématu „{t}“ se šesti chybami. Žáci chyby najdou, opraví a ke každé napíšou „motiv“, tedy proč ji někdo udělá.',m:'text s chybami'},
{p:3,n:'Pracovní list ze tří úrovní',x:'Vytiskni krátký test k tématu „{t}“ (záložka Test). Žáci si sami vyberou, jestli začnou lehkou, nebo těžší částí.',m:'vytištěný pracovní list'},
{p:3,n:'Test pro souseda',x:'Každý napíše tři otázky k tématu „{t}“ i s řešením. Vymění si je se sousedem, vyřeší a navzájem opraví.',m:'sešit'},
{p:4,n:'Lístek u dveří',x:'Každý odevzdá lístek: jedna věc, kterou z tématu „{t}“ umím, a jedna, která mi ještě nejde. Podle lístků začni příští hodinu.',m:'lístky'},
{p:4,n:'Semafor',x:'Žáci ukážou barvu: zelená umím, oranžová potřebuju procvičit, červená nerozumím. Jeden „zelený“ shrne téma „{t}“ jednou větou.',m:'pastelky nebo kartičky'},
{p:4,n:'Poslední slovo',x:'Tři dobrovolníci dokončí větu: „Kdybych měl z tématu {t} dát jednu otázku do písemky, zeptal bych se…“ Třída odpoví.',m:'nic'}
];
