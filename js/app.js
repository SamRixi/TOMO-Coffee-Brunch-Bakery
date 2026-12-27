// Bouton « Installer l’application »
(function(){
if(!document.querySelector('link[rel=manifest]'))document.head.insertAdjacentHTML('beforeend','<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#331e10">');
// Seulement sur téléphone, et pas si l’application est déjà installée
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone||!matchMedia('(pointer: coarse)').matches)return;
var TXT={btn:['Installer l’application','Install the app','ثبّت التطبيق'],close:['Fermer','Close','إغلاق'],
ios:[['Ouvrez ce site dans Safari','Touchez le bouton Partager','Choisissez « Sur l’écran d’accueil »'],['Open this site in Safari','Tap the Share button','Choose “Add to Home Screen”'],['افتح الموقع في Safari','اضغط زر المشاركة','اختر «إضافة إلى الشاشة الرئيسية»']],
android:[['Touchez le menu ⋮ du navigateur','Choisissez « Ajouter à l’écran d’accueil » ou « Installer l’application »','Confirmez'],['Tap the browser menu ⋮','Choose “Add to Home screen” or “Install app”','Confirm'],['اضغط على قائمة المتصفح ⋮','اختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق»','أكّد']]};
var ask=null,ios=/iphone|ipad|ipod/i.test(navigator.userAgent),btns=[];
addEventListener('beforeinstallprompt',function(e){e.preventDefault();ask=e});
var box=document.createElement('dialog');box.id='appdlg';document.body.appendChild(box);
function lang(){return typeof L==='number'?L:0}
function go(){
  if(ask){ask.prompt();ask=null;return}
  var l=lang(),steps=(ios?TXT.ios:TXT.android)[l];
  box.innerHTML='<h3>'+TXT.btn[l]+'</h3><ol style="margin:12px 0 18px;padding-inline-start:22px;line-height:2">'+steps.map(function(s){return '<li>'+s+'</li>'}).join('')+'</ol><button type="button" class="btn full">'+TXT.close[l]+'</button>';
  box.querySelector('button').onclick=function(){box.close()};
  box.showModal();
}
[['.hero .cta','btn'],['footer','btn full']].forEach(function(p){
  var host=document.querySelector(p[0]);if(!host)return;
  var b=document.createElement('button');b.type='button';b.className=p[1];b.onclick=go;host.appendChild(b);btns.push(b);
});
function paint(){btns.forEach(function(b){b.textContent=TXT.btn[lang()]})}
paint();document.addEventListener('click',paint);
})();
