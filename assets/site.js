(function(){
'use strict';
var CONFIG={whatsapp:'61455511117',endpoint:'https://formsubmit.co/ajax/info@spacelinkenergy.com.au'};
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
var burger=$('.burger'),menu=$('.menu');
if(burger){var setMenu=function(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
 burger.onclick=function(){setMenu(!menu.classList.contains('open'))};
 menu.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
 addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -40px'});
 $$('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)})}else $$('.rv').forEach(function(e){e.classList.add('in')});
var fx=$('.fx');
if(fx&&!calm){var r=function(a,b){return a+Math.random()*(b-a)};
 for(var i=0;i<14;i++){var l=document.createElement('span');l.className='leaf';var s=r(10,22),d=r(9,19);
  l.style.cssText='left:'+(i<9?r(0,22):r(40,95))+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+d+'s;animation-delay:-'+r(0,d)+'s';
  var n=document.createElement('i');n.style.animationDuration=r(1.4,3.2)+'s';l.appendChild(n);fx.appendChild(l)}
 for(var j=0;j<16;j++){var m=document.createElement('span');m.className='mote';m.style.cssText='left:'+r(2,60)+'%;top:'+r(15,90)+'%;animation-delay:-'+r(0,9)+'s';fx.appendChild(m)}}
var bg=$('.hero-bg'),line=$('.line'),tick=false;
function onScroll(){tick=false;
 if(bg&&!calm&&innerWidth>900)bg.style.transform='translate3d(0,'+Math.min(30,scrollY*.08)+'px,0)';
 if(line){var b=line.getBoundingClientRect();line.style.setProperty('--p',calm?1:Math.max(0,Math.min(1,(innerHeight*.7-b.top)/b.height)))}}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
var links=$$('.menu a[href*="#"]');
if($('#services')&&window.IntersectionObserver){var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.hash==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55%'});$$('main section[id]').forEach(function(s){spy.observe(s)})}

function waUrl(t){return 'https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(t)}
function val(f,n){var els=$$('[name="'+n+'"]',f);if(!els.length)return '';if(els[0].type==='radio'){var c=els.filter(function(e){return e.checked})[0];return c?c.value:''}return els[0].value.trim()}
function auPhone(v){var d=v.replace(/[\s()\-.]/g,'');return /^(?:\+?61|0)[23478]\d{8}$/.test(d)||/^(?:13\d{4}|1[38]00\d{6})$/.test(d)}
function check(el){
 var wrap=el.closest('[data-f]');if(!wrap||wrap.hidden)return true;
 var input=$('input,select,textarea',wrap),name=input.name,v=input.type==='checkbox'?(input.checked?'y':''):val(wrap,name),msg='';
 if(input.hasAttribute('data-req')&&!v)msg=input.type==='checkbox'?'Please tick this box to continue.':'This field is required.';
 else if(v&&input.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='Enter a valid email address.';
 else if(v&&input.type==='tel'&&!auPhone(v))msg='Enter a valid Australian phone number, e.g. 0412 345 678.';
 else if(v&&name==='postcode'&&!/^\d{4}$/.test(v))msg='Enter a 4-digit postcode.';
 $('.err',wrap).textContent=msg;$$('input,select,textarea',wrap).forEach(function(i){i.setAttribute('aria-invalid',msg?'true':'false')});return !msg}
function validate(scope){var bad=null;$$('[data-f]',scope).forEach(function(w){if(!check(w)&&!bad)bad=w});if(bad)$('input,select,textarea',bad).focus();return !bad}

/* multi-step forms */
function steps(form,done){
 var all=$$('.step',form),i=0;
 function show(n,focus){i=n;all.forEach(function(s,k){s.classList.toggle('on',k===n)});
  var bar=$('.progress i',form);if(bar){bar.style.width=((n+1)/all.length*100)+'%';$('.stepno',form).textContent='Step '+(n+1)+' of '+all.length}
  var back=$('[data-back]',form),next=$('[data-next]',form);if(back)back.hidden=n===0||n===all.length-1;if(next){next.hidden=n===all.length-1;next.textContent=n===all.length-2?next.getAttribute('data-last'):'Next'}
  if(focus){var h=$('legend',all[n]);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}if(form.getBoundingClientRect().top<0)form.scrollIntoView()}}
 form.addEventListener('submit',function(e){e.preventDefault();if(!validate(all[i]))return;
  if(i===all.length-2){done(function(){show(all.length-1,true)})}else if(i<all.length-2)show(i+1,true)});
 var b=$('[data-back]',form);if(b)b.onclick=function(){show(i-1,true)};
 show(0);return {show:show}}

/* delivery: never claims success unless a backend confirms it */
var loaded=Date.now();
function deliver(form,title,pairs,out,after){
 if(val(form,'website')||Date.now()-loaded<3000){out.innerHTML='';var p=document.createElement('p');p.textContent='We could not process that. Please wait a few seconds and try again, or call us.';out.appendChild(p);after();return}
 var text=title+'\n\n'+pairs.filter(function(p){return p[1]}).map(function(p){return p[0]+': '+p[1]}).join('\n');
 function fallback(note){out.innerHTML='<h3>Your email app can send this enquiry</h3><p></p><div class="row"><a class="btn">Email your enquiry</a><a class="btn alt" href="tel:+61455511117">Call us instead</a></div>';
  var a=$('a',out);a.href='mailto:info@spacelinkenergy.com.au?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(text);$('p',out).textContent=note;after()}
 if(!CONFIG.endpoint){fallback('Your details have not been sent yet. Tap Email your enquiry and press Send in your email app.');return}
 var data={subject:title};pairs.forEach(function(p){data[p[0]]=p[1]});
 fetch(CONFIG.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)}).then(function(res){
  if(!res.ok)throw 0;out.innerHTML='<h3>Thank you, your enquiry has been sent</h3><p>Your message has been emailed to SpaceLink Energy Group. Our team will be in touch.</p>';after()}).catch(function(){fallback('We could not send your enquiry online. Use the email button below to send it directly to info@spacelinkenergy.com.au.')})}

var quote=$('#quoteForm'),qs;
if(quote){qs=steps(quote,function(next){deliver(quote,'Free quote request',[['Name',val(quote,'name')],['Email',val(quote,'email')],['Phone',val(quote,'phone')],['Building type',val(quote,'ptype')],['Suburb',val(quote,'suburb')],['Postcode',val(quote,'postcode')],['Ownership',val(quote,'ownership')],['Interested in',val(quote,'interest')],['Electricity bill',val(quote,'bill')],['Preferred contact time',val(quote,'time')],['Comments',val(quote,'comments')],['Privacy consent','Yes']],$('.out',quote),next)})}
var contact=$('#contactForm');
if(contact)contact.addEventListener('submit',function(e){e.preventDefault();if(!validate(contact))return;
 deliver(contact,'Website enquiry',[['Name',val(contact,'name')],['Phone',val(contact,'phone')],['Email',val(contact,'email')],['Message',val(contact,'message')]],$('.out',contact),function(){})});

/* separate solar and battery quote forms */
$$('form[data-qform]').forEach(function(f){
 f.addEventListener('submit',function(e){e.preventDefault();if(!validate(f))return;
  var pairs=$$('[data-f][data-label]',f).map(function(w){var n=$('input,select,textarea',w).name;return [w.getAttribute('data-label'),val(f,n)]});
  pairs.push(['Privacy consent','Yes']);
  deliver(f,f.getAttribute('data-title'),pairs,$('.out',f),function(){var o=$('.out',f);if(o&&o.scrollIntoView)o.scrollIntoView({block:'nearest',behavior:'smooth'})})})});
$$('a[data-focus]').forEach(function(a){a.addEventListener('click',function(){var f=document.getElementById(a.getAttribute('data-focus'));if(f)setTimeout(function(){var i=$('input,select,textarea',f);if(i)i.focus({preventScroll:true})},700)})});

/* eligibility checker */
var ck=$('#checker');
if(ck){
 var PV='https://www.solar.vic.gov.au/Apply-for-a-rebate',RENT='https://www.solar.vic.gov.au/solar-rental-properties',STC='https://cer.gov.au/RET/scheme-participants-and-industry/agents-and-installers/small-scale-systems-eligible-for-certificates',BAT='https://cer.gov.au/batteries',VEU='https://www.energy.vic.gov.au/victorian-energy-upgrades/homes',CI='https://www.solar.vic.gov.au/commercial-and-industrial-solar',VEUA='https://www.energy.vic.gov.au/victorian-energy-upgrades/about';
 var LAB={p:'Potentially eligible',m:'More information required',n:'Not eligible based on your answers',v:'Needs professional verification'};
 var isSolar=function(v){return /Solar/.test(v)},isBat=function(v){return /Battery/.test(v)};
 /* conditional questions */
 function conditions(){var t=val(ck,'type'),o=val(ck,'owner'),s=val(ck,'service'),rebate=isSolar(s)&&t!=='Commercial'&&o==='Yes';
  var show={income:rebate,value:rebate,prior:rebate};
  Object.keys(show).forEach(function(k){var w=$('[data-q="'+k+'"]',ck);w.hidden=!show[k]});
  $('[data-q="income"] legend span',ck).textContent=t==='Rental Property'?'Is the renters’ combined household taxable income under $150,000?':'Is the combined taxable income of all owners under $150,000 a year?';
  $('[data-q="prior"] legend span',ck).textContent=t==='Rental Property'?'Has this property never had a Solar Homes solar or battery rebate?':'Is this true: no Solar Homes solar or battery rebate before, and no solar installed at this address in the last 10 years?'}
 ck.addEventListener('change',function(e){conditions();var w=e.target.closest('[data-f]');if(w)check(w)});conditions();
 function results(){
  var t=val(ck,'type'),o=val(ck,'owner'),s=val(ck,'service'),b=val(ck,'building'),pc=val(ck,'postcode'),vic=/^[38]\d{3}$/.test(pc),out=[];
  var add=function(n,k,why,url){out.push([n,k,why,url])};
  var home=t!=='Commercial'&&b!=='Commercial Building',tenant=t!=='Commercial'&&o==='No';
  if(isSolar(s)){
   if(!home)add('Solar Victoria household PV rebate','n','This rebate is for residential properties and does not apply to commercial installations.',PV);
   else if(!vic)add('Solar Victoria household PV rebate','n','The postcode entered is not a Victorian postcode.',PV);
   else if(tenant)add('Solar Victoria rental rebate','m','Tenants cannot apply on their own. The property owner (rental provider) applies, and you both sign an agreement.',RENT);
   else{var a=[val(ck,'income'),val(ck,'value'),val(ck,'prior')],n=t==='Rental Property'?'Solar Victoria rental provider rebate':'Solar Victoria household PV rebate',u=t==='Rental Property'?RENT:PV;
    if(a.indexOf('No')>-1)add(n,'n','At least one answer does not meet the published conditions. Some exemptions exist, so check the official page.',u);
    else if(a.indexOf('Not sure')>-1)add(n,'m','Confirm the items you were unsure about.',u);
    else if(b==='Apartment / Unit'||b==='Other')add(n,'v','Apartments and other building types need a specific check. A separate apartments program may apply.',u);
    else add(n,'p','Your answers match the main published conditions. Other rules and rebate availability still apply. Apply before installing.',u)}
   add('Small-scale Technology Certificates (STCs)',home?'p':'v',home?'STCs may reduce the upfront price of an eligible system installed by accredited people using approved products.':'Eligible systems up to 1 MW may create STCs. Mid-scale systems (100 kW to 1 MW) have extra requirements.',STC);
   if(!home)add('VEU commercial and industrial solar discount',vic?'v':'n',vic?'Depends on system size (30–200 kW under the standard activity), products and an accredited provider.':'The postcode entered is not a Victorian postcode.',CI)}
  if(isBat(s))add('Cheaper Home Batteries Program (federal)','v','Covers households and businesses. The battery, solar system, inverter and installer must all meet the program rules.',BAT);
  if(s==='Air Conditioning'||s==='Heat Pump'||s==='Heating & Cooling'){
   if(!vic)add('Victorian Energy Upgrades (VEU)','n','The postcode entered is not a Victorian postcode.',VEU);
   else if(!home)add('Victorian Energy Upgrades (VEU)','v','Business eligibility depends on the activity and the equipment replaced.',VEUA);
   else if(tenant)add('Victorian Energy Upgrades (VEU)','m','Renters can access discounts, but heating and cooling upgrades need your landlord’s approval.',VEU);
   else add('Victorian Energy Upgrades (VEU)','p','All Victorian households can access discounts on approved products through accredited providers. In most cases an older appliance is replaced.',VEU)}
  var box=$('.out',ck);box.innerHTML='';
  var sum=document.createElement('p');sum.textContent=[s,b+' ('+t+')',val(ck,'suburb')+' '+pc,'Goal: '+val(ck,'goal'),'Timeframe: '+val(ck,'timeframe')].join(' • ');box.appendChild(sum);
  out.forEach(function(r){var d=document.createElement('div');d.className='res';d.innerHTML='<span class="tag '+r[1]+'">'+LAB[r[1]]+'</span><h4></h4><p></p><a target="_blank" rel="noopener">Official information</a>';$('h4',d).textContent=r[0];$('p',d).textContent=r[2];$('a',d).href=r[3];box.appendChild(d)});
  var f=document.createElement('p');f.innerHTML='<small>This is a general guide only, not an approval or guarantee. Program administrators decide eligibility.</small>';box.appendChild(f)}
 var cs=steps(ck,function(next){results();next()});
 $('[data-restart]',ck).onclick=function(){ck.reset();conditions();cs.show(0,true)};
 $('[data-toquote]',ck).onclick=function(){if(!quote)return;
  var set=function(n,v){var e=quote.elements[n];if(!e)return;if(e.length&&!e.options){Array.prototype.forEach.call(e,function(x){x.checked=x.value===v})}else e.value=v};
  var s=val(ck,'service');set('interest',s==='Solar Panels'&&val(ck,'type')==='Commercial'?'Commercial Solar':s);
  set('suburb',val(ck,'suburb'));set('postcode',val(ck,'postcode'));set('ptype',val(ck,'building'));
  set('ownership',val(ck,'owner')==='Yes'?(val(ck,'type')==='Rental Property'?'Owner (rental property)':'Owner'):'Tenant');
  qs.show(0);$('#quote').scrollIntoView()}}
})();
