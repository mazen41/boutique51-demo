"use client";
import { useEffect, useMemo, useState } from "react";
import { IMAGES } from "./images.js";

const GOVS = [
  ["القاهرة","Cairo",80],["الجيزة","Giza",80],["الإسكندرية","Alexandria",110],["القليوبية","Qalyubia",95],
  ["الشرقية","Sharqia",120],["الدقهلية","Dakahlia",120],["الغربية","Gharbia",120],["المنوفية","Monufia",115],
  ["البحيرة","Beheira",125],["كفر الشيخ","Kafr El Sheikh",130],["دمياط","Damietta",135],["بورسعيد","Port Said",130],
  ["الإسماعيلية","Ismailia",130],["السويس","Suez",130],["شمال سيناء","North Sinai",180],
  ["جنوب سيناء","South Sinai",190],["الفيوم","Faiyum",120],["بني سويف","Beni Suef",130],["المنيا","Minya",145],
  ["أسيوط","Asyut",155],["سوهاج","Sohag",165],["قنا","Qena",175],["الأقصر","Luxor",185],
  ["أسوان","Aswan",195],["البحر الأحمر","Red Sea",190],["الوادي الجديد","New Valley",210],["مطروح","Matrouh",180],
 ]; // Egypt: 27 governorates

const ROOMS = [
  ["all","الكل","All rooms"],["contemporary","معاصر","Contemporary"],["winter","شتوي","Winter"],
  ["leather","جلد وفرو","Leather & Fur"],["festive","سهرة واحتفال","Festive"],
];

// Real photos from @bou51que latest posts (Dec 2026). Prices: ESTIMATED demo prices (none published).
const PIECES = [
  {id:1,img:IMAGES[1],room:"contemporary",price:18500,ar:"إطلالة طبقات بنّي وأسود مع وشاح مطبوع",en:"Layered brown & black look with printed scarf",noteAr:"جاكيت قصير وتنورة غير متماثلة",noteEn:"Cropped jacket, asymmetric skirt"},
  {id:2,img:IMAGES[2],room:"contemporary",price:14200,ar:"جاكيت أسود قصير وبنطلون رمادي واسع",en:"Black cropped jacket, wide grey trousers",noteAr:"من أحدث إطلالات الصالون",noteEn:"From the salon's newest looks"},
  {id:3,img:IMAGES[3],room:"contemporary",price:16800,ar:"توب جاكار فحمي وتنورة غير متماثلة",en:"Charcoal jacquard top, asymmetric skirt",noteAr:"نقشة هادئة وقصّة معمارية",noteEn:"Quiet pattern, architectural cut"},
  {id:4,img:IMAGES[4],room:"winter",price:15900,ar:"جاكيت مبطّن أسود وتنورة تول",en:"Black quilted jacket with tulle skirt",noteAr:"شتوي خفيف بروح سهرة",noteEn:"Light winter, evening spirit"},
  {id:5,img:IMAGES[5],room:"contemporary",price:21000,ar:"تشكيلة الصالون المعاصرة — أربع إطلالات",en:"The contemporary salon edit — four looks",noteAr:"كما تُعرض على قواعد المعرض",noteEn:"As shown on the gallery plinths"},
  {id:6,img:IMAGES[6],room:"winter",price:19750,ar:"معطف خردلي ووشاح إيكات",en:"Mustard coat with ikat scarf",noteAr:"لون الموسم في بوتيك ٥١",noteEn:"The season's colour at Boutique 51"},
  {id:7,img:IMAGES[7],room:"leather",price:22400,ar:"جاكيت جلد أسود وتنورة قصيرة",en:"Black leather jacket, mini skirt",noteAr:"من مجموعة الجلد والفرو",noteEn:"From the leather & fur collection"},
  {id:8,img:IMAGES[8],room:"winter",price:24800,ar:"معطف عاجي طويل مطرّز بشراشيب",en:"Ivory long coat, embroidered fringe",noteAr:"قطعة المعرض الأبرز شتاءً",noteEn:"The gallery's winter centrepiece"},
  {id:9,img:IMAGES[9],room:"festive",price:17600,ar:"جاكيت ذهبي قصير وتنورة ساتان سوداء",en:"Gold cropped jacket, black satin mini",noteAr:"لمعان موسم الاحتفالات",noteEn:"Festive-season shine"},
  {id:10,img:IMAGES[10],room:"winter",price:13400,ar:"جاكيت بيج بهودي وفستان رمادي",en:"Hooded beige jacket, grey dress",noteAr:"راحة معاصرة بتفاصيل راقية",noteEn:"Contemporary ease, refined detail"},
  {id:11,img:IMAGES[11],room:"leather",price:23900,ar:"بونشو بشراشيب وياقة فرو",en:"Fringed poncho with fur collar",noteAr:"من مجموعة البونشو الحصرية",noteEn:"From the exclusive poncho collection"},
  {id:12,img:IMAGES[12],room:"leather",price:20500,ar:"معطف بيج متدرّج للبرتقالي",en:"Beige-to-orange gradient coat",noteAr:"جلد وفرو بألوان دافئة",noteEn:"Leather & fur in warm tones"},
];

const T = {
  ar:{dir:"rtl",ribbon:"نسخة تجريبية للعرض — الأسعار تقديرية (لا أسعار منشورة للبوتيك)",tag:"بوتيك مصمّمين — الزمالك، منذ ٢٠١١",
    hero1:"معرضٌ يُلبَس.",hero2:"في قلب الزمالك",heroP:"قطع مصمّمين مختارة بعناية، تُعرض كما في صالوننا في شارع أبو الفدا — والآن يمكن تصفّحها وحجز مشاهدة خاصة أو طلبها من مكانك.",
    shop:"تصفّحي القطع",book:"احجزي مشاهدة خاصة",rooms:"غرف المعرض",est:"سعر تقديري — ديمو",egp:"ج.م",add:"أضيفي للحقيبة",added:"أُضيفت ✓",
    designers:"فهرس المصمّمين",designersP:"أكثر من ١٠٠ علامة مصمّمين مرّت بصالون بوتيك ٥١ منذ ٢٠١١ (منها Camilla وDassios وAfroditi Hera كما ورد في الصحافة)، إلى جانب L Square وStudio 51.",
    salon:"الصالون",salonP:"٥١ شارع أبو الفدا، الزمالك، القاهرة — كما في حساب إنستجرام. الهاتف المنشور في قوائم الأماكن: ‎+20 112 242 4876‎.",
    cart:"حقيبة التسوق",empty:"حقيبتك فارغة — اختاري قطعة من المعرض.",subtotal:"المجموع الفرعي (تقديري)",shipping:"الشحن",total:"الإجمالي (تقديري)",
    checkout:"إتمام الطلب",continue:"متابعة التصفّح",remove:"إزالة",shipCalc:"يُحسب عند إتمام الطلب حسب المحافظة",
    coTitle:"إتمام الطلب",name:"الاسم بالكامل",mobile:"رقم الموبايل المصري",email:"البريد الإلكتروني",gov:"المحافظة",city:"المدينة / الحي",
    address:"العنوان بالتفصيل",notes:"ملاحظات (اختياري)",pay:"طريقة الدفع",cod:"الدفع عند الاستلام",codSub:"ادفعي نقدًا أو بالبطاقة عند وصول القطعة",
    instapay:"إنستاباي InstaPay",instapaySub:"تحويل فوري — تُؤكَّد التفاصيل بعد الطلب",fawry:"فوري Fawry",fawrySub:"كود دفع يُرسَل إليك بعد تأكيد الطلب",
    card:"بطاقة بنكية (ديمو)",cardSub:"دفع تجريبي — لا تُخصم مبالغ حقيقية",sender:"رقم / حساب إنستاباي الخاص بك",cardNo:"رقم البطاقة (ديمو)",exp:"الانتهاء MM/YY",cvv:"CVV",
    place:"تأكيد الطلب",summary:"ملخص الطلب",qty:"الكمية",
    errName:"اكتبي الاسم بالكامل",errMobile:"رقم مصري صحيح: 01 ثم 10 أرقام",errEmail:"بريد إلكتروني صحيح",errGov:"اختاري المحافظة",
    errCity:"اكتبي المدينة / الحي",errAddr:"اكتبي العنوان بالتفصيل",errSender:"اكتبي حساب إنستاباي",errCard:"16 رقمًا (ديمو)",errExp:"MM/YY",errCvv:"3 أرقام",
    doneT:"تم استلام طلبك",doneP:"هذا تأكيد تجريبي (ديمو) — لم يُرسَل طلب حقيقي ولم يُخصم أي مبلغ. في النسخة الحقيقية يصل التأكيد للبوتيك ولعميلته فورًا.",
    orderNo:"رقم الطلب التجريبي",back:"عودة للمعرض",apptT:"مشاهدة خاصة",apptP:"احجزي وقتًا هادئًا في صالون الزمالك لتجربة القطع بمساعدة فريق البوتيك.",
    date:"التاريخ",time:"الوقت",interest:"مهتمة بـ",guests:"عدد الضيوف",bookBtn:"تأكيد الحجز التجريبي",
    apptDoneT:"تم حجز مشاهدتك الخاصة",apptDoneP:"هذا حجز تجريبي (ديمو) — لم يُرسَل للبوتيك. في النسخة الحقيقية يصل الحجز لفريق الصالون فورًا.",
    ref:"مرجع الحجز التجريبي",errDate:"اختاري تاريخًا",errTime:"اختاري وقتًا",
    footer:"BOUTIQUE 51 — نسخة متجر تجريبية أُعدّت للعرض على إدارة البوتيك. الصور حقيقية من حساب @bou51que؛ الأسعار تقديرية لعدم نشر أسعار رسمية. لم يتم التواصل مع البوتيك بعد.",
    viewCart:"عرض الحقيبة",size:"المقاس",oneSize:"مقاس واحد / يُؤكَّد بالمشاهدة"},
  en:{dir:"ltr",ribbon:"Demo concept — prices are estimated (the boutique publishes no prices)",tag:"Designer boutique — Zamalek, since 2011",
    hero1:"A gallery you wear.",hero2:"In the heart of Zamalek",heroP:"Designer pieces chosen one by one, shown as they stand in our Abou El Feda salon — now browsable, bookable for a private viewing, and orderable from anywhere.",
    shop:"Browse the pieces",book:"Book a private viewing",rooms:"Gallery rooms",est:"Estimated demo price",egp:"EGP",add:"Add to bag",added:"Added ✓",
    designers:"Designer index",designersP:"Over 100 designer labels have passed through the Boutique 51 salon since 2011 (including Camilla, Dassios and Afroditi Hera, per press), alongside L Square and Studio 51.",
    salon:"The salon",salonP:"51 Abou El Feda Street, Zamalek, Cairo — as listed on Instagram. Published place-listing phone: +20 112 242 4876.",
    cart:"Shopping bag",empty:"Your bag is empty — choose a piece from the gallery.",subtotal:"Subtotal (estimated)",shipping:"Shipping",total:"Total (estimated)",
    checkout:"Checkout",continue:"Continue browsing",remove:"Remove",shipCalc:"calculated at checkout by governorate",
    coTitle:"Checkout",name:"Full name",mobile:"Egyptian mobile number",email:"Email",gov:"Governorate",city:"City / district",
    address:"Full address",notes:"Notes (optional)",pay:"Payment method",cod:"Cash on delivery",codSub:"Pay cash or card when your piece arrives",
    instapay:"InstaPay",instapaySub:"Instant transfer — details confirmed after ordering",fawry:"Fawry",fawrySub:"A payment code is sent after order confirmation",
    card:"Bank card (demo)",cardSub:"Demo payment — no real charge",sender:"Your InstaPay number / account",cardNo:"Card number (demo)",exp:"Expiry MM/YY",cvv:"CVV",
    place:"Place order",summary:"Order summary",qty:"Qty",
    errName:"Enter your full name",errMobile:"Valid Egyptian mobile: 01 + 10 digits",errEmail:"Enter a valid email",errGov:"Choose your governorate",
    errCity:"Enter city / district",errAddr:"Enter your full address",errSender:"Enter your InstaPay account",errCard:"16 digits (demo)",errExp:"MM/YY",errCvv:"3 digits",
    doneT:"Order received",doneP:"This is a demo confirmation — no real order was sent and nothing was charged. In the live version, confirmation reaches the boutique and client instantly.",
    orderNo:"Demo order number",back:"Back to the gallery",apptT:"Private viewing",apptP:"Book a quiet hour in the Zamalek salon to try pieces with the boutique team.",
    date:"Date",time:"Time",interest:"Interested in",guests:"Guests",bookBtn:"Confirm demo booking",
    apptDoneT:"Your private viewing is booked",apptDoneP:"This is a demo booking — nothing was sent to the boutique. In the live version, the salon team receives it instantly.",
    ref:"Demo booking reference",errDate:"Choose a date",errTime:"Choose a time",
    footer:"BOUTIQUE 51 — demo store concept prepared for the boutique's management to review. Photos are real, from @bou51que; prices are estimated as no official prices are published. The boutique has not been contacted.",
    viewCart:"View bag",size:"Size",oneSize:"One size / confirmed at viewing"},
};
const fmt=(n,lang)=>n.toLocaleString(lang==="ar"?"ar-EG":"en-US");
const validMobile=v=>/^01[0125]\d{8}$/.test(v.replace(/[\s-]/g,""));
const validEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function Page(){
  const [lang,setLang]=useState("ar"); const t=T[lang];
  const [view,setView]=useState("shop"); // shop|checkout|appointment|done|apptDone
  const [room,setRoom]=useState("all");
  const [cart,setCart]=useState({}); const [drawer,setDrawer]=useState(false); const [addedId,setAddedId]=useState(null);
  const [form,setForm]=useState({name:"",mobile:"",email:"",gov:"",city:"",address:"",notes:"",pay:"cod",sender:"",cardNo:"",exp:"",cvv:""});
  const [appt,setAppt]=useState({name:"",mobile:"",email:"",date:"",time:"",interest:"contemporary",guests:"1",notes:""});
  const [errs,setErrs]=useState({}); const [orderRef,setOrderRef]=useState("");
  useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=t.dir;},[lang,t.dir]);
  const items=useMemo(()=>Object.entries(cart).map(([id,q])=>({...PIECES.find(p=>p.id==id),qty:q})).filter(x=>x.qty>0),[cart]);
  const count=items.reduce((s,x)=>s+x.qty,0);
  const subtotal=items.reduce((s,x)=>s+x.price*x.qty,0);
  const gov=GOVS.find(g=>g[1]===form.gov); const ship=gov?gov[2]:0;
  const shown=room==="all"?PIECES:PIECES.filter(p=>p.room===room);
  const add=id=>{setCart(c=>({...c,[id]:(c[id]||0)+1}));setAddedId(id);setTimeout(()=>setAddedId(null),1400);};
  const setQty=(id,q)=>setCart(c=>({...c,[id]:Math.max(0,q)}));
  const go=v=>{setView(v);setDrawer(false);setErrs({});window.scrollTo(0,0);};

  function placeOrder(){
    const e={};
    if(form.name.trim().length<3)e.name=t.errName;
    if(!validMobile(form.mobile))e.mobile=t.errMobile;
    if(!validEmail(form.email))e.email=t.errEmail;
    if(!form.gov)e.gov=t.errGov;
    if(form.city.trim().length<2)e.city=t.errCity;
    if(form.address.trim().length<8)e.address=t.errAddr;
    if(form.pay==="instapay"&&form.sender.trim().length<5)e.sender=t.errSender;
    if(form.pay==="card"){
      if(form.cardNo.replace(/\s/g,"").length!==16)e.cardNo=t.errCard;
      if(!/^\d{2}\/\d{2}$/.test(form.exp))e.exp=t.errExp;
      if(!/^\d{3}$/.test(form.cvv))e.cvv=t.errCvv;
    }
    setErrs(e); if(Object.keys(e).length)return;
    setOrderRef("B51-"+Math.floor(100000+Math.random()*900000)); go("done");
  }
  function bookAppt(){
    const e={};
    if(appt.name.trim().length<3)e.name=t.errName;
    if(!validMobile(appt.mobile))e.mobile=t.errMobile;
    if(!validEmail(appt.email))e.email=t.errEmail;
    if(!appt.date)e.date=t.errDate;
    if(!appt.time)e.time=t.errTime;
    setErrs(e); if(Object.keys(e).length)return;
    setOrderRef("B51-VIEW-"+Math.floor(1000+Math.random()*9000)); go("apptDone");
  }
  const F=(label,key,props={},errKey)=>(
    <label className="field"><span>{label}</span>
      <input value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} {...props}/>
      {errs[errKey||key]&&<em>{errs[errKey||key]}</em>}</label>);
  const A=(label,key,props={})=>(
    <label className="field"><span>{label}</span>
      <input value={appt[key]} onChange={e=>setAppt({...appt,[key]:e.target.value})} {...props}/>
      {errs[key]&&<em>{errs[key]}</em>}</label>);

  return(<div className="wrap">
    <div className="ribbon">{t.ribbon}</div>
    <header className="head">
      <button className="brand" onClick={()=>go("shop")}><strong>BOUTIQUE&nbsp;51</strong><small>{t.tag}</small></button>
      <nav>
        <button onClick={()=>go("appointment")}>{t.book}</button>
        <button className="lang" onClick={()=>setLang(lang==="ar"?"en":"ar")}>{lang==="ar"?"EN":"عربي"}</button>
        <button className="bag" onClick={()=>setDrawer(true)} aria-label={t.cart}>{t.cart} ({count})</button>
      </nav>
    </header>

    {view==="shop"&&(<main>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">51 · ABOU EL FEDA · ZAMALEK</p>
          <h1>{t.hero1}<br/><span>{t.hero2}</span></h1>
          <p>{t.heroP}</p>
          <div className="cta-row">
            <a className="btn solid" href="#rooms">{t.shop}</a>
            <button className="btn ghost" onClick={()=>go("appointment")}>{t.book}</button>
          </div>
        </div>
        <figure className="hero-frame"><img src={IMAGES[8]} alt="BOUTIQUE 51 ivory coat on gallery plinth"/><figcaption>No. 51-08 · {lang==="ar"?"المعطف العاجي":"The ivory coat"}</figcaption></figure>
      </section>

      <section id="rooms" className="rooms">
        <h2>{t.rooms}</h2>
        <div className="chips">{ROOMS.map(r=><button key={r[0]} className={room===r[0]?"chip on":"chip"} onClick={()=>setRoom(r[0])}>{lang==="ar"?r[1]:r[2]}</button>)}</div>
        <div className="grid">
          {shown.map(p=>(<article className="card" key={p.id}>
            <figure><img src={p.img} alt={lang==="ar"?p.ar:p.en} loading="lazy"/></figure>
            <div className="plinth">
              <small>No. 51-{String(p.id).padStart(2,"0")} · {ROOMS.find(r=>r[0]===p.room)[lang==="ar"?1:2]}</small>
              <h3>{lang==="ar"?p.ar:p.en}</h3>
              <p>{lang==="ar"?p.noteAr:p.noteEn} · {t.oneSize}</p>
              <div className="price-row"><strong>{fmt(p.price,lang)} {t.egp}</strong><span>{t.est}</span></div>
              <button className="btn solid full" onClick={()=>add(p.id)}>{addedId===p.id?t.added:t.add}</button>
            </div>
          </article>))}
        </div>
      </section>

      <section className="index">
        <div><h2>{t.designers}</h2><p>{t.designersP}</p>
          <ul className="designers"><li>Camilla</li><li>Dassios</li><li>Afroditi Hera</li><li>L Square</li><li>Studio 51</li><li>+100</li></ul></div>
        <figure><img src={IMAGES[5]} alt="BOUTIQUE 51 salon gallery"/><figcaption>{t.salon} — {t.salonP}</figcaption></figure>
      </section>
      <section className="viewing">
        <h2>{t.apptT}</h2><p>{t.apptP}</p>
        <button className="btn solid" onClick={()=>go("appointment")}>{t.book}</button>
      </section>
    </main>)}

    {view==="checkout"&&(<main className="page">
      <h1>{t.coTitle}</h1>
      {items.length===0?<><p>{t.empty}</p><button className="btn solid" onClick={()=>go("shop")}>{t.continue}</button></>:
      <div className="checkout-grid">
        <form className="form" onSubmit={e=>{e.preventDefault();placeOrder();}} noValidate>
          {F(t.name,"name",{autoComplete:"name"})}
          {F(t.mobile,"mobile",{inputMode:"tel",autoComplete:"tel",placeholder:"01xxxxxxxxx",dir:"ltr"})}
          {F(t.email,"email",{type:"email",autoComplete:"email",dir:"ltr"})}
          <label className="field"><span>{t.gov}</span>
            <select value={form.gov} onChange={e=>setForm({...form,gov:e.target.value})}>
              <option value="">—</option>
              {GOVS.map(g=><option key={g[1]} value={g[1]}>{lang==="ar"?g[0]:g[1]} · {fmt(g[2],lang)} {t.egp}</option>)}
            </select>{errs.gov&&<em>{errs.gov}</em>}</label>
          {F(t.city,"city")}
          {F(t.address,"address")}
          {F(t.notes,"notes")}
          <fieldset className="pay"><legend>{t.pay}</legend>
            {[["cod",t.cod,t.codSub],["instapay",t.instapay,t.instapaySub],["fawry",t.fawry,t.fawrySub],["card",t.card,t.cardSub]].map(([v,l,s])=>(
              <label key={v} className={form.pay===v?"payopt on":"payopt"}>
                <input type="radio" name="pay" checked={form.pay===v} onChange={()=>setForm({...form,pay:v})}/>
                <span><strong>{l}</strong><small>{s}</small></span></label>))}
            {form.pay==="instapay"&&F(t.sender,"sender",{dir:"ltr"})}
            {form.pay==="card"&&<>{F(t.cardNo,"cardNo",{inputMode:"numeric",dir:"ltr",placeholder:"4242 4242 4242 4242"})}
              <div className="two">{F(t.exp,"exp",{dir:"ltr",placeholder:"12/28"})}{F(t.cvv,"cvv",{inputMode:"numeric",dir:"ltr"})}</div></>}
          </fieldset>
          <button className="btn solid full sticky-cta" type="submit">{t.place} · {fmt(subtotal+ship,lang)} {t.egp}</button>
        </form>
        <aside className="summary"><h2>{t.summary}</h2>
          {items.map(x=>(<div className="sum-row" key={x.id}><img src={x.img} alt=""/><div>
            <strong>{lang==="ar"?x.ar:x.en}</strong><small>{t.qty}: {x.qty} · {t.est}</small></div>
            <b>{fmt(x.price*x.qty,lang)} {t.egp}</b></div>))}
          <div className="totals">
            <p><span>{t.subtotal}</span><b>{fmt(subtotal,lang)} {t.egp}</b></p>
            <p><span>{t.shipping}</span><b>{gov?fmt(ship,lang)+" "+t.egp:t.shipCalc}</b></p>
            <p className="grand"><span>{t.total}</span><b>{fmt(subtotal+ship,lang)} {t.egp}</b></p>
          </div>
        </aside>
      </div>}
    </main>)}

    {view==="appointment"&&(<main className="page narrow">
      <h1>{t.apptT}</h1><p>{t.apptP}</p><p className="salon-line">{t.salonP}</p>
      <form className="form" onSubmit={e=>{e.preventDefault();bookAppt();}} noValidate>
        {A(t.name,"name",{autoComplete:"name"})}
        {A(t.mobile,"mobile",{inputMode:"tel",placeholder:"01xxxxxxxxx",dir:"ltr"})}
        {A(t.email,"email",{type:"email",dir:"ltr"})}
        <div className="two">
          {A(t.date,"date",{type:"date"})}
          <label className="field"><span>{t.time}</span>
            <select value={appt.time} onChange={e=>setAppt({...appt,time:e.target.value})}>
              <option value="">—</option>{["11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"].map(x=><option key={x}>{x}</option>)}
            </select>{errs.time&&<em>{errs.time}</em>}</label>
        </div>
        <div className="two">
          <label className="field"><span>{t.interest}</span>
            <select value={appt.interest} onChange={e=>setAppt({...appt,interest:e.target.value})}>
              {ROOMS.slice(1).map(r=><option key={r[0]} value={r[0]}>{lang==="ar"?r[1]:r[2]}</option>)}
            </select></label>
          <label className="field"><span>{t.guests}</span>
            <select value={appt.guests} onChange={e=>setAppt({...appt,guests:e.target.value})}>
              {["1","2","3","4"].map(x=><option key={x}>{x}</option>)}
            </select></label>
        </div>
        {A(t.notes,"notes")}
        <button className="btn solid full sticky-cta" type="submit">{t.bookBtn}</button>
      </form>
    </main>)}

    {(view==="done"||view==="apptDone")&&(<main className="page narrow done">
      <p className="kicker">BOUTIQUE 51 · ZAMALEK</p>
      <h1>{view==="done"?t.doneT:t.apptDoneT}</h1>
      <p>{view==="done"?t.doneP:t.apptDoneP}</p>
      <p className="ref">{view==="done"?t.orderNo:t.ref}: <strong dir="ltr">{orderRef}</strong></p>
      {view==="done"&&<div className="summary">{items.map(x=>(<div className="sum-row" key={x.id}><img src={x.img} alt=""/><div><strong>{lang==="ar"?x.ar:x.en}</strong><small>{t.qty}: {x.qty}</small></div><b>{fmt(x.price*x.qty,lang)} {t.egp}</b></div>))}
        <div className="totals"><p><span>{t.shipping}</span><b>{fmt(ship,lang)} {t.egp}</b></p>
        <p className="grand"><span>{t.total}</span><b>{fmt(subtotal+ship,lang)} {t.egp}</b></p></div></div>}
      {view==="apptDone"&&<p className="ref">{appt.date} · {appt.time} · {ROOMS.find(r=>r[0]===appt.interest)?.[lang==="ar"?1:2]}</p>}
      <button className="btn solid" onClick={()=>{if(view==="done")setCart({});go("shop");}}>{t.back}</button>
    </main>)}

    {drawer&&(<div className="overlay" onClick={()=>setDrawer(false)}>
      <aside className="drawer" onClick={e=>e.stopPropagation()}>
        <div className="drawer-head"><h2>{t.cart}</h2><button className="x" onClick={()=>setDrawer(false)} aria-label="Close">×</button></div>
        {items.length===0?<p>{t.empty}</p>:items.map(x=>(<div className="sum-row" key={x.id}><img src={x.img} alt=""/>
          <div><strong>{lang==="ar"?x.ar:x.en}</strong><small>{fmt(x.price,lang)} {t.egp} · {t.est}</small>
            <div className="qty"><button onClick={()=>setQty(x.id,x.qty-1)} aria-label="-">−</button><span>{x.qty}</span><button onClick={()=>setQty(x.id,x.qty+1)} aria-label="+">+</button>
            <button className="rm" onClick={()=>setQty(x.id,0)}>{t.remove}</button></div></div>
          <b>{fmt(x.price*x.qty,lang)}</b></div>))}
        {items.length>0&&<><div className="totals">
          <p><span>{t.subtotal}</span><b>{fmt(subtotal,lang)} {t.egp}</b></p>
          <p><span>{t.shipping}</span><b>{t.shipCalc}</b></p></div>
          <button className="btn solid full" onClick={()=>go("checkout")}>{t.checkout}</button></>}
        <button className="btn ghost full" onClick={()=>setDrawer(false)}>{t.continue}</button>
      </aside></div>)}

    {view==="shop"&&count>0&&<button className="mobile-bag" onClick={()=>setDrawer(true)}>{t.viewCart} ({count}) · {fmt(subtotal,lang)} {t.egp}</button>}
    <footer>{t.footer}</footer>
  </div>);
}
