// Изменяйте поздравления и названия сцен здесь, внутри кавычек.
const text = {
 introTitle:'Вечер, который открывается для тебя', intro:'Любимая, за этой алой дверью — маленький мир, созданный с нежностью. Не спеши: здесь каждое открытие ждёт именно тебя.',
 chapters:[
 {label:'ПЕРВАЯ ДВЕРЬ',title:'Впусти немного света',hint:'Коснись каждого огонька на двери.',kind:'lights',items:['Твоя улыбка умеет согревать даже самые обычные мгновения.','В твоих глазах хочется задержаться чуть дольше.','Ты дорога мне больше, чем можно уместить в несколько слов.']},
 {label:'КОМНАТА НЕЖНОСТИ',title:'Раскрой алый цветок',hint:'Нажми на каждый лепесток — под ним спрятаны слова.',kind:'petals',items:['Я люблю твою искренность. Рядом с ней всё становится настоящим.','Твоя прямолинейность для меня ценна: с тобой можно говорить от сердца.','Солнышко, пусть у тебя всегда будет место для радости и мечты.','Мне так нравится видеть, как ты улыбаешься.']},
 {label:'КОМНАТА ВЫБОРА',title:'Какой свет тебе ближе?',hint:'Выбери любой огонёк. Здесь каждый выбор прекрасен.',kind:'choice',names:['Нежность','Радость','Чудо'],items:['Пусть нежность окружает тебя каждый день, любовь моя.','Пусть сегодня найдётся множество поводов для твоего счастливого смеха.','Пусть в жизни всегда остаётся место для удивления.']},
 {label:'КОМНАТА ПИСЕМ',title:'Слова, которые хочется сказать',hint:'Открой три письма. Каждое можно перечитать.',kind:'letters',items:['Твои глаза прекрасны — в них столько жизни и тепла.','Мне нравится, что ты умеешь оставаться собой и говорить честно.','Быть рядом с тобой — особенная радость. Ты очень мне дорога.']},
 {label:'ПОСЛЕДНЯЯ ДВЕРЬ',title:'Почти у цели',hint:'Открой шкатулку и посмотри, что сияет внутри.',kind:'box',items:['Впереди — твой особенный момент. Пусть предвкушение будет таким же прекрасным, как сегодняшний день.']}
 ], finalTitle:'Сегодня тебе 18', final:'Алина, с днём рождения! Пусть впереди будет много радости, нежности и смелых желаний, которым суждено сбыться. Оставайся собой, любимая: ты невероятно дорога мне.', gifts:'А теперь самое время открыть твои подарки ❤️', wish:'Пусть этот день подарит тебе море счастья, солнышко!'
};
const scene=document.querySelector('#scene'), dialog=document.querySelector('#message'), message=document.querySelector('#message-text'), close=document.querySelector('#close-message');
let stage=0, seen=new Set(), origin=null;
// Послания учитываются один раз; состояние сада сохраняется до конца путешествия.
const completedGardenStages=new Set();
const bloomScene=document.querySelector('#bloom-scene');
const bloomContinue=document.querySelector('#bloom-continue');
function growGarden(chapter){
 if(completedGardenStages.has(chapter))return;
 completedGardenStages.add(chapter);
 const flowers=document.querySelectorAll('.garden-bloom');
 // По два цветка за главу, и остальные — к финалу.
 flowers.forEach((flower,i)=>{if(i<completedGardenStages.size*2)flower.classList.add('awake')});
 document.body.style.setProperty('--garden-life',Math.min(completedGardenStages.size/5,1));
 document.querySelectorAll('.mobile-bloom').forEach((flower,i)=>flower.classList.toggle('awake',i<completedGardenStages.size));
}
function bloomFinal(){document.querySelectorAll('.mobile-bloom').forEach(flower=>flower.classList.add('awake'));document.querySelectorAll('.garden-bloom').forEach(flower=>flower.classList.add('awake'));document.body.style.setProperty('--garden-life','1')}
function advanceScene(){stage++;seen=new Set();render();scene.classList.remove('enter');void scene.offsetWidth;scene.classList.add('enter');const title=document.querySelector('#title');title.setAttribute('tabindex','-1');title.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
bloomContinue.addEventListener('click',()=>{bloomScene.close();advanceScene()});
bloomScene.addEventListener('cancel',e=>{e.preventDefault();bloomScene.close();advanceScene()});
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
 document.body.dataset.stage=String(stage); if(stage===6)bloomFinal();
 document.querySelector('#progress').textContent=String(stage+1).padStart(2,'0')+' / 07';
 document.querySelector('#chapter').textContent=stage===0?'ПРОЛОГ':stage===6?'ФИНАЛ':text.chapters[stage-1].label;
 if(stage===0){scene.innerHTML=`<p class="overline">ПРИГЛАШЕНИЕ В ОСОБЕННЫЙ ВЕЧЕР</p><div class="portal intro-portal" aria-hidden="true"><div class="door-mark">✦</div></div><h1 id="title">${escapeHTML(text.introTitle)}</h1><p class="description">${escapeHTML(text.intro)}</p><button class="button" data-next>Войти в историю <span>→</span></button>`;return}
 if(stage===6){scene.innerHTML=`<p class="overline">С ДНЁМ РОЖДЕНИЯ</p><div class="eighteen" aria-hidden="true">18</div><h1 id="title">${escapeHTML(text.finalTitle)}</h1><p class="description">${escapeHTML(text.final)}</p><p class="gift-line">${escapeHTML(text.gifts)}</p><button class="button" data-celebrate>К подаркам! <span>✦</span></button><p class="final-wish" aria-live="polite"></p>`;return}
 const c=text.chapters[stage-1];let objects='';
 if(c.kind==='lights') objects=`<div class="portal light-portal">${c.items.map((_,i)=>`<button class="light light-${i}" data-item="${i}" aria-label="Зажечь огонёк ${i+1}">✦</button>`).join('')}</div>`;
 if(c.kind==='petals') objects=`<div class="flower">${c.items.map((_,i)=>`<button class="petal petal-${i}" data-item="${i}" aria-label="Открыть лепесток ${i+1}"><span>✦</span></button>`).join('')}<span class="flower-center" aria-hidden="true">✧</span></div>`;
 if(c.kind==='choice') objects=`<div class="choices">${c.names.map((n,i)=>`<button class="choice" data-item="${i}"><span aria-hidden="true">${['♡','✧','✦'][i]}</span>${escapeHTML(n)}</button>`).join('')}</div>`;
 if(c.kind==='letters') objects=`<div class="letters">${c.items.map((_,i)=>`<button class="envelope" data-item="${i}" aria-label="Открыть письмо ${i+1}"><span class="flap"></span><span class="seal">♥</span><span class="letter-number">0${i+1}</span></button>`).join('')}</div>`;
 if(c.kind==='box') objects=`<div class="box-wrap"><button class="box" data-item="0" aria-label="Открыть шкатулку"><span class="lid"></span><span class="box-body">✦</span></button></div>`;
 scene.innerHTML=`<p class="overline">${escapeHTML(c.label)}</p><h1 id="title">${escapeHTML(c.title)}</h1><p class="hint">${escapeHTML(c.hint)}</p><div class="visual">${objects}</div><div class="bottom"><p class="status" aria-live="polite">${c.kind==='choice'?'Выбери один огонёк':`Открыто 0 из ${c.items.length}`}</p><button class="button" data-next disabled>Дальше <span>→</span></button></div>`;
}
scene.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-next')){if(b.disabled||stage>=6)return;if(stage===0){advanceScene();return}growGarden(stage);if(stage===1){bloomScene.showModal();bloomContinue.focus({preventScroll:true})}else{advanceScene()}return}
 if(b.hasAttribute('data-item')){const c=text.chapters[stage-1],i=Number(b.dataset.item);seen.add(i);b.classList.add('opened');b.setAttribute('aria-pressed','true');scene.querySelector('.status').textContent=c.kind==='choice'?'Выбор сделан':`Открыто ${seen.size} из ${c.items.length}`;scene.querySelector('[data-next]').disabled=c.kind==='choice'?false:seen.size<c.items.length;origin=b;message.textContent=c.items[i];dialog.dataset.kind=c.kind;dialog.dataset.variant=String(i);dialog.showModal();document.body.classList.add('message-open');close.focus({preventScroll:true});return}
 if(b.hasAttribute('data-celebrate')){scene.querySelector('.final-wish').textContent=text.wish;b.classList.add('opened');celebrate()}
});
let closing=false;
function finishMessage(){
 if(closing || !dialog.open)return;
 closing=true; document.body.classList.remove('message-open'); close.disabled=true; dialog.classList.add('closing');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{dialog.close();dialog.classList.remove('closing');close.disabled=false;closing=false},reduced?0:480);
}
close.addEventListener('click',finishMessage);
dialog.addEventListener('cancel',e=>{e.preventDefault();finishMessage()});
dialog.addEventListener('close',()=>origin?.focus({preventScroll:true}));
function celebrate(){const container=document.querySelector('#confetti');container.replaceChildren();if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<30;i++){let p=document.createElement('i');p.textContent=i%3?'✦':'♥';p.style.setProperty('--x',Math.random()*100+'%');p.style.setProperty('--delay',Math.random()*.7+'s');p.style.setProperty('--drift',(Math.random()*120-60)+'px');container.append(p)}setTimeout(()=>container.replaceChildren(),4500)}
render();

// Мягкое смещение слоёв от указателя; сенсор и уменьшенное движение остаются спокойными.
const garden=document.querySelector('.atmosphere');
if(matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches){
 let frame=0; window.addEventListener('pointermove',e=>{if(frame)return;frame=requestAnimationFrame(()=>{garden.style.setProperty('--px',((e.clientX/innerWidth)-.5)*12+'px');garden.style.setProperty('--py',((e.clientY/innerHeight)-.5)*8+'px');frame=0})},{passive:true});
}
