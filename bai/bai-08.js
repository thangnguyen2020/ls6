/* Bài 8: Ấn Độ cổ đại. Hình minh hoạ do Bông tự vẽ bằng SVG. */
(function(){
var ILL=(function(){
var uid=0;function U(p){uid++;return p+uid}
function rng(seed){var s=seed;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
function bong(x,y,sc,cls){return '<g transform="translate('+x+' '+y+') scale('+sc+')"><g class="ill-bong '+(cls||"")+'"><use href="#bongSym" x="-60" y="-60" width="120" height="120"/></g></g>'}
function wrap(vb,label,inner){return '<svg class="ill" viewBox="'+vb+'" role="img" aria-label="'+label+'" preserveAspectRatio="xMidYMid meet">'+inner+'</svg>'}

/* ---------- 1. Lễ tắm sông Hằng ---------- */
function cumela(){
  var g=U("cm"),r=rng(7),s="";
  s+='<defs><linearGradient id="'+g+'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc9ef"/><stop offset=".55" stop-color="#ffd9a8"/><stop offset="1" stop-color="#ffc58a"/></linearGradient>'+
     '<linearGradient id="'+g+'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa9c8"/><stop offset="1" stop-color="#2f6f93"/></linearGradient>'+
     '<radialGradient id="'+g+'sun"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#ffd166" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>'+
     '<linearGradient id="'+g+'st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9cfa6"/><stop offset="1" stop-color="#c79f6f"/></linearGradient></defs>';
  s+='<rect width="800" height="440" fill="url(#'+g+'sky)"/>';
  s+='<circle class="a-pulse" cx="610" cy="120" r="90" fill="url(#'+g+'sun)"/><circle cx="610" cy="120" r="34" fill="#fff0b0"/>';
  // mây
  s+='<g class="a-drift" fill="#fff" opacity=".8"><ellipse cx="160" cy="70" rx="60" ry="14"/><ellipse cx="200" cy="60" rx="40" ry="14"/><ellipse cx="470" cy="50" rx="50" ry="11"/></g>';
  // chim
  s+='<g class="a-fly" fill="none" stroke="#5b4636" stroke-width="2.5" stroke-linecap="round"><path d="M300 90q8-8 16 0q8-8 16 0"/><path d="M340 70q6-6 12 0q6-6 12 0"/><path d="M380 100q5-5 10 0q5-5 10 0"/></g>';
  // bờ xa
  s+='<path d="M0 230 L0 205 Q40 200 60 205 L70 190 L80 205 Q140 198 200 206 L215 186 L230 206 Q330 198 420 210 L800 214 L800 236Z" fill="#c9a98a" opacity=".7"/>';
  // đền trái (shikhara)
  function shikhara(x,y,w,h,c1,c2,flag){var t="";var top=y-h;
    t+='<rect x="'+(x-w*.62)+'" y="'+(y-8)+'" width="'+(w*1.24)+'" height="14" fill="'+c2+'"/>';
    t+='<path d="M'+(x-w/2)+' '+y+' C'+(x-w/2)+' '+(y-h*.55)+' '+(x-w*.22)+' '+(top+h*.12)+' '+x+' '+top+' C'+(x+w*.22)+' '+(top+h*.12)+' '+(x+w/2)+' '+(y-h*.55)+' '+(x+w/2)+' '+y+'Z" fill="'+c1+'"/>';
    for(var i=1;i<7;i++){var yy=y-h*i/7.5;var ww=w/2*Math.pow(1-i/8,.75);t+='<path d="M'+(x-ww)+' '+yy+' Q'+x+' '+(yy+5)+' '+(x+ww)+' '+yy+'" stroke="'+c2+'" stroke-width="2.4" fill="none"/>'}
    t+='<path d="M'+x+' '+top+' v'+(-h*.08)+'" stroke="'+c2+'" stroke-width="3"/><circle cx="'+x+'" cy="'+(top-h*.09)+'" r="5" fill="#f2b632"/>';
    t+='<path d="M'+(x-w*.18)+' '+y+' v-'+(h*.18)+' a'+(w*.18)+' '+(w*.18)+' 0 0 1 '+(w*.36)+' 0 v'+(h*.18)+'z" fill="#5a2f22"/>';
    if(flag)t+='<line x1="'+x+'" y1="'+(top-h*.1)+'" x2="'+x+'" y2="'+(top-h*.32)+'" stroke="#5a2f22" stroke-width="2"/><path class="a-flag" d="M'+x+' '+(top-h*.32)+' l26 6 -26 8z" fill="#ff7a1a"/>';
    return t}
  s+=shikhara(70,250,70,150,"#e8d8c4","#b98a6a",true)+shikhara(150,250,50,110,"#f1c9a8","#c0704e",false)+shikhara(240,255,62,170,"#d7c4b0","#8c6650",true);
  // tháp nhỏ có mái tròn (chhatri)
  s+='<g fill="#efe2cf" stroke="#b08a6a" stroke-width="2"><rect x="300" y="200" width="44" height="56"/><path d="M296 202 q26-34 52 0z"/></g><rect x="312" y="216" width="8" height="40" fill="#8c6650"/><rect x="326" y="216" width="8" height="40" fill="#8c6650"/>';
  // bậc thềm (ghat)
  for(var i=0;i<7;i++){s+='<rect x="0" y="'+(252+i*11)+'" width="'+(420-i*18)+'" height="11" fill="url(#'+g+'st)" stroke="#b48b5c" stroke-width=".8"/>'}
  // sông
  s+='<path d="M0 330 Q200 300 420 300 L800 300 L800 440 L0 440Z" fill="url(#'+g+'w)"/>';
  s+='<g class="a-ripple" stroke="#cfe9f5" stroke-width="2.2" fill="none" opacity=".75">';
  for(var j=0;j<10;j++){var yy=320+j*12,xx=(j*97)%700;s+='<path d="M'+xx+' '+yy+' q15 -5 30 0 t30 0 t30 0"/>'}
  s+='</g>';
  // đám đông trên bậc
  var cols=["#e63946","#ff9f1c","#ffbf69","#2ec4b6","#f15bb5","#9b5de5","#00bbf9","#fee440","#ff595e","#8ac926","#ffffff"];
  for(var k=0;k<70;k++){var px=8+r()*400,row=Math.floor(r()*6),py=262+row*11;if(px>420-row*18-8)continue;var c=cols[Math.floor(r()*cols.length)];
    s+='<g><path d="M'+(px-5)+' '+(py+10)+' q5-14 10 0z" fill="'+c+'"/><circle cx="'+px+'" cy="'+(py-1)+'" r="3.6" fill="#6b4226"/></g>'}
  // người tắm dưới nước + vòng sóng
  for(var m=0;m<16;m++){var wx=60+r()*560,wy=322+r()*70,c2=cols[Math.floor(r()*cols.length)],sz=4+((wy-320)/70)*3;
    s+='<ellipse class="a-ring" cx="'+wx+'" cy="'+(wy+sz*1.6)+'" rx="'+(sz*2.6)+'" ry="'+(sz*.7)+'" fill="none" stroke="#e6f6ff" stroke-width="1.5"/>'+
       '<path d="M'+(wx-sz)+' '+(wy+sz*1.6)+' q'+sz+' -'+(sz*2.6)+' '+(sz*2)+' 0z" fill="'+c2+'"/><circle cx="'+wx+'" cy="'+(wy-sz*.3)+'" r="'+(sz*.8)+'" fill="#6b4226"/>'}
  // đèn hoa đăng
  for(var n=0;n<9;n++){var lx=430+r()*340,ly=350+r()*70;s+='<g><path d="M'+(lx-9)+' '+ly+' q9 8 18 0z" fill="#c0703a"/><path class="a-flame" d="M'+lx+' '+(ly-2)+' q-4-6 0-12 q4 6 0 12z" fill="#ffcf3f"/><circle cx="'+lx+'" cy="'+(ly-6)+'" r="10" fill="#ffd166" opacity=".18"/></g>'}
  // vòng hoa cúc vạn thọ
  s+='<g fill="#ff9f1c">';for(var q=0;q<14;q++){s+='<circle cx="'+(470+q*14)+'" cy="'+(322+Math.sin(q/2)*5)+'" r="5"/>'}s+='</g>';
  // Bông ngồi trên lá sen
  s+='<g class="a-bob"><ellipse cx="690" cy="380" rx="52" ry="14" fill="#3c9d5d"/><path d="M690 380 L740 372" stroke="#2d7a47" stroke-width="2"/>'+bong(690,350,.62)+'<path d="M650 372 q-6-20 6-26 q6 12-6 26z" fill="#f7a8c8"/></g>';
  return wrap("0 0 800 440","Tranh vẽ lễ hội tắm sông Hằng",s);
}

/* ---------- 2. Tháp đẳng cấp Vác-na ---------- */
function pyramid(){
  var g=U("py"),s="";
  var L=[["Bra-man","Tăng lữ – Quý tộc","#fff1cf","#e9c98e","book"],["Ksa-tri-a","Vương công – Vũ sĩ","#ffe1a3","#e0b062","crown"],["Vai-si-a","Nông dân, thợ thủ công, thương nhân","#ffc96b","#d89a3a","rice"],["Su-đra","Người có địa vị thấp kém","#f7a531","#c47a17","basket"]];
  s+='<defs><radialGradient id="'+g+'bg" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#fff8e6"/><stop offset="1" stop-color="#fbe7c2"/></radialGradient></defs><rect width="720" height="540" rx="20" fill="url(#'+g+'bg)"/>';
  // tia nắng
  s+='<g class="a-spin-slow" style="transform-origin:330px 40px" opacity=".25">';for(var i=0;i<18;i++){s+='<path d="M330 40 L'+(330+520*Math.cos(i/18*Math.PI*2))+' '+(40+520*Math.sin(i/18*Math.PI*2))+' L'+(330+520*Math.cos((i+.4)/18*Math.PI*2))+' '+(40+520*Math.sin((i+.4)/18*Math.PI*2))+'z" fill="#f6c86a"/>'}s+='</g>';
  var top=40,base=500,cx=330,half=290,dx=70; // mặt phải lệch
  for(var k=0;k<4;k++){var y0=top+(base-top)*k/4,y1=top+(base-top)*(k+1)/4,w0=half*k/4,w1=half*(k+1)/4;
    s+='<path d="M'+(cx-w0)+' '+y0+' L'+(cx+w0)+' '+y0+' L'+(cx+w1)+' '+(y1-3)+' L'+(cx-w1)+' '+(y1-3)+'Z" fill="'+L[k][2]+'" stroke="#c98a3a" stroke-width="2"/>';
    s+='<path d="M'+(cx+w0)+' '+y0+' L'+(cx+w0+dx*k/4)+' '+(y0-dx*k/4*.35)+' L'+(cx+w1+dx*(k+1)/4)+' '+(y1-3-dx*(k+1)/4*.35)+' L'+(cx+w1)+' '+(y1-3)+'Z" fill="'+L[k][3]+'"/>';
    var ty=(y0+y1)/2;
    s+='<text x="'+cx+'" y="'+(ty+(k===0?14:-2))+'" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="'+(k===0?20:26)+'" fill="#3b2410">'+L[k][0]+'</text>';
    s+='<text x="'+cx+'" y="'+(ty+(k===0?34:22))+'" text-anchor="middle" font-size="'+(k===0?12:k===2?14:16)+'" fill="#4a3320">'+L[k][1]+'</text>';
    s+=icon(L[k][4],cx-w1+ (k===0?-60:40),ty-6);
  }
  // mũi tên quyền lợi
  s+='<g font-family="Baloo 2,sans-serif" font-weight="800" font-size="15"><path d="M640 120 V440" stroke="#c65a3a" stroke-width="6" stroke-linecap="round"/><path d="M628 136 L640 112 L652 136" fill="#c65a3a"/><text x="640" y="100" text-anchor="middle" fill="#c65a3a">nhiều quyền</text><text x="640" y="470" text-anchor="middle" fill="#6d6283">ít quyền</text></g>';
  s+=bong(80,150,.6,"a-bob");
  return wrap("0 0 720 540","Tranh vẽ tháp bốn đẳng cấp Vác-na",s);
  function icon(t,x,y){var o='<g transform="translate('+x+' '+y+')">';
    if(t==="book")o+='<rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fff" stroke="#a0662a" stroke-width="2"/><path d="M0-10v20" stroke="#a0662a" stroke-width="2"/><path d="M-9-4h6M-9 1h6M3-4h6M3 1h6" stroke="#a0662a" stroke-width="1.5"/>';
    if(t==="crown")o+='<path d="M-16 8 L-16-8 L-8 0 L0-12 L8 0 L16-8 L16 8Z" fill="#f2b632" stroke="#9a6a10" stroke-width="2"/><circle cx="0" cy="2" r="3" fill="#d6453d"/>';
    if(t==="rice")o+='<path d="M0 12 C-2 0 -6-6 -12-12 M0 12 C0 0 0-6 0-14 M0 12 C2 0 6-6 12-12" stroke="#7a8b2a" stroke-width="2.5" fill="none"/><g fill="#e8c24a"><ellipse cx="-11" cy="-11" rx="3" ry="5"/><ellipse cx="0" cy="-14" rx="3" ry="5"/><ellipse cx="11" cy="-11" rx="3" ry="5"/></g>';
    if(t==="basket")o+='<path d="M-15-4 H15 L11 12 H-11Z" fill="#a8743c" stroke="#6b4420" stroke-width="2"/><path d="M-12 2H12M-10 7H10" stroke="#6b4420" stroke-width="1.5"/><path d="M-10-4 Q0-18 10-4" stroke="#6b4420" stroke-width="2.5" fill="none"/>';
    return o+'</g>'}
}

/* ---------- 3. Con dấu Ha-ráp-pa ---------- */
function seal(){
  var g=U("se"),s="";
  s+='<defs><linearGradient id="'+g+'f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3ece0"/><stop offset="1" stop-color="#d9ccb6"/></linearGradient>'+
     '<filter id="'+g+'n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .38  0 0 0 0 .28  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>'+
     '<filter id="'+g+'emb"><feOffset dx="3" dy="3" in="SourceAlpha" result="o"/><feGaussianBlur in="o" stdDeviation="1.6" result="b"/><feFlood flood-color="#7d6a4c" flood-opacity=".7"/><feComposite in2="b" operator="in" result="sh"/><feOffset dx="-2" dy="-2" in="SourceAlpha" result="o2"/><feGaussianBlur in="o2" stdDeviation="1" result="b2"/><feFlood flood-color="#fff"/><feComposite in2="b2" operator="in" result="hl"/><feMerge><feMergeNode in="sh"/><feMergeNode in="hl"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
  s+='<rect width="600" height="560" rx="20" fill="#e9dfcf"/>';
  s+='<rect x="40" y="30" width="520" height="500" rx="34" fill="#b9a789"/><rect x="34" y="22" width="520" height="500" rx="34" fill="url(#'+g+'f)"/><rect x="34" y="22" width="520" height="500" rx="34" fill="#000" filter="url(#'+g+'n)"/>';
  var ink='fill="#efe7d9" filter="url(#'+g+'emb)"';
  // kí tự cổ
  s+='<g '+ink+' stroke="#efe7d9" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none">'+
     '<path d="M100 70 V150 M76 95 H124 M84 150 L100 125 L116 150"/>'+
     '<ellipse cx="175" cy="108" rx="26" ry="44"/><path d="M168 98 h14 v20 h-14z" stroke-width="8"/>'+
     '<path d="M232 72 V122 M256 72 V122" stroke-width="13"/>'+
     '<path d="M310 66 L310 150 M290 92 L330 92 M292 122 L310 104 L328 122 M300 66 L320 66"/>'+
     '<path d="M370 70 L420 150 M420 70 L376 140 M376 140 L400 150"/>'+
     '<path d="M470 66 V150 M470 82 H496 M470 108 H496 M470 134 H496"/></g>';
  // con bò một sừng
  s+='<g '+ink+'>'+
     '<path d="M150 330 C150 290 185 262 230 262 C270 262 290 280 330 280 C380 280 430 270 468 290 C500 306 505 350 492 380 L486 440 L470 440 L468 392 C450 400 430 402 410 400 L404 450 L386 450 L386 398 L300 398 L296 452 L278 452 L276 392 C262 388 252 380 248 368 L238 440 L220 440 L222 360 C196 360 170 352 150 330Z"/>'+
     '<path d="M168 306 C150 292 120 290 104 300 C92 308 96 322 112 326 C130 330 150 326 168 324Z"/>'+
     '<path d="M160 294 C152 268 136 250 112 240" stroke="#efe7d9" stroke-width="12" fill="none" stroke-linecap="round"/>'+
     '<path d="M494 300 C520 320 522 380 514 430 L504 470 L522 470" stroke="#efe7d9" stroke-width="9" fill="none" stroke-linecap="round"/>'+
     '<path d="M186 262 l10-24 10 22z"/>'+
     '<path d="M230 290 L300 290 C312 320 304 350 288 362 L232 362 C222 340 222 310 230 290Z" stroke="#d9ccb6" stroke-width="4"/>'+
     '<path d="M182 276 C190 300 192 320 186 340 M196 272 C204 298 206 322 200 344 M210 268 C218 296 220 324 214 348" stroke="#d9ccb6" stroke-width="5" fill="none"/>'+
     // giá đỡ phía trước
     '<path d="M70 360 h56 l-8 50 h-40z"/><path d="M92 410 v90 h12 v-90z"/><path d="M66 340 h64 v20 h-64z"/>'+
     '</g>';
  s+='<g fill="#b9a789" opacity=".7"><circle cx="132" cy="306" r="5"/>';for(var i=0;i<4;i++)for(var j=0;j<3;j++)s+='<rect x="'+(78+i*11)+'" y="'+(368+j*12)+'" width="6" height="7"/>';s+='</g>';
  s+=bong(540,500,.42,"a-peek");
  return wrap("0 0 600 560","Tranh vẽ con dấu cổ ở Ha-ráp-pa: con bò một sừng và các kí tự",s);
}

/* ---------- 4. Đền gạch nung kiểu Si-am Rai ---------- */
function temple(){
  var g=U("te"),r=rng(11),s="";
  s+='<defs><linearGradient id="'+g+'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a5c"/><stop offset=".6" stop-color="#4b5fa6"/><stop offset="1" stop-color="#f0a46b"/></linearGradient>'+
     '<linearGradient id="'+g+'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b25a"/><stop offset="1" stop-color="#c8662a"/></linearGradient>'+
     '<radialGradient id="'+g+'glow" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>'+
     '<pattern id="'+g+'tile" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="none" stroke="#9c4a1c" stroke-width="1.2"/><circle cx="11" cy="8" r="3" fill="#a8521f"/><path d="M7 19 q4-8 8 0" fill="#a8521f"/></pattern></defs>';
  s+='<rect width="800" height="520" fill="url(#'+g+'sky)"/>';
  for(var i=0;i<26;i++){s+='<circle class="a-twinkle" style="animation-delay:'+(r()*3).toFixed(1)+'s" cx="'+(r()*800)+'" cy="'+(r()*200)+'" r="'+(1+r()*1.6)+'" fill="#fff"/>'}
  s+='<ellipse cx="400" cy="470" rx="380" ry="160" fill="url(#'+g+'glow)"/>';
  // cây
  s+='<g fill="#1f3326"><ellipse cx="80" cy="390" rx="80" ry="70"/><ellipse cx="40" cy="420" rx="60" ry="50"/><path d="M690 430 C690 360 700 300 720 260" stroke="#2b2b2b" stroke-width="8" fill="none"/></g>';
  s+='<g stroke="#2b2b2b" stroke-width="3" fill="none"><path d="M720 300 l40-30 M716 330 l-34-26 M724 280 l26-40 M712 350 l50-10"/></g>';
  // thân đền
  function curvedRoof(x,y,w,h){return '<path d="M'+(x-w/2-10)+' '+(y)+' Q'+x+' '+(y-h)+' '+(x+w/2+10)+' '+y+' L'+(x+w/2)+' '+(y+10)+' Q'+x+' '+(y-h+12)+' '+(x-w/2)+' '+(y+10)+'Z" fill="#a8521f"/>'}
  function tower(x,y,w,h){var t='<rect x="'+(x-w/2)+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" fill="url(#'+g+'b)"/><rect x="'+(x-w/2)+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" fill="url(#'+g+'tile)" opacity=".55"/>';
    t+='<path d="M'+(x-w*.22)+' '+y+' v-'+(h*.45)+' a'+(w*.22)+' '+(w*.22)+' 0 0 1 '+(w*.44)+' 0 v'+(h*.45)+'z" fill="#3b1a0e"/>';
    t+=curvedRoof(x,y-h,w,26);
    t+='<path d="M'+(x-w*.4)+' '+(y-h-6)+' C'+(x-w*.4)+' '+(y-h-40)+' '+(x-8)+' '+(y-h-60)+' '+x+' '+(y-h-70)+' C'+(x+8)+' '+(y-h-60)+' '+(x+w*.4)+' '+(y-h-40)+' '+(x+w*.4)+' '+(y-h-6)+'Z" fill="#c96a2c"/>';
    for(var k=1;k<5;k++)t+='<path d="M'+(x-w*.4*(1-k/6))+' '+(y-h-6-k*12)+' Q'+x+' '+(y-h-k*12)+' '+(x+w*.4*(1-k/6))+' '+(y-h-6-k*12)+'" stroke="#8f3f15" stroke-width="2" fill="none"/>';
    t+='<circle cx="'+x+'" cy="'+(y-h-76)+'" r="6" fill="#f2b632"/>';return t}
  s+='<rect x="180" y="300" width="440" height="140" fill="url(#'+g+'b)"/><rect x="180" y="300" width="440" height="140" fill="url(#'+g+'tile)" opacity=".6"/>';
  s+=curvedRoof(400,300,440,50);
  // ba cửa vòm
  [300,400,500].forEach(function(x){s+='<path d="M'+(x-28)+' 440 V372 Q'+x+' 330 '+(x+28)+' 372 V440Z" fill="#2a120a"/><path d="M'+(x-34)+' 440 V370 Q'+x+' 322 '+(x+34)+' 370 V440" stroke="#7a3410" stroke-width="5" fill="none"/>'});
  // bệ
  s+='<rect x="160" y="440" width="480" height="22" fill="#b4612a"/><rect x="140" y="460" width="520" height="18" fill="#8f4a20"/>';
  // năm tháp
  s+=tower(240,300,70,50)+tower(560,300,70,50)+tower(320,270,62,40)+tower(480,270,62,40)+tower(400,250,96,70);
  // đèn
  [150,650].forEach(function(x){s+='<rect x="'+(x-3)+'" y="400" width="6" height="70" fill="#333"/><circle class="a-pulse" cx="'+x+'" cy="398" r="16" fill="#fff4c2" opacity=".85"/>'});
  s+='<rect y="478" width="800" height="42" fill="#3d5a2e"/>';
  s+=bong(700,470,.45,"a-bob");
  return wrap("0 0 800 520","Tranh vẽ ngôi đền gạch nung có năm ngọn tháp, trang trí cảnh sử thi",s);
}

/* ---------- 5. Mười chữ số ---------- */
function digits(){
  var g=U("dg"),s="";var dev=["०","१","२","३","४","५","६","७","८","९"];
  s+='<defs><linearGradient id="'+g+'leaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e2b0"/><stop offset="1" stop-color="#dcc07c"/></linearGradient></defs>';
  s+='<rect width="800" height="380" rx="20" fill="#fbf3e2"/>';
  // lá bối
  s+='<path d="M30 40 Q400 10 770 40 L770 210 Q400 240 30 210Z" fill="url(#'+g+'leaf)" stroke="#b08a3e" stroke-width="3"/>';
  s+='<g stroke="#c9a85c" stroke-width="1">';for(var i=0;i<9;i++)s+='<path d="M40 '+(60+i*18)+' Q400 '+(40+i*18)+' 760 '+(60+i*18)+'" fill="none"/>';s+='</g>';
  s+='<circle cx="60" cy="125" r="8" fill="#8a6a2c"/><circle cx="740" cy="125" r="8" fill="#8a6a2c"/>';
  for(var d=0;d<10;d++){var x=105+d*65;
    s+='<rect x="'+(x-28)+'" y="58" width="56" height="58" rx="10" fill="#fff" stroke="#2f4fa8" stroke-width="2.5"/><text x="'+x+'" y="102" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="36" fill="#2f4fa8">'+d+'</text>';
    s+='<rect x="'+(x-28)+'" y="124" width="56" height="62" rx="10" fill="'+(d===0?"#f29a1f":"#fff8e8")+'" stroke="#a0662a" stroke-width="2.5"/><text x="'+x+'" y="172" text-anchor="middle" font-family="Kohinoor Devanagari,Noto Sans Devanagari,Mangal,serif" font-size="38" fill="'+(d===0?"#fff":"#7a3a12")+'">'+dev[d]+'</text>'}
  s+='<circle class="a-pulse" cx="105" cy="155" r="40" fill="none" stroke="#f29a1f" stroke-width="4" opacity=".7"/>';
  // hành trình
  s+='<g font-family="Baloo 2,sans-serif" font-weight="800" text-anchor="middle">'+
     '<path d="M140 300 C260 250 300 340 400 300 S560 250 660 300" stroke="#c65a3a" stroke-width="4" stroke-dasharray="10 8" fill="none" class="a-dash"/>'+
     '<circle cx="140" cy="300" r="34" fill="#f29a1f"/><text x="140" y="306" fill="#fff" font-size="18">Ấn Độ</text>'+
     '<circle cx="400" cy="300" r="34" fill="#2e9e5b"/><text x="400" y="306" fill="#fff" font-size="18">Ả Rập</text>'+
     '<circle cx="660" cy="300" r="34" fill="#2f4fa8"/><text x="660" y="306" fill="#fff" font-size="17">Châu Âu</text></g>';
  // lạc đà nhỏ + thuyền
  s+='<g transform="translate(265 262)" fill="#a8743c"><path d="M0 20 q6-18 16-8 q6-14 14 0 q8-2 10 6 l4-12 q4-4 6 2 l-2 14 h-6 l0 18 h-4 v-14 h-22 v14 h-4 v-14 q-10 0-12-6z"/></g>';
  s+='<g transform="translate(520 270)"><path d="M0 18 h40 l-6 10 h-28z" fill="#8a5432"/><path d="M20 18 v-26 l14 22z" fill="#fff" stroke="#8a5432" stroke-width="1.5"/></g>';
  s+=bong(150,350,.34,"a-bob");
  return wrap("0 0 800 380","Tranh vẽ mười chữ số Ấn Độ cổ và hành trình sang Ả Rập, châu Âu",s);
}

/* ---------- 6. Đầu trụ cột đá A-sô-ca ---------- */
function asoka(){
  var g=U("as"),s="";
  s+='<defs><linearGradient id="'+g+'st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b98a52"/><stop offset=".45" stop-color="#f3d9a6"/><stop offset="1" stop-color="#a87843"/></linearGradient>'+
     '<radialGradient id="'+g+'bg" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#fff6e0"/><stop offset="1" stop-color="#f1dcb6"/></radialGradient></defs>';
  s+='<rect width="420" height="640" rx="20" fill="url(#'+g+'bg)"/>';
  var st='fill="url(#'+g+'st)" stroke="#8a5c2c" stroke-width="2"';
  // bệ hoa sen úp
  s+='<path d="M120 610 C120 520 150 470 210 460 C270 470 300 520 300 610Z" '+st+'/>';
  for(var i=0;i<9;i++){var x=128+i*20;s+='<path d="M'+x+' 606 C'+(x-4)+' 560 '+(x+4)+' 500 '+(x+10)+' 478 C'+(x+16)+' 500 '+(x+24)+' 560 '+(x+20)+' 606" fill="none" stroke="#8a5c2c" stroke-width="2"/>'}
  s+='<rect x="110" y="604" width="200" height="16" rx="4" '+st+'/>';
  // trống tròn có bánh xe
  s+='<rect x="120" y="390" width="180" height="70" rx="8" '+st+'/><rect x="114" y="384" width="192" height="10" rx="3" '+st+'/><rect x="114" y="456" width="192" height="10" rx="3" '+st+'/>';
  s+='<g class="a-spin" style="transform-origin:210px 425px">'+'<circle cx="210" cy="425" r="26" fill="none" stroke="#6b4420" stroke-width="4"/><circle cx="210" cy="425" r="5" fill="#6b4420"/>';
  for(var k=0;k<24;k++){var a=k/24*Math.PI*2;s+='<line x1="210" y1="425" x2="'+(210+24*Math.cos(a))+'" y2="'+(425+24*Math.sin(a))+'" stroke="#6b4420" stroke-width="1.6"/>'}
  s+='</g>';
  // ngựa và voi nhỏ hai bên
  s+='<g fill="#7a4f25"><path d="M134 440 q4-20 22-20 q8-10 14-2 l-4 6 q4 8-2 16 v10 h-4 v-8 h-14 v8 h-4z"/><path d="M250 444 q0-24 24-24 q16 0 18 16 q-2 10-8 8 v14 h-5 v-10 h-14 v10 h-5z"/></g>';
  // bốn con sư tử (thấy ba)
  function mane(cx,cy,r,n){var t="";for(var i=0;i<n;i++){var a=i/n*Math.PI*2,a1=(i-.5)/n*Math.PI*2,a2=(i+.5)/n*Math.PI*2;
      t+='<path d="M'+(cx+r*.62*Math.cos(a1))+' '+(cy+r*.62*Math.sin(a1))+' Q'+(cx+r*1.15*Math.cos(a))+' '+(cy+r*1.15*Math.sin(a))+' '+(cx+r*.62*Math.cos(a2))+' '+(cy+r*.62*Math.sin(a2))+'Z" '+st+'/>'}
    for(var j=0;j<n;j++){var b=j/n*Math.PI*2;t+='<path d="M'+(cx+r*.62*Math.cos(b))+' '+(cy+r*.62*Math.sin(b))+' L'+(cx+r*.92*Math.cos(b))+' '+(cy+r*.92*Math.sin(b))+'" stroke="#8a5c2c" stroke-width="1.2"/>'}
    return t}
  function chest(cx,top,bot,w){var t="";for(var y=top,row=0;y<bot;y+=14,row++){var n=Math.max(2,Math.round(w/14));for(var i=0;i<n;i++){var x=cx-w/2+i*w/n+(row%2?w/n/2:0);if(x>cx+w/2-4)continue;t+='<path d="M'+(x)+' '+y+' q'+(w/n/2)+' 18 '+(w/n)+' 0" '+st+'/>'}}return t}
  function sideLion(cx,dir){var t='<g transform="translate('+cx+' 0) scale('+dir+' 1) translate('+(-cx)+' 0)">';
    t+='<path d="M'+(cx-30)+' 384 C'+(cx-40)+' 330 '+(cx-30)+' 280 '+(cx-6)+' 250 L'+(cx+30)+' 270 C'+(cx+40)+' 320 '+(cx+36)+' 360 '+(cx+30)+' 384Z" '+st+'/>';
    t+=chest(cx-10,262,330,46);
    t+=mane(cx-18,228,44,16);
    t+='<path d="M'+(cx-30)+' 206 C'+(cx-62)+' 204 '+(cx-80)+' 216 '+(cx-82)+' 232 C'+(cx-82)+' 246 '+(cx-66)+' 252 '+(cx-48)+' 250 L'+(cx-24)+' 254 C'+(cx-8)+' 240 '+(cx-6)+' 216 '+(cx-30)+' 206Z" '+st+'/>';
    t+='<path d="M'+(cx-56)+' 222 q6-4 12 0" stroke="#4a2c10" stroke-width="3" fill="none"/><path d="M'+(cx-84)+' 236 q10 2 18 -2 M'+(cx-80)+' 244 q12 8 26 2" stroke="#4a2c10" stroke-width="2.5" fill="none"/><path d="M'+(cx-80)+' 228 l-6 2 l4 5z" fill="#4a2c10"/>';
    t+='<path d="M'+(cx-24)+' 384 v-44 M'+(cx-8)+' 384 v-40" stroke="#8a5c2c" stroke-width="9" stroke-linecap="round"/>';
    return t+'</g>'}
  function frontLion(cx){var t='<path d="M'+(cx-38)+' 384 C'+(cx-44)+' 330 '+(cx-36)+' 270 '+cx+' 250 C'+(cx+36)+' 270 '+(cx+44)+' 330 '+(cx+38)+' 384Z" '+st+'/>';
    t+=chest(cx,256,340,64);
    t+=mane(cx,212,54,18);
    t+='<ellipse cx="'+cx+'" cy="212" rx="30" ry="33" '+st+'/>';
    t+='<path d="M'+(cx-20)+' 202 q8-6 14 0 M'+(cx+6)+' 202 q8-6 14 0" stroke="#4a2c10" stroke-width="3" fill="none"/>';
    t+='<path d="M'+(cx-10)+' 214 h20 l-10 12z" fill="#6b4420"/><path d="M'+cx+' 226 v6 M'+(cx-16)+' 234 q16 14 32 0" stroke="#4a2c10" stroke-width="2.5" fill="none"/>';
    t+='<path d="M'+(cx-24)+' 222 h-8 M'+(cx-24)+' 228 h-8 M'+(cx+24)+' 222 h8 M'+(cx+24)+' 228 h8" stroke="#6b4420" stroke-width="1.5"/>';
    t+='<path d="M'+(cx-20)+' 384 v-46 M'+(cx+20)+' 384 v-46" stroke="#8a5c2c" stroke-width="12" stroke-linecap="round"/><path d="M'+(cx-28)+' 384 h16 M'+(cx+12)+' 384 h16" stroke="#8a5c2c" stroke-width="6" stroke-linecap="round"/>';
    return t}
  s+=sideLion(150,1)+sideLion(270,-1)+frontLion(210);
  s+=bong(370,600,.34,"a-peek");
  return wrap("0 150 420 490","Tranh vẽ đầu trụ cột đá A-sô-ca với bốn con sư tử và bánh xe",s);
}

/* ---------- 7. Đại bảo tháp San-chi ---------- */
function sanchi(){
  var g=U("sc"),s="";
  s+='<defs><linearGradient id="'+g+'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5fbf"/><stop offset="1" stop-color="#a9d2f5"/></linearGradient>'+
     '<radialGradient id="'+g+'dome" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#d8a77a"/><stop offset="1" stop-color="#8a5a3c"/></radialGradient>'+
     '<linearGradient id="'+g+'sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcae"/><stop offset="1" stop-color="#d9a76a"/></linearGradient>'+
     '<pattern id="'+g+'brick" width="24" height="12" patternUnits="userSpaceOnUse"><path d="M0 12H24M12 0V6M0 6H24M0 6V12M24 6V12" stroke="#6e4630" stroke-width="1" opacity=".5"/></pattern></defs>';
  s+='<rect width="800" height="560" fill="url(#'+g+'sky)"/>';
  s+='<g class="a-drift" fill="#fff" opacity=".7"><path d="M60 110 q60-30 140-6 q40-20 90 4 q-120 16-230 2z"/><path d="M520 70 q50-24 120-4 q40-16 80 6 q-110 12-200-2z"/><path d="M460 170 q80-20 200 0 q-100 14-200 0z" opacity=".6"/></g>';
  // nền đất
  s+='<path d="M0 420 H800 V560 H0Z" fill="#e8c48e"/><path d="M330 560 L370 420 H430 L470 560Z" fill="#cfa36a"/>';
  for(var i=0;i<6;i++)s+='<path d="M'+(340+i*5)+' '+(560-i*24)+' H'+(460-i*5)+'" stroke="#b88a52" stroke-width="2"/>';
  // vòm
  s+='<path d="M150 380 C150 210 270 150 400 150 C530 150 650 210 650 380Z" fill="url(#'+g+'dome)"/><path d="M150 380 C150 210 270 150 400 150 C530 150 650 210 650 380Z" fill="url(#'+g+'brick)"/>';
  // đỉnh: harmika + lọng
  s+='<rect x="372" y="122" width="56" height="30" fill="#c99566" stroke="#6e4630" stroke-width="2"/>';for(var h=0;h<5;h++)s+='<line x1="'+(378+h*11)+'" y1="122" x2="'+(378+h*11)+'" y2="152" stroke="#6e4630" stroke-width="2"/>';
  s+='<line x1="400" y1="122" x2="400" y2="70" stroke="#6e4630" stroke-width="5"/>';[0,1,2].forEach(function(k){s+='<ellipse cx="400" cy="'+(112-k*16)+'" rx="'+(30-k*7)+'" ry="5" fill="#c99566" stroke="#6e4630" stroke-width="2"/>'});
  // lan can tầng trên
  s+='<rect x="190" y="300" width="420" height="10" fill="#e0b783"/>';for(var p=0;p<29;p++)s+='<rect x="'+(192+p*14.5)+'" y="284" width="7" height="18" fill="#e7c494"/>';
  s+='<rect x="190" y="280" width="420" height="6" fill="#e7c494"/>';
  // lan can vòng ngoài (vedika)
  s+='<rect x="90" y="368" width="620" height="60" fill="#e8c088"/>';
  for(var q=0;q<32;q++)s+='<rect x="'+(92+q*19.4)+'" y="364" width="11" height="66" rx="3" fill="#f3d3a0" stroke="#b88a52" stroke-width="1"/>';
  [380,398,414].forEach(function(y){s+='<rect x="90" y="'+y+'" width="620" height="9" rx="4" fill="#f6dcae" stroke="#b88a52" stroke-width="1"/>'});
  s+='<rect x="86" y="358" width="628" height="10" rx="4" fill="#f6dcae" stroke="#b88a52" stroke-width="1"/>';
  // cổng torana
  var col='fill="url(#'+g+'sand)" stroke="#8a5c2c" stroke-width="2"';
  s+='<rect x="338" y="250" width="22" height="200" '+col+'/><rect x="440" y="250" width="22" height="200" '+col+'/>';
  for(var c=0;c<7;c++){s+='<rect x="341" y="'+(262+c*26)+'" width="16" height="20" fill="none" stroke="#8a5c2c" stroke-width="1.4"/><rect x="443" y="'+(262+c*26)+'" width="16" height="20" fill="none" stroke="#8a5c2c" stroke-width="1.4"/>'}
  [0,1,2].forEach(function(k){var y=196+k*30;
    s+='<path d="M300 '+(y+4)+' Q400 '+(y-6)+' 500 '+(y+4)+' L500 '+(y+18)+' Q400 '+(y+8)+' 300 '+(y+18)+'Z" '+col+'/>';
    s+='<circle cx="296" cy="'+(y+11)+'" r="9" '+col+'/><circle cx="504" cy="'+(y+11)+'" r="9" '+col+'/><path d="M292 '+(y+11)+' a4 4 0 1 1 6 3" stroke="#8a5c2c" fill="none" stroke-width="1.6"/><path d="M500 '+(y+11)+' a4 4 0 1 1 6 3" stroke="#8a5c2c" fill="none" stroke-width="1.6"/>';
    for(var f=0;f<5;f++)s+='<circle cx="'+(325+f*37)+'" cy="'+(y+10)+'" r="3" fill="#a8743c"/>'});
  // tượng nhỏ trên đỉnh cổng
  s+='<g fill="#d9b07a" stroke="#8a5c2c" stroke-width="1.5"><path d="M316 196 q0-14 14-14 q14 0 16 10 v6 h-4 v-4 h-20 v4h-4z"/><path d="M454 196 q0-14 14-14 q14 0 16 10 v6 h-4 v-4 h-20 v4h-4z"/><circle cx="400" cy="172" r="14" fill="none"/><path d="M400 158v28M386 172h28M390 162l20 20M410 162l-20 20"/></g>';
  s+=bong(560,500,.5,"a-bob");
  return wrap("0 0 800 560","Tranh vẽ đại bảo tháp San-chi với cổng đá chạm khắc",s);
}

/* ---------- 8. Dòng thời gian ---------- */
function timeline(){
  var s="";var X=function(y){return 60+(2500-y)/2500*640};
  s+='<rect width="800" height="310" rx="20" fill="#fff6dc"/>';
  s+='<rect x="40" y="140" width="690" height="22" rx="11" fill="#43a35c"/><path d="M724 128 L768 151 L724 174Z" fill="#43a35c"/>';
  for(var y=2500;y>=500;y-=500){s+='<line x1="'+X(y)+'" y1="140" x2="'+X(y)+'" y2="162" stroke="#fff" stroke-width="3"/><text x="'+(X(y)+5)+'" y="156" font-size="12" font-weight="700" fill="#fff">'+y+' TCN</text>'}
  s+='<text x="'+(X(0)+4)+'" y="156" font-size="13" font-weight="800" fill="#fff">CN</text>';
  var E=[[2500,"Khởi đầu văn minh","sông Ấn","city",-1,"start"],[1500,"Khởi đầu văn minh","sông Hằng","wave",1,"start"],[600,"Mở đầu Vương quốc","Ma-ga-đa","flag",-1,"end"],[321,"Thành lập Vương triều","Mô-ri-a","crown",1,"end"],[185,"Mô-ri-a bị lật đổ,","Ấn Độ bị chia rẽ","broken",-1,"start"]];
  E.forEach(function(e,i){var x=X(e[0]),up=e[4]<0,y0=up?140:162,y1=up?(e[0]===185?24:24):270;
    s+='<line x1="'+x+'" y1="'+y0+'" x2="'+x+'" y2="'+y1+'" stroke="#2b2340" stroke-width="2"/><circle cx="'+x+'" cy="151" r="7" fill="#fff" stroke="#2b2340" stroke-width="3"/>';
    var anc=e[5],tx=x+(anc==="end"?-8:8);
    s+='<g class="a-pop" style="animation-delay:'+(i*.25)+'s"><text x="'+tx+'" y="'+(up?42:256)+'" text-anchor="'+anc+'" font-family="Baloo 2,sans-serif" font-weight="800" font-size="20" fill="#c65a3a">'+e[0]+' TCN</text>';
    s+='<text x="'+tx+'" y="'+(up?64:278)+'" text-anchor="'+anc+'" font-size="13" fill="#2b2340">'+e[1]+'</text><text x="'+tx+'" y="'+(up?80:294)+'" text-anchor="'+anc+'" font-size="13" font-weight="700" fill="#2b2340">'+e[2]+'</text>';
    s+=ic(e[3],x+(anc==="end"?-26:26),up?104:196)+'</g>'});
  return wrap("0 0 800 310","Dòng thời gian Ấn Độ cổ đại từ 2500 TCN đến Công nguyên",s);
  function ic(t,x,y){var o='<g transform="translate('+x+' '+y+')">';
    if(t==="city")o+='<rect x="-16" y="-8" width="14" height="18" fill="#c8662a"/><rect x="0" y="-14" width="16" height="24" fill="#e08a4a"/><path d="M-18-8h18M-2-14h20" stroke="#7a3410" stroke-width="2"/>';
    if(t==="wave")o+='<path d="M-18 0q6-8 12 0t12 0t12 0M-18 8q6-8 12 0t12 0t12 0" stroke="#3f8fd4" stroke-width="3" fill="none"/>';
    if(t==="flag")o+='<line x1="-8" y1="-16" x2="-8" y2="14" stroke="#5b3a29" stroke-width="3"/><path class="a-flag" d="M-8-16 l24 6 -24 8z" fill="#f29a1f"/>';
    if(t==="crown")o+='<path d="M-16 8 L-16-8 L-8 0 L0-12 L8 0 L16-8 L16 8Z" fill="#f2b632" stroke="#9a6a10" stroke-width="2"/>';
    if(t==="broken")o+='<path d="M-16 8 L-16-8 L-8 0 L-2-10 L1 8Z" fill="#c9b27a" stroke="#7a6a40" stroke-width="2"/><path d="M4 10 L6-8 L10 0 L18-6 L18 10Z" fill="#c9b27a" stroke="#7a6a40" stroke-width="2" transform="rotate(14 10 2)"/>';
    return o+'</g>'}
}

/* ---------- 9. Báo Người cùng khổ ---------- */
function paria(){
  var s='<rect width="420" height="320" rx="14" fill="#efe6d2"/><rect x="24" y="20" width="372" height="282" fill="#fbf7ec" stroke="#b9a989"/>';
  s+='<text x="210" y="70" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="42" fill="#1f1a14">LE PARIA</text>';
  s+='<text x="210" y="94" text-anchor="middle" font-size="13" fill="#4a3f30">Người cùng khổ · 1922</text><line x1="40" y1="104" x2="380" y2="104" stroke="#1f1a14" stroke-width="2"/><line x1="40" y1="108" x2="380" y2="108" stroke="#1f1a14"/>';
  s+='<g stroke="#8a8070" stroke-width="3">';for(var c=0;c<3;c++)for(var l=0;l<9;l++)s+='<line x1="'+(44+c*114)+'" y1="'+(128+l*16)+'" x2="'+(140+c*114-(l%3)*10)+'" y2="'+(128+l*16)+'"/>';s+='</g>';
  s+='<g transform="translate(250 120)"><rect width="120" height="150" fill="#fff" stroke="#1f1a14" stroke-width="2"/><circle cx="60" cy="50" r="18" fill="none" stroke="#1f1a14" stroke-width="3"/><path d="M30 140 q30-70 60 0 M60 68 v40 M40 90 l20 10 20-10" stroke="#1f1a14" stroke-width="3" fill="none"/><path d="M10 20 l20 14 M110 20 l-20 14" stroke="#1f1a14" stroke-width="3"/></g>';
  return wrap("0 0 420 320","Tranh vẽ tờ báo Le Paria năm 1922",s);
}

/* ---------- 10. Khí hậu hai lưu vực ---------- */
function climate(){
  var g=U("cl"),r=rng(5),s='<defs><linearGradient id="'+g+'d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a3"/><stop offset="1" stop-color="#f5c56f"/></linearGradient><linearGradient id="'+g+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa9b8"/><stop offset="1" stop-color="#cdeac4"/></linearGradient></defs>';
  s+='<rect width="400" height="300" rx="16" fill="url(#'+g+'d)"/><rect x="400" width="400" height="300" rx="16" fill="url(#'+g+'g)"/>';
  // trái: nắng, cồn cát, xương rồng, sông Ấn
  s+='<g class="a-spin-slow" style="transform-origin:120px 80px">';for(var i=0;i<12;i++){var a=i/12*Math.PI*2;s+='<line x1="'+(120+44*Math.cos(a))+'" y1="'+(80+44*Math.sin(a))+'" x2="'+(120+62*Math.cos(a))+'" y2="'+(80+62*Math.sin(a))+'" stroke="#f29a1f" stroke-width="6" stroke-linecap="round"/>'}s+='</g><circle cx="120" cy="80" r="36" fill="#ffb020"/>';
  s+='<path d="M0 220 Q80 170 170 215 T400 205 V300 H0Z" fill="#e9b65f"/><path d="M0 250 Q120 215 240 250 T400 245 V300 H0Z" fill="#d99a42"/>';
  s+='<path d="M260 300 C250 260 300 240 290 200" stroke="#3f8fd4" stroke-width="10" fill="none" stroke-linecap="round"/>';
  s+='<g fill="#5f8f3a"><rect x="320" y="180" width="12" height="50" rx="6"/><rect x="306" y="192" width="8" height="22" rx="4"/><rect x="338" y="186" width="8" height="20" rx="4"/></g>';
  s+='<text x="200" y="150" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="28" fill="#8a3d1e">Lưu vực sông Ấn</text><text x="200" y="176" text-anchor="middle" font-size="16" fill="#3b2410">gần sa mạc · rất ít mưa · khô nóng</text>';
  // phải: mây, mưa, lúa, cây, sông Hằng
  s+='<g fill="#fff"><ellipse cx="520" cy="60" rx="50" ry="22"/><ellipse cx="560" cy="48" rx="40" ry="24"/><ellipse cx="690" cy="70" rx="56" ry="22"/><ellipse cx="730" cy="56" rx="34" ry="20"/></g>';
  s+='<g class="a-rain" stroke="#3f8fd4" stroke-width="3" stroke-linecap="round">';for(var k=0;k<30;k++){var x=430+r()*350,y=90+r()*80;s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x-5)+'" y2="'+(y+12)+'"/>'}s+='</g>';
  s+='<path d="M400 230 Q560 200 800 225 V300 H400Z" fill="#6fbf6a"/><path d="M420 300 C500 260 620 280 780 250" stroke="#3f8fd4" stroke-width="12" fill="none" stroke-linecap="round"/>';
  [440,470,740,770].forEach(function(x){s+='<path d="M'+x+' 240 v-40" stroke="#5b3a29" stroke-width="5"/><circle cx="'+x+'" cy="194" r="18" fill="#2e8a4a"/>'});
  s+='<text x="600" y="150" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="28" fill="#1f5e35">Lưu vực sông Hằng</text><text x="600" y="176" text-anchor="middle" font-size="16" fill="#1f2b20">gió mùa · mưa nhiều · cây cối tươi tốt</text>';
  return wrap("0 0 800 300","So sánh khí hậu lưu vực sông Ấn và sông Hằng",s);
}

/* ---------- 11. Lược đồ (dữ liệu Natural Earth, phạm vi công cộng) ---------- */
var M={"W": 600, "H": 588, "land": "M341.6 509.3L345.4 516.5L346.7 517.2L349.8 522.1L350.3 524.9L352.8 526.3L353.6 531.4L357.7 538.0L360.5 544.4L361.3 551.8L359.5 559.2L357.3 562.6L351.7 566.6L341.8 570.7L338.0 571.2L334.1 570.1L331.2 567.5L327.2 555.3L324.7 530.8L325.3 528.7L325.9 533.7L328.6 521.5L328.4 517.8L331.3 512.2L331.0 505.5L335.0 507.5L336.8 507.3L333.9 504.9L330.4 504.2L328.8 502.5L329.3 501.2L333.9 501.5L341.6 509.3ZM538.4 484.3L541.0 481.6L542.1 485.1L540.4 488.4L538.6 487.9L538.4 484.3ZM-11.8 276.6L-14.3 281.5L-16.9 285.2L-16.9 269.6L-11.4 271.4L-11.8 276.6ZM516.2 278.7L516.8 271.2L518.5 275.5L518.0 277.4L516.2 278.7ZM508.1 269.4L507.1 265.5L508.7 265.0L510.0 265.9L511.0 269.0L513.3 271.8L512.6 277.7L511.7 279.0L507.3 279.4L510.1 274.7L509.6 270.8L508.1 269.4ZM615.4 370.6L612.9 376.4L610.5 379.0L608.6 379.9L606.2 379.8L604.8 378.4L604.2 375.4L603.2 375.3L604.0 379.0L605.5 381.2L600.7 383.1L600.2 384.6L596.0 386.2L594.6 389.7L589.7 394.3L588.2 393.6L589.3 389.5L589.0 387.5L586.1 392.4L582.1 392.5L581.3 385.9L579.7 389.8L577.4 391.0L578.1 380.0L577.4 383.1L573.7 387.5L571.3 389.1L570.0 388.9L570.8 379.9L572.2 377.6L574.2 368.7L575.7 365.5L576.2 360.8L573.5 349.4L569.1 339.8L570.3 339.6L567.4 336.9L567.0 329.7L565.2 332.3L565.7 335.0L565.0 336.7L561.2 334.4L557.6 328.2L559.1 327.7L561.6 330.1L563.2 330.6L565.6 329.0L566.2 326.9L563.5 325.3L561.8 322.3L559.6 320.9L561.2 318.4L559.1 318.5L556.2 316.1L553.5 315.5L551.9 316.1L552.7 318.7L552.5 319.5L551.5 319.4L549.3 315.5L550.9 313.5L549.6 313.5L550.4 310.0L549.9 309.5L547.3 314.1L546.4 313.6L545.8 313.0L547.5 310.7L544.8 306.6L544.6 311.5L537.6 302.5L533.3 295.5L532.5 286.3L529.4 276.5L530.1 274.3L529.0 275.2L524.4 267.8L523.6 264.6L519.1 269.0L514.6 269.8L509.7 262.0L508.8 251.8L508.0 254.9L503.1 254.3L505.2 255.9L507.4 256.2L508.6 257.7L508.6 260.1L506.5 261.5L507.9 264.2L506.4 264.6L505.9 267.0L509.0 274.1L508.6 275.9L504.6 279.7L502.5 283.7L501.3 283.9L499.8 282.7L500.1 280.3L502.1 277.8L497.8 280.2L497.2 278.5L496.8 275.0L498.3 272.2L496.6 273.6L495.4 280.9L491.3 284.8L489.9 275.6L490.2 282.2L487.7 285.7L485.6 285.6L483.3 282.9L482.6 278.9L482.2 281.7L480.8 281.7L482.0 283.6L482.6 286.9L480.1 286.9L479.3 285.2L477.4 288.1L476.5 285.4L477.3 280.5L475.6 278.4L474.4 283.6L474.7 286.8L472.3 287.6L469.6 285.0L469.1 287.4L466.9 287.2L465.7 286.1L468.1 278.1L464.7 275.8L463.8 273.8L464.1 276.0L467.5 278.4L463.9 283.8L459.4 286.9L449.6 289.6L445.5 294.4L445.2 296.8L447.5 304.1L443.9 309.2L443.7 311.1L439.4 313.7L437.4 316.7L435.1 315.9L436.3 317.0L434.6 318.7L423.8 322.4L422.5 322.3L423.5 321.3L423.5 319.2L422.6 318.9L418.3 321.2L417.1 324.2L420.4 322.6L421.5 323.6L417.9 325.7L410.2 332.7L408.9 335.6L398.9 347.7L391.3 351.8L383.6 360.1L369.5 369.4L368.1 372.3L369.5 375.1L367.8 379.1L359.4 383.3L353.3 382.6L351.3 383.1L348.7 389.9L347.0 391.4L346.1 393.6L343.5 393.5L342.8 391.6L340.5 391.1L336.1 393.0L334.5 394.5L331.3 401.5L330.5 406.0L332.6 416.8L331.5 421.6L334.8 434.8L332.2 430.6L330.6 432.6L335.4 437.0L333.4 449.2L332.0 453.5L327.2 461.9L325.4 469.3L326.1 471.7L324.4 474.1L326.2 473.6L327.0 476.2L326.8 492.0L321.7 491.9L318.0 493.2L317.0 494.7L317.0 497.2L312.6 503.6L311.3 507.8L313.0 509.9L317.3 510.8L319.6 512.5L312.3 511.1L302.9 514.1L299.0 517.9L297.9 524.8L296.8 527.1L287.6 532.6L284.0 531.4L278.3 526.7L271.3 517.7L267.5 507.8L266.1 499.2L267.8 501.0L268.3 506.2L269.7 506.3L267.8 499.3L265.3 496.3L265.4 494.2L260.7 483.7L257.3 473.2L253.9 467.0L248.4 460.6L244.1 451.4L241.2 442.1L239.5 431.5L236.6 424.6L234.6 416.5L227.3 406.0L226.2 401.8L224.8 400.2L227.0 400.2L224.3 397.0L225.3 395.4L223.7 395.4L222.8 394.5L219.3 388.3L217.0 380.9L213.9 359.9L211.2 351.3L209.2 341.4L211.4 334.5L210.8 332.1L208.5 335.4L207.9 333.5L208.1 329.5L211.1 329.9L207.7 328.3L207.2 326.8L207.9 325.5L206.6 324.5L205.7 319.9L209.5 304.6L208.1 296.6L206.1 295.5L204.9 292.0L206.8 290.2L204.7 290.4L208.1 287.5L213.2 285.1L208.6 286.3L203.5 286.1L204.4 282.8L206.2 281.1L203.2 281.0L203.7 277.7L208.0 276.4L204.3 275.6L197.5 275.7L199.5 277.2L199.0 279.0L195.0 283.8L197.9 285.5L198.7 286.7L198.7 289.1L194.6 295.9L177.9 303.4L172.7 303.4L168.8 301.6L162.7 297.0L156.3 289.6L146.9 280.8L143.2 275.4L143.4 273.6L144.5 272.7L148.3 275.4L152.9 273.2L154.7 273.3L156.0 272.2L157.5 272.4L160.7 270.7L163.6 270.2L168.0 263.0L169.2 262.5L168.8 260.9L166.3 263.6L162.6 263.5L154.9 266.9L147.6 265.2L140.6 261.5L137.6 259.1L133.8 252.2L139.9 247.1L130.7 251.7L129.5 247.0L128.7 248.9L127.4 247.1L125.9 247.5L124.4 246.2L123.7 247.5L121.2 247.8L120.8 245.9L119.4 246.5L115.1 241.2L112.8 230.7L104.8 228.8L104.8 222.2L100.2 215.9L96.7 215.6L95.2 217.4L99.0 217.1L100.9 218.2L96.9 217.9L87.5 219.9L82.9 219.5L72.3 220.7L70.3 223.0L61.7 220.3L60.2 219.0L58.1 220.1L54.4 219.3L51.7 219.9L50.6 220.9L50.6 222.5L36.6 221.5L30.7 223.9L28.7 222.2L26.9 223.5L23.8 223.9L17.5 222.8L15.4 224.4L2.8 221.2L1.5 218.8L0.2 218.4L-1.7 220.7L-14.9 219.0L-16.9 218.0L-16.9 -18.1L616.9 -18.1L616.9 366.0L614.4 363.9L615.4 365.6L614.4 367.5L615.4 370.6ZM605.0 606.5L591.5 592.7L586.6 583.2L587.3 580.9L586.9 578.2L589.8 577.0L595.6 577.9L600.5 582.0L604.2 583.5L610.4 584.4L614.2 583.4L616.9 583.7L616.9 606.5L605.0 606.5ZM563.2 547.9L565.0 552.6L563.3 556.7L561.3 552.2L560.4 551.9L560.4 549.7L563.2 547.9ZM541.4 463.9L542.7 462.6L543.8 458.2L545.7 457.6L544.5 455.2L544.6 451.8L544.9 447.5L546.4 443.5L546.9 437.1L548.0 434.7L550.3 433.7L550.6 436.3L549.6 437.5L550.4 439.5L547.4 444.6L548.7 446.3L549.1 451.9L548.2 453.4L547.0 453.8L547.3 457.5L545.0 461.8L545.9 463.9L544.2 470.5L542.1 466.7L541.4 463.9ZM576.4 385.5L575.8 388.9L573.2 392.0L572.8 389.3L576.4 385.5ZM561.9 337.4L560.7 340.8L557.5 337.3L561.9 337.4ZM564.5 328.9L562.1 329.0L561.7 327.4L560.2 326.0L561.4 324.8L564.1 326.2L565.3 327.2L564.5 328.9Z", "rivers": {"son": ["M364.2 267.8L364.1 265.6L364.9 263.7L362.6 261.3L358.0 260.0L356.8 258.4L354.6 257.2L354.3 255.3L351.5 254.2L351.3 252.3L350.5 251.9L350.3 249.5L349.4 247.9L350.7 247.2L349.2 246.4L348.2 244.9L347.5 244.9L346.4 242.8L348.7 241.9L350.0 242.2L350.6 241.3L352.3 240.8L357.2 237.1L366.5 234.9L367.2 234.3L368.6 234.8L369.3 234.2L372.7 234.8L375.9 233.5L378.4 233.3L381.3 235.7L384.5 235.9L387.7 235.0L393.0 235.2L393.9 234.6L396.1 234.5L397.2 232.1L398.8 229.9L400.3 229.3L402.3 225.7L404.4 224.8L405.6 222.8L408.2 221.9L409.4 220.3L410.3 218.5L410.7 214.7L412.0 213.5"], "betwa": ["M284.7 258.2L287.0 260.3L289.3 260.0L291.3 254.6L293.4 251.0L293.2 247.8L296.2 243.7L296.4 240.9L297.3 238.5L300.4 235.9L299.6 235.0L300.3 233.5L300.2 231.9L298.6 228.5L301.3 226.3L301.7 224.5L304.9 222.9L308.2 217.2L311.1 216.0L311.0 215.4L313.4 213.1L314.4 211.4L316.4 211.9L317.5 211.5L317.5 212.0L318.2 212.2L319.6 211.6L320.2 211.9L320.9 210.8L321.8 211.4L322.2 210.6L321.3 210.4L322.8 210.0L323.1 209.4L325.2 209.8L326.0 210.5L326.3 209.8L328.0 210.4L328.9 209.8L329.5 210.3L330.4 210.0L331.3 209.2L333.1 209.6"], "ravi": ["M275.9 93.6L272.1 94.2L270.1 92.6L269.7 91.5L265.3 91.1L263.1 88.3L260.5 88.5L259.1 90.6L257.6 91.2L256.9 92.2L254.8 92.8L252.8 95.1L250.3 96.8L248.4 97.2L248.0 98.0L245.4 97.9L245.6 98.4L244.3 99.0L242.2 99.1L241.4 100.6L240.0 100.5L237.5 102.7L236.3 105.0L234.0 105.7L231.6 108.7", "M231.7 108.7L229.7 110.6L228.9 110.1L227.9 112.1L227.1 111.8L226.0 113.5L224.6 113.0L220.9 115.5L220.4 114.7L219.4 115.6L218.1 115.5L218.4 115.9L217.2 116.7L217.1 117.5L215.6 117.9L215.2 118.8L213.6 119.4L213.8 120.3L213.0 120.2L210.8 121.9L209.3 121.9L208.5 123.1L207.3 122.8L206.0 125.0L202.8 124.4L202.1 125.0L197.3 125.3L193.0 123.9L191.3 124.9L190.6 124.7"], "gandak": ["M396.6 150.3L395.7 153.6L394.2 154.7L393.2 157.4L390.2 160.1L391.0 161.1L391.3 162.9L389.9 165.7L391.6 168.1L389.5 171.0L390.2 171.9L390.0 172.3L387.7 172.9L388.4 173.4L393.2 173.5L394.2 174.2L397.5 173.6L398.7 174.5L401.7 174.8L402.6 176.3L404.0 176.1L404.1 177.4L401.0 178.1L398.9 180.4L396.1 180.1L395.9 180.5L396.5 180.7L396.1 181.7L394.4 182.2L395.1 183.4L394.5 184.6L397.5 186.9L398.3 188.6L399.6 188.9L400.7 191.5L401.9 192.3L403.1 194.1L404.4 197.2L406.0 197.4L406.5 199.0L408.7 199.8L410.8 202.9L412.0 203.7L412.7 205.7L413.6 206.7L413.2 207.4L414.9 208.5L417.0 211.3L417.2 214.8"], "goda": ["M222.3 316.6L222.9 316.0L227.6 317.1L229.1 316.0L234.7 318.1L235.6 319.0L236.8 318.8L237.8 320.3L241.0 321.1L242.5 322.9L248.1 324.2L248.7 325.0L252.1 326.6L252.5 327.3L253.2 327.0L254.3 327.9L257.3 328.5L258.4 327.7L260.5 327.9L260.6 329.4L262.1 328.7L262.3 329.5L263.8 329.3L265.8 330.2L267.1 330.1L268.1 330.7L267.5 332.9L268.4 332.6L269.4 333.8L271.5 332.9L272.6 333.7L272.6 334.7L274.1 334.6L274.4 335.3L275.2 334.0L277.5 334.0L278.5 333.1L279.9 333.3L280.2 332.7L280.2 333.6L281.1 333.7L281.7 332.8L285.3 332.1L285.4 333.3L286.9 334.7L288.5 335.2L290.9 337.1L293.8 338.1L296.3 337.2L296.6 336.5L299.4 334.9L300.5 335.3L300.8 336.2L302.4 335.1L304.9 335.9L305.4 335.2L306.7 335.1L307.2 334.3L308.9 334.8L309.9 333.9L311.3 334.3L311.5 333.7L312.9 333.4L313.9 334.1L315.7 337.1L317.6 338.3L319.9 337.6L324.3 340.7L326.4 340.0L327.1 338.7L326.9 337.1L331.1 340.4L334.6 340.1L335.5 342.3L336.2 342.1L336.2 344.4L337.5 345.4L337.9 347.7L341.4 350.1L342.7 352.6L344.6 354.1L344.3 357.1L344.7 359.5L346.4 359.6L346.8 360.5L348.4 360.1L349.0 360.8L350.8 361.0L351.6 362.3L355.0 362.7L356.9 364.0L356.9 365.0L357.8 365.6L357.5 367.6L359.2 370.6L358.9 373.2L361.1 378.8L360.5 380.6L359.1 381.7L358.4 381.5L358.5 383.6", "M359.3 371.9L360.6 375.0L362.2 376.3L364.6 376.9L369.2 376.5"], "sutlej": ["M274.9 110.3L274.4 110.6L274.4 112.1L273.7 112.0L273.0 112.8L270.3 110.2L269.3 110.0", "M351.5 121.4L349.8 120.4", "M269.3 110.0L268.2 110.4L268.4 111.5L269.4 113.3L271.3 114.6L271.9 116.3L271.1 116.6L271.1 117.6L270.5 118.1L268.7 117.5L263.4 117.8L260.7 117.3L254.2 118.2L251.8 117.9L248.4 116.7L245.6 114.4L242.3 114.8L238.3 116.6L236.9 118.4L235.6 118.6L234.9 119.6L233.6 119.6L230.9 123.7L229.3 124.7L229.1 126.2L225.5 129.3L224.3 129.1L222.5 130.0L221.2 129.9L218.3 131.7L217.0 131.9L217.1 132.5L216.0 133.4L215.2 132.7L215.1 133.5L213.6 134.2L212.2 134.1L210.1 136.1L209.4 135.7L206.7 137.5L205.1 137.7L204.8 138.9L202.4 138.4L200.5 138.7L198.6 141.0L197.7 141.0L196.9 141.9L197.2 143.4L194.1 145.0L189.6 145.9L188.8 145.3L187.6 146.9L185.8 146.5L185.4 147.2L184.9 146.5L184.0 147.3L182.1 146.1L181.2 146.9L180.6 146.3L179.9 146.9L177.8 147.2", "M349.8 120.4L349.0 119.1L345.7 118.1L342.3 115.4L340.2 115.5L338.1 116.8L336.2 116.4L329.8 112.4L329.6 111.5L327.6 109.1L321.6 108.4L318.7 106.2L316.8 105.5L314.7 105.1L313.2 105.3L312.5 105.9L311.8 105.7L310.0 103.1L308.8 103.0L307.9 102.3L303.5 105.4L303.3 106.8L300.7 106.8L300.2 108.2L299.0 108.4L295.2 107.3L292.9 107.5L290.8 108.5L289.5 109.6L289.5 110.4L288.3 110.6L288.0 111.3L285.1 111.2L284.1 112.7L281.6 113.3L276.9 111.0L276.9 110.2L274.9 110.3", "M352.8 122.1L351.4 121.4"], "mahanadi": ["M394.8 289.3L391.5 285.6L389.6 285.3L388.2 287.0L386.9 286.2L385.3 286.1", "M394.8 289.3L396.1 289.8L396.8 290.9L395.5 293.1L395.6 295.0L394.3 297.7L394.4 300.0L396.6 301.7L398.0 302.1L400.7 300.7L402.1 300.9L403.3 303.1L406.4 303.7L409.1 305.4L410.4 307.4L412.3 307.4L416.9 310.0L418.0 309.6L419.9 310.4L422.6 310.0L425.0 308.5L426.3 308.9L427.1 308.3L428.7 308.7L430.3 310.2L431.2 310.2L432.1 312.1L433.4 313.0L433.7 314.2", "M340.1 306.0L340.3 303.2L342.3 302.6L344.7 298.6L347.0 297.5L348.0 297.7L348.8 297.0L350.4 296.9L350.5 294.6L352.6 291.1L352.5 289.9L353.7 287.6L356.5 287.1L356.8 287.9L358.1 288.1L357.8 286.7L358.6 286.0L358.3 285.0L361.3 284.6L364.1 282.6L365.2 283.3L366.3 283.3L366.7 284.7L368.9 285.7L372.3 285.1L374.8 285.7L377.0 285.4L377.8 286.0L380.6 285.4L385.3 286.1"], "krishna": ["M312.6 385.1L316.2 384.9L316.6 383.2L316.3 380.3L317.2 378.9L318.0 378.7", "M224.7 353.2L227.0 354.6L228.8 357.3L229.1 358.7L230.5 360.0L230.6 361.3L229.7 362.6L230.0 364.0L231.7 366.0L231.6 368.3L234.4 369.3L234.6 370.6L235.7 370.4L235.7 371.2L237.5 373.3L237.5 374.2L239.9 375.8L238.4 376.6L239.7 377.7L238.8 378.1L239.6 378.9L241.6 378.4L241.8 377.5L243.2 377.1L244.0 377.7L244.8 377.0L246.9 380.0L247.8 379.2L248.2 377.9L249.5 378.5L251.2 378.3L252.7 379.9L252.5 381.5L253.8 380.7L254.7 381.5L255.9 381.2L258.3 382.9L259.4 382.7L261.9 383.7L262.9 384.3L263.3 385.7L266.7 386.4L268.4 384.6L270.0 384.7L271.3 383.1L274.9 381.4L276.3 381.3L276.8 380.5L278.3 380.0L278.7 379.0L279.2 380.0L281.1 380.5L281.7 381.2L291.3 383.3L294.0 385.3L295.0 387.0L298.7 390.2L299.9 389.7L299.9 388.5L300.8 388.8L302.5 387.7L304.2 387.5L305.2 388.2L306.7 387.9L309.1 388.6L310.0 388.0L310.1 386.5L310.9 386.6L312.6 385.1", "M318.0 378.7L319.7 378.5L321.2 377.6L322.0 377.8L325.7 376.1L326.6 376.7L327.6 376.5L328.1 377.8L328.9 377.8L330.8 374.3L331.2 374.4L332.0 377.3L332.8 378.1L336.2 379.0L337.5 378.5L341.1 381.3L341.7 382.8L343.4 384.5L344.5 389.0"], "yamuna": ["M301.5 119.2L299.4 120.9L297.4 121.7L295.1 126.5L294.0 126.0L288.6 128.0L288.8 129.9L288.0 132.0L283.7 135.1L282.6 136.5L281.9 139.3L280.4 142.0L280.6 143.2L279.9 143.8L280.0 144.8L280.9 145.1L280.0 146.2L281.4 146.4L281.1 151.8L282.2 153.9L281.8 154.5L282.6 155.4L282.2 157.4L282.6 159.4", "M282.6 159.4L282.6 159.5L282.6 159.4L282.6 159.4", "M282.6 159.4L283.3 161.3L285.2 163.7L285.8 163.5L287.3 164.9L286.8 166.3L288.0 167.6L287.3 168.2L288.0 168.7L287.2 169.2L287.4 170.3L286.8 169.9L286.8 171.1L287.8 172.4L287.7 173.8L288.9 174.8L288.7 175.7L290.5 175.7L290.1 176.4L290.6 178.7L289.9 179.1L290.8 179.4L290.4 180.8L291.5 183.2L292.3 183.0L292.1 184.1L293.4 185.3L293.8 184.6L294.6 185.5L295.0 184.7L295.4 185.6L295.7 185.1L296.1 185.5L296.2 186.8L299.2 186.6L299.4 188.5L301.7 187.8L300.8 188.9L302.7 189.1L304.5 191.4L304.4 190.4L305.2 190.5L305.8 191.4L306.0 190.9L306.6 192.1L308.1 191.6L310.3 193.7L311.7 194.0L311.5 194.4L312.8 194.4L312.4 194.9L314.1 197.4L315.6 197.5L316.1 198.3L317.6 198.7L316.8 199.1L317.1 199.5L316.4 200.4L317.5 200.2L318.2 200.9L320.5 200.3L321.2 201.9L322.1 201.7L321.7 203.0L324.9 204.8L325.7 206.2L327.9 206.5L328.7 205.2L328.9 206.9L330.9 206.9L330.9 208.2L332.9 209.5L334.3 209.5L334.6 210.2L336.5 209.7L338.7 210.6L338.7 211.0L337.3 211.2L337.9 212.0L339.2 212.1L339.2 213.0L341.9 213.9L343.4 213.1L344.0 213.9L345.2 213.9L345.7 215.2L346.9 215.0L346.5 216.0L346.8 216.5L349.6 217.3L349.0 218.8L350.9 220.3L352.3 220.1L353.1 221.2L354.5 221.5L357.6 219.8L359.9 220.3L360.5 218.8L361.7 218.8"], "narmada": ["M356.2 267.0L354.3 266.8L353.4 265.4L349.2 263.4L347.1 262.8L346.5 263.8L344.6 263.4L344.8 262.4L343.8 261.5L343.1 262.6L342.5 262.1L338.4 263.4L338.6 264.2L337.6 265.4L338.2 267.5L337.7 268.4L338.1 269.3L336.5 270.2L335.3 269.2L335.1 267.5L334.4 267.3L334.1 266.2L330.6 266.6L328.4 264.7L328.6 263.6L328.0 262.6L328.6 260.6L326.0 260.1L324.3 260.8L321.4 260.0L320.0 260.7L314.8 261.1L314.1 262.2L312.1 261.6L308.1 261.6L303.8 262.5L300.6 265.0L298.7 264.6L297.8 266.3L295.7 265.7L294.7 266.0L294.5 265.0L293.7 265.5L293.4 264.8L291.7 266.6L284.2 270.5L283.3 269.8L279.7 271.5L277.5 271.7L275.5 272.9L274.9 275.0L271.5 276.5L270.0 275.5L270.0 274.8L269.1 274.5L261.2 277.2L250.8 278.1L244.8 279.2L241.2 279.2L237.8 280.2L237.1 279.7L235.5 279.9L232.4 281.9L229.2 281.7L224.7 283.6L223.1 283.4L220.4 281.0L218.8 280.9L218.2 282.1L217.6 281.9L217.0 282.7L215.8 281.8L215.2 281.9L215.4 283.4L213.6 283.4L214.0 284.7L213.5 285.1"], "chenab": ["M286.2 94.3L280.2 90.5L278.7 90.3L278.1 88.8L276.8 88.0L274.3 87.4L272.3 86.0L269.5 85.7L269.2 84.7L269.8 83.1L269.2 80.6L263.6 75.9L257.8 74.6L257.3 75.4L258.7 77.5L258.6 78.5L255.2 78.9L251.2 78.9L250.0 77.7L247.5 76.5L246.1 78.5L241.7 78.2L241.8 81.4L241.3 83.1L237.3 85.3L233.9 88.5L228.0 92.0L224.6 92.6L224.0 93.4L222.7 93.3L220.1 95.2L218.0 95.5L216.0 98.3L214.9 98.9L213.1 102.6L211.1 103.4L209.9 104.8L205.5 105.6L200.5 108.8L198.6 111.1L198.3 113.7L196.7 114.4", "M196.7 114.4L196.7 116.0L194.1 119.7L192.0 121.8L191.6 123.8L189.5 125.4L188.4 125.4L185.8 127.6L184.3 129.3L184.5 129.7L183.6 130.1L181.3 137.1L180.4 138.0L180.9 139.5L180.4 141.4L177.6 144.3L178.2 146.2L177.5 148.6L176.6 149.1L176.4 149.9L174.6 149.8L174.3 151.0L173.4 151.2L172.4 153.2L171.4 153.2"], "jhelum": ["M238.2 56.5L237.5 56.3L237.2 57.9", "M221.4 75.7L221.6 77.0L222.6 78.1L222.1 78.9", "M237.2 57.9L235.1 58.5L232.7 60.1L228.5 61.6L226.7 61.5L221.9 59.7L219.9 57.5L218.9 57.3L220.0 63.2L221.0 65.0L220.8 66.9L221.4 68.7L220.9 70.0L221.9 71.4L221.8 73.3L220.9 74.5L221.4 75.7", "M251.3 73.4L251.0 72.7L248.3 70.9L246.9 68.7L246.8 67.0L244.8 64.3L243.7 64.0L243.2 62.9L240.3 60.8L238.7 58.8L238.8 57.3L238.2 56.5", "M222.1 78.9L221.7 79.2L222.1 79.6L224.1 80.7L224.3 81.9L221.6 84.3L220.3 86.8L218.3 87.8L210.1 89.7L206.8 91.6L204.7 91.7L200.7 94.3L198.4 99.5L198.9 101.7L198.5 102.9L197.2 105.0L196.7 110.3L196.2 110.8L197.0 113.5L196.7 114.4"], "kaveri": ["M269.3 452.3L270.0 453.3L271.6 453.9", "M290.3 462.2L292.8 463.3L292.7 465.0", "M271.6 453.9L273.1 453.7L275.1 454.4L277.4 457.6L279.1 457.3L279.1 458.3L279.8 458.6L280.9 458.0L282.2 455.9L286.1 456.3L287.2 457.9L290.7 458.1L291.3 458.5L291.2 460.2L290.3 462.2", "M256.2 455.5L257.6 456.5L259.8 455.8L260.6 453.8L261.2 453.6L261.6 451.9L262.9 450.4L264.8 451.1L265.9 452.3L268.6 452.8L268.9 452.1L269.3 452.3", "M292.7 465.0L290.5 472.1L293.3 475.3L293.9 478.0L294.4 478.5L296.3 478.1L297.9 478.6L299.2 480.6L301.9 480.5L307.2 482.1", "M305.9 482.0L308.1 482.9L310.7 483.0", "M310.7 483.0L317.1 480.9L326.9 481.5", "M310.7 483.0L312.0 483.5L313.7 483.1L318.9 483.6L319.9 484.8L321.0 487.7L320.6 490.3L321.6 491.7", "M310.7 483.1L310.7 483.0"], "chambal": ["M253.6 230.9L255.1 229.7L254.7 227.8", "M251.6 240.4L251.0 238.9L252.6 237.8L255.2 234.6L254.9 232.7", "M254.7 227.8L254.8 226.8L257.2 224.8L257.6 223.8L258.7 223.5L260.4 221.4L260.8 221.2L261.7 222.0L262.5 220.3L264.4 219.9L264.1 219.2L265.0 217.3L266.5 216.7L267.2 214.4L266.8 213.5L269.5 211.9L269.9 211.0L271.3 210.9L272.8 209.6L274.5 209.6L277.3 206.4L280.3 204.8L281.0 203.9L282.4 203.8L284.5 201.7L285.9 201.6L286.3 200.7L287.6 200.7L291.0 199.0L292.9 197.8L292.7 197.2L294.1 196.2L297.1 195.8L297.5 193.8L298.3 194.0L298.6 193.3L300.1 193.4L301.3 192.6L305.3 194.5L307.8 193.7L310.3 195.5L312.6 196.0L313.1 197.5L315.8 198.7L315.8 199.5L316.8 199.1", "M254.9 232.7L253.6 230.9", "M256.3 272.0L253.6 269.5L253.0 265.9L253.9 260.8L253.6 258.7L251.7 255.5L251.1 249.9L249.7 248.8L249.8 248.1L251.0 248.0L252.7 246.1L253.7 243.7L253.3 242.3L251.6 240.4"], "brahma": ["M459.0 151.1L459.5 150.9L459.2 149.9L461.0 147.8L464.5 146.7L467.6 147.8L468.7 147.0L471.6 147.9L473.2 147.3L480.2 147.9L482.0 146.9L483.8 147.7L486.4 147.0L489.0 147.6L492.9 147.2L495.4 148.0L498.8 147.2L503.4 147.8L505.8 149.3L511.1 147.5L511.5 148.5L513.6 147.6L514.8 148.2L517.4 147.8L520.6 148.7L530.1 148.3L532.3 149.2L534.6 148.4L538.4 149.6L539.5 149.0L540.4 149.3L541.3 151.0L542.4 151.0L542.4 151.8L543.6 151.3L544.8 152.1L547.1 152.1L549.2 152.9L551.1 151.5L551.8 153.2L554.1 153.8L555.2 153.3L557.3 150.5L563.6 151.1L566.6 149.8L569.2 150.0L572.2 148.3", "M572.2 148.3L576.0 145.2L578.1 145.5L580.0 145.0L581.8 142.8L581.2 142.4L581.7 141.8L581.5 140.9L582.3 140.2L585.2 140.0L584.7 139.2L585.3 137.9L588.1 138.3L588.0 139.2L589.6 139.9L589.7 143.1L590.5 145.5L587.4 148.7L583.1 150.8L581.5 153.5L579.5 155.1L579.3 156.5L579.6 157.1L581.7 157.1L581.9 158.5L584.8 162.2L584.7 164.6L583.0 166.8L583.6 168.8L585.3 169.3L587.4 168.9L588.4 170.4L589.7 171.0L589.8 171.9", "M589.8 171.9L591.1 174.3L590.9 174.8L588.1 176.6L584.8 177.6L584.5 178.5L585.4 177.6L585.5 178.7L581.7 179.7L580.9 181.0L579.1 181.8L579.0 182.5L577.2 183.7L577.5 184.0L576.9 184.4L576.6 185.1L577.4 184.5L577.6 185.0L576.6 185.6L576.4 186.6L575.8 186.1L575.6 188.3L574.7 188.3L573.5 190.0L571.4 191.4L569.5 191.5L568.3 192.8L568.5 191.8L568.1 191.7L562.0 194.9L560.4 195.3L556.7 194.3L555.5 195.2L553.9 194.8L551.3 196.5L547.6 196.4L546.8 197.1L544.4 197.1L542.4 198.8L539.2 198.5L533.7 201.3L533.4 202.7L526.7 205.2L523.9 205.7L517.8 204.3L513.0 205.8L506.9 204.1L505.7 205.1L497.8 208.0L496.0 210.2L494.1 213.8L493.0 220.4L493.6 221.9L492.3 224.9L492.1 227.4L494.7 234.5L494.2 242.2L493.5 245.2L495.0 248.1L497.0 250.3L502.8 254.1", "M494.5 239.4L495.7 240.9L495.7 241.9L496.6 242.0L498.1 243.8L499.5 243.8L500.5 245.2L502.2 245.9L502.8 247.4L502.3 249.3L503.9 248.9L506.5 250.8L506.6 252.0"], "ghaghara": ["M345.2 125.8L346.9 126.0L348.0 127.2L349.8 131.7L352.0 133.0L354.3 132.7L355.6 134.5L359.1 135.1L359.7 136.2L361.0 137.1L361.1 139.3L363.6 140.4L361.0 142.6L359.6 142.8L359.7 144.2L358.5 145.4L359.0 148.2L358.7 148.8L356.9 149.8L356.7 150.6L353.4 153.4L356.1 158.1L355.1 158.4L355.2 157.4L353.7 155.6L350.0 155.6L347.4 154.3L346.3 155.1L347.8 156.4L348.8 156.3L350.0 157.3L349.9 156.6L351.2 159.4L349.8 165.8L349.2 166.3L348.2 165.8L347.6 167.4L348.6 168.9L348.7 170.0L349.6 170.7L349.1 171.5L351.5 173.4L350.7 177.1L351.7 178.0L351.7 180.3L353.2 182.6L353.5 184.5L354.2 185.0L353.8 186.1L354.5 188.7L356.7 189.2L359.0 191.7L359.8 192.0L360.7 193.6L362.9 193.9L365.0 192.8L367.3 193.4L367.2 194.3L369.4 196.0L374.3 197.1L375.3 198.0L377.1 197.7L380.4 199.6L381.6 201.0L385.7 201.8L388.2 203.4L393.4 203.7L395.5 205.9L399.0 206.6L401.6 209.4L403.5 209.3L404.9 210.5L406.2 210.7L408.0 213.0L409.2 212.9"], "bhima": ["M223.0 334.8L224.5 335.8L227.3 339.8L228.1 340.2L228.0 340.7L229.3 341.5L230.5 342.1L232.6 340.9L233.6 342.5L235.1 342.6L236.1 343.5L236.1 343.1L236.7 344.0L239.1 344.7L240.2 343.9L240.3 345.7L241.5 345.9L242.4 346.9L241.6 347.8L242.6 348.4L245.5 348.5L245.2 349.4L246.6 349.1L246.5 350.6L247.6 351.3L245.4 353.4L247.3 353.1L248.2 354.0L247.2 355.1L248.4 355.2L247.8 356.9L249.6 357.3L251.2 358.8L252.6 358.3L252.8 359.2L253.8 359.4L253.6 360.1L254.8 361.1L256.1 361.4L255.6 362.4L256.5 363.4L258.3 364.3L259.8 363.6L260.9 365.2L262.8 364.9L263.2 366.3L264.9 367.6L266.3 368.2L267.8 367.8L268.5 368.4L268.1 369.0L268.4 369.9L269.6 368.6L271.4 367.8L270.6 369.6L273.5 369.9L274.4 368.4L275.6 370.3L277.3 370.3L277.8 373.0L277.1 374.0L281.1 376.1L281.1 377.5L281.6 377.7L282.2 379.9L283.7 381.7"], "tista": ["M474.8 177.5L476.1 179.7L474.0 180.6L473.6 182.8L472.2 185.1L473.8 187.3L472.1 188.9L472.6 191.4L477.3 197.4L477.9 199.9L483.3 205.7L484.5 209.0L487.1 211.3L488.4 211.5L489.9 212.5L490.8 214.1L491.1 216.2L492.9 216.8L493.5 218.5"], "mahi": ["M209.7 275.6L211.1 275.9L211.9 275.0L212.8 271.7L215.4 268.6L215.5 266.5L217.5 265.6L218.5 262.1L220.3 260.7L221.0 259.2L222.8 257.9L224.7 257.6L225.7 256.5L227.0 256.2L229.9 251.3L230.5 248.5L235.8 246.0L236.9 246.7L237.4 248.0L237.1 252.8L238.4 255.1L240.9 257.2L240.6 257.5L241.6 259.8L243.9 259.8L245.2 260.7L245.2 263.9L244.4 265.8L244.6 267.4"], "tapti": ["M298.0 286.0L295.7 286.3L294.5 285.6L292.6 285.5L292.0 284.0L291.2 283.8L283.9 284.1L282.2 285.4L280.0 285.8L277.5 287.5L275.7 287.8L275.0 289.4L273.4 290.5L270.3 290.5L267.8 291.5L262.9 296.2L259.7 297.6L258.1 297.6L252.5 295.6L250.2 296.0L246.2 295.6L242.2 293.6L241.1 292.2L239.7 291.5L235.0 290.7L233.5 289.4L230.4 289.4L226.6 290.4L223.3 293.1L223.0 294.2L217.8 293.6L214.4 294.6L211.2 293.1L209.2 294.6L207.9 294.3L208.0 295.3L206.7 296.0"], "hang": ["M326.9 119.7L326.4 120.9L327.5 123.3L324.8 126.6L323.7 126.7L321.9 125.4L319.2 128.1L318.1 128.6L317.2 130.3L316.1 130.8L312.7 130.2L309.3 131.5L307.5 131.4L305.8 133.2L305.7 134.5L303.6 134.5L302.6 133.4L301.2 133.2L298.4 137.1L299.0 141.1L296.1 142.7L295.6 143.5L297.8 149.3L297.8 150.4L297.1 151.3L297.3 156.9L298.9 159.4L299.1 161.7L300.2 163.1L300.7 166.4L303.6 170.1L306.3 172.2L310.9 173.6L312.4 175.1L315.3 175.3L316.1 177.6L318.3 178.6L319.6 178.4L322.1 180.3L324.5 185.7L326.8 187.5L328.4 187.5L329.7 189.6L329.7 190.6L331.4 192.4L332.0 194.8L333.7 195.8L335.5 199.4L338.5 201.6L339.0 203.9L341.0 206.1L342.3 206.3L343.3 207.7L345.8 206.8L347.0 207.1L347.6 208.2L349.9 209.3L350.3 210.6L353.1 212.3L352.8 213.5L353.2 214.2L355.1 214.9L355.8 215.7L357.1 215.7L358.4 217.3L359.6 217.6L361.8 217.0L361.7 218.8L362.9 220.4L364.1 220.2L365.3 221.3L366.4 220.6L367.0 220.8L366.8 222.9L368.0 222.8L367.2 222.3L368.3 221.3L368.9 222.4L370.1 221.6L371.8 223.2L372.7 223.4L373.4 223.2L373.0 222.4L374.1 222.3L376.5 224.0L377.5 224.2L378.9 222.8L380.4 222.5L380.4 221.1L381.0 220.4L383.2 219.9L383.3 218.9L382.4 218.1L383.4 216.7L385.8 217.7L387.2 217.5L389.2 219.0L389.4 218.3L388.6 216.9L390.7 215.5L392.2 215.3L393.3 216.9L395.5 216.8L399.6 213.0L400.2 212.8L401.5 214.0L403.5 212.4L405.4 213.6L407.3 213.7L409.8 212.7L412.1 213.5L415.1 213.1L416.5 214.7L418.1 215.1L418.9 216.3L420.3 217.0L422.8 215.7L425.1 217.9L426.6 217.1L428.1 217.2L431.5 220.3L435.1 220.3L436.2 221.0L438.0 220.3L440.0 217.6L441.0 217.9L440.8 219.5L441.3 220.8L442.7 221.7L444.2 221.3L446.0 220.0L447.8 221.3L451.1 222.1L453.0 219.5L456.0 219.0L458.0 221.5L460.9 222.0L461.1 224.7L464.0 226.5L463.3 229.1L463.9 230.0L464.1 231.4L466.2 233.5L466.8 235.5L468.0 236.1L470.0 235.6L472.3 238.1L473.5 237.7L476.3 238.4L477.2 239.2L477.5 241.6L478.7 242.2L481.0 241.4L482.3 242.7L483.2 244.8", "M463.7 229.8L463.8 233.2L465.8 235.1L466.1 236.1L466.8 236.3L466.7 237.0L469.1 238.8L468.7 239.2L469.1 239.5L469.1 241.8L468.1 244.4L468.7 244.6L468.1 244.9L468.8 248.5L467.5 249.8L467.3 251.0L468.5 251.5L468.8 251.0L469.3 252.1L470.3 251.5L469.6 252.6L471.0 253.0L470.5 254.6L471.2 255.4L470.5 256.5L470.7 257.6L471.4 258.6L472.5 258.7L472.3 259.9L473.2 260.6L472.7 261.4L473.2 261.6L472.2 262.0L471.7 263.5", "M472.0 238.0L472.5 239.3L473.9 240.2L473.9 240.8L473.4 240.8L473.6 241.8L475.7 242.9L475.5 244.6L478.1 245.1L479.4 246.1L479.5 249.8L478.8 250.2L478.7 251.0L477.7 251.2L477.3 252.3L478.2 253.7L478.8 253.7L478.9 254.7L480.1 253.9L479.8 255.0L480.7 255.3L480.1 255.9L481.5 255.9L481.3 254.9L482.0 255.5L481.6 258.5L482.3 258.7L483.7 261.1L483.0 262.5L483.7 263.1L483.3 263.7L483.9 263.8L484.0 264.4L483.6 264.5L484.3 266.2L484.9 265.9L484.6 266.7L487.0 268.1L486.1 267.8L486.8 269.1L486.6 269.7", "M483.2 244.8L483.2 244.8", "M483.2 244.8L484.4 245.6L487.1 245.7L490.6 247.7L494.4 247.2", "M483.2 244.8L485.9 247.7L486.1 248.9L487.6 250.3L488.8 250.3L490.6 252.8L490.2 253.7L491.0 253.4L491.8 253.9L492.3 255.8L491.8 255.5L491.8 256.1L492.5 257.3L493.0 257.3L492.3 258.2L493.2 258.4L493.4 259.4L494.5 259.4L493.7 260.4L493.2 260.0L493.3 260.5L495.8 263.7L497.6 265.1L498.7 267.0L498.8 271.7", "M500.1 252.0L499.8 253.2L500.5 254.6L499.7 255.4L500.6 255.8L500.9 257.1L500.3 257.0L500.3 257.8L500.8 257.5L501.0 258.2L502.2 258.4L502.2 259.0", "M502.2 259.0L501.8 259.4L501.5 259.3L501.6 258.9L502.2 259.0", "M502.2 259.0L502.8 259.3L502.7 260.3L504.2 260.9L503.5 261.7L504.1 261.8L504.0 262.4L505.1 263.7L504.8 265.3L505.3 266.6", "M471.7 263.5L473.2 263.7L474.2 262.8L475.5 263.6L477.0 263.5L477.9 265.1L479.2 265.6L478.5 267.6L480.7 269.1L480.9 270.0L480.5 270.7L481.2 271.0L481.7 272.4L481.8 275.4L483.0 277.4L482.7 278.2", "M471.7 263.5L470.6 266.5L471.0 268.0L470.6 270.2L469.0 270.6L467.0 272.1L467.1 273.4L466.6 273.7L466.0 276.4", "M471.7 263.5L471.7 263.5", "M486.6 269.7L486.0 269.1L486.0 271.3L486.6 272.2L486.1 272.6L486.0 273.7L487.1 275.5L487.5 278.2L488.2 279.0L487.5 280.2L487.6 281.1", "M486.6 269.7L486.6 269.8", "M489.7 275.3L489.2 274.6L488.9 270.9L487.5 269.7L487.0 270.0L486.6 269.7"], "an": ["M207.6 52.1L207.7 54.1L208.5 54.7L208.8 58.2L208.4 60.3L206.3 61.8", "M206.3 61.8L205.1 63.1L202.3 63.0L198.4 64.5L198.3 67.6L195.8 67.2L194.7 68.0L193.6 71.9L192.3 73.8L189.7 75.0L189.3 76.5L190.2 78.1L189.5 79.5L189.6 80.9L185.0 83.5L184.3 84.9L184.4 86.4L183.0 88.0L183.2 92.1L181.3 96.3L179.6 97.9L175.8 104.8L175.8 105.7L173.9 110.0L173.5 113.2L174.7 118.6L173.2 121.8L174.9 126.0L174.3 129.2L173.6 130.1L174.4 131.8L174.1 133.8L174.7 134.8L174.8 137.6L171.3 143.0L171.5 144.0L172.4 144.7L172.7 146.6L171.5 150.0L171.7 152.8L170.1 153.5L168.4 155.4L166.9 155.4L165.2 157.6L161.3 160.1L161.0 161.2L156.5 162.8L155.8 164.7L153.4 167.5L151.9 168.1L150.8 167.8L150.1 169.2L148.5 168.9L147.9 169.6L146.7 169.8L145.9 171.0L144.3 170.9L143.6 172.5L142.4 172.3L142.8 174.4L141.7 174.7L141.3 175.5L142.9 176.6L142.5 177.2L140.1 178.0L138.2 175.8L137.7 177.2L136.3 177.2L135.4 178.1L134.4 177.8L133.8 178.7L132.7 178.9L131.7 180.0L132.4 181.4L131.8 182.5L132.3 183.3L130.3 183.5L129.2 185.0L130.2 186.2L128.4 186.7L128.7 188.4L126.4 190.6L125.3 190.7L124.7 196.5L125.5 197.8L125.5 199.2L124.9 201.2L125.7 203.3L128.6 205.2L129.1 207.1L130.5 208.2L131.3 209.9L133.4 211.3L132.2 213.0L134.0 214.3L133.2 215.1L133.4 216.4L132.1 217.3L132.0 219.1L132.7 221.2L131.9 222.5L133.0 223.7L131.7 224.0L131.2 226.9L130.1 226.2L129.0 227.4L129.1 228.6L127.5 228.7L127.6 230.1L126.3 232.5L126.9 233.8L126.0 234.9L126.3 236.4L124.1 236.9L124.6 238.1L123.1 238.3L123.8 239.8L122.8 239.5L122.3 241.2L120.9 241.5L121.1 242.5", "M320.1 86.2L317.9 82.8L315.8 81.7L311.9 77.8L311.2 77.7L309.1 78.8L307.8 78.5L303.1 76.4L299.1 73.6L298.3 73.0L298.3 71.2L293.4 67.3L290.0 62.8L288.3 61.3L286.0 61.0L284.3 59.8L283.2 59.9L279.6 58.6L278.7 57.8L276.2 57.4L273.5 55.3L272.1 53.3L267.3 51.3L265.2 48.3L265.6 46.1L260.6 42.3L259.3 39.1L257.7 39.7L255.8 39.6L252.7 36.9L251.2 36.5L250.5 34.7L246.5 34.4L242.9 32.4L240.8 32.1L240.4 30.0L238.8 30.4L239.1 31.5L238.7 31.9L239.2 32.6L238.5 33.3L238.9 35.7L235.0 37.7L230.9 37.9L224.0 35.7L219.8 35.6L218.7 35.1L216.5 35.5L215.5 39.5L216.1 40.1L215.8 40.6L213.3 41.9L210.1 44.6L209.4 44.6L209.0 46.9L211.0 48.4L208.3 49.6L207.6 52.1", "M325.1 91.5L319.9 86.1", "M121.1 242.5L121.0 242.4", "M121.1 242.5L120.7 243.1L118.9 243.3", "M121.9 243.2L121.1 242.5", "M121.9 243.2L122.7 243.4", "M125.5 244.7L126.0 244.5L125.5 243.4L122.8 243.1L123.2 244.3L125.5 244.7", "M125.5 244.7L125.5 244.7", "M127.2 245.6L127.0 244.2L126.0 244.4", "M120.9 245.6L122.2 245.0L121.9 243.2", "M124.4 246.0L125.5 244.7"], "beas": ["M265.4 101.6L263.4 100.4L260.9 100.2", "M282.2 94.9L282.3 96.2L281.5 97.5L280.9 100.7L282.0 102.7L282.3 104.6L277.9 104.8L277.7 103.7L273.5 101.4L272.0 101.3L269.5 103.0L267.4 103.5L265.4 101.6", "M260.9 100.2L257.0 98.7L256.7 97.5L255.0 98.1L254.3 99.4L254.5 103.5L254.0 104.8L248.9 109.4L247.8 111.6L245.1 114.5"], "tunga": ["M260.2 405.7L260.3 405.0L263.0 404.4L264.6 403.2L265.8 403.3L267.4 402.4", "M255.7 430.7L254.5 431.3L254.8 433.2L254.0 434.6", "M267.4 402.4L268.0 401.3L270.5 400.8L273.7 398.5L275.2 398.4L276.2 395.5L280.1 390.7L281.3 389.9L286.1 390.0L290.5 391.2L293.2 391.2L293.9 390.7L297.5 392.3L299.8 389.8", "M255.7 430.7L256.9 429.3L256.9 426.5L256.2 425.3L257.3 424.1L256.7 423.3L257.0 422.8L256.3 422.3L256.7 421.2L256.0 420.9L255.5 418.8L256.6 416.3L257.0 416.7L258.7 415.1L258.6 413.2L257.5 412.9L257.7 412.1L257.0 412.4L257.0 411.4L256.4 410.8L256.8 409.5L256.5 408.5L260.0 406.3L260.2 405.7", "M250.5 439.4L253.2 438.3L253.0 436.9L253.6 436.5L253.5 435.6L254.0 434.6"], "wain": ["M321.7 280.4L321.2 278.9L320.6 278.9L320.4 277.5L321.5 275.8L320.5 274.8L321.1 273.8L321.8 273.7L322.6 274.3L324.4 272.3L326.9 273.7L330.6 273.5L331.2 275.6L330.2 277.7L331.5 281.5L332.4 282.3L332.7 287.1L330.9 288.4L328.3 288.7L328.2 289.8L326.1 291.9L325.3 294.1L324.3 294.5L324.1 295.8L322.8 296.8L323.6 299.2L322.9 300.9L323.6 302.3L328.5 305.1L328.3 306.9L329.0 309.6L328.6 311.2L329.3 312.7L328.2 313.9L329.2 316.0L328.1 317.3L326.5 316.1L325.8 316.7L326.2 318.5L325.3 320.5L326.2 323.9L329.1 327.4L328.4 330.7L328.6 331.9L327.2 333.5L327.3 334.0L328.5 334.0L329.0 336.1L328.9 337.3L328.2 338.1"], "banas": ["M220.4 228.7L229.0 225.2L233.4 225.4L236.5 222.8L239.3 221.8L243.5 221.8L244.1 221.3L245.7 221.7L246.2 220.4L246.1 218.0L248.3 215.8L251.6 210.4L252.8 209.5L254.2 210.3L254.4 208.5L256.2 207.9L256.1 205.6L258.3 204.3L260.8 205.1L262.3 206.2L267.3 204.4L268.3 204.7L271.8 204.3L272.4 204.7L272.3 205.6L273.3 206.3L273.1 208.2L274.5 209.5"]}, "pl": {"harappa": [208.9, 124.4], "mohen": [129.1, 184.1], "pata": [416.5, 215.3], "sanchi": [291.4, 253.8], "mathura": [290.2, 181.2], "tamra": [463.4, 275.2], "kanchi": [324.5, 446.6], "sravasti": [364.2, 180.7], "agra": [295.9, 186.8], "topra": [281.7, 133.4], "bairat": [265.2, 181.9], "maski": [273.1, 390.0], "lampaka": [163.9, 52.5], "an": [177.5, 153.9], "hang": [380.3, 220.0], "hima": [380.3, 143.0], "tha": [177.5, 193.7], "decan": [278.9, 371.1], "arap": [84.5, 398.3], "ben": [473.2, 416.4], "gandhara": [187.6, 63.4], "magadha": [424.2, 233.5], "kalinga": [405.6, 316.8]}};
function map(mode,extra){
  var g=U("mp"),s="",P=M.pl;
  s+='<defs><linearGradient id="'+g+'sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfeaf9"/><stop offset="1" stop-color="#9fd0ef"/></linearGradient>'+
     '<linearGradient id="'+g+'land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3b5"/><stop offset="1" stop-color="#fbedc8"/></linearGradient>'+
     '<pattern id="'+g+'wave" width="40" height="18" patternUnits="userSpaceOnUse"><path d="M0 9 q10-6 20 0 t20 0" stroke="#8cc3e6" stroke-width="1.2" fill="none"/></pattern>'+
     '<pattern id="'+g+'sand" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r="1.1" fill="#c99a4a"/><circle cx="7" cy="8" r="1" fill="#c99a4a"/></pattern>'+
     '<clipPath id="'+g+'clip"><path d="'+M.land+'"/></clipPath></defs>';
  s+='<rect width="'+M.W+'" height="'+M.H+'" fill="url(#'+g+'sea)"/><rect width="'+M.W+'" height="'+M.H+'" fill="url(#'+g+'wave)" opacity=".7"/>';
  s+='<path d="'+M.land+'" fill="none" stroke="#7ab7de" stroke-width="7" opacity=".5"/><path d="'+M.land+'" fill="url(#'+g+'land)" stroke="#b08a52" stroke-width="1.3"/>';
  s+='<g clip-path="url(#'+g+'clip)">';
  // vùng núi phía bắc (tô nâu nhạt)
  s+='<path d="M120 0 H600 V150 C540 168 470 182 420 180 C360 170 320 140 270 112 C230 92 200 80 170 60 C150 50 130 30 120 0Z" fill="#e8c792" opacity=".75"/>';
  // sa mạc Tha
  s+='<path d="M140 165 C170 150 230 160 245 190 C255 220 220 240 185 238 C150 236 125 205 140 165Z" fill="url(#'+g+'sand)" opacity=".9"/>';
  // cao nguyên Đê-can
  s+='<path d="M215 300 C270 285 360 290 400 310 C390 360 350 420 320 450 C290 440 250 420 230 380 C220 350 210 320 215 300Z" fill="#e2bd86" opacity=".55"/>';
  s+='</g>';
  // dãy núi
  var hm=[[222,76],[232,82],[258,96],[285,108],[312,118],[338,128],[364,140],[392,152],[420,160],[448,164],[476,166],[504,166],[532,162],[560,158],[262,66],[300,86],[340,104],[390,128],[440,144],[490,148],[540,142]];
  hm.forEach(function(p,i){var w=i>14?11:14,h=i>14?16:20;s+='<path d="M'+(p[0]-w)+' '+(p[1]+h/2)+' L'+p[0]+' '+(p[1]-h/2)+' L'+(p[0]+w)+' '+(p[1]+h/2)+'Z" fill="#c38f57" stroke="#8a5a32" stroke-width="1.2"/><path d="M'+(p[0]-w*.38)+' '+(p[1]-h*.1)+' L'+p[0]+' '+(p[1]-h/2)+' L'+(p[0]+w*.38)+' '+(p[1]-h*.1)+'Z" fill="#fff"/>'});
  // sông
  var main={an:1,hang:1,brahma:1};
  for(var k in M.rivers){M.rivers[k].forEach(function(d){s+='<path d="'+d+'" fill="none" stroke="'+(main[k]?"#2f86d0":"#64a8dc")+'" stroke-width="'+(main[k]?3.6:1.4)+'" stroke-linecap="round" stroke-linejoin="round"/>'})}
  if(mode!=="blank"){
    var T=function(x,y,t,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||"middle")+'" '+(o.rot?'transform="rotate('+o.rot+' '+x+' '+y+')" ':'')+'font-family="'+(o.serif?"Georgia,Times New Roman,serif":"Be Vietnam Pro,sans-serif")+'" font-size="'+(o.s||13)+'" '+(o.i?'font-style="italic" ':'')+(o.b?'font-weight="700" ':'')+(o.ls?'letter-spacing="'+o.ls+'" ':'')+'fill="'+(o.c||"#2b2340")+'" class="maplabel2">'+t+'</text>'};
    s+=T(372,112,"DÃY HI-MA-LAY-A",{serif:1,b:1,s:19,c:"#8a2a12",rot:24,ls:3});
    s+=T(P.gandhara[0]-30,P.gandhara[1]+6,"GAN-HA-RA",{serif:1,b:1,s:13,c:"#7a3a12",ls:1});
    s+=T(P.magadha[0]+6,P.magadha[1]+8,"MA-GA-ĐA",{serif:1,b:1,s:13,c:"#7a3a12",ls:2});
    s+=T(P.kalinga[0]+8,P.kalinga[1],"KA-LIN-GA",{serif:1,b:1,s:12,c:"#7a3a12",ls:1,rot:-50});
    s+=T(P.decan[0],P.decan[1]-8,"CAO NGUYÊN",{b:1,s:14,c:"#8a2a12"})+T(P.decan[0],P.decan[1]+10,"ĐÊ-CAN",{b:1,s:14,c:"#8a2a12"});
    s+=T(P.tha[0]+20,P.tha[1]+10,"sa mạc Tha",{serif:1,i:1,s:16,c:"#9a4a1a",rot:-35});
    s+=T(P.an[0]-26,P.an[1]-8,"sông Ấn",{serif:1,i:1,s:15,c:"#1f6fb8",rot:-40});
    s+=T(P.hang[0]+34,P.hang[1]-10,"sông Hằng",{serif:1,i:1,s:15,c:"#1f6fb8",rot:8});
    s+=T(P.arap[0],P.arap[1],"BIỂN",{serif:1,i:1,s:20,c:"#2f6fa8",ls:2})+T(P.arap[0],P.arap[1]+24,"A-RÁP",{serif:1,i:1,s:20,c:"#2f6fa8",ls:2});
    s+=T(P.ben[0],P.ben[1],"VỊNH",{serif:1,i:1,s:17,c:"#2f6fa8",ls:3})+T(P.ben[0],P.ben[1]+22,"BEN-GAN",{serif:1,i:1,s:17,c:"#2f6fa8",ls:3});
    var cities=[["harappa","Ha-ráp-pa",1,-10,"start",8],["mohen","Mô-hen-giô Đa-rô",1,14,"middle",0],["mathura","Ma-thu-ra",1,-8,"end",-8],["agra","A-gra",1,14,"start",6],["sravasti","Xa-va-xti",1,-8,"start",6],["pata","Pa-ta-li-pu-tra",1,16,"middle",0],["tamra","Tam-ra-li-pti",1,-8,"end",-6],["kanchi","Can-chi-pu-ram",1,4,"start",8]];
    cities.forEach(function(c){var p=P[c[0]];s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.5" fill="#e0322a" stroke="#fff" stroke-width="1.2"/>'+T(p[0]+c[5],p[1]+c[3],c[1],{s:12,a:c[4]})});
    var pillars=[["lampaka","Lam-pa-ca"],["topra","Top-ra"],["bairat","Bai-rat"],["sanchi","San-chi"],["maski","Ma-xki"]];
    pillars.forEach(function(c){var p=P[c[0]];s+='<rect x="'+(p[0]-4)+'" y="'+(p[1]-4)+'" width="8" height="8" fill="#2c3e9c"/>'+T(p[0]+8,p[1]+4,c[1],{s:12,a:"start"})});
    // chú giải + la bàn
    s+='<g transform="translate(14 '+(M.H-74)+')"><rect width="150" height="60" rx="6" fill="#fffaf0" stroke="#b08a52"/><circle cx="16" cy="20" r="5" fill="#e0322a"/>'+T(28,24,"Thành thị cổ",{s:12,a:"start"})+'<rect x="11" y="36" width="10" height="10" fill="#2c3e9c"/>'+T(28,45,"Cột đá A-sô-ca",{s:12,a:"start"})+'</g>';
  }
  s+='<g transform="translate('+(M.W-40)+' 40)"><circle r="20" fill="#fffaf0" stroke="#b08a52"/><path d="M0-16 L6 0 L0 16 L-6 0Z" fill="#c65a3a"/><path d="M0-16 L6 0 L-6 0Z" fill="#8a2a12"/><text y="-23" text-anchor="middle" font-size="12" font-weight="800" fill="#8a2a12">B</text></g>';
  s+=(extra||"");
  return '<svg class="ill map-ill" viewBox="0 0 '+M.W+' '+M.H+'" role="img" aria-label="Lược đồ Ấn Độ cổ đại (tự vẽ)">'+s+'</svg>';
}
return {cumela:cumela,pyramid:pyramid,seal:seal,temple:temple,digits:digits,asoka:asoka,sanchi:sanchi,timeline:timeline,paria:paria,climate:climate,map:map,M:M};
})();
var LESSON=[
 {t:"Xin chào! Mình là Bông",
  say:"Chào con! Mình là <b>Bông</b>, một hạt sen tròn xoe. Hôm nay mình cùng đi thăm <b>Ấn Độ cổ đại</b> nhé!",
  html:'<p>Học xong bài này, con sẽ:</p><ul><li>Biết <b>điều kiện tự nhiên</b> của lưu vực sông Ấn, sông Hằng giúp hình thành văn minh thế nào.</li><li>Kể được <b>chế độ xã hội</b> của Ấn Độ thời cổ đại.</li><li>Nhận biết <b>thành tựu văn hoá</b> tiêu biểu của Ấn Độ cổ đại.</li></ul><div class="note"><strong>Con có biết?</strong> Lễ hội tắm nước sông Hằng (Cum Mê-la) là một trong những lễ hội tôn giáo cổ và lớn nhất thế giới. Tín đồ Ấn Độ giáo tin nước sông Hằng (sông Mẹ) linh thiêng, tẩy rửa được mọi tội lỗi.</div>',
  fig:"river"},
 {t:"1. Đất nước của những dòng sông",
  say:"Ấn Độ là một <b>bán đảo ở Nam Á</b>, ba mặt giáp biển. Phía bắc có dãy núi khổng lồ <b>Hi-ma-lay-a</b>!",
  html:'<ul><li>Ấn Độ là một <b>bán đảo ở Nam Á</b>. Ba phía là biển, lại nằm trên đường biển nối phương Tây với phương Đông.</li><li>Phía bắc có <b>dãy Hi-ma-lay-a</b> cao ngất, uốn cong như bức tường khổng lồ.</li><li>Đi dần xuống phía nam là hai <b>đồng bằng sông Ấn và sông Hằng</b> rộng lớn, cái nôi của những nền văn minh rất sớm của loài người.</li></ul><div class="note"><strong>Kết nối với Địa lí:</strong> Sông Ấn dài gần <span class="num">3 000 km</span>. Tên tiếng Phạn của sông là Sindhu. Người Ba Tư đọc thành Hindus và gọi cả vùng đất là Hindustan, nghĩa là <b>“xứ các con sông”</b>.</div>',
  fig:"map"},
 {t:"Miền Nam và khí hậu",
  say:"Hai dòng sông lớn mà thời tiết lại khác nhau lắm đấy. Một bên <b>khô nóng</b>, một bên <b>mưa nhiều</b>!",
  html:'<ul><li>Giữa và nam bán đảo là <b>cao nguyên Đê-can</b>: nhiều rừng rậm, núi đá khó đi.</li><li>Người ta sống đông ở <b>cực Nam</b> và <b>dải đồng bằng nhỏ ven biển</b>, nơi dễ sinh sống hơn.</li><li><b>Lưu vực sông Ấn</b>: chịu tác động của sa mạc nên <b>rất ít mưa, khí hậu khô nóng</b>.</li><li><b>Lưu vực sông Hằng</b>: nhờ <b>gió mùa</b> nên <b>mưa nhiều, cây cối tươi tốt</b>.</li></ul>',
  fig:"climate"},
 {t:"2. Xã hội và bốn đẳng cấp",
  say:"Ngày xưa ở Ấn Độ, người ta bị chia thành <b>4 đẳng cấp</b> theo chủng tộc và màu da. Không công bằng chút nào!",
  html:'<ul><li>Khoảng <span class="num">2500 TCN</span>, người bản địa <b>Đra-vi-đa</b> dựng những thành thị đầu tiên bên sông Ấn.</li><li><b>Giữa thiên niên kỉ II TCN</b>, người <b>A-ri-a</b> từ Trung Á kéo vào miền Bắc, đẩy người Đra-vi-đa xuống thành đẳng cấp thấp nhất (<b>Su-đra</b>).</li><li>Xã hội chia thành bốn đẳng cấp theo <b>chủng tộc và màu da</b>. Đó là <b>chế độ đẳng cấp Vác-na</b>.</li></ul><div class="note"><strong>Kết nối với văn hoá:</strong> Tầng lớp thấp kém nhất trong đẳng cấp thứ tư là <b>Pa-ri-a</b> (Pariah, nghĩa là “sự không thừa nhận”). Năm <span class="num">1922</span>, Nguyễn Ái Quốc dùng từ này đặt tên cho tờ báo <i>Le Paria</i> (Người cùng khổ).</div>',
  fig:"pyramid"},
 {t:"3. Chữ viết và văn học",
  say:"Người Ấn Độ biết viết <b>từ rất sớm</b>, chữ cổ nhất được khắc trên những con dấu nhỏ đấy!",
  html:'<ul><li>Chữ viết cổ nhất khắc trên các <b>con dấu</b>, tìm thấy ở lưu vực sông Ấn, có từ hơn <span class="num">2 000 năm TCN</span>.</li><li>Khoảng <b>thế kỉ VII TCN</b>, <b>chữ Phạn (San-xkrit)</b> ra đời. Đây là cơ sở của nhiều loại chữ viết ở Ấn Độ và Đông Nam Á sau này.</li><li>Hai bộ sử thi nổi tiếng: <b>Ma-ha-bha-ra-ta</b> và <b>Ra-ma-y-a-na</b>, ảnh hưởng lớn tới văn học Ấn Độ và Đông Nam Á.</li></ul><div class="note"><strong>Kết nối với văn học:</strong> <i>Ma-ha-bha-ra-ta</i> gồm <span class="num">110 000</span> câu thơ đôi, được coi là “bách khoa toàn thư” về đời sống Ấn Độ cổ đại. <i>Ra-ma-y-a-na</i> dài <span class="num">24 000</span> câu thơ đôi, kể chuyện tình yêu giữa Hoàng tử Ra-ma và Công chúa Si-ta.</div>',
  fig:"seal"},
 {t:"Chữ số và lịch",
  say:"Con dùng chữ số mỗi ngày phải không? <b>Số 0</b> là món quà của người Ấn Độ cổ đại đó!",
  html:'<ul><li>Người Ấn Độ cổ đại đã biết <b>làm lịch</b>.</li><li>Họ là chủ nhân của <span class="num">10</span> chữ số mà ngày nay được dùng rộng rãi trên thế giới, đặc biệt là <b>chữ số 0</b>.</li><li><b>Người Ả Rập</b> học tập chữ số Ấn Độ rồi truyền sang <b>châu Âu</b>.</li></ul>',
  fig:"digits"},
 {t:"Tôn giáo và kiến trúc",
  say:"Ấn Độ là quê hương của những <b>tôn giáo lớn</b>, và có những công trình đá rất đẹp!",
  html:'<ul><li>Ra đời sớm nhất là <b>đạo Bà La Môn</b>. Những thế kỉ đầu Công nguyên, đạo Bà La Môn phát triển thành <b>đạo Hin-đu</b> (Ấn Độ giáo).</li><li>Khoảng <b>thế kỉ VI TCN</b>, <b>Phật giáo</b> hình thành. Người sáng lập là <b>Xít-đác-ta Gô-ta-ma</b> (Thích Ca Mâu Ni).</li><li>Công trình kiến trúc tiêu biểu: <b>cột đá A-sô-ca</b> và <b>đại bảo tháp San-chi</b> (đỉnh cao nghệ thuật Phật giáo Ấn Độ).</li></ul><div class="note"><strong>Kết nối với ngày nay:</strong> Quốc huy Ấn Độ hiện nay có biểu tượng <b>đầu trụ cột đá A-sô-ca</b>, cùng dòng chữ <i>Satyameva Jayate</i> (Chỉ có chân lí đắc thắng).</div>',
  fig:"stupa"},
 {t:"Các vương quốc trên dòng thời gian",
  say:"Nhớ số giỏi thì đây là phần của con! Năm <b>TCN</b> càng lớn thì càng <b>xa xưa</b> nhé.",
  html:'<ul><li><span class="num">2500 TCN</span>: khởi đầu nền văn minh sông Ấn.</li><li><span class="num">1500 TCN</span>: khởi đầu nền văn minh sông Hằng.</li><li><span class="num">600 TCN</span>: mở đầu Vương quốc Ma-ga-đa.</li><li><span class="num">321 TCN</span>: thành lập Vương triều Mô-ri-a.</li><li><span class="num">185 TCN</span>: Vương triều Mô-ri-a bị lật đổ, Ấn Độ bị chia rẽ.</li></ul><div class="note"><strong>Mẹo nhớ:</strong> 2500 → 1500 → 600 → 321 → 185 TCN. Số nhỏ dần nghĩa là càng gần Công nguyên (CN).</div>',
  fig:"timeline"},
 {t:"Ôn lại cùng Bông",
  say:"Giỏi quá! Thử trả lời hai câu <b>Luyện tập</b> trong sách nhé, rồi sang tab <b>Thời gian</b> chơi tiếp!",
  html:'<p><b>1. Sự phân hoá trong xã hội Ấn Độ cổ đại được biểu hiện như thế nào?</b></p><p class="hint">Gợi ý: chế độ đẳng cấp Vác-na với 4 đẳng cấp: Bra-man, Ksa-tri-a, Vai-si-a, Su-đra, phân biệt theo chủng tộc và màu da.</p><p><b>2. Thành tựu văn hoá nào của người Ấn Độ cổ đại vẫn được sử dụng hoặc bảo tồn đến ngày nay?</b></p><p class="hint">Gợi ý: 10 chữ số và số 0; đạo Phật, đạo Hin-đu; sử thi Ra-ma-y-a-na; đại bảo tháp San-chi; đầu trụ cột đá A-sô-ca trên quốc huy Ấn Độ.</p>',
  fig:"done"}
];
var TL=[{y:"2500 TCN",e:"Khởi đầu nền văn minh sông Ấn"},{y:"1500 TCN",e:"Khởi đầu nền văn minh sông Hằng"},{y:"600 TCN",e:"Mở đầu Vương quốc Ma-ga-đa"},{y:"321 TCN",e:"Thành lập Vương triều Mô-ri-a"},{y:"185 TCN",e:"Vương triều Mô-ri-a bị lật đổ, Ấn Độ bị chia rẽ"}];
var ORD=[{w:"khoảng 2500 TCN",e:"Người Đra-vi-đa xây những thành thị đầu tiên bên sông Ấn"},{w:"giữa thiên niên kỉ II TCN",e:"Người A-ri-a từ Trung Á tràn vào miền Bắc Ấn Độ"},{w:"khoảng thế kỉ VII TCN",e:"Chữ Phạn (San-xkrit) ra đời"},{w:"khoảng thế kỉ VI TCN",e:"Phật giáo hình thành"},{w:"321 TCN",e:"Thành lập Vương triều Mô-ri-a"},{w:"những thế kỉ đầu Công nguyên",e:"Đạo Bà La Môn phát triển thành đạo Hin-đu"}];
var CASTE=[{n:"Bra-man",d:"Tăng lữ – Quý tộc",c:"#fde3b0"},{n:"Ksa-tri-a",d:"Vương công – Vũ sĩ",c:"#fbd08a"},{n:"Vai-si-a",d:"Người bình dân: nông dân, thợ thủ công, thương nhân",c:"#f8bb62"},{n:"Su-đra",d:"Những người có địa vị thấp kém",c:"#f29a1f"}];
var CARDS=[
 ["Sông Ấn dài bao nhiêu?","Gần 3 000 km. Tiếng Phạn gọi là Sindhu."],
 ["Hindustan nghĩa là gì?","“Xứ các con sông”, tên người Ba Tư gọi bán đảo Ấn Độ."],
 ["Dãy núi phía bắc Ấn Độ","Dãy Hi-ma-lay-a, một vòng cung khổng lồ."],
 ["Cao nguyên Đê-can","Ở miền Trung và miền Nam, có rừng rậm và núi đá hiểm trở."],
 ["Khí hậu lưu vực sông Ấn","Chịu tác động của sa mạc nên rất ít mưa, khô nóng."],
 ["Khí hậu lưu vực sông Hằng","Nhờ gió mùa nên mưa nhiều, cây cối tươi tốt."],
 ["Người Đra-vi-đa","Người bản địa, khoảng 2500 TCN xây thành thị đầu tiên bên sông Ấn."],
 ["Người A-ri-a","Từ Trung Á tràn vào miền Bắc Ấn Độ giữa thiên niên kỉ II TCN."],
 ["Chế độ Vác-na","Bốn đẳng cấp: Bra-man, Ksa-tri-a, Vai-si-a, Su-đra."],
 ["Pa-ri-a là ai?","Tầng lớp thấp kém nhất trong đẳng cấp thứ tư. Năm 1922 Nguyễn Ái Quốc ra báo Le Paria.","paria"],
 ["Chữ Phạn","Ra đời khoảng thế kỉ VII TCN, là cơ sở của nhiều chữ viết ở Ấn Độ và Đông Nam Á."],
 ["Ma-ha-bha-ra-ta","Sử thi 110 000 câu thơ đôi, “bách khoa toàn thư” về đời sống Ấn Độ cổ đại.","temple"],
 ["Ra-ma-y-a-na","Sử thi 24 000 câu thơ đôi, kể chuyện Hoàng tử Ra-ma và Công chúa Si-ta.","temple"],
 ["Chữ số Ấn Độ","10 chữ số, đặc biệt là số 0. Người Ả Rập học rồi truyền sang châu Âu.","digits"],
 ["Tôn giáo ra đời sớm nhất","Đạo Bà La Môn, đầu Công nguyên phát triển thành đạo Hin-đu."],
 ["Phật giáo","Hình thành khoảng thế kỉ VI TCN, do Xít-đác-ta Gô-ta-ma (Thích Ca Mâu Ni) sáng lập."],
 ["Kiến trúc tiêu biểu","Cột đá A-sô-ca và đại bảo tháp San-chi.","sanchi"],
 ["Quốc huy Ấn Độ ngày nay","Đầu trụ cột đá A-sô-ca và dòng chữ Satyameva Jayate (Chỉ có chân lí đắc thắng).","asoka"]
];
var PLACES=[
 {id:"an",n:"Sông Ấn",x:177.5,y:153.9,r:60,i:"Dài gần 3 000 km. Lưu vực ít mưa, khô nóng. Nơi khởi đầu văn minh khoảng 2500 TCN."},
 {id:"hang",n:"Sông Hằng",x:380.3,y:220.0,r:60,i:"Được gọi là sông Mẹ. Nhờ gió mùa nên mưa nhiều, cây cối tươi tốt.",img:"cumela",cap:"Lễ tắm sông Hằng"},
 {id:"hima",n:"Dãy Hi-ma-lay-a",x:380.3,y:143.0,r:75,i:"Vòng cung núi khổng lồ bao bọc phía bắc Ấn Độ."},
 {id:"tha",n:"Sa mạc Tha",x:177.5,y:193.7,r:55,i:"Sa mạc làm lưu vực sông Ấn rất ít mưa."},
 {id:"decan",n:"Cao nguyên Đê-can",x:278.9,y:371.1,r:75,i:"Miền Trung và miền Nam, có rừng rậm và núi đá hiểm trở."},
 {id:"arap",n:"Biển A-ráp",x:84.5,y:398.3,r:80,i:"Biển ở phía tây bán đảo Ấn Độ."},
 {id:"ben",n:"Vịnh Ben-gan",x:473.2,y:416.4,r:80,i:"Vịnh ở phía đông bán đảo Ấn Độ."},
 {id:"harappa",n:"Ha-ráp-pa",x:208.9,y:124.4,r:40,i:"Thành phố cổ ở lưu vực sông Ấn, nơi tìm thấy con dấu khắc chữ cổ.",img:"seal",cap:"Con dấu ở Ha-ráp-pa"},
 {id:"mohen",n:"Mô-hen-giô Đa-rô",x:129.1,y:184.1,r:40,i:"Thành thị cổ bên sông Ấn."},
 {id:"pata",n:"Pa-ta-li-pu-tra",x:416.5,y:215.3,r:40,i:"Thành thị cổ bên sông Hằng, thuộc vùng Ma-ga-đa."},
 {id:"sanchi",n:"San-chi",x:291.4,y:253.8,r:40,i:"Nơi có đại bảo tháp San-chi và cột đá A-sô-ca.",img:"sanchi",cap:"Đại bảo tháp San-chi"}
];
var QN=[ // đoán số: [câu, đáp án, đơn vị/ghi chú]
 ["Văn minh sông Ấn khởi đầu khoảng năm bao nhiêu TCN?",2500,"TCN"],
 ["Văn minh sông Hằng khởi đầu khoảng năm bao nhiêu TCN?",1500,"TCN"],
 ["Vương quốc Ma-ga-đa mở đầu năm bao nhiêu TCN?",600,"TCN"],
 ["Vương triều Mô-ri-a được thành lập năm bao nhiêu TCN?",321,"TCN"],
 ["Vương triều Mô-ri-a bị lật đổ năm bao nhiêu TCN?",185,"TCN"],
 ["Sông Ấn dài gần bao nhiêu ki-lô-mét?",3000,"km"],
 ["Sử thi Ma-ha-bha-ra-ta gồm bao nhiêu câu thơ đôi?",110000,"câu"],
 ["Sử thi Ra-ma-y-a-na dài bao nhiêu câu thơ đôi?",24000,"câu"],
 ["Người Ấn Độ cổ đại là chủ nhân của bao nhiêu chữ số?",10,"chữ số"],
 ["Chế độ Vác-na chia xã hội thành mấy đẳng cấp?",4,"đẳng cấp"],
 ["Nguyễn Ái Quốc dùng từ “Pariah” đặt tên báo Le Paria vào năm nào?",1922,""],
 ["Chữ Phạn ra đời khoảng thế kỉ thứ mấy TCN? (gõ số, ví dụ thế kỉ X là 10)",7,"thế kỉ"],
 ["Ấn Độ có mấy mặt giáp biển?",3,"mặt"]
];
var QC=[ // trắc nghiệm: [câu, đáp án đúng, sai...]; "IMG:khoá|câu" là câu hỏi có hình
 ["IMG:sanchi|Đây là công trình nào?","Đại bảo tháp San-chi","Kim tự tháp Kê-ốp","Cột đá A-sô-ca","Đền Pác-tê-nông"],
 ["IMG:asoka|Đây là đầu trụ của công trình nào?","Cột đá A-sô-ca","Đại bảo tháp San-chi","Đền Si-am Rai","Con dấu Ha-ráp-pa"],
 ["IMG:seal|Con dấu này được tìm thấy ở lưu vực sông nào?","Sông Ấn","Sông Hằng","Sông Nin","Sông Hồng"],
 ["IMG:cumela|Lễ hội trong ảnh diễn ra ở dòng sông nào?","Sông Hằng","Sông Ấn","Sông Gô-đa-va-ri","Sông Mê Công"],
 ["IMG:paria|Tờ báo Le Paria do ai đặt tên năm 1922?","Nguyễn Ái Quốc","Vua A-sô-ca","Thích Ca Mâu Ni","Người Ả Rập"],
 ["Ấn Độ là một bán đảo nằm ở đâu?","Nam Á","Đông Á","Tây Á","Bắc Phi"],
 ["Dãy núi khổng lồ bao bọc phía bắc Ấn Độ là?","Dãy Hi-ma-lay-a","Dãy Trường Sơn","Dãy An-pơ","Dãy Đê-can"],
 ["Khí hậu lưu vực sông Ấn như thế nào?","Rất ít mưa, khô nóng","Mưa nhiều, cây cối tươi tốt","Lạnh giá quanh năm","Có tuyết rơi mùa đông"],
 ["Vì sao lưu vực sông Hằng mưa nhiều?","Do tác động của gió mùa","Do gần sa mạc","Do có nhiều núi lửa","Do nằm ở cực Nam"],
 ["Người bản địa xây thành thị đầu tiên bên sông Ấn là?","Người Đra-vi-đa","Người A-ri-a","Người Ba Tư","Người Ả Rập"],
 ["Người A-ri-a từ đâu tràn vào miền Bắc Ấn Độ?","Trung Á","Đông Nam Á","Châu Âu","Châu Phi"],
 ["Đẳng cấp cao nhất trong chế độ Vác-na là?","Bra-man (tăng lữ, quý tộc)","Ksa-tri-a","Vai-si-a","Su-đra"],
 ["Đẳng cấp Vai-si-a gồm những ai?","Nông dân, thợ thủ công, thương nhân","Tăng lữ, quý tộc","Vương công, vũ sĩ","Vua chúa"],
 ["Chế độ đẳng cấp Vác-na dựa trên sự phân biệt về?","Chủng tộc và màu da","Tuổi tác","Chiều cao","Nơi ở gần sông"],
 ["Chữ số nào của người Ấn Độ được nhắc là “đặc biệt” trong sách?","Số 0","Số 1","Số 7","Số 9"],
 ["Ai học chữ số Ấn Độ rồi truyền sang châu Âu?","Người Ả Rập","Người Hy Lạp","Người Trung Quốc","Người La Mã"],
 ["Tôn giáo ra đời sớm nhất ở Ấn Độ là?","Đạo Bà La Môn","Phật giáo","Đạo Hin-đu","Đạo Thiên Chúa"],
 ["Người sáng lập Phật giáo là?","Xít-đác-ta Gô-ta-ma (Thích Ca Mâu Ni)","Hoàng tử Ra-ma","A-sô-ca","Nguyễn Ái Quốc"],
 ["Sử thi Ra-ma-y-a-na kể về ai?","Hoàng tử Ra-ma và Công chúa Si-ta","Vua A-sô-ca","Người Đra-vi-đa","Thích Ca Mâu Ni"],
 ["“Đỉnh cao của nghệ thuật Phật giáo Ấn Độ” là công trình nào?","Đại bảo tháp San-chi","Kim tự tháp Kê-ốp","Vạn Lý Trường Thành","Đền Pác-tê-nông"],
 ["Quốc huy Ấn Độ ngày nay có biểu tượng gì?","Đầu trụ cột đá A-sô-ca","Đại bảo tháp San-chi","Con dấu Ha-ráp-pa","Sông Hằng"],
 ["Hindustan nghĩa là gì?","Xứ các con sông","Xứ núi tuyết","Xứ sa mạc","Xứ voi"]
];
var IDEAS=["Vẽ Bông tắm sông Hằng","Vẽ tháp 4 đẳng cấp Vác-na","Vẽ cột đá A-sô-ca có sư tử","Vẽ đại bảo tháp San-chi","Vẽ dãy Hi-ma-lay-a và hai dòng sông","Vẽ con dấu có con bò và chữ cổ","Viết 10 chữ số, tô thật to số 0","Vẽ Hoàng tử Ra-ma và Công chúa Si-ta"];
var photo;
function figure(kind){
  if(kind==="map")return photo("map","<b>Lược đồ Ấn Độ cổ đại (Bông vẽ lại).</b> Chấm đỏ là thành thị cổ, ô vuông xanh là nơi có cột đá A-sô-ca. Chạm để phóng to.");
  if(kind==="pyramid")return photo("pyramid","<b>Tháp đẳng cấp Vác-na.</b> Càng lên cao càng nhiều quyền: Bra-man ở đỉnh, Su-đra ở đáy.")+'<div class="photos2 narrow">'+photo("paria","<b>Báo Le Paria</b> (Người cùng khổ), 1922.")+'<div class="note" style="margin:0">Đẳng cấp ở <b>trên</b> có nhiều quyền hơn. Người Su-đra ở đáy tháp, chịu nhiều thiệt thòi nhất.</div></div>';
  if(kind==="river")return photo("cumela","<b>Lễ tắm sông Hằng.</b> Hàng nghìn người xuống sông, đền tháp nhô cao bên bờ. Con tìm thấy Bông không?")+'<div class="note" style="margin:0"><strong>Bông hỏi:</strong> Vì sao người ta lại tắm ở sông Hằng? Đọc tiếp để tìm câu trả lời nhé!</div>';
  if(kind==="climate")return photo("climate","<b>Hai lưu vực, hai kiểu thời tiết.</b> Sông Ấn khô nóng, sông Hằng mưa nhiều.");
  if(kind==="seal")return '<div class="photos2">'+photo("seal","<b>Con dấu đất nung ở Ha-ráp-pa.</b> Trên cùng là các kí tự cổ, bên dưới là con bò.")+photo("temple","<b>Đền gạch nung</b> có chạm khắc cảnh trong sử thi Ra-ma-y-a-na và Ma-ha-bha-ra-ta.")+'</div>';
  if(kind==="digits")return photo("digits","<b>Mười chữ số.</b> Hàng trên là số ta dùng hôm nay, hàng dưới là chữ số kiểu Ấn Độ. Số 0 được tô cam.");
  if(kind==="stupa")return '<div class="photos2 narrow">'+photo("asoka","<b>Đầu trụ cột đá A-sô-ca.</b> Sư tử quay lưng vào nhau, bên dưới có bánh xe.")+photo("sanchi","<b>Đại bảo tháp San-chi</b> và cổng đá chạm khắc tinh xảo.")+'</div>';
  if(kind==="timeline")return photo("timeline","<b>Dòng thời gian.</b> Khoảng cách trên mũi tên đúng tỉ lệ số năm.");
  return '<svg viewBox="0 0 120 120">'+'<use href="#bongSym"/></svg>';
}
dangKyBai({
  id:"bai-08",so:8,ten:"Ấn Độ cổ đại",
  ill:ILL,
  hoc:LESSON.map(function(L){return {t:L.t,say:L.say,html:L.html,fig:function(ph){photo=ph;return figure(L.fig)}}}),
  thoiGian:{slots:TL,thuTu:ORD,meo:"Năm TCN càng lớn thì càng xa xưa."},
  xep:{tab:"Đẳng cấp",kieu:"thap",nhom:CASTE,say:"Xây <b>tháp đẳng cấp Vác-na</b>! Kéo mỗi thẻ vào đúng tầng. Tầng <b>cao nhất</b> ở trên đỉnh.",dung:"Tháp vững chắc rồi!",giaiThich:"<strong>Nhớ nhé:</strong> Người A-ri-a từ Trung Á tràn vào, biến người bản địa Đra-vi-đa thành đẳng cấp thứ tư (Su-đra). Hệ thống này dựa trên sự phân biệt về <b>chủng tộc và màu da</b>."},
  the:CARDS,
  banDo:{ten:"Ấn Độ cổ đại",M:ILL.M,svg:function(mode,extra){return ILL.map(mode,extra)},places:PLACES,goiY:"Con tìm hai dòng sông lớn, dãy núi phía bắc, sa mạc và các thành thị cổ nhé."},
  doSo:QN,tracNghiem:QC,yTuongVe:IDEAS
});
})();
