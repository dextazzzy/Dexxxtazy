const root=document.querySelector('main')
const paths={
 back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',close:'M6 6l12 12M6 18L18 6',
 gift:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C0 9 6-4 12 9C24-4 24 9 12 9',
 cup:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v5m-5 1h10',
 tasks:'M4 3h16v18H4zM8 9l1 1 2-3m3 2h2m-8 6 1 1 2-3m3 2h2',
 bell:'M4 17h16l-2-4V9a6 6 0 1 0-12 0v4zM10 20q2 2 4 0',
 play:'M6 4l13 8-13 8z',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const art=(k,c=k)=>`<img alt="" class="${c}" src="references/approved/assets/${k}.png">`
const cat=art('mascot-master','cat'),gem=art('diamond'),ticket=art('ticket'),car=art('car')
const btn=(a,t,c='cta',label='')=>`<button class="${c}" data-a="${a}" ${label?'aria-label="'+label+'"':''}>${t}</button>`
const close=id=>btn(id,icon('close'),'round close','Закрыть')
let purchaseLocked=false,money=350,count=1,q=2
const price=100
const home=()=>`<header><strong>Tutor<span>Place</span></strong><i></i>${icon('bell')}<b class="avatar">А</b></header>
<section class="promo scene"><small>${icon('gift')} ТуторФест</small>
<h1>Выиграй<br><span>CHANGAN UNI-S!</span></h1><div>Учись и участвуй в розыгрыше<br>автомобиля и других подарков</div>
${car}${cat}${art('gift-box')}${art('prizes')}${btn('02','Участвовать в ТуторФесте '+icon('next'))}</section>
`
const welcome=()=>`<section class="welcome scene">${close('01')}${cat}${gem}</section>
<section class="intro"><div class="steps"><b></b><b></b><b></b></div>
<h1>Добро пожаловать<br>на <span>ТуторФест!</span></h1>
<p>Учись на TutorPlace, выполняй задания<br>и участвуй в розыгрыше автомобиля<br>и других подарков.</p>

${btn('03','Присоединиться '+icon('next'))}</section>`
const cabinet=()=>`<header>${btn('01',icon('back'),'round','Назад')}<strong>ТуторФест</strong><i></i>${btn('26','?','round','О фестивале')}</header>
<section class="hero scene" data-a="24" role="button" tabindex="0"><small>${icon('cup')} Главный приз</small><h1>CHANGAN UNI-S</h1>${car}${cat}
<div class="timer">До отбора <i></i><b>89 д</b><b>14 ч</b><b>32 м</b></div></section>
<section class="wallet"><div class="row"><div role="button" tabindex="0" data-a="16">${gem}<div>Алмазы<strong>${money}</strong></div></div><div role="button" tabindex="0" data-a="15">${ticket}<div>Билеты<strong>${count}</strong></div></div></div>
${money>=price?btn('12','Купить билеты'):btn('tasks','К заданиям')}</section>
<nav>${[['tasks','Задания'],['gift','Призы'],['cup','Итоги']].map(([k,t])=>btn(k,icon(k)+t,'tile')).join('')}</nav>`
const modal=()=>`<div class="shade"><section role="dialog" aria-label="Покупка билетов" class="sheet">${close('07')}<div class="stub">${ticket}</div><h1>Купить билеты</h1><p>1 билет = ${price} алмазов</p>
<section class="receipt"><div>Твой баланс<b>${money} ${gem}</b></div>
<div>Количество<div class="counter">${btn('-', '−','round','Уменьшить')}<strong>${q}</strong>${btn('+','+','round','Увеличить')}</div></div>
<div><strong>Итого</strong><strong>${q*price} ${gem}</strong></div></section>
${btn('buy','Купить '+q+(q===1?' билет':q<5?' билета':' билетов'))}</section></div>`

const box=art('gift-box'),openBox='<img class="opened" alt="" src="assets/gift-box-open.png">'
const requestedPhase=Number(new URLSearchParams(location.search).get('phase'))
const phase=[1,2,3,4,5,6].includes(requestedPhase)?requestedPhase:0
const num=()=>Number(location.hash.split('-').pop().split('/')[0])||1
let id=num(),timer,step=phase||1,bought=2
const go=n=>location.hash='/screen/tf-'+String(n).padStart(2,'0')
const next=(n,t='Далее')=>btn(n,t+' '+icon('next'))
const dots=n=>`<div class="steps">${[1,2,3].map(i=>`<b class="${i===n?'lit':'off'}"></b>`).join('')}</div>`
const page=(title,body,back=7)=>`<header>${btn(back,icon('back'),'round','Назад')}<strong>${title}</strong></header>${body}`
const card=(pic,title,desc,a='',end='')=>`<article ${a?'data-a="'+a+'" role="button" tabindex="0"':''}><em>${pic}</em><div><b>${title}</b><p>${desc}</p></div>${end||(a?icon('next'):'')}</article>`
const sheet=(pic,title,desc,buttons,back=7,base=cabinet())=>base+`<div class="shade"><section role="dialog" class="sheet extra">${close(back)}<div class="illustration">${pic}</div><h1>${title}</h1><p>${desc}</p>${buttons}</section></div>`
const link=(n,t)=>btn(n,t,'link')
function onboarding(n){
return `<section class="welcome scene">${close('01')}${cat}${n===3?gem:box}</section><section class="intro">${dots(n-1)}${n===3?`<h1>Как <span>участвовать?</span></h1>${card(icon('tasks'),'Выполняй задания','Выбирай то, что тебе интересно') }${card(gem,'Копи алмазы','Обменивай их на билеты розыгрыша')}${next(4)}`:`<h1>У меня для тебя<br><span>подарок!</span></h1><p>Открой коробку и узнай,<br>что внутри.</p>${next(5,'Открыть подарок')}`}</section>`
}

function reveal(){
 return onboarding(4)+`<div class="shade reveal"><section role="dialog" aria-modal="true" aria-label="Подарок ТуторФеста" class="burst">${close(4)}<div class="magic">${box}</div></section></div>`
}
function advanceGift(k){
 const dialog=root.querySelector('.burst')
 const magic=dialog.querySelector('.magic')
 dialog.className='burst s'+k
 if(k===2)magic.innerHTML=openBox
 if(k===3){
  magic.insertAdjacentHTML('beforeend',ticket)
  dialog.querySelector('.close').dataset.a='8'
 }
 if(k===4)dialog.insertAdjacentHTML('beforeend',Array.from({length:20},(_,j)=>`<u style="left:${4+j*4.8}%;top:${9+(j*47)%42}%;transform:rotate(${j*43}deg)"></u>`).join(''))
 if(k===5)dialog.insertAdjacentHTML('beforeend','<h1>Твой первый билет!</h1>')
 if(k===6)dialog.insertAdjacentHTML('beforeend','<p>Мы дарим тебе первый билет. Он уже участвует в розыгрыше автомобиля!</p>'+next(8,'В кабинет'))
 if(!phase&&k<6) timer=setTimeout(()=>advanceGift(k+1),[0,650,700,700,650,650][k])
}

function view(n){
switch(n){
case 1:return home()
case 2:return welcome()
case 3:case 4:return onboarding(n)
case 5:return reveal()
case 7:return lessonMode?cabinetCoach(lessonMode):cabinet()
case 12:return cabinet()+modal()
default:return more(n)
}}
function render(){
 clearTimeout(timer)
 if(id===6)return location.replace("#/screen/tf-05")
 if(id===20||(id===19&&received.has(chosen)))return location.replace("#/screen/tf-18")
 root.className='s'+id+(id===5&&!phase?' live':'')
 if(id===41&&retried)return location.replace('#/screen/tf-13')
 if(id===25){
  const key=location.hash.split('/')[3]
  prize=Object.hasOwn(products,key)?key:'phones'
 }
 if([8,9,10].includes(id)&&received.has(favorite))return location.replace('#/screen/tf-18')
 lessonMode=id===7&&['praise','secret','exchange'].includes(location.hash.split('/')[3])&&money>=price&&!cutoff()?location.hash.split('/')[3]:''
 const k=tourStep()
 if(id===23&&k==='explore')exploring=true
 if(![23,24,25,26].includes(id))exploring=false
 if(endSteps[k]===id&&id!==23&&!cutoff())postPurchase(k)
 else root.innerHTML=view(id)
 if(exploring&&id===23){
  root.classList.add('exploring')
  root.querySelector('header button').dataset.a='done'
  root.querySelector('.pair').insertAdjacentHTML('afterend',btn('done','Что дальше?'))
 }
 if(lessonMode)highlightCabinet()
 if(id===8||id===9)guideFocus()
 if(id===7)root.querySelector('header button').dataset.a='11'
 applySeason()
 if(id===5)for(let k=1;k<=step;k++)advanceGift(k)
 if(id===12){
 root.querySelector('[data-a="-"]').disabled=q<=1
 root.querySelector('[data-a="+"]').disabled=q>=Math.max(1,Math.floor(money/price))
 }
 if(root.querySelector('.shade'))for(const el of root.children)el.inert=!el.matches('.shade')
 window.scrollTo(0,0)
}
root.onclick=e=>{
 let a=e.target.closest('[data-a]')?.dataset.a
 if(e.target.matches('.shade'))return root.querySelector('.shade .close')?.click()
 if(!a||num()!==id)return
 if(lessonMode==='exchange'&&a==='12')return location.replace('#/screen/tf-12/guided')
 if(root.classList.contains('closingTour')||exploring&&id===23){
  if(Object.hasOwn(endSteps,a))return visitStep(a)
  if(a==='nextTasks')return location.replace('#/screen/tf-18')
  if(a==='7')return location.replace('#/screen/tf-07')
  if(a==='gift')return visitStep('explore')
  if(a==='cup'||a==='15')return location.replace('#/screen/tf-'+a.replace('cup','27')+'/tour')
 }
 if(tourStep()==='tour'&&a==='7')return visitStep(id===15?'won':'more')
 if(a==='thanks')return location.replace(chosen===favorite&&!cutoff()?'#/screen/tf-07/praise':available().length?'#/screen/tf-18':'#/screen/tf-22')
 if(a==='showTickets')return location.replace('#/screen/tf-07/secret')
 if(a==='reveal')return location.replace('#/screen/tf-07/exchange')
 if(lessonMode&&+a===7)return location.replace('#/screen/tf-07')
 if(id===8&&(a==='howMore'||a==='15'))return location.hash='/screen/tf-08/tasks'
 if(id===8&&a==='tasks')return go(9)
 if(id===10&&a.startsWith('save')&&!received.has(favorite)){
  chosen=favorite
  savedCourse=courses[+a.slice(4)][1]
  award()
  return location.replace('#/screen/tf-21')
 }
 if(a.startsWith('job')){chosen=+a.slice(3);return go(chosen===favorite?10:19)}
 if(+a===12&&money<100)return go(14)
 if(+a)return go(+a)
 if(a==='+'||a==='-'){q+=a==='+'?1:-1;return render()}
 action(a)
}
onhashchange=()=>{const one=lessonMode==='exchange';id=num();if(id===12)purchaseLocked=false;step=phase||1;q=one?1:Math.max(1,Math.min(2,Math.floor(money/price)));render()}
onkeydown=e=>{if(e.key==='Escape')root.querySelector('.shade .close, .close, header button')?.click()
 if(e.key==='Enter'&&e.target.matches('[role=button]'))e.target.click()}



const courses=[
 ['play','Йога для начинающих','Здоровье и движение'],
 ['book','Английский для путешествий','Иностранные языки'],
 ['star','Основы фотографии','Творчество']
]
function tour(n){
 if(n===10)return page('Выбери курс',`<section class="pick"><div>${dots(3)}<h1>Что тебе<br>интересно?</h1><p>Нажми на сердечко рядом с любым курсом.</p></div>${cat}</section>`+
 courses.map(([symbol,title,category],i)=>card(icon(symbol),title,category,'',btn('save'+i,icon('heart'),'heart','Добавить в избранное: '+title))).join('')+
 `<aside>${gem}<b>+${price} алмазов — хватит на билет</b></aside>`,18)
 if(n===8&&tourStep()!=='tasks'){
  root.classList.add('ticketWelcome')
  return cabinet()+`<div class="coach closingCoach">${close(7)}<section class="bubble" id="instruction"><strong>Ну вот мы и добрались до ТуторФеста!</strong><p>Видишь? Твой первый билет уже здесь! А чем больше у тебя билетов, тем больше шансов на победу.</p></section>${cat}${btn('howMore','А как получить ещё?')}</div>`
 }
 const intro=n===8
 const content=intro?cabinet():tasksView(false)
 const tip=intro?'Сейчас покажу!':'Пришло время выполнить твоё первое задание!'
 const text=intro?'Выполняй задания, получай алмазы и обменивай их на билеты. Давай попробуем вместе! Нажми «Задания».':'Добавь любой курс в избранное. Нажми «Выбрать курс».'
 return content+`<div class="coach">${close(intro?7:18)}<section class="bubble" id="instruction">${dots(n-7)}<strong>${tip}</strong><p>${text}</p></section>${cat}</div>`
}
function guideFocus(){
 const target=root.querySelector(root.classList.contains('ticketWelcome')?'.wallet [data-a="15"]':id===8?'nav [data-a="tasks"]':'.job:first-child')
 target.classList.add('spotlight')
 const action=id===8?target:target.querySelector('button')
 action.setAttribute('aria-describedby','instruction')
 for(const node of root.querySelectorAll('[data-a]')){
  if(node!==action&&!node.closest('.coach'))node.inert=true
 }
}

function returnHome(last=false){
return home().replace(/<section class="promo scene">[\s\S]*?<\/section>/,`<section class="return scene"><small>${icon('gift')} ТуторФест</small><h1>${last?'До отбора<br><span>3 дня</span>':'Снова на<br><span>ТуторФест!</span>'}</h1><p>${last?'Загляни в кабинет и проверь свои билеты.':'Выполняй задания и получай больше билетов.'}</p>${last?car:cat}${next(7,'В кабинет')}</section>`)
}
const panel=(pic,title,desc)=>`<section class="panel">${pic}<h1>${title}</h1><p>${desc}</p></section>`

const purchases=()=>Array.from({length:count},(_,i)=>card(ticket,'Билет № '+String(i+1).padStart(3,'0'),i||newSeason?'Куплен за 100 алмазов':'Подарок ТуторФеста')).join('')
function more(n){
switch(n){
case 8:case 9:case 10:return tour(n)
case 11:return returnHome()
case 13:return purchaseSummary()
case 14:return sheet(gem,'Не хватает алмазов',`Для покупки нужно 100 алмазов. У тебя ${money}, осталось собрать ещё ${100-money}.`,next(18,'К заданиям'))
case 15:return page('Мои билеты',panel(ticket,'Билетов в розыгрыше — '+count,count?'Все билеты участвуют в розыгрыше ТуторФеста.':'Обменяй алмазы на первый билет нового сезона.')+purchases()+next(money<100?14:12,'Купить билеты'))
case 16:return tasksView(true)

default:return rest(n)
}}
function action(a){
if(a==='buy'){
 if(cutoff()||purchaseLocked)return
 purchaseLocked=true
 if(money<price*q)return go(14)
 bought=q;count+=q;money-=q*price;return tourStep()==='guided'?visitStep('won'):go(13)
}
const route={tasks:18,cup:stage,gift:23}
if(route[a])return go(route[a])
return events(a)
}
if([13,15].includes(id)){money=150;count=3}
if(id===14){money=50;count=4}

const headphones='<img alt="" src="assets/headphones.png">',clock='<img alt="" src="assets/watch.png">'


const progressBlock=(v=3)=>`<section class="meter"><b>${v} из 5 уроков</b><progress max="5" value="${v}"></progress></section>`


const catalog=()=>page('Призы',`<section data-a="24" role="button" tabindex="0" class="scene showcase"><small>${icon('cup')} Главный приз</small><h1>CHANGAN UNI-S</h1>${car}${next(24,'О главном призе')}</section><h2>Другие призы</h2><section class="pair">${Object.keys(products).map(k=>btn(k,productArt(k)+products[k][0],'tile')).join('')}</section>`+link(26,'Правила участия'))
function rest(n){
switch(n){
case 18:return available().length?tasksView(false):rest(22)
case 19:return taskPage()
case 21:return rewardWindow()
case 22:return page('Задания',panel(cat,'Все задания выполнены','Сейчас новых заданий нет. Загляни в кабинет, чтобы проверить свой баланс.')+next(7,'В кабинет'))
case 23:return catalog()
case 24:return prizePage('car')
case 25:return prizePage(prize)
case 26:return page('Правила участия',card(icon('tasks'),'Выполняй задания','Выбирай активности на TutorPlace и получай алмазы.')+card(gem,'Собирай алмазы','Обменивай каждые 100 алмазов на один билет.')+card(ticket,'Участвуй в розыгрыше','Сбор билетов длится три месяца. Сразу после него в прямом эфире выберем финалистов.')+card(icon('cup'),'Очный финал','Финалисты подтверждают участие и приезжают лично. Для остальных сразу стартует новый сезон.')+`<p class="note">Порядок отбора и условия получения призов будут указаны в официальных правилах.</p>`+next(7,'В кабинет'))
default:return results(n)
}}

function events(a){
 if(a==='finish'&&id===19&&!received.has(chosen)){award();return location.replace('#/screen/tf-21')}
 if(Object.hasOwn(products,a))return location.hash='/screen/tf-25/'+a
 return later(a)
}



const oldLinks={28:33,29:27,34:27}
const outcome=new URLSearchParams(location.search).get('outcome')==='next'?32:30
let retried=false,stage=oldLinks[id]||(id===40?30:[30,31,32,33,35,36].includes(id)?id:27)
let newSeason=false
const late=id===39
const cutoff=()=>stage!==27
const seasonTitle=()=>newSeason?'Сезон 2':'Сезон 1'
const dateLabel=()=>newSeason?'1 сентября':'1 июня'
const seasonArt=(tag,pic)=>`<section class="scene seasonal"><small>${tag}</small>${pic}</section>`
const seasonInfo=(title,text)=>`<section class="seasonCopy"><h1>${title}</h1><p>${text}</p></section>`
const startNext=()=>next('season','В новый сезон')
function startSeason(){
 if(newSeason||![32,35,36].includes(stage))return
 stage=27
 newSeason=true
 count=0
 received.clear();savedCourse=''
 location.replace('#/screen/tf-07')
}
function applySeason(){
 if(oldLinks[id])return location.replace('#/screen/tf-'+oldLinks[id])
 if(newSeason&&[30,31,32,33,35,36,40].includes(id))return location.replace('#/screen/tf-07')
 if(stage===31&&id===30)return location.replace('#/screen/tf-31')
 if(id===33&&stage!==33)return location.replace('#/screen/tf-'+stage)
 if(id===33)timer=setTimeout(()=>{stage=outcome;location.replace('#/screen/tf-'+outcome)},15000)
 if(id===7&&[32,35,36].includes(stage)){startSeason();return}
 if(newSeason&&id===7)root.querySelector('header strong').textContent='ТуторФест · 2'
 if(late&&!newSeason)root.querySelectorAll('.timer b:first-of-type').forEach(e=>e.textContent='3 д')
 if(!cutoff())return
 root.querySelectorAll('[data-a="12"],[data-a="14"]').forEach(b=>{b.disabled=true;b.textContent='Сбор билетов завершён'})
 const status={33:'Идёт эфир',30:'Ты в финале!',31:'Участие подтверждено'}
 root.querySelectorAll('.timer').forEach(e=>e.textContent=status[stage]||'Сезон завершён')
 const primary=root.querySelector('.wallet .cta')
 if(primary){primary.disabled=false;primary.dataset.a=stage;primary.textContent=stage===33?'Смотреть эфир':'К очному финалу'}
}
function results(n){
switch(n){
case 27:return page('Итоги',`<section class="scene airDate"><small>${seasonTitle()} · Идёт сбор билетов</small><h1>${dateLabel()}</h1><strong>19:00 МСК</strong><p>Выбор финалистов в прямом эфире</p></section>`
 +card(ticket,'Собирай билеты','Сезон длится три месяца. Каждый билет участвует в отборе.',15)
 +card(icon('play'),'Смотри прямой эфир','Начнём сразу после закрытия сбора билетов. Подарки получат все зрители.')
 +card(icon('cup'),'Выйди в финал','Финалисты встретятся лично, чтобы разыграть CHANGAN UNI-S.')
 +next(money>=100?12:14,'Купить билеты')+link(15,'Мои билеты'))
case 33:return page('Выбор финалистов',`<section class="scene stream"><small>● &nbsp; В эфире</small>${car}${cat}</section>`
 +seasonInfo('Кто выйдет в финал?','Прямо сейчас выбираем участников очного финала. Твои билеты уже в розыгрыше.')
 +card(box,'Подарок каждому зрителю','В эфире расскажем, как его получить.')
 +card(ticket,'Твои билеты','В отборе — '+count,15)
 +'<p class="note">Твой результат появится здесь после эфира.</p>')
case 30:return page('Очный финал',seasonArt('Сезон 1 · Итоги отбора',cat)
 +seasonInfo('Ты в финале!','Твой билет прошёл отбор. Теперь ты можешь выиграть CHANGAN UNI-S на очном финале.')
 +card(icon('cup'),'Нужно быть лично','Подтверди, что готов приехать. Дату и место сообщим в кабинете.')
 +next('confirm','Подтвердить участие')+link(7,'Решу позже'))
case 31:return page('Очный финал',seasonArt('Сезон 1 · Финалист',car)
 +seasonInfo('Участие подтверждено!','Ждём тебя на очном финале ТуторФеста. Здесь появятся дата, адрес и время встречи.')
 +card(icon('tasks'),'Что дальше','После очного финала тебе откроется следующий сезон.')
 +next(7,'В кабинет'))
case 32:return page('Итоги отбора',seasonArt('Сезон 2 уже начался',cat)
 +seasonInfo('Впереди новый сезон!','К сожалению, ты не попал в этот финал. Но мы уже запустили новый сезон ТуторФеста.')
 +card(ticket,'Новый шанс на победу','Выполняй задания и собирай билеты для следующего отбора.')
 +startNext())
case 35:return page('Итоги финала',seasonArt('Сезон 1 · Главный приз',car)
 +seasonInfo('Ты выиграл<br>CHANGAN UNI-S!','Поздравляем с победой в очном финале! Все налоги за выигрыш берём на себя.')
 +card(icon('gift'),'Как получить автомобиль','Подробности появятся в твоём кабинете.')
 +startNext())
case 36:return page('Итоги финала',seasonArt('Сезон 1 · Очный финал',cat)
 +seasonInfo('Спасибо за участие!','Ты дошёл до очного финала ТуторФеста. Теперь тебе открыт новый сезон.')
 +card(ticket,'Сезон 2 уже идёт','Собирай билеты и участвуй в следующем отборе.')
 +startNext())
default:return misc(n)
}}

function later(a){
 if(a==='confirm'){stage=31;return location.replace('#/screen/tf-31')}
 if(a==='season')return startSeason()
 if(a==='retry'&&id===41&&!retried){retried=true;return action('buy')}
}


const notices={
37:[gem,'Задание выполнено!','Ты прошёл 5 уроков. На баланс ТуторФеста начислено 50 алмазов.',21,'Мой баланс'],
38:[icon('tasks'),'Новые задания','Загляни на ТуторФест, выполняй задания и пополняй баланс алмазов.',18,'К заданиям'],
40:[icon('cup'),'Отбор завершён','Мы выбрали участников очного финала ТуторФеста. Узнай, прошёл ли твой билет.',30,'Мой результат']
}
function notice(n){
const [pic,title,desc,target,label]=notices[n]
return returnHome().replace(/<section class="return scene">[\s\S]*?<\/section>/,`<section class="notice">${close(11)}<small>${pic} ТуторФест</small><h2>${title}</h2><p>${desc}</p>${next(target,label)}</section>`)
}
const skeletons={7:[320,144,84],18:[140,90,90,90,90,90],23:[300,180,56],15:[170,88,88,88]}
const requested=Number(new URLSearchParams(location.search).get('load')),loading=skeletons[requested]?requested:7
function skeleton(key){
return `<div class="skeleton" aria-busy="true" aria-label="Загрузка"><header><i></i></header>${skeletons[key].map((h,i)=>`<section style="height:${h}px" class="${i===0&&h>250?'large':''}"><b></b><div><i></i><i></i></div></section>`).join('')}</div>`
}
function misc(n){
if(notices[n])return notice(n)
if(n===39)return returnHome(true)
if(n===41)return sheet(ticket,'Покупка не завершена','Алмазы не списаны. Проверь соединение и повтори покупку.',`<aside>${q} билета за ${q*price} алмазов</aside>`+next('retry','Повторить покупку')+link(7,'Отмена'))
if(n===42){
 timer=setTimeout(()=>go(loading),2200)
 return skeleton(loading)
}
return home()
}


const challenges=[
 ['book','Пройди 5 уроков','В любом курсе TutorPlace',50,'К урокам',3,5],
 ['play','Пройди тренировку','Выбери занятие по душе',80,'Начать'],
 ['share','Поделись курсом','Расскажи о нём в соцсетях',100,'Поделиться'],
 ['star','Оставь отзыв','О курсе или тренировке',150,'Оставить'],
 ['bell','Подпишись на нас','В социальной сети',100,'Перейти'],
 ['phone','Попробуй приложение','Выполни первое действие',100,'Открыть'],
 ['tasks','Пройди тест','Проверь свои знания',60,'Начать'],
 ['play','Сделай разминку','Удели себе пять минут',40,'Начать'],
 ['book','Изучи новый раздел','Выбери интересную тему',50,'Выбрать'],
 ['star','Оцени приложение','Расскажи о впечатлениях',50,'Оценить'],
 ['heart','Добавь курс в избранное','Выбери любой курс',price,'Выбрать курс']
]
const favorite=challenges.length-1
let savedCourse=''
paths.heart='M12 21 3 12C-3 5 7-1 12 6 17-1 27 5 21 12Z'
Object.assign(paths,{share:'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',phone:'M6 2h12v20H6zM11 18h2'})
let chosen=0,received=new Set(),prize='phones'
const task=()=>challenges[chosen]
const available=()=>[favorite,...challenges.slice(0,favorite).map((_,i)=>i)].filter(i=>!received.has(i))
function taskRow(i){
 const [symbol,title,desc,value,label,v,total]=challenges[i]
 if(received.has(i))return `<article class="job finished"><em>${icon(symbol)}</em><div><b>${title}</b><p>${i===favorite?'«'+savedCourse+'»':'Награда на балансе'}</p></div><span>✓ Выполнено</span></article>`
 return `<article class="job"><em>${icon(symbol)}</em><div><b>${title}</b><p>${desc}</p>${total?`<div class="mini"><progress max="${total}" value="${v}"></progress>${v}/${total}</div>`:''}</div><section><b>${gem}+${value}</b>${btn('job'+i,v?'Продолжить':label,'miniBtn')}</section></article>`
}
function tasksView(short){
 const list=short?available():[...Array.from(received).reverse(),...available()]
 const intro=short?`<div class="funds">${gem}<div><strong>${money} алмазов</strong><p>100 алмазов = 1 билет</p></div></div><h2>Доступные задания</h2>`:
 `<section class="earn"><div><small>${gem} ${money} алмазов</small><h1>Зарабатывай<br>алмазы</h1><p>Выбирай задания и получай<br>алмазы за активность</p></div>${box}</section>`
 return page(short?'Мои алмазы':'Задания',intro+(list.length?`<div class="jobs">${list.slice(0,short?4:list.length).map(taskRow).join('')}</div>`:'<p>Все задания выполнены</p>')+(short?next(18,'Все задания'):list.length>5?'<p class="scrollTip">Всего заданий — '+list.length+' · Листай вниз ↓</p>':''))
}
function taskPage(){
 const [symbol,title,desc,value,label,v,total]=task()
 return page('Задание',panel(icon(symbol),title,desc)+(total?progressBlock(v):'')+card(gem,'Награда',value+' алмазов')+next('finish',label)+link(18,'Все задания'),18)
}
function award(){
 if(!received.has(chosen)){received.add(chosen);money+=task()[3]}
}
const products={
 phones:['Наушники',headphones,'Для занятий и любимой музыки.'],
 watch:['Смарт-часы',clock,'Для отслеживания активности.'],
 speaker:['Умная колонка',null,'Для музыки, таймеров и голосовых подсказок.'],
 fryer:['Аэрогриль',null,'Для домашних обедов и быстрых ужинов.'],
 massager:['Массажёр',null,'Для отдыха после тренировок.'],
 lamp:['Умная лампа',null,'Для комфортного освещения рабочего места.']
}
const productArt=k=>products[k][1]||`<img alt="" src="assets/${k}.png">`

const stories={
 car:['В пятницу после работы — за город!','Высокая посадка и хороший обзор пригодятся и в городе, и на просёлке.','В просторный багажник поместятся чемоданы, самокат и корзина для пикника.','Подключи смартфон и включи любимый плейлист. Можно ехать!'],
 phones:['Любимая музыка на весь день','Включи лекцию по дороге на работу или подкаст на прогулке.','Мягкие амбушюры охватывают уши. Удобно слушать целый урок подряд.','Вечером устрой домашний киносеанс, пока все спят.'],
 watch:['Тренировки в твоём ритме','Следи за шагами и замечай, сколько проходишь за обычный день.','Запускай тренировку с запястья и смотри, сколько времени уже в движении.','Проверяй уведомления, не доставая телефон из сумки.'],
 speaker:['Скажи, что включить','Начни утро с любимой песни, пока завариваешь кофе.','Попроси поставить таймер или узнать погоду, даже если руки заняты.','Вечером включи звуки дождя и дай себе несколько минут тишины.'],
 fryer:['Ужин с хрустящей корочкой','Запекай овощи и готовь курицу с минимумом масла.','Две корзины позволяют готовить основное блюдо и гарнир одновременно.','Выбери режим и займись своими делами. Стоять у плиты не придётся.'],
 massager:['Пауза после тренировки','После пробежки удели пару минут икрам и бёдрам.','Выбирай комфортную интенсивность массажа и меняй её по ощущениям.','Компактный массажёр легко взять в спортзал или в поездку.'],
 lamp:['Свой свет для каждого занятия','Направь свет на тетрадь, когда конспектируешь новый урок.','Настрой яркость и оттенок под себя. Для работы — поярче, для вечернего чтения — потеплее.','Управляй светом со смартфона, не вставая с дивана.']
}
function prizePage(key){
 const main=key==='car'
 const [lead,...points]=stories[key]
 return page(main?'Главный приз':'Дополнительный приз',`<section class="scene rewardArt">${main?car:productArt(key)}</section>
 <section class="story"><h1>${main?'CHANGAN UNI-S':products[key][0]}</h1><b>${lead}</b>
 ${points.map(t=>`<p>${t}</p>`).join('')}
 <div>${main?'Все налоги за выигрыш берём на себя':'Для участия нужен билет ТуторФеста'}</div></section>
 ${card(ticket,'Мои билеты','В розыгрыше — '+count,15)}
 ${next(money>=100?12:14,'Купить билеты')}${link(26,'Правила участия')}`,23)
}

function purchaseSummary(){
 return sheet(ticket,bought===1?'Билет добавлен!':'Билеты добавлены!',`<span class="gain">+${bought} ${bought===1?'билет':bought<5?'билета':'билетов'}</span>`,`<section class="totals"><b>Теперь у тебя</b><div class="row"><div>${gem}<div>Алмазы<strong>${money}</strong></div></div><div>${ticket}<div>Билеты<strong>${count}</strong></div></div></div></section>`+next(15,'Мои билеты'))
}



function rewardWindow(){
 const back=available().length?18:22
 return sheet(gem,'Задание выполнено!',`Начислили ${task()[3]} алмазов на твой счёт.`,btn('thanks','Спасибо'),back,rest(18))
}
function cabinetCoach(mode){
 const offer=mode==='exchange'
 if(mode==='secret')return cabinet()+`<div class="coach afterJob">${close(7)}<div class="merchant"><img src="assets/mascot-secret.png" alt="Кот придерживает закрытый плащ"></div><section class="bubble"><strong>Пс-с… А хочешь, покажу ЕЩЁ кое‑что?</strong></section>${btn('reveal','Что? 😳','cta')}</div>`
 const portrait=offer?`<div class="merchant"><img src="assets/mascot-merchant.png" alt="Кот показывает билетики на подкладке плаща">${ticket.repeat(4)}</div>`:cat
 const speech=offer?`<strong>Не бойся! Алмазики есть?</strong><p>У меня тут билетики. По ${price} алмазов за штуку. Ну что, по лапам?</p>`:
 `<strong>Отличное начало!</strong><p>Первое задание выполнено, награда у тебя! Заглядывай в «Задания» почаще — там постоянно появляются новые!</p>`
 return cabinet()+`<div class="coach afterJob">${close(7)}${portrait}<section class="bubble" id="instruction">${speech}</section>${offer?'':btn('showTickets','Спасибо! 😊','cta')}</div>`
}
function highlightCabinet(){
 const offer=lessonMode==='exchange'
 root.classList.add(lessonMode)
 if(!offer){
  for(const node of root.querySelectorAll('[data-a]'))if(!node.closest('.coach'))node.inert=true
  return
 }
 const focus=root.querySelector('.wallet')
 focus.classList.add('spotlight')
 const action=focus.querySelector('button')
 action.setAttribute('aria-describedby','instruction')
 for(const node of root.querySelectorAll('[data-a]')){
  if(node!==action&&!node.closest('.coach'))node.inert=true
 }
}


const tourStep=()=>location.hash.split('/')[3]
const endSteps={won:13,draw:7,more:7,explore:23,done:7}
const visitStep=k=>location.replace('#/screen/tf-'+String(endSteps[k]).padStart(2,'0')+'/'+k)
let exploring=false
function postPurchase(k){
 const steps={
 won:['buyInfo',count===2?'Вот теперь у тебя уже два билета!':'Теперь у тебя '+count+' '+(count<5?'билета':'билетов')+'!', 'Чем больше билетов, тем больше шансов выиграть автомобиль!','А когда розыгрыш?','draw'],
 draw:['cup','Самое интересное — в прямом эфире!',dateLabel()+' в 19:00 МСК выберем финалистов. В «Итогах» смотри эфир и проверяй свой результат.','А что ещё можно выиграть?','more'],
 more:['gift','Думаешь, у нас только машина?','Загляни в «Призы»! Там наушники, умные часы, техника для дома и ещё куча подарков.','Посмотреть призы','explore'],
 done:['tasks','Ну всё, теперь ты знаешь все мои секреты!','Заглядывай почаще за новыми заданиями. Копи алмазы и меняй их на билеты, чтобы увеличить шансы на победу!','За новыми заданиями','nextTasks']
 }
 const [target,title,body,label,action]=steps[k]
 root.classList.add('closingTour',k)
 root.innerHTML=cabinet()+`<div class="coach closingCoach">${close(7)}<section class="bubble" id="instruction"><strong>${title}</strong><p>${body}</p></section>${cat}${btn(action,label)}</div>`
 const focus=root.querySelector(k==='won'?'.wallet [data-a="15"]':'nav [data-a="'+target+'"]')
 focus.classList.add('spotlight')
 focus.setAttribute('aria-describedby','instruction')
 for(const node of root.querySelectorAll('[data-a]'))if(!node.closest('.coach')&&node!==focus)node.inert=true
}

let lessonMode=''
const lessonEntry=id===7&&['praise','secret','exchange'].includes(location.hash.split('/')[3])
if(endSteps[tourStep()]===id||tourStep()==='guided'){
 chosen=favorite;savedCourse=courses[0][1];award();q=1
 if(tourStep()!=='guided'){count=2;money=350}
}
if(id===21||lessonEntry){chosen=favorite;savedCourse=courses[0][1]}
if(lessonEntry||[21,37].includes(id))award()
if(id===22)received=new Set(available())
render()
