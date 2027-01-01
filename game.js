const paths={
map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15m6-12v15',
review:'M3 11a9 9 0 1 1 2 7M3 4v7h7 M12 7v5l3 2',
trophy:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 8 5 7m11-7h4q0 8-5 7M12 15v6m-5 0h10',
flag:'M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0',
right:'M5 12h14m-6-6 6 6-6 6',
lock:'M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 15v2',
done:'M4 12l5 5L20 6',
target:'M20 12a8 8 0 1 1-8-8 M16 12a4 4 0 1 1-4-4 M12 12l9-9m-4 0v4h4',
code:'M6 6l-5 6 5 6M18 6l5 6-5 6M14 3l-4 18',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
cube:'M12 2l10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10',
bolt:'M13 2L3 14h7l-1 8L21 9h-8z',
fire:'M12 2q1 5-4 9l-1-5q-10 14 5 16Q28 19 12 2z',
star:'M12 1l3 7 8 1-6 6 1 7-6-4-7 4 1-7-5-6 8-1z'}
function icon(k,c='currentColor'){
let a=k==='logo'?'<path fill="#a5fa70" stroke="none" d="M5 2h2v3H5zm12 0h2v3h-2zM7 5h10v2h3v3h2v8h-3v-4h-2v5h-3v-3h-4v3H7v-5H5v4H2v-8h2V7h3zM7 9v3h3V9zm7 0v3h3V9z" fill-rule="evenodd"/>':k==='python'?'<g stroke="none"><path fill="#63baff" d="M6 10V5Q6 2 12 2t6 3v5q0 2-3 2H9q-4 0-4 5H3Q1 17 1 12t3-5h8V6H6z"/><path fill="#ffda55" transform="rotate(180 12 12)" d="M6 10V5Q6 2 12 2t6 3v5q0 2-3 2H9q-4 0-4 5H3Q1 17 1 12t3-5h8V6H6z"/><circle fill="#163556" cx="9" cy="4.5" r=".9"/><circle fill="#163556" cx="15" cy="19.5" r=".9"/></g>':'<path d="'+paths[k]+'"/>'
return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${['bolt','fire','star'].includes(k)?c:'none'}" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${a}</svg>`}
const $=s=>document.querySelector(s),main=$('main'),key='bytequest1',groups=['All','Foundations','Machine Learning','Deep Learning'],group=i=>i<9?1:i<12?2:3,fmt=n=>String(n).padStart(2,'0'),bar=(v,m)=>`<div class=bar><div style="width:${100*Math.min(1,v/m)}%"></div></div>`
let data={n:0,miss:[],days:{},tries:0},page=0,filter=0
try{data=JSON.parse(localStorage.getItem(key))||data}catch{}
const date=(offset=0)=>{let d=new Date();d.setDate(d.getDate()+offset);return d.toDateString()}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{$('header').insertAdjacentHTML('afterend','Progress is temporary. Enable browser storage to save it.')}}
function head(){
let streak=0;for(let i=data.days[date()]?0:1;data.days[date(-i)];i++)streak++
$('header').innerHTML=`<div class=wrap><button class=brand onclick="go(0)">${icon('logo')}<span>Byte<span>Quest</span></span></button><nav>${['Quest Map','Review','Achievements'].map((t,i)=>`<button class="${page===i?'active':''}" onclick="go(${i})">${icon(['map','review','trophy'][i])}${t}${i===1&&data.miss.length?' ('+data.miss.length+')':''}</button>`).join('')}</nav><div class=stats><span title="Daily streak">${icon('fire','#ff9146')}${streak}</span><span title="Experience points">${icon('bolt','#ffcf48')}${data.n*20} XP</span><button class=avatar aria-label="My achievements" onclick="go(2)"></button></div></div>`
}
const awards=[['🌱','First steps',1],['🐍','Python explorer',12],['💎','Foundation master',27],['🏆','AI adventurer',42]]
function go(p){page=p;head();window.scrollTo(0,0)
let n=data.n,l=Math.min(13,Math.floor(n/3)),c=course[l],today=data.days[date()]||0
if(p===1){main.innerHTML='<h2>Review mistakes</h2><p class=empty>'+ (data.miss.length?'Answer correctly here to clear a mistake. Review earns no extra XP.':'Your queue is clear. Missed questions will appear here for another try.')+'</p>'+data.miss.map(q=>`<button class=item onclick="play(${q},true)"><b>${fmt(Math.floor(q/3)+1)}</b><div>${course[Math.floor(q/3)][0]} · Challenge ${q%3+1}</div><span class=end>${icon('right')}</span></button>`).join('')+'<button class=primary onclick="go(0)">Quest Map</button>';return}
if(p===2){main.innerHTML=`<h2>Achievements</h2><p class=empty>Srujan · ${n*20} XP · ${n} of 42 challenges completed · ${data.tries} attempts on new challenges</p>`+awards.map(([e,t,m])=>`<div class=item><span class="badge ${n>=m?'won':''}">${e}</span><div><h3>${t}</h3><p>Complete ${m} challenge${m>1?'s':''}</p></div><span class=end>${icon(n>=m?'done':'lock')}</span></div>`).join('')+'<p>Progress is saved in this browser. Earn 20 XP for each new challenge and keep your streak by completing one each day.</p>';return}
main.innerHTML=`<section class=hero><div class=tag>${icon('flag')} ${n===42?'ADVENTURE COMPLETE':'CURRENT QUEST &nbsp; · &nbsp; LEVEL '+fmt(l+1)}</div><h1>${n===42?'AI Adventurer':c[0]}</h1><p>${n===42?'You cleared all 14 levels. Replay any quest below.':c[1]}</p><div class=row>Quest progress <strong>${n===42?3:n%3} / 3</strong></div>${bar(n===42?3:n%3,3)}<button class=primary onclick="${n===42?'go(2)':'play('+n+')'}">${n===42?'View achievements':n?'Continue quest':'Start quest'} ${icon('right')}</button></section>
<div class=grid><section><div class=row><h2>Learning path</h2><p>${Math.floor(n/3)} / 14 levels</p></div><div class=tabs></div><div id=list></div></section><aside>
<div class=box><h3>${icon('target','#a5fa70')} Daily goals</h3>${[['code','#b799ff','Solve 3 challenges',today,3],['bolt','#ffcf48','Earn 60 XP',today*20,60],['flag','#62cafa','Finish a level',Math.floor(n/3)-Math.floor((n-today)/3),1]].map(([k,c,t,v,m])=>`<div class=goal>${icon(k,c)}<div class=grow><div class=row>${t}<small>${Math.min(m,v)} / ${m}</small></div>${bar(v,m)}</div></div>`).join('')}</div>
<div class=box><div class=row><h3>${icon('trophy','#ffd364')} Badges</h3><button onclick="go(2)"><b>View all</b></button></div><div class=medals>${awards.map(([e,t,m])=>`<button onclick="go(2)" title="${t}" class="badge ${n>=m?'won':''}">${e}</button>`).join('')}</div></div>
</aside></div>`;list(filter)}
function list(f){filter=f;$('.tabs').innerHTML=groups.map((t,i)=>`<button class="${i===f?'active':''}" onclick="list(${i})">${t}</button>`).join('')
$('#list').innerHTML=course.map((c,i)=>{
if(f&&group(i)!==f)return ''
let done=data.n>=i*3+3,locked=data.n<i*3,cur=!locked&&!done,col=['#55baff','#bd97ff','#58e1c5','#ffae63'][i%4]
return `<button class="item ${cur?'current':''}" onclick="${locked?'info('+i+')':'play('+(cur?data.n:i*3)+')'}"><span class=tile style="--c:${col}20">${icon(i===0?'python':['book','code','cube','bolt'][i%4],col)}</span><div><small>LEVEL ${fmt(i+1)}</small><h3>${c[0]}</h3><p>${c[1]}</p></div><span class=end>${cur?'<span class=chip>IN PROGRESS</span>':''}${icon(done?'done':locked?'lock':'right',locked?'#8794aa':'#a5fa70')}</span></button>`}).join('')}
function info(i){main.innerHTML=`<section class=lesson><button class=back onclick="go(0)">← Quest Map</button><h2>${icon('lock')} ${course[i][0]}</h2><p>${course[i][2]}</p><p>Finish level ${i} to unlock these challenges.</p><button class=primary onclick="play(${data.n})">Play current quest</button></section>`;window.scrollTo(0,0)}
function play(q,review=false){
const i=Math.floor(q/3),c=course[i],[question,code,raw,why]=c[3+q%3],opts=raw.split('|'),correct=opts[0],fresh=!review&&q===data.n
let order=opts.map((_,i)=>i)
for(let j=order.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[order[j],order[k]]=[order[k],order[j]]}
window.scrollTo(0,0)
main.innerHTML=`<section class=lesson><div class=row><button class=back onclick="go(${page})">← ${review?'Review':'Quest Map'}</button><b>${fresh?'+20 XP':review?'Review':'Practice'}</b></div><h2>${c[0]}</h2><p>${c[2]}</p><div class=progress><small>CHALLENGE ${q%3+1} OF 3</small>${bar(q%3+1,3)}</div><h3>${question}</h3>${code?'<pre></pre>':''}<form>${opts.length===1?'<input required aria-label="Your answer" autocomplete=off placeholder="Type your answer" name=answer>':order.map(j=>`<label class=option><input type=radio name=answer value="${j}" required>${opts[j]}</label>`).join('')}<button class=primary>Check answer</button></form><div role=status></div></section>`
if(code)$('pre').textContent=code
$('form').onsubmit=e=>{e.preventDefault();let ans=new FormData(e.target).get('answer').trim(),ok=opts.length===1?ans===correct:ans==='0'
if(fresh)data.tries++
if(!ok){if(!data.miss.includes(q))data.miss.push(q);save();head();$('[role=status]').innerHTML=`<div class=notice><strong class=bad>Try again.</strong> ${why}</div>`;return}
if(review)data.miss=data.miss.filter(x=>x!==q)
if(fresh){data.n++;data.days[date()]=(data.days[date()]||0)+1}
save();head();e.target.remove()
let end=q%3===2
$('[role=status]').innerHTML=`<div class=notice><b>${fresh&&end?'Level complete!':'Correct!'} ${fresh?'+20 XP':''}</b><br>${why}${fresh&&end?'<p>🏆 '+(q===41?'All quests complete!':'Unlocked '+course[i+1][0])+'</p>':''}</div><button class=primary onclick="${review?'go(1)':end?'filter=0;go(0)':'play('+(q+1)+')'}">${review?'Back to review':end?'Return to map':'Next challenge'} →</button>`
}}
go(0)
