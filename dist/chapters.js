'use strict';
const chapterStories = {
 'moment-finder': {
  art:'finder', ink:'#e3fa65', head:['Find the','teachable seconds.'], plate:'Licensed match collection',
  beats:[
   ['Source reel','Start with a permitted match.','Reedbank v Moss Vale is cleared for this fictional workshop. Its camera ID, date and permitted use travel with every candidate.','Reedbank v Moss Vale','NS-017-A · 12 OCT 2026'],
   ['Event search','Find the passage of play.','A touchline search points the instructor to eight seconds, from 64:14 to 64:22. The frame at 64:18 is the suggested review point.','Touchline decisions','64:14 — 64:22'],
   ['Shortlist','Keep a candidate with its context.','The instructor checks the interval and source before passing the candidate to Angle Sync. A single wide view leaves the decision open.','Candidate WC-017','HANDOFF · ANGLE SYNC']]
 },
 'angle-sync': {
  art:'sync',ink:'#b8ebef',head:['Two cameras.','One instant.'],plate:'Camera alignment study',
  beats:[
   ['Camera map','Locate both sightlines.','The North Stand camera looks across the touchline. The line camera sees the ball against the painted edge. Each angle answers a different question.','North Stand / Touchline','SOURCE MAP · ALDER CUP'],
   ['Shared anchor','Match the ball’s outward sweep.','At 64:16 the ball passes over the middle of the stripe. The stand camera reads 00:14.000 and the line camera reads 00:11.600.','Two clocks, one action','MATCH ANCHOR · 64:16'],
   ['Aligned pair','Inspect the same frame.','Both views reach the reference instant at 64:18. The instructor can check the overlap and keep the camera offsets with the record.','Reference pair','A 00:16.000 / B 00:13.600']]
 },
 'rule-library': {
  art:'library',ink:'#f5d794',head:['Give the clip','an edition.'],plate:'Competition rule register',
  beats:[
   ['Fixture date','Start with the date of play.','The Alder Cup fixture took place on 12 October. An instructor needs the competition protocol in effect on that date.','12 October 2026','REEDBANK v MOSS VALE'],
   ['Edition check','Compare the effective dates.','Revision 1 ended on 31 August. Revision 2 took effect on 1 September, before the October fixture. Both references remain inspectable.','Edition comparison','ALDER CUP · AC-TL'],
   ['Teaching note','Leave the choice with the instructor.','Inez Vale checks the line view, chooses the applicable edition and records a rationale. A missing source can leave the teaching decision open.','Instructor review','WC-017 · AC-TL REV 2']]
 },
 'clinic-builder': {
  art:'clinic',ink:'#ffbaa1',head:['Let the room','make its call.'],plate:'Workshop projection study',
  beats:[
   ['Exercise','Set the room a question.','Start from the approved sample of WC-017. Learners see the matched footage and the question the instructor selected.','Was the ball out?','WORKSHOP · TOUCHLINE DECISIONS'],
   ['Response','Give each learner a first look.','Learners inspect the frame and choose their response. The instructor’s rationale stays covered while they decide.','Record a response','IN PLAY / OUT OF PLAY / UNCERTAIN'],
   ['Reveal','Open the instructor’s note.','In the exercise, submitting a response unlocks the approved explanation. The line view and its rule edition stay beside it for discussion.','Discuss the decision','APPROVED SAMPLE · AC-TL REV 2']]
 }
};
function filmCells(){return Array.from({length:8},(_,i)=>'<img src="media/track-case-'+i+'.jpg" alt="">').join('')}
function chapterInstrument(key,step){
 if(key==='moment-finder')return '<div class="instrument scanner"><div class="scanphoto"><img src="media/'+['wide.webp','angle-a.jpg','angle-b.jpg'][step]+'" alt="Match source frame"><i class="scanbar"></i><span class="reticle"></span></div><div class="sourcefilm">'+filmCells()+'</div></div>';
 if(key==='angle-sync')return step===0?'<div class="instrument plan">'+image('map','Overhead pitch plan')+'<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M48 8L76 76L55 8M22 80L76 76L23 87"/><circle cx="76" cy="76" r="2"/></svg></div>':'<div class="instrument paired">'+[['a','North Stand',step===1?'00:14.000':'00:16.000'],['b','Touchline',step===1?'00:11.600':'00:13.600']].map(([a,n,t])=>'<div><img src="media/'+((step===1?'anchor-':'angle-')+a)+'.jpg" alt="'+n+' '+(step===1?'camera view':'decision frame')+'"><span>'+n+' <b>'+t+'</b></span></div>').join('')+'</div>';
 if(key==='rule-library')return '<div class="instrument ledger">'+(step===0?'<small>ALDER CUP / FIXTURE REGISTER</small><strong>12 <em>October</em></strong><p>2026 &nbsp; · &nbsp; Reedbank v Moss Vale</p>':step===1?'<small>COMPETITION PROTOCOL / AC-TL</small><div class="edition"><b>Rev 1</b> 01 Feb – 31 Aug</div><div class="edition current"><b>Rev 2</b> From 01 Sep 2026</div>':'<small>INSTRUCTOR’S COPY / WC-017</small><strong>Rule <em>review.</em></strong><p>Assigned to Inez Vale &nbsp; / &nbsp; Edition check</p>')+'</div>';
 return '<div class="instrument projection"><img src="media/'+(step===2?'angle-b.jpg':'angle-a.jpg')+'" alt="Workshop replay frame"><div><small>INSTRUCTOR’S SCREEN</small><strong>'+['Was the ball out?','Choose a response.','The line view.'][step]+'</strong><span>'+['Touchline exercise','Reasoning stays covered','Discuss the visible overlap'][step]+'</span></div></div>';
}
function chapterHeroVisual(key,c){
 let layer={
 'moment-finder':'<div class="hero-scan"><i></i><span>64:18</span></div><div class="heroreel">'+filmCells()+'</div>',
 'angle-sync':'<svg class="hero-cone" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M2 19 L72 63 L4 29 M100 49 L72 63 L100 58"/><circle cx="72" cy="63" r="2"/></svg><div class="heroclocks"><b>A / 00:16.000</b><b>B / 00:13.600</b></div>',
 'rule-library':'<div class="heroregister"><span>ALDER CUP · PROTOCOL REGISTER</span><b>AC-TL <em>Rev 2</em></b><small>EFFECTIVE &nbsp; 01 SEP 2026</small></div>',
 'clinic-builder':'<div class="projectorlight"></div><div class="herocue"><small>LEARNER SCREEN</small><b>Was the ball out?</b></div>'
 }[key];
 return '<figure class="chapterplate"><img class="plateart" src="media/module-'+c.art+'.webp" alt="'+c.plate+' illustration" fetchpriority="high">'+layer+'<figcaption>'+c.plate+'<span>WC-017</span></figcaption></figure>'
}
function product(slug){
 const i=modules.findIndex(m=>m[1]===slug),c=chapterStories[slug];if(!c)return missing();const m=modules[i],next=modules[(i+1)%4];track('offer_view',{module:m[0]});
 return '<article class="productchapter '+c.art+'" style="--tint:'+c.ink+'"><section class="chapterhero"><div class="chapterwrap chaptercover"><div class="chaptertitle">'+link('products','Product suite','crumb')+'<p class="chaptername">'+m[0]+'</p><h1>'+c.head[0]+' <em>'+c.head[1]+'</em></h1><p>'+m[3]+'</p><div class="actions">'+btn(i===3?'clinic/sample':'case/WC-017',m[7])+link('request-demo/'+slug,'Guided walkthrough')+'</div></div>'+chapterHeroVisual(slug,c)+'</div><div class="chapterwrap imprint"><span>'+m[5]+'</span><i></i><span>'+m[6]+'</span></div></section>'+
 '<div class="chapterwrap storygrid"><div class="storyconsole"><div class="consolecap"><strong>'+m[0]+'</strong><span>'+sim+'</span></div><div class="consolebody"></div><div class="storytabs">'+c.beats.map((b,i)=>'<button data-beat="'+i+'" type="button">'+b[0]+'</button>').join('')+'</div></div><div class="storybeats">'+c.beats.map((b,i)=>'<section data-scrollbeat="'+i+'"><div>'+label(b[0])+'<h2>'+b[1]+'</h2><p>'+b[2]+'</p>'+(i===2?btn(slug==='clinic-builder'?'clinic/sample':'case/WC-017',m[7]):'')+'</div></section>').join('')+'</div></div>'+
 '<div class="nextchapter chapterwrap">'+label('Continue the casebook')+link('products/'+next[1],next[0])+'</div></article>'+cta()
}
function bindChapter(slug){
 const c=chapterStories[slug],consoleEl=main.querySelector('.storyconsole');if(!c||!consoleEl)return;
 const steps=[...main.querySelectorAll('[data-scrollbeat]')],buttons=[...consoleEl.querySelectorAll('button')];
 const display=i=>{if(consoleEl.dataset.beat===String(i))return;consoleEl.dataset.beat=i;const beat=c.beats[i];consoleEl.querySelector('.consolebody').innerHTML=chapterInstrument(slug,i)+'<div class="consoletitle"><small>'+beat[4]+'</small><strong>'+beat[3]+'</strong></div>';buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));steps.forEach((s,j)=>s.classList.toggle('reading',i===j))};
 const marker=()=>{if(innerWidth>760)return innerHeight*.5;const occupied=consoleEl.offsetHeight+document.querySelector('body>header').offsetHeight;return Math.min(innerHeight-24,occupied+(innerHeight-occupied)*.36)};
 const update=()=>{let i=0;for(const [j,step] of steps.entries())if(step.getBoundingClientRect().top<=marker())i=j;display(i)};
 let frame=0;const queue=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;update()})};
 buttons.forEach((b,i)=>b.onclick=()=>{display(i);const pos=scrollY+steps[i].getBoundingClientRect().top-marker()+14;if(smooth)smooth.scrollTo(pos,{duration:.48});else window.scrollTo({top:pos,behavior:reduced.matches?'instant':'smooth'})});
 display(0);window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);const prev=cleanup;cleanup=()=>{prev();cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue)}
}
function openFolio(e){
 const a=e.target.closest('.monitor a[href^="#/case/"],a.casecard[href^="#/case/"],.folioindex a[href^="#/case/"],.book .dual a[href^="#/case/"],a[href^="#/clinic/"]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||reduced.matches||!Element.prototype.animate)return;
 if(a.hash===location.hash)return;
 e.preventDefault();const target=a.hash,from=location.hash;if(document.querySelector('.pageleaf'))return;
 const leaf=document.createElement('div');leaf.className='pageleaf';leaf.setAttribute('aria-hidden','true');const lesson=target.startsWith('#/clinic/');leaf.innerHTML='<div><small>WhistleCasebook / '+(lesson?'Clinic exercise':'Match records')+'</small><strong>'+esc(lesson?'The screening room':target.split('/').pop())+'</strong><em>'+esc(lesson?'Learner’s edition':names[target.split('/').pop()]||'Instructor’s copy')+'</em></div>';document.body.append(leaf);
 (async()=>{try{await leaf.animate([{transform:'translateX(101%)'},{transform:'translateX(0)'}],{duration:340,easing:'cubic-bezier(.32,.72,.12,1)',fill:'forwards'}).finished;if(location.hash!==from)return;location.hash=target;await new Promise(r=>setTimeout(r,120));await leaf.animate([{transform:'translateX(0)'},{transform:'translateX(-103%)'}],{duration:470,easing:'cubic-bezier(.58,0,.35,1)',fill:'forwards'}).finished}finally{leaf.remove()}})()
}
document.addEventListener('click',openFolio);
