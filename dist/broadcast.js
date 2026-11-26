'use strict';
const filmScenes=[
 {name:'The ground',eyebrow:'Field study   /   Alder Cup',headline:['The moment','of decision.'],caption:'Build a referee clinic around the moment, rule and decision.',asset:'floodlights',camera:'Field camera'},
 {name:'The sightlines',eyebrow:'Camera atlas   /   WC-017',headline:['Read the','sightlines.'],caption:'From the stand or along the line, the same moment can look different.',asset:'map',camera:'Overhead plan'},
 {name:'The evidence',eyebrow:'Touchline study   /   64:18',headline:['Find the','deciding frame.'],caption:'Compare the available views, check the rule edition and make the teaching decision.',asset:'line',camera:'Touchline detail'}
];
function cinematicCover(){
 const panels=filmScenes.map((s,i)=>`<div class="cinelayer" data-scene="${i}">${image(s.asset,s.camera,i===0?'fetchpriority="high"':'')}${i===1?'<svg class="sightlines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M 50,8 L 76,80 L 57,9 Z M 28,82 L 76,80 L 28,87 Z"/><circle cx="76" cy="80" r="1"/></svg><span class="mapcall">A · NORTH STAND</span><span class="mapcall linecam">B · TOUCHLINE</span><span class="mapcall event">64:18</span>':''}</div>`).join('');
 return `<section class="cinema" aria-label="Featured case, WC-017"><div class="cinestage">${panels}<div class="grade"></div><div class="rainfield" aria-hidden="true">${Array.from({length:44},(_,i)=>'<i style="--x:'+((i*29)%100)+'%;--len:'+(8+i%19)+'px;--delay:-'+(i*.371).toFixed(2)+'s;--speed:'+(1.12+(i%7)*.17).toFixed(2)+'s"></i>').join('')}</div><div class="framemark fm1"></div><div class="framemark fm2"></div>
 <div class="cinemeta"><span><i></i> WC-017 &nbsp; / &nbsp; MATCH STUDY</span><div><span>FOOTBALL &nbsp; · &nbsp; 2026 EDITION</span><button class="pausefield" aria-pressed="false" type="button">Pause atmosphere</button></div></div>
 <div class="cinetext"><div class="eyecap">OFFICIATING FIELD MANUAL</div><h1><span>The moment</span><em>of decision.</em></h1><p>${filmScenes[0].caption}</p><div class="actions">${btn('cases','Open the casebook')}${study()}</div></div>
 <aside class="filmclock"><span>REFERENCE FRAME</span><strong>64<span>:</span>18</strong><small>REEDBANK / MOSS VALE</small></aside>
 <div class="filmstrip"><div class="striptitle">SCROLL TO EXPLORE <b>↓</b></div>${filmScenes.map((s,i)=>`<button type="button" data-shot="${i}" aria-pressed="${i===0}"><span>0${i+1}</span> ${s.name}<b></b></button>`).join('')}</div>
 </div></section>`;
}
function moduleRail(){
 return `<div class="railtools"><p>Follow a clip from the first search to the learner’s response.</p><div><button data-rail="-1" aria-label="Previous module">←</button><button data-rail="1" aria-label="Next module">→</button></div></div><div class="modulerail" aria-label="Four product modules">${offers()}</div>`;
}
function bindRail(){
 const rail=main.querySelector('.modulerail');if(!rail)return;
 const buttons=[...main.querySelectorAll('[data-rail]')];
 const sync=()=>buttons.forEach(el=>el.disabled=Number(el.dataset.rail)<0?rail.scrollLeft<2:rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2);
 buttons.forEach(el=>el.onclick=()=>rail.scrollBy({left:Number(el.dataset.rail)*(rail.querySelector('.offer').offsetWidth+18),behavior:reduced.matches?'instant':'smooth'}));rail.addEventListener('scroll',sync,{passive:true});sync()
}
function monitorChapter(){
 const r=records[0];
 return `<section class="monitorchapter"><div class="wrap"><div class="monitorheading"><div>${label('Rule Library  /  Case workbench')}<h2>Inside the replay room.</h2></div><p>Play the incident. Switch cameras. Decide which frame belongs in the clinic.</p></div>
 <div class="monitor"><div class="monitorbar"><strong>WhistleCasebook <span>/ Review desk</span></strong><span>${sim}</span></div><div class="monitorbody">
 <div class="sourceswitch"><div class="k">Camera feeds</div>${[['Both angles','map'],['A · North Stand','wide'],['B · Touchline','line']].map(([n,img],i)=>`<button data-feed="${i}" aria-pressed="${i===0}">${image(img,'')}<span>${n}</span></button>`).join('')}</div>
 <div class="panelfeed">${viewer(r)}</div><div class="judgedesk">${label('Case file / WC-017')}<h3>Was the ball out?</h3><span class="tag">${esc(human(localState('WC-017').status))}</span><div class="deskitem">Competition<strong>Alder Cup</strong></div><div class="deskitem">Applicable edition<strong>AC-TL · Rev 2</strong></div><div class="deskitem">Assigned instructor<strong>Inez Vale</strong></div>${btn('case/WC-017','Open review record')}</div></div></div></div></section>`;
}
function selectScene(index){
 const stage=main.querySelector('.cinestage');if(!stage||stage.dataset.active===String(index))return;
 stage.dataset.active=index;const s=filmScenes[index];
 stage.querySelectorAll('.cinelayer').forEach((el,i)=>el.classList.toggle('visible',i===index));
 stage.querySelectorAll('[data-shot]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
 const copy=stage.querySelector('.cinetext');copy.querySelector('h1 span').textContent=s.headline[0];copy.querySelector('h1 em').textContent=s.headline[1];copy.querySelector('p').textContent=s.caption;
 if(!reduced.matches&&window.gsap){gsap.fromTo(copy.querySelectorAll('h1 span,h1 em,p'),{y:17,opacity:.35},{y:0,opacity:1,stagger:.055,duration:.48,overwrite:true,ease:'power2.out'})}
}
function bindBroadcast(){
 const chapter=main.querySelector('.cinema');selectScene(0);bindRail();
 const effect=chapter.querySelector('.pausefield');effect.onclick=()=>{const paused=chapter.querySelector('.cinestage').classList.toggle('paused');effect.setAttribute('aria-pressed',String(paused));effect.textContent=paused?'Resume atmosphere':'Pause atmosphere'};

 chapter.querySelectorAll('[data-shot]').forEach((button,i)=>button.onclick=()=>{
  const distance=chapter.offsetHeight-chapter.querySelector('.cinestage').offsetHeight;
  if(!reduced.matches&&distance>100){const top=window.scrollY+chapter.getBoundingClientRect().top+distance*[.01,.5,.98][i];if(smooth)smooth.scrollTo(top,{duration:.65});else window.scrollTo({top,behavior:'smooth'})}
  else selectScene(i)
 });
 main.querySelectorAll('[data-feed]').forEach((button,i)=>button.onclick=()=>{
  const m=main.querySelector('.monitor');m.dataset.feed=i;const videos=[...m.querySelectorAll('video')];if(videos.every(v=>v.readyState>=2&&v.paused)){const t=Number(m.querySelector('#seek').value);videos.forEach(v=>{v.currentTime=t})}m.querySelectorAll('[data-feed]').forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 });
}
function animateBroadcast(){
 const stage=main.querySelector('.cinestage'),chapter=main.querySelector('.cinema');
 gsap.fromTo(stage.querySelector('.cinelayer img'),{scale:1.075},{scale:1,duration:2.4,ease:'power2.out'});
 ScrollTrigger.create({trigger:chapter,start:'top top',end:()=>'+='+Math.max(1,chapter.offsetHeight-stage.offsetHeight),invalidateOnRefresh:true,onUpdate:self=>{selectScene(Math.min(2,Math.floor(self.progress*3)));stage.style.setProperty('--scene-progress',self.progress)}});
 const desk=main.querySelector('.monitor');
 gsap.from(desk,{clipPath:'inset(8% 5% 0% 5%)',y:30,ease:'none',scrollTrigger:{trigger:desk,start:'top 94%',end:'top 47%',scrub:.5}});
}
function decoratePage(id,sub){
 const lead=main.querySelector('.lead');const moduleArt=['finder','sync','library','clinic'][modules.findIndex(m=>m[1]===sub)];
 const photo=id==='products'&&moduleArt?'module-'+moduleArt:({cases:'wide',clinic:'line',pricing:'ground',pilot:'map',platform:'map',solutions:'ground',results:'map',trust:'line',about:'floodlights'}[id]||'ground');
 lead.classList.add('pageintro');lead.style.setProperty('--intro-image','url(media/'+photo+'.webp)');
}
function replayTrack(open){
 const id=open?'open':'case';const start=open?38:14,minute=open?'31':'64';
 return `<div class="filmtrack"><div class="filmtrackframes">${Array.from({length:8},(_,i)=>`<button type="button" aria-label="Seek to ${minute}:${start+i}" data-frameat="${i}" style="background-image:url(media/track-${id}-${i}.jpg)"></button>`).join('')}<i class="stripcursor" style="--t:.5"></i></div><div class="timeband"><span>${minute}:${start}</span><span>Decision frame · ${minute}:${start+4}</span><span>${minute}:${start+8}</span></div></div>`
}

function preparationStory(){
 const steps=[
  ['Find the passage of play','An instructor searches licensed footage for “ball near the touchline.” A video model would flag candidate intervals to inspect.','wide','Illustration of the match from the stand','products/moment-finder','Moment Finder'],
  ['Match the camera angles','The model would compare timestamps and visible ball movement to line up the two recordings. A missing view stays flagged for follow-up.','map','Pitch diagram showing the camera positions','products/angle-sync','Angle Sync'],
  ['Choose what to teach','The instructor checks the paired frames, selects the rule edition in force on match day and approves the explanation learners see.','line','The ball alongside the painted touchline','case/WC-017','Open the review record']
 ];
 return '<section class="prepstory"><div class="wrap"><div class="prepproblem">'+label('The preparation problem')+'<h2>Finding the moment is only the first step.</h2><p>An instructor remembers a disputed touchline call. Which match was it? Where is the line camera’s recording? Even after finding both clips, someone must check which rule edition applied.</p></div><div class="prephead">'+label('Proposed AI workflow')+'<h2>How AI helps prepare a clinic</h2><p>This walkthrough uses prepared fictional clips. A paid evaluation would test retrieval and alignment against the instructor’s current process.</p></div><div class="prepsteps">'+steps.map(([h,picText,img,alt,url,cta])=>'<article>'+image(img,alt,'loading="lazy"')+'<h3>'+h+'</h3><p>'+picText+'</p>'+link(url,cta)+'</article>').join('')+'</div></div></section>'
}
