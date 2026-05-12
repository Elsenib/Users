const testSets = [
  {
    title: "Test 1",
    questions: [
      q("let ne ucundur?", ["Deyeri sonradan deyise bilen variable yaratmaq ucun", "HTML elementi yaratmaq ucun", "CSS rengini deyismek ucun", "Servere sorgu gondermek ucun"], 0),
      q("const ne ucundur?", ["Sabit, yeniden teyin olunmamali variable yaratmaq ucun", "Loop yaratmaq ucun", "Formu dayandirmaq ucun", "Array siralamaq ucun"], 0),
      q("String hansi deyer tipidir?", ["Metn", "Reqem", "True/false", "Bos deyer"], 0),
      q("Number hansi halda istifade olunur?", ["Riyazi hesablamalarda", "HTML secmekde", "Event yaratmaqda", "CSS class silmekde"], 0),
      q("Boolean hansi deyerleri ala bilir?", ["true ve false", "0 ve 1 ancaq", "string ve number", "null ve undefined"], 0),
      q("typeof ne edir?", ["Deyerin tipini qaytarir", "Deyeri silir", "Element yaradir", "Array-i filterleyir"], 0),
      q("% operatoru ne qaytarir?", ["Bolmeden qaligi", "Hasili", "Quvveti", "String uzunlugunu"], 0),
      q("=== neyi yoxlayir?", ["Hem deyer, hem tip beraberliyini", "Yalniz deyer beraberliyini", "Yalniz boyuk olmani", "Deyeri variable-a yazmani"], 0),
      q("&& operatoru ne vaxt true qaytarir?", ["Butun sertler dogru olanda", "Bir sert dogru olanda", "Hecler dogru olmayanda", "Deyer bos olanda"], 0),
      q("if ne ucundur?", ["Sert dogrudursa kod isletmek ucun", "Array yaratmaq ucun", "Metni boyutmek ucun", "Server cavabi almaq ucun"], 0),
      q("else ne vaxt isleyir?", ["if serti dogru olmayanda", "Her zaman", "Loop bitende", "Funksiya return edende"], 0),
      q("function ne ucundur?", ["Tekrar istifade olunan kod bloku yaratmaq ucun", "HTML fayli qosmaq ucun", "CSS yazmaq ucun", "Browser acmaq ucun"], 0),
      q("return ne edir?", ["Funksiyadan netice qaytarir", "Loop-u saxlayir", "Elementi silir", "String-i array edir"], 0),
      q("Array nedir?", ["Bir nece deyeri siyahi kimi saxlayan struktur", "Tek metn deyeri", "HTML elementi", "CSS qaydasi"], 0),
      q("push() ne edir?", ["Array-in sonuna element elave edir", "Ilk elementi silir", "Array-i string edir", "Elementi DOM-dan silir"], 0),
      q("for loop ne ucundur?", ["Tekrarlanan emeliyyatlari aparmaq ucun", "Object yaratmaq ucun", "Metni trim etmek ucun", "API sorgusu ucun"], 0),
      q("Object datani ne formada saxlayir?", ["Key-value formasinda", "Yalniz index formasinda", "Yalniz string kimi", "Yalniz boolean kimi"], 0),
      q("querySelector() ne edir?", ["CSS selector ile ilk elementi tapir", "Element yaradir", "Array siralayir", "LocalStorage temizleyir"], 0),
      q("addEventListener() ne ucundur?", ["Event bas verende funksiya isletmek ucun", "Variable yaratmaq ucun", "Reqem yuvarlaq etmek ucun", "JSON parse etmek ucun"], 0),
      q("fetch() ne ucundur?", ["Servere sorgu gondermek ucun", "Metni boyuk herfe cevirmek ucun", "Loop yaratmaq ucun", "Class elave etmek ucun"], 0)
    ]
  },
  {
    title: "Test 2",
    questions: [
      q("undefined ne demekdir?", ["Variable yaradilib, amma deyer verilmeyib", "Deyer bilerek bosdur", "Deyer her zaman 0-dir", "Deyer array-dir"], 0),
      q("null ne demekdir?", ["Bilerek bos deyer", "Teyin olunmamis deyer", "True deyer", "Reqem tipi"], 0),
      q("Template literal hansi simvolla yazilir?", ["Backtick", "Tek dirnaq", "Kvadrat moterize", "Slash"], 0),
      q("+ operatoru stringlerde ne edir?", ["Metnleri birlesdirir", "Metni silir", "Metni array edir", "Metni boolean edir"], 0),
      q("! operatoru ne edir?", ["Boolean deyeri tersine cevirir", "Toplama aparir", "Array yaradir", "Element secir"], 0),
      q("|| operatoru ne vaxt true qaytarir?", ["Sertlerden en azi biri dogrudursa", "Butun sertler dogrudursa", "Hecler dogru deyilse", "Deyer number-dirse"], 0),
      q("switch ne ucundur?", ["Bir deyeri coxlu ehtimalla yoxlamaq ucun", "Funksiya yaratmaq ucun", "String temizlemek ucun", "DOM elementi silmek ucun"], 0),
      q("falsy deyer hansidir?", ["0", "5", "\"Salam\"", "[]"], 0),
      q("parameter nedir?", ["Funksiyanin qebul etdiyi deyer adi", "Funksiyaya gonderilen real deyer", "Array-in son elementi", "Object-in metodu"], 0),
      q("argument nedir?", ["Funksiya cagirilanda gonderilen real deyer", "Funksiyanin adi", "Loop serti", "CSS selector"], 0),
      q("length array-de neyi qaytarir?", ["Element sayini", "Son elementi", "Ilk elementi", "Array tipini"], 0),
      q("pop() ne edir?", ["Array-in son elementini silir", "Sona element elave edir", "Array-i filterleyir", "HTML yaradir"], 0),
      q("while loop ne vaxt isleyir?", ["Sert true olduqca", "Sert false olduqca", "Yalniz bir defe", "Yalniz array varsa"], 0),
      q("break ne edir?", ["Loop-u dayandirir", "Novbeti tekrara kecir", "Array yaradir", "String bolur"], 0),
      q("dot notation hansidir?", ["user.name", "user[\"name\"]", "user-name", "user/name"], 0),
      q("trim() ne edir?", ["Metnin evvel ve son bosluqlarini silir", "Metni boyudur", "Reqemi yuvarlaq edir", "Array yaradir"], 0),
      q("document neyi temsil edir?", ["HTML sehifesini", "CSS faylini", "Serveri", "LocalStorage key-ini"], 0),
      q("textContent ne ucundur?", ["Elementin metnini oxumaq/deyismek ucun", "Elementi silmek ucun", "API sorgusu ucun", "Array yaratmaq ucun"], 0),
      q("preventDefault() ne edir?", ["Default browser davranisini dayandirir", "Event yaradir", "Array siralayir", "Reqem cevirir"], 0),
      q("JSON.stringify() ne edir?", ["JS datani JSON metnine cevirir", "JSON metnini object edir", "DOM elementi tapir", "Promise yaradir"], 0)
    ]
  },
  {
    title: "Test 3",
    questions: [
      q("var niye yeni kodlarda az secilir?", ["Scope davranisi qarisiq oldugu ucun", "String saxlamadigi ucun", "Number saxlamadigi ucun", "Browser tanimadigi ucun"], 0),
      q("`Salam ${name}` yazilisi ne adlanir?", ["Template literal", "Switch", "Callback", "JSON"], 0),
      q("** operatoru ne edir?", ["Quvvete yukseldir", "Qaliq qaytarir", "Beraberlik yoxlayir", "Metn birlesdirir"], 0),
      q("+= ne edir?", ["Movcud deyeri artirib yeniden yazir", "Deyeri silir", "Sert yoxlayir", "DOM secir"], 0),
      q("ternary operator ne ucundur?", ["Sade if/else-i qisa yazmaq ucun", "Array yaratmaq ucun", "API sorgusu ucun", "Style vermek ucun"], 0),
      q("truthy deyer ne demekdir?", ["Sert icinde true kimi davranan deyer", "Mutleq true sozudur", "Bos stringdir", "Undefined-dir"], 0),
      q("arrow function formasi hansidir?", ["() => {}", "function = {}", "if => else", "for => of"], 0),
      q("default parameter ne ucundur?", ["Argument gelmese standart deyer vermek ucun", "Loop-u dayandirmaq ucun", "Array-i silmek ucun", "Class elave etmek ucun"], 0),
      q("unshift() ne edir?", ["Array-in evveline element elave edir", "Array-in sonuna elave edir", "Son elementi silir", "Array-i siralayir"], 0),
      q("shift() ne edir?", ["Array-in ilk elementini silir", "Array-in son elementini silir", "Sona element elave edir", "Object yaradir"], 0),
      q("continue ne edir?", ["Cari addimi kecib novbeti tekrara gedir", "Loop-u tamamile saxlayir", "Funksiyani qaytarir", "Eventi dayandirir"], 0),
      q("nested object ne demekdir?", ["Object icinde object", "Array icinde string", "String icinde number", "CSS icinde HTML"], 0),
      q("toLowerCase() ne edir?", ["Metni kicik herflere cevirir", "Metni boyuk herflere cevirir", "Bosluqlari silir", "Reqemi yuvarlaq edir"], 0),
      q("parseInt() ne edir?", ["String-i tam edede cevirmeye calisir", "Reqemi string edir", "String-i array edir", "Object yaradir"], 0),
      q("querySelectorAll() ne qaytarir?", ["Uyğun butun elementleri siyahi kimi", "Yalniz ilk elementi", "Yalniz body-ni", "LocalStorage datani"], 0),
      q("classList ne ucundur?", ["Elementin class-larini idare etmek ucun", "Array elementlerini silmek ucun", "API sorgusu ucun", "Number cevrilmesi ucun"], 0),
      q("createElement() ne edir?", ["Yeni HTML elementi yaradir", "Elementi silir", "JSON yaradir", "Loop basladir"], 0),
      q("filter() ne edir?", ["Serte uygun elementlerden yeni array yaradir", "Her elementi cevirir", "Tek netice hesablayir", "Ilk elementi silir"], 0),
      q("localStorage ne ucundur?", ["Browser-de data saxlamaq ucun", "Server yaratmaq ucun", "CSS yazmaq ucun", "Function cagirmaq ucun"], 0),
      q("async funksiya ne qaytarir?", ["Promise", "HTML", "CSS", "Number her zaman"], 0)
    ]
  },
  {
    title: "Test 4",
    questions: [
      q("camelCase yazilisi hansidir?", ["userName", "user-name", "User Name", "user_name!"], 0),
      q("Boolean variable adi ucun daha oxunaqli olan hansidir?", ["isStudent", "studentText", "numberStudent", "studentString"], 0),
      q("/ operatoru ne edir?", ["Bolme", "Vurma", "Qaliq", "Beraberlik"], 0),
      q("!== neyi yoxlayir?", ["Sert beraber deyil", "Deyer menimsetme", "Boyukdur", "Kicikdir"], 0),
      q("else if ne ucundur?", ["Birinci sert dogru deyilse basqa sert yoxlamaq ucun", "Loop yaratmaq ucun", "Array sonuna elave etmek ucun", "DOM elementi secmek ucun"], 0),
      q("local scope harada elcatandir?", ["Sadece funksiya/blok icinde", "Butun faylda", "Butun browser-de", "Yalniz CSS-de"], 0),
      q("includes() ne edir?", ["Array-de deyerin olub-olmadigini yoxlayir", "Array-i silir", "Metni boyudur", "Reqemi yuvarlaq edir"], 0),
      q("slice() array-de ne edir?", ["Hisse kopyalayir, originali deyisdirmir", "Originali mutleq silir", "Sona element elave edir", "Array-i number edir"], 0),
      q("for...of ne ucundur?", ["Array elementlerini bir-bir oxumaq ucun", "Object key silmek ucun", "Form submit ucun", "API endpoint ucun"], 0),
      q("method nedir?", ["Object ve ya data tipi uzerinde istifade olunan funksiya", "Yalniz number", "Yalniz HTML tag", "Yalniz CSS class"], 0),
      q("toUpperCase() ne edir?", ["Metni boyuk herflere cevirir", "Metni kicik herflere cevirir", "Bosluqlari silir", "JSON edir"], 0),
      q("Math.random() ne qaytarir?", ["0 ile 1 arasinda tesadufi reqem", "Her zaman 10", "String", "Boolean"], 0),
      q("innerHTML ne ucundur?", ["Elementin icindeki HTML-i oxumaq/deyismek ucun", "Yalniz metn oxumaq ucun", "Loop yaratmaq ucun", "Fetch etmek ucun"], 0),
      q("style property ne ucundur?", ["Elemente inline CSS vermek ucun", "Array siralamaq ucun", "Promise yaratmaq ucun", "Object kopyalamaq ucun"], 0),
      q("submit event harda bas verir?", ["Form gonderilende", "Mouse hereket edende", "Sehife baglananda", "Array yarananda"], 0),
      q("append() ne edir?", ["Elementi basqa elementin sonuna elave edir", "Evvele elave edir", "Elementi silir", "Attribute oxuyur"], 0),
      q("map() ne edir?", ["Her elementi cevirib yeni array qaytarir", "Serte uygunlari secir", "Tek netice qaytarir", "Array-i localStorage-a yazir"], 0),
      q("JSON.parse() ne edir?", ["JSON metnini JS dataya cevirir", "JS datani string edir", "Event yaradir", "Reqem yuvarlaq edir"], 0),
      q("Promise reject ne demekdir?", ["Xeta neticesi", "Ugurlu netice", "Loop dayandi", "DOM tapildi"], 0),
      q("response.json() ne edir?", ["JSON cavabini JS dataya cevirir", "Cavabi CSS edir", "Cavabi silir", "Endpoint yaradir"], 0)
    ]
  },
  {
    title: "Test 5",
    questions: [
      q("script tag-i ne ucundur?", ["JS faylini HTML-e qosmaq ucun", "CSS reng vermek ucun", "Array yaratmaq ucun", "API endpoint yaratmaq ucun"], 0),
      q("Console-da yoxlama ucun en cox hansi istifade olunur?", ["console.log()", "querySelector()", "fetch()", "setItem()"], 0),
      q("Number('25') neticesi ne olar?", ["25 number", "'25' string", "false", "undefined"], 0),
      q("-- operatoru ne edir?", ["Deyeri 1 azaldir", "Deyeri 1 artirir", "Deyeri ikiye vurur", "Deyeri silir"], 0),
      q("if serti false olsa ve else varsa ne bas verir?", ["else bloku isleyir", "if yenÉ™ isleyir", "Loop dayanir", "Function silinir"], 0),
      q("function declaration hansidir?", ["function greet() {}", "const greet = 5", "if greet {}", "greet: function"], 0),
      q("Array index-i haradan baslayir?", ["0", "1", "-1", "10"], 0),
      q("splice() ne ucundur?", ["Array-in ozunu deyisdirerek silmek/elave etmek/evezlemek ucun", "Array-i kopyalamaq ucun", "String boyutmek ucun", "DOM secmek ucun"], 0),
      q("do while ferqi nedir?", ["Kod en azi bir defe isleyir", "Hecler islemir", "Yalniz object ucundur", "Yalniz API ucundur"], 0),
      q("bracket notation hansidir?", ["user['name']", "user.name", "user-name", "user/name"], 0),
      q("replace() ne edir?", ["String icinde hisseni evez edir", "Array elementi silir", "Reqem yuvarlaq edir", "Event dayandirir"], 0),
      q("split() ne edir?", ["String-i array-e cevirir", "Array-i string edir", "Reqemi boolean edir", "HTML yaradir"], 0),
      q("getElementById() ne ile element tapir?", ["id", "class", "tag siyahisi", "data tipi"], 0),
      q("innerText ne oxuyur?", ["Sehifede gorunen metni", "Butun HTML-i", "Array uzunlugunu", "API cavabini"], 0),
      q("input event ne vaxt isleyir?", ["Input-a yazildiqca", "Form silinende", "Sehife acilanda", "Array dolanda"], 0),
      q("dataset ne ucundur?", ["data- attribute-lari oxumaq ucun", "JSON parse etmek ucun", "Loop yaratmaq ucun", "CSS fayli qosmaq ucun"], 0),
      q("find() ne qaytarir?", ["Serte uygun ilk elementi", "Butun uygun elementleri", "Element sayini", "Son elementi silir"], 0),
      q("clear() localStorage-da ne edir?", ["Butun datani silir", "Bir key silir", "Data saxlayir", "Data oxuyur"], 0),
      q("await harada istifade olunur?", ["async funksiya icinde", "CSS faylinda", "HTML tag icinde", "Yalniz for loop-da"], 0),
      q("error state ne ucundur?", ["Sorgu alinmayanda mesaj gostermek ucun", "Data gelene qeder loader ucun", "Data bos olanda gizletmek ucun", "Array siralamaq ucun"], 0)
    ]
  },
  {
    title: "Test 6",
    questions: [
      q("JavaScript sehifede esas ne rolu oynayir?", ["Hereket ve interaktivlik verir", "Yalniz sekil saxlayir", "Yalniz font secir", "Yalniz server qurur"], 0),
      q("DevTools ne ucundur?", ["Kod neticesini ve errorlari yoxlamaq ucun", "Fayl adi deyismek ucun", "Internet suretini artirmaq ucun", "HTML-i silmek ucun"], 0),
      q("const ile yaradilan variable yeniden teyin oluna biler?", ["Xeyr", "Beli", "Yalniz string olsa", "Yalniz loop icinde"], 0),
      q("parseFloat() ne edir?", ["String-i ondalikli reqeme cevirmeye calisir", "String-i tam edede cevirir", "Reqemi string edir", "Boolean qaytarir"], 0),
      q("Math.floor() ne edir?", ["Asagi tam edede yuvarlaq edir", "Yuxari yuvarlaq edir", "En yaxin tam edede cevirir", "Random verir"], 0),
      q("Math.ceil() ne edir?", ["Yuxari tam edede yuvarlaq edir", "Asagi yuvarlaq edir", "Bosluq silir", "Metn bolur"], 0),
      q("Object property ne demekdir?", ["Object icindeki melumat adi", "Array-in index-i", "CSS selector", "Event tipi"], 0),
      q("Object method ne demekdir?", ["Object icindeki funksiya", "Object icindeki string", "Array uzunlugu", "HTML tag"], 0),
      q("destructuring ne ucundur?", ["Object/array-den deyerleri qisa goturmek ucun", "Element yaratmaq ucun", "Promise tutmaq ucun", "CSS vermek ucun"], 0),
      q("prepend() ne edir?", ["Elementi evvele elave edir", "Elementi sona elave edir", "Elementi silir", "Attribute silir"], 0),
      q("remove() ne edir?", ["Elementi sehifeden silir", "Element yaradir", "Sona elave edir", "JSON edir"], 0),
      q("setAttribute() ne ucundur?", ["Elemente attribute vermek ucun", "Attribute oxumaq ucun", "Array siralamaq ucun", "Promise yaratmaq ucun"], 0),
      q("getAttribute() ne ucundur?", ["Attribute deyerini oxumaq ucun", "Attribute vermek ucun", "Loop dayandirmaq ucun", "Fetch etmek ucun"], 0),
      q("forEach() ne qaytarir?", ["Yeni array qaytarmir", "Hemise yeni array qaytarir", "Promise qaytarir", "Object qaytarir"], 0),
      q("reduce() ne ucundur?", ["Array-den tek netice hesablamak ucun", "Elementleri filterlemek ucun", "DOM secmek ucun", "String temizlemek ucun"], 0),
      q("sort() ne ucundur?", ["Array elementlerini siralamaq ucun", "LocalStorage temizlemek ucun", "Event yaratmaq ucun", "HTML yazmaq ucun"], 0),
      q("setItem() ne edir?", ["localStorage-a data yazir", "Data oxuyur", "Data silir", "Butun datani temizleyir"], 0),
      q("getItem() ne edir?", ["localStorage-dan data oxuyur", "Data yazir", "Butun datani silir", "Promise qaytarir"], 0),
      q("then() ne vaxt isleyir?", ["Promise ugurlu olanda", "Promise xeta verende", "Loop bitende", "DOM tapilmayanda"], 0),
      q("loading state ne ucundur?", ["Data gelene qeder yuklenme halini gostermek ucun", "Xeta gostermek ucun", "Data silmek ucun", "Event yaratmaq ucun"], 0)
    ]
  },
  {
    title: "Test 7",
    questions: [
      q("HTML ne ucundur?", ["Sehifenin strukturunu yaratmaq ucun", "Interaktivlik ucun", "Data saxlamaq ucun", "API sorgusu ucun"], 0),
      q("CSS ne ucundur?", ["Sehifenin gorunusunu idare etmek ucun", "Sert yazmaq ucun", "Function yaratmaq ucun", "JSON parse etmek ucun"], 0),
      q("let ve const arasinda esas ferq nedir?", ["let deyise biler, const yeniden teyin olunmur", "const deyise biler, let yox", "Ikisi eynidir", "let yalniz string ucundur"], 0),
      q("NaN neyi bildirir?", ["Not a Number", "New Array Name", "No Active Node", "Null And Number"], 0),
      q("<= operatoru neyi yoxlayir?", ["Kicik ve ya beraber", "Boyuk ve ya beraber", "Sert beraber", "Deyer menimsetme"], 0),
      q(">= operatoru neyi yoxlayir?", ["Boyuk ve ya beraber", "Kicik ve ya beraber", "Beraber deyil", "Toplama"], 0),
      q("global scope variable harada gorunur?", ["Butun faylda", "Yalniz funksiya icinde", "Yalniz if icinde", "Yalniz CSS-de"], 0),
      q("indexOf() ne edir?", ["Deyerin array-de indexini qaytarir", "Array uzunlugunu qaytarir", "Element silir", "Object yaradir"], 0),
      q("Array-de ilk elementin index-i hansidir?", ["0", "1", "2", "-1"], 0),
      q("for loop-un tipik hisseleri hansilardir?", ["Baslangic, sert, artim", "HTML, CSS, JS", "Key, value, method", "Try, catch, finally"], 0),
      q("toFixed(2) ne verir?", ["2 ondalik reqemli string", "2 elementli array", "2 defe loop", "2-ci index"], 0),
      q("Number() ne ucundur?", ["Deyeri number tipine cevirmek ucun", "Deyeri string etmek ucun", "DOM elementi tapmaq ucun", "Event yaratmaq ucun"], 0),
      q("DOM ne demekdir?", ["HTML-in JS terefinden idare olunan obyekt modeli", "CSS-in rengi", "Serverin endpoint-i", "Array method-u"], 0),
      q("change event hansi elementlerde cox olur?", ["input/select/checkbox", "script tag", "style tag", "meta tag"], 0),
      q("event.target neyi gosterir?", ["Event-in bas verdiyi elementi", "Butun sehifeni", "LocalStorage key-ini", "Array uzunlugunu"], 0),
      q("some() ne yoxlayir?", ["En azi bir element serti odeyirmi", "Hamisi serti odeyirmi", "Tek netice hesablayir", "Elementleri siralayir"], 0),
      q("every() ne yoxlayir?", ["Butun elementler serti odeyirmi", "En azi biri serti odeyirmi", "Ilk elementi tapir", "Array-i string edir"], 0),
      q("removeItem() ne edir?", ["localStorage-dan verilen key-i silir", "Butun datani silir", "Data yazir", "Data parse edir"], 0),
      q("catch() ne vaxt isleyir?", ["Promise xeta verende", "Promise ugurlu olanda", "Loop baslayanda", "HTML yuklenende"], 0),
      q("empty state ne ucundur?", ["Data yoxdur halini gostermek ucun", "Xeta halini gizletmek ucun", "Data gelene qeder spinner ucun", "Reqem toplamaq ucun"], 0)
    ]
  },
  {
    title: "Test 8",
    questions: [
      q("Comment ne ucundur?", ["Kod icinde qeyd yazmaq ucun", "Kod isletmek ucun", "Array yaratmaq ucun", "API sorgusu ucun"], 0),
      q("Tek setirlik comment hansidir?", ["// comment", "/* comment */", "<!-- comment -->", "# comment"], 0),
      q("String ucun duzgun numune hansidir?", ["\"Salam\"", "25", "true", "undefined"], 0),
      q("Boolean ucun duzgun numune hansidir?", ["false", "\"false\"", "25", "null"], 0),
      q("= operatoru ne edir?", ["Deyer menimsetme", "Beraberlik yoxlama", "Qaliq hesablama", "Sert beraber deyil"], 0),
      q("if/else neyi idare edir?", ["Sertden asili kod axinini", "Array uzunlugunu", "HTML fayl yolunu", "CSS importunu"], 0),
      q("return olmayan funksiya default ne qaytarir?", ["undefined", "null", "false", "0"], 0),
      q("Array elementine ne ile cixilir?", ["Index ile", "Yalniz class ile", "Yalniz id ile", "Endpoint ile"], 0),
      q("Loop-da i++ ne demekdir?", ["i-ni 1 artir", "i-ni 1 azaldir", "i-ni 2 bolur", "i-ni silir"], 0),
      q("Object value ne demekdir?", ["Property-nin saxladigi deyer", "Property adi", "Array index-i", "Event novu"], 0),
      q("String slice() ne edir?", ["Metnin bir hissesini qaytarir", "Bosluqlari silir", "Metni boyudur", "Reqemi yuvarlaq edir"], 0),
      q("Math.round() ne edir?", ["En yaxin tam edede yuvarlaq edir", "Asagi yuvarlaq edir", "Yuxari yuvarlaq edir", "Random qaytarir"], 0),
      q("querySelector('#title') neyi axtarir?", ["id-si title olan elementi", "class-i title olan elementi", "title tagini", "Butun title-lari"], 0),
      q("classList.add() ne edir?", ["Class elave edir", "Class silir", "Class toggle edir", "Style silir"], 0),
      q("click event ne vaxt isleyir?", ["Element kliklenende", "Input yazilanda", "Form gonderilende", "Data parse olanda"], 0),
      q("createElement('p') ne yaradacaq?", ["p elementi", "p class-i", "p id-si", "p array-i"], 0),
      q("map() original array-i mutleq deyisirmi?", ["Xeyr, yeni array qaytarir", "Beli, hemise deyisir", "Yalniz number varsa", "Yalniz string varsa"], 0),
      q("JSON ne ucundur?", ["Data oturmek/saxlamaq ucun metn formati", "CSS framework", "HTML tag", "Loop novu"], 0),
      q("finally() ne vaxt isleyir?", ["Promise ugurlu ve ya xetali olsa da", "Yalniz ugurlu olanda", "Yalniz xeta olanda", "Yalniz fetch yoxdursa"], 0),
      q("endpoint ne demekdir?", ["API sorgusu ucun konkret URL", "HTML elementi", "CSS property", "Array method-u"], 0)
    ]
  },
  {
    title: "Test 9",
    questions: [
      q("Variable niye lazimdir?", ["Melumati yadda saxlamaq ucun", "Fayl silmek ucun", "CSS reset ucun", "Browser baglamaq ucun"], 0),
      q("const ile object yaradilsa property deyise biler?", ["Beli, amma variable yeniden teyin olunmur", "Xeyr, hec ne deyise bilmez", "Yalniz string olsa", "Yalniz browser icaze verse"], 0),
      q("null ve undefined ferqi nedir?", ["null bilerek bosdur, undefined deyer verilmeyib", "Ikisi tam eynidir", "null number-dir", "undefined string-dir"], 0),
      q("* operatoru ne edir?", ["Vurma", "Bolme", "Qaliq", "Beraberlik"], 0),
      q("Sertde 5 > 3 neticesi nedir?", ["true", "false", "undefined", "null"], 0),
      q("switch-de case ne ucundur?", ["Muqayise olunacaq ehtimali hal ucun", "Function parametri ucun", "Array indexi ucun", "CSS class ucun"], 0),
      q("Function expression numunesi hansidir?", ["const sum = function() {}", "function sum() {}", "if sum {}", "for sum"], 0),
      q("Array niye rahatdir?", ["Bir nece deyeri siyahi kimi saxlamaq olur", "Yalniz bir deyer saxlayir", "CSS verir", "API yaradir"], 0),
      q("Loop sonsuz ola bilermi?", ["Beli, sert hec vaxt false olmasa", "Xeyr, JS icaze vermir", "Yalniz HTML-de", "Yalniz CSS-de"], 0),
      q("Object ne vaxt uyÄŸundur?", ["Bir varliq haqqinda elaqeli melumatlari saxlamaq ucun", "Yalniz reqem toplamaq ucun", "Yalniz string bolmek ucun", "Yalniz event ucun"], 0),
      q("trim() harda faydalidir?", ["Inputdan gelen bosluqlari temizlemekde", "Loop dayandirmaqda", "Array siralamaqda", "API endpoint yaratmaqda"], 0),
      q("parseInt('12px') neticesi neye yaxindir?", ["12", "NaN her zaman", "12px", "false"], 0),
      q("DOM ile ne etmek olar?", ["HTML elementlerini tapmaq ve deyisdirmek", "Yalniz server qurmaq", "Yalniz fayl adini deyismek", "Yalniz internet acmaq"], 0),
      q("innerHTML istifadesinde neye diqqet lazimdir?", ["HTML olaraq yazdigi ucun ehtiyatli olmaq lazimdir", "Hecler islemez", "Yalniz number qebul edir", "Yalniz CSS ucundur"], 0),
      q("addEventListener('click', fn) ne edir?", ["Klik olanda fn funksiyasini isledir", "Klikin qarsisini alir", "Button yaradir", "Array yaradir"], 0),
      q("data-id HTML-de hansi JS property ile oxuna biler?", ["dataset", "style", "classList", "innerText"], 0),
      q("reduce toplam hesablamaq ucun niye uyÄŸundur?", ["Array-i tek neticeye endirir", "Her zaman DOM qaytarir", "Metni boyudur", "LocalStorage silir"], 0),
      q("localStorage-da data hansi formada saxlanir?", ["String", "Function", "DOM element", "CSS rule"], 0),
      q("asynchronous kodun faydasi nedir?", ["Vaxt alan islerde sehife donmadan davam edir", "Kod hec islemir", "CSS avtomatik yazilir", "HTML silinir"], 0),
      q("fetch cavabi niye await edilir?", ["Server cavabi gec gele bildiyi ucun", "CSS gec yuklendiyi ucun", "Array indexi ucun", "String trim ucun"], 0)
    ]
  },
  {
    title: "Test 10",
    questions: [
      q("JavaScript fayli HTML-de adeten harada qosula biler?", ["script tag-i ile", "h1 tag-i ile", "img tag-i ile", "meta tag-i ile"], 0),
      q("console.log(typeof true) ne qaytarar?", ["boolean", "string", "number", "object"], 0),
      q("console.log(typeof 'Salam') ne qaytarar?", ["string", "number", "boolean", "undefined"], 0),
      q("console.log(typeof 42) ne qaytarar?", ["number", "string", "boolean", "object"], 0),
      q("10 % 3 neticesi nedir?", ["1", "3", "0", "10"], 0),
      q("5 === '5' neticesi nedir?", ["false", "true", "undefined", "null"], 0),
      q("true && false neticesi nedir?", ["false", "true", "null", "0"], 0),
      q("true || false neticesi nedir?", ["true", "false", "undefined", "NaN"], 0),
      q("let age = 18; age >= 18 neticesi nedir?", ["true", "false", "undefined", "null"], 0),
      q("return-dan sonra gelen kod funksiyada adeten isleyirmi?", ["Xeyr", "Beli", "Yalniz loop varsa", "Yalniz array varsa"], 0),
      q("['a','b'][1] neticesi nedir?", ["b", "a", "undefined", "1"], 0),
      q("['a'].push('b') sonra array ne olar?", ["['a','b']", "['b']", "['a']", "[]"], 0),
      q("for (let i = 1; i <= 3; i++) nece defe isleyer?", ["3", "1", "2", "4"], 0),
      q("const user = {name:'Ali'}; user.name ne qaytarir?", ["Ali", "name", "undefined", "user"], 0),
      q("' salam '.trim() neticesi nedir?", ["'salam'", "' salam '", "'SALAM'", "''"], 0),
      q("'js'.toUpperCase() neticesi nedir?", ["JS", "js", "Js", "undefined"], 0),
      q("document.querySelector('p') neyi qaytarir?", ["Ilk p elementini", "Butun p elementlerini", "Yeni p elementi", "p stringini"], 0),
      q("button click event-i ucun hansi metod lazimdir?", ["addEventListener", "push", "parseInt", "stringify"], 0),
      q("JSON.parse('{\"a\":1}').a neticesi nedir?", ["1", "a", "undefined", "JSON"], 0),
      q("await fetch(url) hansi movzuya aiddir?", ["Fetch API ve asinxron JS", "CSS", "HTML table", "Array index"], 0)
    ]
  },
  {
    title: "Test 11",
    questions: [
      q("Bu kod ne verecek? let x = 5; x = x + 2; console.log(x);", ["7", "5", "2", "undefined"], 0),
      q("Bu kod ne verecek? const name = 'Ali'; console.log('Salam ' + name);", ["Salam Ali", "Salam name", "Ali Salam", "undefined"], 0),
      q("Bu kod ne verecek? console.log(typeof 15);", ["number", "string", "boolean", "undefined"], 0),
      q("Bu kod ne verecek? console.log(typeof '15');", ["string", "number", "boolean", "object"], 0),
      q("Bu kod ne verecek? console.log(8 % 3);", ["2", "3", "1", "0"], 0),
      q("Bu kod ne verecek? console.log(4 === '4');", ["false", "true", "4", "undefined"], 0),
      q("Bu kod ne verecek? console.log(4 == '4');", ["true", "false", "undefined", "NaN"], 0),
      q("Bu kod ne verecek? console.log(true && true);", ["true", "false", "undefined", "0"], 0),
      q("Bu kod ne verecek? console.log(false || true);", ["true", "false", "null", "NaN"], 0),
      q("Bu kod ne verecek? let age = 16; console.log(age >= 18 ? 'adult' : 'young');", ["young", "adult", "true", "false"], 0),
      q("Bu kod ne verecek? function sum(a, b) { return a + b; } console.log(sum(2, 3));", ["5", "23", "undefined", "NaN"], 0),
      q("Bu kod ne verecek? function test() { return 10; } console.log(test());", ["10", "undefined", "test", "null"], 0),
      q("Bu kod ne verecek? const nums = [10, 20, 30]; console.log(nums[1]);", ["20", "10", "30", "undefined"], 0),
      q("Bu kod ne verecek? const items = ['a']; items.push('b'); console.log(items.length);", ["2", "1", "b", "undefined"], 0),
      q("Bu kod ne verecek? const user = { name: 'Nigar', age: 21 }; console.log(user.name);", ["Nigar", "name", "21", "undefined"], 0),
      q("Bu kod ne verecek? console.log(' js '.trim());", ["js", "' js '", "JS", ""], 0),
      q("Bu kod ne verecek? console.log('code'.toUpperCase());", ["CODE", "code", "Code", "undefined"], 0),
      q("Bu kod ne verecek? console.log(Number('25') + 5);", ["30", "255", "NaN", "undefined"], 0),
      q("Bu kod ne verecek? console.log(parseInt('12px') + 3);", ["15", "12px3", "NaN", "123"], 0),
      q("Bu kod ne verecek? let i = 0; i++; console.log(i);", ["1", "0", "2", "undefined"], 0)
    ]
  },
  {
    title: "Test 12",
    questions: [
      q("Bu kod ne verecek? let total = 0; for (let i = 1; i <= 3; i++) { total += i; } console.log(total);", ["6", "3", "4", "0"], 0),
      q("Bu kod ne verecek? for (let i = 0; i < 2; i++) { console.log(i); }", ["0 ve 1", "1 ve 2", "0 ve 2", "2 defe 2"], 0),
      q("Bu kod ne verecek? let count = 3; while (count > 0) { count--; } console.log(count);", ["0", "3", "1", "-1"], 0),
      q("Bu kod ne verecek? const arr = [1, 2, 3]; console.log(arr.length);", ["3", "2", "1", "undefined"], 0),
      q("Bu kod ne verecek? const arr = [1, 2, 3]; arr.pop(); console.log(arr);", ["[1, 2]", "[1, 2, 3]", "[2, 3]", "3"], 0),
      q("Bu kod ne verecek? const arr = [1, 2]; arr.unshift(0); console.log(arr[0]);", ["0", "1", "2", "undefined"], 0),
      q("Bu kod ne verecek? const arr = ['x', 'y', 'z']; console.log(arr.includes('y'));", ["true", "false", "y", "1"], 0),
      q("Bu kod ne verecek? const arr = [5, 10, 15]; console.log(arr.indexOf(10));", ["1", "0", "10", "-1"], 0),
      q("Bu kod ne verecek? const nums = [1, 2, 3]; const doubled = nums.map(n => n * 2); console.log(doubled[2]);", ["6", "3", "4", "2"], 0),
      q("Bu kod ne verecek? const nums = [1, 2, 3, 4]; const result = nums.filter(n => n > 2); console.log(result.length);", ["2", "4", "1", "0"], 0),
      q("Bu kod ne verecek? const nums = [2, 4, 6]; const found = nums.find(n => n > 3); console.log(found);", ["4", "2", "6", "undefined"], 0),
      q("Bu kod ne verecek? const nums = [1, 2, 3]; const total = nums.reduce((sum, n) => sum + n, 0); console.log(total);", ["6", "3", "0", "123"], 0),
      q("Bu kod ne verecek? const letters = ['a', 'b']; console.log(letters.join('-'));", ["a-b", "ab", "a,b", "['a','b']"], 0),
      q("Bu kod ne verecek? console.log('a,b,c'.split(',').length);", ["3", "1", "5", "undefined"], 0),
      q("Bu kod ne verecek? console.log('JavaScript'.slice(0, 4));", ["Java", "Script", "JavaScript", "Jav"], 0),
      q("Bu kod ne verecek? console.log(Math.floor(4.9));", ["4", "5", "4.9", "0"], 0),
      q("Bu kod ne verecek? console.log(Math.ceil(4.1));", ["5", "4", "4.1", "1"], 0),
      q("Bu kod ne verecek? console.log(Math.round(4.5));", ["5", "4", "4.5", "0"], 0),
      q("Bu kod ne verecek? console.log((12.345).toFixed(2));", ["12.35", "12.34", "12", "12.345"], 0),
      q("Bu kod ne verecek? const isReady = false; console.log(!isReady);", ["true", "false", "undefined", "0"], 0)
    ]
  },
  {
    title: "Test 13",
    questions: [
      q("Bu kod ne verecek? const user = { name: 'Ali', city: 'Baku' }; console.log(user.city);", ["Baku", "Ali", "city", "undefined"], 0),
      q("Bu kod ne verecek? const key = 'name'; const user = { name: 'Leyla' }; console.log(user[key]);", ["Leyla", "name", "key", "undefined"], 0),
      q("Bu kod ne verecek? const user = { profile: { age: 19 } }; console.log(user.profile.age);", ["19", "profile", "age", "undefined"], 0),
      q("Bu kod ne verecek? const { name } = { name: 'Murad', age: 20 }; console.log(name);", ["Murad", "name", "20", "undefined"], 0),
      q("Bu kod ne verecek? const [first] = ['JS', 'CSS']; console.log(first);", ["JS", "CSS", "first", "undefined"], 0),
      q("Bu kod ne verecek? const user = { name: 'Ayan' }; user.name = 'Lala'; console.log(user.name);", ["Lala", "Ayan", "name", "Xeta"], 0),
      q("Bu kod ne verecek? const scores = { math: 80, js: 95 }; console.log(Object.keys(scores).length);", ["2", "80", "95", "undefined"], 0),
      q("Bu kod ne verecek? const scores = { math: 80, js: 95 }; console.log(Object.values(scores)[1]);", ["95", "80", "js", "undefined"], 0),
      q("Bu kod ne verecek? const car = { brand: 'BMW', year: 2020 }; console.log('brand' in car);", ["true", "false", "BMW", "brand"], 0),
      q("Bu kod ne verecek? const user = { name: 'Ali', greet() { return 'Hi ' + this.name; } }; console.log(user.greet());", ["Hi Ali", "Hi name", "undefined", "Xeta"], 0),
      q("Bu kod ne verecek? let value; console.log(value);", ["undefined", "null", "false", "0"], 0),
      q("Bu kod ne verecek? let selected = null; console.log(selected === null);", ["true", "false", "undefined", "0"], 0),
      q("Bu kod ne verecek? console.log(Boolean('Salam'));", ["true", "false", "Salam", "undefined"], 0),
      q("Bu kod ne verecek? console.log(Boolean(''));", ["false", "true", "undefined", "null"], 0),
      q("Bu kod ne verecek? console.log(Boolean(0));", ["false", "true", "0", "undefined"], 0),
      q("Bu kod ne verecek? console.log(Boolean([]));", ["true", "false", "[]", "undefined"], 0),
      q("Bu kod ne verecek? console.log('5' + 5);", ["55", "10", "NaN", "undefined"], 0),
      q("Bu kod ne verecek? console.log('5' - 2);", ["3", "52", "NaN", "undefined"], 0),
      q("Bu kod ne verecek? console.log(10 / '2');", ["5", "102", "NaN", "undefined"], 0),
      q("Bu kod ne verecek? console.log(Number('abc'));", ["NaN", "abc", "0", "undefined"], 0)
    ]
  },
  {
    title: "Test 14",
    questions: [
      q("Bu kod ne verecek? const add = (a, b) => a + b; console.log(add(4, 6));", ["10", "46", "undefined", "NaN"], 0),
      q("Bu kod ne verecek? const greet = (name = 'User') => 'Hi ' + name; console.log(greet());", ["Hi User", "Hi undefined", "User", "undefined"], 0),
      q("Bu kod ne verecek? function show() { } console.log(show());", ["undefined", "null", "false", "0"], 0),
      q("Bu kod ne verecek? function check(num) { if (num > 10) return 'big'; return 'small'; } console.log(check(7));", ["small", "big", "7", "undefined"], 0),
      q("Bu kod ne verecek? let result = 5 > 3 ? 'yes' : 'no'; console.log(result);", ["yes", "no", "true", "false"], 0),
      q("Bu kod ne verecek? let score = 45; if (score >= 50) { console.log('pass'); } else { console.log('fail'); }", ["fail", "pass", "true", "undefined"], 0),
      q("Bu kod ne verecek? const role = 'admin'; switch (role) { case 'admin': console.log('Full'); break; default: console.log('Guest'); }", ["Full", "Guest", "admin", "undefined"], 0),
      q("Bu kod ne verecek? let text = 'JavaScript'; console.log(text.includes('Script'));", ["true", "false", "Script", "undefined"], 0),
      q("Bu kod ne verecek? let text = 'hello'; console.log(text.replace('h', 'H'));", ["Hello", "hello", "H", "undefined"], 0),
      q("Bu kod ne verecek? let text = '  test  '; console.log(text.trim().length);", ["4", "8", "6", "undefined"], 0),
      q("Bu kod ne verecek? const nums = [3, 1, 2]; nums.sort(); console.log(nums[0]);", ["1", "3", "2", "undefined"], 0),
      q("Bu kod ne verecek? const nums = [1, 2, 3]; console.log(nums.some(n => n > 2));", ["true", "false", "3", "undefined"], 0),
      q("Bu kod ne verecek? const nums = [1, 2, 3]; console.log(nums.every(n => n > 0));", ["true", "false", "1", "undefined"], 0),
      q("Bu kod ne verecek? const nums = [1, 2, 3]; nums.forEach(n => n * 2); console.log(nums[1]);", ["2", "4", "undefined", "1"], 0),
      q("Bu kod ne verecek? const items = ['a', 'b', 'c']; const part = items.slice(1); console.log(part[0]);", ["b", "a", "c", "undefined"], 0),
      q("Bu kod ne verecek? const items = ['a', 'b', 'c']; items.splice(1, 1); console.log(items);", ["['a', 'c']", "['a', 'b', 'c']", "['b']", "['c']"], 0),
      q("Bu kod ne verecek? let x = 10; x += 5; console.log(x);", ["15", "10", "5", "105"], 0),
      q("Bu kod ne verecek? let x = 10; x -= 3; console.log(x);", ["7", "13", "10", "3"], 0),
      q("Bu kod ne verecek? console.log(2 ** 3);", ["8", "6", "5", "23"], 0),
      q("Bu kod ne verecek? console.log(9 >= 9);", ["true", "false", "9", "undefined"], 0)
    ]
  },
  {
    title: "Test 15",
    questions: [
      q("Bu kod ne verecek? const data = JSON.parse('{\"count\":3}'); console.log(data.count);", ["3", "count", "undefined", "JSON"], 0),
      q("Bu kod ne verecek? const user = { name: 'Ali' }; console.log(JSON.stringify(user));", ["{\"name\":\"Ali\"}", "{name:Ali}", "Ali", "undefined"], 0),
      q("Bu kod ne verecek? Promise.resolve(5).then(value => console.log(value));", ["5", "Promise", "undefined", "Xeta"], 0),
      q("Bu kod ne verecek? async function getNum() { return 7; } console.log(getNum() instanceof Promise);", ["true", "false", "7", "undefined"], 0),
      q("Bu kod ne verecek? const url = '/api/users'; console.log(url.startsWith('/api'));", ["true", "false", "/api", "undefined"], 0),
      q("Bu kod ne verecek? const file = 'app.js'; console.log(file.endsWith('.js'));", ["true", "false", ".js", "undefined"], 0),
      q("Bu kod ne verecek? const msg = 'Salam'; console.log(msg[0]);", ["S", "a", "Salam", "undefined"], 0),
      q("Bu kod ne verecek? const msg = 'Salam'; console.log(msg.length);", ["5", "4", "0", "undefined"], 0),
      q("Bu kod ne verecek? const nums = [10, 20]; const copy = [...nums, 30]; console.log(copy.length);", ["3", "2", "30", "undefined"], 0),
      q("Bu kod ne verecek? const a = [1]; const b = [2]; console.log([...a, ...b][1]);", ["2", "1", "undefined", "[2]"], 0),
      q("Bu kod ne verecek? const user = { name: 'Ali' }; const copy = { ...user, age: 22 }; console.log(copy.age);", ["22", "Ali", "undefined", "age"], 0),
      q("Bu kod ne verecek? const numbers = [1, 2, 3]; const [a, b] = numbers; console.log(a + b);", ["3", "12", "1", "undefined"], 0),
      q("Bu kod ne verecek? const user = { name: 'Ali' }; const { age = 18 } = user; console.log(age);", ["18", "undefined", "Ali", "0"], 0),
      q("Bu kod ne verecek? const value = '0'; console.log(value ? 'yes' : 'no');", ["yes", "no", "0", "false"], 0),
      q("Bu kod ne verecek? const value = 0; console.log(value ? 'yes' : 'no');", ["no", "yes", "0", "false"], 0),
      q("Bu kod ne verecek? let total = 1; total *= 5; console.log(total);", ["5", "1", "6", "15"], 0),
      q("Bu kod ne verecek? console.log('JS'.toLowerCase());", ["js", "JS", "Js", "undefined"], 0),
      q("Bu kod ne verecek? console.log(Array.isArray([1, 2]));", ["true", "false", "array", "undefined"], 0),
      q("Bu kod ne verecek? const items = []; console.log(items.length === 0);", ["true", "false", "0", "undefined"], 0),
      q("Bu kod ne verecek? console.log(typeof null);", ["object", "null", "undefined", "boolean"], 0)
    ]
  }
];

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}

// Butun test suallarini birlesdir
const allQuestions = testSets.flatMap(test => test.questions);

// Qarishdir
shuffleArray(allQuestions);

// Yeniden testlere bol
const questionsPerTest = 20;

testSets.forEach((test, index) => {
  test.questions = allQuestions.slice(
    index * questionsPerTest,
    (index + 1) * questionsPerTest
  );
});

// function shuffleArray(array) {
//   for (let i = array.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [array[i], array[j]] = [array[j], array[i]];
//   }

//   return array;
// }

// // TEST SUALLARINI QARISDIR
// // Açıq suallara toxunmur

// testSets.forEach((test) => {
//   shuffleArray(test.questions);
// });

const openQuestionSets = [
  [
    oq("let ile variable nece yaradilir? Kod numunesi yaz.", "let age = 20;", ["let", "="]),
    oq("const ile sabit variable nece yaradilir? Kod numunesi yaz.", "const name = 'Ali';", ["const", "="]),
    oq("if/else strukturu nece yazilir? Qisa kod numunesi yaz.", "if (age >= 18) { } else { }", ["if", "else", "(", ")", "{"]),
    oq("function declaration nece yazilir? Kod numunesi yaz.", "function greet(name) { return name; }", ["function", "(", ")", "return"]),
    oq("querySelector ile id-si title olan elementi nece secersen?", "document.querySelector('#title')", ["document", "queryselector", "#title"])
  ],
  [
    oq("Template literal ile name variable-ni metne nece elave edersen?", "`Salam ${name}`", ["`", "${", "name", "}"]),
    oq("Array-in sonuna yeni element nece elave olunur?", "topics.push('DOM');", [".push", "(", ")"]),
    oq("1-den 5-e qeder for loop nece yazilir?", "for (let i = 1; i <= 5; i++) { }", ["for", "let", "i", "<=", "i++"]),
    oq("Object icinde name ve age property-ləri olan user yarat.", "const user = { name: 'Ali', age: 20 };", ["{", "name", "age", "}"]),
    oq("Button-a click event-i nece elave olunur?", "button.addEventListener('click', () => {});", ["addeventlistener", "click"])
  ],
  [
    oq("typeof ile deyisenin tipini nece yoxlayarsan?", "typeof age", ["typeof"]),
    oq("Cut ededi yoxlamaq ucun if sertini yaz.", "if (num % 2 === 0) { }", ["if", "%", "2", "===", "0"]),
    oq("Arrow function nece yazilir?", "const sum = (a, b) => a + b;", ["=>", "(", ")"]),
    oq("Array-in ilk elementini silmek ucun hansi kod yazilir?", "items.shift();", [".shift", "(", ")"]),
    oq("textContent ile h1 yazisini nece deyisersen?", "title.textContent = 'Salam';", ["textcontent", "="])
  ],
  [
    oq("else if strukturu nece yazilir?", "if (score > 80) { } else if (score > 50) { } else { }", ["if", "else if", "else"]),
    oq("Funksiyada default parameter nece yazilir?", "function greet(name = 'User') { }", ["function", "=", "user"]),
    oq("Array-de deyerin olub-olmadigini includes ile yoxla.", "topics.includes('DOM')", [".includes"]),
    oq("String-i boyuk herfe cevirmek ucun kod yaz.", "name.toUpperCase();", [".touppercase"]),
    oq("localStorage-a mode deyerini nece yazarsan?", "localStorage.setItem('mode', 'dark');", ["localstorage", "setitem"])
  ],
  [
    oq("switch strukturu ucun qisa numune yaz.", "switch (day) { case 1: break; default: break; }", ["switch", "case", "break", "default"]),
    oq("return ile iki ededin cemini qaytaran funksiya yaz.", "function sum(a, b) { return a + b; }", ["function", "return", "+"]),
    oq("Array-deki her elementi forEach ile oxu.", "items.forEach((item) => console.log(item));", [".foreach", "console.log"]),
    oq("Input event-i nece dinlenilir?", "input.addEventListener('input', () => {});", ["addeventlistener", "input"]),
    oq("JSON.stringify nece istifade olunur?", "JSON.stringify(user)", ["json.stringify"])
  ],
  [
    oq("Boolean variable ucun oxunaqli adla numune yaz.", "const isStudent = true;", ["is", "true"]),
    oq("Array-in uzunlugunu nece oxuyarsan?", "items.length", [".length"]),
    oq("Object property-sini dot notation ile oxu.", "user.name", ["user", ".", "name"]),
    oq("createElement ile p elementi yarat.", "document.createElement('p')", ["document", "createelement", "p"]),
    oq("async/await ile fetch ucun qisa numune yaz.", "const res = await fetch(url);", ["await", "fetch"])
  ],
  [
    oq("null deyerini variable-a nece verersen?", "let selectedUser = null;", ["null", "="]),
    oq("10-dan boyuk ve 20-den kicik yoxlamasini && ile yaz.", "if (num > 10 && num < 20) { }", ["&&", ">", "<"]),
    oq("Array-den serte uygun elementleri filter ile sec.", "items.filter(item => item.price > 10)", [".filter", "=>"]),
    oq("Elemente classList ile active class-i elave et.", "box.classList.add('active');", ["classlist", "add", "active"]),
    oq("Promise catch xetani nece tutur?", "promise.catch(error => console.log(error));", [".catch"])
  ],
  [
    oq("String-in evvel ve son bosluqlarini nece temizleyersen?", "name.trim();", [".trim"]),
    oq("while loop ucun qisa numune yaz.", "while (count < 5) { count++; }", ["while", "{"]),
    oq("Object destructuring ile name-i gotur.", "const { name } = user;", ["const", "{", "name", "}", "user"]),
    oq("remove() ile elementi sehifeden sil.", "item.remove();", [".remove"]),
    oq("response.json() nece yazilir?", "const data = await response.json();", ["await", "response", ".json"])
  ],
  [
    oq("parseInt ile string reqemi tam edede cevir.", "parseInt('25')", ["parseint"]),
    oq("do while strukturu ucun qisa numune yaz.", "do { count++; } while (count < 5);", ["do", "while"]),
    oq("map ile array elementlerini iki qat et.", "numbers.map(num => num * 2)", [".map", "=>", "*", "2"]),
    oq("data-id attribute-nu dataset ile oxu.", "card.dataset.id", ["dataset", "id"]),
    oq("fetch sorgusunu then ile nece oxuyarsan?", "fetch(url).then(res => res.json())", ["fetch", ".then", ".json"])
  ],
  [
    oq("String-i array-e split ile cevir.", "text.split(',')", [".split"]),
    oq("continue ile loop-da cari addimi kecmeye numune yaz.", "if (i === 3) continue;", ["continue"]),
    oq("reduce ile toplam hesablamaq ucun qisa numune yaz.", "numbers.reduce((sum, num) => sum + num, 0)", [".reduce", "+", "0"]),
    oq("Form submit olanda sehifenin yenilenmesini nece saxlayarsan?", "event.preventDefault();", ["preventdefault"]),
    oq("try olmadan Promise xetasini hansi metodla tutarsan?", "promise.catch(error => console.log(error));", ["catch"])
  ],
  [
    oq("Bu kodun neticesini yaz: let x = 3; x *= 2; console.log(x);", "6", ["6"]),
    oq("Bu kodun neticesini yaz: console.log('5' + 2);", "52", ["52"]),
    oq("Bu kodun neticesini yaz: const arr = ['a', 'b']; console.log(arr[0]);", "a", ["a"]),
    oq("Bu kodun neticesini yaz: function double(n) { return n * 2; } console.log(double(4));", "8", ["8"]),
    oq("Bu kodun neticesini yaz: const user = { name: 'Ali' }; console.log(user.name);", "Ali", ["ali"])
  ],
  [
    oq("Bu kodun neticesini yaz: let total = 0; for (let i = 1; i <= 4; i++) { total += i; } console.log(total);", "10", ["10"]),
    oq("Bu kodun neticesini yaz: const nums = [2, 4, 6]; console.log(nums.map(n => n * 2));", "[4, 8, 12]", ["4", "8", "12"]),
    oq("Bu kodun neticesini yaz: const nums = [1, 5, 8]; console.log(nums.filter(n => n > 3).length);", "2", ["2"]),
    oq("Bu kodun neticesini yaz: console.log('a,b'.split(',')[1]);", "b", ["b"]),
    oq("Bu kodun neticesini yaz: console.log(Math.ceil(2.1));", "3", ["3"])
  ],
  [
    oq("Bu kodun neticesini yaz: console.log(Boolean(''));", "false", ["false"]),
    oq("Bu kodun neticesini yaz: console.log(Number('10') + 1);", "11", ["11"]),
    oq("Bu kodun neticesini yaz: console.log('10' + 1);", "101", ["101"]),
    oq("Bu kodun neticesini yaz: console.log(parseInt('20px'));", "20", ["20"]),
    oq("Bu kodun neticesini yaz: console.log(typeof []);", "object", ["object"])
  ],
  [
    oq("Bu kodun neticesini yaz: const score = 80; console.log(score >= 50 ? 'pass' : 'fail');", "pass", ["pass"]),
    oq("Bu kodun neticesini yaz: const color = 'red'; switch (color) { case 'red': console.log('stop'); break; default: console.log('go'); }", "stop", ["stop"]),
    oq("Bu kodun neticesini yaz: console.log('JavaScript'.includes('Script'));", "true", ["true"]),
    oq("Bu kodun neticesini yaz: const nums = [2, 3, 4]; console.log(nums.reduce((sum, n) => sum + n, 0));", "9", ["9"]),
    oq("Bu kodun neticesini yaz: function sayHi() { console.log('Hi'); } console.log(sayHi());", "Hi ve undefined", ["hi", "undefined"])
  ],
  [
    oq("Bu kodun neticesini yaz: const data = JSON.parse('{\"count\":2}'); console.log(data.count);", "2", ["2"]),
    oq("Bu kodun neticesini yaz: const nums = [...[1, 2], 3]; console.log(nums.length);", "3", ["3"]),
    oq("Bu kodun neticesini yaz: const user = { name: 'Ali' }; const { age = 18 } = user; console.log(age);", "18", ["18"]),
    oq("Bu kodun neticesini yaz: console.log(Array.isArray({}));", "false", ["false"]),
    oq("Bu kodun neticesini yaz: console.log(typeof null);", "object", ["object"])
  ]
];
const quizEl = document.querySelector("#quiz");
const resultEl = document.querySelector("#result");
const finishBtn = document.querySelector("#finishBtn");
const newBtn = document.querySelector("#newBtn");
const testSelectEl = document.querySelector("#testSelect");
const answeredCountEl = document.querySelector("#answeredCount");

let currentTestIndex = 0;
let selectedAnswers = {};
let openAnswers = {};
let activeQuestions = [];
let activeOpenQuestions = [];

function q(text, options, answer) {
  return { text, options, answer };
}

function oq(text, answer, keywords) {
  return { text, answer, keywords };
}

function renderTest() {
  const test = testSets[currentTestIndex];
  selectedAnswers = {};
  openAnswers = {};
  activeQuestions = test.questions.map(prepareQuestion);
  activeOpenQuestions = openQuestionSets[currentTestIndex];
  resultEl.classList.add("hidden");
  resultEl.innerHTML = "";
  testSelectEl.value = String(currentTestIndex);
  answeredCountEl.textContent = `0 / ${getTotalQuestionCount()} cavab`;

  const choiceHtml = activeQuestions.map((question, questionIndex) => {
    const optionsHtml = question.options.map((option, optionIndex) => `
      <label class="option">
        <input type="radio" name="question-${questionIndex}" value="${optionIndex}">
        <span>${option}</span>
      </label>
    `).join("");

    return `
      <article class="question" >
        <h2>${questionIndex + 1}. ${question.text}</h2>
        <div class="options">${optionsHtml}</div>
      </article>
    `;
  }).join("");

  const openHtml = activeOpenQuestions.map((question, openIndex) => `
    <article class="question open-question">
      <h2>${activeQuestions.length + openIndex + 1}. ${question.text}</h2>
      <textarea data-open-index="${openIndex}" placeholder="Cavabini buraya yaz..."></textarea>
    </article>
  `).join("");

  quizEl.innerHTML = choiceHtml + openHtml;
}

function renderTestOptions() {
  testSelectEl.innerHTML = testSets.map((test, index) => (
    `<option value="${index}">${test.title} / ${testSets.length}</option>`
  )).join("");
}

function prepareQuestion(question) {
  const options = question.options.map((text, index) => ({
    text,
    isCorrect: index === question.answer
  }));

  for (let i = options.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const current = options[i];
    options[i] = options[randomIndex];
    options[randomIndex] = current;
  }

  return {
    text: question.text,
    options: options.map(option => option.text),
    answer: options.findIndex(option => option.isCorrect)
  };
}

function getTotalQuestionCount() {
  return activeQuestions.length + activeOpenQuestions.length;
}

function updateAnsweredCount() {
  const answeredChoice = Object.keys(selectedAnswers).length;
  const answeredOpen = Object.values(openAnswers).filter(value => value.trim().length > 0).length;
  answeredCountEl.textContent = `${answeredChoice + answeredOpen} / ${getTotalQuestionCount()} cavab`;
}

function normalizeAnswer(value) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function isOpenAnswerCorrect(question, answer) {
  const normalized = normalizeAnswer(answer);

  if (!normalized) {
    return false;
  }

  return question.keywords.every(keyword => normalized.includes(keyword.toLowerCase()));
}

function finishTest() {
  let correct = 0;
  const wrongAnswers = [];

  activeQuestions.forEach((question, index) => {
    const selected = selectedAnswers[index];

    if (selected === question.answer) {
      correct++;
      return;
    }

    wrongAnswers.push({
      number: index + 1,
      question: question.text,
      selected: selected === undefined ? "Cavab secilmeyib" : question.options[selected],
      correct: question.options[question.answer]
    });
  });

  activeOpenQuestions.forEach((question, openIndex) => {
    const answer = openAnswers[openIndex] || "";

    if (isOpenAnswerCorrect(question, answer)) {
      correct++;
      return;
    }

    wrongAnswers.push({
      number: activeQuestions.length + openIndex + 1,
      question: question.text,
      selected: answer.trim() || "Cavab yazilmayib",
      correct: question.answer
    });
  });

  const totalQuestions = getTotalQuestionCount();
  const wrong = totalQuestions - correct;
  const score = correct * 5;
  const maxScore = totalQuestions * 5;
  const wrongHtml = wrongAnswers.length
    ? wrongAnswers.map(item => `
      <div class="wrong-item">
        <p><strong>${item.number}. ${item.question}</strong></p>
        <p>Senin cavabin: ${item.selected}</p>
        <p>Duzgun cavab: ${item.correct}</p>
      </div>
    `).join("")
    : `<div class="empty">Ela! Butun cavablar duzgundur.</div>`;

  resultEl.innerHTML = `
    <h2>Netice</h2>
    <div class="score">
      <strong>Duz cavab: ${correct}</strong>
      <strong>Sehv cavab: ${wrong}</strong>
      <strong>Bal: ${score} / ${maxScore}</strong>
    </div>
    <div class="wrong-list">${wrongHtml}</div>
  `;

  resultEl.classList.remove("hidden");
  resultEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showNewTest() {
  currentTestIndex = (currentTestIndex + 1) % testSets.length;
  renderTest();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

quizEl.addEventListener("change", (event) => {
  if (event.target.type !== "radio") {
    return;
  }

  const questionIndex = Number(event.target.name.replace("question-", ""));
  selectedAnswers[questionIndex] = Number(event.target.value);
  updateAnsweredCount();
});

quizEl.addEventListener("input", (event) => {
  if (!event.target.matches("textarea[data-open-index]")) {
    return;
  }

  openAnswers[event.target.dataset.openIndex] = event.target.value;
  updateAnsweredCount();
});

finishBtn.addEventListener("click", finishTest);
newBtn.addEventListener("click", showNewTest);
testSelectEl.addEventListener("change", () => {
  currentTestIndex = Number(testSelectEl.value);
  renderTest();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderTestOptions();
renderTest();

