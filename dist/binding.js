'use strict';
const chaptersMenu=[
 ['moment-finder','Moment Finder','Find the passage of play.','finder'],
 ['angle-sync','Angle Sync','Match the camera clocks.','sync'],
 ['rule-library','Rule Library','Check the applicable edition.','library'],
 ['clinic-builder','Clinic Builder','Prepare the learner exercise.','clinic']
];
const readingLinks=[
 ['platform','Platform','Follow a clip through the suite.'],
 ['solutions','Use cases','Explore the training roles.'],
 ['results','Evaluation scorecard','Compare clinic preparation.'],
 ['trust','Footage permissions','Check the rights and roles.']
];
function bindingLinks(rows){return rows.map(([u,n])=>link(u,n,'')).join('')}
function hasDeskPass(){try{return sessionStorage.getItem('wc.deskpass')==='preview'}catch{return false}}
function installBinding(){
 const nav=document.querySelector('#nav');
 const disclosure=(key,title,html)=>'<div class="navgroup"><button type="button" class="navtrigger" id="trigger-'+key+'" aria-controls="panel-'+key+'" aria-expanded="false">'+title+' <i aria-hidden="true"></i></button><div class="indexdrop" id="panel-'+key+'" hidden><div class="dropinner">'+html+'</div></div></div>';
 const products='<div><p class="droplabel">Product chapters</p><div class="dropgrid">'+chaptersMenu.map(([key,name,desc,art])=>'<a href="#/products/'+key+'"><img src="media/module-'+art+'.webp" alt=""><span><strong>'+name+'</strong><small>'+desc+'</small></span></a>').join('')+'</div>'+link('products','See all products','dropall')+'</div>';
 const feature='<a class="dropfeature" href="#/case/WC-017"><span>Featured case · WC-017</span><strong>Was the ball out?</strong><small>Inspect the camera pair</small></a>';
 const resources='<div><p class="droplabel">Inside the field manual</p><div class="dropgrid textonly">'+readingLinks.map(([key,name,desc])=>'<a href="#/'+key+'"><span><strong>'+name+'</strong><small>'+desc+'</small></span></a>').join('')+'</div></div>';
 nav.setAttribute('aria-label','Primary');nav.innerHTML=disclosure('products','Products',products+feature)+link('cases','Case index','navdirect')+disclosure('manual','Field manual',resources+'<a class="dropfeature workshop" href="#/clinic/sample"><span>Clinic Builder</span><strong>Try the workshop.</strong><small>Open the learner exercise</small></a>')+link('pricing','Pricing','navdirect')+link('sign-in','Sign in','navsignin')+link('pilot','Request a pilot','navbtn');
 const f=document.querySelector('footer');
 const groups=[['Products',[['products','Suite overview'],...chaptersMenu.map(([k,n])=>['products/'+k,n])]],['Casebook',[['cases','Case index'],['case/WC-017','Two-angle review'],['case/WC-018','Open source request'],['clinic/sample','Learner exercise'],['sources','Source index']]],['Evaluation',[['platform','Platform'],['solutions','Use cases'],['results','Scorecard'],['pricing','Pricing'],['pilot','Request a pilot']]],['Company',[[pressPath,'Company news'],['about','About'],['contact','Contact'],['request-demo','Guided demo'],['trust','Permissions'],['sign-in','Sign in']]]];
 f.innerHTML='<div class="footbody"><div class="footsign"><a class="brand" href="#/"><span class="companylock" role="img" aria-label="WhistleCasebook"></span></a><p>A field manual for the people who teach officiating.</p>'+office+'<div class="footpitch" aria-hidden="true"><i></i><b></b></div></div>'+groups.map(([n,rows])=>'<section><h2>'+n+'</h2>'+bindingLinks(rows)+'</section>').join('')+'</div><div class="footbase"><span>WhistleCasebook · Sports operations concept · 2026</span><div>'+bindingLinks([['privacy','Privacy'],['terms','Terms']])+'<button type="button" id="backtop">Back to top ↑</button></div></div>';
 const header=document.querySelector('header'),menu=document.querySelector('#menu'),triggers=[...nav.querySelectorAll('.navtrigger')];
 const toggle=(b,open)=>{b.setAttribute('aria-expanded',String(open));document.getElementById(b.getAttribute('aria-controls')).hidden=!open};
 function closeAll(focus=false){const open=triggers.find(b=>b.getAttribute('aria-expanded')==='true');triggers.forEach(b=>toggle(b,false));if(focus&&open)open.focus()}
 function closeDrawer(focus=false){closeAll();nav.classList.remove('on');menu.setAttribute('aria-expanded','false');menu.textContent='Menu';if(focus)menu.focus()}
 menu.onclick=()=>{if(nav.classList.contains('on'))closeDrawer(true);else{nav.classList.add('on');menu.setAttribute('aria-expanded','true');menu.textContent='Close'}};
 triggers.forEach(b=>b.onclick=()=>{const wasOpen=b.getAttribute('aria-expanded')==='true';closeAll();toggle(b,!wasOpen)});
 document.addEventListener('click',e=>{if(!header.contains(e.target))closeDrawer();else if(e.target.closest('a'))closeDrawer()});
 document.addEventListener('focusin',e=>{if(!header.contains(e.target))closeDrawer();else if(!e.target.closest('.navgroup'))closeAll();else{const group=e.target.closest('.navgroup');triggers.filter(b=>!group.contains(b)).forEach(b=>toggle(b,false))}});
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(triggers.some(b=>b.getAttribute('aria-expanded')==='true')){closeAll(true);e.preventDefault()}else if(nav.classList.contains('on'))closeDrawer(true)});
 window.addEventListener('hashchange',()=>closeDrawer());matchMedia('(max-width:860px)').addEventListener('change',()=>closeDrawer());
 document.querySelector('#backtop').onclick=()=>{if(smooth)smooth.scrollTo(0);else window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});document.querySelector('header .brand').focus({preventScroll:true})};
}
function syncBinding(path){
 const addr='#/'+path;document.querySelectorAll('header a,footer a').forEach(a=>{if(a.getAttribute('href')===addr)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.querySelector('.navsignin').textContent=hasDeskPass()?'Workspace':'Sign in'
}
function signInPage(){
 const inside=hasDeskPass();
 return '<section class="passpage"><div class="passcover"><div class="passcaption">'+label('Alder Cup / Instructor edition')+'<strong>The instructor’s <em>casebook.</em></strong></div><div class="passbottom"><span>REEDBANK v MOSS VALE</span><b>64:18</b></div></div><div class="passpanel">'+label(sim)+'<h1>'+(inside?'Your workspace.':'Instructor sign-in.')+'</h1>'+
 (inside?'<p>Your preview session is open as Inez Vale, Alder Cup instructor.</p><div class="passidentity"><strong>Inez Vale</strong><small>Instructor · Fictional workspace</small></div><div class="actions">'+btn('cases','Open the case index')+'<button type="button" id="passout" class="btn secondary">Sign out</button></div>':
 '<p>Open the fictional Alder Cup workspace as instructor Inez Vale. Use the printed demo code for this browser session.</p><form id="passform"><label>Demo account<input value="inez.vale@example.test" type="email" readonly></label><label for="passcode">Demo access code</label><input id="passcode" name="demoCode" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Enter the printed code" required aria-describedby="passhint passerror"><small id="passhint">Printed demo code <b>ALDER-017</b></small><p id="passerror" role="status"></p><button class="btn" type="submit">Sign in to the preview</button></form>')+
 '<div class="passhelp">'+link('request-demo','Request federation access')+link('privacy','Preview privacy')+'</div></div></section>'
}
function bindSignIn(){const form=main.querySelector('#passform'),out=main.querySelector('#passout');if(out)out.onclick=()=>{sessionStorage.removeItem('wc.deskpass');render(false);main.querySelector('#passcode')?.focus()};if(!form)return;
 const code=form.querySelector('#passcode'),feedback=form.querySelector('#passerror');code.oninput=()=>{code.removeAttribute('aria-invalid');feedback.textContent=''};form.onsubmit=e=>{e.preventDefault();if(code.value.trim().toUpperCase()!=='ALDER-017'){code.setAttribute('aria-invalid','true');feedback.textContent='Enter the printed demo code shown below the field.';code.focus();return}try{sessionStorage.setItem('wc.deskpass','preview')}catch{feedback.textContent='Session storage is unavailable. You can open the case index from the navigation.';return}render(false);main.querySelector('.passpanel .btn')?.focus()}
}
