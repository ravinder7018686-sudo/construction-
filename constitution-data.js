window.CONSTITUTION_PARTS = [
 {id:1,en:"Part I – The Union and its Territory",hi:"भाग I – संघ और उसका राज्यक्षेत्र",range:"Articles 1–4"},
 {id:2,en:"Part II – Citizenship",hi:"भाग II – नागरिकता",range:"Articles 5–11"},
 {id:3,en:"Part III – Fundamental Rights",hi:"भाग III – मौलिक अधिकार",range:"Articles 12–35"},
 {id:4,en:"Part IV – Directive Principles of State Policy",hi:"भाग IV – राज्य के नीति निर्देशक तत्व",range:"Articles 36–51"},
 {id:5,en:"Part IVA – Fundamental Duties",hi:"भाग IVA – मूल कर्तव्य",range:"Article 51A"},
 {id:6,en:"Part V – The Union",hi:"भाग V – संघ",range:"Articles 52–151"},
 {id:7,en:"Part VI – The States",hi:"भाग VI – राज्य",range:"Articles 152–237"},
 {id:8,en:"Part VII – Repealed",hi:"भाग VII – निरस्त",range:"Article 238 omitted"},
 {id:9,en:"Part VIII – Union Territories",hi:"भाग VIII – संघ राज्य क्षेत्र",range:"Articles 239–242"},
 {id:10,en:"Part IX – The Panchayats",hi:"भाग IX – पंचायतें",range:"Articles 243–243O"},
 {id:11,en:"Part IXA – The Municipalities",hi:"भाग IXA – नगरपालिकाएँ",range:"Articles 243P–243ZG"},
 {id:12,en:"Part IXB – Co-operative Societies",hi:"भाग IXB – सहकारी समितियाँ",range:"Articles 243ZH–243ZT"},
 {id:13,en:"Part X – Scheduled and Tribal Areas",hi:"भाग X – अनुसूचित और जनजातीय क्षेत्र",range:"Articles 244–244A"},
 {id:14,en:"Part XI – Relations between Union and States",hi:"भाग XI – संघ और राज्यों के संबंध",range:"Articles 245–263"},
 {id:15,en:"Part XII – Finance, Property, Contracts and Suits",hi:"भाग XII – वित्त, संपत्ति, संविदाएँ और वाद",range:"Articles 264–300A"},
 {id:16,en:"Part XIII – Trade, Commerce and Intercourse",hi:"भाग XIII – व्यापार, वाणिज्य और समागम",range:"Articles 301–307"},
 {id:17,en:"Part XIV – Services under Union and States",hi:"भाग XIV – संघ और राज्यों के अधीन सेवाएँ",range:"Articles 308–323"},
 {id:18,en:"Part XIVA – Tribunals",hi:"भाग XIVA – अधिकरण",range:"Articles 323A–323B"},
 {id:19,en:"Part XV – Elections",hi:"भाग XV – निर्वाचन",range:"Articles 324–329A"},
 {id:20,en:"Part XVI – Special Provisions Relating to Certain Classes",hi:"भाग XVI – कुछ वर्गों से संबंधित विशेष उपबंध",range:"Articles 330–342A"},
 {id:21,en:"Part XVII – Official Language",hi:"भाग XVII – राजभाषा",range:"Articles 343–351"},
 {id:22,en:"Part XVIII – Emergency Provisions",hi:"भाग XVIII – आपात उपबंध",range:"Articles 352–360"},
 {id:23,en:"Part XIX – Miscellaneous",hi:"भाग XIX – विविध",range:"Articles 361–367"},
 {id:24,en:"Part XX – Amendment of the Constitution",hi:"भाग XX – संविधान का संशोधन",range:"Article 368"},
 {id:25,en:"Part XXI – Temporary, Transitional and Special Provisions",hi:"भाग XXI – अस्थायी, संक्रमणकालीन और विशेष उपबंध",range:"Articles 369–392"},
 {id:26,en:"Part XXII – Short Title, Commencement and Repeals",hi:"भाग XXII – संक्षिप्त नाम, प्रारंभ और निरसन",range:"Articles 393–395"}
];

window.CONSTITUTION_ARTICLES = [
 {
  number:"1",
  partId:1,
  partName:"Part I – The Union and its Territory",
  headingEn:"Name and territory of the Union",
  headingHi:"संघ का नाम और राज्यक्षेत्र",
  english:`(1) India, that is Bharat, shall be a Union of States.

(2) The States and the territories thereof shall be as specified in the First Schedule.

(3) The territory of India shall comprise—
(a) the territories of the States;
(b) the Union territories specified in the First Schedule; and
(c) such other territories as may be acquired.`,
  hindi:`(1) भारत, अर्थात् इंडिया, राज्यों का संघ होगा।

(2) राज्य और उनके राज्यक्षेत्र वे होंगे जो पहली अनुसूची में विनिर्दिष्ट हैं।

(3) भारत के राज्यक्षेत्र में—
(क) राज्यों के राज्यक्षेत्र;
(ख) पहली अनुसूची में विनिर्दिष्ट संघ राज्यक्षेत्र; और
(ग) ऐसे अन्य राज्यक्षेत्र जो अर्जित किए जाएँ, सम्मिलित होंगे।`
 }
];
 
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#14213d">
<title>Part III - Fundamental Rights</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f3f5f9;color:#17233b;font-family:Arial,sans-serif}
header{background:#14213d;color:white;padding:22px 15px;text-align:center}
header h2{margin:0 0 8px}
header p{color:#e5c477;margin:0}
.container{max-width:760px;margin:auto;padding:15px}
.toolbar{display:flex;gap:8px;margin-bottom:15px}
select{padding:11px;border:1px solid #ddd;border-radius:8px;background:white;width:100%}
.reader,.index{background:white;padding:20px;border-radius:13px;box-shadow:0 3px 12px #0000000d}
.part{font-size:13px;color:#a47720;font-weight:bold;letter-spacing:1px}
.number{font-size:32px;font-weight:800;color:#14213d;margin:10px 0}
.heading{background:#fff3d6;border-left:5px solid #c99a32;padding:12px;font-weight:bold}
.label{color:#a47720;font-weight:bold;margin-top:20px}
.content{font-size:16px;line-height:1.8;margin-top:7px}
.nav{display:flex;gap:10px;margin-top:20px}
button{border:0;border-radius:8px;padding:12px;background:#14213d;color:white;cursor:pointer}
.nav button{flex:1}
.index{margin-top:15px}
.index button{display:block;width:100%;text-align:left;margin-top:7px;background:#f1f3f8;color:#17233b}
.index button.active{background:#fff0cd}
footer{text-align:center;padding:20px;color:#777;font-size:12px}
</style>
</head>
<body>

<header>
<h2>THE CONSTITUTION OF INDIA</h2>
<p>PART III – FUNDAMENTAL RIGHTS</p>
</header>

<div class="container">

<div class="toolbar">
<select id="language" onchange="render()">
<option value="both">English + Hindi</option>
<option value="en">English Only</option>
<option value="hi">Hindi Only</option>
</select>
</div>

<div class="reader">
<div class="part">PART III • FUNDAMENTAL RIGHTS</div>
<div class="number" id="number"></div>
<div class="heading" id="heading"></div>

<div id="english">
<div class="label">ENGLISH EXPLANATION</div>
<div class="content" id="eng"></div>
</div>

<div id="hindi">
<div class="label">हिंदी में व्याख्या</div>
<div class="content" id="hin"></div>
</div>

<div class="nav">
<button onclick="move(-1)">← Previous</button>
<button onclick="move(1)">Next →</button>
</div>
</div>

<div class="index">
<strong>ARTICLE INDEX (12–35)</strong>
<div id="index"></div>
</div>
</div>

<footer>Indian Constitution Learning App • Part III</footer>

<script>
const articles=[
{
n:"12",h:"Definition of State",
e:"Article 12 defines the term State for the purpose of Part III. It includes the Government and Parliament of India, State Governments and Legislatures, and local or other authorities within the territory of India or under the control of the Government of India.",
hi:"अनुच्छेद 12 भाग III के लिए राज्य की परिभाषा देता है। इसमें भारत सरकार और संसद, राज्य सरकारें और विधानमंडल, तथा भारत के क्षेत्र में या भारत सरकार के नियंत्रण में आने वाले स्थानीय और अन्य प्राधिकरण शामिल हैं।"
},
{
n:"13",h:"Laws inconsistent with Fundamental Rights",
e:"Article 13 provides that laws inconsistent with or in derogation of Fundamental Rights shall be void to the extent of such inconsistency. It supports judicial review.",
hi:"अनुच्छेद 13 के अनुसार मौलिक अधिकारों के विरुद्ध कानून उस सीमा तक शून्य होंगे जिस सीमा तक वे अधिकारों से असंगत हैं। यह न्यायिक समीक्षा का आधार है।"
},
{
n:"14",h:"Equality before law",
e:"The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
hi:"राज्य भारत के क्षेत्र में किसी भी व्यक्ति को कानून के समक्ष समानता या कानूनों के समान संरक्षण से वंचित नहीं करेगा।"
},
{
n:"15",h:"Prohibition of discrimination",
e:"The State shall not discriminate against any citizen on grounds only of religion, race, caste, sex or place of birth. The Constitution permits certain special provisions for disadvantaged groups and other specified categories.",
hi:"राज्य किसी नागरिक के साथ केवल धर्म, मूलवंश, जाति, लिंग या जन्मस्थान के आधार पर भेदभाव नहीं करेगा। संविधान कुछ वंचित वर्गों और अन्य निर्धारित श्रेणियों के लिए विशेष प्रावधानों की अनुमति देता है।"
},
{
n:"16",h:"Equality of opportunity in public employment",
e:"There shall be equality of opportunity for all citizens in matters relating to employment or appointment to any office under the State, subject to constitutional provisions.",
hi:"राज्य के अधीन रोजगार या किसी पद पर नियुक्ति के मामलों में सभी नागरिकों को समान अवसर प्राप्त होंगे, संविधान में दिए गए प्रावधानों के अधीन।"
},
{
n:"17",h:"Abolition of Untouchability",
e:"Untouchability is abolished and its practice in any form is forbidden. Enforcement of any disability arising out of untouchability is an offence punishable by law.",
hi:"अस्पृश्यता को समाप्त किया गया है और इसका किसी भी रूप में पालन निषिद्ध है। इससे उत्पन्न किसी भी प्रकार की असमर्थता लागू करना कानून के अनुसार दंडनीय अपराध है।"
},
{
n:"18",h:"Abolition of titles",
e:"The State shall not confer titles except military or academic distinctions. Citizens are restricted from accepting titles from foreign States, subject to constitutional provisions.",
hi:"राज्य सैन्य या शैक्षणिक उपाधियों को छोड़कर अन्य उपाधियाँ प्रदान नहीं करेगा। नागरिकों द्वारा विदेशी राज्यों से उपाधियाँ स्वीकार करने पर भी संवैधानिक प्रतिबंध हैं।"
},
{
n:"19",h:"Protection of certain rights regarding freedom",
e:"Article 19 guarantees specified freedoms to citizens, including speech and expression, peaceful assembly, association, movement, residence and profession or occupation. These freedoms are subject to reasonable restrictions under the Constitution.",
hi:"अनुच्छेद 19 नागरिकों को भाषण और अभिव्यक्ति, शांतिपूर्ण सभा, संगठन, आवागमन, निवास और व्यवसाय की स्वतंत्रता देता है। इन स्वतंत्रताओं पर संविधान के अनुसार उचित प्रतिबंध लगाए जा सकते हैं।"
},
{
n:"20",h:"Protection in respect of conviction for offences",
e:"Article 20 protects persons accused or convicted of offences against retrospective criminal punishment, double jeopardy and compelled self-incrimination.",
hi:"अनुच्छेद 20 अपराध के आरोपी या दोषसिद्ध व्यक्तियों को पूर्वव्यापी दंड, एक ही अपराध के लिए दोबारा अभियोजन या दंड, तथा स्वयं के विरुद्ध गवाही देने के लिए मजबूर किए जाने से सुरक्षा देता है।"
},
{
n:"21",h:"Protection of life and personal liberty",
e:"No person shall be deprived of life or personal liberty except according to procedure established by law. Judicial interpretation has given this Article a broad meaning.",
hi:"किसी भी व्यक्ति को उसके जीवन या व्यक्तिगत स्वतंत्रता से कानून द्वारा स्थापित प्रक्रिया के अनुसार ही वंचित किया जा सकता है। न्यायपालिका ने इस अनुच्छेद का व्यापक अर्थ समझाया है।"
},
{
n:"21A",h:"Right to education",
e:"The State shall provide free and compulsory education to all children of the age of six to fourteen years in such manner as the State may determine by law.",
hi:"राज्य 6 से 14 वर्ष तक के सभी बच्चों को कानून द्वारा निर्धारित तरीके से निःशुल्क और अनिवार्य शिक्षा प्रदान करेगा।"
},
{
n:"22",h:"Protection against arrest and detention",
e:"Article 22 provides safeguards regarding arrest and detention, including the right to be informed of grounds of arrest, consult and be defended by a lawyer, and be produced before a magistrate within 24 hours, subject to constitutional exceptions.",
hi:"अनुच्छेद 22 गिरफ्तारी और निरोध के संबंध में सुरक्षा देता है। इसमें गिरफ्तारी के कारण जानने, वकील से परामर्श लेने और 24 घंटे के भीतर मजिस्ट्रेट के सामने पेश किए जाने का अधिकार शामिल है। कुछ संवैधानिक अपवाद लागू होते हैं।"
},
{
n:"23",h:"Prohibition of traffic in human beings and forced labour",
e:"Traffic in human beings, begar and other similar forms of forced labour are prohibited. Violation is punishable according to law.",
hi:"मानव तस्करी, बेगार और इसी प्रकार के जबरन श्रम पर प्रतिबंध है। इसका उल्लंघन कानून के अनुसार दंडनीय है।"
},
{
n:"24",h:"Prohibition of employment of children in factories",
e:"No child below the age of fourteen years shall be employed to work in any factory or mine or engaged in any other hazardous employment.",
hi:"14 वर्ष से कम आयु के किसी बच्चे को कारखाने या खदान में काम पर नहीं लगाया जाएगा और न ही किसी अन्य खतरनाक रोजगार में लगाया जाएगा।"
},
{
n:"25",h:"Freedom of conscience and religion",
e:"All persons are equally entitled to freedom of conscience and the right freely to profess, practise and propagate religion, subject to public order, morality, health and other constitutional provisions.",
hi:"सभी व्यक्तियों को अंतःकरण की स्वतंत्रता तथा धर्म को मानने, आचरण करने और प्रचार करने का समान अधिकार है। यह सार्वजनिक व्यवस्था, नैतिकता, स्वास्थ्य और अन्य संवैधानिक प्रावधानों के अधीन है।"
},
{
n:"26",h:"Freedom to manage religious affairs",
e:"Every religious denomination or section thereof has the right to establish and maintain institutions for religious and charitable purposes and manage its own affairs in matters of religion, subject to constitutional restrictions.",
hi:"प्रत्येक धार्मिक संप्रदाय को धार्मिक और धर्मार्थ संस्थाएँ स्थापित करने तथा धार्मिक मामलों का प्रबंधन करने का अधिकार है। यह संवैधानिक प्रतिबंधों के अधीन है।"
},
{
n:"27",h:"Freedom from payment of taxes for promotion of religion",
e:"No person shall be compelled to pay taxes specifically appropriated for the promotion or maintenance of any particular religion or religious denomination.",
hi:"किसी व्यक्ति को किसी विशेष धर्म या धार्मिक संप्रदाय के प्रचार या रखरखाव के लिए विशेष रूप से निर्धारित कर देने के लिए बाध्य नहीं किया जाएगा।"
},
{
n:"28",h:"Freedom as to attendance at religious instruction",
e:"Article 28 deals with religious instruction in educational institutions. It restricts religious instruction in wholly State-funded institutions, subject to specified exceptions, and protects consent in certain institutions receiving State recognition or aid.",
hi:"अनुच्छेद 28 शैक्षणिक संस्थानों में धार्मिक शिक्षा से संबंधित है। यह पूरी तरह राज्य द्वारा संचालित और वित्तपोषित संस्थानों में धार्मिक शिक्षा पर रोक लगाता है, कुछ अपवादों के अधीन। कुछ अन्य संस्थानों में सहमति की सुरक्षा देता है।"
},
{
n:"29",h:"Protection of interests of minorities",
e:"Any section of citizens having a distinct language, script or culture has the right to conserve the same. No citizen shall be denied admission into State-maintained or State-aided educational institutions on specified grounds only.",
hi:"विशिष्ट भाषा, लिपि या संस्कृति रखने वाले नागरिकों के किसी भी वर्ग को उसे सुरक्षित रखने का अधिकार है। किसी नागरिक को केवल निर्धारित आधारों पर राज्य द्वारा संचालित या सहायता प्राप्त शिक्षण संस्थान में प्रवेश से वंचित नहीं किया जाएगा।"
},
{
n:"30",h:"Right of minorities to establish educational institutions",
e:"All minorities, whether based on religion or language, have the right to establish and administer educational institutions of their choice, subject to constitutional provisions.",
hi:"धर्म या भाषा पर आधारित सभी अल्पसंख्यकों को अपनी पसंद के शैक्षणिक संस्थान स्थापित करने और उनका प्रशासन करने का अधिकार है।"
},
{
n:"31",h:"Right to property (Repealed)",
e:"Article 31, which previously protected the right to property as a Fundamental Right, was repealed by the 44th Constitutional Amendment Act, 1978. The right to property is now protected under Article 300A.",
hi:"अनुच्छेद 31 पहले संपत्ति के अधिकार को मौलिक अधिकार के रूप में सुरक्षित करता था। 44वें संविधान संशोधन अधिनियम, 1978 द्वारा इसे हटा दिया गया। अब संपत्ति का अधिकार अनुच्छेद 300A के तहत संवैधानिक अधिकार है।"
},
{
n:"31A",h:"Saving of laws providing for acquisition of estates",
e:"Article 31A protects certain categories of laws, particularly those relating to acquisition of estates and related reforms, from being invalidated on specified Fundamental Rights grounds, subject to constitutional conditions.",
hi:"अनुच्छेद 31A भूमि सुधार और संपत्ति अधिग्रहण से संबंधित कुछ कानूनों को निर्धारित मौलिक अधिकारों के आधार पर अमान्य होने से सुरक्षा देता है, संवैधानिक शर्तों के अधीन।"
},
{
n:"31B",h:"Validation of certain Acts and Regulations",
e:"Article 31B protects Acts and Regulations placed in the Ninth Schedule, subject to the constitutional principles laid down by the Supreme Court, including the basic structure doctrine.",
hi:"अनुच्छेद 31B नौवीं अनुसूची में रखे गए अधिनियमों और विनियमों को सुरक्षा देता है। यह सुरक्षा सर्वोच्च न्यायालय द्वारा निर्धारित संवैधानिक सिद्धांतों, जिसमें मूल संरचना सिद्धांत भी शामिल है, के अधीन है।"
},
{
n:"31C",h:"Saving of laws giving effect to certain Directive Principles",
e:"Article 31C provides protection to laws giving effect to Article 39(b) and 39(c) against challenges under Articles 14 and 19, subject to constitutional interpretation by the Supreme Court.",
hi:"अनुच्छेद 31C अनुच्छेद 39(b) और 39(c) को लागू करने वाले कानूनों को अनुच्छेद 14 और 19 के आधार पर चुनौती से सुरक्षा देता है। यह सर्वोच्च न्यायालय की संवैधानिक व्याख्या के अधीन है।"
},
{
n:"31D",h:"Anti-national activities (Omitted)",
e:"Article 31D, which dealt with laws relating to anti-national activities, was omitted by the 43rd Constitutional Amendment Act, 1977.",
hi:"अनुच्छेद 31D राष्ट्र-विरोधी गतिविधियों से संबंधित कानूनों के बारे में था। इसे 43वें संविधान संशोधन अधिनियम, 1977 द्वारा हटा दिया गया।"
},
{
n:"32",h:"Remedies for enforcement of Fundamental Rights",
e:"Article 32 guarantees the right to move the Supreme Court for enforcement of Fundamental Rights. The Supreme Court may issue writs such as Habeas Corpus, Mandamus, Prohibition, Certiorari and Quo Warranto.",
hi:"अनुच्छेद 32 मौलिक अधिकारों को लागू कराने के लिए सर्वोच्च न्यायालय जाने का अधिकार देता है। सर्वोच्च न्यायालय बंदी प्रत्यक्षीकरण, परमादेश, प्रतिषेध, उत्प्रेषण और अधिकार-पृच्छा जैसी रिट जारी कर सकता है।"
},
{
n:"32A",h:"Constitutional validity of State laws (Omitted)",
e:"Article 32A restricted the Supreme Court from considering the constitutional validity of State laws in proceedings under Article 32. It was omitted by the 43rd Amendment Act, 1977.",
hi:"अनुच्छेद 32A अनुच्छेद 32 की कार्यवाही में राज्य कानूनों की संवैधानिक वैधता पर विचार करने पर प्रतिबंध लगाता था। इसे 43वें संशोधन अधिनियम, 1977 द्वारा हटा दिया गया।"
},
{
n:"33",h:"Power of Parliament to modify rights in their application to Forces",
e:"Parliament may by law determine the extent to which Fundamental Rights may be restricted or modified for members of the Armed Forces, forces charged with maintaining public order and certain related services.",
hi:"संसद कानून द्वारा सशस्त्र बलों, सार्वजनिक व्यवस्था बनाए रखने वाले बलों और कुछ संबंधित सेवाओं के सदस्यों पर मौलिक अधिकारों के लागू होने की सीमा को प्रतिबंधित या संशोधित कर सकती है।"
},
{
n:"34",h:"Restriction on rights while martial law is in force",
e:"Parliament may by law indemnify persons for acts done in connection with the maintenance or restoration of order in an area where martial law was in force, subject to the Article.",
hi:"अनुच्छेद 34 के तहत संसद उस क्षेत्र में व्यवस्था बनाए रखने या बहाल करने के लिए किए गए कार्यों के संबंध में व्यक्तियों को कानूनी संरक्षण दे सकती है जहाँ मार्शल लॉ लागू था।"
},
{
n:"35",h:"Legislation to give effect to provisions of this Part",
e:"Article 35 gives Parliament exclusive power to make laws on certain matters specified in Part III, including prescribed punishments and other matters requiring parliamentary legislation.",
hi:"अनुच्छेद 35 भाग III के कुछ विषयों पर कानून बनाने की विशेष शक्ति संसद को देता है। इसमें निर्धारित दंड और अन्य ऐसे विषय शामिल हैं जिनके लिए संसदीय कानून आवश्यक है।"
}
];

let current=0;

function render(){
 const a=articles[current];
 const lang=document.getElementById("language").value;
 document.getElementById("number").textContent="Article "+a.n;
 document.getElementById("heading").textContent=a.h;
 document.getElementById("eng").textContent=a.e;
 document.getElementById("hin").textContent=a.hi;
 document.getElementById("english").style.display=lang==="hi"?"none":"block";
 document.getElementById("hindi").style.display=lang==="en"?"none":"block";
 document.querySelectorAll(".index button").forEach((b,i)=>{
 b.classList.toggle("active",i===current);
 });
}

function move(direction){
 current=Math.max(0,Math.min(articles.length-1,current+direction));
 render();
 window.scrollTo({top:0,behavior:"smooth"});
}

function openArticle(i){
 current=i;
 render();
 window.scrollTo({top:0,behavior:"smooth"});
}

document.getElementById("index").innerHTML=articles.map((a,i)=>
`<button onclick="openArticle(${i})">Article ${a.n} – ${a.h}</button>`
).join("");

render();
</script>
</body>
</html>
  
