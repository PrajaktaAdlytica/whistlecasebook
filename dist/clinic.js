'use strict';
function clinicCopy(which){
 const sample=which==='sample',record=records.find(r=>r.case_id===(sample?'WC-017':which));
 if(!record)return null;
 const state=localState(record.case_id);
 return {record,sample,approved:sample||state.status==='approved_for_clinic',note:sample?record.approved_rationale:state.note,edition:sample?record.selected_edition:state.edition}
}
function clinic(which){
 const copy=clinicCopy(which);
 if(!copy)return missing();
 const {record:r,sample,approved}=copy;
 if(!approved)return page('Clinic Builder','Review required.','An instructor must approve the teaching note before this case can be used as an exercise.',btn('case/'+r.case_id,'Review '+r.case_id));
 return `<article class="lesson casefile">
 <section class="lessoncover"><div class="lessonintro"><div class="lessonkicker">${link('case/'+r.case_id,'Case '+r.case_id,'crumb')}<span>/</span>Clinic exercise</div><h1>The screening <em>room.</em></h1><p>Watch the touchline from both positions. Make your call, then open the instructor’s explanation.</p><div class="lessonmeta"><span>${esc(r.fixture)}</span><span>${esc(r.competition)} · ${caseDate(r.fixture_date)}</span></div></div></section>
 <div class="filewrap"><div class="lessonfolio"><span>${sample?'Pre-approved sample':'Locally approved exercise'}</span><small>${sim}</small></div>
 <div class="lessonspread">${angleTheatre(r)}<section class="answersheet" aria-labelledby="question"><div class="sheethead">${label('Learner’s response sheet')}<span class="sheetmark" aria-hidden="true"></span></div><h2 id="question">Was the ball <em>in play?</em></h2><p>At ${r.match_clock}, which call would you make?</p>
 <form id="answer"><fieldset><legend class="visonly">Choose your response</legend>${['In play','Out of play','Insufficient evidence'].map(choice=>'<label><input type="radio" name="choice" value="'+choice+'" required><span>'+choice+'</span></label>').join('')}</fieldset><button class="btn" type="submit">Submit response</button></form><div id="reveal" aria-live="polite"></div>
 <div class="notepocket"><b aria-hidden="true"></b><div><strong>Instructor’s explanation</strong><small id="pocketstate">Sealed until you submit a response.</small></div></div></section></div>
 <div id="lessonannotation"></div><div class="lessonend">${link('case/'+r.case_id,'Return to the case file','textlink')}${link('cases','Browse the case index','textlink')}</div></div></article>`
}
function lessonNote(copy,choice){
 const {record:r,note,edition}=copy;
 return `<section class="annotation" aria-labelledby="annotationtitle"><div class="evidencestill"><img src="media/angle-b.jpg" alt="Touchline camera at the reference instant"><span>Touchline B &nbsp; / &nbsp; ${r.match_clock}</span></div><div class="lessonrationale">${label('Opened teaching note')}<h2 id="annotationtitle" tabindex="-1">The instructor’s <em>explanation.</em></h2><blockquote>${esc(note)}</blockquote><p class="notecite">${esc(r.reviewer.name)} &nbsp; / &nbsp; ${esc(edition)}</p><p class="choiceecho">Your call <strong>${esc(choice)}</strong></p></div></section>
 <form id="feedback" class="reflection"><label for="reflectionnote">Which view helped you decide? <small>Optional reflection</small></label><textarea id="reflectionnote" required maxlength="1200" rows="2"></textarea><button class="btn secondary">Save feedback locally</button></form>`
}
function bindClinic(which){
 const form=main.querySelector('#answer');if(!form)return;
 const copy=clinicCopy(which),area=main.querySelector('#reveal'),pocket=main.querySelector('.notepocket');
 bindCameraViews(copy.record);bindPlayer();
 form.onsubmit=e=>{
  e.preventDefault();const choice=new FormData(form).get('choice');if(!choice)return;
  form.hidden=true;pocket.dataset.state='ready';main.querySelector('#pocketstate').textContent='Ready to open.';
  area.innerHTML='<p class="recordedchoice">Your call <strong>'+esc(choice)+'</strong></p><button id="shownote" type="button" class="btn">Reveal instructor note</button>';
  const reveal=area.querySelector('button');reveal.focus();track('clinic_response',{entry_surface:'clinic'});
  reveal.onclick=()=>{
   const latest=clinicCopy(which);if(!latest?.approved||latest.note!==copy.note||latest.edition!==copy.edition){render();message('The instructor record changed. Review the current exercise.');return}
   const leaf=main.querySelector('#lessonannotation');leaf.innerHTML=lessonNote(copy,choice);reveal.remove();pocket.dataset.state='opened';main.querySelector('#pocketstate').textContent='Opened for discussion.';
   const heading=leaf.querySelector('h2');heading.focus({preventScroll:true});const top=leaf.getBoundingClientRect().top+scrollY-document.querySelector('header').offsetHeight-15;
   if(smooth)smooth.scrollTo(top,{duration:.65});else window.scrollTo({top,behavior:reduced.matches?'instant':'smooth'});
   track('clinic_reveal',{entry_surface:'clinic'});leaf.querySelector('#feedback').onsubmit=ev=>{ev.preventDefault();const field=leaf.querySelector('textarea');if(!field.value.trim()){field.setCustomValidity('Write a reflection before saving.');field.reportValidity();field.oninput=()=>field.setCustomValidity('');return}save('wc.feedback',field.value.trim());const saved=document.createElement('p');saved.className='reflectiondone';saved.setAttribute('role','status');saved.textContent='Feedback saved in this browser.';ev.currentTarget.replaceWith(saved)}
  }
 }
}
function installScrollingHeader(){
 const bar=document.querySelector('body>header'),update=()=>bar.classList.toggle('pastcover',scrollY>24);
 window.addEventListener('scroll',update,{passive:true});update();document.querySelector('#nav').setAttribute('data-lenis-prevent','');
}
