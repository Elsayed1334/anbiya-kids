/* رسومات SVG بسيطة للمشاهد والبيئة فقط — بدون أي رسم للأنبياء أو وجوه */
(function(){
var W=800,H=500;
function svg(inner){return '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>'}
function defs(){
 return '<defs>'+
 '<linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#dff3ff"/></linearGradient>'+
 '<linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1b3e"/><stop offset="1" stop-color="#2a3f74"/></linearGradient>'+
 '<linearGradient id="skyWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd08a"/><stop offset="1" stop-color="#ffe9c4"/></linearGradient>'+
 '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a8fbf"/><stop offset="1" stop-color="#13587a"/></linearGradient>'+
 '<linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d59a"/><stop offset="1" stop-color="#d9b26a"/></linearGradient>'+
 '<linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7bc96f"/><stop offset="1" stop-color="#3f9c46"/></linearGradient>'+
 '<linearGradient id="rockG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a08b6b"/><stop offset="1" stop-color="#6d5a40"/></linearGradient>'+
 '</defs>';
}
function sky(kind){
 if(kind==='night') return '<rect width="800" height="500" fill="url(#skyNight)"/>'+stars(24)+moon(660,90);
 if(kind==='warm') return '<rect width="800" height="500" fill="url(#skyWarm)"/>'+sun(640,110,'#ffb347');
 return '<rect width="800" height="500" fill="url(#skyDay)"/>'+sun(660,90,'#ffe07a');
}
function sun(x,y,c){return '<circle cx="'+x+'" cy="'+y+'" r="58" fill="'+c+'"/><circle cx="'+x+'" cy="'+y+'" r="78" fill="'+c+'" opacity=".25"/>'}
function moon(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="52" fill="#f5f0c8"/><circle cx="'+(x-18)+'" cy="'+(y-10)+'" r="46" fill="#0d1b3e" opacity=".95"/>'}
function stars(n){var s='',i;for(i=0;i<n;i++){var x=(i*137)%780+10,y=(i*89)%300+20,r=(i%3===0?2.6:1.6);s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff8d0" opacity="'+(0.5+((i%5)/10))+'"'+(i%7===0?'><animate attributeName="opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite"/></circle>':'/>');}return s}
function hills(c1,c2,y){
 return '<path d="M0 '+(y+40)+' Q160 '+(y-70)+' 320 '+(y+10)+' T640 '+(y+10)+' T800 '+(y+30)+' V500 H0 Z" fill="'+c1+'"/>'+
        '<path d="M0 '+(y+90)+' Q200 '+(y+10)+' 420 '+(y+80)+' T800 '+(y+70)+' V500 H0 Z" fill="'+c2+'"/>';
}
function dunes(){return '<path d="M0 330 Q200 270 400 330 T800 320 V500 H0 Z" fill="url(#sand)"/><path d="M0 400 Q240 350 480 405 T800 395 V500 H0 Z" fill="#cfa757"/>'}
function sea(y){
  var d1='M0 '+(y+18)+' Q100 '+(y+2)+' 200 '+(y+18)+' T400 '+(y+18)+' T600 '+(y+18)+' T800 '+(y+18);
  var d2='M0 '+(y+50)+' Q120 '+(y+34)+' 240 '+(y+50)+' T480 '+(y+50)+' T720 '+(y+50)+' T800 '+(y+50);
  return '<rect y="'+y+'" width="800" height="'+(500-y)+'" fill="url(#sea)"/>'+
   '<path d="'+d1+'" stroke="#bdf0ff" stroke-width="4" fill="none" opacity=".7"/>'+
   '<path d="'+d2+'" stroke="#bdf0ff" stroke-width="3" fill="none" opacity=".45"/>';
}
function palm(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')"><rect x="-7" y="-120" width="14" height="120" rx="6" fill="#8b5a2b"/>'+
 '<path d="M0 -120 Q-70 -150 -96 -110 Q-56 -118 0 -104 Z" fill="#2e8b57"/><path d="M0 -120 Q70 -150 96 -110 Q56 -118 0 -104 Z" fill="#3aa96a"/>'+
 '<path d="M0 -122 Q-40 -190 -6 -196 Q6 -170 8 -124 Z" fill="#37a163"/><path d="M0 -122 Q44 -186 12 -194 Q0 -168 -6 -124 Z" fill="#2e8b57"/></g>'}
function ship(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<path d="M-110 0 Q0 46 110 0 L86 46 Q0 76 -86 46 Z" fill="#8b5a2b"/>'+
 '<rect x="-6" y="-150" width="12" height="150" fill="#a97142"/>'+
 '<path d="M6 -148 Q96 -110 6 -60 Z" fill="#fdf6e3"/><path d="M-6 -140 Q-86 -104 -6 -58 Z" fill="#f4e7c8"/>'+
 '<circle cx="-6" cy="-152" r="9" fill="#c0392b"/></g>'}
function camel(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')" fill="#b07a3c">'+
 '<ellipse cx="0" cy="0" rx="62" ry="30"/><path d="M-40 -14 Q-20 -56 0 -18 Z"/>'+
 '<rect x="-44" y="24" width="10" height="46" rx="4"/><rect x="-14" y="24" width="10" height="46" rx="4"/><rect x="18" y="24" width="10" height="46" rx="4"/><rect x="42" y="24" width="10" height="46" rx="4"/>'+
 '<path d="M52 -6 Q86 -30 80 -76 Q74 -96 62 -86 Q66 -50 44 -22 Z"/>'+
 '<circle cx="78" cy="-80" r="10"/></g>'}
function bird(x,y,s,c){s=s||1;c=c||'#2b2b2b';return '<path d="M'+x+' '+y+' q14 -18 28 0 q14 -18 28 0" stroke="'+c+'" stroke-width="'+(4*s)+'" fill="none" stroke-linecap="round"/>'}
function cityBase(y){
 var b='';var xs=[40,150,260,370,480,590,700];var hs=[90,130,70,150,110,80,120];
 for(var i=0;i<xs.length;i++){var h=hs[i];b+='<rect x="'+xs[i]+'" y="'+(y-h)+'" width="84" height="'+h+'" fill="#c9a06a" stroke="#a97f4d" stroke-width="3"/>'+
 '<rect x="'+(xs[i]+14)+'" y="'+(y-h+18)+'" width="18" height="22" fill="#7a5a34"/><rect x="'+(xs[i]+50)+'" y="'+(y-h+18)+'" width="18" height="22" fill="#7a5a34"/>';}
 return b;
}
function mosque(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<rect x="-120" y="-90" width="240" height="90" fill="#e9dcc0" stroke="#c9b48a" stroke-width="3"/>'+
 '<path d="M-120 -90 Q0 -190 120 -90 Z" fill="#d9c8a3" stroke="#c9b48a" stroke-width="3"/>'+
 '<rect x="-150" y="-210" width="20" height="210" fill="#e9dcc0"/><path d="M-160 -210 Q-140 -260 -120 -210 Z" fill="#d9c8a3"/>'+
 '<rect x="130" y="-210" width="20" height="210" fill="#e9dcc0"/><path d="M120 -210 Q140 -260 160 -210 Z" fill="#d9c8a3"/>'+
 '<path d="M-26 0 v-56 q26 -34 52 0 V0 Z" fill="#8b6a3f"/></g>'}
function fire(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<path d="M0 0 Q-70 -40 -46 -110 Q-16 -70 -6 -120 Q28 -66 10 -30 Q40 -50 52 -96 Q80 -34 34 0 Z" fill="#ff8a1f"><animate attributeName="opacity" values="0.85;1;0.85" dur="1.6s" repeatCount="indefinite"/></path>'+
 '<path d="M0 -6 Q-38 -34 -24 -78 Q-4 -50 2 -84 Q26 -44 16 -22 Q30 -34 36 -60 Q52 -22 20 -6 Z" fill="#ffd166"/></g>'}
function well(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<ellipse cx="0" cy="0" rx="80" ry="26" fill="#8b6a3f"/><ellipse cx="0" cy="-6" rx="66" ry="20" fill="#2a8fbf"/>'+
 '<rect x="-78" y="-6" width="156" height="26" rx="8" fill="#a97f4d"/>'+
 '<rect x="-58" y="-96" width="10" height="92" fill="#8b5a2b"/><rect x="48" y="-96" width="10" height="92" fill="#8b5a2b"/>'+
 '<path d="M-70 -96 L0 -132 L70 -96 Z" fill="#c0392b"/></g>'}
function kaaba(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<rect x="-70" y="-130" width="140" height="130" fill="#1b1b1b"/>'+
 '<rect x="-70" y="-104" width="140" height="18" fill="#d4af37"/>'+
 '<rect x="-14" y="-56" width="28" height="56" fill="#d4af37" opacity=".9"/></g>'}
function cave(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<path d="M-200 0 Q-200 -220 0 -220 Q200 -220 200 0 Z" fill="url(#rockG)"/>'+
 '<path d="M-70 0 Q-70 -120 0 -120 Q70 -120 70 0 Z" fill="#1d1a15"/></g>'}
function book(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<path d="M-90 0 Q-40 -22 0 -8 Q40 -22 90 0 L90 26 Q40 6 0 20 Q-40 6 -90 26 Z" fill="#f3e3bf" stroke="#c9b48a" stroke-width="3"/>'+
 '<path d="M-90 0 Q-40 -22 0 -8 Q-40 -34 -90 -6 Z" fill="#e8d5a8"/></g>'}
function whale(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<path d="M-160 0 Q-90 -70 20 -50 Q120 -34 150 10 Q90 52 0 44 Q-90 38 -160 0 Z" fill="#2b5f8a"/>'+
 '<path d="M150 10 Q196 -30 206 6 Q200 40 150 22 Z" fill="#2b5f8a"/>'+
 '<circle cx="-96" cy="-16" r="7" fill="#0d2b45"/></g>'}
function tablet(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<path d="M-70 -110 h140 v220 h-140 Z" fill="#cfd8dc" stroke="#90a4ae" stroke-width="4" rx="10"/>'+
 '<path d="M-42 -70 h84 M-42 -34 h84 M-42 2 h84 M-42 38 h60" stroke="#546e7a" stroke-width="6" stroke-linecap="round"/></g>'}
function ant(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')" fill="#4a3520">'+
 '<ellipse cx="0" cy="0" rx="14" ry="10"/><ellipse cx="-16" cy="-2" rx="8" ry="7"/><circle cx="-27" cy="-4" r="6"/></g>'}
function flameSmall(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')"><path d="M0 0 Q-16 -18 -8 -40 Q2 -28 6 -44 Q22 -20 8 0 Z" fill="#ff9f1c"/></g>'}
var SCENES={
 garden:function(){return sky('day')+hills('#8fd694','#4caf50',300)+palm(160,420,1.1)+palm(650,430,1)+'<circle cx="400" cy="300" r="26" fill="#ff6b6b"/><circle cx="440" cy="286" r="18" fill="#ffd166"/>'},
 tree:function(){return sky('warm')+hills('#bfe6a8','#7bc96f',320)+'<rect x="380" y="300" width="40" height="140" fill="#8b5a2b"/><circle cx="400" cy="250" r="92" fill="#2e8b57"/><circle cx="330" cy="290" r="62" fill="#3aa96a"/><circle cx="470" cy="290" r="62" fill="#37a163"/><circle cx="400" cy="215" r="14" fill="#ff5d5d"/>'},
 night:function(){return sky('night')+hills('#1c2b52','#12203f',330)+'<circle cx="400" cy="120" r="42" fill="#f5f0c8" opacity=".9"/>'},
 earth:function(){return sky('day')+hills('#9bd6a0','#4caf50',300)+dunes()+'<circle cx="640" cy="120" r="50" fill="#ffe07a"/>'},
 city:function(){return sky('warm')+cityBase(420)+'<rect y="420" width="800" height="80" fill="url(#sand)"/>'+palm(700,470,.9)},
 ship:function(){return sky('day')+sea(330)+ship(400,400,1.1)+bird(150,140,1.2)+bird(230,110,1)},
 animals:function(){return sky('day')+sea(360)+ship(430,410,.9)+'<g opacity=".95">'+camel(170,300,.5)+'</g>'+bird(120,120,1.1)+bird(600,150,1)},
 flood:function(){return sky('night')+sea(180)+ship(380,300,1.2)+'<path d="M0 420 Q200 360 400 420 T800 410 V500 H0 Z" fill="#1b4f6b"/>'},
 mountain:function(){return sky('day')+'<path d="M0 460 L200 180 L340 460 Z" fill="#7a8b8f"/><path d="M260 460 L470 120 L700 460 Z" fill="#93a4a8"/><path d="M430 200 L470 120 L512 200 Z" fill="#eaf6ff"/><rect y="440" width="800" height="60" fill="url(#sea)"/>'+ship(200,430,.7)},
 desert:function(){return sky('warm')+dunes()+palm(120,430,.9)},
 palace:function(){return sky('warm')+cityBase(400)+'<rect y="400" width="800" height="100" fill="url(#sand)"/>'},
 wind:function(){return sky('day')+hills('#cfe3b8','#9dbf7a',330)+'<g stroke="#ffffff" stroke-width="9" fill="none" opacity=".85"><path d="M60 140 q120 -50 240 0 t240 0 t200 0"><animate attributeName="d" values="M60 140 q120 -50 240 0 t240 0 t200 0;M60 160 q120 40 240 0 t240 0 t200 0;M60 140 q120 -50 240 0 t240 0 t200 0" dur="3s" repeatCount="indefinite"/></path><path d="M40 230 q140 -40 280 0 t280 0 t200 0" opacity=".6"/></g>'},
 oasis:function(){return sky('day')+dunes()+palm(240,400,1.1)+palm(330,420,.85)+'<ellipse cx="560" cy="400" rx="140" ry="34" fill="#2a8fbf"/>'},
 rock:function(){return sky('warm')+dunes()+'<path d="M300 400 L400 180 L520 400 Z" fill="url(#rockG)"/><path d="M400 180 L470 400 L520 400 Z" fill="#8a7757"/>'},
 camel:function(){return sky('warm')+dunes()+camel(400,330,1.2)},
 thunder:function(){return sky('night')+hills('#26314f','#161f36',340)+'<path d="M420 120 L370 240 L420 240 L380 340 L470 200 L420 200 Z" fill="#ffe066"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.4s" repeatCount="indefinite"/></path>'},
 stars:function(){return sky('night')+hills('#1c2b52','#12203f',350)+'<circle cx="200" cy="110" r="30" fill="#fff8d0"/><circle cx="400" cy="80" r="20" fill="#ffe9a8"/><circle cx="600" cy="130" r="26" fill="#fff3c4"/>'},
 fire:function(){return sky('night')+hills('#3a2b1e','#241a12',330)+fire(400,420,1.6)},
 well:function(){return sky('warm')+dunes()+well(400,400,1.2)+palm(640,430,.9)},
 kaaba:function(){return sky('warm')+'<rect y="400" width="800" height="100" fill="url(#sand)"/>'+kaaba(400,400,1.3)+'<circle cx="400" cy="120" r="46" fill="#ffe07a" opacity=".8"/>'},
 dream:function(){return sky('night')+hills('#1c2b52','#12203f',360)+'<circle cx="300" cy="150" r="34" fill="#fff8d0"/><circle cx="420" cy="110" r="22" fill="#ffe9a8"/><circle cx="540" cy="170" r="28" fill="#fff3c4"/><circle cx="220" cy="200" r="18" fill="#fff8d0"/>'},
 prison:function(){return sky('night')+'<rect width="800" height="500" fill="#20242c"/><g stroke="#3f4653" stroke-width="16"><path d="M180 0 V500 M320 0 V500 M460 0 V500 M600 0 V500"/></g><circle cx="640" cy="120" r="34" fill="#f5f0c8" opacity=".25"/>'},
 harvest:function(){return sky('day')+hills('#f2dfa0','#d8bd72',330)+'<g fill="#e0b64a">'+[80,180,280,380,480,580,680].map(function(x){return '<path d="M'+x+' 420 q10 -60 20 0 Z"/>'}).join('')+'</g><rect y="420" width="800" height="80" fill="#c9a15a"/>'},
 family:function(){return sky('warm')+dunes()+'<g fill="#8b5a2b"><path d="M240 400 L300 300 L360 400 Z"/><rect x="270" y="400" width="60" height="40"/></g><g fill="#a97142"><path d="M420 400 L480 300 L540 400 Z"/><rect x="450" y="400" width="60" height="40"/></g>'+palm(640,430,.9)},
 river:function(){return sky('day')+hills('#a8d8a0','#6cbf6c',320)+'<path d="M0 420 Q200 360 400 420 T800 410 V500 H0 Z" fill="#2a8fbf"/><rect x="330" y="400" width="90" height="46" rx="10" fill="#c8a165" stroke="#8b5a2b" stroke-width="4"/>'},
 sea:function(){return sky('day')+sea(300)+'<path d="M300 300 L360 500 L440 500 L500 300 Z" fill="#e8d5a8" opacity=".85"/>'+bird(140,130,1.2)},
 tablets:function(){return sky('warm')+'<path d="M0 460 L240 200 L420 460 Z" fill="#8a7757"/><path d="M300 460 L560 160 L800 460 Z" fill="#a08b6b"/>'+tablet(560,300,.8)},
 valley:function(){return sky('day')+hills('#a8d8a0','#5fa85f',320)+'<path d="M0 470 Q400 420 800 470 V500 H0 Z" fill="#7bc96f"/>'+bird(200,140,1.2)},
 birds:function(){return sky('day')+hills('#cfe3b8','#9dbf7a',340)+bird(160,140,1.6)+bird(300,100,1.3)+bird(430,160,1.5)+bird(560,110,1.2)+bird(680,150,1.4)},
 psalm:function(){return sky('warm')+hills('#e3d3a8','#c9b47a',340)+'<g stroke="#fff6d8" stroke-width="7" fill="none" opacity=".9"><path d="M200 200 q40 -40 80 0 t80 0"><animate attributeName="opacity" values="0.4;1;0.4" dur="2.6s" repeatCount="indefinite"/></path><path d="M380 260 q40 -40 80 0 t80 0" opacity=".7"/></g>'+bird(620,150,1.3)},
 armor:function(){return sky('warm')+'<rect y="400" width="800" height="100" fill="url(#sand)"/><g fill="#9aa7b0" stroke="#6b7880" stroke-width="4"><path d="M320 400 q80 -160 160 0 Z"/><circle cx="400" cy="300" r="26"/></g>'+flameSmall(640,380,2)},
 ants:function(){return sky('day')+dunes()+'<ellipse cx="400" cy="430" rx="120" ry="26" fill="#b98d52"/>'+ant(360,415,1.2)+ant(400,425,1)+ant(440,415,1.1)},
 temple:function(){return sky('warm')+hills('#e3d3a8','#c9b47a',360)+mosque(400,400,1.1)},
 whale:function(){return sky('night')+sea(200)+whale(400,380,1.4)+stars(14)},
 cradle:function(){return sky('night')+'<rect width="800" height="500" fill="#1b2340"/><g transform="translate(400,360)"><path d="M-120 0 q120 70 240 0 Z" fill="#c9a15a"/><rect x="-120" y="-40" width="240" height="40" rx="10" fill="#e0c98f"/><path d="M-120 -40 q120 -90 240 0" fill="none" stroke="#e0c98f" stroke-width="10"/></g>'+stars(18)},
 dove:function(){return sky('day')+hills('#cfe3b8','#9dbf7a',340)+'<g transform="translate(400,220)"><path d="M0 0 q50 -60 110 -20 q-40 20 -60 40 q40 10 60 40 q-70 30 -110 -20 Z" fill="#ffffff" stroke="#d8e4ea" stroke-width="3"/></g>'},
 makkah:function(){return sky('warm')+cityBase(400)+'<rect y="400" width="800" height="100" fill="url(#sand)"/>'+kaaba(620,420,.6)},
 cave:function(){return sky('warm')+dunes()+cave(400,400,1.2)},
 book:function(){return sky('warm')+'<rect y="400" width="800" height="100" fill="#e3d3a8"/>'+book(400,360,1.4)+'<circle cx="400" cy="140" r="60" fill="#ffe07a" opacity=".55"/>'},
 medina:function(){return sky('warm')+mosque(400,400,1)+'<rect y="400" width="800" height="100" fill="#e3d3a8"/>'+palm(700,440,.8)}
};
window.SCENE=function(kind){
 var f=SCENES[kind]||SCENES.desert;
 return svg(defs()+f());
};
window.SCENE_KEYS=Object.keys(SCENES);
})();
