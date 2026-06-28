(function(){
  "use strict";

  /* ---------- storage (localStorage on a real device; memory fallback in restricted previews) ---------- */
  var mem = {};
  var DB = {
    get:function(k){ try{ return localStorage.getItem(k); }catch(e){ return (k in mem)?mem[k]:null; } },
    set:function(k,v){ try{ localStorage.setItem(k,v); }catch(e){ mem[k]=v; } }
  };
  var TRIPS_KEY = "ourtrips_v1";

  /* ---------- helpers ---------- */
  var uidc = 0;
  function uid(){ return "x"+(Date.now().toString(36))+(uidc++); }
  function it(e,t){ return {id:uid(), e:e, t:t, done:false}; }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  var WD = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  var MO = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function parseDate(s){ var p=String(s).split("-"); return new Date(Date.UTC(+p[0],+p[1]-1,+p[2])); }
  function weekday(s){ return WD[parseDate(s).getUTCDay()]; }
  function dayNum(s){ return parseDate(s).getUTCDate(); }
  function prettyRange(a,b){
    var da=parseDate(a), db=parseDate(b);
    var s=MO[da.getUTCMonth()]+" "+da.getUTCDate();
    var e=(da.getUTCMonth()===db.getUTCMonth()? db.getUTCDate() : MO[db.getUTCMonth()]+" "+db.getUTCDate());
    return s+"\u2013"+e+", "+db.getUTCFullYear();
  }
  function addDays(s,n){ var d=parseDate(s); d.setUTCDate(d.getUTCDate()+n);
    return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0"); }
  function todayStr(){ var d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }

  /* ---------- seed trips ---------- */
  function D(date,label,items,rain){ var o={id:uid(),date:date,label:label,items:items}; if(rain) o.rain=rain; return o; }

  function seedTrips(){
    return [
      {
        id:uid(), name:"Lake Placid", start:"2026-08-26", end:"2026-08-29",
        lat:44.385, lon:-73.828,
        days:[
          D("2026-08-26","Drive to Lake Placid",[
            it("🧳","Pack the car — Adirondacks here we come!"),
            it("🚗","Drive north — first stretch (about 2 hours)"),
            it("🤸","Quick stretch + bathroom stop"),
            it("🎠","Saratoga Springs — carousel + Congress Park playground"),
            it("🍔","Lunch in Saratoga"),
            it("🚗","Last drive into the mountains (about 1¾ hours)"),
            it("⛺","Check in at the Wilmington KOA"),
            it("🛝","Explore camp — playground, pool + jumping pad!"),
            it("🔥","Dinner at camp — campfire night!"),
            it("🌙","Bedtime routine")
          ]),
          D("2026-08-27","Wild Center + ski jumps + beach",[
            it("🥞","Breakfast at camp"),
            it("🚗","Drive to Tupper Lake (about 1 hour)"),
            it("🦦","The Wild Center — arrive at 10 when doors open"),
            it("🍕","Lunch in Tupper Lake"),
            it("⛷️","Ski jumps — gondola + glass elevator, our own pace"),
            it("👀","Coach\u2019s deck — see how HUGE the towers are up close"),
            it("🏖️","Ausable River beach — swim + play right across from camp"),
            it("🔥","Dinner at camp"),
            it("🌙","Bedtime routine")
          ], { note:"The ski jumps and river beach are outdoors.", plan:[
            ["🦦","The Wild Center — mostly indoor, great rainy-day pick"],
            ["🍕","Lunch in Tupper Lake"],
            ["🎳","Big Z\u2019s bowling in Lake Placid"],
            ["🕹️","Faizy\u2019s Fun House — arcade + indoor mini golf"],
            ["🍦","Emma\u2019s Creamery treat"],
            ["🔥","Dinner at camp"],
            ["🌙","Bedtime routine"]
          ]}),
          D("2026-08-28","Whiteface + arcade",[
            it("🥞","Breakfast at camp"),
            it("🚡","Cloudsplitter gondola at the ski lodge"),
            it("🚗","Then DRIVE up the Whiteface toll road — a different entrance"),
            it("🏰","Lunch at the castle — highest restaurant in New York!"),
            it("🪜","Stairway to Heaven — stone stairs to the very top (jackets!)"),
            it("🕹️","Arcade — The Penalty Box (real tokens + tickets!)"),
            it("🍽️","Dinner — last camp night!"),
            it("🧳","Pack bags for tomorrow"),
            it("🌙","Bedtime routine")
          ], { note:"Whiteface is all outdoors — no views in the rain, and the summit may close.", plan:[
            ["🥞","Breakfast at camp"],
            ["🏛️","Lake Placid Olympic Museum (indoor)"],
            ["🕹️","The Penalty Box arcade — tokens + tickets"],
            ["🎳","Big Z\u2019s bowling"],
            ["🍔","Lunch on Main Street"],
            ["🍦","Emma\u2019s Creamery treat"],
            ["🍽️","Dinner — last camp night!"],
            ["🧳","Pack bags for tomorrow"],
            ["🌙","Bedtime routine"]
          ]}),
          D("2026-08-29","Adventure + drive home",[
            it("🥞","Breakfast and pack up the car"),
            it("🏞️","Ausable Chasm — opens at 9 (or High Falls Gorge, gentler + closer)"),
            it("🌉","Walk in a little way — a couple of bridges + waterfall views, then turn back"),
            it("🚗","Drive south toward home"),
            it("🏖️","Lake George — lunch + stretch by the water"),
            it("🚗","Drive the rest of the way home"),
            it("🏠","Home sweet home!")
          ], { note:"Ausable Chasm is an outdoor gorge walk.", plan:[
            ["🥞","Breakfast and pack up the car"],
            ["🚗","Drive south toward home"],
            ["🍔","Lunch on the way (indoor stop near Albany)"],
            ["🚗","Drive the rest of the way home"],
            ["🏠","Home sweet home!"]
          ]})
        ]
      },
      {
        id:uid(), name:"Niagara Falls", start:"2026-10-08", end:"2026-10-11",
        lat:43.090, lon:-79.078, note:"Saved plan — edit the dates when you pick a weekend.",
        days:[
          D("2026-10-08","Drive to Niagara",[
            it("🧳","Pack the car and say bye to the house"),
            it("⛽","Rest stop: Scranton (about 2 hours in)"),
            it("🍕","Lunch in Ithaca"),
            it("🌳","TreeTops Treehouse — 6 stories to climb!"),
            it("🚗","Drive to Niagara (about 2¾ hours, one quick stop)"),
            it("🏠","Check in at the Airbnb"),
            it("🍽️","Dinner"),
            it("🌙","Bedtime routine")
          ]),
          D("2026-10-09","Niagara Falls day",[
            it("🛸","Breakfast at the Flying Saucer — early today!"),
            it("🌊","Journey Behind the Falls — earliest timed slot"),
            it("👀","Lookout point at Table Rock"),
            it("🦅","Niagara Takes Flight — flying ride over the falls!"),
            it("⚡","Power Station + Tunnel — glass elevator 180 ft down!"),
            it("🚞","Incline railway — ride the tiny train up + back"),
            it("🏠","Drive home, lunch + quiet time at the Airbnb"),
            it("🚶","Walk to Clifton Hill — just 10 minutes!"),
            it("🗿","Movieland wax museum"),
            it("👻","Ghost Blasters + Zombie Attack — shooter rides!"),
            it("🦍","Dinner at Rainforest Cafe — watch for the thunderstorm!"),
            it("🌙","Bedtime routine")
          ]),
          D("2026-10-10","Niagara fun day + fireworks",[
            it("🥞","Breakfast — early, big morning!"),
            it("🌊","White Water Walk at 9 — boardwalk by the wild rapids"),
            it("🚠","Whirlpool cable car — right up the road"),
            it("🦋","Butterfly Conservatory — they might land on YOU!"),
            it("🍔","Lunch at Hi-Lite"),
            it("😌","Drive home — quiet time at the Airbnb"),
            it("🚶","Walk to Clifton Hill"),
            it("🎡","SkyWheel — our own quiet pod, ~10 minutes"),
            it("⛳","Dinosaur mini golf — right next to the SkyWheel"),
            it("🕹️","Arcade — headphones in the bag!"),
            it("🍽️","Early dinner, then rest up at home"),
            it("🎆","Fireworks at 10 — special late night, PJs allowed!"),
            it("🌙","Bedtime routine (extra late tonight!)")
          ]),
          D("2026-10-11","Drive home",[
            it("🥞","Breakfast and pack up"),
            it("🚗","Drive home — stop in Ithaca area (about 2¾ hrs)"),
            it("🍔","Lunch stop"),
            it("🚗","Drive the rest of the way"),
            it("🤸","One more stretch stop"),
            it("🏠","Home sweet home!")
          ])
        ]
      }
    ];
  }

  /* ---------- state ---------- */
  var trips = [];
  (function loadTrips(){
    var raw = DB.get(TRIPS_KEY);
    if(raw){ try{ var p=JSON.parse(raw); if(p && p.length){ trips=p; } }catch(e){} }
    if(!trips.length){ trips = seedTrips(); saveTrips(); }
  })();
  function saveTrips(){ DB.set(TRIPS_KEY, JSON.stringify(trips)); flashSave(); }

  var view = "home";          // "home" | "trip"
  var curId = null;
  var sel = 0;                // selected day index
  var editing = false;
  var wxCache = {};           // tripId -> {date:{rain,code,hi,lo}}
  var wxDismissed = {};       // tripId+date -> true

  function curTrip(){ return trips.filter(function(t){return t.id===curId;})[0]; }

  /* ---------- save flash ---------- */
  var flashT=null;
  function flashSave(){
    var el=document.getElementById("saveState"); if(!el) return;
    el.textContent="Saved \u2713"; clearTimeout(flashT);
    flashT=setTimeout(function(){ if(el) el.textContent=""; },1200);
  }

  /* ---------- weather ---------- */
  var WX_THRESHOLD = 50;
  function wxIcon(code, rain){
    if(rain!=null && rain>=WX_THRESHOLD) return "☔";
    if(code===0) return "☀️";
    if(code>=1&&code<=3) return "⛅";
    if(code>=45&&code<=48) return "🌫️";
    if(code>=51&&code<=67) return "🌦️";
    if(code>=71&&code<=77) return "🌨️";
    if(code>=80&&code<=82) return "🌧️";
    if(code>=95) return "⛈️";
    return "🌤️";
  }
  function fetchWeather(trip){
    if(!trip || trip.lat==null) return;
    var url="https://api.open-meteo.com/v1/forecast?latitude="+trip.lat+"&longitude="+trip.lon+
      "&daily=precipitation_probability_max,weathercode,temperature_2m_max,temperature_2m_min"+
      "&temperature_unit=fahrenheit&timezone=America%2FNew_York&forecast_days=16";
    fetch(url).then(function(r){return r.json();}).then(function(j){
      if(!j||!j.daily||!j.daily.time) return;
      var d=j.daily,out={};
      for(var i=0;i<d.time.length;i++){
        out[d.time[i]]={
          rain:d.precipitation_probability_max?d.precipitation_probability_max[i]:null,
          code:d.weathercode?d.weathercode[i]:null,
          hi:d.temperature_2m_max?Math.round(d.temperature_2m_max[i]):null,
          lo:d.temperature_2m_min?Math.round(d.temperature_2m_min[i]):null
        };
      }
      wxCache[trip.id]=out;
      DB.set("wx_"+trip.id, JSON.stringify({when:Date.now(),data:out}));
      if(view==="trip" && curId===trip.id) renderTrip();
    }).catch(function(){});
  }
  function loadWxCache(trip){
    var raw=DB.get("wx_"+trip.id);
    if(raw){ try{ var c=JSON.parse(raw); if(c&&c.data) wxCache[trip.id]=c.data; }catch(e){} }
  }
  function wxFor(trip,date){
    var c=wxCache[trip.id]; if(!c||!c[date]) return null; return c[date];
  }

  /* ---------- render: top bar ---------- */
  function renderTop(){
    var row=document.getElementById("topRow");
    if(view==="home"){
      row.innerHTML='<div><h1>🚗 Our Trips</h1><div class="sub">Tap a trip to open the day-by-day plan</div></div>';
    } else {
      var t=curTrip();
      row.innerHTML='<button class="backbtn" id="backBtn">‹ Trips</button>'+
        '<div class="grow"><h1 style="font-size:19px">'+esc(t.name)+'</h1>'+
        '<div class="sub">'+prettyRange(t.start,t.end)+'</div></div>'+
        '<button class="iconbtn'+(editing?" on":"")+'" id="editBtn">'+(editing?"Done":"✏️ Edit")+'</button>';
      document.getElementById("backBtn").onclick=function(){ view="home"; editing=false; render(); };
      document.getElementById("editBtn").onclick=function(){ editing=!editing; renderTop(); renderTrip(); };
    }
  }

  /* ---------- render: home ---------- */
  function tripProgress(t){
    var tot=0,done=0;
    t.days.forEach(function(dy){ dy.items.forEach(function(x){ tot++; if(x.done) done++; }); });
    return {tot:tot,done:done};
  }
  function renderHome(){
    var m=document.getElementById("main");
    var today=todayStr();
    var upcoming=[], past=[];
    trips.slice().sort(function(a,b){ return a.start<b.start?-1:1; }).forEach(function(t){
      if(t.end < today) past.push(t); else upcoming.push(t);
    });
    var html='<div class="addtrip">'+
      '<button class="btn-primary" id="newBtn">+ New trip</button>'+
      '<button class="btn-soft" id="importBtn">⬇ Import</button></div>';

    function card(t){
      var today=todayStr();
      var status, cls;
      if(t.end<today){ status="Past"; cls="pill-past"; }
      else if(t.start<=today && t.end>=today){ status="Happening now"; cls="pill-now"; }
      else { status="Upcoming"; cls="pill-soon"; }
      var pr=tripProgress(t);
      var progTxt = pr.tot? (pr.done+"/"+pr.tot+" done") : "no activities yet";
      return '<button class="tripcard" data-id="'+t.id+'">'+
        '<div class="tname">'+esc(t.name)+'</div>'+
        '<div class="tdate">'+prettyRange(t.start,t.end)+'</div>'+
        '<div class="tmeta"><span class="pill '+cls+'">'+status+'</span>'+
        '<span class="prog">'+t.days.length+' days · '+progTxt+'</span></div></button>';
    }

    if(upcoming.length){ html+='<div class="sectlabel">Upcoming</div>'+upcoming.map(card).join(""); }
    if(past.length){ html+='<div class="sectlabel">Past</div>'+past.map(card).join(""); }
    if(!upcoming.length && !past.length){
      html+='<div class="empty">No trips yet.<br>Tap <b>New trip</b> to start one, or <b>Import</b> a plan you made in chat.</div>';
    }
    m.innerHTML=html;
    document.getElementById("newBtn").onclick=openNewTrip;
    document.getElementById("importBtn").onclick=openImport;
    Array.prototype.forEach.call(m.querySelectorAll(".tripcard"),function(b){
      b.onclick=function(){ openTrip(b.getAttribute("data-id")); };
    });
  }

  function openTrip(id){
    curId=id; view="trip"; sel=0; editing=false;
    var t=curTrip();
    // default selected day = today if within trip
    var today=todayStr();
    t.days.forEach(function(dy,i){ if(dy.date===today) sel=i; });
    loadWxCache(t); fetchWeather(t);
    render();
  }

  /* ---------- render: trip ---------- */
  function firstUndone(items){ for(var i=0;i<items.length;i++){ if(!items[i].done) return i; } return -1; }

  function renderTrip(){
    var t=curTrip(); if(!t){ view="home"; render(); return; }
    var m=document.getElementById("main");

    // tabs
    var tabs='<div class="tabs" id="tabs">';
    t.days.forEach(function(dy,i){
      var wx=wxFor(t,dy.date);
      var wxline=(wx&&wx.rain!=null)?'<div class="wx">'+wxIcon(wx.code,wx.rain)+'</div>':'';
      var doneAll=dy.items.length>0 && dy.items.every(function(x){return x.done;});
      tabs+='<button class="tab'+(i===sel?" sel":"")+'" data-i="'+i+'">'+
        '<div class="w">'+weekday(dy.date)+'</div><div class="d">'+dayNum(dy.date)+'</div>'+
        wxline+(doneAll?'<div class="mini">done ✓</div>':'')+'</button>';
    });
    tabs+='</div>';

    var dy=t.days[sel];
    var body=(editing?'<button class="resetbtn" id="editTripBtn" style="margin-top:6px;border-color:var(--amber);background:#FFF6DA;color:#7a5c00">✏️ Edit trip name &amp; dates</button>':'')+
      '<div class="daytitle"><span class="lab">'+esc(dy.label)+'</span><span class="dots">'+
      dy.items.map(function(x){return '<span class="dot'+(x.done?" on":"")+'"></span>';}).join("")+'</span></div>';

    body+='<div id="wxBox"></div>';

    // now / next
    var idx=firstUndone(dy.items);
    if(idx===-1){
      body+='<div class="nowcard alldone"><div class="tag">ALL DONE</div>'+
        '<div class="big"><span class="emo">🌟</span><span class="txt">Great job today!</span></div></div>';
    } else {
      var cur=dy.items[idx];
      body+='<div class="nowcard"><div class="tag">NOW</div>'+
        '<div class="big"><span class="emo">'+esc(cur.e)+'</span><span class="txt">'+esc(cur.t)+'</span></div>'+
        '<button id="doneBtn">Done! ✓</button></div>';
      var nxt=null; for(var j=idx+1;j<dy.items.length;j++){ if(!dy.items[j].done){ nxt=dy.items[j]; break; } }
      body+='<div class="nextrow"><span class="lbl">NEXT</span>'+
        (nxt?'<span class="emo">'+esc(nxt.e)+'</span><span>'+esc(nxt.t)+'</span>':'<span>That\u2019s the last one!</span>')+'</div>';
    }

    // list
    body+='<div class="listhead">Today\u2019s plan</div><ul class="plan" id="planList">';
    dy.items.forEach(function(x,i){
      body+='<li class="item'+(x.done?" done":"")+'" data-i="'+i+'">'+
        '<button class="chk" data-act="toggle" data-i="'+i+'">'+(x.done?"✓":"")+'</button>'+
        '<span class="emo">'+esc(x.e)+'</span><span class="txt">'+esc(x.t)+'</span>'+
        (editing?'<span class="ctrls">'+
          '<button data-act="up" data-i="'+i+'">▲</button>'+
          '<button data-act="down" data-i="'+i+'">▼</button>'+
          '<button data-act="del" data-i="'+i+'">✕</button></span>':'')+
        '</li>';
    });
    body+='</ul>';

    if(editing){
      body+='<div class="addrow"><input class="emoin" id="newEmo" maxlength="4" placeholder="🙂">'+
        '<input id="newTxt" placeholder="New activity…"><button id="addBtn">Add</button></div>'+
        '<p class="editnote">Tap ▲▼ to reorder, ✕ to remove. Saves automatically.</p>'+
        '<button class="resetbtn" id="resetBtn">Uncheck everything for this day</button>'+
        '<button class="delbtn" id="delTripBtn">Delete this whole trip</button>';
    } else {
      body+='<button class="resetbtn" id="resetBtn">Uncheck everything for this day</button>';
    }
    body+='<p class="savestate" id="saveState"></p>';

    m.innerHTML=tabs+body;

    // wire tabs
    Array.prototype.forEach.call(m.querySelectorAll(".tab"),function(b){
      b.onclick=function(){ sel=+b.getAttribute("data-i"); editing=editing; renderTrip(); };
    });
    // now done btn
    var dbn=document.getElementById("doneBtn");
    if(dbn) dbn.onclick=function(){ dy.items[firstUndone(dy.items)].done=true; saveTrips(); renderTrip(); };
    // list actions
    Array.prototype.forEach.call(m.querySelectorAll("[data-act]"),function(b){
      b.onclick=function(){
        var i=+b.getAttribute("data-i"), act=b.getAttribute("data-act");
        if(act==="toggle"){ dy.items[i].done=!dy.items[i].done; }
        else if(act==="del"){ dy.items.splice(i,1); }
        else if(act==="up" && i>0){ dy.items.splice(i-1,0,dy.items.splice(i,1)[0]); }
        else if(act==="down" && i<dy.items.length-1){ dy.items.splice(i+1,0,dy.items.splice(i,1)[0]); }
        saveTrips(); renderTrip();
      };
    });
    if(editing){
      document.getElementById("editTripBtn").onclick=function(){ openEditTrip(t); };
      document.getElementById("addBtn").onclick=function(){
        var e=document.getElementById("newEmo").value||"⭐";
        var tx=document.getElementById("newTxt").value.trim(); if(!tx) return;
        dy.items.push(it(e,tx)); saveTrips(); renderTrip();
      };
      document.getElementById("delTripBtn").onclick=function(){
        openConfirm("Delete \u201c"+t.name+"\u201d?","This removes the whole trip and its plan. This can\u2019t be undone.",function(){
          trips=trips.filter(function(x){return x.id!==t.id;}); saveTrips(); view="home"; editing=false; render();
        });
      };
    }
    document.getElementById("resetBtn").onclick=function(){
      dy.items.forEach(function(x){x.done=false;}); saveTrips(); renderTrip();
    };

    renderWx();
  }

  function renderWx(){
    var box=document.getElementById("wxBox"); if(!box) return;
    var t=curTrip(), dy=t.days[sel], wx=wxFor(t,dy.date);
    if(!wx||wx.rain==null){ box.innerHTML=""; return; }
    var key=t.id+"|"+dy.date;
    var rainy=wx.rain>=WX_THRESHOLD;
    if(rainy && dy.rain && dy.rain.plan && !wxDismissed[key]){
      box.innerHTML='<div class="weatherbox wb-rain">'+
        '<div class="wb-head">☔ Rain likely '+weekday(dy.date)+' ('+wx.rain+'% chance)</div>'+
        '<div class="wb-sub">'+esc(dy.rain.note||"")+' Want to switch to an indoor plan for the day?</div>'+
        '<div class="wb-btns"><button class="wb-yes" id="wbYes">Use indoor plan</button>'+
        '<button class="wb-no" id="wbNo">Keep as is</button></div></div>';
      document.getElementById("wbYes").onclick=function(){
        dy.items=dy.rain.plan.map(function(p){return it(p[0],p[1]);});
        wxDismissed[key]=true; saveTrips(); renderTrip();
      };
      document.getElementById("wbNo").onclick=function(){ wxDismissed[key]=true; renderTrip(); };
    } else {
      var tl=(wx.hi!=null?wx.hi+"\u00b0 / "+wx.lo+"\u00b0F  ":"")+wxIcon(wx.code,wx.rain)+
        "  \u00b7  "+(wx.rain!=null?wx.rain+"% rain":"");
      box.innerHTML='<div class="weatherbox wb-info"><div class="wb-head">'+weekday(dy.date)+" forecast: "+tl+'</div></div>';
    }
  }

  /* ---------- modals ---------- */
  function closeModal(){ document.getElementById("modalRoot").innerHTML=""; }
  function openSheet(html){
    document.getElementById("modalRoot").innerHTML='<div class="modal"><div class="sheet">'+html+'</div></div>';
    document.querySelector(".modal").onclick=function(e){ if(e.target.classList.contains("modal")) closeModal(); };
  }

  function openNewTrip(){
    var start=todayStr();
    openSheet('<h2>New trip</h2><p class="hint">Add the basics now; you can add days\u2019 activities with the Edit button after.</p>'+
      '<label>Trip name</label><input id="ntName" placeholder="e.g. Cape Cod">'+
      '<div class="two"><div><label>Start date</label><input id="ntStart" type="date" value="'+start+'"></div>'+
      '<div><label>End date</label><input id="ntEnd" type="date" value="'+start+'"></div></div>'+
      '<label>Weather location (optional)</label>'+
      '<div class="two"><div><input id="ntLat" placeholder="Latitude"></div><div><input id="ntLon" placeholder="Longitude"></div></div>'+
      '<p class="hint">Latitude/longitude lets the app show that trip\u2019s forecast. Leave blank to skip.</p>'+
      '<div class="mrow"><button class="cancel" id="ntCancel">Cancel</button><button class="save" id="ntSave">Create trip</button></div>');
    document.getElementById("ntCancel").onclick=closeModal;
    document.getElementById("ntSave").onclick=function(){
      var name=document.getElementById("ntName").value.trim()||"Untitled trip";
      var s=document.getElementById("ntStart").value, e=document.getElementById("ntEnd").value;
      if(!s){ s=todayStr(); } if(!e||e<s){ e=s; }
      var lat=parseFloat(document.getElementById("ntLat").value), lon=parseFloat(document.getElementById("ntLon").value);
      var days=[], n=Math.round((parseDate(e)-parseDate(s))/86400000);
      for(var i=0;i<=n;i++){ days.push(D(addDays(s,i),"Day "+(i+1),[])); }
      var t={id:uid(),name:name,start:s,end:e,days:days};
      if(!isNaN(lat)&&!isNaN(lon)){ t.lat=lat; t.lon=lon; }
      trips.push(t); saveTrips(); closeModal(); openTrip(t.id);
    };
  }

  function openEditTrip(t){
    openSheet('<h2>Edit trip</h2>'+
      '<label>Trip name</label><input id="etName" value="'+esc(t.name)+'">'+
      '<div class="two"><div><label>Start date</label><input id="etStart" type="date" value="'+esc(t.start)+'"></div>'+
      '<div><label>End date</label><input id="etEnd" type="date" value="'+esc(t.end||t.start)+'"></div></div>'+
      '<p class="hint">Moving the start date shifts the whole plan to the new dates, keeping every day’s activities. A later end date adds blank days; an earlier one trims days from the end.</p>'+
      '<label>Weather location (optional)</label>'+
      '<div class="two"><div><input id="etLat" placeholder="Latitude" value="'+(t.lat!=null?esc(t.lat):"")+'"></div>'+
      '<div><input id="etLon" placeholder="Longitude" value="'+(t.lon!=null?esc(t.lon):"")+'"></div></div>'+
      '<p class="hint">Leave both blank to remove the forecast for this trip.</p>'+
      '<div class="mrow"><button class="cancel" id="etCancel">Cancel</button><button class="save" id="etSave">Save changes</button></div>');
    document.getElementById("etCancel").onclick=closeModal;
    document.getElementById("etSave").onclick=function(){
      var name=document.getElementById("etName").value.trim()||t.name;
      var s=document.getElementById("etStart").value||t.start;
      var e=document.getElementById("etEnd").value; if(!e||e<s){ e=s; }
      var latV=document.getElementById("etLat").value.trim(), lonV=document.getElementById("etLon").value.trim();
      var lat=parseFloat(latV), lon=parseFloat(lonV);
      var wantDays=Math.round((parseDate(e)-parseDate(s))/86400000)+1;

      function apply(){
        var days=t.days.slice(0, Math.min(t.days.length, wantDays));
        while(days.length<wantDays){ days.push(D(addDays(s,days.length),"Day "+(days.length+1),[])); }
        days.forEach(function(dy,i){ dy.date=addDays(s,i); });
        t.name=name; t.start=s; t.end=e; t.days=days;
        if(latV===""&&lonV===""){ delete t.lat; delete t.lon; }
        else if(!isNaN(lat)&&!isNaN(lon)){ t.lat=lat; t.lon=lon; }
        if(sel>=t.days.length){ sel=t.days.length-1; }
        saveTrips(); closeModal();
        loadWxCache(t); fetchWeather(t);
        renderTop(); renderTrip();
      }

      var dropping=t.days.length-wantDays;
      if(dropping>0 && t.days.slice(wantDays).some(function(dy){ return dy.items && dy.items.length; })){
        closeModal();
        openConfirm("Shorten the trip?","This removes "+dropping+" day"+(dropping>1?"s":"")+" from the end, including their activities. This can’t be undone.",apply,"Remove days");
        return;
      }
      apply();
    };
  }

  function openImport(){
    openSheet('<h2>Import a trip</h2>'+
      '<p class="hint">Paste a trip you generated in chat (JSON). It\u2019ll be added to your list.</p>'+
      '<textarea id="impText" placeholder=\'{ "name": "...", "start": "2026-08-26", ... }\'></textarea>'+
      '<p class="hint" id="impErr" style="color:#b23"></p>'+
      '<div class="mrow"><button class="cancel" id="impCancel">Cancel</button><button class="save" id="impSave">Add trip</button></div>');
    document.getElementById("impCancel").onclick=closeModal;
    document.getElementById("impSave").onclick=function(){
      var raw=document.getElementById("impText").value.trim();
      try{
        var t=JSON.parse(raw);
        if(!t.name||!t.start||!t.days) throw new Error("missing fields");
        t.id=uid();
        t.days=t.days.map(function(dy){
          return { id:uid(), date:dy.date, label:dy.label||"Day",
            items:(dy.items||[]).map(function(x){ return Array.isArray(x)?it(x[0],x[1]):it(x.e||"⭐",x.t||""); }),
            rain:dy.rain };
        });
        trips.push(t); saveTrips(); closeModal(); openTrip(t.id);
      }catch(err){ document.getElementById("impErr").textContent="Couldn\u2019t read that. Check it\u2019s valid trip JSON."; }
    };
  }

  function openConfirm(title,msg,onYes,yesLabel){
    openSheet('<h2>'+esc(title)+'</h2><p class="hint">'+esc(msg)+'</p>'+
      '<div class="mrow"><button class="cancel" id="cfNo">Cancel</button><button class="save" id="cfYes" style="background:#e35; color:#fff">'+esc(yesLabel||"Delete")+'</button></div>');
    document.getElementById("cfNo").onclick=closeModal;
    document.getElementById("cfYes").onclick=function(){ closeModal(); onYes(); };
  }

  /* ---------- main render ---------- */
  function render(){
    renderTop();
    if(view==="home") renderHome(); else renderTrip();
  }
  render();

  // periodic weather refresh for the open trip
  setInterval(function(){ if(view==="trip"){ var t=curTrip(); if(t) fetchWeather(t); } }, 30*60*1000);
})();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
  }
