

let slides = document.querySelectorAll(".slide");
let slideAktual = 0;

function ndryshoSlide(drejtimi) {

    if (slides.length === 0) {
        return;
    }

    slides[slideAktual].classList.remove("active");

    slideAktual = slideAktual + drejtimi;

    if (slideAktual >= slides.length) {
        slideAktual = 0;
    }

    if (slideAktual < 0) {
        slideAktual = slides.length - 1;
    }

    slides[slideAktual].classList.add("active");
}




function shfaqFjalekalimin(id) {

    let fusha = document.getElementById(id);

    if (fusha.type === "password") {
        fusha.type = "text";
    } else {
        fusha.type = "password";
    }
}




let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Regjistrimi u plotësua me sukses!");

        registerForm.reset();

    });

}




let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Formulari i kyçjes u plotësua!");

        loginForm.reset();

    });

}
const recetat = {
    "tiramisu": {
        titulli: "Tiramisu klasike",
        foto: "img/tiramisu.jpg",
        perberesit: [
            "250g djathë mascarpone",
            "200ml krem i ftohtë për ëmbëlsira",
            "200g biskota savoiardi",
            "1 filxhan kafe ekspres e ftohur",
            "3 lugë sheqer pluhur dhe kakao pluhur"
        ],
        hapat: [
            "Rrah kremin e ftohtë me sheqerin pluhur derisa të bëhet i butë dhe përzieje me mascarpone.",
            "Zhyt shpejt biskotat në kafe dhe radhit një shtresë në enë.",
            "Shto shtresën e kremit, përsërite edhe një herë, spërkate me kakao dhe mbaje në frigorifer të paktën 2 orë."
        ]
    },

    "trilece-karamel": {
        titulli: "Trileçe me karamel",
        foto: "img/trileqe.jpg",
        perberesit: [
            "4 vezë, 140g sheqer, 150g miell, 1 pako pluhur pjekës",
            "400ml qumësht + 200ml krem ëmbëlsire",
            "120g sheqer + 2 lugë gjalpë + 100ml krem për karamelin"
        ],
        hapat: [
            "Rrah vezët me sheqerin, shto miellin dhe pluhurin pjekës, dhe piqe në 175°C për rreth 25–30 minuta.",
            "Përziej qumështin me kremin dhe hidhe mbi pandispanjën e ftohur pak.",
            "Përgatit salcën e karamelit në zjarr të ulët, hidhe sipër dhe lëre të ftohet në frigorifer para servimit."
        ]
    },

    "role-kanelle-xhenxhefil": {
        titulli: "Role me kanellë dhe biskota xhenxhefili",
        foto: "img/gingerbread-cinnamon-rolls.webp",
        perberesit: [
            "350g miell, 150ml qumësht të vakët, 1 lugë çaji maja e thatë, 1 vezë, 40g gjalpë",
            "3 lugë sheqer kaf + 1.5 lugë kanellë",
            "120g djathë kremoz ose krem ëmbëlsire + 3 lugë sheqer pluhur për glazure",
            "Biskota të vogla xhenxhefili për dekorim"
        ],
        hapat: [
            "Përziej brumin, lëre të vijë rreth 45 minuta, pastaj hape në formë drejtkëndëshi dhe lyeje me gjalpë.",
            "Spërkate me sheqerin kaf dhe kanellën, mbështille në rrotull dhe prite në role.",
            "Piq në 180°C për 20–25 minuta, lyeji me glazure kremoze dhe vendos biskotat e xhenxhefilit sipër."
        ]
    },

    "mousse-cokollate-manaferra-festeke": {
        titulli: "Mousse çokollate me manaferra dhe fëstëkë",
        foto: "img/pudding.png",
        perberesit: [
            "150g çokollatë e zezë",
            "200ml krem i ftohtë për ëmbëlsira",
            "1 lugë gjelle sheqer pluhur",
            "Mjedra dhe boronica të freskëta",
            "30g fëstëkë të copëtuar"
        ],
        hapat: [
            "Shkri çokollatën dhe lëre të vijë pak në temperaturë dhome.",
            "Rrah kremin me sheqerin pluhur derisa të trashët, pastaj përzieje butësisht me çokollatën.",
            "Hidh kremin në gota, mbaje në frigorifer për 30 minuta dhe zbukuroje me mjedra, boronica dhe fëstëkë."
        ]
    },

    "torte-cokollate-kafe": {
        titulli: "Tortë me çokollatë dhe kafe",
        foto: "img/keku.jpg",
        perberesit: [
            "3 vezë",
            "150g sheqer",
            "150g miell + 1 pako pluhur pjekës",
            "40g kakao e hidhur",
            "1 filxhan i vogël kafe ekspres e ftohur dhe 100ml vaj"
        ],
        hapat: [
            "Rrah vezët me sheqerin derisa të bëhen shkumë, pastaj shto vajin dhe kafen e ftohur.",
            "Përzieji miellin, kakaon dhe pluhurin pjekës, shto te brumi dhe hidhe në kallap të lyer.",
            "Piq në 180°C për rreth 30–35 minuta dhe lëre të ftohet para prerjes."
        ]
    },

    "palacinka-karamel-lajthi": {
        titulli: "Palaçinka me karamel dhe lajthi",
        foto: "img/classic_crepes_1.jpg",
        perberesit: [
            "2 vezë, 250ml qumësht, 150g miell, 1 lugë sheqer, pak kripë",
            "4 lugë salcë karameli",
            "50g lajthi të pjekura dhe të copëtuara"
        ],
        hapat: [
            "Përgatit brumin e palaçinkave dhe piqi në tigan të ngrohur me pak gjalpë/vaj.",
            "Lyej secilën palaçinkë me salcë karameli dhe spërkat me lajthi të grira.",
            "Palosi në formë trekëndëshi ose rrotulle dhe shërbeji menjëherë."
        ]
    },

    "byrek-molle-karamel": {
        titulli: "Byrek me mollë, kanellë dhe karamel",
        foto: "img/Applepie.jpg",
        perberesit: [
            "4–5 mollë të grira",
            "1 pako petë të hollë",
            "3 lugë sheqer + 2 lugë sheqer për karamel të lehtë",
            "1 lugë çaji kanellë dhe 50g gjalpë"
        ],
        hapat: [
            "Zbut mollët në tigan me kanellë dhe pak sheqer derisa të lëshojnë lëng dhe të zbuten.",
            "Vendos petët me gjalpë të shkrirë, shto mbushjen me mollë dhe mbështilli.",
            "Piq në 180°C për rreth 35–40 minuta derisa të marrin ngjyrë të artë."
        ]
    },

    "kupe-vanilje-manaferra": {
        titulli: "Kupë me krem vanilje dhe manaferra",
        foto: "img/pudding.jpg",
        perberesit: [
            "250ml krem ëmbëlsire ose mascarpone",
            "3 lugë sheqer pluhur dhe pak ekstrakt vaniljeje",
            "120g biskota të thërrmuara",
            "150g manaferra të freskëta"
        ],
        hapat: [
            "Rrah kremin me sheqerin pluhur dhe vaniljen derisa të trashët.",
            "Në gota ose kupa vendos me radhë thërrime biskotash, krem vaniljeje dhe manaferra.",
            "Lëre në frigorifer për 15 minuta dhe shërbeje të ftohtë."
        ]
    },

    "makarona": {
        titulli: "Makarona me salcë",
        foto: "img/pasta.jpg",
        perberesit: [
            "300g makarona",
            "250ml salcë domatesh",
            "2 lugë vaj ulliri, 1 thelpi hudhër, kripë, piper dhe borzilok",
            "Djathë i grirë sipër sipas dëshirës"
        ],
        hapat: [
            "Ziej makaronat në ujë të valuar me kripë sipas udhëzimit në pako dhe kulloji.",
            "Ngroh vajin e ullirit me hudhrën, shto salcën e domates dhe erëzat dhe lëre të ziejë lehtë për 8–10 minuta.",
            "Përziej makaronat me salcën, shto djathin sipër dhe shërbeji të ngrohta."
        ]
    },

    "lazanje": {
        titulli: "Lazanjë me mish",
        foto: "img/Lazanje.jpg",
        perberesit: [
            "250g petë lazanjeje",
            "350g mish të grirë",
            "300ml salcë domatesh + 250ml salcë beshamel ose krem gatimi",
            "150g djathë mozzarella ose kaçkavall i grirë"
        ],
        hapat: [
            "Fërgo mishin e grirë me pak vaj dhe erëza, pastaj shto salcën e domates dhe lëre të trashët pak.",
            "Në tavë vendos me radhë salcë, petë lazanjeje, mish, beshamel dhe djathë.",
            "Piq në 180°C për rreth 30–35 minuta derisa sipërfaqja të marrë ngjyrë të artë."
        ]
    },

    "supe": {
        titulli: "Supë me perime",
        foto: "img/supe.jpg",
        perberesit: [
            "2 karota, 1 patate, 1 kungull i njomë, 1 qepë e vogël",
            "1 litër ujë ose lëng perimesh",
            "2 lugë vaj ulliri, kripë, piper dhe pak majdanoz"
        ],
        hapat: [
            "Pastro dhe prit perimet në kubikë të vegjël.",
            "Kaurdis lehtë qepën dhe perimet në vaj ulliri, pastaj shto ujin ose lëngun e perimeve.",
            "Ziej rreth 20 minuta derisa perimet të zbuten, rregullo shijen me kripë e piper dhe shërbeje të ngrohtë."
        ]
    },

    "pica": {
        titulli: "Pica shtëpie",
        foto: "img/Pica.jpg",
        perberesit: [
            "350g miell, 200ml ujë të vakët, 1 lugë çaji maja, 2 lugë vaj ulliri, pak kripë",
            "150ml salcë domatesh, 150g djathë mozzarella, rigon",
            "Mbushje sipas dëshirës (ullinj, kërpudha, perime ose proshutë)"
        ],
        hapat: [
            "Përgatit brumin, lëre të vijë rreth 40–60 minuta dhe hape në formë rrethore në tavë.",
            "Lyeje me salcë domatesh dhe rigon, shto djathin dhe mbushjen e zgjedhur.",
            "Piq në 220°C për 15–20 minuta derisa brumi të piqet dhe djathi të shkrijë."
        ]
    },

    "tave-me-perime": {
        titulli: "Tavë me perime",
        foto: "img/tave me perime.jpg",
        perberesit: [
            "Patate, speca, kunguj të njomë, karota ose brokoli",
            "3 lugë vaj ulliri, kripë, piper, rigon ose hudhër pluhur"
        ],
        hapat: [
            "Prit perimet në copa të barabarta dhe vendosi në një tavë.",
            "Spërkati me vaj ulliri dhe erëza dhe përzieji mirë që të mbulohen të gjitha.",
            "Piq në 190°C për 30–35 minuta derisa të zbuten dhe të marrin ngjyrë."
        ]
    },

    "peshk": {
        titulli: "Peshk i pjekur",
        foto: "img/peshk.jpg",
        perberesit: [
            "2–3 fileto ose copa peshku",
            "2 lugë vaj ulliri, lëng limoni, 1–2 thelpinj hudhër të grirë",
            "Kripë, piper dhe majdanoz ose kopër"
        ],
        hapat: [
            "Përziej vajin e ullirit me lëngun e limonit, hudhrën dhe erëzat.",
            "Lyej peshkun me këtë marinadë dhe vendose në tavë me letër pjekjeje.",
            "Piq në 190°C për 18–25 minuta (varësisht trashësisë) dhe shërbeje me fetë limoni."
        ]
    },

    "pite": {
        titulli: "Pite tradicionale",
        foto: "img/pite.jpg",
        perberesit: [
            "1 pako petë piteje",
            "Mbushje sipas dëshirës (djathë me kos/vezë, spinaq ose kungull/patate)",
            "4–5 lugë vaj ose gjalpë i shkrirë"
        ],
        hapat: [
            "Përgatit mbushjen e zgjedhur në një enë.",
            "Spërkat petët me vaj/gjalpë, vendos mbushjen dhe mbështilli në formë rrotulle ose spiraleje në tavë.",
            "Piq në 180°C për rreth 35–40 minuta derisa të skuqet bukur."
        ]
    },

    "sushi": {
        titulli: "Sushi i bërë në shtëpi",
        foto: "img/sushi.jpg",
        perberesit: [
            "200g oriz për sushi, 2 lugë uthull orizi, pak sheqer dhe kripë",
            "Fletë nori (algash)",
            "Kastravec, avokado, karotë ose mbushje tjetër sipas dëshirës"
        ],
        hapat: [
            "Ziej orizin, përzieje me uthullën e orizit dhe lëre të ftohet pak.",
            "Shtro orizin mbi fletën nori, vendos mbushjen e prerë hollë dhe mbështille në rrotull.",
            "Prite rrotullën me thikë të mprehtë në copa të barabarta dhe shërbeje."
        ]
    },
    "pancakes": {
        titulli: "Pancakes",
        foto: "img/pancakes.jpg",
        perberesit: [
            "1 vezë",
            "150ml qumësht",
            "120g miell + 1 lugë çaji pluhur pjekës",
            "1 lugë gjelle sheqer, pak kripë dhe 1 lugë vaj ose gjalpë të shkrirë"
        ],
        hapat: [
            "Rrah vezën me sheqerin dhe shto qumështin dhe vajin/gjalpin e shkrirë.",
            "Shto miellin, pluhurin pjekës dhe kripën dhe përziej derisa të formohet brumë i lëmuar.",
            "Piq lugë nga brumi në tigan të ngrohur me pak yndyrë për 1–2 minuta nga secila anë dhe shërbeji me mjaltë, fruta ose shurup."
        ]
    },

    "omlete-me-perime": {
        titulli: "Omletë me perime",
        foto: "img/omlet.jpg",
        perberesit: [
            "2–3 vezë",
            "Spec të kuq, domate të vogël, pak qepë të njomë ose spinaq",
            "1 lugë vaj ulliri ose gjalpë, kripë dhe piper të zi"
        ],
        hapat: [
            "Prit perimet në copa të vogla dhe kaurdisi lehtë në tigan me vaj ose gjalpë për 2–3 minuta.",
            "Rrah vezët me pak kripë dhe piper dhe hidhi mbi perimet në tigan.",
            "Mbuloje me kapak ose lëre në zjarr të ulët derisa të mpikset plotësisht dhe shërbeje të ngrohtë."
        ]
    },

    "tost-me-avokado": {
        titulli: "Tost me avokado",
        foto: "img/tost.jpg",
        perberesit: [
            "2 feta bukë tosti ose bukë integrale",
            "1 avokado e pjekur",
            "Pak lëng limoni, kripë, piper dhe 1 vezë (opsionale)"
        ],
        hapat: [
            "Thek bukën në toster ose tigan derisa të marrë ngjyrë të artë.",
            "Shtyp avokadon me pirun dhe përzieje me pak lëng limoni, kripë dhe piper.",
            "Lyej fetat e bukës me avokadon (dhe shto vezë sipër nëse do) dhe shërbeje menjëherë."
        ]
    },

    "kroasan": {
        titulli: "Kroasan",
        foto: "img/kroasan.jpg",
        perberesit: [
            "Brumë i gatshëm për kroasan ose brumë sfoliat",
            "1 e verdhë veze + 1 lugë qumësht për lyerje",
            "Mbushje sipas dëshirës (çokollatë, reçel ose djathë)"
        ],
        hapat: [
            "Prit brumin në trekëndësha, vendos pak mbushje në bazë nëse do dhe mbështilli nga baza drejt majës.",
            "Vendosi në tavë me letër pjekjeje, lyeji sipër me përzierjen e vezës me qumësht dhe lëri të pushojnë pak.",
            "Piq në 190°C për rreth 15–20 minuta derisa të fryhen dhe të marrin ngjyrë të artë."
        ]
    },

    "sanduic": {
        titulli: "Sanduiç",
        foto: "img/sandwich.jpg",
        perberesit: [
            "2 feta bukë (tosti, ciabatta ose bukë shtëpie)",
            "Feta djathi, domate, kastravec, gjethe sallate jeshile",
            "Pak gjalpë, djathë kremoz ose salcë sipas dëshirës"
        ],
        hapat: [
            "Lyej fetat e bukës me pak gjalpë, djathë kremoz ose salcën tënde të preferuar.",
            "Radhit djathin dhe perimet e freskëta të prera hollë mes dy fetave të bukës.",
            "Mbylle sanduiçin, prite në mes nëse do dhe shërbeje menjëherë."
        ]
    },

    "smoothie": {
        titulli: "Smoothie",
        foto: "img/smoothie.jpg",
        perberesit: [
            "1 banane ose 150g manaferra/luleshtrydhe",
            "150ml qumësht, jogurt ose pije bimore",
            "1 lugë çaji mjaltë ose pak tërshërë (opsionale)"
        ],
        hapat: [
            "Vendos frutat e pastruara, qumështin ose jogurtin dhe mjaltin në blender.",
            "Përzieji në shpejtësi të lartë për rreth 30–45 sekonda derisa të bëhet kremoz.",
            "Hidhe në gotë dhe shërbeje të ftohtë menjëherë."
        ]
    },

    "muffins": {
        titulli: "Muffins",
        foto: "img/muffins.jpg",
        perberesit: [
            "1 vezë, 100g sheqer, 80ml vaj ose gjalpë të shkrirë, 120ml qumësht",
            "180g miell + 1 lugë çaji pluhur pjekës",
            "Copa çokollate, boronica ose pak vanilje"
        ],
        hapat: [
            "Përziej vezën me sheqerin, vajin dhe qumështin, pastaj shto miellin dhe pluhurin pjekës.",
            "Përfshi butësisht copat e çokollatës ose boronicave dhe hidhe brumin në kallape muffins.",
            "Piq në 180°C për rreth 18–22 minuta derisa të pjeken dhe të marrin ngjyrë të lehtë."
        ]
    },


  "jogurt-me-fruta": {
    titulli: "Jogurt me fruta",
    foto: "img/granolabowls.jpg",
    perberesit: [
      "200g jogurt grek ose jogurt të trashë natyral",
      "Fruta të freskëta (boronica, mjedra, dredhëza, banane)",
      "3–4 lugë granola ose tërshërë dhe pak mjaltë"
    ],
    hapat: [
      "Hidh jogurtin në një tas ose kupë.",
      "Shto sipër frutat e freskëta, granolën dhe spërkate me pak mjaltë.",
      "Shërbeje menjëherë që granola të ruajë krokancën."
    ]
},
"pite-me-spinaq": {
    titulli: "Pite me spinaq",
    foto: "img/pite.jpg",
    perberesit: [
      "1 pako petë piteje",
      "300g spinaq të pastruar dhe të grirë",
      "150g djathë të bardhë ose gjizë + 1 vezë",
      "4 lugë vaj ose gjalpë të shkrirë dhe pak kripë"
    ],
    hapat: [
      "Përziej spinaqin me djathin/gjizën, vezën dhe pak kripë në një enë.",
      "Vendos petët me pak vaj ose gjalpë, shto mbushjen me spinaq dhe mbështilli në tavë.",
      "Piq në 180°C për rreth 30–35 minuta derisa të marrin ngjyrë të artë."
    ]
  },

  "fileto-pule-me-oriz": {
    titulli: "Fileto pule me oriz",
    foto: "img/images.jpg",
    perberesit: [
      "300g fileto pule",
      "200g oriz",
      "2 lugë vaj ulliri, kripë, piper, hudhër pluhur ose erëza pule",
      "500ml ujë ose lëng pule"
    ],
    hapat: [
      "Prit fileton e pulës në copa ose rripa, erëzoje dhe skuqe në tigan me vaj derisa të piqet dhe të marrë ngjyrë.",
      "Shpëlaj orizin, kaurdisi lehtë dhe ziej me ujin ose lëngun e pulës derisa të thithë lëngun dhe të zbutet.",
      "Shërbeje orizin në pjatë me fileton e pulës sipër."
    ]
  },

  "sushi-roll": {
    titulli: "Sushi roll",
    foto: "img/sushi.jpg",
    perberesit: [
      "200g oriz për sushi + 2 lugë uthull orizi",
      "Fletë nori",
      "Kastravec, avokado, karotë ose mbushje tjetër sipas dëshirës"
    ],
    hapat: [
      "Ziej orizin, përzieje me uthullën e orizit dhe lëre të ftohet pak.",
      "Shtro orizin mbi fletën nori, vendos rripat e perimeve/mbushjes dhe mbështille në rrotull.",
      "Prite rrotullën në copa të barabarta me thikë të mprehtë dhe shërbeje."
    ]
  },

  "peshk-me-patate-ne-furre": {
    titulli: "Peshk me patate ne furre",
    foto: "img/peshk.jpg",
    perberesit: [
      "2–3 fileto ose copa peshku",
      "3–4 patate të prera në feta ose kubikë",
      "3 lugë vaj ulliri, lëng limoni, hudhër, kripë, piper dhe rigon/rozmarinë"
    ],
    hapat: [
      "Vendos patatet me vaj, kripë dhe erëza në tavë dhe piqi në 190°C për rreth 15 minuta që të nisin të zbuten.",
      "Shto peshkun mbi ose pranë patateve, lyeje me vaj, limon dhe hudhër.",
      "Vazhdo pjekjen edhe për 18–20 minuta derisa peshku dhe patatet të jenë pjekur plotësisht."
    ]
  },

  "tave-me-perime-dreke": {
    titulli: "Tavë me perime",
    foto: "img/tave me perime.jpg",
    perberesit: [
      "Patate, speca, kunguj të njomë, karota, qepë ose brokoli",
      "3 lugë vaj ulliri, kripë, piper, hudhër dhe erëza sipas dëshirës"
    ],
    hapat: [
      "Pastro dhe prit perimet në copa të ngjashme që të piqen njëkohësisht.",
      "Përzieji në tavë me vaj ulliri, kripë, piper dhe erëza.",
      "Piq në 190°C për 30–35 minuta derisa të zbuten dhe të skuqen lehtë."
    ]
  },

  "taco-pule": {
    titulli: "Taco pule",
    foto: "img/taco pule.jpg",
    perberesit: [
      "4–6 tortilla të vogla (tacos)",
      "250g mish pule të grirë ose copa të vogla pule",
      "Spec, qepë, domate, sallatë jeshile, djathë të grirë dhe salcë sipas dëshirës"
    ],
    hapat: [
      "Fërgo pulën me qepën, specin dhe erëzat derisa të piqet plotësisht.",
      "Ngroh tortillat shpejt në tigan.",
      "Mbush secilën tortillë me pulë, perime të freskëta, djathë dhe salcë dhe shërbeji menjëherë."
    ]
  },

  "mantia": {
    titulli: "Mantia",
    foto: "img/mantia.jpg",
    perberesit: [
      "Brumë i hollë ose petë të prera në katrorë",
      "250g mish të bluar, 1 qepë të grirë imët, kripë dhe piper",
      "Kos ose salcë kosi me hudhër dhe pak gjalpë/vaj për lyerje"
    ],
    hapat: [
      "Përziej mishin e bluar me qepën e grirë, kripë dhe piper.",
      "Vendos nga pak mbushje në secilin katror brumi/pete, mbylli dhe radhiti në tavë të lyer me yndyrë.",
      "Piq në 190°C për rreth 25–30 minuta derisa të skuqen dhe shërbeji me kos."
    ]
  },

  "mish-vici": {
    titulli: "Mish vici",
    foto: "img/beef.jpg",
    perberesit: [
      "350–400g mish vici (biftek ose copa për tigan/furrë)",
      "2 lugë vaj ulliri ose gjalpë, 1–2 thelpinj hudhër, rozmarinë ose trumzë",
      "Kripë dhe piper të zi"
    ],
    hapat: [
      "Erëzo mishin e viçit me kripë dhe piper nga të dyja anët.",
      "Skuqe në tigan të nxehtë me vaj/gjalpë, hudhër dhe rozmarinë derisa të marrë kore të bukur dhe të piqet sipas dëshirës.",
      "Lëre të pushojë 3–5 minuta para prerjes dhe shërbeje të ngrohtë."
    ]
  },

    "jogurt-me-fruta": {
        titulli: "Jogurt me fruta",
        foto: "img/granolabowls.jpg",
        perberesit: [
            "200g jogurt grek ose jogurt të trashë natyral",
            "Fruta të freskëta (boronica, mjedra, dredhëza, banane)",
            "3–4 lugë granola ose tërshërë dhe pak mjaltë"
        ],
        hapat: [
            "Hidh jogurtin në një tas ose kupë.",
            "Shto sipër frutat e freskëta, granolën dhe spërkate me pak mjaltë.",
            "Shërbeje menjëherë që granola të ruajë krokancën."
        ]
    },
    "sallate-greke": {
        titulli: "Sallatë greke",
        foto: "img/greeksalad.jpg",
        perberesit: [
            "2–3 domate, 1 kastravec, 1 spec jeshil, ½ qepë e kuqe",
            "120g djathë feta dhe ullinj të zinj",
            "3 lugë vaj ulliri, rigon, pak kripë dhe lëng limoni ose uthull"
        ],
        hapat: [
            "Prit domatet, kastravecin, specin dhe qepën në copa të mesme dhe vendosi në një tas.",
            "Shto ullinjtë dhe djathin feta të prerë në kubikë ose fetë sipër.",
            "Spërkate me vaj ulliri, rigon dhe pak kripë, përzieje lehtë dhe shërbeje."
        ]
    },

    "bruschetta-me-domate": {
        titulli: "Bruschetta me domate",
        foto: "img/bruschetta.jpg",
        perberesit: [
            "6–8 feta bukë baguette ose bukë fshati",
            "3 domate të pjekura të prera imët",
            "1 thelpi hudhër, 2 lugë vaj ulliri, borzilok i freskët, kripë dhe piper"
        ],
        hapat: [
            "Thek fetat e bukës në furrë ose tigan derisa të bëhen krokante.",
            "Përziej domatet e grira me vaj ulliri, borzilok, hudhër të grirë imët, kripë dhe piper.",
            "Vendos përzierjen e domateve mbi fetat e ngrohta të bukës dhe shërbeji menjëherë."
        ]
    },

    "pasta-me-pule-dhe-sos": {
        titulli: "Pasta me pulë dhe sos",
        foto: "img/spicy-chicken-pasta.jpg",
        perberesit: [
            "250g pasta (penne ose tagliatelle)",
            "250g fileto pule e prerë në kubikë",
            "200ml krem gatimi, 2 lugë salcë domatesh ose spec djegës",
            "2 lugë vaj ulliri, hudhër, kripë, piper dhe djathë parmixhan"
        ],
        hapat: [
            "Ziej pastat në ujë të valuar me kripë sipas kohës në paketim dhe kulloji.",
            "Skuq copat e pulës me vaj ulliri, hudhër dhe erëza derisa të piqen dhe të marrin ngjyrë.",
            "Shto kremin e gatimit dhe pak salcë, lëre të lidhet 3–4 minuta, përzieje me pastat dhe shërbeje me djathë sipër."
        ]
    },

    "tortilla-me-pule": {
        titulli: "Tortilla me pulë",
        foto: "img/Chicken tortilla.jpg",
        perberesit: [
            "4 tortilla të mëdha",
            "250g fileto pule në rripa",
            "Sallatë jeshile, domate, spec, misër dhe salcë jogurti ose majonezë",
            "1 lugë vaj, kripë, piper dhe erëza pule"
        ],
        hapat: [
            "Skuq rripat e pulës me vaj dhe erëza derisa të piqen mirë.",
            "Ngroh tortillat shpejt në tigan të thatë.",
            "Vendos pulën, perimet e prera dhe salcën në mes të tortillës, mbështille dhe shërbeje."
        ]
    },

    "patate-ne-furre": {
        titulli: "Patate në furrë",
        foto: "img/patate.jpg",
        perberesit: [
            "600g patate të pastruara dhe të prera në feta ose kubikë",
            "3 lugë vaj ulliri",
            "Kripë, piper i zi, rigon, rozmarinë dhe pak hudhër pluhur"
        ],
        hapat: [
            "Thaj patatet e prera dhe përzieji në një tas me vaj ulliri dhe të gjitha erëzat.",
            "Shtriji në një shtresë në tavë me letër pjekjeje.",
            "Piq në 200°C për 35–40 minuta duke i përzier në mes të pjekjes derisa të skuqen bukur."
        ]
    },

    "mini-hamburgere": {
        titulli: "Mini hamburgerë",
        foto: "img/mini hamburger.jpg",
        perberesit: [
            "6 mini bukë hamburgeri",
            "300g mish të grirë viçi, kripë, piper dhe pak qepë të grirë imët",
            "Feta djathi cheddar, sallatë jeshile, domate dhe salcë burgeri"
        ],
        hapat: [
            "Përziej mishin me kripë, piper dhe qepën dhe formo 6 qofte të vogla të sheshta.",
            "Piqi qoftet në tigan të nxehtë për 3–4 minuta nga secila anë, duke vënë djathin sipër në minutën e fundit.",
            "Mbush mini bukët e ngrohura me sallatë, qoften me djathë, domate dhe salcë."
        ]
    },

    "sallate-me-pule": {
        titulli: "Sallatë me pulë",
        foto: "img/salad.jpg",
        perberesit: [
            "200g fileto pule e pjekur ose e skuqur në tigan",
            "Sallatë jeshile, domate qershi, kastravec, misër dhe avokado (opsionale)",
            "2 lugë vaj ulliri, lëng limoni, kripë dhe piper"
        ],
        hapat: [
            "Piq fileton e pulës me pak vaj, kripë dhe piper dhe prite në rripa.",
            "Vendos në tas perimet e freskëta të prera dhe shto rripat e pulës sipër.",
            "Spërkate me vaj ulliri, lëng limoni, kripë dhe piper dhe shërbeje."
        ]
    },

    "nachos-me-djathe": {
        titulli: "Nachos me djathë",
        foto: "img/nachos.jpg",
        perberesit: [
            "1 pako tortilla chips (nachos)",
            "150g djathë cheddar ose kaçkavall i grirë",
            "Domate të prera në kubikë, qepë e njomë, spec jalapeno dhe salcë salsa ose krem kosi"
        ],
        hapat: [
            "Shtro nachos-at në një tavë dhe spërkati bollshëm me djathin e grirë.",
            "Fut në furrë të ngrohur në 190°C për 6–8 minuta derisa djathi të shkrijë.",
            "Shto sipër domatet e freskëta, qepën e njomë dhe salcën dhe shërbeji menjëherë."
        ]
    },

};