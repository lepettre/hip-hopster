'use strict';
/* Seite „Karten drucken“: Druckdateien aus druck/, Angaben dazu in DRUCK (druck.js) */
const DRUCKART={fassung:{voll:['Farbig','Farbig'],spar:['Farb\u00adsparend','Farbsparend'],sw:['Schwarz-weiß','Schwarz-weiss']},verfahren:{duplex:['Beidseitig drucken','Beidseitig'],falten:['Falten und kleben','Falten']}};
let druckwahl={fassung:'spar',verfahren:'falten',teil:0,...lies('druckwahl',{})};
/* Karten je Teil. Songs, die auch zum Hauptspiel gehören, werden nur dort gedruckt. */
const DRUCKTEIL=STAPEL.teile.map((t,i)=>{const h=STAPEL.teile[0].songs,k=i?t.songs.filter(n=>!h.includes(n)):h;return{...t,karten:k.length,dort:t.songs.length-k.length}});
function drucken(){beende();const mb=n=>n.toLocaleString('de-DE',{minimumFractionDigits:1})+'\u00a0MB',blatt=n=>`${n}\u00a0${n===1?'Blatt':'Blätter'} A4`;
const datei=(name,titel,text)=>`<li><a href="druck/${name}.pdf" target="_blank" rel="noopener">${zch('druck')}<span>${titel}<small>${text}, ${mb(Math.max(.1,DRUCK[name][1]))}</small></span>${VOR}</a></li>`;
const knoepfe=(n,k)=>`<div class="${k}" role="group" aria-label="${n==='fassung'?'Farbe':'Druckart'}">${Object.entries(DRUCKART[n]).map(([w,[t]])=>`<button data-${n}="${w}">${t}</button>`).join('')}</div>`;
seite(`${kopf('Karten drucken')}<div class="feld"><h3 id="dteil">Hauptspiel und Erweiterungen</h3><div class="paar" role="group" aria-labelledby="dteil">${DRUCKTEIL.map((t,i)=>`<button data-dteil="${i}">${t.name}</button>`).join('')}</div></div><p id="umfang"></p><p>Die Dateien mit Karten zeigen alle Lösungen.</p>
<section><h2>Zu Hause oder im Copyshop</h2><div class="feld"><h3>Farbe</h3>${knoepfe('fassung','drei')}</div><div class="feld"><h3>Druckart</h3>${knoepfe('verfahren','paar')}</div><ul class="menue" id="dateien"></ul><ol class="anleitung" id="anleitung"></ol></section>
<section><h2>Druckerei</h2><p>PDF mit 3\u00a0mm Beschnitt, eine Karte je Seite. Vorder- und Rückseiten haben dieselbe Reihenfolge.</p><ul class="menue" id="druckerei"></ul></section>`);
const mal=()=>{const {fassung:f,verfahren:v}=druckwahl,doppelt=v==='duplex',art=DRUCKART.verfahren[v][1],farbe=f==='sw'?'Schwarz-weiss':'Farbig',teil=DRUCKTEIL[druckwahl.teil],karten=`Karten-${teil.datei}-${DRUCKART.fassung[f][1]}-${art}-A4`,chips=`Chips-${farbe}-${art}-A4`,zahl=n=>blatt(DRUCK[n][0]/(doppelt?2:1));
for(const n in DRUCKART)m.querySelectorAll(`[data-${n}]`).forEach(b=>{const a=b.dataset[n]===druckwahl[n];b.classList.toggle('voll',a);b.setAttribute('aria-pressed',a)});
m.querySelectorAll('[data-dteil]').forEach(b=>{const a=+b.dataset.dteil===druckwahl.teil;b.classList.toggle('voll',a);b.setAttribute('aria-pressed',a)});
$('#umfang').textContent=`${teil.karten}\u00a0Karten, 63\u00a0×\u00a088\u00a0mm.${teil.dort?` ${teil.dort} weitere Karten dieser Erweiterung werden mit dem Hauptspiel gedruckt.`:''}`;
$('#druckerei').innerHTML=['Vorderseiten','Rückseiten'].map(t=>{const n=`Druckerei-${teil.datei}-${t.replace('ü','ue')}`;return datei(n,t,DRUCK[n][0]+' Seiten')}).join('')+datei('Druckerei-Chips','Chips','27\u00a0×\u00a027\u00a0mm, '+DRUCK['Druckerei-Chips'][0]+' Seiten');
$('#dateien').innerHTML=datei(karten,'Karten',`${zahl(karten)}, ${doppelt?9:4} Karten je Blatt`)+datei(chips,'Chips',`${zahl(chips)}, 30 Chips`)+datei('Spielregeln-A4','Spielregeln',blatt(1))+`<li><a href="druck/Druckkosten-Rechner.html?fassung=${f}&verfahren=${v}&karten=${teil.karten}">${zch('geld')}<span>Druckkosten berechnen</span>${VOR}</a></li>`;
$('#anleitung').innerHTML=(doppelt?['In Originalgröße (100\u00a0%) beidseitig drucken und dabei über die lange Kante wenden.','Die Linie unten auf dem Blatt nachmessen: Sie ist bei richtiger Größe 100\u00a0mm lang.','An den Schnittmarken schneiden.']:['In Originalgröße (100\u00a0%) einseitig drucken.','Die Linie unten auf dem Blatt nachmessen: Sie ist bei richtiger Größe 100\u00a0mm lang.','Das Blatt an der gestrichelten Linie in der Mitte falten, die bedruckte Seite bleibt außen.','Beide Hälften zusammenkleben und an den Schnittmarken schneiden.']).map(t=>`<li>${t}</li>`).join('')};mal();
for(const n in DRUCKART)m.querySelectorAll(`[data-${n}]`).forEach(b=>b.onclick=()=>{druckwahl[n]=b.dataset[n];merke('druckwahl',druckwahl);mal()});
m.querySelectorAll('[data-dteil]').forEach(b=>b.onclick=()=>{druckwahl.teil=+b.dataset.dteil;merke('druckwahl',druckwahl);mal()});
an('#zurueck',()=>start())}
