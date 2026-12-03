/* Khung chung của app "Bông học Lịch sử 6".
   Mỗi bài là một tệp riêng trong thư mục bai/, gọi dangKyBai({...}) để đăng kí.
   Danh sách bài nằm ở bai/danh-sach.js. */
(function(){
"use strict";

/* ---------- tiện ích vẽ dùng chung cho các bài ---------- */
var uid=0;
var VE={
  U:function(p){uid++;return (p||"g")+uid},
  rng:function(seed){var s=seed;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}},
  bong:function(x,y,sc,cls){return '<g transform="translate('+x+' '+y+') scale('+sc+')"><g class="ill-bong '+(cls||"")+'"><use href="#bongSym" x="-60" y="-60" width="120" height="120"/></g></g>'},
  wrap:function(vb,label,inner){return '<svg class="ill" viewBox="'+vb+'" role="img" aria-label="'+label+'" preserveAspectRatio="xMidYMid meet">'+inner+'</svg>'},
  T:function(x,y,t,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||"middle")+'" '+(o.rot?'transform="rotate('+o.rot+' '+x+' '+y+')" ':'')+'font-family="'+(o.serif?"Georgia,Times New Roman,serif":(o.disp?"Baloo 2,sans-serif":"Be Vietnam Pro,sans-serif"))+'" font-size="'+(o.s||13)+'" '+(o.i?'font-style="italic" ':'')+(o.b?'font-weight="'+(o.b===1?700:o.b)+'" ':'')+(o.ls?'letter-spacing="'+o.ls+'" ':'')+'fill="'+(o.c||"#2b2340")+'"'+(o.halo?' class="maplabel2"':'')+'>'+t+'</text>'},
  /* Lược đồ nền: M = dữ liệu (W,H,land,terr,rivers,main,pl); cfg.deco(g,M) thêm núi, vùng; cfg.labels(M,T) thêm chữ (khi không phải chế độ "blank") */
  banDo:function(M,cfg,mode,extra){
    var g=VE.U("mp"),s="";cfg=cfg||{};
    s+='<defs><linearGradient id="'+g+'sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfeaf9"/><stop offset="1" stop-color="#9fd0ef"/></linearGradient>'+
       '<linearGradient id="'+g+'land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3b5"/><stop offset="1" stop-color="#fbedc8"/></linearGradient>'+
       '<pattern id="'+g+'wave" width="40" height="18" patternUnits="userSpaceOnUse"><path d="M0 9 q10-6 20 0 t20 0" stroke="#8cc3e6" stroke-width="1.2" fill="none"/></pattern>'+
       '<pattern id="'+g+'sand" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r="1.1" fill="#c99a4a"/><circle cx="7" cy="8" r="1" fill="#c99a4a"/></pattern>'+
       '<pattern id="'+g+'hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="'+(cfg.terrStroke||"#2e9e5b")+'" stroke-width="2" opacity=".35"/></pattern>'+
       '<clipPath id="'+g+'clip"><path d="'+M.land+'"/></clipPath></defs>';
    s+='<rect width="'+M.W+'" height="'+M.H+'" fill="url(#'+g+'sea)"/><rect width="'+M.W+'" height="'+M.H+'" fill="url(#'+g+'wave)" opacity=".7"/>';
    s+='<path d="'+M.land+'" fill="none" stroke="#7ab7de" stroke-width="7" opacity=".5"/><path d="'+M.land+'" fill="url(#'+g+'land)" stroke="#b08a52" stroke-width="1.1"/>';
    if(M.terr&&cfg.terr!==false)s+='<path d="'+M.terr+'" fill="'+(cfg.terrFill||"#a8dcae")+'" opacity="'+(cfg.terrOp||.8)+'" stroke="'+(cfg.terrStroke||"#2e9e5b")+'" stroke-width="1"/>';
    if(cfg.deco)s+='<g clip-path="url(#'+g+'clip)">'+cfg.deco(g,M)+'</g>';
    if(cfg.top)s+=cfg.top(g,M);
    var main={};(M.main||[]).forEach(function(k){main[k]=1});
    for(var k in M.rivers){M.rivers[k].forEach(function(d){s+='<path d="'+d+'" fill="none" stroke="'+(main[k]?"#2f86d0":"#64a8dc")+'" stroke-width="'+(main[k]?3.6:1.4)+'" stroke-linecap="round" stroke-linejoin="round"/>'})}
    if(mode!=="blank"&&cfg.labels)s+=cfg.labels(M,VE.T);
    s+='<g transform="translate('+(M.W-40)+' 40)"><circle r="20" fill="#fffaf0" stroke="#b08a52"/><path d="M0-16 L6 0 L0 16 L-6 0Z" fill="#c65a3a"/><path d="M0-16 L6 0 L-6 0Z" fill="#8a2a12"/><text y="-23" text-anchor="middle" font-size="12" font-weight="800" fill="#8a2a12">B</text></g>';
    s+=(extra||"");
    return '<svg class="ill map-ill" viewBox="0 0 '+M.W+' '+M.H+'" role="img" aria-label="Lược đồ (tự vẽ)">'+s+'</svg>';
  },
  /* đổi kinh độ, vĩ độ sang toạ độ trên lược đồ M */
  P:function(M,lon,lat){var p=M.pj;return [Math.round((lon-p[0])*p[2]*10)/10,Math.round((p[1]-lat)*p[3]*10)/10]},
  dot:function(x,y,t,o){o=o||{};return '<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#e0322a" stroke="#fff" stroke-width="1.2"/>'+VE.T(x+(o.dx==null?8:o.dx),y+(o.dy==null?4:o.dy),t,{s:o.s||12,a:o.a||"start",b:o.b})},
  legend:function(x,y,items){var h=14+items.length*20,s='<g transform="translate('+x+' '+y+')"><rect width="'+(items.w||160)+'" height="'+h+'" rx="6" fill="#fffaf0" stroke="#b08a52"/>';
    items.forEach(function(it,i){var yy=18+i*20;s+='<g transform="translate(16 '+yy+')">'+it[0]+'</g>'+VE.T(30,yy+4,it[1],{s:12,a:"start"})});return s+'</g>'},
  mountains:function(pts,big){var s="";pts.forEach(function(p){var w=big?14:11,h=big?20:16;s+='<path d="M'+(p[0]-w)+' '+(p[1]+h/2)+' L'+p[0]+' '+(p[1]-h/2)+' L'+(p[0]+w)+' '+(p[1]+h/2)+'Z" fill="#c38f57" stroke="#8a5a32" stroke-width="1.2"/><path d="M'+(p[0]-w*.38)+' '+(p[1]-h*.1)+' L'+p[0]+' '+(p[1]-h/2)+' L'+(p[0]+w*.38)+' '+(p[1]-h*.1)+'Z" fill="#fff"/>'});return s}
};
/* ---- mẫu vẽ dùng chung (người, voi, thuyền, trống đồng, tháp...) ---- */
VE.sky=function(id,a,b){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'};
VE.may=function(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="30" ry="12"/><ellipse cx="-16" cy="-8" rx="16" ry="12"/><ellipse cx="12" cy="-12" rx="18" ry="14"/></g>'};
VE.the=function(x,y,w,h,fill,stroke){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2.5"/>'};
/* người: o={ao,quan,toc:"bui"|"non"|"mu-long"|"khan",tay:"len"|"giao"|"cam",cam:svg, s, lat} */
VE.nguoi=function(x,y,o){o=o||{};var s=o.s||1,da=o.da||"#e8b48a",ao=o.ao||"#8a5a32",q=o.quan||ao;
  var r='<g transform="translate('+x+' '+y+') scale('+(o.lat?-s:s)+' '+s+')">';
  r+='<ellipse cx="0" cy="44" rx="14" ry="3" fill="rgba(0,0,0,.18)"/>';
  r+='<path d="M-6 18 L-8 42 M6 18 L8 42" stroke="'+da+'" stroke-width="5" stroke-linecap="round"/>';
  r+=o.vay?'<path d="M-11 6 L11 6 L14 34 L-14 34Z" fill="'+q+'"/>':'<path d="M-9 8 L9 8 L8 22 L-8 22Z" fill="'+q+'"/>';
  r+='<path d="M-10 -12 Q0 -16 10 -12 L11 10 L-11 10Z" fill="'+ao+'"/>';
  var tay=o.tay||"thong";
  if(tay==="len")r+='<path d="M-9 -9 L-18 -26 M9 -9 L18 -26" stroke="'+da+'" stroke-width="4.5" stroke-linecap="round"/>';
  else if(tay==="cam")r+='<path d="M-9 -9 L-14 6 M9 -9 L20 -6" stroke="'+da+'" stroke-width="4.5" stroke-linecap="round"/>'+(o.cam||"");
  else if(tay==="chi")r+='<path d="M-9 -9 L-14 6 M9 -9 L24 -18" stroke="'+da+'" stroke-width="4.5" stroke-linecap="round"/>';
  else r+='<path d="M-9 -9 L-14 6 M9 -9 L14 6" stroke="'+da+'" stroke-width="4.5" stroke-linecap="round"/>';
  r+='<circle cx="0" cy="-22" r="9" fill="'+da+'"/><circle cx="3" cy="-23" r="1.3" fill="#2b2340"/>';
  var t=o.toc||"bui";
  if(t==="bui")r+='<path d="M-9 -24 Q0 -34 9 -24 Q6 -30 0 -31 Q-6 -30 -9 -24Z" fill="#2b2340"/><circle cx="-6" cy="-31" r="4" fill="#2b2340"/>';
  else if(t==="non")r+='<path d="M-16 -24 L0 -40 L16 -24Z" fill="#e9cf8a" stroke="#a5803d"/>';
  else if(t==="mu-long")r+='<path d="M-9 -26 Q0 -34 9 -26" fill="#2b2340"/>'+[-10,-4,2,8].map(function(d,i){return '<path d="M'+(d*.6)+' -29 q'+(d*.4)+' -14 '+(d*.9)+' -20" stroke="'+["#c8342b","#e3b31a","#2e9e5b","#c8342b"][i]+'" stroke-width="3" fill="none" stroke-linecap="round"/>'}).join("");
  else if(t==="khan")r+='<path d="M-10 -24 Q0 -36 10 -24 L10 -27 Q0 -38 -10 -27Z" fill="'+(o.khan||"#c8342b")+'"/><path d="M8 -26 l8 6 l-2 3z" fill="'+(o.khan||"#c8342b")+'"/>';
  else if(t==="mu")r+='<path d="M-12 -25 h24 l-4 -10 h-16z" fill="'+(o.mu||"#2b2340")+'"/>';
  else if(t==="dai")r+='<path d="M-9 -24 Q0 -34 9 -24 Q8 -14 10 -4 L6 -4 Q4 -16 0 -30 Q-4 -16 -6 -4 L-10 -4 Q-8 -14 -9 -24Z" fill="#2b2340"/>';
  return r+'</g>'};
VE.voi=function(x,y,s,c,nguoiTren){c=c||"#9a8f86";var r='<g transform="translate('+x+' '+y+') scale('+s+')">';
  r+='<ellipse cx="0" cy="58" rx="62" ry="6" fill="rgba(0,0,0,.18)"/>';
  r+='<path d="M-44 20 v36 h14 v-30 M24 20 v36 h14 v-34 M-26 24 v32 h12 v-30 M8 24 v32 h12 v-30" fill="'+c+'" stroke="#5a524c" stroke-width="1.5"/>';
  r+='<path d="M-56 4 Q-58 -36 -10 -38 Q30 -40 44 -14 Q50 10 40 28 L-48 28 Q-58 20 -56 4Z" fill="'+c+'" stroke="#5a524c" stroke-width="2"/>';
  r+='<path d="M40 -22 Q70 -30 70 0 Q72 20 62 40 Q58 50 52 44 Q60 30 58 10 Q56 -6 44 -2Z" fill="'+c+'" stroke="#5a524c" stroke-width="2"/>';
  r+='<path d="M30 -24 Q14 -8 30 12 Q44 6 44 -10Z" fill="#8a807a" stroke="#5a524c"/><circle cx="54" cy="-12" r="2.5" fill="#2b2340"/>';
  r+='<path d="M58 6 q14 4 18 -6" stroke="#fffaf0" stroke-width="5" fill="none" stroke-linecap="round"/>';
  r+='<path d="M-30 -38 Q0 -48 26 -36 L22 -20 Q0 -26 -26 -20Z" fill="#c8342b" stroke="#7a1a12"/><path d="M-26 -20 Q0 -26 22 -20 L20 -12 Q0 -18 -24 -12Z" fill="#e3b31a"/>';
  return r+(nguoiTren||"")+'</g>'};
VE.thuyen=function(x,y,s,o){o=o||{};var c=o.mau||"#8a5432",r='<g transform="translate('+x+' '+y+') scale('+s+')">';
  r+='<path d="M-70 -4 Q-60 16 -30 18 L30 18 Q60 16 74 -10 L66 -6 Q56 6 30 6 L-30 6 Q-56 6 -64 -8Z" fill="'+c+'" stroke="#4a2a10" stroke-width="2"/>';
  if(o.dau)r+='<path d="M68 -8 q10 -10 6 -22 q-6 6 -8 4" fill="'+c+'" stroke="#4a2a10" stroke-width="2"/><circle cx="72" cy="-24" r="2" fill="#fff"/>';
  if(o.buom)r+='<line x1="0" y1="6" x2="0" y2="-60" stroke="#4a2a10" stroke-width="3"/><path d="M2 -58 Q34 -34 2 -4Z" fill="'+o.buom+'" stroke="#9a8a6a"/>';
  return r+(o.tren||"")+'</g>'};
/* mặt trống đồng (mô phỏng đơn giản hoá) */
VE.matTrong=function(cx,cy,R,id){var r='<g transform="translate('+cx+' '+cy+')">';
  r+='<circle r="'+R+'" fill="#b98a3e" stroke="#6e4a1a" stroke-width="3"/>';
  var rings=[.92,.8,.66,.5,.32,.2];rings.forEach(function(k){r+='<circle r="'+(R*k)+'" fill="none" stroke="#6e4a1a" stroke-width="1.5"/>'});
  // ngôi sao giữa
  var n=14,st="";for(var i=0;i<n*2;i++){var a=i/(n*2)*Math.PI*2,rr=i%2?R*.08:R*.2;st+=(i?"L":"M")+(Math.cos(a)*rr).toFixed(1)+" "+(Math.sin(a)*rr).toFixed(1)}
  r+='<path d="'+st+'Z" fill="#f3d28b" stroke="#6e4a1a"/>';
  // chim bay vòng ngoài (chim Lạc cách điệu)
  r+='<g class="a-spin-slow" style="transform-origin:0 0">';
  for(i=0;i<10;i++){var a2=i/10*360;r+='<g transform="rotate('+a2+') translate(0 '+(-R*.86)+')"><path d="M-10 0 q6 -6 14 -2 l6 -6 l-2 8 l8 2 l-10 2 q-8 4 -16 -4z" fill="#6e4a1a"/></g>'}
  r+='</g>';
  // vòng hoa văn răng cưa
  for(i=0;i<36;i++){var a3=i/36*Math.PI*2;r+='<line x1="'+(Math.cos(a3)*R*.66).toFixed(1)+'" y1="'+(Math.sin(a3)*R*.66).toFixed(1)+'" x2="'+(Math.cos(a3)*R*.8).toFixed(1)+'" y2="'+(Math.sin(a3)*R*.8).toFixed(1)+'" stroke="#6e4a1a" stroke-width="1.2"/>'}
  for(i=0;i<24;i++){var a4=i/24*Math.PI*2;r+='<circle cx="'+(Math.cos(a4)*R*.41).toFixed(1)+'" cy="'+(Math.sin(a4)*R*.41).toFixed(1)+'" r="'+(R*.03).toFixed(1)+'" fill="none" stroke="#6e4a1a"/>'}
  return r+'</g>'};
/* tháp Chăm */
VE.thapCham=function(x,y,s,c){c=c||"#b5563a";var d="#7a3420",r='<g transform="translate('+x+' '+y+') scale('+s+')">';
  r+='<rect x="-34" y="-70" width="68" height="70" fill="'+c+'" stroke="'+d+'" stroke-width="2"/>';
  r+='<path d="M-14 0 v-34 q14 -16 28 0 v34z" fill="'+d+'"/>';
  r+='<path d="M-34 -50 h68 M-34 -20 h-0" stroke="'+d+'"/><rect x="-30" y="-66" width="8" height="62" fill="'+d+'" opacity=".35"/><rect x="22" y="-66" width="8" height="62" fill="'+d+'" opacity=".35"/>';
  r+='<rect x="-38" y="-78" width="76" height="10" fill="'+c+'" stroke="'+d+'"/>';
  r+='<rect x="-26" y="-112" width="52" height="34" fill="'+c+'" stroke="'+d+'" stroke-width="2"/><rect x="-30" y="-118" width="60" height="8" fill="'+c+'" stroke="'+d+'"/>';
  r+='<rect x="-18" y="-140" width="36" height="22" fill="'+c+'" stroke="'+d+'" stroke-width="2"/><path d="M-12 -140 Q0 -168 12 -140Z" fill="'+c+'" stroke="'+d+'" stroke-width="2"/>';
  r+='<path d="M-38 -78 l-8 -10 M38 -78 l8 -10 M-30 -118 l-6 -8 M30 -118 l6 -8" stroke="'+d+'" stroke-width="4" stroke-linecap="round"/>';
  return r+'</g>'};
VE.nhaSan=function(x,y,s,c){c=c||"#a5743e";var r='<g transform="translate('+x+' '+y+') scale('+s+')">';
  for(var i=0;i<5;i++)r+='<rect x="'+(-44+i*21)+'" y="-10" width="5" height="40" fill="#6e4a22"/>';
  r+='<rect x="-50" y="-30" width="100" height="22" fill="'+c+'" stroke="#6e4a22"/><path d="M-26 -30 v22 M0 -30 v22 M26 -30 v22" stroke="#6e4a22"/>';
  r+='<path d="M-66 -28 Q-58 -46 -40 -60 L40 -60 Q58 -46 66 -28 Q74 -26 80 -34 L70 -24 L-70 -24 L-80 -34 Q-74 -26 -66 -28Z" fill="#c9a24e" stroke="#7a5a22" stroke-width="2"/>';
  r+='<path d="M-40 -60 Q-50 -72 -58 -70 M40 -60 Q50 -72 58 -70" stroke="#7a5a22" stroke-width="3" fill="none"/>';
  r+='<path d="M10 30 L18 -8" stroke="#6e4a22" stroke-width="3"/><path d="M12 22 h8 M14 12 h8 M16 2 h6" stroke="#6e4a22" stroke-width="2"/>';
  return r+'</g>'};
VE.cuon=function(x,y,w,h,tit,sub,lines,c){c=c||"#8a1f12";var r='<g transform="translate('+x+' '+y+')">';
  r+='<rect x="0" y="6" width="'+w+'" height="'+(h-12)+'" fill="#f6e2b6" stroke="#b6914a" stroke-width="1.5"/>';
  r+='<rect x="-4" y="0" width="'+(w+8)+'" height="10" rx="5" fill="#b6844a" stroke="#7a5a22"/><rect x="-4" y="'+(h-10)+'" width="'+(w+8)+'" height="10" rx="5" fill="#b6844a" stroke="#7a5a22"/>';
  r+=VE.T(w/2,30,tit,{s:15,b:800,c:c,disp:1})+(sub?VE.T(w/2,47,sub,{s:12,b:800,c:"#5c3a14"}):"");
  (lines||[]).forEach(function(l,i){r+=VE.T(w/2,(sub?66:54)+i*16,l,{s:12,c:"#2b2340"})});
  return r+'</g>'};
VE.nui=function(x,y,w,h,c){return '<path d="M'+(x-w/2)+' '+y+' L'+x+' '+(y-h)+' L'+(x+w/2)+' '+y+'Z" fill="'+(c||"#7fa36a")+'"/>'};
VE.lua=function(x,y,s){var r='<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><path d="M0 0 V-26" stroke="#8a7a2a" stroke-width="2"/>';for(var i=0;i<5;i++)r+='<ellipse cx="'+(i%2?3:-3)+'" cy="'+(-24+i*4)+'" rx="2.5" ry="4" fill="#e3b31a"/>';return r+'<path d="M0 -6 q-10 -6 -12 -16 M0 -2 q10 -6 12 -14" stroke="#4caf6a" stroke-width="2" fill="none"/></g>'};
VE.coc=function(x,y,h){return '<path d="M'+(x-4)+' '+y+' V'+(y-h+8)+' L'+x+' '+(y-h)+' L'+(x+4)+' '+(y-h+8)+' V'+y+'Z" fill="#6e4a22" stroke="#3a2a14"/><path d="M'+(x-3)+' '+(y-h+8)+' L'+x+' '+(y-h)+' L'+(x+3)+' '+(y-h+8)+'Z" fill="#6d7c86"/>'};
VE.co=function(x,y,c,cls){return '<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y-50)+'" stroke="#5c3a14" stroke-width="3"/><path class="'+(cls||"a-flag")+'" d="M'+x+' '+(y-50)+' L'+(x+30)+' '+(y-42)+' L'+x+' '+(y-32)+'Z" fill="'+(c||"#c8342b")+'"/>'};
/* lược đồ Việt Nam: tô lãnh thổ Việt Nam ngày nay nhạt hơn, viền chấm gạch */
VE.vnNen=function(M){return M.vn?'<path d="'+M.vn+'" fill="#fff4cf" opacity=".9"/>':""};
VE.vnVien=function(M){return M.vn?'<path d="'+M.vn+'" fill="none" stroke="#8a6a3a" stroke-width="1.2" stroke-dasharray="7 3 2 3"/>':""};
VE.muiTen=function(d,c,id,w){return '<path d="'+d+'" stroke="'+c+'" stroke-width="'+(w||4)+'" fill="none" stroke-linecap="round" marker-end="url(#'+id+')" class="a-dash" stroke-dasharray="12 6"/>'};
VE.marker=function(id,c){return '<marker id="'+id+'" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+c+'"/></marker>'};
VE.thanh=function(x,y,s,c){c=c||"#8a1f12";return '<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><path d="M-10 6 V-4 h4 v-4 h4 v4 h4 v-4 h4 v4 h4 V6 h-6 v-4 q-2 -3 -4 0 v4z" fill="'+c+'" stroke="#fff" stroke-width="1"/></g>'};
VE.sao=function(x,y,r,c){var s="";for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;s+=(i?"L":"M")+(x+Math.cos(a)*rr).toFixed(1)+" "+(y+Math.sin(a)*rr).toFixed(1)}return '<path d="'+s+'Z" fill="'+(c||"#e0322a")+'" stroke="#fff" stroke-width="1"/>'};
window.VE=VE;

/* ---------- đăng kí bài ---------- */
var BAI={};               // id -> module
var LIST=window.BAI_LIST||[];
window.dangKyBai=function(m){BAI[m.id]=m;if(pendingLoad[m.id]){var cb=pendingLoad[m.id];delete pendingLoad[m.id];cb(m)}};
var pendingLoad={};
function loadBai(id,cb){
  if(BAI[id])return cb(BAI[id]);
  var info=LIST.filter(function(x){return x.id===id})[0];if(!info)return cb(null);
  pendingLoad[id]=cb;var sc=document.createElement("script");sc.src=info.file;sc.onerror=function(){delete pendingLoad[id];toast("Chưa tải được bài này. Kiểm tra mạng rồi thử lại.");cb(null)};document.head.appendChild(sc);
}

/* ---------- lưu tiến độ ---------- */
var KEY="bong-ls6-v1";
var S={bai:{},drawings:[]};
try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);if(o&&o.bai)S=o;}}catch(e){}
// chuyển tiến độ cũ của bản một bài (nếu có)
try{var old=localStorage.getItem("bong-ando-v1");if(old&&!S.bai["bai-08"]){var oo=JSON.parse(old);S.bai["bai-08"]={stars:oo.stars||0,badges:oo.badges||{},lessonDone:oo.lessonDone||{},known:oo.known||{},best:oo.best||{}};S.drawings=oo.drawings||[];}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function P(id){id=id||cur.id;if(!S.bai[id])S.bai[id]={stars:0,badges:{},lessonDone:{},known:{},best:{}};return S.bai[id]}
function totalStars(){var t=0;for(var k in S.bai)t+=S.bai[k].stars||0;return t}

function $(s,r){return (r||document).querySelector(s)}
function el(tag,attrs,html){var e=document.createElement(tag);if(attrs)for(var k in attrs){if(k==="class")e.className=attrs[k];else e.setAttribute(k,attrs[k]);}if(html!=null)e.innerHTML=html;return e}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a}
function bongSvg(cls){return '<svg class="bong '+(cls||"")+'" viewBox="0 0 120 120" aria-hidden="true"><use href="#bongSym"/></svg>'}

/* ---------- âm thanh & giọng đọc ---------- */
var AC=null;
function beep(type){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var notes=type==="good"?[660,880,1320]:type==="badge"?[523,659,784,1047]:[300,220];var t=AC.currentTime;notes.forEach(function(f,i){var o=AC.createOscillator(),g=AC.createGain();o.type=type==="bad"?"triangle":"sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.11);g.gain.exponentialRampToValueAtTime(.25,t+i*.11+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.11+.2);o.connect(g);g.connect(AC.destination);o.start(t+i*.11);o.stop(t+i*.11+.22);});}catch(e){}}
var viVoice=null;
function pickVoice(){try{var vs=speechSynthesis.getVoices();viVoice=vs.filter(function(v){return /^vi/i.test(v.lang)})[0]||null;}catch(e){}}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice;}catch(e){}
function speakQuiet(text){if(viVoice)speak(text)}
function speak(text){
  try{speechSynthesis.cancel();if(!viVoice)pickVoice();
    if(!viVoice){toast("Máy chưa có giọng đọc tiếng Việt. Vào Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Việt để tải.");return;}
    var u=new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g," ").replace(/TCN/g,"trước Công nguyên").replace(/\bCN\b/g,"Công nguyên"));
    u.lang="vi-VN";u.voice=viVoice;u.rate=.95;u.pitch=1.05;speechSynthesis.speak(u);
  }catch(e){toast("Trình duyệt này chưa đọc được thành tiếng.")}
}
var speakIcon='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
function toast(msg){var t=el("div",{class:"toast",role:"status"},msg);document.body.appendChild(t);setTimeout(function(){t.remove()},2800)}
function addStars(n){var p=P();p.stars+=n;$("#starCount").textContent=p.stars;save();if(p.stars>=100)award("sao")}
function cheer(ok){document.querySelectorAll(".panel .bong").forEach(function(b){b.classList.remove("jump","wob");void b.getBoundingClientRect();b.classList.add(ok?"jump":"wob")});beep(ok?"good":"bad")}

/* ---------- huy hiệu (mỗi bài một bộ) ---------- */
var BADGES=[
 {id:"hoc",name:"Nhà thám hiểm",how:"Học hết các phần bài học",color:"#2f4fa8"},
 {id:"tl",name:"Bậc thầy thời gian",how:"Gắn đúng các mốc thời gian",color:"#4caf6a"},
 {id:"ord",name:"Người giữ trật tự",how:"Chạm đúng thứ tự các sự kiện",color:"#2e9e5b"},
 {id:"xep",name:"Xếp đâu đúng đó",how:"Hoàn thành trò xếp",color:"#c65a3a"},
 {id:"the",name:"Siêu trí nhớ",how:"Đánh dấu nhớ hết thẻ",color:"#7b4fc4"},
 {id:"map",name:"Thần bản đồ",how:"Tìm đúng 8 nơi trên bản đồ",color:"#3f8fd4"},
 {id:"quiz",name:"Vua con số",how:"Đạt từ 25 sao trong một lượt đố vui",color:"#f29a1f"},
 {id:"ve",name:"Họa sĩ nhí",how:"Cất một bức vẽ vào bộ sưu tập",color:"#d94f8a"},
 {id:"sao",name:"Ngôi sao của bài",how:"Gom đủ 100 sao trong bài",color:"#e3b31a"}
];
function badgeSvg(b){return '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="'+b.color+'"/><circle cx="40" cy="40" r="28" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 5"/><use href="#starSym" x="20" y="20" width="40" height="40" fill="#fff"/></svg>'}
function award(id){var p=P();if(p.badges[id])return;p.badges[id]=Date.now();save();var b=BADGES.filter(function(x){return x.id===id})[0];beep("badge");toast("Huy hiệu mới: "+b.name+"!")}
function showBadges(){
  var p=P();var ov=el("div",{class:"overlay"});var sh=el("div",{class:"sheet",role:"dialog","aria-label":"Huy hiệu"});
  var got=BADGES.filter(function(b){return p.badges[b.id]}).length;
  sh.innerHTML='<div class="guide">'+bongSvg()+'<div class="bubble">Bài <b>'+cur.ten+'</b>: con có <b>'+got+'/'+BADGES.length+'</b> huy hiệu và <b>'+p.stars+'</b> sao!</div></div><div class="badges">'+BADGES.map(function(b){return '<div class="badge '+(p.badges[b.id]?"":"off")+'">'+badgeSvg(b)+'<b>'+b.name+'</b><span>'+b.how+'</span></div>'}).join("")+'</div><button class="btn" id="closeB">Đóng</button>';
  ov.appendChild(sh);document.body.appendChild(ov);ov.onclick=function(e){if(e.target===ov||e.target.id==="closeB")ov.remove()};
}

/* ---------- hình minh hoạ ---------- */
function photo(k,cap){var f=cur.ill[k];if(!f)return "";return '<figure class="photo"><div class="svgwrap" data-cap="'+String(cap).replace(/<[^>]+>/g,"").replace(/"/g,"&quot;")+'">'+f()+'</div><figcaption>'+cap+'</figcaption></figure>'}
document.addEventListener("click",function(e){var im=e.target.closest(".photo .svgwrap,.qimg");if(!im)return;var z=el("div",{class:"zoom"});z.innerHTML='<div class="zin">'+im.innerHTML+'<p>'+(im.dataset.cap||"")+' · Chạm để đóng</p></div>';z.onclick=function(){z.remove()};document.body.appendChild(z)});

/* ---------- tabs ---------- */
var ICONS={
 hoc:'<svg viewBox="0 0 32 32"><path fill="currentColor" d="M4 6c4-1 8-1 12 2 4-3 8-3 12-2v20c-4-1-8-1-12 2-4-3-8-3-12-2zm2 2v15c3-.5 6 0 9 1.6V9.2C12 7.6 9 7.4 6 8zm20 0c-3-.6-6-.4-9 1.2v15.4c3-1.6 6-2.1 9-1.6z"/></svg>',
 tl:'<svg viewBox="0 0 32 32"><path fill="currentColor" d="M2 15h24v-5l6 6-6 6v-5H2z"/><circle cx="7" cy="16" r="3" fill="currentColor"/><circle cx="16" cy="16" r="3" fill="currentColor"/></svg>',
 xep:'<svg viewBox="0 0 32 32"><path fill="currentColor" d="M16 3l14 26H2zm0 5L7 25h18z"/><path fill="currentColor" d="M9 20h14v2H9zm3-6h8v2h-8z"/></svg>',
 the:'<svg viewBox="0 0 32 32"><rect x="3" y="7" width="18" height="22" rx="3" fill="currentColor" opacity=".5"/><rect x="10" y="3" width="18" height="22" rx="3" fill="currentColor"/></svg>',
 map:'<svg viewBox="0 0 32 32"><path fill="currentColor" d="M16 2a9 9 0 0 0-9 9c0 7 9 19 9 19s9-12 9-19a9 9 0 0 0-9-9zm0 13a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg>',
 quiz:'<svg viewBox="0 0 32 32"><path fill="currentColor" d="M16 2a14 14 0 1 0 0 28 14 14 0 0 0 0-28zm1.5 22h-3v-3h3zm2.7-9.6c-1.2 1.1-2.7 1.8-2.7 3.6h-3c0-3 1.7-4 2.9-5 .8-.7 1.3-1.2 1.3-2.2a2.7 2.7 0 0 0-5.4 0h-3a5.7 5.7 0 0 1 11.4 0c0 1.6-.7 2.6-1.5 3.6z"/></svg>',
 ve:'<svg viewBox="0 0 32 32"><path fill="currentColor" d="M24 3l5 5-15 15-6 1 1-6zM5 26c3 0 4 3 1 4H2c2-1 0-4 3-4z"/></svg>'
};
var cur=null,curTab="hoc",lessonIdx=0;
function tabs(){return [["hoc","Học bài"],["tl","Thời gian"],["xep",cur.xep.tab],["the","Thẻ nhớ"],["map","Bản đồ"],["quiz","Đố vui"],["ve","Vẽ"]]}
function renderTabs(){var t=$("#tabs");t.innerHTML="";t.hidden=false;tabs().forEach(function(x){var b=el("button",{class:"tab",role:"tab","aria-selected":x[0]===curTab?"true":"false",id:"tab-"+x[0]},ICONS[x[0]]+"<span>"+x[1]+"</span>");b.onclick=function(){goTab(x[0])};t.appendChild(b)})}
function setHash(h){try{history.replaceState(null,"",h?"#"+h:location.pathname+location.search)}catch(e){}}
function goTab(id){curTab=id;try{speechSynthesis.cancel()}catch(e){};renderTabs();var p=$("#panel");p.innerHTML="";VIEWS[id](p);window.scrollTo(0,0);setHash(cur.id+(id==="hoc"?"":"-"+id))}

/* ---------- mục lục ---------- */
function showMenu(){
  cur=null;try{speechSynthesis.cancel()}catch(e){}
  document.title="Bông học Lịch sử 6";
  $("#title").innerHTML='Bông học Lịch sử 6<small>Lịch sử và Địa lí 6 · Kết nối tri thức</small>';
  $("#backBtn").hidden=true;$("#badgeBtn").hidden=true;$("#tabs").hidden=true;$("#starCount").textContent=totalStars();
  var p=$("#panel");
  var chuong={};LIST.forEach(function(b){(chuong[b.chuong]=chuong[b.chuong]||[]).push(b)});
  var html='<div class="guide">'+bongSvg()+'<div class="bubble">Chào con! Hôm nay mình học <b>bài nào</b>? Mỗi bài có bài học, trò chơi, thẻ nhớ, bản đồ, đố vui và bảng vẽ.</div></div>';
  Object.keys(chuong).forEach(function(c){
    html+='<h2 class="chuong">'+c+'</h2><div class="menu">';
    chuong[c].forEach(function(b){if(b.loai==="kiemtra"){var kt=(S.kiemTra||{})[b.id]||{lan:[]},lan=kt.lan||[],best=lan.reduce(function(m,x){return Math.max(m,x.tong||0)},0);
        html+='<button class="lessoncard" data-id="'+b.id+'" style="--c:'+(b.mau||"#2f4fa8")+'"><span class="lc-num">'+(b.nhan||"Ôn tập")+'</span><span class="lc-name">'+b.ten+'</span><span class="lc-ill">'+(b.bieuTuong||"")+'</span><span class="lc-prog"><i style="width:'+Math.round(best*10)+'%"></i></span><span class="lc-meta"><span>'+(lan.length?"Đã làm "+lan.length+" lần":"Chưa làm")+'</span><span>'+(lan.length?'Cao nhất <b>'+String(Math.round(best*100)/100).replace(".",",")+'</b>/10':(b.moTa||""))+'</span></span></button>';return}
      var pr=S.bai[b.id]||{stars:0,badges:{},lessonDone:{}};var done=Object.keys(pr.lessonDone||{}).length,nb=Object.keys(pr.badges||{}).length,tot=b.soPhan||9;var pct=Math.min(100,Math.round(done/tot*100));
      html+='<button class="lessoncard" data-id="'+b.id+'" style="--c:'+(b.mau||"#2f4fa8")+'"><span class="lc-num">Bài '+b.so+'</span><span class="lc-name">'+b.ten+'</span><span class="lc-ill">'+(b.bieuTuong||"")+'</span><span class="lc-prog"><i style="width:'+pct+'%"></i></span><span class="lc-meta"><span>'+(pct>=100?"Đã học xong":pct>0?"Đã học "+pct+"%":"Chưa học")+'</span><span><b>'+(pr.stars||0)+'</b> sao · <b>'+nb+'</b>/9 huy hiệu</span></span></button>'});
    html+='</div>';
  });
  html+='<p class="hint">Bài mới sẽ được thêm dần. Tiến độ học được lưu trên máy này.</p>';
  p.innerHTML=html;
  p.querySelectorAll(".lessoncard").forEach(function(b){b.onclick=function(){openBai(b.dataset.id,"hoc")}});
  setHash("");window.scrollTo(0,0);
}
function openBai(id,tab){
  loadBai(id,function(m){if(!m){showMenu();return}
    if(m.kiemTra){cur=m;try{speechSynthesis.cancel()}catch(e){}
      document.title=m.ten;$("#title").innerHTML=m.ten+'<small>'+(m.phuDe||"Lịch sử 6")+'</small>';
      $("#backBtn").hidden=false;$("#badgeBtn").hidden=true;$("#tabs").hidden=true;$("#starCount").textContent=totalStars();
      var p=$("#panel");p.innerHTML="";S.kiemTra=S.kiemTra||{};
      m.render(p,{S:S,save:save,el:el,$:$,shuffle:shuffle,toast:toast,beep:beep,cheer:cheer,bongSvg:bongSvg,speak:speak,openBai:openBai,showMenu:showMenu,LIST:LIST,setHash:setHash});
      window.scrollTo(0,0);setHash(m.id);return}
    cur=m;lessonIdx=0;quiz=null;tlMode=1;mapMode="kham";
    document.title="Bài "+m.so+": "+m.ten;
    $("#title").innerHTML=m.ten+'<small>Lịch sử 6 · Bài '+m.so+'</small>';
    $("#backBtn").hidden=false;$("#badgeBtn").hidden=false;$("#starCount").textContent=P().stars;
    goTab(VIEWS[tab]?tab:"hoc");
  });
}
$("#backBtn").onclick=function(){if(cur&&cur.truocKhiRoi&&cur.truocKhiRoi(showMenu)===false)return;showMenu()};$("#badgeBtn").onclick=showBadges;

var VIEWS={};
/* ---------- Học bài ---------- */
VIEWS.hoc=function(p){
  var H=cur.hoc,L=H[lessonIdx],pr=P();
  var dots='<div class="dots">'+H.map(function(_,i){return '<i class="'+(i===lessonIdx?"on":pr.lessonDone[i]?"done":"")+'"></i>'}).join("")+'</div>';
  p.innerHTML='<div class="guide">'+bongSvg()+'<div class="bubble">'+L.say+'</div></div>'+
   '<section class="box lesson'+(L.rong?" wide":"")+'"><div class="text"><h2>'+L.t+'</h2>'+L.html+'<div class="row" style="margin-top:10px"><button class="speak" id="spk">'+speakIcon+'Nghe Bông đọc</button></div></div><div class="figure">'+(L.fig?L.fig(photo):"")+'</div></section>'+
   dots+'<div class="split"><button class="btn alt" id="prev" '+(lessonIdx===0?"disabled":"")+'>‹ Trước</button><button class="btn warm" id="next">'+(lessonIdx===H.length-1?"Xong bài!":"Tiếp theo ›")+'</button></div>';
  $("#spk").onclick=function(){var tmp=el("div",null,L.say+" . "+L.html);speak(tmp.textContent)};
  $("#prev").onclick=function(){if(lessonIdx>0){lessonIdx--;goTab("hoc")}};
  $("#next").onclick=function(){
    if(!pr.lessonDone[lessonIdx]){pr.lessonDone[lessonIdx]=1;addStars(2)}
    if(lessonIdx<H.length-1){lessonIdx++;goTab("hoc")}
    else{if(Object.keys(pr.lessonDone).length>=H.length)award("hoc");cheer(true);toast("Con học xong cả bài rồi! Sang tab Thời gian nhé.");save()}
  };
};

/* ---------- kéo thả chung ---------- */
var selected=null;
function makeDraggable(chip,onDrop){
  chip.addEventListener("pointerdown",function(e){
    if(chip.dataset.locked)return;e.preventDefault();
    var sx=e.clientX,sy=e.clientY,ghost=null,moved=false,hot=null;
    chip.setPointerCapture&&chip.setPointerCapture(e.pointerId);
    function mv(ev){var dx=ev.clientX-sx,dy=ev.clientY-sy;
      if(!moved&&Math.hypot(dx,dy)>8){moved=true;ghost=chip.cloneNode(true);ghost.classList.add("ghost");ghost.style.width=chip.offsetWidth+"px";document.body.appendChild(ghost);chip.style.opacity=".3"}
      if(moved){ghost.style.left=(ev.clientX-chip.offsetWidth/2)+"px";ghost.style.top=(ev.clientY-30)+"px";var t=document.elementFromPoint(ev.clientX,ev.clientY);var d=t&&t.closest("[data-drop]");if(hot&&hot!==d)hot.classList.remove("hot");if(d){d.classList.add("hot");hot=d}}}
    function up(ev){chip.removeEventListener("pointermove",mv);chip.removeEventListener("pointerup",up);chip.removeEventListener("pointercancel",up);if(hot)hot.classList.remove("hot");
      if(moved){ghost.remove();chip.style.opacity="";var t=document.elementFromPoint(ev.clientX,ev.clientY);var d=t&&t.closest("[data-drop]");if(d)onDrop(chip,d)}
      else{if(selected===chip){chip.classList.remove("sel");selected=null}else{if(selected)selected.classList.remove("sel");selected=chip;chip.classList.add("sel")}}}
    chip.addEventListener("pointermove",mv);chip.addEventListener("pointerup",up);chip.addEventListener("pointercancel",up);
  });
}
function tapDrop(zone,onDrop){zone.addEventListener("click",function(e){if(selected&&!e.target.closest(".chip")){var c=selected;c.classList.remove("sel");selected=null;onDrop(c,zone)}})}
function placeInto(chip,zone){var pool=zone.closest(".panel").querySelector(".pool");
  if(zone.dataset.drop!=="pool"&&!zone.dataset.multi){var old=zone.querySelector(".chip");if(old&&old!==chip)pool.appendChild(old)}
  (zone.querySelector(".dz")||zone).appendChild(chip);zone.classList.remove("ok","no");}

/* ---------- Thời gian ---------- */
var tlMode=1;
VIEWS.tl=function(p){
  p.innerHTML='<div class="guide">'+bongSvg()+'<div class="bubble" id="tlSay"></div></div><div class="row"><button class="btn '+(tlMode===1?"":"alt")+'" id="m1">Màn 1: Gắn năm</button><button class="btn '+(tlMode===2?"":"alt")+'" id="m2">Màn 2: Xếp thứ tự</button></div><div id="tlBody"></div>';
  $("#m1").onclick=function(){tlMode=1;goTab("tl")};$("#m2").onclick=function(){tlMode=2;goTab("tl")};
  if(tlMode===1)tl1();else tl2();
};
function tl1(){
  var TL=cur.thoiGian.slots,n=TL.length;
  $("#tlSay").innerHTML="Kéo từng thẻ sự kiện vào đúng <b>mốc</b> trên mũi tên. Hoặc chạm thẻ rồi chạm ô. Xếp xong bấm <b>Kiểm tra</b>!"+(cur.thoiGian.meo?" "+cur.thoiGian.meo:"");
  var b=$("#tlBody");
  b.innerHTML='<div class="box"><div class="tl-wrap"><div class="tl" style="min-width:'+Math.max(760,n*150)+'px"><div class="tl-arrow"></div><div class="slots" style="grid-template-columns:repeat('+n+',1fr)">'+TL.map(function(x,i){return '<div class="slot"><span class="yr">'+x.y+'</span><div class="drop" data-drop="'+i+'"></div></div>'}).join("")+'</div></div></div></div><div class="pool" data-drop="pool"></div><div class="row"><button class="btn warm" id="chk">Kiểm tra</button><button class="btn alt" id="rs">Chơi lại</button></div><div class="feedback" id="fb"></div>';
  var pool=$(".pool",b);
  shuffle(TL.map(function(x,i){return i})).forEach(function(i){var c=el("div",{class:"chip tap","data-id":i,tabindex:"0"},TL[i].e);pool.appendChild(c);makeDraggable(c,placeInto)});
  b.querySelectorAll("[data-drop]").forEach(function(z){tapDrop(z,placeInto)});
  $("#rs").onclick=function(){goTab("tl")};
  $("#chk").onclick=function(){var right=0,filled=0;b.querySelectorAll(".drop").forEach(function(z){var c=z.querySelector(".chip");z.classList.remove("ok","no");if(!c)return;filled++;if(c.dataset.id===z.dataset.drop){right++;z.classList.add("ok");c.dataset.locked=1}else z.classList.add("no")});
    var fb=$("#fb"),pr=P();
    if(right===n){fb.className="feedback good";fb.textContent="Đúng hết "+n+"/"+n+"! Con nhớ mốc thời gian giỏi quá!";cheer(true);if(!pr.best.tl){pr.best.tl=1;addStars(10)}award("tl")}
    else{fb.className="feedback bad";fb.textContent="Đúng "+right+"/"+n+". "+(filled<n?"Còn ô trống đó! ":"")+"Kéo thẻ ô đỏ ra chỗ khác thử lại nhé.";cheer(false)}};
}
function tl2(){
  var ORD=cur.thoiGian.thuTu;
  $("#tlSay").innerHTML="Chạm vào các sự kiện theo thứ tự <b>từ xưa nhất đến gần nhất</b>. Chạm lại để bỏ chọn.";
  var b=$("#tlBody");var order=[];var items=shuffle(ORD.map(function(x,i){return i}));
  function draw(done){
    b.innerHTML='<div class="order">'+items.map(function(i){var k=order.indexOf(i);var cls="ord"+(k>=0?" picked":"");if(done)cls+=(k===i?" right":" wrong");return '<button class="'+cls+'" data-i="'+i+'"><span class="n">'+(k>=0?k+1:"")+'</span><span>'+ORD[i].e+'</span>'+(done?'<span class="when">'+ORD[i].w+'</span>':"")+'</button>'}).join("")+'</div><div class="row" style="margin-top:12px"><button class="btn alt" id="rs2">Chơi lại</button></div><div class="feedback" id="fb2"></div>';
    $("#rs2").onclick=function(){goTab("tl")};if(done)return;
    b.querySelectorAll(".ord").forEach(function(btn){btn.onclick=function(){var i=+btn.dataset.i;var k=order.indexOf(i);if(k>=0)order.splice(k,1);else order.push(i);if(order.length===ORD.length)finish();else draw(false)}});
  }
  function finish(){draw(true);var right=order.filter(function(v,k){return v===k}).length;var fb=$("#fb2"),pr=P();
    if(right===ORD.length){fb.className="feedback good";fb.textContent="Hoàn hảo "+right+"/"+ORD.length+"! Xem mốc thời gian ở bên phải nhé.";cheer(true);if(!pr.best.ord){pr.best.ord=1;addStars(10)}award("ord")}
    else{fb.className="feedback bad";fb.textContent="Đúng vị trí "+right+"/"+ORD.length+". Xem mốc bên phải rồi chơi lại nhé!";cheer(false)}}
  draw(false);
}

/* ---------- Trò xếp (tháp hoặc nhóm) ---------- */
VIEWS.xep=function(p){
  var X=cur.xep,G=X.nhom,isThap=X.kieu==="thap";
  var items=isThap?G.map(function(g,i){return {t:"<b>"+g.n+"</b>"+(g.d?"<br><span style='font-weight:500;font-size:14px'>"+g.d+"</span>":""),g:i}}):X.the.map(function(t){return {t:t[0],g:t[1]}});
  var board=isThap?'<div class="pyr">'+G.map(function(g,i){return '<div class="lvl drop" data-drop="'+i+'" style="width:'+(40+i*(60/Math.max(1,G.length-1)))+'%;background:'+g.c+'"></div>'}).join("")+'</div>'
    :'<div class="buckets" style="grid-template-columns:repeat('+G.length+',minmax(0,1fr))">'+G.map(function(g,i){return '<div class="bucket drop" data-drop="'+i+'" data-multi="1" style="--bc:'+g.c+'"><div class="bh">'+(g.icon||"")+'<b>'+g.n+'</b>'+(g.d?'<span>'+g.d+'</span>':"")+'</div><div class="dz"></div></div>'}).join("")+'</div>';
  p.innerHTML='<div class="guide">'+bongSvg()+'<div class="bubble">'+X.say+'</div></div><div class="box">'+board+'</div><div class="pool" data-drop="pool"></div><div class="row"><button class="btn warm" id="chk">Kiểm tra</button><button class="btn alt" id="rs">Chơi lại</button></div><div class="feedback" id="fb"></div><div class="note" id="explain" hidden></div>';
  var pool=$(".pool",p);
  shuffle(items.map(function(_,i){return i})).forEach(function(i){var c=el("div",{class:"chip","data-id":String(items[i].g)},items[i].t);pool.appendChild(c);makeDraggable(c,placeInto)});
  p.querySelectorAll("[data-drop]").forEach(function(z){tapDrop(z,placeInto)});
  $("#rs").onclick=function(){goTab("xep")};
  $("#chk").onclick=function(){var right=0,placed=0;
    p.querySelectorAll(".drop").forEach(function(z){z.classList.remove("ok","no");var bad=false;z.querySelectorAll(".chip").forEach(function(c){placed++;if(c.dataset.id===z.dataset.drop){right++;c.dataset.locked=1;c.classList.add("okc")}else{bad=true;c.classList.add("noc")}});if(z.querySelector(".chip"))z.classList.add(bad?"no":"ok")});
    setTimeout(function(){p.querySelectorAll(".noc").forEach(function(c){c.classList.remove("noc");pool.appendChild(c)})},900);
    var fb=$("#fb"),pr=P();
    if(right===items.length){fb.className="feedback good";fb.textContent=X.dung||"Xếp đúng hết rồi!";cheer(true);if(!pr.best.xep){pr.best.xep=1;addStars(8)}award("xep");if(X.giaiThich){var ex=$("#explain");ex.hidden=false;ex.innerHTML=X.giaiThich}}
    else{fb.className="feedback bad";fb.textContent="Đúng "+right+"/"+items.length+". Thẻ sai sẽ quay về chỗ cũ, thử lại nhé!";cheer(false)}};
};

/* ---------- Thẻ nhớ ---------- */
VIEWS.the=function(p){
  var CARDS=cur.the,pr=P();
  p.innerHTML='<div class="guide">'+bongSvg()+'<div class="bubble">Chạm để lật thẻ. Nhớ rồi thì bấm <b>Nhớ rồi</b>, thẻ chuyển xanh. Con đã nhớ <b id="kn">'+Object.keys(pr.known).length+'</b>/'+CARDS.length+' thẻ.</div></div><div class="row"><button class="btn alt" id="mix">Xáo thẻ</button><button class="btn alt" id="reset">Học lại từ đầu</button></div><div class="cards" id="cards"></div>';
  var order=CARDS.map(function(_,i){return i});
  function draw(){var w=$("#cards");w.innerHTML="";order.forEach(function(i){
    var c=el("div",{class:"fc"+(pr.known[i]?" known":"")});
    c.innerHTML='<div class="in"><div class="face front"><span class="tag">'+(i+1)+'</span>'+CARDS[i][0]+'<small>Chạm để lật</small></div><div class="face back">'+(CARDS[i][2]&&cur.ill[CARDS[i][2]]?'<div class="cimg">'+cur.ill[CARDS[i][2]]()+'</div>':'')+'<div>'+CARDS[i][1]+'</div><button class="btn" style="font-size:16px;min-height:44px;padding:6px 14px">'+(pr.known[i]?"Ôn lại":"Nhớ rồi")+'</button></div></div>';
    c.onclick=function(e){if(e.target.closest("button")){e.stopPropagation();if(pr.known[i])delete pr.known[i];else{pr.known[i]=1;addStars(1);beep("good")}save();$("#kn").textContent=Object.keys(pr.known).length;if(Object.keys(pr.known).length===CARDS.length)award("the");c.classList.toggle("known",!!pr.known[i]);e.target.textContent=pr.known[i]?"Ôn lại":"Nhớ rồi";setTimeout(function(){c.classList.remove("flip")},400);return}c.classList.toggle("flip")};
    w.appendChild(c)})}
  $("#mix").onclick=function(){order=shuffle(order);draw()};
  $("#reset").onclick=function(){pr.known={};save();goTab("the")};
  draw();
};

/* ---------- Bản đồ ---------- */
var mapMode="kham",mapIdx=0;
VIEWS.map=function(p){
  var maps=cur.banDo;if(!Array.isArray(maps))maps=[maps];if(mapIdx>=maps.length)mapIdx=0;var B=maps[mapIdx];
  p.innerHTML='<div class="guide">'+bongSvg()+'<div class="bubble" id="mapSay"></div></div>'+(maps.length>1?'<div class="row">'+maps.map(function(m,i){return '<button class="btn '+(i===mapIdx?"pink":"alt")+'" data-mi="'+i+'">'+m.ten+'</button>'}).join("")+'</div>':'')+'<div class="row"><button class="btn '+(mapMode==="kham"?"":"alt")+'" id="mk">Khám phá</button><button class="btn '+(mapMode==="tim"?"":"alt")+'" id="mt">Trò chơi: Tìm nơi</button></div><div class="mapgrid"><div class="mapbox" id="mb" style="--ar:'+(B.M.W/B.M.H)+'"></div><div class="box" id="side"></div></div>';
  p.querySelectorAll("[data-mi]").forEach(function(b){b.onclick=function(){mapIdx=+b.dataset.mi;goTab("map")}});
  $("#mk").onclick=function(){mapMode="kham";goTab("map")};$("#mt").onclick=function(){mapMode="tim";goTab("map")};
  if(mapMode==="kham")mapExplore(B);else mapGame(B);
};
function pinsSvg(B){return B.places.map(function(pl){return '<g class="pin" data-id="'+pl.id+'"><circle class="c" cx="'+pl.x+'" cy="'+pl.y+'" r="11" fill="rgba(217,79,138,.3)" stroke="#d94f8a" stroke-width="3"/></g>'}).join("")}
function mapExplore(B){
  $("#mapSay").innerHTML="Đây là lược đồ Bông vẽ lại theo sách. Chạm vào các <b>chấm hồng</b> để xem mỗi nơi có gì đặc biệt.";
  $("#mb").innerHTML=B.svg("full",pinsSvg(B));
  $("#side").innerHTML='<h3 class="sub">Chạm một chấm trên bản đồ</h3><p class="hint">'+(B.goiY||"")+'</p>';
  $("#mb").querySelectorAll(".pin").forEach(function(g){g.addEventListener("click",function(){var pl=B.places.filter(function(x){return x.id===g.dataset.id})[0];$("#mb").querySelectorAll(".pin circle").forEach(function(c){c.setAttribute("r",11)});g.querySelector("circle").setAttribute("r",18);$("#side").innerHTML='<h3 class="sub">'+pl.n+'</h3><p>'+pl.i+'</p>'+(pl.img?photo(pl.img,pl.cap||pl.n):"")+'<button class="speak" id="ps">'+speakIcon+'Nghe</button>';$("#ps").onclick=function(){speak(pl.n+". "+pl.i)}})});
}
function mapGame(B){
  var qs=shuffle(B.places).slice(0,Math.min(8,B.places.length)),k=0,score=0,tries=0;
  $("#mapSay").innerHTML="Bản đồ <b>không có chữ</b>! Bông đọc tên, con <b>chạm đúng chỗ</b> trên bản đồ nhé.";
  $("#mb").innerHTML=B.svg("blank",'<g id="mk"></g>');var svg=$("#mb svg");
  function ask(){if(k>=qs.length)return end();tries=0;$("#side").innerHTML='<p class="hint">Câu '+(k+1)+'/'+qs.length+' · Đúng: '+score+'</p><div class="progress"><i style="width:'+(k/qs.length*100)+'%"></i></div><p>Tìm:</p><div class="prompt">'+qs[k].n+'</div><div class="feedback" id="mf"></div>';speakQuiet(qs[k].n)}
  function end(){$("#side").innerHTML='<h3 class="sub">Con tìm đúng '+score+'/'+qs.length+' nơi!</h3><p>'+(score>=8?"Thần bản đồ đây rồi!":"Chơi lại để thành Thần bản đồ nhé.")+'</p><button class="btn warm" id="again">Chơi lại</button>';$("#again").onclick=function(){goTab("map")};if(score>=8)award("map");addStars(score)}
  svg.addEventListener("click",function(e){if(k>=qs.length)return;
    var pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;var q=pt.matrixTransform(svg.getScreenCTM().inverse());
    var t=qs[k];var d=Math.hypot(q.x-t.x,q.y-t.y);var mk=$("#mk",svg);
    if(d<=t.r){mk.innerHTML='<circle cx="'+t.x+'" cy="'+t.y+'" r="14" fill="#2e9e5b" stroke="#fff" stroke-width="4"/><text class="maplabel" x="'+t.x+'" y="'+(t.y-22)+'" text-anchor="middle" font-size="20" fill="#1f6b3a">'+t.n+'</text>';if(tries===0)score++;cheer(true);$("#mf").className="feedback good";$("#mf").textContent="Đúng rồi!";k++;setTimeout(ask,1100)}
    else{tries++;cheer(false);mk.innerHTML='<circle cx="'+q.x+'" cy="'+q.y+'" r="9" fill="#d6453d"/>';$("#mf").className="feedback warm";
      if(tries>=2){mk.innerHTML+='<circle cx="'+t.x+'" cy="'+t.y+'" r="'+t.r+'" fill="rgba(242,154,31,.3)" stroke="#f29a1f" stroke-width="4" stroke-dasharray="8 6"/>';$("#mf").textContent="Gợi ý: ở trong vòng cam!"}
      else{var dir=(Math.abs(q.y-t.y)>Math.abs(q.x-t.x))?(q.y>t.y?"lên phía trên (bắc)":"xuống phía dưới (nam)"):(q.x>t.x?"sang trái (tây)":"sang phải (đông)");$("#mf").textContent="Chưa đúng, thử "+dir+"!"}}});
  ask();
}

/* ---------- Đố vui ---------- */
var quiz=null;
VIEWS.quiz=function(p){
  if(!quiz||quiz.done){var QN=cur.doSo,QC=cur.tracNghiem;
    var a=shuffle(QN).slice(0,5).map(function(q){return {t:"n",q:q}});
    var pics=shuffle(QC.filter(function(q){return /^IMG:/.test(q[0])})).slice(0,2);
    var b=pics.concat(shuffle(QC.filter(function(q){return !/^IMG:/.test(q[0])})).slice(0,10-a.length-pics.length)).map(function(q){return {t:"c",q:q}});
    quiz={list:shuffle(a.concat(b)),k:0,pts:0,done:false}}
  qRender(p);
};
function qRender(p){
  p=p||$("#panel");var pr=P(),max=quiz.list.length*3;
  if(quiz.k>=quiz.list.length){quiz.done=true;var best=pr.best.quiz||0;if(quiz.pts>best)pr.best.quiz=quiz.pts;addStars(quiz.pts);if(quiz.pts>=25)award("quiz");
    p.innerHTML='<div class="guide">'+bongSvg("jump")+'<div class="bubble">Con được <b>'+quiz.pts+'/'+max+' sao</b> trong lượt này! '+(quiz.pts>=25?"Đúng là Vua con số!":"Chơi thêm lượt nữa để đạt từ 25 sao nhé.")+'</div></div><div class="row"><button class="btn warm" id="again">Chơi lượt mới</button></div><p class="hint">Kỉ lục: '+pr.best.quiz+' sao</p>';
    $("#again").onclick=function(){quiz=null;goTab("quiz")};return}
  var it=quiz.list[quiz.k];
  var head='<div class="row"><span class="hint">Câu '+(quiz.k+1)+'/'+quiz.list.length+' · Sao lượt này: <b>'+quiz.pts+'</b></span></div><div class="progress"><i style="width:'+(quiz.k/quiz.list.length*100)+'%"></i></div>';
  if(it.t==="c"){
    var opts=shuffle(it.q.slice(1));var qi=null,qt=it.q[0];var mm=/^IMG:(\w+)\|(.*)$/.exec(qt);if(mm){qi=mm[1];qt=mm[2]}
    p.innerHTML='<div class="guide">'+bongSvg()+'<div class="bubble">Chọn đáp án đúng nhé! Đúng ngay lần đầu được <b>3 sao</b>.</div></div><div class="box qcard">'+head+(qi&&cur.ill[qi]?'<div class="qimg">'+cur.ill[qi]()+'</div>':'')+'<div class="qtext">'+qt+'</div><div class="opts">'+opts.map(function(o){return '<button class="opt">'+o+'</button>'}).join("")+'</div><div class="feedback" id="qf"></div></div>';
    var tries=0;
    p.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){if(b.disabled)return;if(b.textContent===it.q[1]){b.classList.add("right");var pts=tries===0?3:tries===1?1:0;quiz.pts+=pts;$("#qf").className="feedback good";$("#qf").textContent="Chính xác! +"+pts+" sao";cheer(true);p.querySelectorAll(".opt").forEach(function(x){x.disabled=true});next()}else{tries++;b.classList.add("wrong");b.disabled=true;$("#qf").className="feedback bad";$("#qf").textContent="Chưa đúng, chọn lại nào!";cheer(false)}}});
  }else{
    var val="",tries2=0,ans=it.q[1];
    p.innerHTML='<div class="guide">'+bongSvg()+'<div class="bubble">Trò <b>đoán số</b>! Con có <b>3 lượt</b>, Bông sẽ mách “cao quá” hay “thấp quá”.</div></div><div class="box qcard">'+head+'<div class="qtext">'+it.q[0]+'</div><div class="screen" id="scr">&nbsp;</div><div class="keypad">'+[1,2,3,4,5,6,7,8,9,"Xoá",0,"Đoán"].map(function(k){return '<button class="key'+(k==="Đoán"?" go":"")+'" data-k="'+k+'" '+(typeof k==="string"?'style="font-size:22px"':"")+'>'+k+'</button>'}).join("")+'</div><div class="feedback" id="qf"></div></div>';
    var scr=$("#scr");
    function show(){scr.innerHTML=val?Number(val).toLocaleString("vi-VN")+(it.q[2]&&it.q[2]!=="thế kỉ"?' <span style="font-size:22px">'+it.q[2]+'</span>':""):"&nbsp;"}
    function lock(){p.querySelectorAll(".key").forEach(function(x){x.disabled=true})}
    p.querySelectorAll(".key").forEach(function(b){b.onclick=function(){var k=b.dataset.k;if(b.disabled)return;
      if(k==="Xoá"){val=val.slice(0,-1);show();return}
      if(k==="Đoán"){if(!val)return;var g=Number(val);var f=$("#qf");
        if(g===ans){var pts=tries2===0?3:tries2===1?2:1;quiz.pts+=pts;f.className="feedback good";f.textContent="Chuẩn luôn! +"+pts+" sao";cheer(true);lock();next();return}
        tries2++;cheer(false);
        if(tries2>=3){f.className="feedback bad";f.innerHTML="Đáp án là <b>"+ans.toLocaleString("vi-VN")+" "+it.q[2]+"</b>. Nhớ nhé!";lock();next();return}
        f.className="feedback warm";f.textContent=(g>ans?"Cao quá! ":"Thấp quá! ")+"Còn "+(3-tries2)+" lượt.";val="";show();return}
      if(val.length<7){val=(val+k).replace(/^0+(?=\d)/,"");show()}}});
  }
  function next(){var b=el("button",{class:"btn warm",style:"align-self:flex-end"},"Câu tiếp ›");b.onclick=function(){quiz.k++;qRender()};p.querySelector(".qcard").appendChild(b)}
}

/* ---------- Vẽ ---------- */
var COLORS=["#2b2340","#d6453d","#f29a1f","#f6d33c","#4caf6a","#3f8fd4","#2f4fa8","#7b4fc4","#f47fae","#8a5432"];
var pen={c:COLORS[0],w:8,erase:false,bg:"trang"};
VIEWS.ve=function(p){
  var IDEAS=cur.yTuongVe,idea=IDEAS[Math.floor(Math.random()*IDEAS.length)];
  p.innerHTML='<div class="guide">'+bongSvg()+'<div class="bubble">Gợi ý hôm nay: <b id="idea">'+idea+'</b>. <button class="speak" id="newIdea" style="margin-left:6px">Gợi ý khác</button></div></div>'+
   '<div class="drawgrid"><div class="canvaswrap" id="cw"><canvas id="bgc"></canvas><canvas id="cv"></canvas></div><div class="tools box">'+
   '<div class="swatches">'+COLORS.map(function(c){return '<button class="sw'+(c===pen.c&&!pen.erase?" on":"")+'" data-c="'+c+'" style="background:'+c+'" aria-label="Màu"></button>'}).join("")+'</div>'+
   '<div class="sizes">'+[4,8,16,28].map(function(w){return '<button class="sz'+(w===pen.w?" on":"")+'" data-w="'+w+'" aria-label="Cỡ bút '+w+'"><i style="width:'+Math.max(6,w)+'px;height:'+Math.max(6,w)+'px"></i></button>'}).join("")+'</div>'+
   '<div class="split"><button class="btn alt" id="er">Tẩy</button><button class="btn alt" id="undo">Hoàn tác</button></div>'+
   '<div><span class="hint">Nền vẽ:</span><div class="split" style="margin-top:6px"><button class="btn alt" data-bg="trang" style="font-size:16px">Trắng</button><button class="btn alt" data-bg="bando" style="font-size:16px">Bản đồ mờ</button></div></div>'+
   '<button class="btn alt" id="clr">Xoá hết</button><button class="btn pink" id="keep">Cất vào bộ sưu tập</button></div></div>'+
   '<h3 class="sub">Bộ sưu tập của con</h3><p class="hint">Muốn lưu vào Ảnh trên iPad: chạm giữ vào bức tranh rồi chọn “Lưu vào Ảnh”.</p><div class="gallery" id="gal"></div>';
  var cw=$("#cw"),cv=$("#cv"),bgc=$("#bgc"),ctx=cv.getContext("2d"),bctx=bgc.getContext("2d");
  var dpr=Math.min(window.devicePixelRatio||1,2),W,H,hist=[];
  function size(){var r=cw.getBoundingClientRect();W=r.width;H=r.height;[cv,bgc].forEach(function(c){c.width=W*dpr;c.height=H*dpr});ctx.setTransform(dpr,0,0,dpr,0,0);bctx.setTransform(dpr,0,0,dpr,0,0);drawBg()}
  function drawBg(){bctx.fillStyle="#fff";bctx.fillRect(0,0,W,H);if(pen.bg==="bando"){var B=Array.isArray(cur.banDo)?cur.banDo[0]:cur.banDo;var mw=B.M.W,mh=B.M.H;var src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(B.svg("blank").replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="'+mw+'" height="'+mh+'" '));var im=new Image();im.onload=function(){bctx.globalAlpha=.35;var s=Math.min(W/mw,H/mh);bctx.drawImage(im,(W-mw*s)/2,(H-mh*s)/2,mw*s,mh*s);bctx.globalAlpha=1};im.src=src}}
  size();
  var drawing=false,last=null;
  cv.addEventListener("pointerdown",function(e){e.preventDefault();drawing=true;cv.setPointerCapture(e.pointerId);try{hist.push(ctx.getImageData(0,0,cv.width,cv.height));if(hist.length>20)hist.shift()}catch(_){}var r=cv.getBoundingClientRect();last={x:e.clientX-r.left,y:e.clientY-r.top};dot(last,e)});
  cv.addEventListener("pointermove",function(e){if(!drawing)return;var r=cv.getBoundingClientRect();var pts=e.getCoalescedEvents?e.getCoalescedEvents():[e];pts.forEach(function(ev){var q={x:ev.clientX-r.left,y:ev.clientY-r.top};line(last,q,ev);last=q})});
  ["pointerup","pointercancel","pointerleave"].forEach(function(t){cv.addEventListener(t,function(){drawing=false})});
  function width(e){var pr=(e.pointerType==="pen"&&e.pressure)?(.4+e.pressure):1;return pen.w*pr}
  function style(e){ctx.globalCompositeOperation=pen.erase?"destination-out":"source-over";ctx.strokeStyle=ctx.fillStyle=pen.c;ctx.lineWidth=width(e);ctx.lineCap=ctx.lineJoin="round"}
  function dot(q,e){style(e);ctx.beginPath();ctx.arc(q.x,q.y,width(e)/2,0,7);ctx.fill()}
  function line(a,b,e){style(e);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  p.querySelectorAll(".sw").forEach(function(b){b.onclick=function(){pen.c=b.dataset.c;pen.erase=false;p.querySelectorAll(".sw").forEach(function(x){x.classList.toggle("on",x===b)});$("#er").classList.add("alt")}});
  p.querySelectorAll(".sz").forEach(function(b){b.onclick=function(){pen.w=+b.dataset.w;p.querySelectorAll(".sz").forEach(function(x){x.classList.toggle("on",x===b)})}});
  $("#er").onclick=function(){pen.erase=!pen.erase;this.classList.toggle("alt",!pen.erase);p.querySelectorAll(".sw").forEach(function(x){x.classList.toggle("on",!pen.erase&&x.dataset.c===pen.c)})};
  $("#undo").onclick=function(){var h=hist.pop();if(h)ctx.putImageData(h,0,0)};
  $("#clr").onclick=function(){try{hist.push(ctx.getImageData(0,0,cv.width,cv.height))}catch(_){}ctx.clearRect(0,0,W,H)};
  p.querySelectorAll("[data-bg]").forEach(function(b){b.onclick=function(){pen.bg=b.dataset.bg;drawBg()}});
  $("#newIdea").onclick=function(){$("#idea").textContent=IDEAS[Math.floor(Math.random()*IDEAS.length)]};
  $("#keep").onclick=function(){var out=document.createElement("canvas");var sc=Math.min(1,800/W);out.width=W*sc;out.height=H*sc;var o=out.getContext("2d");o.drawImage(bgc,0,0,out.width,out.height);o.drawImage(cv,0,0,out.width,out.height);
    var url=out.toDataURL("image/jpeg",.8);S.drawings.unshift(url);S.drawings=S.drawings.slice(0,8);save();award("ve");addStars(3);cheer(true);gal();toast("Đã cất tranh vào bộ sưu tập!")};
  function gal(){$("#gal").innerHTML=S.drawings.length?S.drawings.map(function(u){return '<img src="'+u+'" alt="Tranh con vẽ">'}).join(""):'<p class="hint">Chưa có tranh nào. Vẽ xong bấm “Cất vào bộ sưu tập” nhé.</p>'}
  gal();
  var rt;window.onresize=function(){if(curTab!=="ve"||!cur||cur.kiemTra)return;clearTimeout(rt);rt=setTimeout(function(){var keep=document.createElement("canvas");keep.width=cv.width;keep.height=cv.height;keep.getContext("2d").drawImage(cv,0,0);size();ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(keep,0,0,cv.width,cv.height);ctx.restore()},200)};
};

/* ---------- khởi động ---------- */
function route(){var h=(location.hash||"").replace("#","");if(LIST.some(function(x){return x.id===h&&x.loai==="kiemtra"})){openBai(h);return}var m=/^(bai-\d+)(?:-(\w+))?$/.exec(h);if(m&&LIST.some(function(x){return x.id===m[1]}))openBai(m[1],m[2]||"hoc");else showMenu()}
route();
})();
