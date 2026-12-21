// garage: vehicles and upgrades
const FLEET=[{id:'auto',n:'Classic auto',p:0,max:22,acc:13,turn:1.7,tank:100,c:['#f2c200','#1f6b3a']},
 {id:'erick',n:'Electric rickshaw',p:600,max:20,acc:18,turn:1.9,tank:170,c:['#2f8fd0','#e8e8e8']},
 {id:'royal',n:'Royal auto',p:1500,max:28,acc:17,turn:1.8,tank:130,c:['#8b1230','#d4a017']},
 {id:'hatch',n:'Hatchback car',p:3000,max:33,acc:19,turn:1.7,tank:160,car:'#d62828'},
 {id:'suv',n:'SUV',p:6000,max:38,acc:23,turn:1.6,tank:220,car:'#23262d'}];
const UPS=[{id:'engine',n:'Faster engine',p:500},{id:'brakes',n:'Better brakes',p:350},{id:'horn',n:'Loud horn',p:250},{id:'music',n:'Music system (happier riders)',p:400}];
let owned={auto:1},using='auto';
try{const d=JSON.parse(localStorage.getItem('kashi-save'));if(d){owned=d.owned;using=d.using;money=d.money}}catch(e){}
const save=()=>{try{localStorage.setItem('kashi-save',JSON.stringify({owned,using,money}))}catch(e){}};
// private paint so repainting never recolours the city
const autoParts=[...rick.children],paint=[[],[]];
['#f2c200','#1f6b3a'].forEach((hex,i)=>{const ref=M(hex).color.getHex();rick.traverse(m=>{if(m.isMesh&&m.material.color.getHex()==ref){m.material=m.material.clone();paint[i].push(m.material)}})});
const cars={},carWheels=[];
function buildCar(v){const g=new THREE.Group(),suv=v.id=='suv';
 ext([[-2.1,.55],[2.4,.55],[2.55,.8,2.45,1.15],[1.3,1.35],[-2.1,1.4]],1.9,v.car,g);
 [[1.45,1.3],[-.35,1.4],[-1.9,1.4]].forEach(p=>[-.93,.93].forEach(z=>box(.09,1.25,.09,'#111',p[0],2,z,g)));
 box(3.5,.12,2,v.car,-.25,2.68,0,g);box(.3,.1,1.9,'#222',1.2,1.42,0,g);
 if(suv){box(2.6,.08,1.5,'#888',-.4,2.82,0,g);box(.25,.8,1,'#111',-2.3,1.2,0,g)}
 [-.6,.6].forEach(z=>{box(.08,.18,.35,'#fff6c0',2.5,1,z,g);box(.08,.2,.3,'#e11',-2.16,1.15,z,g)});
 [[-1.35,-1],[-1.35,1],[1.6,-1],[1.6,1]].forEach(p=>carWheels.push(wheel(suv?.52:.44,.34,p[0],suv?.52:.44,p[1],g)));
 rick.add(g);return g}
function apply(){const v=FLEET.find(f=>f.id==using)||FLEET[0];
 V.max=v.max*(owned.engine?1.2:1);V.acc=v.acc*(owned.engine?1.2:1);V.turn=v.turn;V.tank=v.tank;fuel=Math.min(fuel,V.tank);
 autoParts.forEach(o=>o.visible=!v.car);
 if(v.car&&!cars[v.id])cars[v.id]=buildCar(v);
 for(const k in cars)cars[k].visible=k==v.id;
 if(v.c)v.c.forEach((c,i)=>paint[i].forEach(m=>m.color.copy(M(c).color)))}
const oldHonk=honk;honk=()=>{oldHonk();if(owned.horn&&started){beep(300,.5,'sawtooth',.1);cows.forEach(c=>{if(!c.chase&&Math.hypot(c.x-car.x,c.z-car.z)<80)c.p=3});peds.forEach(p=>{if(Math.hypot(p.x-car.x,p.z-car.z)<60)p.p=2})}};
document.head.insertAdjacentHTML('beforeend','<style>#gbtn{position:fixed;left:68px;top:150px;width:48px;height:48px;border-radius:50%;background:var(--panel);border:2px solid var(--saffron);font-size:22px;z-index:5}#gar{display:none;position:fixed;inset:0;margin:auto;width:min(420px,92vw);height:fit-content;max-height:85vh;overflow:auto;background:#1c130d;color:#fff3dc;border:2px solid var(--saffron);border-radius:10px;padding:16px;z-index:20;font:15px Georgia}#gar button{float:right;padding:6px 12px}#gar p{clear:both;padding-top:6px}</style>');
document.body.insertAdjacentHTML('beforeend','<button id="gbtn" aria-label="Garage (G)" title="Garage (G)">🔧</button><div id="gar"></div>');
function garage(){const row=(o,label)=>`<p>${o.n} <button data-id="${o.id}">${label}</button></p>`;
 $('gar').innerHTML=`<button data-id="close">Close</button><h3>Garage: ₹${money}</h3><h4>Vehicles</h4>`+FLEET.map(v=>row(v,using==v.id?'Driving':owned[v.id]?'Drive':'Buy ₹'+v.p)).join('')+'<h4>Upgrades</h4>'+UPS.map(v=>row(v,owned[v.id]?'Fitted':'Buy ₹'+v.p)).join('')}
function toggle(){paused=!paused;$('gar').style.display=paused?'block':'none';if(paused){for(const k in K)K[k]=0;car.v=0;garage()}}
$('gbtn').onclick=toggle;addEventListener('keydown',e=>{if(e.key.toLowerCase()=='g')toggle()});
$('gar').onclick=e=>{const id=e.target.dataset.id;if(!id)return;if(id=='close')return toggle();
 const v=FLEET.find(f=>f.id==id),o=v||UPS.find(f=>f.id==id);
 if(!owned[id]){if(money<o.p){e.target.textContent='Need ₹'+(o.p-money)+' more';return}money-=o.p;owned[id]=1}
 if(v){using=id;apply();fuel=Math.max(fuel,V.tank*.5)}else apply();
 if(owned.brakes)V.brk=58;$('money').textContent='₹'+money;save();garage()};
apply();fuel=V.tank;if(owned.brakes)V.brk=58;$('money').textContent='₹'+money;
let tune=0,note=0,saveT=0;
hooks.push(dt=>{carWheels.forEach(w=>w.rotation.z-=car.v*dt/.45);
 if((saveT+=dt)>3){saveT=0;save()}
 if(owned.music&&started&&(tune+=dt)>.45){tune=0;beep([392,440,523,440,587,523,440,330][note++%8],.2,'triangle',.025)}});
