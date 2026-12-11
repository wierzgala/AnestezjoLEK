// Baza 50 pytań zamkniętych (A-E) w stylu LEK z Anestezjologii i Intensywnej Terapii
window.QUIZ_CATEGORIES = [
  { id: "I", name: "I. Ocena przedoperacyjna i przygotowanie pacjenta", shortName: "Ocena przedoperacyjna" },
  { id: "II", name: "II. Farmakologia w anestezjologii", shortName: "Farmakologia" },
  { id: "III", name: "III. Drogi oddechowe i znieczulenie ogólne", shortName: "Drogi oddechowe" },
  { id: "IV", name: "IV. Znieczulenie regionalne i LMZ", shortName: "Znieczulenie regionalne" },
  { id: "V", name: "V. Leczenie bólu", shortName: "Leczenie bólu" },
  { id: "VI", name: "VI. Resuscytacja i stany nagłe (ERC)", shortName: "RKO i stany nagłe" },
  { id: "VII", name: "VII. Wstrząs, sepsa i płynoterapia w OIT", shortName: "Wstrząs i sepsa" },
  { id: "VIII", name: "VIII. RKZ, wentylacja mechaniczna i śmierć mózgu", shortName: "Wentylacja i RKZ" }
];

window.QUIZ_QUESTIONS = [
  // ================= DZIAŁ I (1-5) =================
  {
    id: 1,
    category: "I",
    question: "64-letni mężczyzna z przewlekłą chorobą nerek leczony powtarzanymi hemodializami (3 razy w tygodniu), stabilną chorobą wieńcową oraz dobrze kontrolowanym nadciśnieniem tętniczym zostaje zakwalifikowany do zabiegu appendektomii z powodu ostrego zapalenia wyrostka robaczkowego. Jak prawidłowo sklasyfikujesz stan fizyczny tego pacjenta według skali ASA?",
    options: [
      "ASA II E",
      "ASA III",
      "ASA III E",
      "ASA IV E",
      "ASA V E"
    ],
    correct: 2,
    explanation: "Przewlekła dializoterapia (regularnie prowadzona, wyrównana) klasyfikuje pacjenta do grupy ASA III (ciężka choroba układowa ograniczająca wydolność, ale niestanowiąca stałego bezpośredniego zagrożenia życia – w przeciwieństwie do ostrej, niewyrównanej niewydolności nerek czy zawału < 3 mies., które oznaczają ASA IV). Ponieważ appendektomia wykonywana jest w trybie pilnym/nagłym, do klasy ASA dodaje się literę „E” (Emergency) → ASA III E."
  },
  {
    id: 2,
    category: "I",
    question: "29-letnia pacjentka (ASA I) ma zaplanowaną na godzinę 10:00 laparoskopową cholecystektomię w znieczuleniu ogólnym. Zgodnie z wytycznymi ESAIC dotyczącymi głodówki przedoperacyjnej u dorosłych, który z poniższych schematów przyjmowania pokarmów i płynów jest prawidłowy i bezpieczny?",
    options: [
      "Bezwzględny zakaz picia jakichkolwiek płynów oraz jedzenia od północy (minimum 10 godzin przed indukcją)",
      "Lekkie śniadanie (sucha grzanka) do godz. 6:00 oraz klarowna woda niegazowana do godz. 9:30",
      "Obfity posiłek mięsny do godz. 4:00 oraz kawa z mlekiem do godz. 8:00",
      "Lekki posiłek do godz. 4:00 oraz szklanka wody lub czarnej herbaty bez mleka wypita do godz. 8:00",
      "Klarowny napój węglowodanowy do godz. 9:00 oraz jogurt naturalny do godz. 6:00"
    ],
    correct: 3,
    explanation: "Obowiązuje reguła 2–6–8 (u dorosłych): klarowne płyny (woda, czarna herbata/kawa BEZ mleka, klarowny sok bez miąższu) można pić do 2 godzin przed znieczuleniem (czyli do 8:00), lekki posiłek lub mleko krowie do 6 godzin przed (do 4:00), natomiast posiłek obfity, smażony, tłusty lub mięsny wymaga minimum 8 godzin karencji (do 2:00). Dodatek mleka do kawy powoduje jej ścinanie w żołądku i traktowany jest jak pokarm stały (6 h)."
  },
  {
    id: 3,
    category: "I",
    question: "Podczas laryngoskopii bezpośredniej u 52-letniego otyłego pacjenta anestezjolog uwidocznił wyłącznie nagłośnię, bez możliwości dostrzeżenia nawet tylnego spoidła głośni ani chrząstek nalewkowatych. Jaki to stopień i w jakiej skali?",
    options: [
      "III stopień w skali Mallampatiego",
      "III stopień w skali Cormacka-Lehane’a",
      "II stopień w skali Cormacka-Lehane’a",
      "IV stopień w skali Cormacka-Lehane’a",
      "IV stopień w skali Mallampatiego"
    ],
    correct: 1,
    explanation: "Widoczność struktur krtani PODCZAS laryngoskopii bezpośredniej opisuje skala Cormacka-Lehane’a: stopień I – widoczna cała szpara głośni; stopień II – widoczna tylko tylna część głośni/chrząstki nalewkowate; stopień III – widoczna wyłącznie nagłośnia; stopień IV – nie widać nawet nagłośni. Skala Mallampatiego służy natomiast do oceny przedoperacyjnej (widoczność języczka i łuków podniebiennych przy otwartych ustach)."
  },
  {
    id: 4,
    category: "I",
    question: "71-letni pacjent przyjmuje przewlekle bisoprolol (z powodu choroby wieńcowej), atorwastatynę, ramipryl (z powodu nadciśnienia tętniczego), furosemid oraz dapagliflozynę (inhibitor SGLT2). Planowany jest duży zabieg resekcji esicy w znieczuleniu ogólnym. Które postępowanie dotyczące farmakoterapii okołooperacyjnej jest prawidłowe?",
    options: [
      "Odstawić bisoprolol i atorwastatynę rano w dniu zabiegu, a kontynuować ramipryl, furosemid i dapagliflozynę",
      "Kontynuować bisoprolol i atorwastatynę, odstawić dapagliflozynę na 3–4 dni przed zabiegiem, a ramipryl i furosemid wstrzymać rano w dniu operacji",
      "Odstawić wszystkie wymienione leki na 48 godzin przed zabiegiem operacyjnym",
      "Kontynuować wszystkie leki włącznie z poranną dawką dapagliflozyny i furosemidu w dniu operacji",
      "Odstawić bisoprolol na 3 dni przed zabiegiem z uwagi na ryzyko bradykardii śródoperacyjnej, a kontynuować ramipryl"
    ],
    correct: 1,
    explanation: "Beta-adrenolityki (bisoprolol) i statyny bezwzględnie kontynuuje się w okresie okołooperacyjnym (nagłe odstawienie beta-blokera grozi tachykardią z odbicia i zawałem okołooperacyjnym). ACEI/ARB (ramipryl) stosowane z powodu NT oraz diuretyki pętlowe (furosemid) wstrzymuje się rano w dniu zabiegu z uwagi na ryzyko ciężkiej, opornej hipotensji po indukcji znieczulenia. Inhibitory SGLT2 (flozyny, np. dapagliflozynę) odstawia się na 3–4 dni przed planową operacją z powodu ryzyka euglikemicznej kwasicy ketonowej!"
  },
  {
    id: 5,
    category: "I",
    question: "23-letni mężczyzna, dotychczas całkowicie zdrowy, niepalący, z prawidłową tolerancją wysiłku (ASA I), zgłasza się do planowej operacji przepukliny pachwinowej. Wywiad rodzinny w kierunku skaz krwotocznych i powikłań znieczulenia jest ujemny. Jakie rutynowe badania dodatkowe są bezwzględnie wymagane przed znieczuleniem zgodnie z wytycznymi NICE/ESAIC?",
    options: [
      "Morfologia krwi, APTT, INR, jonogram oraz spoczynkowe EKG",
      "Morfologia krwi, grupa krwi, kreatynina oraz RTG klatki piersiowej",
      "Wyłącznie morfologia krwi oraz układ krzepnięcia (APTT, INR)",
      "Żadne rutynowe badania laboratoryjne, EKG ani RTG klatki piersiowej nie są konieczne",
      "EKG spoczynkowe oraz spirometria przesiewowa"
    ],
    correct: 3,
    explanation: "Zgodnie z aktualnymi wytycznymi (ESAIC, NICE) u młodych, bezobjawowych pacjentów ASA I zakwalifikowanych do zabiegu niskiego ryzyka (małego/umiarkowanego) rutynowe wykonywanie badań laboratoryjnych, EKG czy RTG klatki piersiowej nie wnosi korzyści klinicznych, nie zmniejsza ryzyka powikłań, a generuje wyniki fałszywie dodatnie. Wystarczający jest staranny wywiad i badanie fizykalne."
  },

  // ================= DZIAŁ II (6-13) =================
  {
    id: 6,
    category: "II",
    question: "27-letni mężczyzna po wypadku motocyklowym trafia na blok operacyjny z objawami wstrząsu krwotocznego (RR 75/40 mmHg, HR 132/min) celem pilnej laparotomii z powodu pęknięcia śledziony. Który anestetyk dożylny wykazuje działanie sympatykomimetyczne i najlepiej podtrzyma ciśnienie tętnicze podczas indukcji znieczulenia (RSI) u tego chorego?",
    options: [
      "Propofol w dawce 2,5 mg/kg m.c.",
      "Tiopental w dawce 5 mg/kg m.c.",
      "Ketamina w dawce 1–2 mg/kg m.c.",
      "Midazolam w dawce 0,3 mg/kg m.c.",
      "Deksmedetomidyna w szybkim bolusie"
    ],
    correct: 2,
    explanation: "Ketamina stymuluje układ współczulny i hamuje wychwyt zwrotny endogennych katecholamin, zwiększając HR, rzut serca i ciśnienie tętnicze, dzięki czemu (obok etomidatu) jest lekiem z wyboru do indukcji we wstrząsie hipowolemicznym/krwotocznym. Propofol i tiopental w pełnych dawkach wywołują silną wazodylatację i depresję mięśnia sercowego, co u pacjenta w głębokiej hipowolemii może doprowadzić do zatrzymania krążenia po indukcji."
  },
  {
    id: 7,
    category: "II",
    question: "Dlaczego etomidat – mimo bardzo korzystnego profilu hemodynamicznego – jest przeciwwskazany do prowadzenia ciągłej sedacji pacjentów leczonych w Oddziale Intensywnej Terapii?",
    options: [
      "Wywołuje ciężką cholestazę wewnątrzwątrobową już po 6 godzinach wlewu",
      "Powoduje zespół propofolowy (PRIS) z rabdomiolizą i kwasicą mleczanową",
      "Hamuje 11-beta-hydroksylazę w korze nadnerczy, prowadząc do jatrogennej niewydolności nadnerczy i wzrostu śmiertelności",
      "Kumuluje aktywny metabolit (normeperydynę) wywołujący oporny stan padaczkowy",
      "Powoduje nieodwracalne włóknienie płuc zależne od dawki skumulowanej"
    ],
    correct: 2,
    explanation: "Etomidat silnie i odwracalnie blokuje enzym 11-beta-hydroksylazę uczestniczący w syntezie kortyzolu i aldosteronu. Stosowanie go we wlewie ciągłym na OIT wywoływało ostrą niewydolność kory nadnerczy i istotny wzrost śmiertelności. Nawet pojedynczy bolus indukcyjny hamuje steroidogenezę na 24–72 h, dlatego unika się go również u pacjentów we wstrząsie septycznym."
  },
  {
    id: 8,
    category: "II",
    question: "Współczynnik MAC (Minimum Alveolar Concentration) określa stężenie pęcherzykowe anestetyku wziewnego zapobiegające reakcji ruchowej na nacięcie skóry u 50% pacjentów. Który z wymienionych czynników PODWYŻSZA wartość MAC (zwiększa zapotrzebowanie na anestetyk wziewny)?",
    options: [
      "Podeszły wiek pacjenta (> 80 lat)",
      "Hipotermia śródoperacyjna (34°C)",
      "Ostre zatrucie alkoholem etylowym",
      "Przewlekłe nadużywanie alkoholu",
      "Równoczesne podanie fentanylu i podtlenku azotu"
    ],
    correct: 3,
    explanation: "Pułapka egzaminacyjna! Ostre upojenie alkoholem OBNIŻA MAC (alkohol działa depresyjnie na OUN synergistycznie z anestetykiem), natomiast PRZEWLEKŁY alkoholizm PODWYŻSZA MAC z uwagi na tolerancję krzyżową w OUN (up-regulacja receptorów NMDA, down-regulacja GABA). MAC podwyższają także: młody wiek (szczyt u niemowląt ~6 m.ż.), hipertermia i przewlekłe stosowanie psychostymulantów. Wiek podeszły, hipotermia, ciąża i opioidy obniżają MAC."
  },
  {
    id: 9,
    category: "II",
    question: "U którego z poniższych pacjentów wymagających pilnej intubacji dotchawiczej podanie sukcynylocholiny (chlorku suksametonium) jest BEZWZGLĘDNIE przeciwwskazane z powodu ryzyka zagrażającego życiu zatrzymania krążenia w mechanizmie ostrej hiperkaliemii?",
    options: [
      "35-letniej ciężarnej w 38. tygodniu ciąży zakwalifikowanej do pilnego cięcia cesarskiego",
      "42-letniego pacjenta w 5. dobie po rozległym oparzeniu termicznym obejmującym 40% powierzchni ciała",
      "24-letniego pacjenta z ostrym zapaleniem wyrostka robaczkowego po spożyciu obfitego posiłku godzinę wcześniej",
      "50-letniego pacjenta z otyłością (BMI 36 kg/m²) i refluksem żołądkowo-przełykowym",
      "19-letniej pacjentki ze świeżym izolowanym złamaniem kości promieniowej sprzed 2 godzin"
    ],
    correct: 1,
    explanation: "Po upływie 24–48 godzin od rozległego oparzenia (a także po urazie rdzenia kręgowego, udarze z porażeniem, rozległym zmiażdżeniu mięśni, w GBS czy dystrofiach mięśniowych) dochodzi do masywnej proliferacji pozazłączowych receptorów acetylocholinowych na powierzchni całej błony komórek mięśniowych. Podanie depolaryzującej sukcynylocholiny otwiera je jednocześnie, powodując gwałtowny wyrzut potasu z miocytów (wzrost K+ nawet o 5–10 mmol/l) i zatrzymanie krążenia!"
  },
  {
    id: 10,
    category: "II",
    question: "Po trudnej indukcji znieczulenia z użyciem propofolu, fentanylu i rokuronium (1,2 mg/kg m.c.) anestezjolog nie jest w stanie zaintubować pacjenta i decyduje o natychmiastowym odwróceniu głębokiej blokady nerwowo-mięśniowej. Który lek pozwoli w ciągu 2–3 minut skutecznie odwrócić tak głęboką blokadę po rokuronium?",
    options: [
      "Neostygmina w dawce 0,05 mg/kg m.c. z atropiną",
      "Sugammadeks w dawce 16 mg/kg m.c.",
      "Flumazenil w dawce 1,0 mg i.v.",
      "Nalokson w dawce 0,4 mg i.v.",
      "Dantrolen w dawce 2,5 mg/kg m.c."
    ],
    correct: 1,
    explanation: "Sugammadeks selektywnie enkapsuluje steroidowe środki zwiotczające (rokuronium i wekuronium) w stosunku 1:1. W dawce ratunkowej 16 mg/kg potrafi natychmiast odwrócić nawet głęboką blokadę tuż po dawce intubacyjnej rokuronium (szybciej niż ustępuje działanie sukcynylocholiny!). Neostygmina jako inhibitor acetylocholinesterazy ma efekt pułapowy i jest całkowicie nieskuteczna przy głębokiej blokadzie (wymaga powrotu co najmniej 2 odpowiedzi w TOF)."
  },
  {
    id: 11,
    category: "II",
    question: "Podczas odwracania resztkowej niedepolaryzującej blokady nerwowo-mięśniowej po cisatrakurium anestezjolog podaje dożylnie neostygminę w połączeniu z atropiną. Jakie jest uzasadnienie jednoczesnego podania atropiny?",
    options: [
      "Atropina przyspiesza rozkład cisatrakurium w mechanizmie eliminacji Hofmanna",
      "Atropina potęguje pobudzenie receptorów nikotynowych w płytce motorycznej mięśni szkieletowych",
      "Atropina blokuje obwodowe receptory muskarynowe, zapobiegając groźnej bradykardii, skurczowi oskrzeli i ślinotokowi wywołanym przez neostygminę",
      "Atropina zapobiega drgawkom ośrodkowym wywoływanym przez przenikanie neostygminy przez barierę krew–mózg",
      "Atropina chroni przed wystąpieniem hipertermii złośliwej po podaniu inhibitorów cholinesterazy"
    ],
    correct: 2,
    explanation: "Cisatrakurium jest pochodną benzylizochinoliny, więc sugammadeks na nie NIE działa – do odwrócenia płytkiej blokady stosuje się neostygminę. Neostygmina hamuje rozkład ACh wszędzie: zarówno w złączu nerwowo-mięśniowym (receptory nikotynowe – pożądany powrót siły mięśniowej), jak i w zakończeniach przywspółczulnych (receptory muskarynowe). Bez osłony atropiną (lub glikopirolanem) nadmiar ACh wywołałby ciężką bradykardię aż do asystolii, skurcz oskrzeli i hipersaliwację."
  },
  {
    id: 12,
    category: "II",
    question: "U 19-letniego pacjenta znieczulanego ogólnie sewofluranem po indukcji z użyciem sukcynylocholiny rozwija się pełnoobjawowy przełom hipertermii złośliwej. Który z poniższych objawów pojawia się zazwyczaj NAJWCZEŚNIEJ i jest najbardziej czułym sygnałem alarmowym na monitorze anestezjologicznym?",
    options: [
      "Gwałtowny wzrost temperatury głębokiej ciała powyżej 40,5°C",
      "Gwałtowny, niewytłumaczalny wzrost EtCO₂ mimo zwiększania wentylacji minutowej",
      "Brunatne zabarwienie moczu w cewniku Foleya wynikające z mioglobinurii",
      "Spadek saturacji krwi tętniczej poniżej 75% przy prawidłowym EtCO₂",
      "Bradykardia zatokowa przechodząca w blok przedsionkowo-komorowy III stopnia"
    ],
    correct: 1,
    explanation: "Wbrew nazwie schorzenia wysoka gorączka (> 40°C) jest objawem PÓŹNYM! Najwcześniejszym i najbardziej czułym objawem hipermetabolizmu mięśniowego (niekontrolowanego wyrzutu Ca²⁺ przez zmutowany receptor RYR1) jest gwałtowny, dwu- lub trzykrotny wzrost końcowowydechowego stężenia CO₂ (EtCO₂), któremu towarzyszy niewyjaśniona tachykardia i sztywność mięśni (np. żwaczy)."
  },
  {
    id: 13,
    category: "II",
    question: "W trakcie operacji rozpoznajesz u pacjenta ostry przełom hipertermii złośliwej. Który zestaw działań obejmuje prawidłowe leczenie przyczynowe i objawowe tego stanu?",
    options: [
      "Zamiana sewofluranu na izofluran, podanie sukcynylocholiny celem zniesienia sztywności mięśni oraz wlew paracetamolu i.v.",
      "Natychmiastowe odłączenie anestetyku wziewnego, hiperwentylacja 100% O₂, podanie dantrolenu 2,5 mg/kg i.v. oraz aktywne chłodzenie pacjenta",
      "Podanie 20% emulsji lipidowej w bolusie 1,5 ml/kg i.v., chłodzenie zewnętrzne oraz podanie werapamilu na tachykardię",
      "Podanie sugammadeksu 16 mg/kg i.v., wodorowęglanu sodu oraz dantrolenu w dawce 0,1 mg/kg podskórnie",
      "Utrzymanie anestetyku wziewnego do końca operacji przy jednoczesnym podaniu bromokryptyny i zimnych krystaloidów"
    ],
    correct: 1,
    explanation: "Postępowanie w hipertermii złośliwej wymaga: 1) natychmiastowego odcięcia czynnika wyzwalającego (wszystkie halogenowane anestetyki wziewne!), przejścia na TIVA (np. propofol) i hiperwentylacji 100% O₂ wysokim przepływem świeżych gazów; 2) szybkiego podania swoistej odtrutki – dantrolenu 2,5 mg/kg i.v. (powtarzanego do ustąpienia objawów); 3) aktywnego chłodzenia i korekcji hiperkaliemii/kwasicy. Uwaga: werapamil (blokery kanału Ca²⁺) w połączeniu z dantrolenem jest przeciwwskazany (grozi hiperkaliemią i zapaścią krążeniową)!"
  },

  // ================= DZIAŁ III (14-19) =================
  {
    id: 14,
    category: "III",
    question: "Który z poniższych elementów odróżnia procedurę szybkiej indukcji znieczulenia (RSI – Rapid Sequence Induction) od standardowej, planowej indukcji znieczulenia ogólnego?",
    options: [
      "Intubacja wykonywana jest bez podawania jakichkolwiek leków zwiotczających mięśnie",
      "Po podaniu anestetyku pacjent jest wentylowany przez maskę twarzową dużymi objętościami oddechowymi przez minimum 4 minuty przed podaniem leku zwiotczającego",
      "Po starannej preoksygenacji podaje się kolejno z góry ustaloną dawkę anestetyku i szybko działający lek zwiotczający (sukcynylocholinę lub rokuronium 1,2 mg/kg), unikając rutynowej wentylacji dodatnim ciśnieniem przez maskę przed intubacją",
      "Przed indukcją rezygnuje się z preoksygenacji 100% tlenem, aby nie opóźniać momentu zabezpieczenia dróg oddechowych",
      "Zamiast rurki dotchawiczej z mankietem jako przyrząd docelowy stosuje się maskę krtaniową I generacji"
    ],
    correct: 2,
    explanation: "RSI wykonuje się u chorych z „pełnym żołądkiem” (ryzyko aspiracji). Polega na maksymalnym natlenieniu wstępnym (preoksygenacji 100% O₂), szybkim podaniu indukcyjnej dawki anestetyku i natychmiast po nim szybko działającego środka zwiotczającego (sukcynylocholina lub rokuronium w wysokiej dawce 1,2 mg/kg → intubacja po 60 s) bez rutynowego rozdmuchiwania żołądka wentylacją przez maskę twarzową."
  },
  {
    id: 15,
    category: "III",
    question: "Który zestaw parametrów stanowi OBOWIĄZKOWY, minimalny standard monitorowania śródoperacyjnego u każdego pacjenta poddawanego znieczuleniu ogólnemu do zabiegu chirurgicznego trwającego 90 minut ze zwiotczeniem mięśni?",
    options: [
      "Wyłącznie pulsoksymetria (SpO₂) oraz nieinwazyjny pomiar ciśnienia tętniczego (NIBP) co 15 minut",
      "EKG, SpO₂, NIBP (co ≤ 5 min), kapnografia (EtCO₂), stężenie O₂ i gazów w układzie, ciśnienia oddechowe, temperatura ciała oraz monitorowanie przewodnictwa nerwowo-mięśniowego (TOF)",
      "Krwawy pomiar ciśnienia tętniczego (IBP), ośrodkowe ciśnienie żylne (OCŻ), cewnik Swana-Ganza oraz BIS",
      "EKG, SpO₂ oraz gazometria krwi tętniczej pobierana co 30 minut zamiast kapnografii",
      "Pulsoksymetria, stetoskop przedsercowy oraz ocena szerokości źrenic co 5 minut"
    ],
    correct: 1,
    explanation: "Podstawowy standard bezpieczeństwa każdego znieczulenia ogólnego obejmuje: stałą obecność anestezjologa, EKG, pulsoksymetrię (SpO₂), pomiar ciśnienia tętniczego (NIBP min. co 5 min), kapnometrię/kapnografię (EtCO₂), pomiar FiO₂, stężenia anestetyków wziewnych i ciśnień w drogach oddechowych, pomiar temperatury (przy zabiegach > 30 min) oraz ilościowy pomiar zwiotczenia (TOF), gdy podawane są leki zwiotczające."
  },
  {
    id: 16,
    category: "III",
    question: "Podczas operacji ortopedycznej u zaintubowanego pacjenta wentylowanego mechanicznie ze stałymi nastawami respiratora zauważasz nagły spadek EtCO₂ z 38 mmHg do 11 mmHg przy zachowanym, prawidłowym kształcie prostokątnej fali kapnograficznej i prawidłowych ciśnieniach w drogach oddechowych, któremu towarzyszy spadek RR do 60/30 mmHg. Co jest najbardziej prawdopodobną przyczyną tego obrazu?",
    options: [
      "Całkowite rozłączenie układu oddechowego między rurką intubacyjną a respiratorem",
      "Przemieszczenie rurki intubacyjnej z tchawicy do przełyku",
      "Masywna zatorowość płucna (np. tłuszczowa/skrzeplinowa) lub gwałtowny spadek rzutu serca",
      "Ciężki skurcz oskrzeli z całkowitą obturacją dróg oddechowych",
      "Rozwijający się przełom hipertermii złośliwej"
    ],
    correct: 2,
    explanation: "Kluczowe jest rozróżnienie: przy rozłączeniu układu lub wysunięciu rurki do przełyku fala kapnografii ZNIKA CAŁKOWICIE do zera (i spadają/zmieniają się ciśnienia wentylacji). Natomiast gdy fala kapnografii jest nadal obecna i ma prawidłowy kształt (drogi oddechowe są drożne, a wentylacja trwa), lecz jej amplituda gwałtownie spada wraz z hipotensją – przyczyną jest drastyczny spadek perfuzji płucnej (masywna zatorowość płucna, głęboki wstrząs krwotoczny lub zatrzymanie krążenia)."
  },
  {
    id: 17,
    category: "III",
    question: "Pod koniec zabiegu laparotomii, podczas którego stosowano rokuronium, oceniasz stopień powrotu przewodnictwa nerwowo-mięśniowego na mięśniu przywodzicielu kciuka za pomocą akceleromiografii (stymulacja Train-of-Four). Jaka minimalna wartość wskaźnika TOF ratio (T4/T1) pozwala wykluczyć istotną blokadę resztkową i bezpiecznie ekstubować pacjenta?",
    options: [
      "TOF ratio ≥ 0,40",
      "TOF ratio ≥ 0,50",
      "TOF ratio ≥ 0,70",
      "TOF ratio ≥ 0,90",
      "Pojawienie się jakichkolwiek 2 odpowiedzi mięśniowych w stymulacji TOF (TOF count = 2)"
    ],
    correct: 3,
    explanation: "Współczesnym i bezwzględnie obowiązującym kryterium bezpiecznej ekstubacji jest ilościowy wskaźnik TOF ratio (stosunek amplitudy czwartej odpowiedzi do pierwszej, T4/T1) ≥ 0,90 (90%). Przy wartościach 0,70–0,85 pacjent może już wykonywać ruchy kończynami i oddychać, ale mięśnie gardła oraz górny zwieracz przełyku są nadal osłabione, co grozi niedrożnością górnych dróg oddechowych i zachłyśnięciem na sali wybudzeń."
  },
  {
    id: 18,
    category: "III",
    question: "U 48-letniego pacjenta po indukcji znieczulenia trzykrotna próba intubacji (w tym wideolaryngoskopem) nie powiodła się. Wprowadzona maska krtaniowa II generacji nie zapewnia wentylacji, a próba wentylacji maską twarzową na cztery ręce z rurką ustno-gardłową również jest nieskuteczna. SpO₂ spada do 68% i dołącza się bradykardia (sytuacja CICO). Jakie jest prawidłowe postępowanie zgodnie z wytycznymi DAS?",
    options: [
      "Wybudzanie pacjenta bez odwracania leków zwiotczających i oczekiwanie na powrót spontanicznego oddechu",
      "Kolejna próba laryngoskopii bezpośredniej sztywnym laryngoskopem przez tego samego operatora",
      "Ogłoszenie sytuacji CICO, zapewnienie pełnego zwiotczenia mięśni i natychmiastowe wykonanie ratunkowego dostępu od przodu szyi – chirurgicznej konikotomii (krikotyroidotomii)",
      "Wprowadzenie zgłębnika żołądkowego celem odbarczenia żołądka i ponowienie prób intubacji przez nos na ślepo",
      "Planowa klasyczna tracheotomia chirurgiczna na wysokości 3.–4. chrząstki tchawicy"
    ],
    correct: 2,
    explanation: "W sytuacji CICO (Can't Intubate, Can't Oxygenate – Plan D algorytmu DAS) nie wolno tracić cennych sekund na kolejne skazane na niepowodzenie próby laryngoskopii. Należy głośno ogłosić CICO, upewnić się, że pacjent jest w pełni zwiotczony (znosi ewentualny kurcz głośni i ułatwia zabieg) i natychmiast wykonać ratunkową konikotomię (nacięcie więzadła pierścienno-tarczowego skalpelem, prowadnica bougie i rurka 6,0 mm)."
  },
  {
    id: 19,
    category: "III",
    question: "34-letnia kobieta, nigdy niepaląca papierosów, z chorobą lokomocyjną w wywiadzie, ma przebyć ginekologiczny zabieg laparoskopowy, po którym planowane jest podawanie morfiny. Ile punktów w skali Apfel uzyska ta pacjentka i jaka strategia anestezjologiczna najlepiej zredukuje u niej ryzyko PONV?",
    options: [
      "2 punkty w skali Apfel; podanie pojedynczej dawki metoklopramidu po zakończeniu zabiegu",
      "4 punkty w skali Apfel (~80% ryzyka); zastosowanie TIVA z propofolem (unikanie gazów wziewnych i N₂O), analgezji multimodalnej ograniczającej opioidy oraz skojarzonej profilaktyki np. deksametazon + ondansetron",
      "3 punkty w skali Apfel; zastosowanie znieczulenia wziewnego desfluranem z podtlenkiem azotu",
      "4 punkty w skali Apfel; profilaktyczne podanie naloksonu przed wybudzeniem",
      "1 punkt w skali Apfel, ponieważ młody wiek i brak nikotynizmu chronią przed wymiotami pooperacyjnymi"
    ],
    correct: 1,
    explanation: "Skala Apfel obejmuje 4 czynniki (po 1 pkt każdy): 1) płeć żeńska, 2) NIEPALENIE tytoniu, 3) PONV lub choroba lokomocyjna w wywiadzie, 4) pooperacyjne stosowanie opioidów. Pacjentka ma wszystkie 4 punkty (ryzyko PONV ~80%!). Przy wysokim ryzyku zaleca się modyfikację techniki znieczulenia (TIVA z propofolem zamiast emetogennych anestetyków wziewnych i N₂O, oszczędzanie opioidów) oraz profilaktykę skojarzoną ≥ 2–3 lekami o różnych mechanizmach (np. deksametazon po indukcji + ondansetron pod koniec zabiegu ± droperidol)."
  },

  // ================= DZIAŁ IV (20-26) =================
  {
    id: 20,
    category: "IV",
    question: "Podczas wykonywania znieczulenia podpajęczynówkowego z dostępu pośrodkowego na poziomie L3/L4 igła po przejściu przez skórę, tkankę podskórną, więzadło nadkolcowe i więzadło międzykolcowe napotyka wyraźny, sprężysty opór. Którą strukturę anatomiczną przebija igła bezpośrednio w tym momencie (tuż przed wejściem do przestrzeni zewnątrzoponowej i przebiciem opony twardej z pajęczynówką)?",
    options: [
      "Więzadło podłużne tylne",
      "Więzadło podłużne przednie",
      "Więzadło żółte (ligamentum flavum)",
      "Naczyniówkę rdzenia kręgowego (pia mater)",
      "Stożek rdzeniowy"
    ],
    correct: 2,
    explanation: "Kolejność warstw w dostępie pośrodkowym: skóra → tkanka podskórna → więzadło nadkolcowe → więzadło międzykolcowe → WIĘZADŁO ŻÓŁTE (wyraźny opór) → przestrzeń zewnątrzoponowa → opona twarda + pajęczynówka → przestrzeń podpajęczynówkowa wypełniona PMR. Nakłucie wykonuje się na poziomie L3/L4 lub L4/L5, ponieważ stożek rdzeniowy u dorosłych kończy się na wysokości L1 (rzadziej L2)."
  },
  {
    id: 21,
    category: "IV",
    question: "Które ze stwierdzeń prawidłowo różnicuje znieczulenie podpajęczynówkowe (PP) i znieczulenie zewnątrzoponowe (ZO)?",
    options: [
      "W znieczuleniu PP podaje się znacznie większą objętość leku miejscowo znieczulającego (15–20 ml) niż w ZO (2–3 ml)",
      "Znieczulenie ZO charakteryzuje się natychmiastowym początkiem działania (w ciągu 60 sekund) i znacznie gwałtowniejszym spadkiem ciśnienia tętniczego niż PP",
      "Znieczulenie ZO można bezpiecznie wykonać również w odcinku piersiowym kręgosłupa i prowadzić wielodniową analgezję ciągłą przez cewnik, podczas gdy PP wykonuje się poniżej L2 zwykle jako pojedyncze wstrzyknięcie małej dawki (2–4 ml)",
      "W znieczuleniu PP ryzyko ogólnoustrojowej toksyczności leków miejscowo znieczulających (LAST) jest wielokrotnie wyższe niż w ZO",
      "W znieczuleniu ZO koniec igły Tuohy musi przebić oponę twardą i pajęczynówkę, aby uzyskać wypływ PMR"
    ],
    correct: 2,
    explanation: "Znieczulenie podpajęczynówkowe wymaga minimalnej objętości LMZ (2–4 ml, bardzo niskie ryzyko LAST), działa błyskawicznie (2–5 min), daje głęboką blokadę ruchową i szybszą sympatykolizę (hipotensję), ale wykonuje się je wyłącznie w odcinku lędźwiowym poniżej stożka rdzeniowego. Znieczulenie zewnątrzoponowe wymaga dużej objętości LMZ (10–20 ml → ryzyko LAST przy donaczyniowym podaniu!), działa wolniej (15–25 min), można je zakładać również w odcinku piersiowym (np. do torakotomii/laparotomii) i przedłużać analgezję przez cewnik."
  },
  {
    id: 22,
    category: "IV",
    question: "5 minut po wykonaniu znieczulenia podpajęczynówkowego do operacji ortopedycznej u 60-letniego pacjenta ciśnienie tętnicze spada z 135/80 mmHg do 78/45 mmHg, a częstość akcji serca zwalnia z 76/min do 46/min. Pacjent zgłasza nudności. Jaki jest główny patomechanizm tego zjawiska i jakie leczenie należy niezwłocznie wdrożyć?",
    options: [
      "Reakcja anafilaktyczna na bupiwakainę; należy podać hydrokortyzon 200 mg i klemastynę i.v.",
      "Blokada przedzwojowych włókien współczulnych (wazodylatacja żylna i tętnicza, spadek powrotu żylnego oraz blokada włókien Th1–Th4 przyspieszających serce); należy podać efedrynę (i/lub atropinę) oraz szybki wlew krystaloidów",
      "Ogólnoustrojowa toksyczność bupiwakainy (LAST); należy natychmiast podać 20% emulsję lipidową",
      "Podrażnienie nerwu przeponowego przez lek; należy zaintubować pacjenta bez podawania leków wazoaktywnych",
      "Popunkcyjny spadek ciśnienia śródczaszkowego; należy podać dożylnie kofeinę i furosemid"
    ],
    correct: 1,
    explanation: "Hipotensja z bradykardią (i nudnościami z hipoperfuzji ośrodka wymiotnego w pniu mózgu!) to najczęstszy efekt hemodynamiczny wysokiej blokady podpajęczynówkowej. Wynika z sympatykolizy (rozszerzenie naczyń pojemnościowych i oporowych → spadek preload i SVR) oraz sięgnięcia blokady do włókien sercowych Th1–Th4 i odruchu Bezolda-Jarischa. Lekiem idealnym przy połączeniu hipotensji z bradykardią jest efedryna (agonista α i β) wsparta atropiną (przy istotnej bradykardii) i płynoterapią."
  },
  {
    id: 23,
    category: "IV",
    question: "28-letnia położnica w 2. dobie po cięciu cesarskim wykonanym w znieczuleniu podpajęczynówkowym zgłasza bardzo silny ból głowy w okolicy czołowo-potylicznej z szumem w uszach. Ból pojawia się w ciągu minuty od pionizacji, a niemal całkowicie ustępuje po położeniu się płasko. Po 48 godzinach leczenia zachowawczego (nawodnienie, paracetamol, NLPZ, kofeina) dolegliwości uniemożliwiają jej opiekę nad noworodkiem. Co stanowi „złoty standard” leczenia przyczynowego w tej sytuacji?",
    options: [
      "Podanie mannitolu 20% i deksametazonu w celu obkurczenia mózgu",
      "Nakłucie lędźwiowe z upuszczeniem kolejnych 15 ml płynu mózgowo-rdzeniowego",
      "Wykonanie zewnątrzoponowej łaty z własnej krwi pacjentki (epidural blood patch)",
      "Podanie morfiny podpajęczynówkowo przez grubą igłę tnącą Quincke 18G",
      "Pilna kraniotomia odbarczająca"
    ],
    correct: 2,
    explanation: "Opisany obraz to klasyczny popunkcyjny ból głowy (PDPH – zależność od pionizacji wynikająca z wycieku PMR przez ubytek w oponie twardej i pociągania opon mózgowo-rdzeniowych). Ryzyko PDPH zmniejsza używanie cienkich igieł atraumatycznych typu pencil-point (25–27G). Gdy leczenie zachowawcze jest nieskuteczne, złotym standardem (skuteczność ~80–90%) jest zewnątrzoponowa łata z własnej, jałowo pobranej krwi żylnej (15–20 ml), która zamyka otwór w oponie twardej."
  },
  {
    id: 24,
    category: "IV",
    question: "Który z poniższych stanów klinicznych stanowi BEZWZGLĘDNE przeciwwskazanie do wykonania znieczulenia podpajęczynówkowego?",
    options: [
      "Przewlekła obturacyjna choroba płuc (POChP) w okresie stabilnym",
      "Cukrzyca typu 2 leczona insuliną",
      "Guz tylnego dołu czaszki z obrzękiem mózgu i objawami wzmożonego ciśnienia śródczaszkowego (ICP)",
      "Wiek pacjenta powyżej 85 lat",
      "Stan po operacji wyrostka robaczkowego przed 10 laty"
    ],
    correct: 2,
    explanation: "Wzmożone ciśnienie śródczaszkowe (zwłaszcza z efektem masy w tylnym dole czaszki) jest bezwzględnym przeciwwskazaniem do nakłucia opony twardej – spadek ciśnienia PMR w kanale kręgowym wytwarza gradient ciśnień i grozi śmiertelnym wgłobieniem migdałków móżdżku do otworu wielkiego! Inne bezwzględne przeciwwskazania to: brak zgody chorego, zakażenie skóry w miejscu wkłucia, niewyrównana koagulopatia/leczenie przeciwkrzepliwe, ciężki wstrząs hipowolemiczny i alergia na LMZ."
  },
  {
    id: 25,
    category: "IV",
    question: "Pacjent hospitalizowany na oddziale chirurgii otrzymuje enoksaparynę (heparynę drobnocząsteczkową) w dawce TERAPEUTYCZNEJ (1 mg/kg m.c. co 12 h) z powodu niedawnej zakrzepicy żył głębokich. Jaki minimalny odstęp czasu od ostatniej dawki enoksaparyny musi upłynąć, aby można było bezpiecznie wykonać znieczulenie podpajęczynówkowe lub usunąć cewnik zewnątrzoponowy (przy prawidłowej funkcji nerek)?",
    options: [
      "4 godziny",
      "6 godzin",
      "12 godzin",
      "24 godziny",
      "7 dni"
    ],
    correct: 3,
    explanation: "Zgodnie z wytycznymi ESAIC/ASRA: po dawce PROFILAKTYCZNEJ HDCz wymagane jest minimum 12 godzin przerwy przed nakłuciem centralnym lub usunięciem cewnika zewnątrzoponowego, natomiast po dawce TERAPEUTYCZNEJ HDCz wymagane są minimum 24 godziny przerwy! Nieprzestrzeganie tych odstępów grozi powstaniem krwiaka kanału kręgowego i nieodwracalnym porażeniem kończyn dolnych."
  },
  {
    id: 26,
    category: "IV",
    question: "Podczas wykonywania blokady splotu ramiennego z użyciem 25 ml 0,5% bupiwakainy pacjent nagle zgłasza metaliczny smak w ustach, drętwienie języka oraz szum w uszach, po czym występują uogólnione drgawki toniczno-kloniczne, a na kardiomonitorze pojawia się poszerzenie zespołów QRS przechodzące w częstoskurcz komorowy bez tętna. Oprócz podjęcia RKO, tlenoterapii 100% O₂ i opanowania drgawek benzodiazepiną, jakie swoiste leczenie należy natychmiast zastosować?",
    options: [
      "20% emulsja tłuszczowa (Intralipid 20%) w bolusie 1,5 ml/kg m.c. i.v., a następnie we wlewie ciągłym 15 ml/kg/h",
      "Lidokaina w bolusie 100 mg i.v. jako lek antyarytmiczny pierwszego rzutu",
      "Dantrolen w dawce 2,5 mg/kg m.c. i.v. powtarzany co 5 minut",
      "Wodorowęglan sodu 8,4% 250 ml oraz werapamil 5 mg i.v.",
      "Sugammadeks w dawce 16 mg/kg m.c. i.v."
    ],
    correct: 0,
    explanation: "Objawy neurologiczne prodromalne (metaliczny smak, drętwienie wokół ust, szumy uszne → drgawki) przechodzące w groźne komorowe zaburzenia rytmu to klasyczny obraz LAST (ogólnoustrojowej toksyczności LMZ, na którą szczególnie naraża kardiotoksyczna bupiwakaina po niezamierzonym podaniu donaczyniowym). Swoistą odtrutką jest 20% emulsja lipidowa (1,5 ml/kg bolus + 15 ml/kg/h wlew – mechanizm lipid sink/shuttle). Uwaga: podanie lidokainy w LAST jest błędem krytycznym, ponieważ lidokaina to kolejny LMZ sumujący kardiotoksyczność!"
  },

  // ================= DZIAŁ V (27-31) =================
  {
    id: 27,
    category: "V",
    question: "58-letni pacjent z rozsianym rakiem gruczołu krokowego otrzymuje maksymalne dawki tramadolu (400 mg/dobę) wraz z paracetamolem, jednak nadal ocenia ból kostny na 8/10 w skali NRS. Jakie postępowanie jest prawidłowe zgodnie z zasadami drabiny analgetycznej WHO?",
    options: [
      "Dołączyć kodeinę do stosowanego tramadolu, aby uzyskać synergizm dwóch słabych opioidów",
      "Utrzymać tramadol w dawce 400 mg/dobę i dołączyć do niego wlew morfiny jako lek ratunkowy",
      "Odstawić tramadol i zastąpić go silnym opioidem III stopnia (np. morfiną lub oksykodonem), utrzymując analgetyk nieopioidowy oraz rozważając koanalgetyki/radioterapię paliatywną",
      "Zwiększyć dawkę tramadolu do 800 mg/dobę",
      "Odstawić wszystkie leki przeciwbólowe na 48 godzin w celu uwrażliwienia receptorów opioidowych"
    ],
    correct: 2,
    explanation: "Zgodnie z drabiną analgetyczną WHO, gdy lek II stopnia (słaby opioid – tramadol, kodeina, DHC) w dawce maksymalnej przestaje być skuteczny (efekt pułapowy!), należy go ODSTAWIĆ i przejść na III stopień (silny opioid: morfina, oksykodon, fentanyl, buprenorfina). Nie łączy się dwóch słabych opioidów ani słabego opioidu z silnym, ponieważ konkurują one o ten sam receptor µ – nie zwiększa to analgezji, a nasila działania niepożądane (a przekroczenie 400 mg tramadolu grozi drgawkami i zespołem serotoninowym)."
  },
  {
    id: 28,
    category: "V",
    question: "Na czym polega główna korzyść kliniczna ze stosowania analgezji multimodalnej (skojarzonej) w okresie okołooperacyjnym u pacjenta po rozległej operacji brzusznej (zgodnie z protokołem ERAS)?",
    options: [
      "Polega na jednoczesnym podawaniu trzech różnych silnych opioidów (morfiny, fentanylu i oksykodonu) w pełnych dawkach",
      "Eliminuje całkowicie konieczność monitorowania pacjenta na sali wybudzeń",
      "Pozwala uzyskać synergizm przeciwbólowy dzięki działaniu na różne punkty szlaku nocycepcji (np. paracetamol + NLPZ/metamizol + znieczulenie regionalne/koanalgetyki), co radykalnie zmniejsza zapotrzebowanie na opioidy (opioid-sparing effect) i redukuje PONV oraz niedrożność porażenną jelit",
      "Zastępuje znieczulenie śródoperacyjne samą sedacją midazolamem",
      "Opiera się na wyłącznym stosowaniu niesteroidowych leków przeciwzapalnych w dawkach przekraczających dawki maksymalne"
    ],
    correct: 2,
    explanation: "Analgezja multimodalna łączy leki i techniki działające na poziomie obwodowym (NLPZ, infiltracja rany), przewodnictwa nerwowego (blokady powięziowe/zewnątrzoponowe) oraz modulacji ośrodkowej (paracetamol, metamizol, ketamina/lidokaina i.v.). Dzięki efektowi oszczędzającemu opioidy (opioid-sparing) pacjent szybciej odzyskuje perystaltykę jelit, rzadziej cierpi na PONV i sedację oraz może być wcześnie uruchomiony."
  },
  {
    id: 29,
    category: "V",
    question: "Na sali wybudzeń u 62-letniego pacjenta po operacji naczyniowej, który otrzymał śródoperacyjnie morfinę, obserwujesz zwężone („szpilkowate”) źrenice, głęboki sen oraz zwolnienie częstości oddechów do 5/min ze spadkiem SpO₂ do 88%. Po udrożnieniu dróg oddechowych i podaniu tlenu decydujesz o podaniu naloksonu. Jaki sposób dawkowania naloksonu jest prawidłowy i dlaczego?",
    options: [
      "Jednorazowy szybki bolus 2,0 mg i.v., aby całkowicie i trwale zablokować wszystkie receptory opioidowe na 24 godziny",
      "Podanie 0,8 mg domięśniowo bez dalszej obserwacji, ponieważ nalokson działa dłużej niż morfina",
      "Podanie naloksonu wyłącznie doustnie, aby uniknąć efektu pierwszego przejścia",
      "Powolne miareczkowanie małych dawek frakcjonowanych (np. po 40–80 µg i.v. co 1–2 min) do powrotu wydolnego oddechu z dalszym ścisłym nadzorem, gdyż gwałtowny duży bolus grozi wyrzutem katecholamin, przełomem nadciśnieniowym, niedokrwieniem mięśnia sercowego i obrzękiem płuc, a krótki czas działania naloksonu naraża na renarkotyzację",
      "Nalokson jest przeciwwskazany po morfinie; należy podać flumazenil 0,5 mg i.v."
    ],
    correct: 3,
    explanation: "Dwie kluczowe zasady dotyczące naloksonu po zabiegu: 1) Miareczkuj małymi dawkami (40–80 µg i.v.) tylko do ustąpienia depresji oddechowej – nagłe podanie pełnej ampułki (400 µg lub więcej) brutalnie znosi analgezję pooperacyjną, wywołując burzę adrenergiczną (tachykardię, zawał, arytmie i ostry obrzęk płuc). 2) Czas półtrwania naloksonu (~30–60 min) jest znacznie krótszy niż morfiny, dlatego pacjent wymaga dalszego monitorowania pod kątem nawrotu depresji oddechowej (renarkotyzacji)!"
  },
  {
    id: 30,
    category: "V",
    question: "66-letnia pacjentka po przebytym półpaścu w obrębie klatki piersiowej zgłasza utrzymujący się od 4 miesięcy piekący, przeszywający „jak prąd” ból wzdłuż dermatomu Th5, nasilający się przy najmniejszym dotyku koszuli (allodynia). Paracetamol i ibuprofen nie przynoszą żadnej ulgi. Które leki stanowią farmakoterapię PIERWSZEGO WYBORU w tego typu bólu?",
    options: [
      "Metamizol w połączeniu z ketoprofenem",
      "Kolchicyna i allopurynol",
      "Diazepam i baklofen",
      "Sumatryptan i ergotamina",
      "Koanalgetyki: gabapentynoidy (pregabalina, gabapentyna), inhibitory wychwytu zwrotnego serotoniny i noradrenaliny (duloksetyna, wenlafaksyna) lub trójpierścieniowe leki przeciwdepresyjne (amitryptylina)"
    ],
    correct: 4,
    explanation: "Neuralgia popółpaścowa z piekącym/strzelającym bólem i allodynią (bólem wywołanym bodźcem niebolesnym) to modelowy przykład bólu neuropatycznego. Klasyczne analgetyki nieopioidowe (NLPZ, paracetamol) są w nim nieskuteczne. Lekami I linii (wg IASP/EFNS) są koanalgetyki modulujące kanały wapniowe α₂δ (pregabalina, gabapentyna) oraz wzmacniające zstępujące szlaki hamujące ból (SNRI: duloksetyna, wenlafaksyna; TLPD: amitryptylina), a miejscowo plastry z 5% lidokainą."
  },
  {
    id: 31,
    category: "V",
    question: "U pacjenta po rozległej operacji ortopedycznej wdrożono dożylną analgezję kontrolowaną przez pacjenta (PCA) z morfiną. Który element programowania i użytkowania pompy PCA stanowi kluczowe zabezpieczenie chroniące chorego przed przedawkowaniem opioidu i depresją oddechową?",
    options: [
      "Czas blokady (lockout interval, np. 5–10 min) po każdym podanym bolusie oraz zasada, że przycisk może naciskać wyłącznie sam pacjent (gdyż narastająca sedacja wyprzedza depresję oddechową i uniemożliwia mu podanie kolejnej dawki)",
      "Naciskanie przycisku regularnie co 5 minut przez członka rodziny, gdy pacjent śpi, aby ból nie wybudził chorego",
      "Ustawienie wysokiego ciągłego wlewu podstawowego morfiny (5 mg/h) u każdego pacjenta wcześniej nieleczonego opioidami przy braku czasu blokady",
      "Dodanie naloksonu w stosunku 1:1 do strzykawki z morfiną w pompie PCA",
      "Zablokowanie możliwości podania kolejnej dawki na 12 godzin po pojedynczym bolusie 1 mg morfiny"
    ],
    correct: 0,
    explanation: "Bezpieczeństwo PCA opiera się na dwóch filarach: 1) czasie blokady (lockout interval, zwykle 5–10 min), który nie pozwala podać kolejnego bolusa, zanim poprzedni nie osiągnie efektu szczytowego w mózgu; 2) ujemnym sprzężeniu zwrotnym – senność pojawia się przy niższym stężeniu opioidu niż bezdech, więc podsypiający pacjent przestaje naciskać przycisk. Naciskanie przycisku przez rodzinę lub personel („PCA by proxy”) omija ten bezpiecznik i prowadzi do ciężkiej depresji oddechowej!"
  },

  // ================= DZIAŁ VI (32-37) =================
  {
    id: 32,
    category: "VI",
    question: "Podczas zaawansowanych zabiegów resuscytacyjnych (ALS) u dorosłego pacjenta z opornym migotaniem komór (VF) wykonano już trzy nieskuteczne defibrylacje i wznowiono uciśnięcia klatki piersiowej. Zgodnie z wytycznymi ERC, jakie leki i w jakich dawkach należy podać na tym etapie (po 3. defibrylacji)?",
    options: [
      "Wyłącznie amiodaron 150 mg i.v., natomiast pierwszą dawkę adrenaliny dopiero po 5. defibrylacji",
      "Adrenalinę 1 mg i.v./i.o. oraz amiodaron 300 mg i.v./i.o. (a w razie utrzymywania się VF po 5. defibrylacji: kolejną dawkę adrenaliny 1 mg i amiodaronu 150 mg)",
      "Adrenalinę 3 mg i.v. w jednorazowym bolusie oraz atropinę 3 mg i.v.",
      "Wodorowęglan sodu 100 ml i.v. oraz siarczan magnezu 2 g i.v. zamiast adrenaliny",
      "Adrenalinę należało podać przed 1. defibrylacją, a po 3. defibrylacji podaje się wyłącznie adenozynę 6 mg i.v."
    ],
    correct: 1,
    explanation: "W rytmach DO DEFIBRYLACJI (VF/pVT) adrenalinę 1 mg i.v./i.o. oraz amiodaron 300 mg i.v./i.o. podaje się po 3. nieskutecznej defibrylacji. Następnie adrenalinę 1 mg powtarza się co 3–5 min (co drugą pętlę, czyli po 5., 7. defibrylacji...), a drugą (i ostatnią) dawkę amiodaronu 150 mg podaje się po 5. nieskutecznej defibrylacji. Z kolei w rytmach NIE DO DEFIBRYLACJI (asystolia/PEA) adrenalinę 1 mg podaje się NATYCHMIAST po uzyskaniu dostępu, bez podawania amiodaronu."
  },
  {
    id: 33,
    category: "VI",
    question: "Podczas resuscytacji pacjenta z czynnością elektryczną bez tętna (PEA) zespół analizuje odwracalne przyczyny NZK według schematu „4H i 4T”. Który z poniższych zestawów zawiera WYŁĄCZNIE klasyczne przyczyny należące do „4H i 4T”?",
    options: [
      "Hipoksja, Hipowolemia, Hipo-/hiperkaliemia (i inne zab. metaboliczne), Hipotermia oraz Tamponada osierdzia, Odma prężna (Tension pneumothorax), Zakrzepica wieńcowa/płucna (Thrombosis), Toksyny",
      "Hipernatremia, Nadciśnienie tętnicze (Hypertension), Hiperlipidemia, Hipotyreoza oraz Tętniak mózgu, Tężec, Tyreotoksykoza, Tachykardia zatokowa",
      "Hipoksja, Hiperglikemia, Hiperurykemia, Hemofilia oraz Tamponada osierdzia, Zapalenie tchawicy, Małopłytkowość, Gruźlica",
      "Hipowolemia, Hipotermia, Hiperbilirubinemia, Hipomagnezemia oraz Guzy mózgu (Tumors), Uraz śledziony, Skręt jądra, Zakrzepica żył powierzchownych",
      "Hipoksja, Hipokalcemia, Hiperwitaminoza, Hiperprolaktynemia oraz Tężyczka, Odma opłucnowa zamknięta nieprężna, Zapalenie trzustki, Toksoplazmoza"
    ],
    correct: 0,
    explanation: "Odwracalne przyczyny zatrzymania krążenia wg ERC to 4H: Hipoksja, Hipowolemia, Hipo-/hiperkaliemia (oraz hipokalcemia, kwasica, hipoglikemia), Hipotermia; oraz 4T: Tamponada osierdzia, Odma prężna (Tension pneumothorax), Zatorowość płucna lub zakrzepica tętnic wieńcowych (Thrombosis), Toksyny (zatrucia)."
  },
  {
    id: 34,
    category: "VI",
    question: "Podczas prowadzenia RKO u zaintubowanego pacjenta wartość EtCO₂ utrzymywała się przez kilka minut na poziomie 16 mmHg. Nagle, w połowie 2-minutowego cyklu uciśnięć klatki piersiowej, EtCO₂ skokowo wzrasta do 44 mmHg. O czym najczęściej świadczy ten objaw?",
    options: [
      "O wysunięciu się rurki intubacyjnej z tchawicy do przełyku",
      "O zmęczeniu osoby wykonującej uciśnięcia klatki piersiowej i spadku ich głębokości",
      "O wystąpieniu odmy prężnej po stronie lewej",
      "O powrocie spontanicznego krążenia (ROSC) i gwałtownym wypłukaniu nagromadzonego CO₂ z tkanek do krążenia płucnego",
      "O wyczerpaniu się pochłaniacza wapna sodowanego w respiratorze transportowym"
    ],
    correct: 3,
    explanation: "Nagły, skokowy wzrost EtCO₂ podczas RKO (często powyżej 35–40 mmHg) jest klasycznym, wczesnym wskaźnikiem powrotu spontanicznego krążenia (ROSC) – gwałtowny wzrost rzutu serca wypłukuje zalegający w niedokrwionych tkankach CO₂ do płuc. (Uwaga: należy kontynuować cykl do najbliższej planowej oceny rytmu/tętna lub przerwać uciski, gdy pacjent daje wyraźne oznaki życia). Zmęczenie ratownika lub wysunięcie rurki powoduje SPADEK EtCO₂."
  },
  {
    id: 35,
    category: "VI",
    question: "59-letni pacjent po pozaszpitalnym zatrzymaniu krążenia w mechanizmie VF odzyskał spontaniczne krążenie (ROSC), ale pozostaje nieprzytomny (GCS 4), jest zaintubowany i przyjęty na OIT. Który zestaw celów terapeutycznych w opiece poresuscytacyjnej jest zgodny z wytycznymi ERC?",
    options: [
      "Utrzymywanie FiO₂ = 1,0 przez 48 h (docelowe SpO₂ 100% i PaO₂ > 300 mmHg), profilaktyczna hiperwentylacja do PaCO₂ 25 mmHg oraz dopuszczenie do gorączki do 39°C",
      "Docelowe SpO₂ 94–98%, normokapnia (PaCO₂ 35–45 mmHg), unikanie hipotensji (MAP ≥ 65 mmHg), kontrola glikemii (7,8–10 mmol/l z unikaniem hipoglikemii) oraz aktywne zapobieganie gorączce (utrzymywanie temperatury ≤ 37,5°C)",
      "Docelowe SpO₂ 84–88%, permisywna hiperkapnia (PaCO₂ 65 mmHg) oraz obniżanie MAP poniżej 50 mmHg w celu ochrony bariery krew–mózg",
      "Ścisła kontrola glikemii w przedziale 2,5–4,0 mmol/l za pomocą dużych dawek insuliny oraz szybkie ogrzewanie do 38,5°C",
      "Natychmiastowa ekstubacja nieprzytomnego chorego w celu uniknięcia zapalenia płuc"
    ],
    correct: 1,
    explanation: "Po ROSC zarówno hipoksemia, jak i hiperoksemia (stres oksydacyjny!) uszkadzają mózg – dlatego celujemy w SpO₂ 94–98%. Zarówno hipokapnia (skurcz naczyń mózgowych i niedokrwienie!), jak i ciężka hiperkapnia (wzrost ICP) są szkodliwe – celujemy w normokapnię (35–45 mmHg). Utrzymujemy MAP ≥ 65 mmHg, glikemię ≤ 10 mmol/l bez hipoglikemii oraz bezwzględnie zapobiegamy gorączce (≤ 37,5°C przez ≥ 72 h)."
  },
  {
    id: 36,
    category: "VI",
    question: "U 31-letniego pacjenta 5 minut po rozpoczęciu dożylnego wlewu antybiotyku pojawia się uogólniona pokrzywka, świszczący oddech, duszność, obrzęk języka oraz spadek ciśnienia tętniczego do 70/35 mmHg. Po przerwaniu wlewu antybiotyku i wezwaniu pomocy, jaki lek, w jakiej dawce i jaką drogą należy podać w PIERWSZEJ kolejności?",
    options: [
      "Hydrokortyzon 200 mg dożylnie, a po 20 minutach klemastynę 2 mg dożylnie",
      "Adrenalinę w dawce 1,0 mg (1:1000) w szybkim nierozcieńczonym bolusie dożylnym",
      "Adrenalinę w dawce 0,15 mg podskórnie w powłoki brzucha",
      "Salbutamol 2 dawki z inhalatora ciśnieniowego oraz wapń dożylnie",
      "Adrenalinę w dawce 0,5 mg (0,5 ml roztworu 1 mg/ml, czyli 1:1000) domięśniowo w przednio-boczną powierzchnię 1/3 środkowej uda"
    ],
    correct: 4,
    explanation: "We wstrząsie anafilaktycznym lekiem ratującym życie pierwszego rzutu jest zawsze ADRENALINA podana DOMIĘŚNIOWO w przednio-boczną powierzchnię uda w dawce 0,5 mg (500 µg = 0,5 ml roztworu 1:1000) u dorosłego (powtarzana co 5 min w razie braku poprawy + szybki bolus krystaloidów i tlen). Podanie podskórne wchłania się zbyt wolno z obkurczonej skóry, podanie 1 mg i.v. u pacjenta z zachowanym krążeniem grozi śmiertelnym VF, a sterydy i antyhistaminiki działają ze zbyt dużym opóźnieniem."
  },
  {
    id: 37,
    category: "VI",
    question: "U pacjenta z ostrym uszkodzeniem nerek stężenie potasu w surowicy wynosi 7,4 mmol/l, a w zapisie EKG widoczne są wysokie, spiczaste załamki T, zanik załamków P oraz poszerzenie zespołów QRS do 180 ms. Który lek należy podać NATYCHMIAST w pierwszej kolejności i jaki jest jego mechanizm działania?",
    options: [
      "10% chlorek wapnia (10 ml i.v.) lub 10% glukonian wapnia (30 ml i.v.) – stabilizuje błonę komórkową kardiomiocytów (chroni przed VF/asystolią w ciągu 1–3 min), choć nie obniża stężenia potasu w surowicy",
      "Wymiennik kationowy doustnie – natychmiast wiąże potas we krwi w ciągu 60 sekund",
      "Furosemid 40 mg i.v. w monoterapii – bezpośrednio blokuje kanały potasowe w mięśniu sercowym",
      "Insulina 10 j.m. i.v. bez glukozy – trwale usuwa potas z ustroju przez płuca",
      "Spironolakton 100 mg i.v. – przyspiesza cewkowe wydalanie potasu"
    ],
    correct: 0,
    explanation: "Obecność zmian w EKG (zwłaszcza poszerzenia QRS!) w ciężkiej hiperkaliemii zwiastuje nieuchronne zatrzymanie krążenia (VF/asystolia). Pierwszym krokiem (działającym w 1–3 min) jest podanie soli WAPNIA i.v. (10 ml 10% CaCl₂ lub 30 ml 10% glukonianu wapnia), które podnoszą potencjał progowy pobudzenia i stabilizują elektrycznie mięsień sercowy, nie zmieniając jednak kaliemii! Od razu w drugim kroku przesuwa się K⁺ do komórek (10 j.m. insuliny + 25 g glukozy i.v. oraz salbutamol 10–20 mg w nebulizacji), a w trzecim eliminuje K⁺ z organizmu (dializa / diuretyki pętlowe / żywice)."
  },

  // ================= DZIAŁ VII (38-43) =================
  {
    id: 38,
    category: "VII",
    question: "U pacjenta we wstrząsie wykonano ocenę hemodynamiczną, stwierdzając: wysoki rzut serca (CO = 8,5 l/min), bardzo niski systemowy opór naczyniowy (SVR = 420 dyn·s·cm⁻⁵), ciepłe powłoki skórne z poszerzonym ciśnieniem tętna (RR 82/36 mmHg) oraz stężenie mleczanów 4,8 mmol/l. Jaki typ wstrząsu odpowiada temu profilowi?",
    options: [
      "Wstrząs hipowolemiczny krwotoczny",
      "Wstrząs kardiogenny w przebiegu zawału ściany przedniej",
      "Wstrząs obturacyjny w przebiegu tamponady osierdzia",
      "Wstrząs dystrybucyjny (np. wczesna, hiperdynamiczna faza wstrząsu septycznego)",
      "Wstrząs obturacyjny w przebiegu masywnej zatorowości płucnej"
    ],
    correct: 3,
    explanation: "Wysoki lub prawidłowy rzut serca (CO) przy drastycznie obniżonym oporze obwodowym (↓↓ SVR – uogólniona wazoplegia i przeciek włośniczkowy) to wizytówka wstrząsu DYSTRYBUCYJNEGO (przede wszystkim wstrząsu septycznego po wstępnym podaniu płynów oraz anafilaktycznego). W pozostałych trzech typach wstrząsu (hipowolemicznym, kardiogennym i obturacyjnym) rzut serca jest pierwotnie NISKI (↓ CO), a naczynia obwodowe są kompensacyjnie obkurczone (↑ SVR, zimna skóra)."
  },
  {
    id: 39,
    category: "VII",
    question: "Jakie zaburzenie gospodarki kwasowo-zasadowej i elektrolitowej jest typowym powikłaniem przetoczenia dużej objętości (np. 4–5 litrów) roztworu 0,9% NaCl podczas resuscytacji płynowej, z powodu którego w wytycznych preferuje się zbilansowane krystaloidy?",
    options: [
      "Zasadowica metaboliczna hipochloremiczna",
      "Hiperchloremiczna kwasica metaboliczna (z prawidłową luką anionową) oraz obkurczenie tętniczki doprowadzającej kłębuszka nerkowego sprzyjające AKI",
      "Kwasica metaboliczna z bardzo wysoką luką anionową (> 35 mmol/l)",
      "Ciężka hiponatremia rozcieńczeniowa (< 115 mmol/l)",
      "Ciężka hiperkalcemia i hipermagnezemia"
    ],
    correct: 1,
    explanation: "0,9% NaCl zawiera aż 154 mmol/l jonów Cl⁻ (w osoczu jest ~100 mmol/l). Masywny wlew 0,9% NaCl prowadzi do hiperchloremii, zmniejszenia różnicy silnych jonów (SID) i wypierania wodorowęglanów, wywołując jatrogenną hiperchloremiczną kwasicę metaboliczną (z prawidłową luką anionową – NAGMA) oraz pogarszając przepływ nerkowy. Zbilansowane krystaloidy (np. Plasmalyte, Optilyte, Sterofundin, Ringer mleczanowy) zawierają fizjologiczne stężenie Cl⁻ i bufory organiczne."
  },
  {
    id: 40,
    category: "VII",
    question: "Zgodnie z obowiązującymi międzynarodowymi kryteriami Sepsis-3, jakie warunki muszą zostać spełnione, aby rozpoznać u dorosłego pacjenta WSTRZĄS SEPTYCZNY?",
    options: [
      "Obecność co najmniej 2 z 4 kryteriów SIRS oraz potwierdzona bakteriemia w posiewie krwi",
      "Sepsa z hipotensją ustępującą całkowicie po podaniu 500 ml krystaloidów i prawidłowymi mleczanami (< 1,0 mmol/l)",
      "Sepsa (zakażenie z ostrym wzrostem SOFA ≥ 2 pkt), w której pomimo adekwatnej resuscytacji płynowej konieczne jest stosowanie wazopresorów dla utrzymania MAP ≥ 65 mmHg ORAZ stężenie mleczanów w surowicy wynosi > 2 mmol/l",
      "Każde zakażenie przebiegające z gorączką > 39°C i leukocytozą > 20 tys./µl",
      "Spadek skurczowego ciśnienia tętniczego poniżej 100 mmHg u pacjenta z zapaleniem płuc bez konieczności podawania katecholamin"
    ],
    correct: 2,
    explanation: "Według definicji Sepsis-3: SEPSA to zagrażająca życiu dysfunkcja narządowa spowodowana rozregulowaną odpowiedzią na zakażenie (wzrost SOFA o ≥ 2 pkt). WSTRZĄS SEPTYCZNY rozpoznaje się, gdy u pacjenta z sepsą – mimo adekwatnej płynoterapii – spełnione są JEDNOCZEŚNIE dwa kryteria: 1) konieczność wlewu wazopresora w celu utrzymania MAP ≥ 65 mmHg ORAZ 2) stężenie mleczanów > 2 mmol/l (18 mg/dl)."
  },
  {
    id: 41,
    category: "VII",
    question: "Na SOR trafia 67-letni pacjent z urosepsą, zaburzeniami świadomości, RR 76/42 mmHg (MAP 53 mmHg) i gorączką 39,2°C. Który zestaw działań prawidłowo opisuje tzw. pakiet 1. godziny (Hour-1 Bundle) według wytycznych Surviving Sepsis Campaign?",
    options: [
      "Wstrzymanie antybiotykoterapii na 24 godziny do czasu uzyskania antybiogramu z posiewów krwi, a w międzyczasie podawanie wyłącznie leków przeciwgorączkowych",
      "Pomiar stężenia mleczanów, pobranie posiewów krwi przed antybiotykiem (bez istotnego opóźniania podaży), dożylne podanie antybiotyku o szerokim spektrum w ciągu 1 godziny, przetoczenie 30 ml/kg zbilansowanych krystaloidów oraz włączenie wazopresora dla uzyskania MAP ≥ 65 mmHg",
      "Podanie koloidów hydroksyetylowanej skrobi (HES) 30 ml/kg, dopaminy w dawce nerkowej oraz antybiotyku doustnego",
      "Natychmiastowe podanie wysokich dawek metyloprednizolonu (1000 mg i.v.) zamiast antybiotyków oraz ograniczenie płynów do 100 ml/dobę",
      "Pobranie posiewów krwi dopiero 6 godzin po podaniu pierwszej dawki meropenemu"
    ],
    correct: 1,
    explanation: "Pakiet 1. godziny w sepsie/wstrząsie septycznym obejmuje 5 filarów: 1) oznaczenie mleczanów, 2) pobranie min. 2 kompletów posiewów krwi PRZED antybiotykiem, 3) podanie szerokospektralnego antybiotyku i.v. w ciągu 1 h, 4) resuscytację płynową zbilansowanymi krystaloidami (30 ml/kg w 3 h przy hipotensji lub mleczanach ≥ 4 mmol/l) oraz 5) włączenie wazopresora (noradrenaliny), jeśli hipotensja utrzymuje się w trakcie lub po płynoterapii, by utrzymać MAP ≥ 65 mmHg. (Roztwory HES i „dawka nerkowa” dopaminy są przeciwwskazane!)."
  },
  {
    id: 42,
    category: "VII",
    question: "Który lek jest wazopresorem PIERWSZEGO WYBORU we wstrząsie septycznym, jaki jest początkowy cel ciśnienia średniego (MAP) oraz jaki lek zaleca się dołączyć jako drugi wazopresor (zamiast nadmiernej eskalacji pierwszego), gdy wysokie dawki nie pozwalają utrzymać docelowego ciśnienia?",
    options: [
      "Dopamina (cel MAP ≥ 85 mmHg), a w drugim rzucie izoprenalina",
      "Adrenalina (cel MAP ≥ 50 mmHg), a w drugim rzucie nitroprusydek sodu",
      "Fenylefryna (cel MAP ≥ 90 mmHg), a w drugim rzucie milrynon",
      "Dobutamina w monoterapii (cel MAP ≥ 65 mmHg), a w drugim rzucie furosemid",
      "Noradrenalina (cel MAP ≥ 65 mmHg), a przy niedostatecznym efekcie dołączenie wazopresyny (w stałym wlewie do 0,03 j./min)"
    ],
    correct: 4,
    explanation: "Zgodnie z wytycznymi Surviving Sepsis Campaign wazopresorem pierwszego wyboru jest NORADRENALINA miareczkowana do początkowego celu MAP ≥ 65 mmHg. Gdy dawki noradrenaliny rosną (np. 0,25–0,5 µg/kg/min), zamiast eskalować ją do poziomów toksycznych, zaleca się dołączenie WAZOPRESYNY (działającej przez niezależny receptor V₁). Jeśli natomiast mimo prawidłowego MAP utrzymuje się hipoperfuzja z niskim rzutem serca (kardiomiopatia septyczna), do noradrenaliny dołącza się dobutaminę."
  },
  {
    id: 43,
    category: "VII",
    question: "U 54-letniego pacjenta leczonego na OIT z powodu ostrego zapalenia trzustki i sepsy (stabilnego hemodynamicznie, bez krwawienia i bez choroby niedokrwiennej serca) stężenie hemoglobiny wynosi 7,8 g/dl. Zgodnie ze strategią restrykcyjną zalecaną w OIT, przy jakim progu Hb wskazane jest przetoczenie koncentratu krwinek czerwonych (KKCz) u tego chorego?",
    options: [
      "Dopiero przy spadku stężenia hemoglobiny < 7,0 g/dl",
      "Natychmiast, ponieważ u każdego pacjenta na OIT należy utrzymywać Hb > 10,0 g/dl",
      "Przy stężeniu hemoglobiny < 9,5 g/dl",
      "Przy stężeniu hemoglobiny < 11,0 g/dl",
      "Dopiero przy spadku stężenia hemoglobiny < 4,0 g/dl"
    ],
    correct: 0,
    explanation: "U większości stabilnych hemodynamicznie pacjentów krytycznie chorych (w tym w sepsie) zaleca się restrykcyjną strategię transfuzji: przetoczenie KKCz dopiero przy Hb < 7,0 g/dl (docelowo 7–9 g/dl). Strategia liberalna (próg 10 g/dl) nie poprawia przeżycia, a zwiększa ryzyko TRALI, TACO i zakażeń. Wyższy próg (Hb < 8–9 g/dl) stosuje się u chorych z ostrym zespołem wieńcowym / aktywnym niedokrwieniem mięśnia sercowego."
  },

  // ================= DZIAŁ VIII (44-50) =================
  {
    id: 44,
    category: "VIII",
    question: "U 39-letniego nieprzytomnego pacjenta z przyspieszonym, głębokim oddechem (oddech Kussmaula) pobrano krew tętniczą i oznaczono: pH = 7,18; PaCO₂ = 24 mmHg; HCO₃⁻ = 9 mmol/l; Na⁺ = 140 mmol/l; Cl⁻ = 101 mmol/l. Jaka jest prawidłowa interpretacja tego wyniku wraz z obliczoną luką anionową (AG)?",
    options: [
      "Kwasica oddechowa częściowo skompensowana metabolicznie; AG = 10 mmol/l (np. zaostrzenie POChP)",
      "Kwasica metaboliczna z prawidłową luką anionową (AG = 10 mmol/l), np. po wlewie 0,9% NaCl lub biegunce",
      "Kwasica metaboliczna ze znacznie podwyższoną luką anionową (AG = 30 mmol/l), częściowo skompensowana oddechowo (np. cukrzycowa kwasica ketonowa, kwasica mleczanowa, mocznica lub zatrucie glikolem etylenowym/metanolem)",
      "Zasadowica oddechowa przewlekła całkowicie skompensowana; AG = 30 mmol/l",
      "Mieszana kwasica oddechowa i zasadowica metaboliczna z prawidłową luką anionową"
    ],
    correct: 2,
    explanation: "Krok po kroku: 1) pH = 7,18 (< 7,35) → kwasica; 2) HCO₃⁻ = 9 mmol/l (< 22) → pierwotna kwasica metaboliczna; 3) PaCO₂ = 24 mmHg (< 35) → hiperwentylacja kompensacyjna (ze wzoru Wintera oczekiwane PaCO₂ = 1,5 × 9 + 8 ± 2 = 21,5 ± 2 mmHg); 4) Luka anionowa AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (101 + 9) = 30 mmol/l (norma 8–12 mmol/l!). Jest to ciężka kwasica metaboliczna z wysoką luką anionową (HAGMA), typowa dla kwasicy ketonowej, mleczanowej, niewydolności nerek i zatruć alkoholami niespożywczymi/salicylanami."
  },
  {
    id: 45,
    category: "VIII",
    question: "Które ze stwierdzeń prawidłowo charakteryzuje ostrą niewydolność oddechową typu II (hiperkapniczną / całkowitą) w odróżnieniu od typu I (hipoksemicznej)?",
    options: [
      "Definiuje się ją jako PaO₂ < 60 mmHg przy obniżonym PaCO₂ (< 35 mmHg), a jej głównym mechanizmem jest wyłącznie pogrubienie bariery dyfuzyjnej",
      "Charakteryzuje się podwyższeniem PaCO₂ > 45 mmHg (często z kwasicą oddechową i hipoksemią), a jej główną przyczyną jest hipowentylacja pęcherzykowa wynikająca z niewydolności „pompy oddechowej” lub depresji ośrodka oddechowego (np. zaostrzenie POChP, przedawkowanie opioidów, choroby nerwowo-mięśniowe)",
      "Występuje wyłącznie w zatorowości płucnej przy pełnej hiperwentylacji pęcherzykowej",
      "W typie II podanie 100% tlenu przez maskę bez rezerwuaru u chorego z POChP szybko obniża PaCO₂ do normy bez potrzeby wspomagania wentylacji",
      "W typie II PaCO₂ wynosi zawsze poniżej 30 mmHg"
    ],
    correct: 1,
    explanation: "Typ I (hipoksemiczna, częściowa: PaO₂ < 60 mmHg, PaCO₂ prawidłowe lub niskie) wynika z uszkodzenia wymiany gazowej w miąższu płuc (V/Q mismatch, przeciek wewnątrzpłucny – np. zapalenie płuc, obrzęk płuc, wczesny ARDS). Typ II (hiperkapniczna, całkowita/wentylacyjna: PaCO₂ > 45 mmHg) wynika z hipowentylacji pęcherzykowej – awarii napędu ośrodkowego (opioidy) lub pompy mięśniowo-szkieletowej i zmęczenia mięśni oddechowych (zaostrzenie POChP, miastenia, GBS)."
  },
  {
    id: 46,
    category: "VIII",
    question: "47-letni pacjent w 2. dobie ciężkiego zapalenia płuc jest wentylowany mechanicznie z PEEP = 10 cmH₂O oraz FiO₂ = 0,80 (80%). W TK klatki piersiowej widoczne są obustronne rozlane zagęszczenia miąższowe, w ECHO serca funkcja skurczowa i ciśnienia napełniania lewej komory są prawidłowe, a w gazometrii krwi tętniczej PaO₂ wynosi 64 mmHg. Jak rozpoznasz i sklasyfikujesz ten stan według definicji berlińskiej ARDS?",
    options: [
      "Łagodny ARDS (PaO₂/FiO₂ = 250 mmHg)",
      "Umiarkowany ARDS (PaO₂/FiO₂ = 160 mmHg)",
      "Kardiogenny obrzęk płuc wykluczający rozpoznanie ARDS",
      "Ciężki ARDS (PaO₂/FiO₂ = 80 mmHg)",
      "Brak podstaw do rozpoznania ARDS, ponieważ PEEP przekracza 5 cmH₂O"
    ],
    correct: 3,
    explanation: "Obliczamy wskaźnik oksygenacji (indeks Horowitza): PaO₂ / FiO₂ = 64 mmHg / 0,80 = 80 mmHg (przy PEEP ≥ 5 cmH₂O, ostrym początku < 7 dni, obustronnych zacienieniach i wykluczeniu niewydolności serca). Wg kryteriów berlińskich: łagodny ARDS to 200 < PaO₂/FiO₂ ≤ 300 mmHg; umiarkowany ARDS to 100 < PaO₂/FiO₂ ≤ 200 mmHg; CIĘŻKI ARDS to PaO₂/FiO₂ ≤ 100 mmHg (80 ≤ 100 → ciężki ARDS)."
  },
  {
    id: 47,
    category: "VIII",
    question: "55-letni mężczyzna o wzroście 175 cm (należna masa ciała PBW = 70 kg) i rzeczywistej masie ciała 130 kg (otyłość olbrzymia) jest wentylowany mechanicznie z powodu ciężkiego ARDS (PaO₂/FiO₂ = 85 mmHg). Który zestaw nastawów i działań odpowiada strategii wentylacji oszczędzającej płuca (lung-protective ventilation)?",
    options: [
      "Objętość oddechowa Vt = 420 ml (6 ml/kg należnej masy ciała PBW), utrzymywanie ciśnienia plateau < 30 cmH₂O (driving pressure < 15 cmH₂O), odpowiedni PEEP oraz wentylacja w ułożeniu na brzuchu (prone position) przez ≥ 12–16 h/dobę",
      "Objętość oddechowa Vt = 1300 ml (10 ml/kg rzeczywistej masy ciała), PEEP = 0 cmH₂O oraz ciśnienie plateau do 50 cmH₂O",
      "Objętość oddechowa Vt = 780 ml (6 ml/kg rzeczywistej masy ciała) w celu koniecznej normalizacji PaCO₂ do 35 mmHg",
      "Stosowanie wysokich objętości oddechowych bez PEEP i unikanie pozycji prone z powodu otyłości",
      "Wentylacja z PEEP = 0 cmH₂O i FiO₂ = 1,0 przy objętości oddechowej 15 ml/kg PBW"
    ],
    correct: 0,
    explanation: "Pułapka egzaminacyjna nr 1 z wentylacji mechanicznej! Płuca człowieka nie rosną wraz z tkanką tłuszczową – objętość oddechową (Vt = 6 ml/kg, zakres 4–8 ml/kg) w ARDS ZAWSZE przelicza się na NALEŻNĄ masę ciała (PBW zależną od wzrostu i płci: 6 × 70 kg = 420 ml), a nigdy na rzeczywistą (130 kg)! Ponadto limituje się ciśnienie plateau < 30 cmH₂O i driving pressure (Pplat − PEEP) < 15 cmH₂O, stosuje PEEP zapobiegający atelektraumie, akceptuje permisywną hiperkapnię oraz w ciężkim/umiarkowanym ARDS (PaO₂/FiO₂ < 150) stosuje pozycję prone ≥ 12–16 h/dobę."
  },
  {
    id: 48,
    category: "VIII",
    question: "U którego z wymienionych pacjentów z ostrą niewydolnością oddechową zastosowanie wentylacji nieinwazyjnej (NIV) przez maskę twarzową jest NAJBARDZIEJ wskazane (zalecenie I klasy o udowodnionej redukcji ryzyka intubacji i zgonu) i nie występują przeciwwskazania?",
    options: [
      "Pacjent po urazie komunikacyjnym z rozległym złamaniem twarzoczaszki, krwawieniem z jamy ustnej i GCS 5",
      "Przytomny, współpracujący pacjent z zaostrzeniem POChP i ostrą kwasicą oddechową (pH = 7,28; PaCO₂ = 68 mmHg)",
      "Pacjent z zatrzymaniem oddechu i głębokim wstrząsem septycznym (RR 55/30 mmHg na wysokich dawkach noradrenaliny)",
      "Nieprzytomny pacjent z obfitymi fusowatymi wymiotami w przebiegu niedrożności jelit",
      "Pacjent z nieodbarczoną odmą prężną po stronie prawej"
    ],
    correct: 1,
    explanation: "Dwa najsilniejsze, sztandarowe wskazania do NIV to: 1) zaostrzenie POChP z ostrą kwasicą oddechową (pH ≤ 7,35, PaCO₂ > 45 mmHg – tryb BiPAP) oraz 2) kardiogenny obrzęk płuc (CPAP/BiPAP). Warunkiem bezpiecznego NIV jest przytomny/współpracujący pacjent z zachowanymi odruchami obronnymi. Głęboka śpiączka bez ochrony dróg oddechowych, uraz twarzoczaszki, wymioty/niedrożność przewodu pokarmowego, wstrząs oraz nieodbarczona odma są przeciwwskazaniami (konieczna intubacja / odbarczenie odmy)."
  },
  {
    id: 49,
    category: "VIII",
    question: "Na OIT przebywa głęboko nieprzytomny pacjent (GCS 3) bez odruchów pniowych po rozległym krwotoku śródmózgowym potwierdzonym w TK głowy. Która z poniższych sytuacji stanowi WYKLUCZENIE uniemożliwiające w danym momencie rozpoczęcie badań klinicznych w procedurze orzekania o śmierci mózgu?",
    options: [
      "Skurczowe ciśnienie tętnicze utrzymywane na poziomie 115 mmHg za pomocą wlewu noradrenaliny",
      "Obecność poliurii wynikającej z moczówki prostej ośrodkowej",
      "Zachowane odruchy rdzeniowe (np. odruch Babińskiego lub potrójne zgięcie kończyny dolnej na bodziec bólowy)",
      "Głęboka hipotermia (temperatura centralna ciała 32,8°C) lub utrzymujące się stężenie terapeutyczne midazolamu i rokuronium we krwi",
      "Wiek pacjenta wynoszący 72 lata"
    ],
    correct: 3,
    explanation: "Przed przystąpieniem do badań klinicznych śmierci mózgu należy bezwzględnie wykluczyć czynniki odwracalnie znoszące reaktywność pnia mózgu: hipotermię (wymagana temp. centralna > 35°C!), działanie leków sedacyjnych/narkotycznych/zwiotczających mięśnie i zatruć, ciężkie zaburzenia metaboliczne/endokrynologiczne oraz wstrząs. Uwaga na klasyczną pułapkę LEK: zachowane odruchy RDZENIOWE (np. objaw Łazarza, odruch Babińskiego) oraz moczówka prosta czy wlew katecholamin utrzymujący prawidłowe MAP NIE wykluczają śmierci mózgu!"
  },
  {
    id: 50,
    category: "VIII",
    question: "Podczas diagnostyki śmierci mózgu po 10-minutowej preoksygenacji 100% tlenem uzyskano w wyjściowej gazometrii krwi tętniczej wartość PaCO₂ = 42 mmHg, po czym odłączono pacjenta od respiratora (z insuflacją O₂ do tchawicy). Zgodnie z obowiązującym w Polsce Obwieszczeniem Ministra Zdrowia, jaki wynik kontrolnej gazometrii krwi tętniczej (przy całkowitym braku ruchów oddechowych) potwierdza dodatni wynik próby bezdechu?",
    options: [
      "Spadek SpO₂ poniżej 80% niezależnie od wartości PaCO₂",
      "Wzrost PaCO₂ powyżej 46 mmHg (przyrost o 4 mmHg względem wartości wyjściowej)",
      "Osiągnięcie PaCO₂ ≥ 60 mmHg ORAZ jednoczesny przyrost PaCO₂ o co najmniej 20 mmHg powyżej wartości wyjściowej (czyli u tego pacjenta ≥ 62 mmHg)",
      "Spadek PaCO₂ poniżej 30 mmHg po 10 minutach bezdechu",
      "Utrzymanie niezmienionego PaCO₂ = 42 mmHg przez 15 minut"
    ],
    correct: 2,
    explanation: "Zgodnie z polskimi kryteriami (Obwieszczenie MZ ws. sposobu i kryteriów stwierdzenia trwałego nieodwracalnego ustania czynności mózgu) próba bezdechu potwierdza brak reaktywności ośrodka oddechowego wyłącznie wtedy, gdy przy braku jakichkolwiek ruchów oddechowych spełnione są JEDNOCZEŚNIE dwa warunki gazometryczne we krwi tętniczej: 1) PaCO₂ ≥ 60 mmHg (8,0 kPa) ORAZ 2) wzrost PaCO₂ o co najmniej 20 mmHg (2,7 kPa) względem wartości wyjściowej (u naszego pacjenta 42 + 20 = min. 62 mmHg)!"
  }
];

