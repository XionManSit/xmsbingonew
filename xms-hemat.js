(function(){
var css = document.createElement('style');
css.textContent = '*,*::before,*::after{animation:none!important;transition:none!important;box-shadow:none!important;text-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;scroll-behavior:auto!important}' +
'.xms-confetti,.xms-spark,.xms-emoji-terbang,.xms-v36-balloon,.xms-v36-coin,.xms-v36-ripple,#xmsV36Fx,#xmsV36Flash,#xmsV38Tepi,#xmsV39Disko{display:none!important}' +
'.cell:not(.mark):not(.free):not(.kena){color:#111!important;-webkit-text-fill-color:#111!important}';
document.head.appendChild(css);
['hujanKoin','kembangApi','balon','confettiBurst','hujanEmoji','disko','kilat','goyangLayar','ledakanBintang','hurufJatuh','chaseMulai','flash','pecahTombol'].forEach(function(n){
if(typeof window[n] === 'function') window[n] = function(){};
});
})();

/* V128: pilihan tema (disimpan di HP masing-masing) */
(function(){
var T={
neon:{nama:'🎮 Neon Gaming',bg:'#0a0330'},
rapi:{nama:'🌙 Neon Rapi',bg:'#0b1020',
 v:{'bg-page':'linear-gradient(180deg,#0b1020,#0f172a)','text-main':'#f1f5f9','text-muted':'#94a3b8','card-bg':'#121a33','card-border':'rgba(56,189,248,.4)','card-shadow':'none','tile-bg':'#0f172a','tile-border':'rgba(56,189,248,.4)','tile-text':'#f1f5f9','linkbox-bg':'#0f172a','accent':'#38bdf8','btn-sec-bg':'#1e293b','btn-sec-text':'#38bdf8','btn-dis-bg':'#1e293b','btn-dis-text':'#64748b','input-bg':'#0f172a','input-border':'rgba(56,189,248,.45)','input-ro-bg':'#111a30','modal-bg':'#121a33','placeholder-color':'#64748b','on-accent':'#04121c'},
 h1:'linear-gradient(90deg,#38bdf8,#818cf8)'},
ceria:{nama:'☀️ Terang Ceria',bg:'#fff3c4',
 v:{'bg-page':'linear-gradient(180deg,#fff3c4 0%,#ffe0f0 55%,#d6efff 100%)','text-main':'#2a1450','text-muted':'#5b4b8a','card-bg':'#ffffff','card-border':'#ff7ab8','card-shadow':'none','tile-bg':'#ffffff','tile-border':'#ff7ab8','tile-text':'#2a1450','linkbox-bg':'#fff3c4','accent':'#d6197f','btn-sec-bg':'#ffe0f0','btn-sec-text':'#b0136e','btn-dis-bg':'#e5e0f0','btn-dis-text':'#8a84a8','input-bg':'#ffffff','input-border':'#ff7ab8','input-ro-bg':'#f6efff','modal-bg':'#ffffff','placeholder-color':'#8b7bb5','on-accent':'#ffffff','danger-text':'#c0143c','warn-text':'#9a6700','ok-text':'#15803d'},
 h1:'linear-gradient(90deg,#f97316,#ec4899,#8b5cf6)'},
minimal:{nama:'⬜ Minimalis',bg:'#f3f4f6',
 v:{'bg-page':'#f3f4f6','text-main':'#111827','text-muted':'#4b5563','card-bg':'#ffffff','card-border':'#d1d5db','card-shadow':'none','tile-bg':'#ffffff','tile-border':'#d1d5db','tile-text':'#111827','linkbox-bg':'#f9fafb','accent':'#2563eb','btn-sec-bg':'#e5e7eb','btn-sec-text':'#1f2937','btn-dis-bg':'#e5e7eb','btn-dis-text':'#9ca3af','input-bg':'#ffffff','input-border':'#9ca3af','input-ro-bg':'#f3f4f6','modal-bg':'#ffffff','placeholder-color':'#9ca3af','on-accent':'#ffffff','danger-text':'#b91c1c','warn-text':'#92400e','ok-text':'#15803d'},
 h1:'linear-gradient(90deg,#111827,#374151)'},
retro:{nama:'🎱 Retro Bingo',bg:'#2a0a0a',
 v:{'bg-page':'linear-gradient(180deg,#5a1010 0%,#2a0a0a 100%)','text-main':'#fff3c4','text-muted':'#f2cf86','card-bg':'#3d0f0f','card-border':'#facc15','card-shadow':'none','tile-bg':'#4a1212','tile-border':'#facc15','tile-text':'#fff3c4','linkbox-bg':'#2f0b0b','accent':'#facc15','btn-sec-bg':'#5a1a1a','btn-sec-text':'#facc15','btn-dis-bg':'#3a1c1c','btn-dis-text':'#a78b6b','input-bg':'#2a0a0a','input-border':'#facc15','input-ro-bg':'#341010','modal-bg':'#3d0f0f','placeholder-color':'#b79a6a','on-accent':'#2a0a0a'},
 h1:'linear-gradient(90deg,#facc15,#ef4444,#22c55e)'}
};
var css='';
Object.keys(T).forEach(function(id){var t=T[id];if(!t.v)return;
 var s='html[data-tema="'+id+'"]';
 css+=s+'{'+Object.keys(t.v).map(function(k){return '--'+k+':'+t.v[k]}).join(';')+'}';
 css+=s+' body{background:var(--bg-page)!important;color:var(--text-main)!important}';
 css+=s+' h1.judul-utama{background:'+t.h1+'!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;filter:none!important}';
});
var st=document.createElement('style');st.id='xmsTemaCss';st.textContent=css;document.head.appendChild(st);
function ambil(){var x='rapi';try{x=localStorage.getItem('xms_tema')||'rapi'}catch(e){}return T[x]?x:'rapi';}
function terap(id){if(!T[id])id='rapi';document.documentElement.setAttribute('data-tema',id);
 try{var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',T[id].bg);}catch(e){}
 try{document.dispatchEvent(new CustomEvent('xmstema',{detail:id}))}catch(e){} }
window.xmsDaftarTema=T;
window.xmsTemaAktif=function(){return document.documentElement.getAttribute('data-tema')||'neon'};
window.xmsTerapTema=terap;
window.xmsSetTema=function(id){if(!T[id])return;try{localStorage.setItem('xms_tema',id)}catch(e){}terap(id);
 try{[].forEach.call(document.querySelectorAll('iframe'),function(f){try{f.contentWindow.xmsTerapTema&&f.contentWindow.xmsTerapTema(id)}catch(e){}})}catch(e){}};
window.addEventListener('storage',function(e){if(e.key==='xms_tema')terap(ambil())});
terap(ambil());
})();

/* V128: pilihan tata letak Beranda */
(function(){
var LY={kartu:{nama:'🃏 Kartu Rapi'},grid:{nama:'🔲 Kisi Ikon'},tab:{nama:'📱 Menu Bawah'}};
var B='html[data-layout="';
var c='';
/* kartu: Bantuan & Cara Main sejajar */
c+=B+'kartu"] #barisBantuan{display:flex!important;gap:8px}'+B+'kartu"] #barisBantuan button{flex:1;width:50%!important;margin:0!important;font-size:14px!important;padding:12px 6px!important}';
/* kisi: dua kolom */
c+=B+'grid"] #areaLoggedIn{display:grid!important;grid-template-columns:1fr 1fr;gap:10px;align-items:stretch}'
 +B+'grid"] #areaLoggedIn>*{margin:0!important;max-width:none!important;width:auto!important}'
 +B+'grid"] #areaLoggedIn>.xms-accent-yellow,'+B+'grid"] #areaLoggedIn>#menuRoleAdmin{grid-column:1/3}'
 +B+'grid"] #areaLoggedIn>.xms-accent-cyan p,'+B+'grid"] #areaLoggedIn>.xms-accent-magenta p,'+B+'grid"] #areaLoggedIn>.xms-accent-cyan .small,'+B+'grid"] #areaLoggedIn>.xms-accent-magenta .small{display:none!important}'
 +B+'grid"] #areaLoggedIn>.xms-accent-cyan,'+B+'grid"] #areaLoggedIn>.xms-accent-magenta{text-align:center;display:flex!important;flex-direction:column;justify-content:space-between;padding:14px 8px!important;min-height:150px;height:auto!important;align-self:stretch}'
 +B+'grid"] #areaLoggedIn>.xms-accent-cyan button,'+B+'grid"] #areaLoggedIn>.xms-accent-magenta button{font-size:13px!important;padding:12px 4px!important}'
 +B+'grid"] #barisBantuan{display:grid!important;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px!important}'+B+'grid"] #barisBantuan button{width:100%!important;margin:0!important;font-size:14px!important;padding:14px 6px!important}';
c+=B+'grid"] #areaLoggedIn>.xmsKartuPapan{flex-direction:column;text-align:center;justify-content:space-between}'+B+'grid"] #areaLoggedIn>.xmsKartuPapan p{display:none!important}'+B+'grid"] #areaLoggedIn>.xmsKartuPapan button{width:100%!important;margin-top:8px!important}';
/* tab: bilah bawah */
c+=B+'tab"] #barisBantuan{position:fixed!important;left:0;right:0;bottom:0;margin:0!important;display:flex!important;z-index:9000;background:var(--card-bg,#150838);border-top:2px solid var(--card-border,#00f0ff);padding:6px 6px calc(6px + env(safe-area-inset-bottom))}'
 +B+'tab"] #barisBantuan button{flex:1;width:50%!important;margin:0 3px!important;background:transparent!important;color:var(--text-main,#fff)!important;font-size:13px!important;padding:10px 4px!important;border-radius:10px!important;border:0!important;box-shadow:none!important}'
 +B+'tab"][data-view="landing"] #menuMelayangSatu{bottom:74px!important}'+B+'tab"] #menuMelayang{display:none!important}'
 +B+'tab"] body{padding-bottom:120px!important}';
var st=document.createElement('style');st.id='xmsLayoutCss';st.textContent=c;document.head.appendChild(st);
function ambil(){var x='tab';try{x=localStorage.getItem('xms_layout')||'tab'}catch(e){}return LY[x]?x:'tab';}
function terap(id){if(!LY[id])id='tab';document.documentElement.setAttribute('data-layout',id);}
window.xmsDaftarLayout=LY;
window.xmsLayoutAktif=function(){return document.documentElement.getAttribute('data-layout')||'kartu'};
window.xmsTerapLayout=terap;
window.xmsSetLayout=function(id){if(!LY[id])return;try{localStorage.setItem('xms_layout',id)}catch(e){}terap(id);
 try{[].forEach.call(document.querySelectorAll('iframe'),function(f){try{f.contentWindow.xmsTerapLayout&&f.contentWindow.xmsTerapLayout(id)}catch(e){}})}catch(e){}};
window.addEventListener('storage',function(e){if(e.key==='xms_layout')terap(ambil())});
terap(ambil());
})();

/* V128: tampilan lebih rapi */
(function(){
var c=':root{--on-accent:#04121c}'
+'html{min-height:100%}body{min-height:100vh;background-attachment:fixed!important}'
+'html body #pilStatusSatu{background:rgba(255,255,255,.18)!important;color:#fff!important;padding:2px 8px!important;font-size:11px!important;top:10px!important;left:12px!important;transform:none!important;box-shadow:none!important}'
+'html body #badgeOnlineMengambang{background:rgba(255,255,255,.16)!important;padding:2px 8px!important;font-size:11px!important;top:8px!important;left:12px!important;transform:none!important;box-shadow:none!important;color:#fff!important}'
+'h1.xmsV37Judul{display:none!important}'
+'#logoAtas{display:block;margin:44px auto 0;width:104px;height:104px;object-fit:contain}'
+'.hero-bola{gap:6px!important;margin:6px 0 2px!important}.hero-bola span{width:32px!important;height:32px!important;font-size:14px!important;border-width:1.5px!important}'
+'.sub-utama{font-size:15px!important;margin:4px 0 4px!important}'
+'#areaLoggedIn>.card.xms-accent-cyan{padding:0!important}'
+'#areaLoggedIn>.card,#areaTombolLoginDaftar{margin:0 0 12px!important;padding:16px!important;border-radius:16px!important}'
+'button[onclick*="bukaPopupMasuk"],button[onclick*="openBingo75Home"],button[onclick*="openMultiPlayer"]{background:var(--accent)!important;color:var(--on-accent)!important;border:0!important;border-radius:14px!important;font-size:16px!important;padding:15px!important;font-weight:900!important}'
+'button[onclick*="bukaPopupDaftar"],button[onclick*="bukaPopupBantuan"],button[onclick*="bukaPopupCaraMain"],button[onclick*="openAdminPanel"]{background:var(--btn-sec-bg)!important;color:var(--btn-sec-text)!important;border:1.5px solid var(--card-border)!important;border-radius:14px!important}';
var st=document.createElement('style');st.id='xmsRapiCss';st.textContent=c;document.head.appendChild(st);
})();
