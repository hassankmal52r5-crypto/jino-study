const NL_CT=[
{id:"ct1",num:1,title:"CT introduction, principles and history",slides:44,
secs:[
["What is CT?","يعني إيه CT؟",[
["<p><b>Computed</b> = calculated or reconstructed by computer algorithms. <b>Tomo</b> (tomos) = slice, cut, section. <b>Graphy</b> (graphein) = to write, draw, record. It was formerly called <b>CAT</b> (Computerized Axial Tomography); now it is <b>CT</b>, which reflects its multiplanar and volumetric ability.</p>","<p><b>Computed</b> يعني محسوب أو معاد بناؤه بالكمبيوتر. <b>Tomo</b> يعني شريحة أو مقطع. <b>Graphy</b> يعني يكتب أو يرسم أو يسجّل. زمان كان اسمه <b>CAT</b>، دلوقتي <b>CT</b> لأنه بقى بيدي صور في كذا مستوى وبحجم كامل.</p>"],
["<p><b>Core definition:</b> a digital radiographic modality using a narrowly collimated fan or cone x-ray beam, sensitive solid-state detectors and mathematical reconstruction from projections. It gives cross-sectional (axial) and multiplanar images <b>without superimposition</b>.</p>","<p><b>التعريف:</b> وسيلة أشعة رقمية بتستخدم شعاع x رفيع (fan أو cone)، وكواشف solid-state حساسة، وإعادة بناء رياضية من الـ projections. بتدي صور مقطعية ومتعددة المستويات <b>من غير تراكب</b>.</p>"],
["<p>There are two types of CT systems: <b>emission CT</b> (the radiation source is inside the patient, e.g. nuclear medicine) and <b>transmission CT</b> (the source is outside the patient, e.g. x-ray imaging). This course covers x-ray transmission CT.</p>","<p>فيه نوعين: <b>Emission CT</b> (المصدر جوه المريض زي الطب النووي) و<b>Transmission CT</b> (المصدر برا المريض زي الأشعة السينية). الكورس بيغطي transmission CT بالأشعة السينية.</p>"]],
[["tomography","Tomos = slice, graphein = to write: recording a slice.","تسجيل شريحة."],["CAT","Old name: Computerized Axial Tomography; now CT.","الاسم القديم للـ CT."],["transmission CT","Source outside the patient (x-ray CT).","المصدر برا المريض."],["emission CT","Source inside the patient (nuclear medicine).","المصدر جوه المريض."]]],
["Limits of radiography","حدود الأشعة العادية",[
["<p>Plain radiography has three limits. <b>1. Superimposition:</b> a 3D volume is projected onto a 2D receptor, so overlapping structures create anatomical noise and pathology behind ribs, spine or heart can be hidden. <b>2. Contrast:</b> it cannot separate soft tissues with small attenuation differences (brain vs hemorrhage, liver vs metastases); it needs about <b>5-10%</b> subject contrast. <b>3. Quantitation:</b> brightness is the cumulative attenuation along the beam, with no exact density value.</p>","<p>الأشعة العادية ليها ٣ حدود. <b>١. Superimposition:</b> الجسم ثلاثي الأبعاد بيتسقط على receptor ثنائي، فالتراكيب بتتراكب وممكن مرض ورا الضلوع أو العمود أو القلب يستخبى. <b>٢. Contrast:</b> مش بتفرق بين أنسجة رخوة فرق التوهين بينها صغير (مخ ونزيف، كبد وانتشارات)؛ محتاجة تقريباً <b>٥-١٠٪</b> فرق. <b>٣. Quantitation:</b> السطوع هو التوهين التراكمي على طول الشعاع من غير رقم كثافة دقيق.</p>"]],
[["superimposition","Overlap of structures on a 2D image (anatomical noise).","تراكب التراكيب."],["subject contrast needed","About 5-10% in radiography.","حوالي ٥-١٠٪."]]],
["How CT overcomes these limits","CT بيحل المشاكل دي إزاي",[
["<p><b>Removing superimposition:</b> (1) tube and detectors rotate <b>360°</b> around a thin slice; (2) transmission profiles are taken from hundreds of angles; (3) the computer isolates voxels and removes structures above and below the slice. An image is built from many projections from different directions; the theory goes back to <b>Radon (1917)</b>.</p>","<p><b>إزالة التراكب:</b> (١) الأنبوبة والكواشف بتلف <b>٣٦٠°</b> حوالين شريحة رفيعة؛ (٢) بيتاخد transmission profiles من مئات الزوايا؛ (٣) الكمبيوتر بيعزل الـ voxels ويشيل اللي فوق وتحت الشريحة. الصورة بتتبني من projections كتير، والنظرية بتاعتها من <b>Radon سنة ١٩١٧</b>.</p>"],
["<p><b>Superior contrast resolution:</b> tight pre- and post-patient collimation reduces scatter; high-efficiency detectors capture subtle attenuation changes. CT detects <b>0.25-0.5%</b> contrast, roughly <b>10-20 times</b> better than radiography, and shows gray matter, white matter, CSF and subtle lesions.</p>","<p><b>Contrast أحسن:</b> collimation محكم قبل وبعد المريض بيقلل الـ scatter، وكواشف عالية الكفاءة بتلقط تغيرات توهين صغيرة. الـ CT بيكشف contrast <b>٠.٢٥-٠.٥٪</b>، يعني أحسن <b>١٠-٢٠ مرة</b> من الأشعة العادية، وبيبين المادة الرمادية والبيضا والـ CSF.</p>"],
["<p><b>Quantitative nature:</b> each pixel represents a voxel of tissue; the linear attenuation coefficient (μ) is calculated per voxel and normalized to water, giving <b>CT numbers / Hounsfield Units (HU)</b>. Air = <b>-1000</b>; fat = <b>-50 to -100</b>; water = <b>0</b>; bone = <b>+700 to +3000</b>.</p>","<p><b>الطبيعة الكمية:</b> كل pixel يمثل voxel من النسيج؛ معامل التوهين الخطي (μ) بيتحسب لكل voxel وبيتقارن بالمية، فيطلع <b>CT numbers / Hounsfield Units</b>. الهوا = <b>-١٠٠٠</b>؛ الدهون = <b>-٥٠ لـ -١٠٠</b>؛ المية = <b>٠</b>؛ العظم = <b>+٧٠٠ لـ +٣٠٠٠</b>.</p>"]],
[["Radon (1917)","Showed an object can be reconstructed from its projections.","أثبت إن الجسم يتعاد بناؤه من الـ projections."],["HU","CT number normalized to water: air -1000, water 0.","الهوا -١٠٠٠ والمية ٠."],["contrast resolution of CT","0.25-0.5%, about 10-20 times better than radiography.","أحسن ١٠-٢٠ مرة."],["voxel","Volume element: the tissue block behind a pixel.","وحدة الحجم."]]],
["Components and the 3 stages of CT","مكونات الـ CT وتلات مراحل",[
["<p><b>Main components:</b> gantry and table (hold the tube and detectors; the patient lies on the table); operator console (the technologist sets the technical factors); computer (processes attenuation data into CT numbers); display and PACS (viewing, storage and communication).</p>","<p><b>المكونات:</b> الجانتري والسرير (فيهم الأنبوبة والكواشف والمريض نايم على السرير)؛ كونسول المشغل (التكنيشن بيظبط العوامل)؛ الكمبيوتر (بيحول بيانات التوهين لـ CT numbers)؛ الشاشة والـ PACS (عرض وتخزين وتواصل).</p>"],
["<p><b>Stage 1, data acquisition:</b> a collimated beam passes through a cross-section; attenuation depends on atomic number (Z), mass density (ρ) and electron density; detectors measure transmitted intensity and the DAS digitizes the signals. <b>Stage 2, reconstruction:</b> data from all angles go to array processors; <b>FBP</b> or <b>iterative reconstruction</b> solves millions of simultaneous equations and gives each pixel an attenuation value (typically <b>512 × 512</b>). <b>Stage 3, display and post-processing:</b> CT numbers are mapped to <b>256+</b> gray shades; windowing (width/level) gives brain, lung and bone windows from one scan; volume data allow MPR (coronal, sagittal, oblique) and 3D rendering.</p>","<p><b>المرحلة ١، جمع البيانات:</b> شعاع رفيع بيعدي في مقطع؛ التوهين بيعتمد على العدد الذري (Z) والكثافة (ρ) والكثافة الإلكترونية؛ الكواشف بتقيس الشدة النافذة والـ DAS بيحولها رقمي. <b>المرحلة ٢، إعادة البناء:</b> بيانات كل الزوايا بتروح array processors؛ الـ <b>FBP</b> أو الـ <b>iterative reconstruction</b> بيحل ملايين المعادلات ويدي كل pixel قيمة توهين (غالباً <b>٥١٢ × ٥١٢</b>). <b>المرحلة ٣، العرض:</b> الـ CT numbers بتتحول لـ <b>٢٥٦+</b> درجة رمادي؛ الـ windowing بيطلع brain وlung وbone window من سكان واحد؛ والحجم بيسمح بـ MPR و3D.</p>"],
["<p><b>Applications of volume scanning:</b> CT fluoroscopy (real-time guidance), 3D imaging (volume visualization), CT angiography (blood vessels), CT endoscopy, cardiac CT, CT screening and virtual reality imaging.</p>","<p><b>تطبيقات الـ volume scanning:</b> CT fluoroscopy (توجيه لحظي)، تصوير 3D، CT angiography للأوعية، CT endoscopy، cardiac CT، CT screening وvirtual reality.</p>"]],
[["DAS","Data Acquisition System: digitizes detector signals.","بيحول إشارات الكواشف لرقمي."],["FBP","Filtered Back Projection.","الـ reconstruction الأساسي."],["matrix 512 × 512","Typical CT image matrix.","المصفوفة المعتادة."],["windowing","Width/level adjustment to show brain, lung or bone from one scan.","ضبط العرض."]]],
["History of CT","تاريخ الـ CT",[
["<p><b>Johann Radon (1917):</b> Austrian mathematician; proved an object can be reconstructed from its line integrals (projections). <b>Alessandro Vallebona (1930s):</b> stratigraphy, conventional tomography: tube and film move in opposite directions around a fulcrum, the focal plane stays sharp and other planes blur; but the blur stays superimposed and degrades contrast.</p>","<p><b>Johann Radon (١٩١٧):</b> رياضي نمساوي؛ أثبت إن الجسم يتعاد بناؤه من الـ line integrals (الـ projections). <b>Alessandro Vallebona (الثلاثينات):</b> الـ stratigraphy أو conventional tomography: الأنبوبة والفيلم بيتحركوا عكس بعض حوالين fulcrum، المستوى البؤري واضح والباقي مشوش؛ بس التشويش فاضل متراكب ويقلل الـ contrast.</p>"],
["<p><b>Allan Cormack</b> (1924-1998): South African-born American physicist at Groote Schuur Hospital, Cape Town; wanted accurate attenuation maps for radiotherapy planning; developed reconstruction algorithms in <b>1963-64</b> and tested them on phantoms. <b>Godfrey Hounsfield</b> (1919-2004): British electrical engineer at EMI Central Research Labs, Hayes; while studying pattern recognition he conceived reconstructing the inside of a closed box from x-ray readings; he worked independently of Cormack's papers.</p>","<p><b>Allan Cormack</b> (١٩٢٤-١٩٩٨): فيزيائي أمريكي من جنوب أفريقيا في Groote Schuur Hospital بكيب تاون؛ كان عايز خرائط توهين دقيقة لتخطيط العلاج الإشعاعي؛ طور خوارزميات إعادة البناء في <b>١٩٦٣-٦٤</b> وجربها على phantoms. <b>Godfrey Hounsfield</b> (١٩١٩-٢٠٠٤): مهندس كهرباء بريطاني في معامل EMI في Hayes؛ وهو بيدرس pattern recognition فكر يبني الجزء الجوه صندوق مقفول من قراءات الأشعة؛ واشتغل مستقل عن أبحاث Cormack.</p>"],
["<p><b>Hounsfield's prototypes (1967-71):</b> a lathe-bed scanner with an <b>Americium-241</b> source and one crystal detector: <b>9-day scan, 2.5 h reconstruction</b>; using an x-ray tube cut the scan to <b>9 hours</b>; tested on objects, preserved brains and fresh bullock brains.</p>","<p><b>نماذج Hounsfield الأولى (١٩٦٧-٧١):</b> جهاز على سرير مخرطة بمصدر <b>Americium-241</b> وكاشف كريستال واحد: <b>٩ أيام للسكان و٢.٥ ساعة للـ reconstruction</b>؛ واستخدام أنبوبة x قلل السكان لـ <b>٩ ساعات</b>؛ جربه على أجسام ومخ محفوظ ومخ ثور طازة.</p>"],
["<p><b>First clinical CT scan: 1 October 1971</b> at Atkinson Morley's Hospital, Wimbledon, London, on the <b>EMI Mark I</b> head scanner, with radiologist Dr James Ambrose; a 41-year-old woman with a suspected frontal lobe lesion; it showed a <b>cystic tumor in the left frontal lobe</b>.</p>","<p><b>أول سكان CT إكلينيكي: ١ أكتوبر ١٩٧١</b> في Atkinson Morley's Hospital، Wimbledon، لندن، على جهاز <b>EMI Mark I</b> للراس، مع الدكتور James Ambrose؛ ست عندها ٤١ سنة مشتبه في آفة في الفص الأمامي؛ وبان <b>ورم كيستي في الفص الأمامي الشمال</b>.</p>"],
["<p><b>1974, whole-body CT:</b> the EMI Mark I needed a rubber water bag around the head, so it was limited to head scans; <b>Dr Robert Ledley</b> (Georgetown) invented the <b>ACTA</b> scanner, the first whole-body CT (chest, abdomen, pelvis without a water bag). <b>1979:</b> Hounsfield and Cormack shared the <b>Nobel Prize in Physiology or Medicine</b> for the development of computer assisted tomography; neither held a medical degree or a PhD. <b>1989:</b> <b>Dr Willi Kalender</b> (German medical physicist) introduced helical/spiral CT using a slip-ring gantry plus continuous table translation, moving CT from slice-by-slice to rapid volumetric imaging.</p>","<p><b>١٩٧٤، whole-body CT:</b> الـ EMI Mark I كان محتاج كيس مية مطاط حوالين الراس فكان للراس بس؛ <b>Dr Robert Ledley</b> (Georgetown) اخترع جهاز <b>ACTA</b>، أول whole-body CT (صدر وبطن وحوض من غير كيس مية). <b>١٩٧٩:</b> Hounsfield وCormack اتشاركوا <b>جايزة نوبل في الفسيولوجيا أو الطب</b> لتطوير computer assisted tomography؛ ولا واحد فيهم معاه شهادة طب ولا PhD. <b>١٩٨٩:</b> <b>Dr Willi Kalender</b> (فيزيائي طبي ألماني) قدّم الـ helical/spiral CT بـ slip-ring gantry وحركة سرير مستمرة، ونقل الـ CT من شريحة شريحة لتصوير حجمي سريع.</p>"]],
[["Hounsfield","British engineer at EMI; built the first clinical CT scanner (1971).","بنى أول جهاز CT."],["Cormack","South African-born physicist; reconstruction algorithms 1963-64.","الخوارزميات ١٩٦٣-٦٤."],["EMI Mark I","First clinical head CT scanner; needed a water bag.","جهاز الراس الأول."],["ACTA","Ledley's first whole-body CT scanner (1974).","أول whole-body CT."],["Kalender","Introduced helical/spiral CT in 1989.","الـ helical سنة ١٩٨٩."],["Nobel 1979","Hounsfield and Cormack, Physiology or Medicine.","نوبل ١٩٧٩."]]],
["CT generations 1 to 7","أجيال الـ CT من ١ لـ ٧",[
["<p><b>Why CT evolved:</b> shorter scan time (less motion artifact, single breath-hold); better x-ray tube efficiency; higher spatial and temporal resolution (isotropic 3D, dynamic vascular studies); changes in beam geometry, detectors and gantry motion.</p>","<p><b>ليه الـ CT اتطور:</b> وقت سكان أقل (أرتيفاكت حركة أقل وbreath-hold واحد)؛ كفاءة أنبوبة أحسن؛ resolution مكاني وزمني أعلى (3D isotropic وdynamic vascular)؛ تغيير في شكل الشعاع والكواشف وحركة الجانتري.</p>"],
["<p><b>1st generation, translate-rotate:</b> pencil beam; a single NaI detector + PMT (or two for dual slice); translate, rotate 1°, repeat 180 times; about <b>4.5-5 min per slice</b> (EMI Mark I, head only). <b>2nd generation, translate-rotate:</b> narrow fan beam (3-10°); linear array of 5-30 detectors; larger rotation steps (3-10°), fewer translations; <b>20 s-2 min per slice</b>; first breath-hold body scans.</p>","<p><b>الجيل الأول، translate-rotate:</b> pencil beam؛ كاشف NaI واحد + PMT (أو اتنين للـ dual slice)؛ translate وبعدين rotate درجة واحدة، وتتكرر ١٨٠ مرة؛ حوالي <b>٤.٥-٥ دقايق للشريحة</b> (EMI Mark I، للراس بس). <b>الجيل التاني، translate-rotate:</b> fan beam ضيق (٣-١٠°)؛ صف كواشف خطي (٥-٣٠)؛ خطوات دوران أكبر (٣-١٠°) وtranslations أقل؛ <b>٢٠ ثانية - دقيقتين للشريحة</b>؛ أول سكانات جسم في breath-hold.</p>"],
["<p><b>3rd generation, rotate-rotate:</b> wide fan beam (40-55°) covers the whole patient; an arc of <b>500-1,000+</b> detectors opposite the tube; no translation, tube and arc rotate 360° together; <b>0.25-1.0 s</b> per rotation. It is fast and suits whole-body imaging; detector septa aligned to the focal spot reject scatter well; limitation: each detector views a fixed ring, so one faulty detector causes a <b>ring artifact</b>. <b>4th generation, rotate-stationary:</b> wide fan beam; stationary 360° ring of <b>1,200-4,800</b> detectors; only the tube rotates (or nutates); pro: no ring artifacts; con: costly, poor scatter rejection, incompatible with multislice.</p>","<p><b>الجيل التالت، rotate-rotate:</b> fan beam عريض (٤٠-٥٥°) يغطي المريض كله؛ قوس فيه <b>٥٠٠-١٠٠٠+</b> كاشف قصاد الأنبوبة؛ من غير translation، الأنبوبة والقوس بيلفوا ٣٦٠° مع بعض؛ <b>٠.٢٥-١ ثانية</b> للدورة. سريع ومناسب للجسم كله؛ septa الكواشف متوجهة للـ focal spot فبترفض الـ scatter كويس؛ العيب: كل كاشف بيشوف حلقة ثابتة فلو كاشف عطلان بيطلع <b>ring artifact</b>. <b>الجيل الرابع، rotate-stationary:</b> fan beam عريض؛ حلقة ثابتة ٣٦٠° فيها <b>١٢٠٠-٤٨٠٠</b> كاشف؛ الأنبوبة بس هي اللي بتلف (أو nutates)؛ المميزات: مفيش ring artifacts؛ العيوب: غالي، رفض scatter ضعيف، ومش متوافق مع multislice.</p>"],
["<p><b>5th generation, electron beam CT (EBCT):</b> stationary-stationary, no moving parts; an electron beam is deflected across <b>four tungsten target rings</b>; <b>33-50 ms</b> per slice; used for cardiac and calcium scoring; largely replaced by fast multislice CT. <b>6th generation, helical CT:</b> slip rings replace cables, allowing continuous rotation; exposure and rotation continue while the table moves at constant speed; the helical path gives a 3D volume in one breath-hold. <b>7th generation, multislice CT:</b> cone beam widened along the z-axis; 2D detector array of 16, 64, 128, 256, 320 or 640 rows; many thin slices per rotation; sub-millimeter isotropic voxels; whole heart in one beat, 4D perfusion, CT angiography.</p>","<p><b>الجيل الخامس، electron beam CT:</b> stationary-stationary، مفيش أجزاء بتتحرك؛ شعاع إلكترونات بيتوجه على <b>٤ حلقات tungsten</b>؛ <b>٣٣-٥٠ ms</b> للشريحة؛ للقلب وcalcium scoring؛ واتحل مكانه بالـ multislice السريع. <b>الجيل السادس، helical CT:</b> الـ slip rings بدل الكابلات فالدوران مستمر؛ التعريض والدوران مكملين والسرير بيتحرك بسرعة ثابتة؛ المسار الحلزوني بيدي حجم 3D في breath-hold واحد. <b>الجيل السابع، multislice CT:</b> cone beam متوسع على محور z؛ كواشف 2D من ١٦ أو ٦٤ أو ١٢٨ أو ٢٥٦ أو ٣٢٠ أو ٦٤٠ صف؛ شرايح رفيعة كتير في الدورة؛ voxels isotropic أقل من مللي؛ القلب كله في نبضة، 4D perfusion، CT angiography.</p>"]],
[["pencil beam","Narrow beam of the 1st generation.","شعاع رفيع."],["ring artifact","Caused by a faulty detector in 3rd generation.","من كاشف عطلان."],["EBCT","Electron beam CT: 33-50 ms per slice; cardiac and calcium scoring.","للقلب."],["slip ring","Allows continuous rotation; basis of helical CT.","أساس الـ helical."],["multislice CT","7th generation: 2D detector array (16 to 640 rows).","جيل ٧."]]],
["Tube movement and advantages of CT","حركات الأنبوبة ومميزات الـ CT",[
["<p>There are <b>five basic types of tube movement</b> in tomography: <b>linear, elliptical, circular, spiral and hypocycloidal</b>.</p>","<p>فيه <b>٥ أنواع أساسية لحركة الأنبوبة</b>: <b>linear وelliptical وcircular وspiral وhypocycloidal</b>.</p>"],
["<p><b>Advantages of CT over conventional radiography:</b> 1. better contrast resolution; 2. no superimposition of tissue; 3. less scatter radiation; 4. 3D imaging; 5. bone mineral assay; 6. digital images; 7. variable window settings.</p>","<p><b>مميزات الـ CT على الأشعة العادية:</b> ١. contrast أحسن؛ ٢. مفيش تراكب أنسجة؛ ٣. scatter أقل؛ ٤. تصوير 3D؛ ٥. قياس معادن العظم؛ ٦. صور رقمية؛ ٧. window متغير.</p>"]],
[["tube movements","Linear, elliptical, circular, spiral, hypocycloidal.","خمس حركات."]]]
],
flash:[
["Meaning of 'tomography'","Tomos = slice, graphein = to write or record.","Tomos شريحة، graphein يسجل."],
["Core definition of CT","Digital modality using a narrow fan/cone x-ray beam, solid-state detectors and mathematical reconstruction from projections; gives images without superimposition."],
["Two types of CT systems","Emission CT (source inside the patient) and transmission CT (source outside, x-ray)."],
["Three limits of radiography","Superimposition, poor soft tissue contrast (needs 5-10%), no quantitation."],
["Contrast CT can detect","0.25-0.5%, about 10-20 times better than radiography."],
["HU values","Air -1000; fat -50 to -100; water 0; bone +700 to +3000."],
["Three stages of CT","Data acquisition, image reconstruction (FBP or iterative), display and post-processing."],
["Typical CT matrix and gray shades","512 x 512 pixels; 256+ gray shades."],
["Radon 1917","Proved an object can be reconstructed from its projections."],
["Cormack","Reconstruction algorithms 1963-64, tested on phantoms."],
["Hounsfield's first prototype","Americium-241 source, one detector: 9-day scan, 2.5 h reconstruction; with x-ray tube 9 hours."],
["First clinical CT scan","1 Oct 1971, Atkinson Morley's Hospital, EMI Mark I; showed a cystic tumor in the left frontal lobe."],
["Nobel Prize","1979, Physiology or Medicine, Hounsfield and Cormack."],
["Who built the first whole-body CT (1974)?","Robert Ledley: the ACTA scanner."],
["Who introduced helical CT (1989)?","Willi Kalender: slip-ring gantry plus continuous table motion."],
["1st vs 2nd generation","Both translate-rotate. 1st: pencil beam, one detector, 4.5-5 min. 2nd: narrow fan (3-10°), 5-30 detectors, 20 s-2 min."],
["3rd generation","Rotate-rotate; wide fan 40-55°; 500-1000+ detectors; 0.25-1 s; ring artifact from a faulty detector."],
["4th generation","Rotate-stationary; stationary ring of 1200-4800 detectors; no ring artifacts but costly, poor scatter rejection."],
["5th generation","Electron beam CT: no moving parts, four tungsten target rings, 33-50 ms per slice."],
["6th and 7th generation","6th = helical (slip ring). 7th = multislice (2D detector array, 16 to 640 rows)."],
["Five tube movements","Linear, elliptical, circular, spiral, hypocycloidal."],
["Seven advantages of CT","Better contrast, no superimposition, less scatter, 3D, bone mineral assay, digital images, variable window."]
],
quiz:[
["Which limit of radiography does CT remove by rotating the tube 360° around a thin slice?",["Superimposition","Film cost","Patient dose","Exposure time"],0,"CT isolates voxels and removes structures above and below the slice."],
["Contrast CT can detect is about:",["0.25-0.5%","5-10%","15-20%","50%"],0,"CT sees 0.25-0.5%, roughly 10-20 times better than radiography."],
["The HU of air is:",["-1000","0","+1000","-100"],0,"Air is -1000 and water is 0."],
["Which generation uses a stationary ring of 1,200-4,800 detectors?",["4th","1st","2nd","3rd"],0,"4th generation is rotate-stationary."],
["A ring artifact in a 3rd generation scanner is caused by:",["A faulty detector","Patient motion","Metal implant","High kVp"],0,"Each detector views a fixed ring, so one bad detector gives a ring."],
["Electron beam CT (5th generation) sweeps the beam across:",["Four tungsten target rings","A NaI crystal","A xenon chamber","A slip ring"],0,"The beam is deflected across four tungsten target rings."],
["The first clinical CT scan was done in:",["1971","1895","1963","1979"],0,"1 October 1971 at Atkinson Morley's Hospital."],
["Who developed the reconstruction algorithms in 1963-64 and tested them on phantoms?",["Cormack","Hounsfield","Kalender","Ledley"],0,"Allan Cormack."],
["The Nobel Prize for computer assisted tomography was given in:",["1979","1971","1989","1974"],0,"Hounsfield and Cormack, 1979."],
["Helical CT was introduced by Kalender in:",["1989","1971","1979","1963"],0,"Slip ring + continuous table translation."],
["Which was NOT a mathematical or historical contribution listed in the lecture?",["Roentgen's spiral reconstruction","Radon transform","Vallebona stratigraphy","Cormack algorithms"],0,"The lecture lists Radon (1917), Vallebona, Cormack and Hounsfield."],
["The 7th generation CT is characterized by:",["A 2D detector array of many rows","A pencil beam","A single detector","No x-ray tube"],0,"Multislice: cone beam and 16 to 640 detector rows."],
["Which is a type of CT where the source is inside the patient?",["Emission CT","Transmission CT","Helical CT","EBCT"],0,"Emission CT, like nuclear medicine."],
["All the following are tube movements EXCEPT:",["Parabolic","Linear","Elliptical","Hypocycloidal"],0,"The five are linear, elliptical, circular, spiral, hypocycloidal."],
["The EMI Mark I needed a rubber water bag, so it was limited to:",["Head scans","Chest scans","Pelvis scans","Cardiac scans"],0,"Ledley's ACTA later allowed whole-body scanning."],
["Typical CT image matrix is:",["512 x 512","64 x 64","128 x 128","16 x 16"],0,"Typically 512 x 512 pixels."]
],
recall:[
["List the three limits of projection radiography.","Superimposition, poor contrast (needs 5-10%), and no quantitation.","التراكب، ضعف الـ contrast، وعدم القياس الكمي."],
["Explain how CT removes superimposition.","Tube and detectors rotate 360° around a thin slice, profiles are taken from hundreds of angles, and the computer isolates voxels and removes structures above and below the slice.","دوران ٣٦٠° ثم عزل الـ voxels."],
["State the HU of air, fat, water and bone.","Air -1000; fat -50 to -100; water 0; bone +700 to +3000.","الأرقام الأربعة."],
["Name the three stages of CT.","Data acquisition, image reconstruction, display and post-processing.","جمع، إعادة بناء، عرض."],
["Who were Radon, Vallebona, Cormack and Hounsfield?","Radon (1917): reconstruction from projections math. Vallebona (1930s): conventional tomography. Cormack: algorithms 1963-64. Hounsfield: first clinical scanner 1971.","أدوار الأربعة."],
["Describe the first clinical CT scan.","1 Oct 1971, Atkinson Morley's Hospital, EMI Mark I, Dr James Ambrose, 41-year-old woman; showed a cystic tumor in the left frontal lobe.","التاريخ والمكان والنتيجة."],
["Compare 1st and 2nd generation CT.","1st: pencil beam, one detector, translate-rotate, 4.5-5 min per slice. 2nd: narrow fan 3-10°, linear array of 5-30 detectors, 20 s-2 min per slice.","المقارنة."],
["Describe the 3rd generation and its limitation.","Rotate-rotate, wide fan 40-55°, 500-1000+ detectors, 0.25-1 s; faulty detector gives a ring artifact.","الجيل التالت والعيب."],
["Describe the 4th generation: pros and cons.","Stationary 1200-4800 detector ring, tube rotates. No ring artifacts; costly, poor scatter rejection, incompatible with multislice.","مميزات وعيوب."],
["What is EBCT and what is it used for?","Electron beam CT, no moving parts, beam sweeps four tungsten rings, 33-50 ms per slice; cardiac and calcium scoring.","جيل ٥."],
["What do slip rings enable?","Continuous rotation in one direction, so helical CT and volume scanning in one breath-hold.","الأساس للـ helical."],
["List five advantages of CT over radiography.","Better contrast resolution, no superimposition, less scatter, 3D imaging, bone mineral assay, digital images, variable window.","اختار خمسة."]
]},
{id:"ct2",num:2,title:"Digital image processing, reconstruction and system physics",slides:47,
secs:[
["Digital image concepts","مفاهيم الصورة الرقمية",[
["<p>A <b>digital image</b> is a 2D image represented as a finite set of digital values called <b>pixels</b>. The <b>matrix</b> is rows and columns, e.g. 512 × 512 or 1024 × 1024. A <b>pixel</b> (picture element) is a 2D square with a number for brightness or density. A <b>voxel</b> (volume element) is the 3D tissue block for a pixel: <b>pixel area × slice thickness (z-axis)</b>.</p>","<p>الصورة الرقمية صورة ثنائية الأبعاد متمثلة بمجموعة محدودة من الأرقام اسمها <b>pixels</b>. الـ <b>matrix</b> صفوف وأعمدة زي ٥١٢ × ٥١٢ أو ١٠٢٤ × ١٠٢٤. الـ <b>pixel</b> مربع 2D فيه رقم للسطوع أو الكثافة. والـ <b>voxel</b> كتلة النسيج 3D اللي ورا الـ pixel: <b>مساحة الـ pixel × سماكة الشريحة (محور z)</b>.</p>"],
["<p><b>Matrix size and spatial resolution:</b> a larger matrix (1024 × 1024) gives smaller pixels and better spatial resolution, but more noise and heavier computation. A smaller matrix (256 × 256) gives larger pixels and lower spatial resolution, but less noise and faster reconstruction.</p>","<p><b>حجم الـ matrix والـ resolution:</b> matrix أكبر (١٠٢٤) يعني pixels أصغر وspatial resolution أحسن، بس ضوضاء أكتر وحسابات أتقل. matrix أصغر (٢٥٦) يعني pixels أكبر وresolution أقل، بس ضوضاء أقل وreconstruction أسرع.</p>"],
["<p><b>Field of view (FOV)</b> is the diameter or area of anatomy imaged within the scan circle. <b>Pixel size = FOV ÷ matrix size.</b> If FOV changes while the matrix stays constant, the pixel size and spatial detail change.</p>","<p>الـ <b>FOV</b> هو قطر أو مساحة التشريح اللي بتتصور جوه دايرة السكان. <b>حجم الـ pixel = FOV ÷ matrix size.</b> لو غيرت الـ FOV والـ matrix ثابت، حجم الـ pixel وتفاصيل الصورة بيتغيروا.</p>"]],
[["pixel","Picture element: 2D square with a brightness value.","وحدة الصورة."],["voxel","Volume element = pixel area × slice thickness.","وحدة الحجم."],["pixel size","FOV ÷ matrix size.","FOV على matrix."],["FOV","Diameter of anatomy imaged in the scan circle.","مساحة التصوير."]]],
["From analog signal to digital data","من إشارة تناظرية لرقمية",[
["<p>Detectors output continuous <b>analog</b> currents proportional to transmitted x-ray intensity, but computers need discrete numbers. Path: transmitted x-rays → detectors (scintillation/gas) → analog signal → amplification and integration → <b>ADC</b> → quantization → raw data matrix (<b>sinogram</b>).</p>","<p>الكواشف بتطلع تيارات <b>analog</b> مستمرة متناسبة مع شدة الأشعة النافذة، بس الكمبيوتر عايز أرقام منفصلة. المسار: أشعة نافذة ← كواشف ← إشارة analog ← تكبير وتكامل ← <b>ADC</b> ← quantization ← raw data matrix (<b>sinogram</b>).</p>"],
["<p><b>Sampling:</b> measuring the signal at regular intervals as the gantry rotates; by the <b>Nyquist theorem</b> the sampling frequency must be at least <b>twice</b> the highest spatial frequency. <b>Quantization:</b> assigning the measured amplitude to discrete integer values (gray levels). Inadequate sampling or quantization gives <b>aliasing</b> or banding artifacts (view aliasing appears with too few views).</p>","<p><b>Sampling:</b> قياس الإشارة على فترات منتظمة مع دوران الجانتري؛ حسب <b>Nyquist</b> لازم تردد الـ sampling يكون على الأقل <b>ضعف</b> أعلى تردد مكاني. <b>Quantization:</b> إسناد القيمة المقاسة لأرقام صحيحة منفصلة (gray levels). لو الـ sampling أو الـ quantization مش كفاية بيطلع <b>aliasing</b> أو banding (ولو الـ views قليلة بيظهر view aliasing).</p>"],
["<p><b>Raw data</b> = unprocessed, uncorrected digital measurements from all angles before reconstruction. <b>Sinogram</b> = raw data plotted as detector position versus projection angle (0° to 360°), a wave-like pattern. <b>Pre-processing corrections:</b> beam hardening correction (polychromatic beam), detector calibration/normalization (sensitivity and drift), scatter correction. <b>Scan data</b> (raw, after ADC and pre-processing) vs <b>image data</b> (final HU matrix); once converted to image data, the raw data cannot be re-reconstructed with different filters unless archived.</p>","<p><b>Raw data</b> = قياسات رقمية خام من كل الزوايا قبل الـ reconstruction. <b>Sinogram</b> = الـ raw data مرسومة كموضع الكاشف مقابل زاوية الـ projection (٠ لـ ٣٦٠°) بشكل موجة. <b>تصحيحات pre-processing:</b> beam hardening (الشعاع polychromatic)، معايرة الكواشف (الحساسية والانحراف)، وتصحيح scatter. <b>Scan data</b> (بعد ADC وpre-processing) مقابل <b>image data</b> (مصفوفة HU النهائية)؛ بعد التحويل لـ image data مينفعش تعيد reconstruction بفلاتر تانية إلا لو الـ raw data اتأرشفت.</p>"]],
[["ADC","Analog-to-Digital Converter.","بيحول analog لرقمي."],["Nyquist","Sampling at least twice the highest spatial frequency.","ضعف أعلى تردد."],["sinogram","Raw data plotted as detector position vs projection angle.","شكل موجة."],["aliasing","Artifact from inadequate sampling.","من sampling ناقص."]]],
["X-ray attenuation and Hounsfield units","التوهين ووحدات هاونسفيلد",[
["<p><b>I = I₀ · e^(-μx)</b>: I = transmitted intensity, I₀ = initial intensity, μ = linear attenuation coefficient, x = absorber thickness. μ is the fraction of photons attenuated per unit thickness; it depends on <b>atomic number (Z)</b>, <b>mass density (ρ)</b> and <b>photon energy (kVp)</b>.</p>","<p><b>I = I₀ · e^(-μx)</b>: I الشدة النافذة، I₀ الشدة الأصلية، μ معامل التوهين الخطي، x سماكة الماص. الـ μ هو نسبة الفوتونات المتوهنة لكل وحدة سماكة؛ وبيعتمد على <b>العدد الذري Z</b> و<b>الكثافة ρ</b> و<b>طاقة الفوتون (kVp)</b>.</p>"],
["<p>CT tubes give a <b>polychromatic</b> beam. Low-energy photons are absorbed preferentially, so the beam <b>hardens</b> (mean energy rises with depth). Uncorrected, this causes <b>cupping artifacts</b>.</p>","<p>أنابيب الـ CT بتطلع شعاع <b>polychromatic</b>. الفوتونات الواطية الطاقة بتتمتص أكتر فالشعاع بـ<b>يتصلب</b> (متوسط الطاقة بيزيد مع العمق). من غير تصحيح بيعمل <b>cupping artifacts</b>.</p>"],
["<p><b>CT number (HU) = 1000 × (μt - μw) ÷ μw</b>. CT values are normalized to water because μ varies with beam energy. Reference values: <b>air -1000; lung -400 to -600; fat -50 to -100; water 0; CSF +15 to +20; white/gray matter +35 to +45; blood (fresh clot) +50 to +90; muscle +35 to +50; dense cortical bone +700 to +3000</b>.</p>","<p><b>CT number (HU) = ١٠٠٠ × (μt - μw) ÷ μw</b>. القيم بتتقارن بالمية لأن μ بيتغير مع طاقة الشعاع. القيم: <b>هوا -١٠٠٠؛ رئة -٤٠٠ لـ -٦٠٠؛ دهون -٥٠ لـ -١٠٠؛ مية ٠؛ CSF +١٥ لـ +٢٠؛ مادة بيضا/رمادي +٣٥ لـ +٤٥؛ دم (جلطة طازة) +٥٠ لـ +٩٠؛ عضل +٣٥ لـ +٥٠؛ عظم قشري كثيف +٧٠٠ لـ +٣٠٠٠</b>.</p>"]],
[["μ","Linear attenuation coefficient: fraction attenuated per unit thickness.","معامل التوهين."],["beam hardening","Low-energy photons absorbed first, mean energy rises; causes cupping.","cupping."],["HU formula","1000 × (μt - μw) ÷ μw.","القانون."]]],
["Windowing and display","الـ windowing والعرض",[
["<p>The eye distinguishes only about <b>30-40 shades of gray</b>, while a modern scan has up to <b>4,096 HU values (12-bit)</b>. <b>Windowing</b> compresses the wide HU range into a visible <b>256-shade</b> grayscale. <b>Window level (WL)</b> = the central HU of the window; it sets image brightness. <b>Window width (WW)</b> = the total range of HU shown in gray; it sets contrast. <b>Narrow window = high contrast; wide window = low contrast.</b></p>","<p>العين بتفرق بس حوالي <b>٣٠-٤٠ درجة رمادي</b>، والسكان الحديث فيه لحد <b>٤٠٩٦ قيمة HU (12-bit)</b>. الـ <b>windowing</b> بيضغط مدى HU الكبير في <b>٢٥٦ درجة</b> مرئية. <b>Window level (WL)</b> = مركز الـ window بالـ HU؛ بيتحكم في السطوع. <b>Window width (WW)</b> = مدى HU الكلي اللي بيتعرض بالرمادي؛ بيتحكم في الـ contrast. <b>Window ضيق = contrast عالي؛ window واسع = contrast واطي.</b></p>"],
["<p><b>Window examples:</b> brain WL +35 to +40, WW 80-100; bone WL +300 to +400, WW 1500-2000; lung WL -600 to -700, WW 1200-1500; abdomen/soft tissue WL +40 to +60, WW 350-400.</p>","<p><b>أمثلة:</b> مخ WL +٣٥ لـ +٤٠، WW ٨٠-١٠٠؛ عظم WL +٣٠٠ لـ +٤٠٠، WW ١٥٠٠-٢٠٠٠؛ رئة WL -٦٠٠ لـ -٧٠٠، WW ١٢٠٠-١٥٠٠؛ بطن/أنسجة رخوة WL +٤٠ لـ +٦٠، WW ٣٥٠-٤٠٠.</p>"]],
[["window level","Center HU of the window; controls brightness.","السطوع."],["window width","Range of HU shown; controls contrast.","الـ contrast."],["dynamic range","Up to 4096 HU values (12-bit); eye sees 30-40 grays.","٤٠٩٦ قيمة."]]],
["MPR and 3D visualization","MPR والعرض ثلاثي الأبعاد",[
["<p><b>MPR (multiplanar reconstruction):</b> volumetric data acquired axially can be re-sliced into any orthogonal or oblique plane without re-scanning. <b>Axial</b> = original plane; <b>coronal</b> = frontal (anterior/posterior); <b>sagittal</b> = lateral (left/right).</p>","<p><b>MPR:</b> بيانات الحجم المتاخدة axial ممكن تتقطع لأي مستوى متعامد أو مائل من غير إعادة سكان. <b>Axial</b> = المستوى الأصلي؛ <b>coronal</b> = الأمامي؛ <b>sagittal</b> = الجانبي.</p>"],
["<p><b>MIP</b> shows only the voxels with the <b>highest</b> attenuation along ray paths (used in CT angiography). <b>MinIP</b> shows the <b>lowest</b> attenuation voxels (air-trapping in airways, biliary tree). <b>SSD</b> renders the 3D outer contours of bone or organs from a user-defined threshold HU. <b>Volume rendering (VR)</b> uses opacity and color curves to show whole 3D structures with depth and transparency.</p>","<p>الـ <b>MIP</b> بيعرض بس الـ voxels اللي <b>أعلى</b> توهين على مسار الشعاع (في CT angiography). الـ <b>MinIP</b> بيعرض الـ voxels <b>الأقل</b> توهين (air-trapping في الممرات الهوائية والقنوات الصفراوية). الـ <b>SSD</b> بيرسم الحدود الخارجية 3D للعظم أو الأعضاء من threshold HU بيحدده المستخدم. الـ <b>VR</b> بيستخدم منحنيات opacity وألوان ويبين التراكيب كاملة بعمق وشفافية.</p>"]],
[["MIP","Highest attenuation voxels along each ray; used in CTA.","للأوعية."],["MinIP","Lowest attenuation voxels; air-trapping, biliary tree.","الأقل توهين."],["SSD","Surface of bone/organs from a threshold HU.","سطح 3D."],["volume rendering","Opacity and color curves show the full 3D structure.","عرض بالشفافية."]]],
["Reconstruction algorithms","خوارزميات إعادة البناء",[
["<p>The scanner measures projections from outside the patient; the computer must calculate μ for every voxel inside the slice (the <b>inverse problem</b>). <b>Simple back projection</b> spreads each profile back across the matrix along the original ray paths, but creates severe star-like blurring and is diagnostically useless. <b>Filtered back projection (FBP)</b> fixes this: projection data are convolved with a filter (ramp or smoothing) to sharpen edges, then back-projected. It is extremely fast and was historically the gold standard.</p>","<p>الجهاز بيقيس projections من برا المريض، والكمبيوتر لازم يحسب μ لكل voxel جوه الشريحة (الـ <b>inverse problem</b>). الـ <b>simple back projection</b> بيوزع كل profile على المصفوفة على طول مسارات الأشعة، بس بيعمل تشويش على شكل نجمة وملوش قيمة تشخيصية. الـ <b>FBP</b> بيحل ده: بيمرر البيانات في فلتر (ramp أو smoothing) يحدد الحواف وبعدين back-project. سريع جداً وكان gold standard.</p>"],
["<p><b>Kernels in FBP:</b> sharp/high-resolution (bone) kernels accentuate high spatial frequencies and edge sharpness (good for fractures) but increase noise; smooth/low-resolution (soft tissue) kernels suppress high frequencies and reduce noise (good for brain and liver) but blur fine edges. <b>FBP limits:</b> noise sensitivity at low photon counts (low-dose CT) and streak artifacts from photon starvation (dental fillings, thick shoulders).</p>","<p><b>Kernels:</b> الـ sharp (bone) بيبرز الترددات العالية والحواف (كويس للكسور) بس بيزود الضوضاء؛ الـ smooth (soft tissue) بيقلل الترددات العالية والضوضاء (كويس للمخ والكبد) بس بيطمس الحواف الدقيقة. <b>عيوب FBP:</b> حساس للضوضاء لما الفوتونات قليلة (low-dose) وstreak artifacts من photon starvation (حشو أسنان، كتاف تخينة).</p>"],
["<p><b>Iterative reconstruction (IR):</b> a loop that compares measured projections with projections simulated from a trial image and corrects errors until convergence; it greatly reduces noise and streaks and allows <b>50-75%</b> lower dose. <b>MBIR</b> adds physical models of the scanner (focal spot, detector geometry, scatter, noise) for better resolution and ultra-low dose, but needs heavy computing and longer time. <b>DLIR</b> uses neural networks trained on high-dose or noise-free references to denoise almost instantly, outperforming FBP and early IR at low dose.</p>","<p><b>الـ IR:</b> حلقة بتقارن الـ projections المقاسة بـ projections متحاكية من صورة تجريبية وبتصحح الأخطاء لحد ما يحصل convergence؛ بتقلل الضوضاء والـ streaks جداً وبتسمح بجرعة أقل <b>٥٠-٧٥٪</b>. الـ <b>MBIR</b> بيضيف نماذج فيزيائية للجهاز (focal spot، شكل الكواشف، scatter، الضوضاء) لـ resolution أحسن وجرعة منخفضة جداً، بس محتاج حسابات تقيلة ووقت أطول. الـ <b>DLIR</b> بيستخدم شبكات عصبية متدربة على صور عالية الجرعة أو خالية ضوضاء عشان يشيل الضوضاء بسرعة، وأحسن من FBP وIR القديم في الجرعة المنخفضة.</p>"]],
[["back projection","Spreads profiles back across the matrix; star-like blurring.","تشويش نجمي."],["FBP","Filter then back-project; fast; former gold standard.","سريع."],["iterative reconstruction","Compare and correct loop; lowers noise and dose by 50-75%.","جرعة أقل."],["MBIR","IR with physical models of the scanner.","IR بنموذج الجهاز."],["DLIR","Deep learning reconstruction; instant denoising.","ذكاء اصطناعي."]]],
["Image quality and artifacts","جودة الصورة والأرتيفاكت",[
["<p><b>Four pillars of image quality:</b> 1. <b>spatial resolution</b> (separating two adjacent high-contrast objects, lp/cm or MTF); 2. <b>contrast resolution</b> (differentiating tissues with tiny attenuation differences, CT's greatest strength); 3. <b>temporal resolution</b> (freezing motion, critical for cardiac and pediatric); 4. <b>image noise</b> (graininess from quantum mottle, insufficient photon statistics).</p>","<p><b>٤ ركائز لجودة الصورة:</b> ١. <b>spatial resolution</b> (فصل جسمين متجاورين عاليين الـ contrast، بـ lp/cm أو MTF)؛ ٢. <b>contrast resolution</b> (التفريق بين أنسجة فرق توهينها بسيط، أقوى نقطة في الـ CT)؛ ٣. <b>temporal resolution</b> (تجميد الحركة، مهم للقلب والأطفال)؛ ٤. <b>noise</b> (حبيبات من quantum mottle لقلة الفوتونات).</p>"],
["<p><b>Beam hardening:</b> broad dark bands or streaks (cupping), typically in dense regions like the posterior fossa or pelvis; cause: preferential absorption of low-energy photons; correction: software BH correction and high kVp. <b>Patient motion:</b> ghosting, double edges, blurring; cause: voluntary or involuntary (respiratory, cardiac, peristalsis) motion; correction: faster gantry rotation, breath-hold, immobilization. <b>Metal artifacts:</b> severe high-density streaks from implants, clips, fillings, pacemakers; cause: complete absorption of photons by metal; correction: <b>MAR</b> software, dual-energy CT, higher kVp.</p>","<p><b>Beam hardening:</b> حزم داكنة أو streaks (cupping) في المناطق الكثيفة زي posterior fossa أو الحوض؛ السبب: امتصاص الفوتونات الواطية الأول؛ التصحيح: software BH correction وkVp عالي. <b>حركة المريض:</b> ghosting وحواف مزدوجة وطمس؛ السبب: حركة إرادية أو لا إرادية (تنفس، قلب، حركة الأمعاء)؛ التصحيح: دوران أسرع، breath-hold، تثبيت. <b>Metal artifacts:</b> streaks كثيفة من الزراعات والكليبسات والحشو والـ pacemaker؛ السبب: المعدن بيمتص الفوتونات كلها؛ التصحيح: برنامج <b>MAR</b>، dual-energy CT، وkVp أعلى.</p>"]],
[["spatial resolution","Separating two adjacent high-contrast objects (lp/cm, MTF).","فصل جسمين."],["temporal resolution","Ability to freeze motion.","تجميد الحركة."],["MAR","Metal Artifact Reduction software.","برنامج المعادن."],["cupping","Beam hardening artifact: dark bands in dense regions.","من beam hardening."]]]
],
flash:[
["Pixel vs voxel","Pixel = 2D picture element; voxel = 3D volume element = pixel area × slice thickness."],
["Pixel size formula","Pixel size = FOV ÷ matrix size."],
["Large vs small matrix","1024 x 1024: smaller pixels, better resolution, more noise, heavier computation. 256 x 256: larger pixels, lower resolution, less noise, faster."],
["Path from detector to raw data","X-rays → detectors → analog signal → amplifier and integration → ADC → quantization → raw data (sinogram)."],
["Sampling rule","Nyquist: sample at least twice the highest spatial frequency; otherwise aliasing."],
["Sinogram","Raw data plotted as detector position vs projection angle (0-360°)."],
["Pre-processing corrections","Beam hardening, detector calibration (normalization), scatter correction."],
["Scan data vs image data","Scan data = raw data after ADC; image data = HU matrix. Raw data can't be re-reconstructed with other filters unless archived."],
["Attenuation equation","I = I0 · e^(-μx)."],
["μ depends on","Atomic number (Z), mass density (ρ) and photon energy (kVp)."],
["Beam hardening and cupping","Low-energy photons absorbed first so mean energy rises; uncorrected gives cupping."],
["HU formula","1000 × (μt - μw) ÷ μw."],
["Reference HU values","Air -1000; lung -400 to -600; fat -50 to -100; water 0; CSF 15-20; gray/white matter 35-45; clot 50-90; muscle 35-50; cortical bone 700-3000."],
["Eye vs CT dynamic range","Eye 30-40 grays; CT up to 4096 HU values (12-bit) compressed to 256 shades."],
["WL and WW","WL = center, sets brightness. WW = range, sets contrast. Narrow = high contrast, wide = low contrast."],
["Window settings","Brain WL 35-40/WW 80-100; bone WL 300-400/WW 1500-2000; lung WL -600 to -700/WW 1200-1500; abdomen WL 40-60/WW 350-400."],
["MPR planes","Axial (original), coronal (frontal), sagittal (lateral); re-sliced without re-scanning."],
["MIP vs MinIP vs SSD vs VR","MIP = highest voxels (CTA); MinIP = lowest (air-trapping); SSD = threshold surface; VR = opacity/color 3D."],
["Back projection vs FBP","Simple back projection gives star-like blur; FBP filters first (ramp or smoothing) then back-projects."],
["Sharp vs smooth kernels","Sharp: edges, fractures, more noise. Smooth: less noise, brain and liver, blurs edges."],
["FBP limitation","Noise at low dose; streaks from photon starvation (fillings, thick shoulders)."],
["IR, MBIR, DLIR","IR loops to convergence, 50-75% lower dose. MBIR adds scanner physics models. DLIR uses neural networks."],
["Four pillars of image quality","Spatial resolution, contrast resolution, temporal resolution, noise."],
["Beam hardening, motion and metal artifacts","BH: dark bands/cupping, fix with correction and high kVp. Motion: ghosting, fix with fast rotation and breath-hold. Metal: streaks, fix with MAR, dual-energy, higher kVp."]
],
quiz:[
["A voxel equals:",["Pixel area × slice thickness","Pixel area ÷ FOV","FOV × matrix","kVp × mAs"],0,"Voxel = pixel area × z-axis slice thickness."],
["Pixel size is calculated as:",["FOV ÷ matrix size","Matrix size ÷ FOV","FOV × matrix size","Slice ÷ FOV"],0,"Pixel size = FOV / matrix."],
["A larger matrix (1024 × 1024) gives:",["Better spatial resolution but more noise","Worse resolution and less noise","Lower noise and faster recon","Larger pixels"],0,"Smaller pixels, better resolution, more noise, heavier computation."],
["Nyquist theorem says the sampling frequency must be at least:",["Twice the highest spatial frequency","Half the frequency","Equal to kVp","Ten times mAs"],0,"Twice the highest spatial frequency."],
["Raw data plotted as detector position vs projection angle is called:",["Sinogram","Kernel","Histogram","Topogram"],0,"A sinogram has a wave-like pattern."],
["Which is NOT a pre-processing correction?",["Windowing","Beam hardening correction","Detector calibration","Scatter correction"],0,"Windowing is a display step."],
["The HU formula is:",["1000 × (μt - μw) ÷ μw","(μw - μt) × 100","μt ÷ μw","1000 × μw"],0,"Normalized to water."],
["HU of CSF is about:",["+15 to +20","-1000","+700","-100"],0,"CSF +15 to +20."],
["Which gives high contrast?",["A narrow window width","A wide window width","A high WL","A low matrix"],0,"Narrow window = high contrast."],
["A typical bone window is:",["WL +300 to +400, WW 1500-2000","WL +40, WW 350","WL -600, WW 1500","WL +35, WW 80"],0,"Wide WW for fine trabecular bone."],
["MIP displays:",["Voxels with the highest attenuation along each ray","The lowest attenuation voxels","Only the surface","The sinogram"],0,"Widely used in CT angiography."],
["MinIP is used for:",["Air-trapping and biliary tree","Blood vessels","Bone fractures","Calcium scoring"],0,"It shows the lowest attenuation voxels."],
["Simple back projection produces:",["Star-like blurring","Perfect images","Cupping","Ring artifacts"],0,"That is why filtering was added (FBP)."],
["Sharp (bone) kernels:",["Enhance edges but increase noise","Reduce noise and blur edges","Remove metal artifacts","Lower dose"],0,"Smooth kernels do the opposite."],
["Iterative reconstruction allows dose reduction of about:",["50-75%","5%","90-99%","None"],0,"Up to 50-75% lower."],
["Streaks from dental fillings in FBP come from:",["Photon starvation","Detector drift","Slip ring noise","Wide window"],0,"High-attenuation areas starve the detector of photons."],
["Cupping is caused by:",["Beam hardening","Patient motion","Metal","Low mAs"],0,"Low-energy photons absorbed preferentially."],
["The best correction for patient motion is:",["Faster rotation, breath-hold, immobilization","MAR software","Higher kVp","Smaller FOV"],0,"Motion causes ghosting and double edges."]
],
recall:[
["Define pixel, voxel and matrix.","Matrix = rows and columns of pixels (e.g. 512 × 512). Pixel = 2D picture element with a brightness value. Voxel = 3D tissue block = pixel area × slice thickness.","التعاريف التلاتة."],
["How does FOV affect pixel size?","Pixel size = FOV ÷ matrix. With constant matrix, a larger FOV gives larger pixels and less detail.","FOV أكبر = pixel أكبر."],
["Explain sampling and quantization.","Sampling measures the analog signal at regular intervals (at least twice the highest spatial frequency, Nyquist). Quantization assigns the amplitude to discrete gray levels. Poor sampling/quantization gives aliasing or banding.","التعريفين والـ Nyquist."],
["What corrections are applied to raw data?","Beam hardening correction, detector calibration (normalization), scatter correction.","التلات تصحيحات."],
["Write the attenuation equation and what μ depends on.","I = I0 e^(-μx); μ depends on Z, mass density and photon energy (kVp).","القانون والعوامل."],
["Write the HU formula and the HU of air, water and bone.","HU = 1000 × (μt - μw) ÷ μw; air -1000, water 0, cortical bone +700 to +3000.","القانون والقيم."],
["Define WL and WW and their effect.","WL = center HU, sets brightness. WW = HU range shown, sets contrast. Narrow = high contrast, wide = low.","التعريفين."],
["Give the brain, bone, lung and abdomen window settings.","Brain WL 35-40 / WW 80-100; bone WL 300-400 / WW 1500-2000; lung WL -600 to -700 / WW 1200-1500; abdomen WL 40-60 / WW 350-400.","الأربع windows."],
["Differentiate MIP, MinIP, SSD and VR.","MIP highest voxels (CTA); MinIP lowest (air-trapping, biliary); SSD threshold surface; VR opacity and color 3D.","الأربعة."],
["Why was FBP developed, and what are its limits?","To remove the star-like blur of simple back projection by filtering. Limits: noise at low dose and streaks from photon starvation.","FBP."],
["Compare sharp and smooth kernels.","Sharp: high spatial frequencies, edges, fractures, more noise. Smooth: less noise, brain and liver, blurs edges.","المقارنة."],
["Explain IR, MBIR and DLIR.","IR: loop comparing measured and simulated projections, 50-75% lower dose. MBIR: adds physical scanner models, better resolution, slow. DLIR: neural networks denoise almost instantly.","التلات."],
["List the four pillars of CT image quality.","Spatial resolution, contrast resolution, temporal resolution, noise.","الأربعة."],
["For each artifact (beam hardening, motion, metal) give appearance, cause and correction.","BH: dark bands/cupping, low-energy photons absorbed, BH correction + high kVp. Motion: ghosting/double edges, voluntary/involuntary motion, faster rotation + breath-hold + immobilization. Metal: dense streaks, photons fully absorbed, MAR + dual-energy + higher kVp.","جدول الأرتيفاكت."]
]},
{id:"ct3",num:3,title:"CT instrumentation and system components",slides:41,
secs:[
["CT system architecture","تركيب جهاز الـ CT",[
["<p>A CT scanner has <b>three major subsystems</b>: (1) the <b>gantry assembly</b> (x-ray tube, high-voltage components, collimators, detector array and DAS); (2) the <b>patient table (couch)</b>, which supports and positions the patient with high mechanical precision along the z-axis; (3) the <b>computer and control console</b> (controls scan parameters, reconstructs and displays images, connects to PACS).</p>","<p>جهاز الـ CT فيه <b>٣ أنظمة رئيسية</b>: (١) <b>الجانتري</b> (أنبوبة x، مكونات الجهد العالي، collimators، صف الكواشف والـ DAS)؛ (٢) <b>السرير</b> اللي بيشيل المريض ويحركه بدقة ميكانيكية عالية على محور z؛ (٣) <b>الكمبيوتر وكونسول التحكم</b> (بيتحكم في بارامترات السكان ويعمل reconstruction ويعرض الصور ويتوصل بالـ PACS).</p>"],
["<p>Accurate imaging needs tight <b>synchronization</b> of gantry rotation, x-ray exposure timing, table movement and data sampling. Even minor timing drift or misalignment in fast helical or multislice scans can cause motion blur, geometric distortion or reconstruction artifacts. Hardware demands: <b>high duty cycle and speed</b> (sub-second rotation gives high centrifugal forces and heat), <b>high dynamic range</b> (detectors must measure wide photon flux variation), and <b>reproducibility</b> (consistent output and calibration for accurate HU).</p>","<p>الصورة الدقيقة محتاجة <b>تزامن</b> محكم بين دوران الجانتري وتوقيت التعريض وحركة السرير وأخذ العينات. أي انحراف بسيط في التوقيت أو عدم محاذاة في السكانات السريعة helical/multislice بيعمل motion blur أو تشوه هندسي أو أرتيفاكت. متطلبات الهاردوير: <b>duty cycle وسرعة عالية</b> (دوران أقل من ثانية بيعمل قوى طرد وحرارة عالية)، و<b>dynamic range واسع</b> (الكواشف لازم تقيس تغير كبير في الفوتونات)، و<b>reproducibility</b> (ناتج ومعايرة ثابتين عشان HU دقيق).</p>"]],
[["gantry","Housing for the tube, detectors, collimators and DAS.","الجانتري."],["couch","Patient table moving along the z-axis.","السرير."],["z-axis","Longitudinal axis (patient length).","طول المريض."]]],
["Gantry and slip rings","الجانتري والـ slip rings",[
["<p>The gantry is a heavy circular frame with a central opening called the <b>aperture (bore)</b>, typically <b>70-80 cm</b>; wider bores (<b>85-90 cm</b>) are for radiation therapy planning, bariatric or interventional work. <b>Gantry tilt</b> angles the gantry forward or backward, typically <b>±30°</b>; in head CT it avoids direct irradiation of the eye lenses and reduces beam hardening from the skull base. Many modern multislice scanners use MPR instead of physical tilt.</p>","<p>الجانتري إطار دايري تقيل فيه فتحة في النص اسمها <b>aperture (bore)</b> وعادة <b>٧٠-٨٠ سم</b>؛ والـ bores الأوسع (<b>٨٥-٩٠ سم</b>) لتخطيط العلاج الإشعاعي والمرضى السمان والتدخلي. الـ <b>tilt</b> بيميل الجانتري لقدام أو ورا، عادة <b>±٣٠°</b>؛ في CT الراس بيتجنب تعريض عدسة العين مباشرة ويقلل beam hardening من قاع الجمجمة. كتير من أجهزة multislice الحديثة بتستخدم MPR بدل الـ tilt الفعلي.</p>"],
["<p>Rotation takes <b>0.25-0.5 s</b> per revolution and subjects heavy components (tube housing, HV tank, DAS) to <b>10-30 g and more</b> of centrifugal acceleration, so they must be balanced and securely mounted. <b>Older scanners</b> used flexible high-voltage cables that wound up in one rotation and had to unwind after each slice (stop-and-shoot): rotation reversed after each slice, speed was limited, helical scanning was impossible. <b>Slip rings</b> use concentric conductive tracks with brushes: power goes onto the rotating frame and digital data come off it with no cables twisting, so rotation is continuous in one direction and <b>helical CT is enabled</b>.</p>","<p>الدورة بتاخد <b>٠.٢٥-٠.٥ ثانية</b> وبتعرض الأجزاء التقيلة (غلاف الأنبوبة، tank الجهد العالي، DAS) لتسارع طرد <b>١٠-٣٠ g وأكتر</b> فلازم تكون متوازنة ومثبتة كويس. <b>الأجهزة القديمة</b> كانت بكابلات جهد عالي مرنة بتتلف في دورة وتفك بعد كل شريحة (stop-and-shoot): الدوران بيتعكس بعد كل شريحة، السرعة محدودة، والـ helical مستحيل. <b>الـ slip rings</b> فيها حلقات موصلة متحدة المركز وفرش: الطاقة بتروح للإطار الدوار والبيانات الرقمية بتخرج منه من غير ما كابلات تتلف، فالدوران مستمر في اتجاه واحد و<b>الـ helical CT بقى ممكن</b>.</p>"],
["<p><b>Slip-ring types:</b> high-voltage slip rings (deliver high-voltage or medium-frequency power to an on-board generator for the rotating tube); low-voltage and signal slip rings (low-voltage control power and fast digital data from DAS to the stationary computer); optical/wireless data links (high-bandwidth, handle massive multislice data rates).</p>","<p><b>أنواع الـ slip rings:</b> high-voltage slip rings (بتوصل جهد عالي أو طاقة medium-frequency لمولد على الجانتري للأنبوبة الدوارة)؛ low-voltage وsignal slip rings (طاقة تحكم واطية وبيانات رقمية سريعة من الـ DAS للكمبيوتر الثابت)؛ optical/wireless data links (عرض نطاق عالي لبيانات multislice الضخمة).</p>"]],
[["aperture","Central opening of the gantry: 70-80 cm (85-90 cm for large bore).","فتحة الجانتري."],["gantry tilt","Typically ±30°; spares eye lenses in head CT.","±٣٠°."],["slip ring","Concentric tracks and brushes; continuous rotation; enables helical CT.","الأساس للـ helical."],["stop-and-shoot","Old cable-based scanners that reversed after each slice.","القديم."]]],
["X-ray tube, generator and couch","الأنبوبة والمولد والسرير",[
["<p>CT delivers prolonged or repeated high-output exposures. Over <b>99%</b> of the electrons' kinetic energy at the anode becomes <b>heat</b> and less than <b>1%</b> becomes x-rays, so CT tubes need very high heat storage and rapid cooling. Design: <b>rotating anode</b> (spreads heat over a focal track; large, thick anodes measured in heat units or MJ); <b>liquid-metal or liquid-cooled bearings</b> (carry heat away, support high speeds); <b>dual focal spots</b> (small for spatial resolution, large for higher mA).</p>","<p>الـ CT بيدي تعريضات عالية الخرج مطولة أو متكررة. أكتر من <b>٩٩٪</b> من طاقة حركة الإلكترونات على الأنود بتبقى <b>حرارة</b> وأقل من <b>١٪</b> أشعة x، فأنابيب الـ CT محتاجة تخزين حرارة عالي جداً وتبريد سريع. التصميم: <b>anode دوار</b> (بيوزع الحرارة على مسار بؤري؛ كبير وتخين ويتقاس بـ heat units أو MJ)؛ <b>bearings من معدن سائل أو تبريد سائل</b> (بتشيل الحرارة وتتحمل السرعات العالية)؛ <b>focal spots مزدوجة</b> (صغيرة للـ resolution وكبيرة لـ mA أعلى).</p>"],
["<p><b>High-voltage generator:</b> steps up line power to high kVp across the tube and supplies filament current (mA). Modern CT uses <b>high-frequency generators</b> (often on or near the gantry) giving a nearly <b>constant potential</b>: higher average photon energy, better output efficiency, more consistent beam quality. <b>kVp</b> = maximum photon energy and penetrability (80-100 kVp can raise iodine contrast and lower dose in small patients; higher kVp for large body regions). <b>mA</b> = electrons per second, directly proportional to photon quantity. <b>mAs = mA × exposure time</b> governs noise and dose.</p>","<p><b>مولد الجهد العالي:</b> بيرفع جهد الخط لـ kVp عالي على الأنبوبة وبيدي تيار الفيلامنت (mA). الـ CT الحديث بيستخدم <b>مولدات high-frequency</b> (غالباً على أو جنب الجانتري) بتدي <b>جهد شبه ثابت</b>: طاقة فوتونات متوسطة أعلى، كفاءة خرج أحسن، جودة شعاع ثابتة. الـ <b>kVp</b> = أقصى طاقة فوتون والاختراق (٨٠-١٠٠ kVp بيزود contrast اليود ويقلل الجرعة في المرضى الصغار؛ وkVp أعلى للمناطق الكبيرة). الـ <b>mA</b> = إلكترونات في الثانية، تتناسب مباشرة مع كمية الفوتونات. <b>mAs = mA × زمن التعريض</b> بيتحكم في الضوضاء والجرعة.</p>"],
["<p><b>AEC / mA modulation:</b> automatically adjusts tube current during the scan to keep image quality consistent across body thickness. <b>Angular (x-y) modulation</b> varies mA around the 360° rotation (AP narrower vs lateral wider). <b>Longitudinal (z-axis) modulation</b> varies mA along the patient using the topogram/scout (shoulders vs lungs vs pelvis).</p>","<p><b>AEC / mA modulation:</b> بيضبط تيار الأنبوبة تلقائياً أثناء السكان عشان جودة الصورة تفضل ثابتة مع اختلاف سماكة الجسم. <b>Angular (x-y)</b> بيغير الـ mA حوالين الدورة ٣٦٠° (الـ AP أضيق والجانبي أعرض). <b>Longitudinal (z)</b> بيغير الـ mA على طول المريض حسب الـ topogram/scout (كتاف مقابل رئة مقابل حوض).</p>"],
["<p><b>Couch:</b> low-attenuation radiolucent <b>carbon fiber</b> minimizes beam attenuation and streaks; moves smoothly along z with minimal sag (in helical scans table speed determines pitch); supports heavy weight safely. <b>Positioning:</b> external <b>laser alignment lights</b> center the region of interest near the gantry isocenter. <b>Off-centering</b> misaligns the bowtie filter, alters dose distribution and slightly affects magnification and noise.</p>","<p><b>السرير:</b> <b>carbon fiber</b> شفاف للأشعة وتوهينه قليل بيقلل التوهين والـ streaks؛ بيتحرك بنعومة على z من غير ترهل (في helical سرعة السرير بتحدد الـ pitch)؛ وبيشيل وزن تقيل بأمان. <b>التمركز:</b> أنوار <b>الليزر</b> الخارجية بتمركز المنطقة المطلوبة قرب isocenter. <b>لو المريض مش في النص</b> الـ bowtie بيتلخبط، وتوزيع الجرعة بيتغير، وبيتأثر التكبير والضوضاء شوية.</p>"]],
[["heat","More than 99% of the electron energy at the anode becomes heat.","أكتر من ٩٩٪ حرارة."],["high-frequency generator","Gives nearly constant potential: better efficiency and beam quality.","جهد شبه ثابت."],["mAs","mA × exposure time; controls noise and dose.","الضوضاء والجرعة."],["AEC","Automatic mA modulation, angular and longitudinal (z).","تعديل الـ mA."],["carbon fiber couch","Low attenuation, minimizes streaks.","سرير خفيف التوهين."]]],
["Collimation and beam shaping","الـ collimation وتشكيل الشعاع",[
["<p><b>Purpose of collimation:</b> (1) defines the scan plane/volume (slice thickness or multi-row detector width); (2) reduces dose and scatter (no irradiation of adjacent tissue along z); (3) improves contrast and noise (less scatter, less haze). <b>Pre-patient (source) collimation</b> sits between the tube and the patient and shapes the beam into a narrow fan or cone, setting the z-width, avoiding unnecessary dose. <b>Post-patient (detector) collimation</b> sits between patient and detectors (often aligned with detector septa), rejects scatter at oblique angles and defines slice sensitivity; trade-off: too tight reduces geometric efficiency, too open accepts more scatter.</p>","<p><b>هدف الـ collimation:</b> (١) يحدد مستوى أو حجم السكان (سماكة الشريحة أو عرض صفوف الكواشف)؛ (٢) يقلل الجرعة والـ scatter (من غير تعريض الأنسجة المجاورة على z)؛ (٣) يحسن الـ contrast والضوضاء (scatter أقل). الـ <b>pre-patient (source) collimator</b> بين الأنبوبة والمريض وبيشكل الشعاع fan أو cone ضيق وبيحدد عرض z ويمنع جرعة زيادة. الـ <b>post-patient (detector) collimator</b> بين المريض والكواشف (غالباً مع الـ septa) وبيرفض الـ scatter المايل وبيحدد حساسية الشريحة؛ المقايضة: لو ضيق قوي بيقل geometric efficiency، ولو مفتوح بيدخل scatter أكتر.</p>"],
["<p><b>Bowtie (beam-shaping) filter:</b> thicker at the edges and thinner in the center (aluminum, Teflon or composites). Body cross-sections are thinner at the edges, so the bowtie <b>flattens the photon flux</b> across the detector array: equalizes detector signal range, reduces peripheral beam hardening and lowers surface dose to thin peripheral tissue.</p>","<p><b>الـ bowtie filter:</b> أتخن عند الحواف وأرفع في النص (ألومنيوم أو Teflon أو مركبات). الجسم أرفع عند الحواف فالـ bowtie <b>بيسوي تدفق الفوتونات</b> على صف الكواشف: بيوازن مدى إشارة الكواشف، بيقلل beam hardening الطرفي، ويقلل جرعة السطح للأنسجة الرفيعة الطرفية.</p>"]],
[["pre-patient collimator","Between tube and patient; sets beam width on z and avoids extra dose.","قبل المريض."],["post-patient collimator","Between patient and detectors; rejects scatter.","بعد المريض."],["bowtie filter","Thick edges, thin center; flattens photon flux and lowers peripheral dose.","فلتر الفيونكة."]]],
["Detectors and DAS","الكواشف والـ DAS",[
["<p><b>Role of detectors:</b> capture transmitted photons and convert them to proportional electrical signals; they need fast response to high photon rates, high stability over thousands of rotations and minimal <b>afterglow</b>. <b>Solid-state scintillation detectors</b> (dominant today): a scintillator crystal (Gd₂O₂S, CdWO₄ or rare-earth ceramic) absorbs x-rays and emits light, then a <b>photodiode</b> converts light to electrical current; high efficiency, compact, fast. <b>Xenon gas detectors</b> (historical): pressurized xenon ionization chambers divided by tungsten septa; used in earlier 3rd-generation single-slice scanners; good stability and low cost, but lower quantum efficiency at high energies and hard to scale to dense 2D arrays.</p>","<p><b>دور الكواشف:</b> بتلقط الفوتونات النافذة وتحولها لإشارات كهربية متناسبة؛ محتاجة استجابة سريعة لمعدلات فوتونات عالية، وثبات على آلاف الدورات، و<b>afterglow</b> قليل. <b>كواشف scintillation الصلبة</b> (المسيطرة دلوقتي): كريستال (Gd₂O₂S أو CdWO₄ أو سيراميك rare-earth) بيمتص الأشعة ويطلع ضوء، وبعدين <b>photodiode</b> بيحول الضوء لتيار كهربي؛ كفاءة عالية وصغيرة وسريعة. <b>كواشف غاز xenon</b> (تاريخية): غرف تأين xenon مضغوطة مقسمة بـ septa من tungsten؛ كانت في أجهزة الجيل التالت single-slice؛ ثابتة ورخيصة بس كفاءتها الكمية أقل في الطاقات العالية وصعب تعمل منها مصفوفات 2D كثيفة.</p>"],
["<p><b>Efficiency:</b> <b>geometric efficiency</b> = fraction of x-rays that strike active detector elements rather than dead space or septa; <b>quantum (intrinsic) efficiency</b> = fraction of x-rays striking an active element that are absorbed and converted. <b>Overall efficiency = geometric × quantum</b>. Higher efficiency allows lower patient dose for a given signal-to-noise ratio.</p>","<p><b>الكفاءة:</b> <b>geometric efficiency</b> = نسبة الأشعة اللي بتضرب عناصر الكاشف الفعالة مش المساحات الميتة أو الـ septa؛ <b>quantum (intrinsic) efficiency</b> = نسبة الأشعة اللي بتضرب عنصر فعال وبتتمتص وتتحول. <b>الكفاءة الكلية = geometric × quantum</b>. كفاءة أعلى = جرعة أقل لنفس signal-to-noise.</p>"],
["<p><b>1D vs 2D arrays:</b> single-slice CT has a 1D array (one row along z, one slice per rotation); multislice CT has a 2D array (multiple rows, multiple slices per rotation) with uniform or adaptive/hybrid rows combined electronically to select slice thickness. <b>DAS:</b> often mounted on the rotating gantry close to the detectors to minimize signal loss and electrical noise; outputs high-bit digital values to the reconstruction computer. <b>High sampling rate:</b> thousands of projection views per 360° rotation to prevent angular undersampling and aliasing. <b>Wide dynamic range:</b> must handle unattenuated rays (air, lung) and heavily attenuated rays (dense bone, large patients) in the same scan.</p>","<p><b>1D مقابل 2D:</b> الـ single-slice فيه array 1D (صف واحد على z، شريحة واحدة للدورة)؛ والـ multislice فيه array 2D (صفوف كتير، شرايح كتير للدورة) بصفوف uniform أو adaptive/hybrid بتتجمع إلكترونياً عشان تختار سماكة الشريحة. <b>الـ DAS:</b> غالباً على الجانتري الدوار جنب الكواشف لتقليل فقد الإشارة والضوضاء الكهربية؛ وبيطلع قيم رقمية high-bit للكمبيوتر. <b>sampling rate عالي:</b> آلاف الـ views في دورة ٣٦٠° لمنع undersampling وaliasing. <b>dynamic range واسع:</b> لازم يتعامل مع أشعة غير متوهنة (هوا، رئة) وأشعة متوهنة جداً (عظم كثيف، مرضى كبار) في نفس السكان.</p>"]],
[["scintillation detector","Crystal + photodiode; dominant in modern CT.","الكاشف الحالي."],["xenon detector","Pressurized gas ionization chamber with tungsten septa; older.","القديم."],["geometric efficiency","Fraction of x-rays hitting active detector elements.","بتضرب الفعال."],["quantum efficiency","Fraction of x-rays hitting an element that are absorbed.","بتتمتص."],["afterglow","Residual signal lag between samples (unwanted).","تأخر الإشارة."]]],
["Computer, console and hardware vs image quality","الكمبيوتر والكونسول",[
["<p><b>Computer system:</b> reconstructing high-resolution images from hundreds of projections needs massive throughput: high-speed <b>CPUs, array processors or GPUs</b> (parallel processing) for fast FBP, IR or deep learning reconstruction, and large fast RAM/storage for raw projection data and volumetric datasets. <b>Control console workflow:</b> select protocol (kVp, mA, rotation time, pitch) → scout/topogram → scan and monitor → reconstruct; windowing, MPR → DICOM series to PACS for interpretation and archival.</p>","<p><b>الكمبيوتر:</b> إعادة بناء صور عالية الـ resolution من مئات الـ projections محتاجة قدرة حسابية ضخمة: <b>CPUs أو array processors أو GPUs</b> (معالجة متوازية) لـ FBP وIR وdeep learning سريع، وRAM وتخزين كبير وسريع للـ raw data وحجوم البيانات. <b>خطوات الكونسول:</b> اختار البروتوكول (kVp وmA ووقت الدوران وpitch) ← scout/topogram ← سكان ومراقبة ← reconstruction؛ windowing وMPR ← سلسلة DICOM للـ PACS للتفسير والأرشفة.</p>"],
["<p><b>Hardware and image quality:</b> <b>spatial resolution</b> depends on focal spot size, detector element width, collimator geometry and reconstruction kernel; <b>contrast resolution and noise</b> depend on photon count (mAs/kVp), detector efficiency, scatter rejection and the reconstruction algorithm; <b>temporal resolution</b> depends mainly on gantry rotation speed plus reconstruction sector/temporal techniques.</p>","<p><b>الهاردوير وجودة الصورة:</b> الـ <b>spatial resolution</b> بيعتمد على حجم focal spot وعرض عنصر الكاشف وشكل الـ collimator والـ kernel؛ الـ <b>contrast resolution والضوضاء</b> بيعتمدوا على عدد الفوتونات (mAs/kVp) وكفاءة الكاشف ورفض scatter والـ algorithm؛ والـ <b>temporal resolution</b> بيعتمد أساساً على سرعة دوران الجانتري وتقنيات reconstruction.</p>"]],
[["array processor","Specialized hardware for fast reconstruction.","معالج للـ reconstruction."],["DICOM","Standard format of image series sent to PACS.","الصيغة القياسية."],["topogram","Scout view used to plan the scan and AEC.","الـ scout."]]]
],
flash:[
["Three major CT subsystems","Gantry assembly, patient table (couch), computer and control console."],
["What is inside the gantry?","X-ray tube, high-voltage components, collimators, detector array and DAS."],
["What must be synchronized?","Gantry rotation, x-ray exposure timing, table movement, data sampling."],
["Typical gantry aperture","70-80 cm; 85-90 cm for large-bore (therapy planning, bariatric, interventional)."],
["Gantry tilt","About ±30°; avoids irradiating the eye lenses in head CT and reduces skull base beam hardening."],
["Gantry rotation time and force","0.25-0.5 s per revolution; 10-30 g and more centrifugal acceleration."],
["Cables vs slip rings","Cables: rotation reverses after each slice, speed limited, no helical. Slip rings: continuous one-direction rotation, helical enabled."],
["Types of slip rings","High-voltage, low-voltage/signal, and optical/wireless data links."],
["Heat in CT tubes","Over 99% of electron energy becomes heat; less than 1% x-rays."],
["CT tube design features","Rotating anode, liquid-metal/liquid-cooled bearings, dual focal spots."],
["High-frequency generator","Nearly constant potential: higher average energy, better efficiency, consistent beam quality."],
["kVp, mA, mAs","kVp = max photon energy and penetration; mA = electrons per second (photon quantity); mAs = mA × time, governs noise and dose."],
["AEC","Automatic mA modulation: angular (x-y) around the rotation and longitudinal (z) using the topogram."],
["Couch material","Radiolucent carbon fiber: low attenuation, fewer streaks."],
["Effects of off-centering","Misaligned bowtie filter, altered dose distribution, slight changes in magnification and noise."],
["Purposes of collimation","Define scan plane/volume, reduce dose and scatter, improve contrast and noise."],
["Pre- vs post-patient collimator","Pre: between tube and patient, shapes the beam and z-width. Post: between patient and detectors, rejects scatter, defines slice sensitivity."],
["Bowtie filter","Thick edges, thin center; flattens flux, equalizes signal range, lowers peripheral dose and beam hardening."],
["Scintillation detector","Crystal (Gd2O2S, CdWO4, ceramic) makes light, photodiode converts to current; efficient, fast, compact."],
["Xenon gas detector","Pressurized ionization chambers with tungsten septa; earlier 3rd gen single-slice; lower efficiency at high energy; hard to scale to 2D."],
["Detector efficiency","Overall = geometric × quantum efficiency."],
["1D vs 2D detector","1D: one row, one slice per rotation (single-slice). 2D: multiple rows, multiple slices; rows combined electronically."],
["DAS requirements","Near the detectors on the gantry; high sampling rate (thousands of views per rotation) and wide dynamic range."],
["Computer hardware","High-speed CPUs, array processors or GPUs; large RAM and storage."],
["Hardware factors for image quality","Spatial resolution: focal spot, detector width, collimator, kernel. Contrast/noise: mAs/kVp, efficiency, scatter rejection, algorithm. Temporal: gantry speed."]
],
quiz:[
["Which is NOT one of the three major subsystems?",["PACS archive server","Gantry assembly","Patient table","Computer and console"],0,"The three are gantry, table and computer/console."],
["A typical gantry aperture is:",["70-80 cm","30-40 cm","120-130 cm","10 cm"],0,"Large bores are 85-90 cm."],
["Gantry tilt in head CT is useful to:",["Avoid direct irradiation of the eye lenses","Increase mAs","Remove ring artifacts","Reduce DAS noise"],0,"Typical tilt ±30°."],
["Slip rings made possible:",["Continuous rotation and helical CT","Stop-and-shoot scanning","Xenon detectors","Longer exposure times only"],0,"Cables forced a reversal after each slice."],
["What fraction of electron energy at the anode becomes x-rays?",["Less than 1%","About 50%","Over 99%","About 10%"],0,"Over 99% becomes heat."],
["Why do CT tubes have dual focal spots?",["Small for resolution, large for higher mA","To double kVp","To remove scatter","To reduce couch sag"],0,"Balance resolution against tube current capability."],
["The high-frequency generator gives:",["Nearly constant potential","Pulsed low voltage","Alternating kVp","No filament current"],0,"Better efficiency and beam quality."],
["mAs equals:",["mA × exposure time","kVp × mA","mA ÷ time","kVp × time"],0,"It governs noise and dose."],
["Angular (x-y) mA modulation varies mA:",["Around the 360° rotation","Only along z","Only with kVp","Only in helical scans"],0,"Narrower AP and wider lateral dimensions."],
["Longitudinal (z) modulation uses:",["The topogram/scout","The sinogram","The slip ring","The bowtie"],0,"E.g. shoulders vs lungs vs pelvis."],
["The CT couch is made of carbon fiber because it:",["Has low attenuation and minimizes streaks","Is heavy","Conducts heat","Blocks scatter"],0,"Radiolucent."],
["Off-center positioning mainly:",["Misaligns the bowtie filter and changes dose and noise","Doubles kVp","Removes streaks","Increases FOV"],0,"Laser lights are used to center."],
["A pre-patient collimator:",["Sets the z-width of the beam before it enters the patient","Rejects scatter after the patient","Digitizes data","Cools the tube"],0,"Post-patient collimators reject scatter."],
["The bowtie filter is:",["Thick at the edges, thin in the center","Thin at the edges, thick in the center","Uniform","Made of lead only"],0,"Body is thin at the edges and thick in the center."],
["The dominant modern CT detector is:",["Scintillator crystal + photodiode","Xenon chamber","Geiger tube","Film"],0,"Xenon is historical."],
["Overall detector efficiency is:",["Geometric × quantum efficiency","Geometric + quantum","Quantum ÷ geometric","mAs × kVp"],0,"Both fractions multiply."],
["Multislice CT differs from single-slice mainly by its:",["2D detector array","Slip ring","Couch","Bowtie"],0,"Multiple rows along z."],
["Where is the DAS mounted?",["On the rotating gantry close to the detectors","In the console room","In the couch","On the PACS"],0,"Minimizes signal loss and noise."],
["Spatial resolution depends on all EXCEPT:",["Couch length","Focal spot size","Detector element width","Reconstruction kernel"],0,"Couch length is irrelevant."]
],
recall:[
["List the three major subsystems of a CT scanner and what each does.","Gantry (tube, HV, collimators, detectors, DAS), patient table (positions the patient along z), computer/console (controls parameters, reconstructs, displays, connects to PACS).","التلات أنظمة."],
["Why must the subsystems be synchronized?","Rotation, exposure timing, table movement and sampling must be locked; timing drift or misalignment causes motion blur, geometric distortion or artifacts.","للتزامن."],
["What are the aperture size and gantry tilt?","Aperture 70-80 cm (85-90 cm for large bore); tilt ±30°.","الأرقام."],
["Compare cable-based gantries and slip-ring gantries.","Cables wind/unwind, reverse after each slice, limit speed, no helical. Slip rings: concentric tracks and brushes, continuous one-direction rotation, enable helical.","المقارنة."],
["Why do CT tubes need special design?","Prolonged heavy exposures; over 99% of energy becomes heat; so rotating anode, large heat storage, liquid-metal/cooled bearings, dual focal spots.","السخونة."],
["What are kVp, mA and mAs and what do they control?","kVp max photon energy/penetration; mA electrons per second (photon quantity); mAs = mA × time, controls noise and dose.","التلاتة."],
["Explain AEC (mA modulation).","Automatically adjusts mA to keep image quality consistent: angular (x-y) around rotation, longitudinal (z) along the patient using the topogram.","نوعين."],
["Why is the couch made of carbon fiber and why does centering matter?","Low attenuation (fewer streaks). Off-centering misaligns the bowtie, alters dose and noise; lasers help center.","الكاربون والمركزية."],
["Differentiate pre-patient and post-patient collimation.","Pre: shapes the beam and z-width before the patient. Post: between patient and detectors, rejects scatter and defines slice sensitivity.","قبل وبعد."],
["Describe the bowtie filter and its benefits.","Thick edges, thin center; flattens photon flux across detectors, reduces peripheral beam hardening, lowers surface dose.","الفلتر."],
["Compare scintillation and xenon detectors.","Scintillation: crystal + photodiode, efficient, fast, compact, current standard. Xenon: pressurized gas chambers with tungsten septa, older, lower quantum efficiency at high energy, hard to scale to 2D.","المقارنة."],
["Define geometric, quantum and overall detector efficiency.","Geometric: fraction of x-rays hitting active elements. Quantum: fraction of those absorbed. Overall = geometric × quantum.","الكفاءات."],
["Compare 1D and 2D detector arrays.","1D: single row, one slice per rotation. 2D: multiple rows, multiple slices per rotation, rows combined electronically for slice thickness.","المقارنة."],
["What are the DAS sampling rate and dynamic range requirements?","Thousands of views per 360° rotation to avoid aliasing; wide dynamic range to handle air/lung and dense bone in the same scan.","للـ DAS."]
]}
];
const NL_BIO=[
{id:"bio1",num:1,title:"Introduction to radiobiology, body composition and the cell",slides:30,
secs:[
["What is radiobiology?","يعني إيه راديوبيولوجي؟",[
["<p><b>Radiobiology</b>, in general terms, is the science that evaluates the <b>effects of radiation in living organisms</b>.</p>","<p><b>الراديوبيولوجي</b> ببساطة هو العلم اللي بيدرس <b>تأثير الإشعاع على الكائنات الحية</b>.</p>"],
["<p>In the field of <b>radiation oncology</b>, it is defined as the science that investigates the <b>interactions between ionizing radiation and living systems</b>, and the consequences of these interactions.</p>","<p>في مجال <b>علاج الأورام بالإشعاع</b> تعريفه: العلم اللي بيدرس <b>التفاعل بين الإشعاع المؤيّن والأنظمة الحية</b> ونتايج التفاعل ده.</p>"]],
[["radiobiology","Science that evaluates the effects of radiation in living organisms.","علم تأثير الإشعاع على الكائن الحي."],
["radiation oncology","Field where radiobiology studies ionizing radiation interactions with living systems.","علاج الأورام بالإشعاع."]]
],
["Five levels of body composition","مستويات تكوين الجسم الخمسة",[
["<p>The body is composed of more than 30 main components, arranged into <b>five distinct levels of increasing complexity</b>: <b>atomic, molecular, cellular, tissue-system, and whole body</b>.</p>","<p>الجسم بيتكوّن من أكتر من ٣٠ مكوّن أساسي، مترتبين في <b>٥ مستويات بتزيد في التعقيد</b>: <b>ذري، جزيئي، خلوي، نسيجي، والجسم كله</b>.</p>"]],
[["five levels","Atomic, molecular, cellular, tissue-system, whole body.","ذري، جزيئي، خلوي، نسيجي، جسم كامل."]]
],
["The atomic level","المستوى الذري",[
["<p>Elements are the <b>fundamental building blocks</b> of all biological organisms. About <b>50 of the 106 elements</b> found in nature are also found in the human body, and many are required for growth and health.</p>","<p>العناصر هي <b>لبنات البناء الأساسية</b> لكل الكائنات الحية. حوالي <b>٥٠ من ١٠٦ عناصر</b> موجودة في الطبيعة موجودة كمان في جسم الإنسان، وكتير منها ضروري للنمو والصحة.</p>"],
["<p>Four elements - <b>O, C, H and N</b> - account for <b>over 95%</b> of body mass; with seven more (<b>Na, K, P, Cl, Ca, Mg, S</b>) they comprise <b>over 99.5%</b> of body mass.</p>","<p>أربع عناصر - <b>أكسجين وكربون وهيدروجين ونيتروجين</b> - بتمثل <b>أكتر من ٩٥٪</b> من كتلة الجسم؛ ومعاهم سبعة كمان (<b>Na وK وP وCl وCa وMg وS</b>) بيوصلوا <b>لأكتر من ٩٩.٥٪</b> من كتلة الجسم.</p>"]],
[["O, C, H, N","Over 95% of body mass.","أكتر من ٩٥٪ من كتلة الجسم."],
["+7 elements","Na, K, P, Cl, Ca, Mg, S bring the total over 99.5%.","سبعة عناصر إضافية."]]
],
["The molecular level","المستوى الجزيئي",[
["<p>Chemical compounds in the body are classified into <b>five main groups</b>: <b>lipids, water, proteins, carbohydrates (glycogen), and minerals</b>.</p>","<p>المركبات الكيميائية في الجسم بتتقسم <b>لخمس مجموعات</b>: <b>دهون، مية، بروتينات، كربوهيدرات (جلايكوجين)، ومعادن</b>.</p>"],
["<p><b>Lipids</b> are compounds soluble in lipid solvents such as diethyl ether and chloroform. The most abundant lipids in humans are the <b>triacylglycerols</b> (fats).</p>","<p><b>الدهون</b> مركبات بتدوب في المذيبات الدهنية زي diethyl ether وchloroform. وأكتر دهون موجودة في الإنسان هي الـ <b>triacylglycerols</b>.</p>"],
["<p><b>Water</b> forms <b>up to 60%</b> of the adult body, mixed with electrolytes and bound to proteins and glycogen. It is distributed into <b>intracellular and extracellular</b> compartments; extracellular water has five subcompartments: <b>interstitial, plasma, connective tissue, bone, and gastrointestinal tract</b>.</p>","<p><b>المية</b> بتمثل <b>لحد ٦٠٪</b> من جسم البالغ، مختلطة بالإلكتروليتات ومرتبطة بالبروتين والجلايكوجين. متوزعة <b>داخل الخلايا وخارجها</b>؛ ومية خارج الخلية ليها ٥ أجزاء: <b>interstitial وplasma ونسيج ضام وعظم وجهاز هضمي</b>.</p>"],
["<p><b>Proteins</b> are muscle and non-muscle proteins; their mass is about <b>10.6 kg or 15.1%</b> of body mass in the reference man. <b>Carbohydrates</b>: less than 1 kg of glycogen, pooled in the <b>liver (~1% wet weight)</b> and <b>skeletal muscle (~2%)</b>. <b>Minerals</b> are about <b>5%</b> of body weight: bone minerals (mainly <b>calcium hydroxyapatite</b>) and soft-tissue minerals (Na+, K+, Cl-, HPO4--, HCO3-).</p>","<p><b>البروتينات</b> نوعين: عضلية وغير عضلية؛ كتلتها حوالي <b>١٠.٦ كيلو أو ١٥.١٪</b> من كتلة الجسم. <b>الكربوهيدرات:</b> أقل من كيلو جلايكوجين، متخزن في <b>الكبد (~١٪)</b> و<b>العضلات الهيكلية (~٢٪)</b>. <b>المعادن</b> حوالي <b>٥٪</b> من وزن الجسم: معادن العظم (أساساً <b>calcium hydroxyapatite</b>) ومعادن الأنسجة الرخوة.</p>"]],
[["water","Up to 60% of adult body mass.","لحد ٦٠٪ من الجسم."],
["protein mass","10.6 kg = 15.1% of body mass.","١٠.٦ كيلو = ١٥.١٪."],
["glycogen pools","Liver ~1% and skeletal muscle ~2% wet weight.","الكبد ١٪ والعضلات ٢٪."],
["bone mineral","Calcium hydroxyapatite [Ca3(PO4)2]3Ca(OH).","هيدروكسي أباتيت الكالسيوم."]]
],
["Cellular and tissue-system levels","المستوى الخلوي والنسيجي",[
["<p>There are more than <b>10<sup>18</sup> cells</b> in the human body, bathed in <b>extracellular fluid</b> and supported by a framework of extracellular solids. The <b>intracellular (protoplasmic) compartment</b> is the site of most metabolic processes.</p>","<p>في جسم الإنسان أكتر من <b>١٠^١٨ خلية</b>، عايمة في <b>سائل خارج الخلايا</b> ومدعومة بهيكل صلب خارجي. <b>الحيز داخل الخلية</b> هو مكان أغلب العمليات الأيضية.</p>"],
["<p>The main tissue-system components are <b>adipose tissue, skeletal muscle, bone, visceral organs, and brain</b>. Adipose tissue is further divided into <b>subcutaneous, visceral, yellow marrow, and interstitial</b> subcomponents.</p>","<p>المكوّنات النسيجية الأساسية: <b>النسيج الدهني، العضلات الهيكلية، العظم، الأحشاء، والمخ</b>. والنسيج الدهني بيتقسم لـ <b>تحت الجلد، حشوي، نخاع أصفر، وخلالي</b>.</p>"]],
[["cell count","Over 10^18 cells in the human body.","أكتر من ١٠^١٨ خلية."],
["tissue systems","Adipose, skeletal muscle, bone, visceral organs, brain.","دهني، عضلات، عظم، أحشاء، مخ."]]
],
["Cell structure and specialization","تركيب الخلية وتخصصها",[
["<p>The basic structures of all organisms are formed from <b>cells</b>, the main structural component of tissues, reflecting all features of life. All cells have <b>generally similar structures</b>, but they <b>specialize</b> according to the tissue they belong to and its functions.</p>","<p>التراكيب الأساسية لكل الكائنات بتتكوّن من <b>خلايا</b>، وهي المكوّن الأساسي للأنسجة وبتعكس كل صفات الحياة. كل الخلايا ليها <b>تركيب متشابه</b>، لكن بت<b>تخصص</b> حسب النسيج اللي موجودة فيه ووظيفته.</p>"]],
[["cell specialization","Similar structure, specialized by tissue location and function.","تخصص حسب النسيج."]]
],
["Prokaryotic vs eukaryotic cells","الخلايا بدائية النواة وحقيقية النواة",[
["<p><b>Prokaryotic cells</b> (bacteria, blue-green algae): surrounded by a cellular membrane, have ribosomes, have <b>no nucleus</b> and <b>no membranous organelles</b> (no mitochondria); their DNA is <b>scattered in the cytoplasm</b>, and vital functions occur in the cytoplasm and membrane.</p>","<p><b>الخلايا بدائية النواة</b> (البكتيريا والطحالب): محاطة بغشاء خلوي، عندها ribosomes، <b>مفيش نواة</b> و<b>مفيش عضيات غشائية</b> (يعني مفيش mitochondria)؛ الـ DNA <b>منتشر في السيتوبلازم</b>، والوظايف الحيوية بتحصل في السيتوبلازم والغشاء.</p>"],
["<p><b>Eukaryotic cells</b> have a <b>real nucleus</b> holding the chromosomes (DNA + proteins), and <b>membranous organelles</b> in their cytoplasm. They are more highly developed: the cells of <b>animals, plants and fungi</b>, and they divide by <b>mitosis</b>.</p>","<p><b>الخلايا حقيقية النواة</b> عندها <b>نواة حقيقية</b> فيها الكروموسومات (DNA + بروتينات)، و<b>عضيات غشائية</b> في السيتوبلازم. وهي أكتر تطوراً: خلايا <b>الحيوان والنبات والفطريات</b>، وبتنقسم بالـ <b>mitosis</b>.</p>"]],
[["prokaryotic","No nucleus, no membranous organelles, DNA scattered in cytoplasm.","مفيش نواة ولا عضيات غشائية."],
["eukaryotic","Real nucleus, membranous organelles, divides by mitosis.","نواة حقيقية وعضيات."]]
],
["Cytoplasm and mitochondria","السيتوبلازم والميتوكوندريا",[
["<p>The <b>cytoplasm</b> is a <b>semifluid matrix</b> filling the space between the cell membrane and the nucleus; it acts as a transparent mass, and <b>all vital events occur in it</b>.</p>","<p>الـ <b>سيتوبلازم</b> <b>مصفوفة شبه سائلة</b> بتمسح الفراغ بين غشاء الخلية والنواة؛ كتلة شفافة، و<b>كل الأحداث الحيوية بتحصل فيه</b>.</p>"],
["<p><b>Mitochondria</b> are ellipsoidal organelles, <b>2-3 µm long and 0.5 µm in diameter</b>. They are the <b>energy-generating unit</b> of the cell: energy is released by breaking the chemical bonds of organic molecules.</p>","<p>الـ <b>ميتوكوندريا</b> عضيات بيضاوية، طولها <b>٢-٣ ميكرون وقطرها ٠.٥ ميكرون</b>. وهي <b>وحدة توليد الطاقة</b> في الخلية: الطاقة بتتحرر بكسر الروابط الكيميائية للجزيئات العضوية.</p>"]],
[["cytoplasm","Semifluid matrix between membrane and nucleus; site of vital events.","مصفوفة شبه سائلة."],
["mitochondria","2-3 µm x 0.5 µm; energy-generating unit of the cell.","وحدة توليد الطاقة."]]
],
["Golgi, ER, ribosomes and lysosomes","جولجي والشبكة الإندوبلازمية والريبوسومات والليزوسومات",[
["<p>The <b>Golgi apparatus</b> is a combination of membranous tubes or saccules <b>close to the nucleus</b>; it stores proteins secreted by the cell and performs <b>secretion and packing</b>.</p>","<p><b>جهاز جولجي</b> مجموعة أنابيب أو أكياس غشائية <b>قريبة من النواة</b>؛ بيخزّن البروتينات اللي الخلية بتفرزها وبيقوم بـ <b>الإفراز والتعبئة</b>.</p>"],
["<p>The <b>endoplasmic reticulum (ER)</b> is a complex serial channel system between the cell membrane and the nuclear membrane; it circulates nutrition in the cytoplasm and <b>synthesizes lipids and steroid hormones</b>. It is rough (with ribosomes) or smooth.</p>","<p>الـ <b>شبكة إندوبلازمية</b> نظام قنوات متسلسل معقّد بين غشاء الخلية والغشاء النووي؛ بتوزّع الغذاء في السيتوبلازم و<b>بتصنّع الدهون والهرمونات الستيرويدية</b>. نوعين: خشنة (عليها ribosomes) وملساء.</p>"],
["<p><b>Ribosomes</b> lie along ER channels and scattered in the cytoplasm; they are <b>65% RNA and 35% protein</b>, and they perform <b>protein synthesis</b>. The ER then sends the proteins to intracellular or extracellular regions.</p>","<p>الـ <b>ريبوسومات</b> موجودة على قنوات الشبكة ومنتشرة في السيتوبلازم؛ تركيبها <b>٦٥٪ RNA و٣٥٪ بروتين</b>، ووظيفتها <b>تصنيع البروتين</b>. والشبكة الإندوبلازمية بتوصّل البروتينات لداخل الخلية أو خارجها.</p>"],
["<p><b>Lysosomes</b> are round, membrane-bound organelles containing <b>hydrolytic enzymes</b>; they perform <b>digestion</b> inside the cell, clearing excessive or harmful intracellular structures.</p>","<p>الـ <b>ليزوسومات</b> عضيات كروية محاطة بغشاء فيها <b>إنزيمات هاضمة (hydrolytic)</b>؛ وظيفتها <b>الهضم</b> جوه الخلية وتنظيف التراكيب الزايدة أو الضارة.</p>"]],
[["Golgi apparatus","Stores secreted proteins; secretion and packing near the nucleus.","تخزين وتعبئة البروتين."],
["ribosome","65% RNA + 35% protein; site of protein synthesis.","٦٥٪ RNA و٣٥٪ بروتين."],
["lysosome","Round organelle with hydrolytic enzymes; intracellular digestion.","إنزيمات هاضمة."]]
],
["The cell nucleus","نواة الخلية",[
["<p>The <b>nucleus</b> has a granular and fibrous structure and holds <b>most of the genetic information</b> within chromosomes: long, linear, folded DNA molecules packaged with proteins such as <b>histones</b>. Its role is to <b>maintain gene integrity</b> and control cellular functions by regulating gene expression.</p>","<p>الـ <b>نواة</b> تركيبها حبيبي وليفي وفيها <b>أغلب المعلومات الوراثية</b> جوه الكروموسومات: جزيئات DNA طويلة مطوية مع بروتينات زي الـ <b>histones</b>. وظيفتها <b>الحفاظ على سلامة الجينات</b> والتحكم في وظايف الخلية بتنظيم التعبير الجيني.</p>"],
["<p>The <b>nuclear membrane</b> is the outer covering of the nucleus and contains <b>pores</b>; ribosomes are stuck to it. The <b>nucleolus</b> is the center of the nucleus and synthesizes <b>proteins and ribosomes</b>. The <b>nuclear matrix</b> fills the space between chromatin and nucleus and contains proteins and ions.</p>","<p>الـ <b>غشاء النووي</b> هو الغطاء الخارجي للنواة وفيه <b>مسام (pores)</b>؛ والريبوسومات ملزوقة فيه. الـ <b>نيوكليولا (nucleolus)</b> هي مركز النواة وبتصنّع <b>البروتينات والريبوسومات</b>. الـ <b>مصفوفة النووية</b> بتمسح الفراغ بين الكروماتين والنواة وفيها بروتينات وأيونات.</p>"]],
[["histones","Proteins packaging the long DNA molecules into chromosomes.","بروتينات تغليف الـ DNA."],
["nucleolus","Center of the nucleus; synthesizes proteins and ribosomes.","مركز النواة."]]
],
["Chromatin and chromosomes","الكروماتين والكروموسومات",[
["<p><b>Chromatin</b> is the structure that <b>transforms into chromosomes during division</b>. During most of the cell cycle, chromosomes exist as a complex of <b>DNA and proteins</b> termed chromatin.</p>","<p>الـ <b>كروماتين</b> هو التركيب اللي <b>بيتحوّل لكروموسومات وقت الانقسام</b>. وأغلب دورة حياة الخلية، الكروموسومات موجودة على هيئة مركّب من <b>DNA وبروتينات</b> اسمه كروماتين.</p>"],
["<p>A chromosome has a <b>chromatid, centromere, short arm and long arm</b>, and measures <b>0.2-20 µm</b>. DNA molecules combine with proteins to form chromatin; chromatins pair during division to become <b>chromatids</b>, and chromatids combine to form <b>chromosomes</b>. A small number of cellular genes are found in the <b>mitochondria</b>.</p>","<p>الكروموسوم فيه <b>كروماتيد وcentromere وذراع قصيرة وذراع طويلة</b>، وطوله <b>٠.٢-٢٠ ميكرون</b>. الـ DNA بيتحد مع البروتينات ويكوّن كروماتين؛ الكروماتين بيتزاوج وقت الانقسام ويبقى <b>كروماتيدات</b>، والكروماتيدات بتتحد وتكوّن <b>كروموسومات</b>. وفي شوية جينات قليلة موجودة في الـ <b>ميتوكوندريا</b>.</p>"]],
[["chromatin","DNA + protein complex that becomes chromosomes during division.","DNA + بروتين."],
["chromosome parts","Chromatid, centromere, short arm, long arm; 0.2-20 µm.","كروماتيد ومركز وذراعين."]]
],
["The cell cycle","دورة الخلية",[
["<p>Cells grow until they reach a certain size, then divide. The cycle has two parts: <b>mitosis</b> (the division phase) and <b>interphase</b> (no division). Interphase is <b>very long</b> in some cells, and some cells <b>never divide</b> during the organism's life (e.g. <b>neurons</b>).</p>","<p>الخلية بتكبر لحد ما توصل لحجم معين وبعدين تنقسم. الدورة فيها جزأين: <b>mitosis</b> (مرحلة الانقسام) و<b>interphase</b> (مفيش انقسام). الـ interphase <b>طويلة جداً</b> في بعض الخلايا، وبعض الخلايا <b>مبتنقسمش خالص</b> طول عمر الكائن (زي <b>الخلايا العصبية</b>).</p>"]],
[["interphase","Non-division phase; very long; neurons never divide.","مرحلة بدون انقسام."]]
],
["Mitosis: prophase and metaphase","الانقسام الميتوزي: الطور الأول والطور الاستوائي",[
["<p><b>Prophase:</b> the nuclear membrane and endoplasmic reticulum <b>disappear</b>; chromosomes <b>shorten and thicken</b>; centrosomes move towards <b>opposite poles</b>; the nucleolus disappears; <b>spindle</b> fibers form from the poles to the center.</p>","<p><b>الطور الأول (prophase):</b> الغشاء النووي والشبكة الإندوبلازمية <b>بيختفوا</b>؛ الكروموسومات <b>بتقصر وتسمن</b>؛ الـ centrosomes بتتحرك <b>لقطبين متضادين</b>؛ النيوكليولا بتختفي؛ وألياف الـ <b>مغزل (spindle)</b> بتتكوّن من القطبين للمركز.</p>"],
["<p><b>Metaphase:</b> chromosomes shorten and thicken further; sister chromatids are held together by <b>centromeres</b>; chromosomes arrange <b>side-by-side in the equatorial plane</b> and attach to spindle fibers by their centromeres.</p>","<p><b>الطور الاستوائي (metaphase):</b> الكروموسومات بتقصر وتسمن أكتر؛ الكروماتيدات الشقيقة متماسكة بالـ <b>centromeres</b>؛ الكروموسومات بترصف <b>جنب بعض في المستوى الاستوائي</b> وبتمسك في ألياف المغزل من الـ centromeres بتاعتها.</p>"]],
[["prophase","Membrane and ER disappear; chromosomes condense; spindle forms.","اختفاء الغشاء وتكوّن المغزل."],
["metaphase","Chromosomes line up on the equatorial plane.","رصّ استوائي."]]
],
["Mitosis: anaphase and telophase","الطور الانفصالي والطور النهائي",[
["<p><b>Anaphase:</b> contraction and relaxation of the spindle fibers <b>breaks the centromeres</b> locking the chromatids together; the <b>sister chromatids separate</b> and move to opposite poles.</p>","<p><b>الطور الانفصالي (anaphase):</b> انقباض وانبساط ألياف المغزل <b>بيكسر الـ centromeres</b> اللي قافلة الكروماتيدات؛ <b>الكروماتيدات الشقيقة بتتفصل</b> وتتحرك لقطبين متضادين.</p>"],
["<p><b>Telophase:</b> chromosomes stop moving and become <b>chromatin</b> again; spindle fibers disappear; the <b>nucleolus and nuclear membrane reappear</b>; RNA and protein synthesis restart; the ER takes shape again; <b>cytogenesis</b> occurs and division finishes.</p>","<p><b>الطور النهائي (telophase):</b> الكروموسومات بتقف وبترجع <b>كروماتين</b>؛ ألياف المغزل بتختفي؛ <b>النيوكليولا والغشاء النووي بيرجعوا</b>؛ تصنيع الـ RNA والبروتين بيرجع يشتغل؛ الشبكة الإندوبلازمية بترجع لشكلها؛ وبيحصل <b>cytogenesis</b> والانقسام بيخلص.</p>"]],
[["anaphase","Centromeres break; sister chromatids move to opposite poles.","انفصال الكروماتيدات."],
["telophase","Chromatin reforms; membrane and nucleolus reappear; cytogenesis.","رجوع الغشاء والانقسام يخلص."]]
],
["Interphase: G1, S, G2 and G0","مراحل الـ interphase",[
["<p>Interphase is the <b>preparation phase</b> for redivision and the <b>longest phase</b> of the cell cycle; in a human skin cell it lasts about <b>22 hours</b>.</p>","<p>الـ interphase هي <b>مرحلة التجهيز</b> لإعادة الانقسام و<b>أطول مرحلة</b> في دورة الخلية؛ في خلية جلد إنسان بتوصل حوالي <b>٢٢ ساعة</b>.</p>"],
["<p><b>G1 (Gap 1):</b> just after cytogenesis; the <b>longest stage</b>; RNA synthesis and tissue functions continue at their highest levels, and cell growth occurs. Cells that lost the ability to divide (muscle, nerve) stay functioning in this stage.</p>","<p><b>G1:</b> بعد الـ cytogenesis على طول؛ <b>أطول مرحلة</b>؛ تصنيع الـ RNA والوظايف النسيجية في أعلى مستوياتها، والخلية بتكبر. الخلايا اللي فقدت القدرة على الانقسام (عضلات وأعصاب) بتفضل شغالة في المرحلة دي.</p>"],
["<p><b>S (Synthesis):</b> DNA is <b>duplicated</b> and the number of chromatins doubles (<b>replication</b>); the most intense protein synthesis happens here; centromere duplication follows an observed order.</p>","<p><b>S:</b> الـ DNA <b>بيتضاعف</b> وعدد الكروماتين بيزيد للضعف (<b>replication</b>)؛ وأعنف تصنيع بروتين بيحصل هنا؛ وتضاعف الـ centromere بيحصل بترتيب ملحوظ.</p>"],
["<p><b>G2 (Gap 2):</b> division-related enzymes are synthesized; the number of organelles increases; DNA synthesis finishes but RNA synthesis continues; centrosome synthesis finishes and they start moving to opposite poles.</p>","<p><b>G2:</b> إنزيمات الانقسام بتتصنّع؛ عدد العضيات بيزيد؛ تصنيع الـ DNA بيخلص لكن الـ RNA لسه شغال؛ تصنيع الـ centrosomes بيخلص وبتبدأ تتحرك لقطبين متضادين.</p>"],
["<p><b>G0 phase:</b> the cell <b>transiently stops</b> its activities; some genes in the DNA become <b>covered with proteins</b>.</p>","<p><b>مرحلة G0:</b> الخلية <b>بتوّقف مؤقتاً</b> أنشطتها؛ وبعض الجينات في الـ DNA <b>بتتغطى ببروتينات</b>.</p>"]],
[["G1","Longest stage; growth, RNA synthesis at highest level.","أطول مرحلة."],
["S phase","DNA replication; chromatin number doubles.","تضاعف الـ DNA."],
["G2","Division enzymes made; DNA synthesis ends, RNA continues.","تجهيز الانقسام."],
["G0","Transient stop; some genes covered by proteins.","توقف مؤقت."]]
],
["Radiosensitivity through the cell cycle","حساسية الخلية للإشعاع حسب المرحلة",[
["<p>The radiosensitivity of a cell is <b>fourfold greater during mitosis</b> than during interphase. The <b>most radiosensitive stages</b> are <b>early G2 and the mitotic (M) stage</b>.</p>","<p>حساسية الخلية للإشعاع بتبقى <b>أربع أضعاف وقت الـ mitosis</b> مقارنة بالـ interphase. و<b>أكتر مراحل حساسية</b> هي <b>أول G2 ومرحلة الانقسام M</b>.</p>"],
["<p><b>Radioresistance is high in the S, late G1 and G0 phases</b>. The resistance of the S phase is due to the <b>large amounts of synthesis enzymes</b> present, which can <b>rapidly repair DNA</b>.</p>","<p><b>المقاومة للإشعاع عالية في مراحل S وآخر G1 وG0</b>. ومقاومة مرحلة S سببها <b>كميات كبيرة من إنزيمات التصنيع</b> الموجودة، اللي عندها قدرة على <b>إصلاح الـ DNA بسرعة</b>.</p>"]],
[["most sensitive","Early G2 and M (mitosis); 4x more sensitive than interphase.","أول G2 وM."],
["most resistant","S, late G1, G0 (S has many repair enzymes).","S وآخر G1 وG0."]]
],
["Oncogenes and carcinogenesis","الأونكوجينات وتكوّن السرطان",[
["<p>Cell proliferation is a normal function, balanced by cell death so no excessive increase occurs. Replication is prompted by extrinsic biochemical signals and regulated by inner and outer growth factors.</p>","<p>تكاثر الخلايا وظيفة طبيعية، ومتوازن بموت الخلايا عشان ميحصلش زيادة مفرطة. الانقسام بيتفعل بإشارات كيميائية خارجية وبيتنظم بعوامل نمو داخلية وخارجية.</p>"],
["<p><b>Oncogenes</b> are genes that are <b>mutated or produced in abnormally excessive amounts</b>, and they easily transform normal cells into <b>cancer cells</b>.</p>","<p>الـ <b>أونكوجينات (oncogenes)</b> هي جينات <b>حصل لها طفرة أو اتصنّعت بكميات مفرطة غير طبيعية</b>، وبتحوّل الخلايا الطبيعية لـ <b>خلايا سرطانية</b> بسهولة.</p>"],
["<p>The development of cancer at the cellular level is called <b>carcinogenesis</b>. Its basis is a <b>combination of mutations</b> affecting cell survival, growth control and differentiation. These changes cause <b>rapid, uncontrolled proliferation</b> of tumor cells, spread to surrounding tissues, survival in specific microenvironments, and the ability to <b>metastasize</b>.</p>","<p>تكوّن السرطان على مستوى الخلية اسمه <b>carcinogenesis</b>. وأساسه <b>مجموعة طفرات</b> بتأثر على بقاء الخلية والتحكم في النمو والتمايز. التغييرات دي بتسبب <b>تكاثر سريع غير متحكم فيه</b> لخلايا الورم، وانتشارها للأنسجة المحيطة، وقدرتها على العيش في بيئات معينة و<b>الانتشار البعيد (metastasis)</b>.</p>"]],
[["oncogene","Mutated or over-produced gene that transforms normal cells into cancer cells.","جين متحوّر بيسبب سرطان."],
["carcinogenesis","Cancer development at the cellular level from combined mutations.","تكوّن السرطان خلوياً."]]
]
],
flash:[
["Radiobiology definition","The science that evaluates the effects of radiation in living organisms."],
["Radiobiology in radiation oncology","Science investigating interactions between ionizing radiation and living systems and their consequences."],
["Five levels of body composition","Atomic, molecular, cellular, tissue-system, whole body."],
["Four elements over 95% of body mass","O, C, H, N; with Na, K, P, Cl, Ca, Mg, S they exceed 99.5%."],
["Five molecular groups","Lipids, water, proteins, carbohydrates (glycogen), minerals."],
["Water in the adult body","Up to 60%; intracellular and extracellular compartments."],
["Protein mass","10.6 kg = 15.1% of body mass in reference man."],
["Glycogen pools","Liver (~1% wet weight) and skeletal muscle (~2%)."],
["Main bone mineral","Calcium hydroxyapatite."],
["Number of cells in the human body","Over 10^18 cells."],
["Prokaryotic cells","No nucleus, no membranous organelles, DNA scattered in cytoplasm (bacteria, blue-green algae)."],
["Eukaryotic cells","Real nucleus, membranous organelles; divide by mitosis (animals, plants, fungi)."],
["Mitochondria","2-3 µm x 0.5 µm; the energy-generating unit of the cell."],
["Ribosome composition","65% RNA and 35% protein; site of protein synthesis."],
["Lysosome","Round membrane-bound organelle with hydrolytic enzymes; intracellular digestion."],
["Nucleolus","Center of the nucleus; synthesizes proteins and ribosomes."],
["Chromatin","DNA + protein complex that transforms into chromosomes during division."],
["Four stages of mitosis","Prophase, metaphase, anaphase, telophase."],
["Interphase stages","G1, S, G2 (plus G0 resting); about 22 h in a human skin cell."],
["S phase","DNA duplicates; chromatin number doubles (replication)."],
["Most radiosensitive phases","Early G2 and M; sensitivity in mitosis is fourfold higher than interphase."],
["Most radioresistant phases","S, late G1 and G0; S resists thanks to abundant DNA-repair enzymes."],
["Oncogenes","Mutated or excessively produced genes that transform normal cells into cancer cells."],
["Carcinogenesis","Cancer development at the cellular level from combined mutations of survival, growth and differentiation control."]
],
quiz:[
["Radiobiology in the field of radiation oncology investigates:",["Interactions between ionizing radiation and living systems","X-ray tube design","Film processing chemistry","Patient positioning"],0,"التعريف: تفاعل الإشعاع المؤين مع الأنظمة الحية ونتائجه."],
["The five levels of body composition in increasing complexity are:",["Atomic, molecular, cellular, tissue-system, whole body","Cellular, atomic, whole body, tissue, molecular","Molecular, atomic, cellular, whole body, tissue","Tissue, cellular, molecular, atomic, whole body"],0,"ذري، جزيئي، خلوي، نسيجي، جسم كامل."],
["Which four elements account for over 95% of body mass?",["O, C, H, N","Na, K, Cl, Ca","Fe, Zn, Cu, Mg","P, S, Mg, K"],0,"أكسجين وكربون وهيدروجين ونيتروجين."],
["Water forms up to what percentage of the adult human body?",["60%","20%","40%","80%"],0,"لحد ٦٠٪."],
["The main constituent of bone minerals is:",["Calcium hydroxyapatite","Glycogen","Triacylglycerol","Chloroform"],0,"هيدروكسي أباتيت الكالسيوم."],
["Proteins represent about what share of body mass in the reference man?",["15.1%","5%","30%","60%"],0,"١٠.٦ كيلو = ١٥.١٪."],
["The number of cells in the human body is over:",["10^18","10^6","10^10","10^14"],0,"أكتر من ١٠^١٨ خلية."],
["A prokaryotic cell is characterized by:",["No nucleus and no membranous organelles","A real nucleus","Many mitochondria","Division by mitosis"],0,"البكتيريا: مفيش نواة ولا عضيات غشائية."],
["The energy-generating unit of the cell is the:",["Mitochondrion","Lysosome","Golgi apparatus","Nucleolus"],0,"الميتوكوندريا بتكسر الروابط الكيميائية وتطلع طاقة."],
["Ribosomes are composed of:",["65% RNA and 35% protein","50% DNA and 50% protein","100% protein","65% protein and 35% RNA"],0,"٦٥٪ RNA و٣٥٪ بروتين."],
["The organelle that performs intracellular digestion with hydrolytic enzymes is the:",["Lysosome","Ribosome","Mitochondrion","Centriole"],0,"الليزوسوم فيه إنزيمات هاضمة."],
["The nucleolus is the site of synthesis of:",["Proteins and ribosomes","Lipids and steroids","Glycogen","Hydrolytic enzymes"],0,"النيوكليولا في مركز النواة وبتصنع بروتينات وريبوسومات."],
["During mitosis, sister chromatids separate and move to opposite poles in:",["Anaphase","Prophase","Metaphase","Telophase"],0,"الـ centromeres بتتكسر في الـ anaphase."],
["DNA is duplicated during which interphase stage?",["S","G1","G2","G0"],0,"S = synthesis: الـ DNA بيتضاعف."],
["The most radiosensitive stages of the cell cycle are:",["Early G2 and M","S and late G1","G0 and S","Late G1 and G0"],0,"أول G2 والانقسام M أعلى حساسية."],
["The resistance of the S phase to radiation is due to:",["Large amounts of synthesis enzymes that rapidly repair DNA","Absence of DNA","Thick cell membrane","Lack of water"],0,"إنزيمات التصنيع الكتيرة بتصلح الـ DNA بسرعة."],
["Oncogenes are genes that:",["Are mutated or excessively produced and transform normal cells into cancer cells","Repair DNA after radiation","Stop cell division","Produce ribosomes"],0,"جينات متحورة أو مفرطة الإنتاج بتحول الخلية لسرطان."],
["Carcinogenesis is based on:",["A combination of mutations affecting survival, growth control and differentiation","A single vitamin deficiency","Normal mitosis","G0 arrest only"],0,"مجموعة طفرات في البقاء والنمو والتمايز."]
],
recall:[
["Define radiobiology in general terms and in radiation oncology.","General: the science that evaluates the effects of radiation in living organisms. In radiation oncology: the science investigating interactions between ionizing radiation and living systems and their consequences.","التعريفين."],
["List the five levels of body composition.","Atomic, molecular, cellular, tissue-system, whole body.","خمس مستويات."],
["Which elements make up over 95% and over 99.5% of body mass?","O, C, H, N are over 95%; adding Na, K, P, Cl, Ca, Mg, S exceeds 99.5%.","أربعة + سبعة."],
["List the five main molecular groups of the body.","Lipids, water, proteins, carbohydrates (glycogen), minerals.","دهون ومية وبروتين وكربوهيدرات ومعادن."],
["Compare prokaryotic and eukaryotic cells.","Prokaryotic: no nucleus, no membranous organelles, DNA scattered in cytoplasm. Eukaryotic: real nucleus, membranous organelles, divide by mitosis.","المقارنة."],
["Give the function of mitochondria, ribosomes, lysosomes and Golgi apparatus.","Mitochondria: energy generation. Ribosomes: protein synthesis (65% RNA, 35% protein). Lysosomes: intracellular digestion by hydrolytic enzymes. Golgi: storage, secretion and packing of proteins.","وظيفة كل عضية."],
["Describe the relationship between DNA, chromatin, chromatids and chromosomes.","DNA combines with proteins (histones) to form chromatin; chromatins pair during division to become chromatids; chromatids combine to form chromosomes.","DNA ثم كروماتين ثم كروماتيد ثم كروموسوم."],
["List the four stages of mitosis and one key event of each.","Prophase: membrane and ER disappear, spindle forms. Metaphase: chromosomes line up on the equatorial plane. Anaphase: centromeres break, sister chromatids separate. Telophase: chromatin reforms, membrane and nucleolus reappear, cytogenesis.","أربع مراحل وحدث لكل واحدة."],
["Describe the stages of interphase.","G1: longest, growth and RNA synthesis. S: DNA duplication (replication). G2: division enzymes synthesized, DNA synthesis ends. G0: transient stop, some genes covered by proteins.","G1 وS وG2 وG0."],
["Which cell cycle phases are most radiosensitive and which are most resistant, and why?","Most sensitive: early G2 and M (fourfold more sensitive than interphase). Most resistant: S, late G1, G0; the S phase resists because of abundant synthesis enzymes that rapidly repair DNA.","الحساسة والمقاومة والسبب."],
["What are oncogenes and what is carcinogenesis?","Oncogenes are mutated or excessively produced genes that transform normal cells into cancer cells. Carcinogenesis is cancer development at the cellular level, based on combined mutations affecting cell survival, growth control and differentiation.","أونكوجينات وتكوّن السرطان."]
]
},
{id:"bio2",num:2,title:"Types of ionizing radiation and cellular effects",slides:32,
secs:[
["Excitation vs ionization","الإثارة مقابل التأيين",[
["<p>Absorption of radiation energy in biologic material may lead to <b>excitation</b> or <b>ionization</b>. <b>Excitation</b> raises an electron to a higher energy level <b>without ejecting it</b>. <b>Ionization</b> happens when the radiation has enough energy to <b>eject one or more orbital electrons</b> from the atom or molecule; that radiation is called <b>ionizing radiation</b>.</p>","<p>امتصاص طاقة الإشعاع في المادة الحية ممكن يؤدي لـ <b>إثارة (excitation)</b> أو <b>تأيين (ionization)</b>. <b>الإثارة</b> بترفع الإلكترون لمستوى طاقة أعلى <b>من غير ما يتطرد</b>. <b>التأيين</b> بيحصل لما الإشعاع يبقى عنده طاقة كافية <b>يطرد إلكترون أو أكتر</b> من الذرة أو الجزيء؛ والإشعاع ده اسمه <b>إشعاع مؤيّن</b>.</p>"],
["<p>The important characteristic of ionizing radiation is the <b>localized release of large amounts of energy</b>. The energy dissipated per ionizing event is about <b>33 eV</b>, more than enough to break a strong chemical bond (a <b>C=C bond is 4.9 eV</b>).</p>","<p>أهم خاصية للإشعاع المؤين هي <b>إطلاق كمية طاقة كبيرة في مكان محدد</b>. الطاقة المفروغة في كل حدث تأيين حوالي <b>٣٣ إلكترون فولت</b>، وهي أكتر من كافية لكسر رابطة كيميائية قوية (رابطة <b>C=C بتحتاج ٤.٩ eV</b> بس).</p>"]],
[["excitation","Electron raised to a higher level without ejection.","رفع إلكترون بدون طرد."],
["ionization","Ejection of orbital electrons; ~33 eV per event.","طرد إلكترونات؛ ٣٣ eV."]]
],
["Two classes of ionizing radiation","تصنيف الإشعاع المؤين",[
["<p>Ionizing radiations are classified as <b>electromagnetic</b> or <b>particulate</b> radiations. Most experiments with biologic systems involve <b>x-rays or gamma rays</b>, two forms of electromagnetic radiation.</p>","<p>الإشعاع المؤين بيتصنّف لـ <b>كهرومغناطيسي</b> أو <b>جسيمي (particulate)</b>. وأغلب التجارب على الأنظمة الحية بتستخدم <b>أشعة x أو جاما</b>، وهما شكلين من الإشعاع الكهرومغناطيسي.</p>"]],
[["classification","Electromagnetic (x, gamma) or particulate (electrons, protons, alpha, neutrons, heavy ions).","كهرومغناطيسي أو جسيمي."]]
],
["X-rays vs gamma rays","أشعة إكس مقابل جاما",[
["<p>X- and gamma rays <b>do not differ in nature or properties</b>; the name reflects <b>how they are produced</b>. <b>X-rays are produced extranuclearly</b>: electrons are accelerated to high energy and stopped abruptly in a target, usually <b>tungsten or gold</b>; part of their kinetic energy converts to x-rays. <b>Gamma rays are produced intranuclearly</b>: emitted by radioactive isotopes as the excess energy of an unstable nucleus that decays to a stable form.</p>","<p>أشعة x وجاما <b>مفيش فرق بينهم في الطبيعة أو الخواص</b>؛ الاسم بيعبّر عن <b>طريقة الإنتاج</b>. <b>أشعة x بتتنتج خارج النواة</b>: إلكترونات بتتسرّع لطاقة عالية وبتتوقف فجأة في هدف غالباً <b>تنجستن أو دهب</b>؛ جزء من طاقة حركتها بيتحوّل لأشعة x. <b>أشعة جاما بتتنتج داخل النواة</b>: بتنبعث من النظائر المشعة كطاقة زائدة لنواة غير مستقرة بتتحلل لشكل مستقر.</p>"]],
[["x-rays","Produced extranuclearly (electron acceleration + abrupt stop in a target).","خارج النواة."],
["gamma rays","Produced intranuclearly (radioactive decay of unstable nuclei).","داخل النواة."]]
],
["Photons and the electromagnetic spectrum","الفوتونات والطيف الكهرومغناطيسي",[
["<p>X-rays, radio waves, radar, radiant heat and visible light are all electromagnetic radiation: they share the <b>same velocity c</b> but differ in <b>wavelength and frequency</b>. X and gamma rays occupy the <b>short-wavelength end</b> of the spectrum.</p>","<p>أشعة x والراديو والرادار والحرارة المشعة والضوء المرئي كلها إشعاع كهرومغناطيسي: نفس <b>السرعة c</b> لكن مختلفين في <b>الطول الموجي والتردد</b>. وأشعة x وجاما موجودة في <b>طرف الطول الموجي القصير</b> من الطيف.</p>"],
["<p>X-rays are streams of <b>photons</b>, packets of energy: <b>E = h&#957; = 12.4 / &#955;</b>. Long wavelength means small frequency and <b>small photon energy</b>; short wavelength means large frequency and <b>large photon energy</b>. Example: a wavelength of <b>0.1 &#8491; corresponds to 124 keV</b>.</p>","<p>أشعة x عبارة عن سيل من <b>الفوتونات</b>، حزم من الطاقة: <b>E = h&#957; = 12.4 / &#955;</b>. الطول الموجي الطويل يعني تردد صغير و<b>طاقة فوتون صغيرة</b>؛ والطول الموجي القصير يعني تردد كبير و<b>طاقة فوتون كبيرة</b>. مثال: طول موجي <b>٠.١ أنجستروم يقابل ١٢٤ keV</b>.</p>"]],
[["photon energy","E = 12.4 / wavelength in angstroms; 0.1 A = 124 keV.","E = 12.4 / الطول الموجي."]]
],
["Energy deposition in packets","ترسيب الطاقة في حزم",[
["<p>When x-rays are absorbed in living material, energy is deposited <b>unevenly in discrete packets</b>, each big enough to <b>break a chemical bond</b> and start the chain of events ending in a biologic change.</p>","<p>لما أشعة x بتتمتص في مادة حية، الطاقة بتترسب <b>بشكل غير منتظم في حزم منفصلة</b>، كل حزمة كبيرة كفاية <b>تكسر رابطة كيميائية</b> وتبدأ سلسلة الأحداث اللي بتنتهي بتغيير بيولوجي.</p>"],
["<p><b>The critical difference between nonionizing and ionizing radiation is the size of the individual energy packets, not the total energy involved.</b></p>","<p><b>الفرق الجوهري بين الإشعاع غير المؤين والمؤين هو حجم حزم الطاقة الفردية، مش إجمالي الطاقة.</b></p>"]],
[["key difference","Size of individual energy packets, not total energy.","حجم الحزمة مش الإجمالي."]]
],
["Particulate radiation: electrons and protons","الإشعاع الجسيمي: الإلكترونات والبروتونات",[
["<p><b>Electrons</b> are small, negatively charged particles that can be accelerated close to the speed of light by a <b>betatron or linear accelerator</b>; they are <b>widely used for cancer therapy</b>.</p>","<p><b>الإلكترونات</b> جسيمات صغيرة سالبة الشحنة ممكن تتسرّع لقرب سرعة الضوء بواسطة <b>betatron أو مسرّع خطي</b>؛ وبتستخدم <b>بشكل واسع في علاج السرطان</b>.</p>"],
["<p><b>Protons</b> are positively charged and relatively massive - almost <b>2,000 times the mass of an electron</b> - so they need complex, expensive equipment like a <b>cyclotron</b>. They are increasingly used in specialized cancer centers because of their <b>favorable dose distribution</b>. In nature, the sun showers the earth with protons (part of natural background radiation), and the atmosphere protects us.</p>","<p><b>البروتونات</b> موجبة الشحنة وتقيلة نسبياً - تقريباً <b>٢٠٠٠ ضعف كتلة الإلكترون</b> - فبتحتاج أجهزة معقدة وغالية زي الـ <b>سيكلوترون</b>. وبتستخدم أكتر فأكتر في مراكز علاج السرطان المتخصصة بسبب <b>توزيع الجرعة الممتاز</b>. في الطبيعة، الشمس بتمطر الأرض ببروتونات (جزء من الإشعاع الخلفي الطبيعي)، والغلاف الجوي بيحمينا.</p>"]],
[["electrons","Accelerated by betatron or linear accelerator; cancer therapy.","مسرّع خطي؛ علاج السرطان."],
["protons","2000x electron mass; need a cyclotron; favorable dose distribution.","٢٠٠٠ ضعف كتلة الإلكترون."]]
],
["Alpha particles, neutrons and heavy ions","ألفا والنيوترونات والأيونات الثقيلة",[
["<p><b>Alpha particles</b> are <b>helium nuclei</b>: two protons and two neutrons in close association, with a net <b>positive charge</b>. They are emitted during the decay of heavy, naturally occurring radionuclides such as <b>uranium and radium</b>.</p>","<p><b>جسيمات ألفا</b> هي <b>أنوية الهيليوم</b>: بروتونين ونيوترونين مرتبطين، بشحنة <b>موجبة</b>. بتنبعث أثناء تحلل النويدات المشعة الثقيلة الطبيعية زي <b>اليورانيوم والراديوم</b>.</p>"],
["<p><b>Neutrons</b> have a mass similar to protons but <b>carry no charge</b>, so they <b>cannot be accelerated in an electrical device</b>. They are produced when a charged particle hits a suitable target, and as a by-product of <b>fission</b> of heavy radioactive atoms, so they are abundant in <b>nuclear reactors</b>.</p>","<p><b>النيوترونات</b> كتلتها زي البروتونات لكن <b>بدون شحنة</b>، عشان كده <b>مينفعش تتسرّع في جهاز كهربائي</b>. بتتنتج لما جسيم مشحون يضرب هدف مناسب، وكناتج جانبي لـ <b>الانشطار (fission)</b> بتاع الذرات المشعة الثقيلة، فموجودة بكميات كبيرة في <b>المفاعلات النووية</b>.</p>"],
["<p><b>Heavy charged ions</b> are nuclei of elements like <b>carbon, neon, argon or iron</b>, positively charged because some or all of their electrons have been <b>stripped</b>. For radiation therapy they must be accelerated to <b>thousands of millions of volts</b>, so they are produced in only a few specialized facilities.</p>","<p><b>الأيونات الثقيلة المشحونة</b> هي أنوية عناصر زي <b>الكربون والنيون والأرجون أو الحديد</b>، موجبة الشحنة لأن بعض أو كل إلكتروناتها <b>اتنزعت</b>. عشان تفيد في العلاج الإشعاعي لازم تتسرّع لـ <b>آلاف الملايين من الفولتات</b>، فبتتنتج في مراكز متخصصة قليلة بس.</p>"]],
[["alpha particle","Helium nucleus (2 protons + 2 neutrons); from uranium and radium decay.","نواة هيليوم."],
["neutrons","No charge; from fission; abundant in nuclear reactors.","بدون شحنة؛ من الانشطار."],
["heavy ions","Stripped nuclei of C, Ne, Ar, Fe; few specialized facilities.","أنوية منزوعة الإلكترونات."]]
],
["Cellular effects: broken molecules","التأثير الخلوي: جزيئات مكسورة",[
["<p>Ionizing radiation injects energy into a material as it passes through, and <b>breaks molecular bonds</b> in its path. Long molecular chains broken by radiation form <b>new bonds at random</b>. Living cells consist of long protein chains; broken fragments rebond in various ways, creating <b>new molecules that cannot function like the originals</b> and must be repaired.</p>","<p>الإشعاع المؤين بيحقن طاقة في المادة وهو مار فيها، و<b>بيكسر الروابط الجزيئية</b> في طريقه. السلاسل الجزيئية الطويلة المكسورة بتكوّن <b>روابط جديدة عشوائية</b>. الخلايا الحية مكوّنة من سلاسل بروتين طويلة؛ القطع المكسورة بترتبط تاني بطرق مختلفة، فبتنتج <b>جزيئات جديدة مش قادرة تشتغل زي الأصلية</b> ولازم تتصلّح.</p>"],
["<p>If the defective molecule is <b>DNA</b>, it can result in a <b>cancer cell</b>. If defective molecules accumulate, they change the cell's metabolism.</p>","<p>لو الجزيء التالف هو <b>DNA</b>، ده ممكن ينتج <b>خلية سرطانية</b>. ولو الجزيئات التالفة تراكمت، بتغيّر أيض الخلية.</p>"]],
[["defective DNA","Can result in the formation of a cancer cell.","DNA تالف = خلية سرطانية."]]
],
["Repair mechanisms and their limit","آليات الإصلاح وحدودها",[
["<p>Cells have <b>repair mechanisms</b> for this damage and can even check molecules one by one, preferring to <b>rebuild</b> molecules at intervals rather than repair them. But repair capacity is <b>limited</b>: if the limit is exceeded, damaged molecules accumulate and affect vital survival functions.</p>","<p>الخلايا عندها <b>آليات إصلاح</b> للضرر ده وحتى بتقدر تراجع الجزيئات واحد واحد، وبتفضّل <b>تعيد بناء</b> الجزيئات على فترات بدل الإصلاح. لكن قدرة الإصلاح <b>محدودة</b>: لو اتعدّت، الجزيئات التالفة بتتراكم وبتأثر على وظايف البقاء الحيوية.</p>"],
["<p><b>There is no such thing as a fully radioresistant cell.</b> Structures like the nucleus, and particularly <b>chromosomes undergoing division</b>, are more radioresistant than the cytoplasm... yet one of the most prominent cellular effects of radiation is the <b>suppression of cell division</b>: growth is interrupted, especially during <b>mitosis</b>.</p>","<p><b>مفيش حاجة اسمها خلية مقاومة تماماً للإشعاع.</b> تراكيب زي النواة، وخصوصاً <b>الكروموسومات أثناء الانقسام</b>، أكتر مقاومة من السيتوبلازم... ومع ذلك من أبرز تأثيرات الإشعاع على الخلية <b>تثبيط انقسام الخلية</b>: النمو بيتوقف، خصوصاً أثناء الـ <b>mitosis</b>.</p>"]],
[["repair limit","Limited capacity; exceeding it accumulates damage.","قدرة إصلاح محدودة."],
["no fully resistant cell","Every cell can be damaged; division is suppressed by radiation.","مفيش خلية مقاومة تماماً."]]
],
["Mutation and dose","الطفرات والجرعة",[
["<p>Ionizing radiation <b>increases mutation frequency</b>, and mutation frequency is <b>linearly related to dose</b>. The <b>dose rate</b> (amount of radiation per unit time) <b>does not affect mutation frequency</b>.</p>","<p>الإشعاع المؤين <b>بيزيد معدل الطفرات</b>، ومعدل الطفرات <b>مرتبط خطياً بالجرعة</b>. <b>معدل الجرعة</b> (كمية الإشعاع في وحدة الزمن) <b>مبيأثرش على معدل الطفرات</b>.</p>"],
["<p>Radiation can cause <b>breaking, sticking, clamping and curling</b> in chromosomes. Broken chromosomes can reorganize, remain the same, or combine with other chromosomes - all of these events result in <b>mutations or eventual cell death</b>.</p>","<p>الإشعاع ممكن يسبب <b>كسر أو التصاق أو تكتل أو التفاف</b> في الكروموسومات. الكروموسومات المكسورة ممكن تتنظم تاني أو تفضل زي ما هي أو تتحد مع كروموسومات تانية - وكل الأحداث دي بتنتهي بـ <b>طفرات أو موت الخلية في النهاية</b>.</p>"]],
[["mutation vs dose","Mutation frequency is linearly related to dose; dose rate has no effect.","خطية مع الجرعة."],
["chromosome damage","Breaking, sticking, clamping, curling; ends in mutation or death.","كسر والتصاق وتكتل والتفاف."]]
],
["p53 and apoptosis","بروتين p53 والموت الخلوي المبرمج",[
["<p>When normal cell DNA is damaged by radiation at radiotherapy doses, the cell cycle is <b>stopped by the protein p53</b>. The DNA is repaired, and the cell re-enters the cycle and proliferates. If the DNA <b>cannot be repaired</b>, the cell enters <b>apoptosis</b> - the programmed cell death pathway.</p>","<p>لما الـ DNA بتاع خلية طبيعية يتضرر بالإشعاع بجرعات العلاج الإشعاعي، دورة الخلية <b>بتتوقف بواسطة بروتين p53</b>. الـ DNA بيتصلّح، والخلية بترجع للدورة وتتكاثر. لو الـ DNA <b>ميعرفش يتصلّح</b>، الخلية بتدخل في <b>apoptosis</b> - مسار الموت الخلوي المبرمج.</p>"],
["<p>At <b>high radiation doses</b>, the molecules used by DNA repair mechanisms are themselves damaged, so repair is impossible; the cell loses its ability to divide and dies. Dead cells are normally eliminated, but if cell deaths exceed a limit, they affect the whole organism and can kill it.</p>","<p>في <b>الجرعات العالية</b>، الجزيئات اللي آليات إصلاح الـ DNA بتستخدمها هي نفسها بتتضرر، فالإصلاح بيبقى مستحيل؛ الخلية بتفقد قدرتها على الانقسام وبتموت. الخلايا الميتة طبيعي بتتشال، لكن لو عدد الوفيات عدّى حد معين، بيأثر على الكائن كله وممكن يقتله.</p>"]],
[["p53","Protein that stops the cell cycle after DNA damage; no repair leads to apoptosis.","بيوقف دورة الخلية."],
["apoptosis","Programmed cell death when DNA cannot be repaired.","موت خلوي مبرمج."]]
],
["The direct effect of radiation","التأثير المباشر للإشعاع",[
["<p>In the <b>direct effect</b>, radiation ionizes the <b>DNA molecules themselves</b>: energy is absorbed via the <b>photoelectric effect and Compton interactions</b>, electrons are removed, bonds break, and <b>one or both DNA strands</b> break. A <b>single-strand break can usually be repaired</b>; a <b>double-strand break commonly causes cell death</b>.</p>","<p>في <b>التأثير المباشر</b>، الإشعاع بيؤيّن <b>جزيئات الـ DNA نفسها</b>: الطاقة بتتمتص عن طريق <b>التأثير الكهروضوئي وتفاعلات كومبتون</b>، الإلكترونات بتتشال، الروابط بتتكسر، و<b>شريط أو شريطين من الـ DNA</b> بيتكسروا. <b>كسر الشريط الواحد غالباً بيتصلّح</b>؛ <b>كسر الشريطين غالباً بيموّت الخلية</b>.</p>"],
["<p>The direct effect is <b>largely insignificant for low-LET radiation</b> but <b>dominates for high-LET radiation</b>. <b>LET</b> = loss of energy per unit track length. Only about <b>a quarter to a third</b> of the damage in cellular macromolecules is due to the direct effect - <b>most damage is indirect</b>.</p>","<p>التأثير المباشر <b>ضئيل في الإشعاع منخفض الـ LET</b> لكنه <b>المسيطر في الإشعاع عالي الـ LET</b>. <b>LET</b> يعني فقد الطاقة لكل وحدة طول من المسار. حوالي <b>الربع للتالت</b> بس من الضرر في الجزيئات الكبيرة سببه التأثير المباشر - يعني <b>أغلب الضرر غير مباشر</b>.</p>"]],
[["direct effect","Ionization of DNA itself; single break repairable, double break lethal.","تأيين الـ DNA مباشرة."],
["direct share","A quarter to a third of damage; dominates in high-LET radiation.","ربع لتالت من الضرر."]]
],
["The indirect effect and free radicals","التأثير غير المباشر والجذور الحرة",[
["<p>The <b>indirect effect</b> works through <b>free radicals</b>: radiation energy creates them, and their interactions with DNA cause the damage. It comes mainly from the interaction of radiation with <b>water molecules</b>, since the human body is approximately <b>70% water</b>.</p>","<p><b>التأثير غير المباشر</b> بيشتغل عن طريق <b>الجذور الحرة (free radicals)</b>: طاقة الإشعاع بتخلّقها، وتفاعلها مع الـ DNA هو اللي بيسبب الضرر. وبيحصل أساساً من تفاعل الإشعاع مع <b>جزيئات المية</b>، لأن جسم الإنسان حوالي <b>٧٠٪ مية</b>.</p>"],
["<p><b>Free radicals</b> are electrically neutral atoms containing <b>free (unbound) electrons</b>. They are <b>highly electrophilic and reactive</b>.</p>","<p><b>الجذور الحرة</b> ذرات متعادلة كهربياً فيها <b>إلكترونات حرة (غير مرتبطة)</b>. وهي <b>شديدة التفاعل ومحبة للإلكترونات</b>.</p>"]],
[["indirect effect","Damage via free radicals from water radiolysis; body is ~70% water.","ضرر عن طريق جذور حرة."],
["free radical","Neutral atom with an unbound electron; highly reactive.","ذرة فيها إلكترون حر."]]
],
["Water radiolysis chain","سلسلة تحلل المية بالإشعاع",[
["<p>Water is ionized: <b>H2O &rarr; H2O+ + e-</b>. The free electron interacts with another water molecule forming <b>H2O-</b>. These charged molecules then yield <b>H and OH free radicals</b> (H2O+ &rarr; H+ + OH; H2O- &rarr; H + OH-), which may combine with other radicals or molecules.</p>","<p>المية بتتأيّن: <b>H2O &rarr; H2O+ + e-</b>. الإلكترون الحر بيتفاعل مع جزيء مية تاني ويكوّن <b>H2O-</b>. الجزيئات المشحونة دي بعدين بتدينا <b>جذور حرة H وOH</b>، اللي ممكن تتحد مع جذور أو جزيئات تانية.</p>"],
["<p>If the <b>LET is high</b> (especially with alpha particles), the OH radicals do not recombine with H to form water; instead they combine with each other: <b>OH + OH &rarr; H2O2</b> (hydrogen peroxide) and <b>H + H &rarr; H2</b> (hydrogen gas).</p>","<p>لو الـ <b>LET عالي</b> (خصوصاً مع جسيمات ألفا)، جذور OH مبترجعش تتحد مع H وتكوّن مية؛ بدل كده بتتحد مع بعضها: <b>OH + OH &rarr; H2O2</b> (بيروكسيد الهيدروجين) و<b>H + H &rarr; H2</b> (غاز هيدروجين).</p>"]],
[["radiolysis products","H and OH radicals; with high LET also H2O2 and H2.","جذور H وOH ومع LET عالي H2O2."]]
],
["Radical lifetimes and HO2","أعمار الجذور الحرة وHO2",[
["<p>Simple free radicals (H, OH) have very short lifetimes (<b>10^-10 s</b>) - too short to travel from the cytoplasm to the nucleus where DNA is. So H combines with O2 and transforms into a <b>more potent, longer-lived radical: HO2 (hydrogen dioxide / hydroperoxyl)</b>.</p>","<p>الجذور الحرة البسيطة (H وOH) أعمارها قصيرة جداً (<b>١٠^-١٠ ثانية</b>) - قصيرة أوي عشان توصل من السيتوبلازم للنواة مكان الـ DNA. فالـ H بيتحد مع O2 ويتحوّل لـ <b>جذر أقوى وأطول عمراً: HO2</b>.</p>"],
["<p><b>Hydrogen peroxide (H2O2)</b> has an even longer lifetime (<b>10^-5 s</b>) but <b>cannot move</b> from place to place. It oxidizes the surroundings of cells close to where it formed and <b>prevents nutrition of neighboring cells</b>, causing cell death through <b>nutritive deficiency or isolation</b>. This negative effect of H2O2 on cell nutrition is evidence of the <b>indirect effect</b> of radiation.</p>","<p><b>بيروكسيد الهيدروجين (H2O2)</b> عمره أطول كمان (<b>١٠^-٥ ثانية</b>) لكنه <b>مبيتحركش</b> من مكانه. بيأكسد محيط الخلايا القريبة من مكان تكوينه و<b>بيمنع تغذية الخلايا المجاورة</b>، فبيسبب موت الخلايا عن طريق <b>نقص التغذية أو العزل</b>. والتأثير السلبي ده للـ H2O2 على تغذية الخلية هو دليل على <b>التأثير غير المباشر</b> للإشعاع.</p>"]],
[["HO2","H + O2; more potent, longer-lived radical that can reach DNA.","جذر أطول عمراً."],
["H2O2","Lifetime 10^-5 s; cannot move; kills by starving neighboring cells.","بيروكسيد الهيدروجين."]]
]
],
flash:[
["Excitation","Raising an electron to a higher energy level without ejecting it."],
["Ionization","Ejection of one or more orbital electrons; the radiation is ionizing radiation."],
["Energy per ionizing event","About 33 eV; a C=C bond needs only 4.9 eV."],
["Two classes of ionizing radiation","Electromagnetic (x and gamma rays) and particulate."],
["X-rays vs gamma rays","Same nature; x-rays produced extranuclearly, gamma rays intranuclearly."],
["X-ray production","Electrons accelerated and stopped abruptly in a tungsten or gold target."],
["Photon energy relation","E = 12.4 / wavelength (A); 0.1 A corresponds to 124 keV."],
["Nonionizing vs ionizing","The difference is the size of individual energy packets, not total energy."],
["Electrons as particles","Accelerated by betatron or linear accelerator; widely used in cancer therapy."],
["Protons","About 2,000x electron mass; need a cyclotron; favorable dose distribution."],
["Alpha particles","Helium nuclei (2 protons + 2 neutrons); emitted by uranium and radium decay."],
["Neutrons","No charge; produced by fission; abundant in nuclear reactors."],
["Heavy charged ions","Stripped nuclei of carbon, neon, argon or iron; few specialized facilities."],
["Repair capacity","Limited; if exceeded, damaged molecules accumulate and affect survival."],
["Mutation and dose","Mutation frequency is linearly related to dose; dose rate has no effect."],
["p53","Stops the cell cycle after DNA damage; if repair fails the cell enters apoptosis."],
["Direct effect","Ionization of DNA itself via photoelectric and Compton interactions."],
["Single vs double strand break","Single-strand break usually repaired; double-strand break commonly kills the cell."],
["Share of direct damage","A quarter to a third; most damage is indirect."],
["Indirect effect","Damage via free radicals formed from water (body is ~70% water)."],
["Free radical","Electrically neutral atom with a free (unbound) electron; highly reactive."],
["High-LET radiolysis products","OH radicals combine: H2O2 and H2 form instead of recombining to water."],
["HO2","H + O2; a more potent, longer-lived free radical."],
["H2O2 effect","Long lifetime (10^-5 s) but cannot move; starves neighboring cells to death."]
],
quiz:[
["Ionization is defined as:",["Ejection of one or more orbital electrons from an atom","Raising an electron to a higher level","Splitting a water molecule","Absorption without energy change"],0,"التأيين = طرد إلكترون مداري؛ الإثارة = رفعه بدون طرد."],
["The energy dissipated per ionizing event is about:",["33 eV","4.9 eV","1 eV","100 keV"],0,"٣٣ eV، ورابطة C=C بتحتاج ٤.٩ eV بس."],
["X-rays and gamma rays differ in:",["The way they are produced","Their nature","Their velocity","Their properties"],0,"نفس الطبيعة والخواص؛ الفرق طريقة الإنتاج."],
["X-rays are produced:",["Extranuclearly, by stopping accelerated electrons in a target","Inside the nucleus","By fission","By radioactive decay"],0,"خارج النواة: إلكترونات متسارعة بتتوقف فجأة في هدف تنجستن أو دهب."],
["A photon with wavelength 0.1 angstrom has energy about:",["124 keV","12.4 keV","1.24 keV","1240 keV"],0,"E = 12.4 / 0.1 = 124 keV."],
["The critical difference between ionizing and nonionizing radiation is:",["Size of the individual energy packets","Total energy","Speed of the beam","Color of the beam"],0,"حجم الحزمة الفردية مش إجمالي الطاقة."],
["Which particle is a helium nucleus?",["Alpha particle","Proton","Neutron","Electron"],0,"ألفا = بروتونين + نيوترونين."],
["Neutrons cannot be accelerated in an electrical device because they:",["Carry no electrical charge","Are too heavy","Are too fast","Are radioactive"],0,"بدون شحنة، فالجهاز الكهربائي مش بيأثر فيهم."],
["Protons have a mass almost how many times that of an electron?",["2,000 times","200 times","20 times","20,000 times"],0,"٢٠٠٠ ضعف كتلة الإلكترون."],
["Which particle is emitted during the decay of uranium and radium?",["Alpha particle","Electron","Neutron","Heavy ion"],0,"جسيمات ألفا من تحلل اليورانيوم والراديوم."],
["Regarding mutation frequency:",["It is linearly related to dose and unaffected by dose rate","It decreases with dose","It depends on dose rate only","It is random and unrelated to dose"],0,"معدل الطفرات خطي مع الجرعة ومعدل الجرعة مالوش تأثير."],
["After DNA damage at radiotherapy doses, the cell cycle is stopped by:",["Protein p53","Hemoglobin","Histone H1","Catalase"],0,"p53 بيوقف الدورة؛ لو الإصلاح فشل → apoptosis."],
["A double-strand DNA break commonly results in:",["Cell death","Faster division","Immediate repair with no trace","Mutation always inherited"],0,"كسر الشريط الواحد بيتصلح، الشريطين غالباً موت."],
["The direct effect of radiation dominates in:",["High-LET radiation","Low-LET radiation","Visible light","Radio waves"],0,"التأثير المباشر بيسيطر في الـ LET العالي."],
["Most of the damage in cellular macromolecules is due to:",["The indirect effect via free radicals","The direct effect","Heat","Pressure"],0,"التأثير المباشر ربع لتالت بس."],
["The indirect effect of radiation is mainly due to interaction with:",["Water molecules","Lipids","Bone minerals","Glycogen"],0,"الجسم ٧٠٪ مية، والجذور الحرة من تحلل المية."],
["Free radicals are:",["Electrically neutral atoms with unbound electrons","Positively charged ions","Stable molecules","DNA fragments"],0,"ذرات متعادلة فيها إلكترون حر، شديدة التفاعل."],
["With high-LET radiation, OH radicals combine to form:",["H2O2 and H2","H2O","O3","CO2"],0,"في الـ LET العالي الجذور بتتحد وتكوّن بيروكسيد هيدروجين وغاز هيدروجين."],
["HO2 is preferred over H as a DNA-damaging radical because it:",["Has a longer lifetime and can reach the nucleus","Is positively charged","Moves slower","Contains oxygen only"],0,"H وOH عمرهم ١٠^-١٠ ثانية، أقصر من إنهم يوصلوا للنواة."],
["H2O2 kills cells mainly by:",["Oxidizing surroundings and starving neighboring cells","Breaking membranes directly","Entering the nucleus","Accelerating mitosis"],0,"عمر طويل لكن ثابت مكانه؛ بيمنع تغذية الخلايا المجاورة."]
],
recall:[
["Distinguish excitation from ionization.","Excitation: electron raised to a higher energy level without ejection. Ionization: radiation has enough energy to eject one or more orbital electrons (about 33 eV per event).","الفرق بينهم."],
["Compare the production of x-rays and gamma rays.","X-rays: extranuclear - electrons accelerated and stopped abruptly in a tungsten or gold target. Gamma rays: intranuclear - excess energy from an unstable nucleus decaying to stability.","خارج النواة مقابل داخلها."],
["State the photon energy-wavelength relationship with an example.","E = 12.4 / wavelength in angstroms; 0.1 A corresponds to 124 keV. Long wavelength = small energy; short wavelength = large energy.","E = 12.4 / lambda."],
["List the five particulate radiations with one feature of each.","Electrons: betatron/linac, cancer therapy. Protons: 2,000x electron mass, cyclotron, favorable dose distribution. Alpha: helium nuclei from uranium/radium decay. Neutrons: no charge, fission by-product. Heavy ions: stripped nuclei, specialized facilities.","خمس جسيمات."],
["Explain why there is no fully radioresistant cell.","Repair capacity is limited; if damage exceeds it, defective molecules accumulate and affect vital functions; every cell can be overwhelmed.","قدرة إصلاح محدودة."],
["State the relationship between mutation frequency, dose and dose rate.","Mutation frequency is linearly related to dose; dose rate does not affect mutation frequency.","خطية مع الجرعة."],
["Describe the role of p53 after DNA damage.","p53 stops the cell cycle; DNA is repaired and the cell re-enters the cycle; if repair is impossible, the cell enters apoptosis (programmed cell death).","p53 والـ apoptosis."],
["Compare single-strand and double-strand DNA breaks.","Single-strand break: usually repaired by the cell. Double-strand break: commonly results in cell death.","واحد بيتصلح واتنين موت."],
["Compare the direct and indirect effects of radiation.","Direct: radiation ionizes DNA itself (photoelectric/Compton); dominates in high-LET; a quarter to a third of damage. Indirect: free radicals from water radiolysis damage DNA; most of the damage.","مباشر مقابل غير مباشر."],
["Write the water radiolysis chain.","H2O -> H2O+ + e-; e- + H2O -> H2O-; H2O+ -> H+ + OH; H2O- -> H + OH-; at high LET: OH + OH -> H2O2 and H + H -> H2.","سلسلة التحلل."],
["Why is HO2 more dangerous than H or OH, and how does H2O2 kill cells?","H and OH live only 10^-10 s, too short to reach the nucleus; H combines with O2 forming longer-lived HO2 that can reach DNA. H2O2 lives 10^-5 s but cannot move; it oxidizes and starves neighboring cells.","HO2 أطول عمراً وH2O2 بتجوّع الخلايا."]
]
},
{id:"bio3",num:3,title:"Factors modifying biological effects and tissue radiosensitivity",slides:29,
secs:[
["Two groups of modifying factors","مجموعتا العوامل المؤثرة",[
["<p>The biological effects of ionizing radiation depend on <b>two groups of factors</b>: <b>1) characteristics of the radiation</b> (energy, intensity, content) and <b>2) the target</b> (structure of the irradiated tissue; age, gender and general health of the exposed person).</p>","<p>التأثيرات البيولوجية للإشعاع المؤين بتعتمد على <b>مجموعتين من العوامل</b>: <b>١) خصائص الإشعاع</b> (الطاقة والشدة والمحتوى) و<b>٢) الهدف</b> (تركيب النسيج المُشع؛ والسن والنوع والصحة العامة للشخص المتعرض).</p>"]],
[["two factor groups","Radiation characteristics and target (tissue/person) characteristics.","خصائص الإشعاع وخصائص الهدف."]]
],
["Linear Energy Transfer (LET)","نقل الطاقة الخطي",[
["<p>The potential harm of radiation is directly proportional to the <b>energy it deposits</b> in the material. Protons, neutrons and alpha particles lose their energies over <b>much shorter distances</b> than x-rays and gamma rays of the same energy.</p>","<p>الضرر المحتمل للإشعاع بيتناسب طردياً مع <b>الطاقة اللي بيرسبها</b> في المادة. البروتونات والنيوترونات وجسيمات ألفا بتفقد طاقتها على <b>مسافات أقصر بكتير</b> من أشعة x وجاما بنفس الطاقة.</p>"],
["<p><b>LET</b> is the energy transferred to the tissue by ionizing radiation <b>per unit track length</b>, in <b>keV/µm</b>. It is a function of <b>charge and velocity</b>: LET <b>increases as charge increases</b> and <b>as velocity decreases</b>. Alpha particles are slow and positively charged, so their LET is <b>higher</b>; beta particles are fast and negatively charged, so their LET is <b>lower</b>. <b>Lethal effects increase as LET increases.</b></p>","<p><b>LET</b> هو الطاقة المنقولة للنسيج من الإشعاع المؤين <b>لكل وحدة طول من المسار</b>، بوحدة <b>keV/µm</b>. وهو دالة في <b>الشحنة والسرعة</b>: الـ LET <b>بيزيد كل ما الشحنة تزيد</b> و<b>السرعة تقل</b>. جسيمات ألفا بطيئة وموجبة الشحنة فالـ LET بتاعها <b>أعلى</b>؛ جسيمات بيتا سريعة وسالبة فالـ LET بتاعها <b>أقل</b>. <b>التأثيرات القاتلة بتزيد كل ما الـ LET يزيد.</b></p>"],
["<p>Since high-LET (particulate) radiation transfers more energy per unit length, the probability of <b>DNA damage in a short time</b> is high: a dose of high-LET radiation is <b>more destructive than the same dose</b> of low-LET (electromagnetic) radiation.</p>","<p>لأن الإشعاع عالي الـ LET (الجسيمي) بينقل طاقة أكتر لكل وحدة طول، احتمال <b>تلف الـ DNA في وقت قصير</b> عالي: جرعة من إشعاع عالي الـ LET <b>أكثر تدميراً من نفس الجرعة</b> من إشعاع منخفض الـ LET (الكهرومغناطيسي).</p>"]],
[["LET","Energy transferred per unit track length, in keV/µm.","طاقة لكل وحدة طول."],
["LET vs charge/velocity","Higher charge and lower velocity give higher LET (alpha high, beta low).","شحنة أعلى وسرعة أقل = LET أعلى."],
["high-LET destructiveness","Same dose of high-LET radiation is more destructive than low-LET.","نفس الجرعة أشد تدميراً."]]
],
["Absorbed dose","الجرعة الممتصة",[
["<p>The <b>absorbed dose</b> is the basic quantity of radiation measurement in radiotherapy: the amount of <b>energy absorbed from a radiation beam per unit mass</b> of absorbent material. Its unit is the <b>Gray (Gy)</b>.</p>","<p>الـ <b>جرعة الممتصة (absorbed dose)</b> هي الكمية الأساسية لقياس الإشعاع في العلاج الإشعاعي: كمية <b>الطاقة الممتصة من الشعاع لكل وحدة كتلة</b> من المادة الممتصة. وحدتها الـ <b>جراي (Gy)</b>.</p>"],
["<p>The absorbed dose <b>changes continuously along the path</b> of the radiation because the radiation slows down, and secondary radiation energies occur due to <b>secondary scattering</b> from the particle's path in tissue.</p>","<p>الجرعة الممتصة <b>بتتغير باستمرار على طول مسار</b> الإشعاع لأن الإشعاع بيبطئ، وبتحصل طاقات إشعاع ثانوية بسبب <b>التشتت الثانوي</b> من مسار الجسيم في النسيج.</p>"]],
[["absorbed dose","Energy absorbed per unit mass; unit: Gray (Gy).","طاقة لكل كتلة؛ جراي."]]
],
["Equivalent dose and weighting factors","الجرعة المكافئة وعوامل الترجيح",[
["<p>The absorbed dose (Gy) is <b>not adequate for radiation protection</b> studies, because radiation types differ in biological harm. So the absorbed dose is multiplied by the <b>radiation weighting factor (WR)</b> of that radiation type.</p>","<p>الجرعة الممتصة (Gy) <b>مش كافية لدراسات الوقاية الإشعاعية</b>، لأن أنواع الإشعاع بتختلف في الضرر البيولوجي. عشان كده الجرعة الممتصة بتتضرب في <b>عامل الترجيح الإشعاعي (WR)</b> بتاع نوع الإشعاع ده.</p>"],
["<p>The result is the <b>equivalent dose (HT)</b>, measured in <b>Sieverts (Sv)</b> (originally REM), often expressed in <b>mSv or µSv</b>: <b>HT = absorbed dose (Gy) x WR</b>. Weighting factors are also called <b>quality factors (QF)</b> and are defined to compare the biological effects of different radiation types (ICRP 1991).</p>","<p>النتيجة هي الـ <b>جرعة المكافئة (HT)</b>، بتتقاس بـ <b>سيفرت (Sv)</b> (في الأصل REM)، وغالباً بتتعبّر بـ <b>mSv أو µSv</b>: <b>HT = الجرعة الممتصة (Gy) × WR</b>. عوامل الترجيح اسمها كمان <b>عوامل الجودة (QF)</b> وبتتحدد عشان نقارن التأثيرات البيولوجية لأنواع الإشعاع المختلفة (ICRP 1991).</p>"]],
[["equivalent dose","HT = absorbed dose (Gy) x WR; unit Sievert (Sv).","HT = Gy × WR."],
["radiation weighting factor","WR (quality factor); compares biological effects of radiation types.","عامل الترجيح الإشعاعي."]]
],
["Dose rate","معدل الجرعة",[
["<p><b>Dose rate</b> is the dose delivered <b>per unit of time</b>. A dose that causes <b>irreparable damage when delivered over a short time</b> may allow the cell or organism to <b>survive if delivered over a longer period</b>.</p>","<p><b>معدل الجرعة</b> هو الجرعة المسلّمة <b>في وحدة الزمن</b>. جرعة بتسبب ضرر غير قابل للإصلاح لما تتاخد <b>في وقت قصير</b>، ممكن الخلية أو الكائن <b>ينجو منها لو اتاخدت على فترة أطول</b>.</p>"]],
[["dose rate","Dose per unit time; spreading a dose over time can allow survival.","جرعة لكل وحدة زمن."]]
],
["Target tissue characteristics","خصائص النسيج الهدف",[
["<p>Target factors include: <b>1) radiosensitivity</b> - different tissues have different radiosensitivities; <b>2) repair capacity</b> - frequently dividing cells (e.g. <b>bone marrow</b>) are affected more than rarely dividing cells (connective, fat tissue); <b>3) cell cycle phase</b> - G1, S, <b>G2 (greatest sensitivity)</b> and M; <b>4) metabolic factors</b> such as the <b>oxygen concentration</b> in the irradiated volume.</p>","<p>عوامل الهدف بتشمل: <b>١) الحساسية الإشعاعية</b> - الأنسجة المختلفة حساسيتها مختلفة؛ <b>٢) قدرة الإصلاح</b> - الخلايا سريعة الانقسام (زي <b>نخاع العظم</b>) بتتأثر أكتر من الخلايا نادرة الانقسام (النسيج الضام والدهني)؛ <b>٣) مرحلة دورة الخلية</b> - G1 وS و<b>G2 (أعلى حساسية)</b> وM؛ <b>٤) عوامل أيضية</b> زي <b>تركيز الأكسجين</b> في الحجم المُشع.</p>"]],
[["target factors","Radiosensitivity, repair capacity, cell cycle phase, oxygen concentration.","حساسية وإصلاح ودورة خلية وأكسجين."]]
],
["Tissue weighting factors and effective dose","عوامل ترجيح الأنسجة والجرعة الفعالة",[
["<p>The <b>ICRP</b> defined a <b>mean reference human</b> to estimate absorbed doses at certain places on the body, and recommended dose limits based on regular whole-body irradiation. Irradiation of part of the body can be expressed as <b>equivalent whole-body irradiation</b> using <b>tissue weighting factors (WT)</b> for certain organs.</p>","<p>الـ <b>ICRP</b> عرّفت <b>إنسان مرجعي متوسط</b> لتقدير الجرعات الممتصة في أماكن معينة من الجسم، وحدود الجرعات مبنية على تشعيع منتظم للجسم كله. تشعيع جزء من الجسم ممكن يتعبّر عنه كـ <b>تشعيع مكافئ للجسم كله</b> باستخدام <b>عوامل ترجيح الأنسجة (WT)</b> لأعضاء معينة.</p>"],
["<p>The <b>effective dose</b> is calculated by multiplying the <b>equivalent dose by the tissue weighting factor</b>: <b>effective dose = equivalent dose x WT</b>. Its unit is also the <b>Sievert</b>.</p>","<p>الـ <b>جرعة الفعالة (effective dose)</b> بتحسب بضرب <b>الجرعة المكافئة في عامل ترجيح النسيج</b>: <b>effective dose = equivalent dose × WT</b>. ووحدتها برضه الـ <b>سيفرت</b>.</p>"]],
[["effective dose","Equivalent dose x tissue weighting factor (WT); unit Sv.","جرعة مكافئة × WT."],
["ICRP","Defined the mean reference human and organ weighting approach.","اللجنة الدولية للوقاية الإشعاعية."]]
],
["Relative Biological Effect (RBE)","التأثير البيولوجي النسبي",[
["<p>The <b>RBE</b> is the ratio of the <b>250 kV x-ray dose</b> that produces a specific biological effect to the <b>test dose of any radiation</b> that produces the same effect: <b>RBE = 250 kV x-ray dose for an effect / test radiation dose for the same effect</b>. The RBE is related to the <b>LET</b>.</p>","<p>الـ <b>RBE</b> هي نسبة <b>جرعة أشعة x 250 kV</b> اللي بتنتج تأثير بيولوجي معين إلى <b>جرعة الإشعاع المُختبر</b> اللي بتنتج نفس التأثير: <b>RBE = جرعة x 250 kV لتأثير معين ÷ جرعة الإشعاع المُختبر لنفس التأثير</b>. والـ RBE مرتبطة بالـ <b>LET</b>.</p>"]],
[["RBE","250 kV x-ray dose for an effect divided by the test radiation dose for the same effect; related to LET.","نسبة الجرعتين لنفس التأثير."]]
],
["The overkill effect","تأثير الإفراط القاتل",[
["<p>The RBE-vs-LET curve <b>decreases above about 100 keV/µm</b>: the <b>overkill effect</b>. The ionization density within a single cell becomes <b>greater than the two ionization events</b> needed to inactivate the cell, so any dose beyond that is <b>wasted</b>. Densely ionizing radiation is <b>inefficient</b> at producing the maximum amount of cell death.</p>","<p>منحنى RBE مقابل LET <b>بينزل فوق حوالي ١٠٠ keV/µm</b>: ده الـ <b>overkill effect</b>. كثافة التأيين جوه الخلية الواحدة بتبقى <b>أكبر من حدثي التأيين</b> اللازمين لتعطيل الخلية، فأي جرعة زيادة عن كده <b>بتروح هدر</b>. الإشعاع كثيف التأيين <b>غير كفء</b> في إنتاج أقصى قدر من موت الخلايا.</p>"]],
[["overkill effect","RBE falls above ~100 keV/µm; extra ionization beyond two events per cell is wasted.","هدر الجرعة الزائدة."]]
],
["Tissues and the Bergonie-Tribondeau law","الأنسجة وقانون بيرجونيه-تريبوندو",[
["<p>A <b>tissue</b> is a collection of similarly functioning cells of the same origin, shape and structure; tissues form <b>organs</b>. The response of a tissue to radiation is determined by its <b>precursor cells</b>.</p>","<p>الـ <b>نسيج</b> مجموعة خلايا متشابهة الوظيفة والأصل والشكل؛ والأنسجة بتكوّن <b>أعضاء</b>. استجابة النسيج للإشعاع بتحددها <b>خلاياه الأم (precursor cells)</b>.</p>"],
["<p>The <b>Bergonie-Tribondeau law</b>: the radiosensitivity of a tissue depends on <b>1) the excess of less-differentiated cells</b>, <b>2) the excess of active mitotic cells</b>, and <b>3) the duration of active proliferation</b>. Radiation affects <b>undifferentiated, actively dividing cells</b> much more than differentiated, non-dividing cells.</p>","<p><b>قانون بيرجونيه-تريبوندو</b>: حساسية النسيج للإشعاع بتعتمد على <b>١) زيادة الخلايا قليلة التمايز</b>، <b>٢) زيادة الخلايا المنقسمة بنشاط</b>، <b>٣) مدة التكاثر النشط</b>. الإشعاع بيأثر على <b>الخلايا غير المتمايزة سريعة الانقسام</b> أكتر بكتير من الخلايا المتمايزة غير المنقسمة.</p>"]],
[["tissue","Collection of similar cells of the same origin; tissues form organs.","مجموعة خلايا متشابهة."],
["Bergonie-Tribondeau","Sensitivity depends on less-differentiated cells, mitotic activity and proliferation duration.","تمايز وانقسام ومدة تكاثر."]]
],
["Michalowski classification: H-type and F-type","تصنيف ميكالوفسكي",[
["<p><b>Hierarchical (H-type) tissues</b> are divided into two compartments: differentiated and undifferentiated cells. They contain cells that <b>can continuously divide</b>, such as <b>stem cells and intestinal epithelial cells</b>, and they <b>respond acutely</b> to radiation.</p>","<p><b>الأنسجة الهرمية (H-type)</b> متقسمة لحجيرتين: خلايا متمايزة وغير متمايزة. فيها خلايا <b>بتقدر تنقسم باستمرار</b>، زي <b>الخلايا الجذعية وخلايا ظهارة الأمعاء</b>، و<b>بتستجيب حادّاً (مبكراً)</b> للإشعاع.</p>"],
["<p><b>Flexible (F-type) tissues</b> are <b>not divided into compartments</b>; their cells <b>divide only if necessary</b> (e.g. <b>liver and thyroid</b>), the cells die together during tissue damage, and they are <b>late-responding</b> tissues.</p>","<p><b>الأنسجة المرنة (F-type)</b> <b>مش متقسمة لحجيرات</b>؛ خلاياها <b>بتنقسم بس عند الحاجة</b> (زي <b>الكبد والغدة الدرقية</b>)، الخلايا بتموت مع بعض أثناء تلف النسيج، وهي أنسجة <b>متأخرة الاستجابة</b>.</p>"]],
[["H-type","Hierarchical; stem and intestinal epithelial cells; acute response.","هرمية؛ استجابة حادة."],
["F-type","Flexible; liver and thyroid; late response.","مرنة؛ استجابة متأخرة."]]
],
["Non-renewing cells and vascular stroma","الخلايا غير المتجددة والسدى الوعائي",[
["<p>A tissue's response derives from both <b>parenchymal cells and vascular stromal cells</b>. Cells that <b>cannot renew themselves</b> (e.g. <b>CNS cells and striated muscle</b>) are <b>less sensitive</b> to radiation; their damage is most likely due to effects on the <b>vascular stroma</b>.</p>","<p>استجابة النسيج بتجي من <b>خلايا البرنشيما وخلايا السدى الوعائي</b> مع بعض. الخلايا اللي <b>مش بتتجدد</b> (زي <b>خلايا الجهاز العصبي المركزي والعضلات المخططة</b>) <b>أقل حساسية</b> للإشعاع؛ وضررها غالباً سببه التأثير على <b>السدى الوعائي</b>.</p>"],
["<p>A dose that kills most <b>stem cells</b> in the parenchymal compartment activates <b>repopulation</b> by functional mature cells, and these mature cells originating from stem cells play an important role in <b>re-establishing tissue function</b> after irradiation.</p>","<p>جرعة بتقتل أغلب <b>الخلايا الجذعية</b> في حجيرة البرنشيما بتفعّل <b>إعادة التعمير (repopulation)</b> بخلايا ناضجة وظيفية، والخلايا الناضجة دي اللي أصلها من الخلايا الجذعية بتلعب دور مهم في <b>إعادة وظيفة النسيج</b> بعد التشعيع.</p>"]],
[["non-renewing cells","CNS and striated muscle; less sensitive; damage via vascular stroma.","أقل حساسية؛ الضرر عن طريق السدى."],
["repopulation","Mature cells from surviving stem cells restore tissue function.","إعادة التعمير من الخلايا الجذعية."]]
],
["Ancel and Vintemberger factors","عوامل أنسيل وفينتيمبرجر",[
["<p><b>1) Biological stress in the cell:</b> radiation damage to <b>rapidly dividing cells appears early</b>; damage to <b>slowly dividing cells appears late</b>.</p>","<p><b>١) الإجهاد البيولوجي في الخلية:</b> الضرر الإشعاعي للخلايا <b>سريعة الانقسام بيظهر مبكراً</b>؛ والضرر للخلايا <b>بطيئة الانقسام بيظهر متأخراً</b>.</p>"],
["<p><b>2) Cell status before and after the dose:</b> the radiation response <b>increases in optimal conditions</b> and <b>decreases in suboptimal conditions</b>. <b>Well-differentiated cells show reduced division capacity</b>, so <b>undifferentiated cells accrue more damage</b>: bone marrow cells, intestinal crypt cells and basal skin cells are damaged <b>early and at low doses</b>.</p>","<p><b>٢) حالة الخلية قبل وبعد الجرعة:</b> الاستجابة للإشعاع <b>بتزيد في الظروف المثالية</b> و<b>بتقل في الظروف دون المثالية</b>. <b>الخلايا متمايزة جيداً قدرتها على الانقسام أقل</b>، ف<b>الخلايا غير المتمايزة بتجمع ضرر أكتر</b>: خلايا نخاع العظم وخلايا خبايا الأمعاء وخلايا الجلد القاعدية بتتضرر <b>مبكراً وبجرعات منخفضة</b>.</p>"]],
[["Ancel-Vintemberger","Biological stress (division speed sets timing) and cell status (optimal vs suboptimal conditions).","إجهاد بيولوجي وحالة الخلية."],
["undifferentiated damage","Bone marrow, intestinal crypt and basal skin cells damaged early at low doses.","غير متمايزة = ضرر مبكر."]]
],
["Serial vs parallel organs","الأعضاء التسلسلية والمتوازية",[
["<p><b>Serial organs</b> have functional subunits (<b>FSUs</b>) structured <b>in series</b>: critical radiation damage to <b>any one subunit</b> causes complications in the <b>whole organ</b>. Examples: <b>spinal cord, esophagus, rectum, coronary arteries</b>.</p>","<p><b>الأعضاء التسلسلية (serial)</b> وحداتها الوظيفية (<b>FSU</b>) مترتبة <b>على التوالي</b>: ضرر حرج في <b>أي وحدة واحدة</b> بيسبب مضاعفات في <b>العضو كله</b>. أمثلة: <b>الحبل الشوكي والمريء والمستقيم والشرايين التاجية</b>.</p>"],
["<p><b>Parallel organs</b> have FSUs structured <b>in parallel</b>: critical damage to one subunit causes complications <b>only in that subunit</b>, and the organ <b>continues its function</b>. Examples: <b>lungs, liver, myocardium</b>.</p>","<p><b>الأعضاء المتوازية (parallel)</b> وحداتها الوظيفية مترتبة <b>على التوازي</b>: الضرر الحرج في وحدة واحدة بيسبب مضاعفات <b>في الوحدة دي بس</b>، والعضو <b>بيستمر في وظيفته</b>. أمثلة: <b>الرئتين والكبد وعضلة القلب</b>.</p>"]],
[["serial organs","FSUs in series; one damaged subunit fails the whole organ (spinal cord, esophagus, rectum, coronary arteries).","وحدة تبوّظ العضو كله."],
["parallel organs","FSUs in parallel; damage stays local (lungs, liver, myocardium).","الضرر محلي بس."]]
]
],
flash:[
["Two groups of modifying factors","Characteristics of the radiation and characteristics of the target (tissue, age, gender, health)."],
["LET definition","Energy transferred to tissue per unit track length; units keV/µm."],
["LET, charge and velocity","LET increases as charge increases and velocity decreases; alpha high LET, beta low LET."],
["High vs low LET","The same dose of high-LET radiation is more destructive than low-LET radiation."],
["Absorbed dose","Energy absorbed per unit mass of material; unit Gray (Gy)."],
["Equivalent dose","Absorbed dose (Gy) x radiation weighting factor (WR); unit Sievert (Sv)."],
["Radiation weighting factor","WR (quality factor); compares biological effects of different radiation types (ICRP 1991)."],
["Dose rate","Dose per unit time; the same dose may be survivable if spread over a longer period."],
["Target characteristics","Radiosensitivity, repair capacity, cell cycle phase (G2 greatest), oxygen concentration."],
["Effective dose","Equivalent dose x tissue weighting factor (WT); unit Sievert."],
["RBE","250 kV x-ray dose for an effect divided by the test radiation dose for the same effect."],
["Overkill effect","RBE decreases above ~100 keV/µm; ionization beyond two events per cell is wasted."],
["Tissue response is determined by","Its precursor cells."],
["Bergonie-Tribondeau law","Sensitivity depends on less-differentiated cells, active mitotic cells and proliferation duration."],
["H-type tissues","Hierarchical; continuously dividing cells (stem, intestinal epithelium); acute response."],
["F-type tissues","Flexible; divide only if necessary (liver, thyroid); late response."],
["Non-renewing cells","CNS and striated muscle; less sensitive; damage comes via the vascular stroma."],
["Ancel-Vintemberger factor 1","Biological stress: rapidly dividing cells show damage early, slowly dividing cells late."],
["Ancel-Vintemberger factor 2","Cell status: response increases in optimal and decreases in suboptimal conditions."],
["Serial organs","FSUs in series; one damaged subunit fails the whole organ: spinal cord, esophagus, rectum, coronary arteries."],
["Parallel organs","FSUs in parallel; damage stays in the subunit: lungs, liver, myocardium."]
],
quiz:[
["The biological effects of ionizing radiation depend on:",["Characteristics of the radiation and of the target","Only the radiation energy","Only the patient's age","The room temperature"],0,"مجموعتين: خصائص الإشعاع وخصائص الهدف."],
["LET is defined as:",["Energy transferred to tissue per unit track length","Total energy of the beam","Number of photons per second","Dose per unit time"],0,"طاقة منقولة لكل وحدة طول من المسار، keV/µm."],
["LET increases when:",["Charge increases and velocity decreases","Charge decreases and velocity increases","Both charge and velocity increase","Both charge and velocity decrease"],0,"شحنة أعلى وسرعة أقل = LET أعلى (ألفا عالي، بيتا منخفض)."],
["The unit of LET is:",["keV/µm","Gray","Sievert","eV"],0,"keV لكل ميكرون."],
["The unit of absorbed dose is the:",["Gray (Gy)","Sievert (Sv)","REM","Becquerel"],0,"الجرعة الممتصة بالجراي."],
["Equivalent dose equals:",["Absorbed dose x radiation weighting factor (WR)","Absorbed dose x tissue weighting factor (WT)","Equivalent dose x WT","Dose rate x time"],0,"HT = Gy × WR."],
["The effective dose equals:",["Equivalent dose x tissue weighting factor (WT)","Absorbed dose x WR","Equivalent dose x WR","Absorbed dose alone"],0,"effective = equivalent × WT، والوحدة سيفرت."],
["Equivalent and effective doses are measured in:",["Sieverts","Grays","keV/µm","Angstroms"],0,"الاتنين بالسيفرت."],
["A radiation dose that causes irreparable damage in a short time may be survived if:",["Delivered over a longer period","Given with oxygen","Given to bone","Doubled"],0,"معدل الجرعة: توزيعها على وقت أطول ممكن ينجّي الخلية."],
["Which cell cycle phase has the greatest radiosensitivity among target factors?",["G2","G1","S","G0"],0,"G2 أعلى حساسية (ومعه M)."],
["RBE is the ratio of:",["250 kV x-ray dose for an effect to the test radiation dose for the same effect","Test dose to x-ray dose","Gy to Sv","LET to dose"],0,"جرعة x 250 kV ÷ جرعة الإشعاع المُختبر لنفس التأثير."],
["The overkill effect means:",["Above ~100 keV/µm extra ionization per cell is wasted","Low LET is always lethal","Cells die twice","Dose rate becomes zero"],0,"فوق ١٠٠ keV/µm الكثافة الزايدة عن حدثين لكل خلية هدر."],
["According to the Bergonie-Tribondeau law, the most radiosensitive tissue has:",["Many less-differentiated, actively dividing cells with long proliferation","Many differentiated resting cells","No blood supply","Only neurons"],0,"خلايا قليلة التمايز + انقسام نشط + مدة تكاثر طويلة."],
["H-type (hierarchical) tissues include:",["Stem cells and intestinal epithelial cells","Liver cells","Thyroid cells","Striated muscle"],0,"هرمية: خلايا جذعية وظهارة أمعاء، استجابة حادة."],
["F-type (flexible) tissues are characterized by:",["Cells that divide only if necessary, like liver and thyroid, late-responding","Continuous division","Two compartments","Acute response"],0,"مرنة: كبد ودرقية، استجابة متأخرة."],
["Cells that cannot renew themselves, like CNS and striated muscle, are:",["Less sensitive; damage is mainly via the vascular stroma","The most sensitive cells","Destroyed immediately","Radiosensitive like bone marrow"],0,"أقل حساسية والضرر بييجي من السدى الوعائي."],
["According to Ancel and Vintemberger, the radiation response increases in:",["Optimal conditions","Suboptimal conditions","Hypoxia only","Cold conditions"],0,"الظروف المثالية بتزيد الاستجابة."],
["Which cells are damaged early and at low doses?",["Bone marrow, intestinal crypt and basal skin cells","Neurons","Cardiac muscle","Red blood cells"],0,"الخلايا غير المتمايزة بتتضرر مبكر وبجرعات قليلة."],
["A serial organ fails as a whole when:",["Any one functional subunit is critically damaged","All subunits are damaged","Blood supply doubles","Oxygen rises"],0,"تسلسلي: وحدة واحدة تتضرر = العضو كله يتأثر (حبل شوكي، مريء)."],
["Which is a parallel organ?",["Lung","Spinal cord","Esophagus","Rectum"],0,"متوازية: رئتين وكبد وعضلة قلب؛ الضرر بيفضل محلي."]
],
recall:[
["List the two groups of factors modifying biological effects.","Characteristics of the radiation (energy, intensity, content) and characteristics of the target (tissue structure, age, gender, general health).","إشعاع وهدف."],
["Define LET and state how charge and velocity affect it.","LET is the energy transferred to tissue per unit track length (keV/µm). It increases as charge increases and velocity decreases; alpha particles have high LET, beta particles low LET.","تعريف الـ LET والعلاقة."],
["Define absorbed dose, equivalent dose and effective dose with units.","Absorbed dose: energy per unit mass, Gray (Gy). Equivalent dose: absorbed dose x WR, Sievert (Sv). Effective dose: equivalent dose x tissue weighting factor WT, Sievert (Sv).","التلات جرعات."],
["Explain why dose rate matters.","A dose causing irreparable damage over a short time may be survived if delivered over a longer period, because repair can keep up.","معدل الجرعة."],
["List the four target tissue characteristics.","Radiosensitivity, repair capacity of the cell, cell cycle phase (G2 greatest sensitivity), and metabolic factors such as oxygen concentration.","أربع عوامل هدف."],
["Define RBE.","The ratio of the 250 kV x-ray dose that produces a specific biological effect to the test dose of any radiation producing the same effect; related to LET.","تعريف RBE."],
["Explain the overkill effect.","Above about 100 keV/µm the RBE falls: ionization density in a cell exceeds the two events needed to inactivate it, so extra dose is wasted and densely ionizing radiation is inefficient.","هدر فوق ١٠٠ keV/µm."],
["State the Bergonie-Tribondeau law.","Tissue radiosensitivity depends on the excess of less-differentiated cells, the excess of active mitotic cells, and the duration of active proliferation.","تلات عوامل."],
["Compare H-type and F-type tissues.","H-type (hierarchical): two compartments, continuously dividing cells (stem cells, intestinal epithelium), acute response. F-type (flexible): no compartments, divide only if necessary (liver, thyroid), late response.","هرمية مقابل مرنة."],
["State the Ancel and Vintemberger factors.","1) Biological stress: damage to rapidly dividing cells appears early, to slowly dividing cells late. 2) Cell status before and after dose: response increases in optimal and decreases in suboptimal conditions; undifferentiated cells (bone marrow, intestinal crypt, basal skin) are damaged early at low doses.","إجهاد وحالة."],
["Compare serial and parallel organs with examples.","Serial: FSUs in series, one damaged subunit causes complications in the whole organ (spinal cord, esophagus, rectum, coronary arteries). Parallel: FSUs in parallel, damage stays in the subunit and the organ continues (lungs, liver, myocardium).","تسلسلية ومتوازية."]
]
}
];

/* ===== Strand C loader: replace CT/Radiobiology with the 3 new lectures each,
   strip "Course contents" sections everywhere (standing rule), reset old progress ===== */
(function(){
"use strict";
if(typeof DATA==="undefined"||typeof SUBJECTS==="undefined")return;

/* ---- 1. standing rule: no course-contents / syllabus / textbook sections ---- */
var DROP_SEC={"photo1":[0],"tech1":[0],"tech7":[0]};
var MIXED_SEC={"np7":6,"photo6":5,"tech11":4,"tech13":4,"tech15":4,"tech17":3};
var RETITLE={
 "np7":["History and PET example","التاريخ ومثال PET"],
 "photo6":["Factors affecting development","عوامل التحميض"],
 "tech11":["Respiratory system functions","وظائف الجهاز التنفسي"],
 "tech13":["Individual cranial bones","العظام القحفية"],
 "tech15":["Ethmoid and frontal sinuses","الجيوب الإيثمويدية والجبهية"],
 "tech17":["Curvatures and special vertebrae","الانحناءات والفقرات الخاصة"]
};
var OBJRE=/^(<p[^>]*>)?\s*(?:<b>)?\s*(?:Lecture\s+)?(?:Objectives?|الأهداف|الهدف)\s*(?:<\/b>)?\s*:[^.]*\.\s*/;
function stripTags(h){return String(h||"").replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").trim()}
Object.keys(DROP_SEC).forEach(function(lid){
 var L=DATA[lid];if(!L||!L.sections)return;
 DROP_SEC[lid].slice().sort(function(a,b){return b-a}).forEach(function(i){
  if(L.sections[i])L.sections.splice(i,1);
 });
});
Object.keys(MIXED_SEC).forEach(function(lid){
 var L=DATA[lid];if(!L||!L.sections)return;
 var sec=L.sections[MIXED_SEC[lid]];if(!sec)return;
 if(RETITLE[lid]){sec.title_en=RETITLE[lid][0];sec.title_ar=RETITLE[lid][1];}
 if(sec.blocks&&sec.blocks.length){
  var b=sec.blocks[0];
  b.en=String(b.en||"").replace(OBJRE,"$1");
  b.ar=String(b.ar||"").replace(OBJRE,"$1");
  if(!stripTags(b.en)&&!stripTags(b.ar))sec.blocks.shift();
 }
});

/* ---- 2. compact -> full schema, with deterministic quiz-option shuffle ---- */
function h32(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=(h*16777619)>>>0}return h}
function shuffleQuiz(q){
 var o=q[1].slice(),correct=o[q[2]],a=h32(String(q[0]));
 function rnd(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
 for(var i=o.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1));var t=o[i];o[i]=o[j];o[j]=t}
 return {q:q[0],o:o,a:o.indexOf(correct),w:q[3]||""};
}
function expand(entry,subj){
 var sec=entry.secs.map(function(sc,i){
  return {id:entry.id+"_"+(i+1),title_en:sc[0],title_ar:sc[1],figs:[],
   blocks:sc[2].map(function(b){return {en:b[0],ar:b[1]}}),
   terms:(sc[3]||[]).map(function(t){return [t[0],t[1],t[2]||""]})};
 });
 return {name:SUBJECTS[subj].name,lec:"Lecture "+entry.num+" - "+entry.title,short:SUBJECTS[subj].short,
  sections:sec,
  flash:entry.flash.map(function(f){return {f:f[0],b:f[1]}}),
  quiz:entry.quiz.map(shuffleQuiz),
  recall:entry.recall.map(function(r){return {q:r[0],a:r[1],w:r[2]||""}}),
  slides:entry.slides};
}

/* ---- 3. replace CT and Radiobiology entirely ---- */
var i,entry,id,title,titles;
for(i=1;i<=19;i++){delete DATA["ct"+i];delete DATA["bio"+i];}
[["ct",NL_CT],["bio",NL_BIO]].forEach(function(pair){
 var subj=pair[0],NL=pair[1];titles=[];
 for(i=0;i<NL.length;i++){
  entry=NL[i];id=subj+(i+1);title=entry.title;
  titles.push(title);
  DATA[id]=expand({id:id,num:i+1,title:title,secs:entry.secs,flash:entry.flash,quiz:entry.quiz,recall:entry.recall,slides:entry.slides},subj);
 }
 SUBJECTS[subj].titles=titles;
});

/* ---- 4. one-time reset of old CT/Radiobiology progress (content was replaced) ---- */
try{
 if(typeof S!=="undefined"&&S&&!S.__ctbioResetV1){
  for(var j=1;j<=19;j++){delete S["ct"+j];delete S["bio"+j];}
  S.__ctbioResetV1=1;
  if(typeof save==="function")save();
 }
}catch(e){}

/* ---- 5. fix abbreviation + mnemonic tables for the new lectures (jino-lab) ---- */
try{
 if(typeof SC_ABBR!=="undefined"){
  for(var k=1;k<=19;k++){delete SC_ABBR["ct"+k];delete SC_ABBR["bio"+k];}
  SC_ABBR.ct1=[["CAT","Computerized Axial Tomography"],["ACTA","Automatic Computerized Transverse Axial (first whole-body CT, 1974)"],["EBT","Electron Beam Tomography (5th generation)"],["HU","Hounsfield Units"]];
  SC_ABBR.ct2=[["HU","Hounsfield Units"],["FOV","Field Of View"],["WW","Window Width"],["WL","Window Level"],["MPR","Multiplanar Reconstruction"],["MIP","Maximum Intensity Projection"],["MinIP","Minimum Intensity Projection"],["SSD","Shaded Surface Display"],["VR","Volume Rendering"],["FBP","Filtered Back Projection"],["IR","Iterative Reconstruction"],["MBIR","Model-Based Iterative Reconstruction"],["DLIR","Deep Learning Image Reconstruction"]];
  SC_ABBR.ct3=[["DAS","Data Acquisition System"],["HVG","High Voltage Generator"],["AEC","Automatic Exposure Control"],["kVp","Kilovoltage peak"],["mAs","Milliampere-seconds"]];
  SC_ABBR.bio1=[["DNA","Deoxyribonucleic Acid"],["RNA","Ribonucleic Acid"],["ER","Endoplasmic Reticulum"]];
  SC_ABBR.bio2=[["LET","Linear Energy Transfer"],["p53","Protein that stops the cell cycle after DNA damage"],["HO2","Hydroperoxyl radical (long-lived)"],["H2O2","Hydrogen peroxide"]];
  SC_ABBR.bio3=[["LET","Linear Energy Transfer"],["RBE","Relative Biological Effect"],["Gy","Gray (absorbed dose)"],["Sv","Sievert (equivalent/effective dose)"],["WR","Radiation Weighting factor"],["WT","Tissue weighting factor"],["FSU","Functional Subunit"],["ICRP","International Commission on Radiological Protection"],["CNS","Central Nervous System"]];
 }
 if(typeof SC_MNE!=="undefined"){
  for(var m=1;m<=19;m++){delete SC_MNE["ct"+m];delete SC_MNE["bio"+m];}
  SC_MNE.ct1=[
   ["7 generations motion","1-2 Translate, 3 RR, 4 RS, 5 E-beam, 6 Helical, 7 Multislice","1st-2nd translate-rotate, 3rd rotate-rotate, 4th rotate-stationary, 5th electron beam, 6th helical, 7th multislice"],
   ["HU anchors","Air -1000 · Water 0 · Bone +1000","A-W-B: air, water, bone"],
   ["History dates","17-63-71-79","Radon 1917, Cormack 1963, Hounsfield first scan 1971, Nobel 1979"],
   ["First whole-body CT","ACTA 74","Robert Ledley, 1974"]];
  SC_MNE.ct2=[
   ["Window settings","Brain 80/40 · Bone 2000/400 · Lung 1500/-600","WW/WL for each tissue"],
   ["HU formula","(µt - µw)/µw × 1000","Tissue minus water over water, times 1000"],
   ["Nyquist","Sample at ≥ 2× the highest frequency","2x or aliasing"],
   ["Reconstruction generations","FBP → IR → MBIR → DLIR","كل جيل أقل ضوضاء من اللي قبله"]];
  SC_MNE.ct3=[
   ["3 CT subsystems","G-D-C: Gantry, Data, Computer","Gantry, data acquisition, computer/display"],
   ["Gantry numbers","Aperture 70-80 cm · Tilt ±30°","الفتحة والميل"],
   ["Tube heat","99% heat, 1% x-rays","أغلب الطاقة حرارة"],
   ["Slip ring vs cables","Slip ring = continuous rotation","الحلقة الانزلاقية بتخلي الدوران مستمر"]];
  SC_MNE.bio1=[
   ["Mitosis stages","P-MAT = Pizza Makes Afternoon Tasty","Prophase, Metaphase, Anaphase, Telophase"],
   ["Cycle sensitivity","G2/M حساسة · S مقاومة","S فيها إنزيمات إصلاح كتير"],
   ["4 elements = 95%","O-C-H-N","أكسجين كربون هيدروجين نيتروجين"],
   ["Ribosome mix","65 RNA · 35 P","65% RNA و35% بروتين"]];
  SC_MNE.bio2=[
   ["Ionization energy","33 eV","يكسر رابطة C=C (4.9 eV) بسهولة"],
   ["Direct vs indirect","Direct = 1/4 to 1/3 · Indirect = الباقي","أغلب الضرر غير مباشر"],
   ["Radical lifetimes","H/OH 10^-10 · H2O2 10^-5","HO2 أطول عمراً بيوصل للنواة"],
   ["p53 rule","No repair → apoptosis","p53 يوقف الدورة، لو الإصلاح فشل: موت مبرمج"]];
  SC_MNE.bio3=[
   ["LET rule","Charge ↑ velocity ↓ = LET ↑","ألفا عالي، بيتا منخفض"],
   ["Dose ladder","Gy ×WR→ Sv (equivalent) ×WT→ Sv (effective)","جرعة ممتصة ثم مكافئة ثم فعالة"],
   ["Overkill","RBE falls above 100 keV/µm","الزيادة عن حدثين لكل خلية هدر"],
   ["Serial vs parallel","Serial: cord-esophagus-rectum-coronary · Parallel: lungs-liver-heart","تسلسلي وحدة تبوظ الكل"]];
 }
}catch(e){}

/* ---- 6. leave deleted views, then re-render ---- */
try{
 if(typeof cur!=="undefined"&&typeof cur==="string"&&cur&&cur.indexOf("subj:")!==0&&cur!=="plan"&&!DATA[cur])cur=null;
}catch(e){}
try{if(typeof render==="function")render()}catch(e){}
})();

/* ===== Strand D: plan restart + today-only view (jino-lab only) ===== */
(function(){
  if(typeof PLAN_WEEKS==="undefined"||typeof planState!=="function")return; /* jino-study has no plan */
  /* --- sync LECTURES with the new 3-lecture lists (plan labels/counts read LECTURES) --- */
  try{ if(typeof LECTURES!=="undefined"){ if(SUBJECTS.ct&&SUBJECTS.ct.titles)LECTURES.ct=SUBJECTS.ct.titles.slice(); if(SUBJECTS.bio&&SUBJECTS.bio.titles)LECTURES.bio=SUBJECTS.bio.titles.slice(); } }catch(e){}
  /* --- one-time restart: rebuild plan from today (week of Sat 28 Nov), new lectures --- */
  if(!S.__planRestartV4){
    S.__planRestartV4=1;
    S.plan=null; S.planV=null;
    S.planStart="2026-11-28"; /* keep Sat-anchored weeks; week 1 = Wed(today)..Fri */
    save();
  }
  function genPlanV3(){
    const keys=Object.keys(SUBJECTS), tot={}, ptr={}; let N=0;
    keys.forEach(k=>{tot[k]=LECTURES[k].length;ptr[k]=0;N+=tot[k]});
    const queue=[];
    for(let n=0;n<N;n++){
      let best=null,bv=-1;
      keys.forEach(k=>{ if(ptr[k]<tot[k]){const v=(tot[k]-ptr[k])/tot[k]; if(v>bv+1e-9){bv=v;best=k}} });
      queue.push({s:best,l:ptr[best]});ptr[best]++;
    }
    const w1n=Math.min(6,Math.ceil(N/PLAN_WEEKS));
    const rem=N-w1n, base=Math.floor(rem/(PLAN_WEEKS-1)), extra=rem%(PLAN_WEEKS-1);
    const perWeek=[w1n]; for(let w=2;w<=PLAN_WEEKS;w++)perWeek.push(base+((w-2)<extra?1:0));
    S.plan={}; let at=0;
    for(let w=1;w<=PLAN_WEEKS;w++){
      S.plan[w]={6:[],0:[],1:[],2:[],3:[],4:[],5:[]};
      const items=queue.slice(at,Math.min(at+perWeek[w-1],N)); at+=items.length;
      const days=(w===1)?[3,4]:[6,0,1,2,3,4]; /* week 1: Wed+Thu only (plan starts today Wed) */
      let a=0;
      days.forEach((dd,di2)=>{const c=Math.floor(items.length/days.length)+(di2<items.length%days.length?1:0);for(let z=0;z<c;z++){const it=items[a++];S.plan[w][dd].push({s:it.s,l:it.l,done:false})}});
      const by={};items.forEach(it=>{(by[it.s]=by[it.s]||[]).push(it.l+1)});
      const parts=keys.filter(k=>by[k]).map(k=>{const a2=by[k];return SUBJECTS[k].short+" "+(a2.length>1?a2[0]+"-"+a2[a2.length-1]:a2[0])});
      if(parts.length)S.plan[w][5].push({s:"rev",l:-1,done:false,label:"مراجعة الأسبوع: "+parts.join(" + ")+" (كويز + تسميع)"});
    }
    S.planV=4; save();
  }
  planState=function(){ if(!S.plan||S.planV!==4)genPlanV3(); return S.plan; };
  window.planState=planState;
  /* --- today-only view --- */
  planView=function(){
    const p=planState(); const di=dateInfo(); const stats=planStats();
    let w=(di.state==="after")?PLAN_WEEKS:di.week;
    const weekDone=ww=>{const wp=p[ww];return wp&&Object.values(wp).every(dl=>dl.every(x=>x.done))};
    while(w<PLAN_WEEKS&&weekDone(w))w++;
    planWeek=w;
    const jsDay=(di.state==="in")?di.jsd:3;
    const dayMeta=DAYS.find(d=>d[0]===jsDay)||DAYS[4];
    const LI=lateInfo();
    const wp=p[w]||{};
    const wkItems=[]; Object.values(wp).forEach(dl=>dl.forEach(x=>wkItems.push(x)));
    const wkDone=wkItems.filter(x=>x.done).length;
    const list=wp[jsDay]||[];
    let h=`<div class="card"><h3 style="margin-top:0">مذاكرة النهارده · Today</h3>
    <p class="small" dir="rtl" style="margin-top:0;text-align:right">الخطة اتجددت من النهارده على المحاضرات الجديدة. هنا بتشوف مذاكرة يومك بس: كل يوم يظهر لوحده، والجمعة مراجعة للأسبوع كله. لما تخلّص الأسبوع ده كله (مع مراجعة الجمعة) الأسبوع اللي بعده هيظهر لوحده. محاضرة فاتتك؟ بتظهرلك هنا تاني يوم عليها علامة «متأخرة». تقدر تعدّل يومك زي ما تحب من «تعديل اليوم» أو تضيف من «+ إضافة».</p>
    <div class="pct" style="margin:2px 0">أسبوع ${w} من ${PLAN_WEEKS} · ${wkDone}/${wkItems.length} sessions done</div>
    <div class="bar" style="margin:8px 0"><div style="width:${pct(wkDone,wkItems.length)}%"></div></div>
    <div class="pct">${stats.done}/${stats.total} total · ${stats.pct}%</div>
    <button class="btn shplanbtn" style="margin-top:8px;width:100%" onclick="shPlanOpen()">📤 شارك خطتي · Share my plan</button></div>
    <div class="card" style="padding:12px"><div class="daycol" style="min-width:0">
    <div class="dh"><b>${dayMeta[1]} · ${dayMeta[2]} <small style="font-weight:600;color:#6b7280">${fmtD(dayDate(w,jsDay))}</small></b><span class="today">اليوم</span><span style="display:flex;gap:6px"><button class="chk editday" style="background:#fef3c7;color:#92400e;border:0;border-radius:8px;padding:5px 10px;font-weight:800;cursor:pointer" onclick="planEditOpen(${jsDay})">تعديل اليوم</button><button class="chk" style="background:#eef2ff;color:#3730a3;border:0;border-radius:8px;padding:5px 10px;font-weight:800;cursor:pointer" onclick="planForm(${jsDay})">+ إضافة</button></span></div>`;
    if(planEdit&&planEdit.jsd===jsDay)h+=planEditorHTML(jsDay);
    if(planFormDay===jsDay){
      h+=`<div class="addbox"><select id="pf-subj" onchange="planLecOpts()"><option value="ct">Basic CT Radiography</option><option value="bio">Radiobiology</option><option value="np">Nuclear Medicine Physics</option><option value="photo">Radiographic Photography</option><option value="tech">Radiographic Technique II</option><option value="rev">مراجعة / Review</option></select> <select id="pf-lec"></select> <button class="btn" style="margin-top:6px;padding:10px" onclick="planAdd(${jsDay})">أضف لليوم دا</button></div>`;
    }
    const lateL=LI.at[w+"|"+jsDay]||[];
    lateL.forEach(x=>{ const s=x.it,lid=s.s+(s.l+1),inApp=!!DATA[lid];
      h+=`<div class="sess late"><div class="dot" style="background:#dc2626"></div><div class="si"><span class="ltag">متأخرة</span>${SUBJECTS[s.s].name} - Lec ${s.l+1}: ${LECTURES[s.s][s.l]}<small>من أسبوع ${x.w} · ${DAYS.find(d=>d[0]===x.jd)[1]}</small></div> ${inApp?`<button class="chk" style="background:var(--grad);color:#fff;border:0" onclick="goLec('${lid}')">افتح</button>`:''} <button class="chk" onclick="planToggleLate(${x.w},${x.jd},${x.i})">تم</button></div>`; });
    if(!list.length&&!lateL.length)h+=`<div class="small" style="margin:8px 0">مفيش جلسات النهارده - راحة 😌</div>`;
    list.forEach((s,i)=>{
      const label=s.s==="rev"?revLabel(w,s):(SUBJECTS[s.s].name+" - Lec "+(s.l+1)+": "+LECTURES[s.s][s.l]);
      const lid=s.s+(s.l+1); const inApp=(s.s!=="rev"&&DATA[lid]);
      h+=`<div class="sess ${s.done?'done':''}"><div class="dot"></div><div class="si">${label}<small>${s.s==="rev"?"مراجعة أسبوعية":(inApp?"موجودة في التطبيق ✅":"")}</small>${(LI.from[w+"|"+jsDay+"|"+i]&&!s.done)?`<small class="lnote">متأخرة ← ظاهرة في أسبوع ${LI.from[w+"|"+jsDay+"|"+i].w} يوم ${DAYS.find(d=>d[0]===LI.from[w+"|"+jsDay+"|"+i].jd)[1]}</small>`:""}</div> ${inApp?`<button class="chk" style="background:var(--grad);color:#fff;border:0" onclick="goLec('${lid}')">افتح</button>`:''} <button class="chk" onclick="planToggle(${jsDay},${i})">${s.done?'✓':'تم'}</button> <button class="del" onclick="planDel(${jsDay},${i})">حذف</button></div>`; });
    h+=`</div></div>`;
    return h;
  };
  window.planView=planView;
  if(typeof cur!=="undefined"&&cur==="plan"&&typeof render==="function")render();
})();

/* ===== Restore lecture images (new CT 1-3 / Radiobiology 1-3) ===== */
(function(){
  try{
    if(!window.PICS2||typeof PICS==="undefined")return;
    ["ct1","ct2","ct3","bio1","bio2","bio3"].forEach(k=>{delete PICS[k]});
    Object.assign(PICS, window.PICS2);
    if(typeof hydrate==="function")hydrate();
  }catch(e){}
})();
// == Arabic-script transliteration for English terms (Jino rule: non-abbrev terms in Arabic boxes -> Arabic script, abbreviations stay English) ==
(function(){
var TR_FULL={
"Cell theory: all living things are made of cells, cells are the basic unit of structure/function, and all cells come from other cells.":"نظرية الخلية: كل الكائنات الحية متكوّنة من خلايا، والخلية هيّ وحدة البناء والوظيفة الأساسية، وكل الخلايا بتيجي من خلايا تانية.",
"Eukaryotic = membrane-bound organelles; prokaryotic = none.":"اليوكاريوتيك عندها عضيات محاطة بأغشية؛ البروكاريوتيك لأ.",
"Unicellular organisms such as bacteria are prokaryotes.":"الكائنات وحيدة الخلية زي البكتيريا بروكاريوتس.",
"The nucleus contains chromatin (DNA) and controls metabolism and reproduction.":"النواة فيها كروماتين (DNA) وبتتحكم في الأيض والتكاثر.",
"Chromatin (DNA) carries the protein-making directions.":"الكروماتين (DNA) شايل تعليمات تصنيع البروتين.",
"The nucleolus is inside the nucleus and makes ribosomes.":"النوية جوّه النواة وبتصنع الريبوسومات.",
"Ribosomes make proteins (RNA + protein).":"الريبوسومات بتصنع البروتينات (RNA + بروتين).",
"Cytoplasm is the gel that holds/suspends the organelles.":"السيتوبلازم هوّ الجل اللي ماسك ومعلّق العضيات.",
"Rough ER is studded with ribosomes; smooth ER has none visible.":"الـ ER الخشنة مغطّاة بريبوسومات؛ الناعمة مفيش عليها حاجة ظاهرة.",
"The Golgi apparatus is the cell's sorting/shipping station.":"جهاز جولجي هوّ محطة الفرز والشحن بتاعة الخلية.",
"Lysosomes digest waste and invading bacteria.":"الليسوسومات بتهضم الفضلات والبكتيريا الغازية.",
"Mitochondria release energy by converting glucose to ATP.":"الميتوكوندريا بتطلّع الطاقة بتحويل الجلوكوز لـ ATP.",
"Vacuoles are membrane-enclosed storage sacs.":"الفجوات أكياس تخزين محاطة بغشاء.",
"Selective = chooses, permeability = filter through.":"سيليكتيف يعني بتختار، وبيرميابيليتي يعني تنفّذ زي الفلتر.",
"Homeostasis = internal balance of nutrients and water.":"الهوميوستازيس = اتزان داخلي للغذاء والمية.",
"Humans have 46 chromosomes = 23 pairs.":"الإنسان عنده 46 كروموسوم = 23 زوج.",
"The cell cycle = growth and division in eukaryotic cells.":"دورة الخلية = نمو وانقسام في الخلايا اليوكاريوتيك.",
"G1 (growth), S (synthesis), G2, M (division).":"G1 (نمو)، S (تخليق)، G2، M (انقسام).",
"Mitosis = faithful reproduction of the parent's genetic material.":"الميتوزيس = نسخ أمين للمادة الوراثية بتاعة الخلية الأم.",
"Interphase = chromosome copying; each chromosome becomes two sister chromatids.":"الإنترفيز = نسخ الكروموسومات؛ كل كروموسوم بيبقى كروماتيدين توأم.",
"Centrioles (poles) move apart and spindle fibers form between them.":"السنتريولات (الأقطاب) بتتباعد وألياف المغزل بتتكوّن بينهم.",
"Metaphase = chromatids attach to spindle fibers.":"الميتافيز = الكروماتيدات بتمسك في ألياف المغزل.",
"Anaphase = separation and movement to the poles.":"الأنافيز = انفصال وحركة ناحية الأقطاب.",
"Telophase = two new nuclei; chromosomes return to chromatin; mitosis ends.":"التيلوفيز = نواتين جداد؛ الكروموسومات بترجع كروماتين؛ الميتوزيس بيخلص.",
"Cytokinesis happens after mitosis and splits the cytoplasm into two daughter cells.":"السايتوكينيسيس بيحصل بعد الميتوزيس وبيقسّم السيتوبلازم لخليتين بنات.",
"I Pray More At The Church = the order of cell-division stages.":"آي براي مور آت ذا تشيرش = ترتيب مراحل انقسام الخلية.",
"G1/S gates entry from G1 into the DNA synthesis phase.":"بوابة G1/S بتنظّم دخول الخلية من G1 لمرحلة تخليق الـ DNA.",
"It checks correct size and correct environment, using cyclins and Cdks.":"بتتأكد من الحجم الصح والبيئة الصح، عن طريق السايكلينز والـ Cdks.",
"Only correct spindle attachment lets mitosis proceed; otherwise chromosomes fail to separate.":"بس التصاق المغزل الصح هوّ اللي بيخلّي الميتوزيس يكمل؛ وإلا الكروموسومات بتفشل تتفصل.",
"The slide lists gene expression, protein synthesis and phenotype; ATP is mitochondria's job.":"السلايد بيعدّد الجين إكسبرشن وتخليق البروتين والفينوتايب؛ الـ ATP شغلانة الميتوكوندريا.",
"~2 m of DNA packed into a 0.005 mm cell by supercoiling.":"حوالي 2 متر DNA متعبّي في خلية 0.005 مم عن طريق السوبركويلينج.",
"Chromatin = chromosomal material of DNA, RNA and histone/non-histone proteins.":"الكروماتين = المادة الكروموسومية: DNA وRNA وبروتينات هيستون ولا-هيستون.",
"Histones bind DNA and help it coil during division.":"الهيستونات بتمسك الـ DNA وبتساعده يلتف وقت الانقسام.",
"Centromere = chromatid junction and spindle-fiber attachment point.":"السنترومير = نقطة وصل الكروماتيدات ومكان ارتباط ألياف المغزل.",
"Gene = base sequence coding for one protein.":"الجين = تسلسل قواعد بيكوّد لبروتين واحد.",
"Helicase breaks the H-bonds and unwinds the helix.":"الهيليكيز بيكسر روابط الـ H وبيفك اللولب.",
"They attach to keep the strands separated.":"بتمسك علشان تخلي الشريطين متفصلين.",
"Topoisomerase allows rotation around a single strand to relieve stress.":"التوبوأيزوميريز بيسمح بالدوران حوالين شريط واحد علشان يخفف الشد.",
"Primase polymerizes the RNA primer.":"البريميز بيبلمر برايمر الـ RNA.",
"New DNA is always synthesized 5' to 3'.":"الـ DNA الجديد بيتصنع دايماً من 5' لـ 3'.",
"The lagging strand is built discontinuously as Okazaki fragments, later joined by ligase.":"الشريط اللاجينج بيتبنى على دفعات في صورة أجزاء أوكازاكي، وبعدين اللايجيز بيوصّلها.",
"Transcription = single-stranded RNA from one DNA strand template.":"الترانسكريبشن = RNA مفرد الشريط من قالب شريط DNA واحد.",
"Transcription = mRNA copied from DNA.":"الترانسكريبشن = mRNA متنسوخ من DNA.",
"RNA polymerase unwinds the DNA first.":"الـ RNA بوليميريز بيفك الـ DNA الأول.",
"The promoter is the DNA start sequence RNA polymerase binds.":"البروموتر هوّ تسلسل البداية في الـ DNA اللي الـ RNA بوليميريز بيمسك فيه.",
"Polymerase + initiation factor = the enzyme that recognizes promoters.":"البوليميريز + عامل البداية = الإنزيم اللي بيتعرّف على البروموترز.",
"It is released and recycled for other reactions.":"بيتطلّق ويتعاد تدويره لتفاعلات تانية.",
"At the termination signal the RNA and machinery are released.":"عند إشارة الإنهاء الـ RNA والماكينة بيتطلّقوا.",
"Rho factor is involved in termination, breaking template-RNA H-bonds.":"عامل رو (Rho) بيشارك في الإنهاء، بيكسر روابط الـ H بين القالب والـ RNA.",
"The slide lists mRNA, tRNA and rRNA.":"السلايد بيعدّد mRNA وtRNA وrRNA.",
"Transcription is like replication except A pairs with U (not T).":"الترانسكريبشن زي الريبليكيشن إلا إن الـ A بتتزاوج مع U (مش T).",
"Transcription stops at a stop codon.":"الترانسكريبشن بيقف عند كودون الوقف.",
"RNA polymerase unwinds DNA and builds the RNA strand.":"الـ RNA بوليميريز بيفك الـ DNA ويبني شريط الـ RNA.",
"One strand of DNA is transcribed into single-stranded RNA.":"شريط واحد من الـ DNA بيتنسخ لـ RNA مفرد.",
"1895; the first radiograph followed in January 1896.":"1895؛ وأول راديوجراف اتعمل في يناير 1896.",
"Antoine Henri Becquerel; Marie Curie is also part of this early history.":"أنطوان هنري بيكريل؛ وماري كوري كمان جزء من التاريخ المبكر ده.",
"Radium dial painters developed bone cancer in the 1920s.":"عمال طلاء الساعات بالراديوم اتصابوا بسرطان العظام في العشرينات.",
"Thorotrast administration in the 1930s.":"إعطاء الثوروتراست في التلاتينات.",
"H-O-H gives H* + OH* (radicals) or H+ + OH- (ionization).":"H-O-H بتدّي H* + OH* (جذور حرة) أو H+ + OH- (تأيين).",
"Two hydroxyl radicals form hydrogen peroxide (H2O2).":"جذرين هيدروكسيل بيكوّنوا بيروكسيد الهيدروجين (H2O2).",
"O2 creates more stable, longer-lived hydroperoxy and organic peroxy radicals.":"الـ O2 بيكوّن جذور هيدروبيروكسي وبيروكسي عضوية أثبت وأطول عمراً.",
"Within a 2-3 nm water column around DNA.":"في عمود مية 2-3 نانومتر حوالين الـ DNA.",
"Higher LET means less dose is required.":"كل ما الـ LET يعلي، الجرعة المطلوبة بتقل.",
"Direct action = high LET (alpha, neutrons).":"التأثير المباشر = LET عالي (ألفا، نيوترونات).",
"Indirect action = low LET (X, gamma).":"التأثير غير المباشر = LET واطي (X، جاما).",
"Lesions: base damage, single- and double-strand breaks.":"الآفات: تلف القواعد، وكسور الشريط المفرد والمزدوج.",
"Outcome = lesions + their persistence + cellular danger sensing and survival/death pathways.":"النتيجة = الآفات + استمراريتها + استشعار الخلية للخطر ومسارات البقاء/الموت.",
"DSB repair, checkpoint arrest and cell death dictate life or death after IR.":"إصلاح الـ DSB ووقف نقاط التفتيش وموت الخلية بيحددوا الحياة أو الموت بعد الإشعاع.",
"Loss of proliferative/reproductive ability following RT determines outcome.":"فقدان القدرة على التكاثر بعد العلاج الإشعاعي هوّ اللي بيحدد النتيجة.",
"Quiescence = 'sleeping', reversible and physiological.":"الكويسنس = 'نوم'، عكسي وفسيولوجي.",
"Senescence = aging; irreversible and non-physiological. IR can cause it.":"السينيسنس = شيخوخة؛ غير عكسي ومش فسيولوجي. الإشعاع ممكن يسببه.",
"Most reproductive cells die a mitotic death.":"معظم الخلايا التكاثرية بتموت موتة ميتوزية.",
"On average 2-3 cell divisions after 2 Gy, over several days.":"في المتوسط 2-3 انقسامات بعد 2 Gy، على مدار أيام.",
"Chromosome loss + failure of spindle formation in cytokinesis.":"فقدان كروموسومات + فشل تكوين المغزل في السايتوكينيسيس.",
"Interphase death is rapid (4-24 h) and happens without cell division.":"الموت في الإنترفيز سريع (4-24 ساعة) وبيحصل من غير انقسام.",
"Physiologic PCD: morphogenesis + homeostatic control of cell numbers.":"الـ PCD الفسيولوجي: تشكيل الأعضاء + التحكم هوميوستاتيك في أعداد الخلايا.",
"Pathologic PCD = self-sacrifice of damaged/infected cells, with inflammation.":"الـ PCD المرضي = تضحية ذاتية للخلايا المتضررة/المصابة، مع التهاب.",
"Apoptosis is a 'silent death' with NO inflammatory response.":"الأبوبتوسيس 'موت صامت' من غير أي استجابة التهابية.",
"Autophagy = lysosomal self-digestion under nutrient/growth-factor deprivation.":"الأوتوفاجي = هضم ذاتي ليسوسومي عند نقص الغذاء/عوامل النمو.",
"Necrosis is rapid, non-physiological, affects groups, with inflammation.":"النيكروزيس سريعة، غير فسيولوجية، بتأثر على مجموعات، مع التهاب.",
"Mutations in death pathways are associated with cancer and affect radiosensitivity.":"طفرات مسارات الموت مرتبطة بالسرطان وبتأثر على الحساسية الإشعاعية.",
"Nuclear DNA is the major target; membrane and organelle injury are minor.":"الـ DNA النووي هوّ الهدف الرئيسي؛ إصابة الغشاء والعضيات ثانوية.",
"Direct ~15%, indirect ~85% (water is the main radical source).":"مباشر ~15%، غير مباشر ~85% (المية هيّ المصدر الرئيسي للجذور).",
"Oxygen fixates the injury; sulfhydryl compounds promote repair.":"الأكسجين بيثبّت الإصابة؛ مركبات السلفهيدريل بتعزز الإصلاح.",
"Base pair injury is easily repaired and error-free.":"إصابة أزواج القواعد سهلة الإصلاح وبدون أخطاء.",
"Deletion is rapidly repaired but not necessarily error-free.":"الحذف بيتصلّح بسرعة لكن مش شرط بدون أخطاء.",
"DSBs are difficult, error-prone, and a high-dose/high-LET event.":"الـ DSB صعبة ومعرّضة للخطأ، وحدث جرعة عالية/LET عالي.",
"Proto-oncogenes (normal) become oncogenes when mutated.":"البروتو-أونكوجينات (الطبيعية) بتبقى أونكوجينات لما تطفر.",
"Tumor suppressors directly or indirectly prevent division or cause cell death.":"مثبطات الأورام بتمنع الانقسام أو بتسبب موت الخلية بشكل مباشر أو غير مباشر.",
"Single-hit killing (one photon, mostly DSBs) = initial straight portion.":"القتل بضربة واحدة (فوتون واحد، أغلبه DSB) = الجزء المستقيم الأولاني.",
"Shoulder = repair capability; wider in slowly dividing cells.":"الكتف = قدرة الإصلاح؛ أوسع في الخلايا بطيئة الانقسام.",
"Alpha/beta = equality of single- and multi-hit killing.":"ألفا/بيتا = تساوي القتل بضربة واحدة ومتعدد الضربات.",
"High LET is densely ionizing and removes the shoulder.":"الـ LET العالي مؤين بكثافة وبيلغي الكتف.",
"Maximum effect at about 100 keV/micron; photons average ~1.":"أقصى تأثير عند حوالي 100 keV/ميكرون؛ الفوتونات متوسطها ~1.",
"M phase (mitosis) is very sensitive; G2 also sensitive.":"مرحلة M (الميتوزيس) حساسة جداً؛ وG2 كمان حساسة.",
"Repair, Reassortment, Reoxygenation, Repopulation.":"ريبير، ريأسورتمنت، ريأكسجينيشن، ريبوبيوليشن.",
"LET = energy per unit track length, in keV/micron.":"LET = الطاقة لكل وحدة طول مسار، بـ keV/ميكرون.",
"X and gamma rays are sparsely ionizing, low-LET.":"أشعة X وجاما مؤينة بشكل متناثر، LET واطي.",
"Low-LET damage is primarily indirect (free radicals) and usually sublethal/repairable.":"تلف الـ LET الواطي غير مباشر أساساً (جذور حرة) وعادة تحت-قاتل/قابل للإصلاح.",
"Sublethal damage is usually repairable.":"التلف تحت-القاتل عادة قابل للإصلاح.",
"Alpha particles, heavy ions and low-energy neutrons are high-LET.":"جسيمات ألفا والأيونات الثقيلة والنيوترونات واطية الطاقة = LET عالي.",
"High-LET particles exhaust energy in a shorter track and penetrate less far.":"جسيمات الـ LET العالي بتفرّغ طاقتها في مسار أقصر وبتخترق مسافة أقل.",
"Internally, high-LET can cause multiple-strand DNA breaks and irreparable damage.":"داخلياً، الـ LET العالي ممكن يسبب كسور DNA متعددة الشرائط وتلف غير قابل للإصلاح.",
"RBE = dose of 250-kVp reference X rays / dose of test radiation for the same effect.":"RBE = جرعة أشعة X مرجعية 250-kVp ÷ جرعة الإشعاع محل الاختبار لنفس التأثير.",
"Protraction = continuous low dose rate; fractionation = split doses.":"البروتراكشن = معدل جرعة واطي مستمر؛ الفراكشنيشن = جرعات مقسمة.",
"Same rate, equal separated fractions = fractionation; the mouse survives.":"نفس المعدل، جرعات متساوية متفصولة = فراكشنيشن؛ الفار بيعيش.",
"Time permits repair and recovery.":"الوقت بيسمح بالإصلاح والتعافي.",
"OER = dose (deprived) / dose (oxygenated) for an identical response.":"OER = جرعة (محرومة من الأكسجين) ÷ جرعة (مؤكسجنة) لنفس الاستجابة.",
"High-LET acts directly, so oxygen doesn't matter: OER about 1.":"الـ LET العالي بيأثر مباشرة، فالأكسجين مش مؤثر: OER حوالي 1.",
"TBI syndromes: prodromal, cerebrovascular, GI, hematopoietic.":"متلازمات الـ TBI: برودرومال، وعائية دماغية، هضمية، دموية.",
"GI symptoms plus neuromuscular easy fatigability; dose-dependent.":"أعراض هضمية + إرهاق عصبي عضلي سريع؛ معتمدة على الجرعة.",
">100 Gy gamma rays; death within hours.":"أكتر من 100 Gy جاما؛ الموت خلال ساعات.",
"Death within hours from cardiovascular and neuromuscular complications.":"الموت خلال ساعات من مضاعفات قلبية وعائية وعصبية عضلية.",
"Loss of the GI epithelial lining.":"فقدان البطانة الظهارية للجهاز الهضمي.",
"<8 Gy; marrow and spleen suppressed; deaths peak ~30 days.":"أقل من 8 Gy؛ النخاع والطحال مثبطين؛ الوفيات بتقمّم عند ~30 يوم.",
"Low doses stimulate short-term; high doses suppress.":"الجرعات الواطية بتحفّز على المدى القصير؛ العالية بتثبّط.",
"Radiation increases the rate of the same mutations that occur spontaneously.":"الإشعاع بيزوّد معدل نفس الطفرات اللي بتحصل تلقائياً.",
"1 rem per generation = +1% background mutation rate.":"1 rem لكل جيل = +1% في معدل الطفرات الخلفي.",
"They fail to show significant genetic effects of radiation.":"بتفشل في إظهار تأثيرات وراثية معنوية للإشعاع.",
"Stochastic: no threshold, all-or-none, probability dose-dependent.":"ستوكاستيك: مفيش عتبة، الكل أو لا شيء، والاحتمال معتمد على الجرعة.",
"Leukemia ~5 years; solid tumors ~20-30 years.":"اللوكيميا ~5 سنين؛ الأورام الصلبة ~20-30 سنة.",
"Fertilization in the Fallopian tube produces the zygote.":"الإخصاب في قناة فالوب بينتج الزايجوت.",
"Month 1: attachment, cell multiplication, organ/circulation beginnings, heartbeat.":"الشهر الأول: التصاق، تكاثر خلايا، بدايات أعضاء ودورة دموية، ونبض.",
"Placenta connects the baby's sac to the uterus; amniotic fluid surrounds the baby.":"المشيمة بتوصّل كيس الجنين بالرحم؛ السائل الأمنيوسي محيط بالجنين.",
"Month 3: organs present but immature; genitals recognizable.":"الشهر التالت: الأعضاء موجودة لكن غير ناضجة؛ الأعضاء التناسلية متعرف عليها.",
"No uterine attachment or blood supply; rapidly dividing stem cells.":"مفيش التصاق بالرحم أو إمداد دموي؛ خلايا جذعية سريعة الانقسام.",
"Even very low doses give high fetal loss; survivors have few consequences (all-or-none).":"حتى الجرعات الواطية جداً بتدّي فقدان جنيني عالي؛ الناجين تبعاتهم قليلة (الكل أو لا شيء).",
"Remaining cells make up for the loss.":"الخلايا الباقية بتعوّض الفقد.",
"About 2 weeks to 42 days after fertilization.":"حوالي أسبوعين لـ 42 يوم بعد الإخصاب.",
"Organs in intense mitotic bursts are very radiation-sensitive.":"الأعضاء اللي في موجات ميتوزيس مكثفة حساسة جداً للإشعاع.",
"CNS development continues through gestation and beyond, to ~12 years.":"تطور الجهاز العصبي المركزي بيستمر طول الحمل وبعده، لحوالي 12 سنة.",
"Doses of 1 Gy have been shown to reduce cognition.":"جرعات 1 Gy اتثبت إنها بتقلل الإدراك.",
"For most patients exposure is appropriate and the fetal risk is minimal.":"لمعظم المرضى التعرض مناسب وخطر الجنين ضئيل.",
"Most risk in organogenesis/early fetal period; least in the 3rd trimester.":"أعلى خطر في تكوين الأعضاء/أوائل فترة الجنين؛ وأقله في الثلث التالت.",
"Threshold 100-200 mGy or higher, typically CNS problems.":"عتبة 100-200 mGy أو أعلى، عادة مشاكل الجهاز العصبي المركزي.",
"100 mGy needs interventional fluoroscopy of the pelvis or radiotherapy.":"100 mGy محتاجة فلوروسكوبي تدخلي للحوض أو علاج إشعاعي.",
"8-25 weeks post-conception, worst at 8-15.":"8-25 أسبوع بعد الإخصاب، أسوأها 8-15.",
"Especially during 8-15 weeks (less at 16-25).":"خصوصاً خلال 8-15 أسبوع (أقل في 16-25).",
"RR up to 1.4 (40% increase); ~1 excess cancer death per 1,700 (ages 0-15).":"RR لحد 1.4 (زيادة 40%)؛ ~1 وفاة سرطان زيادة لكل 1,700 (أعمار 0-15).",
"97% across 0-100 mGy; no-cancer probability 99.7% to 99.1%.":"97% عبر 0-100 mGy؛ احتمال عدم الإصابة بالسرطان من 99.7% لـ 99.1%.",
"A-bomb survivor and radiotherapy studies show no increased risk.":"دراسات ناجين القنبلة الذرية والعلاج الإشعاعي مش بتبين زيادة خطر.",
"Below 1 mGy 'negligible' suffices; above 1 mGy needs detailed explanation.":"أقل من 1 mGy يكفي 'مهمل'؛ فوق 1 mGy محتاج شرح مفصّل.",
"Treat as pregnancy until proven otherwise; post notices in waiting areas.":"اتعامل معاها كحمل لحد ما يتثبت العكس؛ علّق تنبيهات في مناطق الانتظار.",
"Pelvis CT mean 25 mGy (max 80); abdomen CT mean 8.":"CT الحوض متوسط 25 mGy (أقصى 80)؛ CT البطن متوسط 8.",
"Under 10 mSv (1 rem) for most diagnostic NM exams.":"أقل من 10 mSv (1 rem) لمعظم فحوص الطب النووي التشخيصية.",
"After ~10 weeks; high doses risk permanent hypothyroidism.":"بعد ~10 أسابيع؛ الجرعات العالية بتخاطر بقصور درقي دائم.",
"Below 100 mGy not justified; significant damage possible above 500 mGy.":"أقل من 100 mGy مش مبرر؛ تلف كبير ممكن فوق 500 mGy.",
"Physical, biological and clinical dosimetry.":"قياس الجرعة الفيزيائي والبيولوجي والإكلينيكي.",
"Dicentrics; most are radiation-induced.":"الدايسنتريكس؛ أغلبها ناتج عن الإشعاع.",
"Phytohaemagglutinin converts resting lymphocytes into dividing cells.":"الفايتوهيماجلوتينين بيحوّل الليمفوسايتس الساكنة لخلايا منقسمة.",
"Unstable; average lifetime 150-220 days.":"غير مستقرة؛ متوسط العمر 150-220 يوم.",
"Translocations are stable and don't fall with time.":"الترانسلوكيشنز مستقرة ومش بتقل مع الوقت.",
"Whole-chromosome DNA probes with FISH.":"بروبات DNA للكروموسوم كله مع FISH.",
"Faster, less skill, less accurate at low doses.":"أسرع، مهارة أقل، دقة أقل في الجرعات الواطية.",
"From ~1 rem, recent exposures only.":"من ~1 rem، التعرضات الحديثة بس.",
"Quantitative, stable, health-relevant.":"كمّي، مستقر، مرتبط بالصحة.",
"Panic is as important as physical harm.":"الهلع مهم زي الضرر الجسدي بالظبط.",
"Detonation, failed detonation, RDD, power plant attacks.":"تفجير، تفجير فاشل، RDD، هجمات على محطات القوى.",
"Radiation effects are delayed; early burns are chemical/thermal.":"تأثيرات الإشعاع متأخرة؛ الحروق المبكرة كيميائية/حرارية.",
"Time is linear; distance is geometric; shielding by half-value layers.":"الوقت خطي؛ المسافة هندسية؛ التدريع بطبقات نصف-القيمة.",
"Washing may increase severity.":"الغسيل ممكن يزوّد الشدة.",
"Infection prevention and management.":"الوقاية من العدوى وإدارتها.",
"G1/S, G2/M and the M checkpoint.":"نقاط التفتيش G1/S وG2/M وM.",
"A-T = 2 H-bonds; C-G = 3 H-bonds.":"A-T = رابطتين هيدروجين؛ C-G = 3 روابط هيدروجين.",
"One strand 5' to 3', the other 3' to 5'.":"شريط من 5' لـ 3'، والتاني من 3' لـ 5'.",
"Replication = DNA from DNA.":"الريبليكيشن = DNA من DNA.",
"The slide gives 30-50 bp per second.":"السلايد بيدّي 30-50 زوج قواعد في الثانية.",
"mRNA = messenger RNA.":"mRNA = المسينجر RNA.",
"1902 for skin cancer; 1911 for leukemia.":"1902 لسرطان الجلد؛ 1911 للوكيميا.",
"~10^-10 s - extremely short-lived.":"حوالي 10^-10 ثانية، عمر قصير جداً.",
"DNA is the primary target.":"الـ DNA هوّ الهدف الأساسي.",
"LET, RBE and OER.":"الـ LET والـ RBE والـ OER.",
"keV/micron.":"keV/ميكرون.",
">10 Gy; no human has survived >10 Gy.":"أكتر من 10 Gy؛ محدش نجا من أكتر من 10 Gy.",
"~30 days, continuing up to 60 days.":"حوالي 30 يوم، وبيستمر لحد 60 يوم.",
"Zygote, embryo, fetus.":"زايجوت، إمبريو، جنين.",
"Month 6: hearing works.":"الشهر السادس: السمع بيشتغل.",
"Month 9: antibody transfer.":"الشهر التاسع: انتقال الأجسام المضادة.",
"Eyes are part of the CNS.":"العينين جزء من الجهاز العصبي المركزي.",
"amnion وchorion.":"الأمنيون والكوريون.",
"Earlier onset = higher dose.":"ظهور أبكر = جرعة أعلى.",
"Vast majority are in G0.":"الأغلبية العظمى في طور G0.",
"About 0.1 Gy for whole-body low-LET.":"حوالي 0.1 Gy للجسم كله مع LET واطي.",
"48 h; micronucleus needs 72 h.":"48 ساعة؛ الميكرونوكلياس محتاج 72 ساعة.",
"1-4 translocations per 1000 cells.":"1-4 ترانسلوكيشن لكل 1000 خلية.",
"Radiation is easily detected.":"الإشعاع سهل يتكشف.",
"Gray = 100 rad.":"الجراي = 100 راد.",
"Medical triage first.":"الفرز الطبي الأول.",
"Wounds first, then intact skin.":"الجروح الأول، وبعدين الجلد السليم.",
"Less than twice background.":"أقل من ضعف الخلفية الطبيعية.",
"Above ~100 rem to most of the body.":"فوق ~100 rem لمعظم الجسم.",
"~50% without supportive care.":"حوالي 50% من غير رعاية داعمة.",
"Prussian blue, orally.":"بروشن بلو، عن طريق الفم.",
"About 95%.":"حوالي 95%.",
};
var TR_TERMS=[
["multi-detector row","مالتي-ديتيكتور رو"],
["Intercalated discs","إنتركاليتد ديسكس"],
["scatter radiation","سكاتر رادييشن"],
["superimposition","سوبرإيمبوزيشن"],
["misregistration","ميس-ريجيستريشن"],
["ring artifacts","رينج أرتيفاكتس"],
["translocations","ترانسلوكيشن"],
["electron beam","إلكترون بيم"],
["Hypocycloidal","هيبوسايكلويدال"],
["interpolation","إنتربوليشن"],
["Reoxygenation","ريأكسجينيشن"],
["translocation","ترانسلوكيشن"],
["minicomputer","ميني كمبيوتر"],
["Reassortment","ريأسورتمنت"],
["Repopulation","ريبوبيوليشن"],
["repopulation","ريبوبيوليشن"],
["soft tissue","سوفت تيشو"],
["translation","ترانسليشن"],
["curvilinear","كيرفيلينير"],
["Collimation","كوليميشن"],
["Hyperplasia","هايبربلازيا"],
["Hypertrophy","هايبرتروفي"],
["Prokaryotic","بروكاريوتيك"],
["prokaryotic","بروكاريوتيك"],
["cytokinesis","سايتوكينيسيس"],
["Cytokinesis","سايتوكينيسيس"],
["tomography","توموجرافي"],
["Tomography","توموجرافي"],
["eliminates","إليمينيتس"],
["Hounsfield","هاونسفيلد"],
["Elliptical","إليبتيكال"],
["Filtration","فيلتريشن"],
["Epithelial","إيبيثيليال"],
["Connective","كونيكتيف"],
["epithelium","إيبيثيليوم"],
["Stratified","ستراتيفايد"],
["supporting","سبورتينج"],
["striations","ستراييشنز"],
["Eukaryotic","يوكاريوتيك"],
["eukaryotic","يوكاريوتيك"],
["mesenchyme","ميزينكايم"],
["interphase","إنترفيز"],
["connective","كونيكتيف"],
["multi-row","مالتي-رو"],
["Slip-ring","سليب-رينج"],
["slip ring","سليب رينج"],
["translate","ترانسليت"],
["artifacts","أرتيفاكتس"],
["isocenter","أيزوسنتر"],
["accession","أكسيشن"],
["streaking","ستريكينج"],
["Histology","هيستولوجي"],
["Glandular","جلانديولار"],
["Reticular","ريتيكيولار"],
["Neuroglia","نيوروجليا"],
["Neoplasia","نيوبلازيا"],
["metaphase","ميتافيز"],
["telophase","تيلوفيز"],
["dicentric","دايسنتريك"],
["Circular","سيركيولار"],
["contrast","كونتراست"],
["mesoderm","ميزوديرم"],
["ectoderm","إكتوديرم"],
["anaphase","أنافيز"],
["reduces","ريديوسس"],
["Cormack","كورماك"],
["fulcrum","فولكرم"],
["digital","ديجيتال"],
["helical","هيليكال"],
["Nervous","نيرفوس"],
["Areolar","أريولار"],
["Adipose","أديبوز"],
["Hyaline","هايالين"],
["Compact","كومباكت"],
["Neurons","نيورونز"],
["Atrophy","أتروفي"],
["mitosis","ميتوزيس"],
["Mitosis","ميتوزيس"],
["nervous","نيرفوس"],
["Linear","لينير"],
["Spiral","سبيرال"],
["spiral","سبيرال"],
["rotate","روتيت"],
["pencil","بينسل"],
["window","ويندو"],
["Muscle","ماسل"],
["Simple","سيمبل"],
["Apical","أبيكال"],
["Smooth","سموز"],
["proper","بروبر"],
["trophy","تروفي"],
["plasia","بلازيا"],
["muscle","ماسل"],
["pitch","بيتش"],
["graph","جراف"],
["Graph","جراف"],
["Basal","بازال"],
["fluid","فلويد"],
["Loose","لوز"],
["TOMO","تومو"],
["tomo","تومو"],
["blur","بلر"],
["neo","نيو"],
["pro","برو"],
["eu","يو"],
];
function trFix(v){
if(typeof v!=='string')return v;
var t=v.trim(); if(TR_FULL.hasOwnProperty(t))return TR_FULL[t];
var r=v;
for(var i=0;i<TR_TERMS.length;i++){var a=TR_TERMS[i][0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&');r=r.replace(new RegExp('(?<![A-Za-z])'+a+'(?![A-Za-z])','g'),TR_TERMS[i][1]);}
return r;}
function trWalk(o){if(!o||typeof o!=='object')return;
if(Array.isArray(o)){for(var i=0;i<o.length;i++)trWalk(o[i]);return;}
for(var k in o){if(k==='ar'||k==='title_ar'||k==='w'){if(typeof o[k]==='string')o[k]=trFix(o[k]);}else trWalk(o[k]);}}
['ct1','ct2','ct3','bio1','bio2','bio3'].forEach(function(lid){if(typeof DATA!=='undefined'&&DATA[lid])trWalk(DATA[lid]);});
})();
