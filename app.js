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
<div class="timer">До розыгрыша <i></i><b>89 д</b><b>14 ч</b><b>32 м</b></div></section>
<section class="wallet"><div class="row"><div role="button" tabindex="0" data-a="16">${gem}<div>Алмазы<strong>${money}</strong></div></div><div role="button" tabindex="0" data-a="15">${ticket}<div>Билеты<strong>${count}</strong></div></div></div>
${money>=price?btn('12','Купить билеты'):btn('tasks','К заданиям')}</section>
<nav>${[['tasks','Задания'],['cup','Итоги'],['gift','Призы']].map(([k,t])=>btn(k,icon(k)+t,'tile')).join('')}</nav>
<h2>Задания</h2><article id="tasks" data-a="19" role="button" tabindex="0"><em>${icon('book')}</em><div><b>Пройди 5 уроков</b><p>${received.has(0)?5:3} из 5 уроков</p><progress max="5" value="${received.has(0)?5:3}"></progress></div><small>+50 ${gem}</small></article>`
const modal=()=>`<div class="shade"><section role="dialog" aria-label="Покупка билетов" class="sheet">${close('07')}<div class="stub">${ticket}</div><h1>Купить билеты</h1><p>1 билет = ${price} алмазов</p>
<section class="receipt"><div>Твой баланс<b>${money} ${gem}</b></div>
<div>Количество<div class="counter">${btn('-', '−','round','Уменьшить')}<strong>${q}</strong>${btn('+','+','round','Увеличить')}</div></div>
<div><strong>Итого</strong><strong>${q*price} ${gem}</strong></div></section>
${btn('buy','Купить '+q+(q===1?' билет':q<5?' билета':' билетов'))}</section></div>`

const box=art('gift-box'),openBox='<img class="opened" alt="" src="assets/gift-box-open.png">'
const phase=+new URLSearchParams(location.search).get('phase')
const num=()=>Number(location.hash.split('-').pop())||1
let id=num(),timer,step=phase||1,bought=2,confirmed=false,won=false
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
function reveal(k){
return onboarding(4)+`<div class="shade reveal"><section role="dialog" class="burst s${k}">${close(4)}<div class="magic">${k<2?box:openBox}${k>=3?ticket:''}</div>${k>=4?'<h1>Твой первый билет!</h1>':''}${k>=5?Array.from({length:20},(_,j)=>`<u style="left:${4+j*4.8}%;top:${8+(j*47)%54}%;transform:rotate(${j*43}deg)"></u>`).join(''):''}${k===6?next(6,'Забрать билет'):''}</section></div>`
}
function view(n){
switch(n){
case 1:return home()
case 2:return welcome()
case 3:case 4:return onboarding(n)
case 5:return reveal(step)
case 6:return sheet(ticket,'Поздравляем!','Первый билет достался тебе бесплатно. Он уже участвует в розыгрыше ТуторФеста.',next(8,'В кабинет'),7,onboarding(4))
case 7:return cabinet()
case 12:return cabinet()+modal()
default:return more(n)
}}
function render(){
 clearTimeout(timer)
 root.className='s'+id+(id===5&&!phase?' live':'')
 if(id===41&&retried)return location.replace('#/screen/tf-13')
 root.innerHTML=view(id)
 if(id===7)root.querySelector('header button').dataset.a='11'
 if(stage===27&&id===7&&hasSchedule)root.querySelector('.timer').textContent='Эфир сегодня в 19:00 МСК'

 if(id===28){
  const until=Date.now()+60000
  timer=setInterval(()=>{
   const left=Math.ceil((until-Date.now())/1000)
   if(left<=0){clearInterval(timer);stage=33;go(33)}
   else root.querySelector('.timeleft').textContent='0:'+String(left).padStart(2,'0')
  },1000)
 }
 if(late)root.querySelectorAll('.timer b:first-of-type').forEach(e=>e.textContent='3 д')
 if(cutoff()){
 root.querySelectorAll('[data-a="12"],[data-a="14"]').forEach(b=>{b.disabled=true;b.textContent='Покупка завершена'})
 root.querySelectorAll('.timer').forEach(e=>e.textContent=stage>=34?'Розыгрыш завершён':'Приём билетов завершён')
 }
 if(id===5&&!phase)timer=setTimeout(()=>{if(step<6){step++;render()}else go(6)},[0,650,700,700,650,650,1400][step])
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
 if(+a===30&&id===29&&stage===32)return go(32)
 if(+a===19){chosen=0;if(received.has(0))return go(20)}
 if(a.startsWith('job')){chosen=+a.slice(3);return go(19)}
 if(+a===33)stage=33
 if(+a===34)stage=34
 if(+a===36)stage=36
 if(+a===12&&money<100)return go(14)
 if(+a)return go(+a)
 if(a==='+'||a==='-'){q+=a==='+'?1:-1;return render()}
 action(a)
}
onhashchange=()=>{id=num();if(id===12)purchaseLocked=false;step=phase||1;q=Math.max(1,Math.min(2,Math.floor(money/price)));render()}
onkeydown=e=>{if(e.key==='Escape')root.querySelector('.shade .close, .close, header button')?.click()
 if(e.key==='Enter'&&e.target.matches('[role=button]'))e.target.click()}


function tour(n){
const hints=['Выполняй задания и копи алмазы','Узнай, кто вышел в финал','Посмотри все подарки']
const tips=n===9?`<div class="hints">${hints.map(t=>`<b>${t}</b>`).join('')}</div>`:`<section class="speech"><strong>${n===8?'Добро пожаловать на ТуторФест!':'Твой первый билет уже здесь!'}</strong><p>${n===8?'Я покажу, где искать задания, призы и твои билеты.':'Нажми на счётчик, чтобы увидеть все свои билеты и их номера.'}</p></section>${cat}`
return cabinet()+`<div class="shade guide">${close(7)}${tips}<footer>${dots(n-7)}${next(n===10?7:n+1,n===10?'Понятно':'Далее')}</footer></div>`
}
function returnHome(last=false){
return home().replace(/<section class="promo scene">[\s\S]*?<\/section>/,`<section class="return scene"><small>${icon('gift')} ТуторФест</small><h1>${last?'До розыгрыша<br><span>3 дня</span>':'Снова на<br><span>ТуторФест!</span>'}</h1><p>${last?'Загляни в кабинет и проверь свои билеты.':'Выполняй задания и получай больше билетов.'}</p>${last?car:cat}${next(7,'В кабинет')}</section>`)
}
const panel=(pic,title,desc)=>`<section class="panel">${pic}<h1>${title}</h1><p>${desc}</p></section>`

const purchases=()=>Array.from({length:count},(_,i)=>card(ticket,'Демо № 00'+(i+1),i?'Куплен за 100 алмазов':'Подарок ТуторФеста')).join('')
function more(n){
switch(n){
case 8:case 9:case 10:return tour(n)
case 11:return returnHome()
case 13:return purchaseSummary()
case 14:return sheet(gem,'Не хватает алмазов',`Для покупки нужно 100 алмазов. У тебя ${money}, осталось собрать ещё ${100-money}.`,next(18,'К заданиям'))
case 15:return page('Мои билеты',panel(ticket,'Билетов в розыгрыше — '+count,'Все билеты участвуют в розыгрыше ТуторФеста.')+purchases()+next(money<100?14:12,'Купить билеты'))
case 16:return tasksView(true)

default:return rest(n)
}}
function action(a){
if(a==='buy'){
 if(cutoff()||purchaseLocked)return
 purchaseLocked=true
 if(money<price*q)return go(14)
 bought=q;count+=q;money-=q*price;return go(13)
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
case 19:return taskPage(received.has(chosen))
case 20:return taskPage(true)
case 21:return sheet(gem,'+'+task()[3]+' алмазов','За задание «'+task()[1]+'». Теперь на балансе '+money+' алмазов.',next(12,'Купить билеты')+link(available().length?18:22,'К заданиям'),7,rest(20))
case 22:return page('Задания',panel(cat,'Все задания выполнены','Сейчас новых заданий нет. Загляни в кабинет, чтобы проверить свой баланс.')+next(7,'В кабинет'))
case 23:return catalog()
case 24:return page('Главный приз',`<section class="scene detail">${car}</section>`+panel('','CHANGAN UNI-S','Для участия в розыгрыше нужен билет ТуторФеста. Финал пройдёт очно.')+card(ticket,'Мои билеты','В розыгрыше — '+count,15)+next(money>=100?12:14,'Купить билеты')+link(26,'Правила участия'),23)
case 25:return sheet(prizePic(),prizeName(),products[prize][2]+' Для участия в розыгрыше нужен билет фестиваля.',next(15,'Мои билеты')+link(26,'Правила участия'),23,catalog())
case 26:return page('Правила участия',card(icon('tasks'),'Выполняй задания','Выбирай активности на TutorPlace и получай алмазы.')+card(gem,'Собирай алмазы','Обменивай каждые 100 алмазов на один билет.')+card(ticket,'Участвуй в розыгрыше','Смотри свои билеты в кабинете. Результаты отбора появятся в разделе «Итоги».')+card(icon('cup'),'Очный финал','Финалистам нужно присутствовать лично.')+`<p class="note">Порядок отбора и условия получения призов будут указаны в официальных правилах.</p>`+next(7,'В кабинет'))
default:return results(n)
}}

function events(a){
 if(a==='finish'){award();return go(20)}
 if(Object.hasOwn(products,a)){prize=a;return go(25)}
 return later(a)
}


let retried=false,stage=id===40?34:id>=27&&id<=36?id:27
const late=id===39,hasSchedule=id===27
const cutoff=()=>stage>=28

const finalist=()=>page('Результаты отбора',liveInfo()+panel(cat,'Ты в финале!','Поздравляем! Твой билет прошёл отбор на очный финал ТуторФеста.')+card(icon('cup'),'Что дальше','Для участия в финале нужно присутствовать лично.')+ (confirmed?card(icon('tasks'),'Участие подтверждено','Сегодня в 19:00 МСК.'):next(31,'Подтвердить участие'))+link(33,'К трансляции'),29)
const winnerRow=(pic,prize,name)=>card(pic,prize,name)
const winners=()=>page('Итоги розыгрыша',`<section class="scene win"><small>${icon('cup')} Главный приз</small>${car}<h2>CHANGAN UNI-S</h2><b>${won?'Твой выигрыш':'Анна К.'}</b></section><h2>Другие победители</h2>`+winnerRow(headphones,'Наушники','Михаил Р.')+winnerRow(clock,'Смарт-часы','Ольга Л.')+`<p class="note">Демонстрационные результаты</p>`+(won?next(35,'Мой выигрыш'):next(36,'Моё участие')))
function results(n){
 switch(n){
case 27:return page('Итоги',liveInfo()+panel(icon('cup'),'Скоро в эфире','Смотри розыгрыш автомобиля и других призов в прямом эфире.')+next(33,'К трансляции')+link(15,'Мои билеты'))
case 28:return page('Финал',liveInfo()+panel(ticket,'До эфира <span class="timeleft">1:00</span>','Приём билетов завершён. Твои билеты уже в розыгрыше.')+next(33,'К трансляции')+link(15,'Мои билеты'))
 case 29:return page('Итоги',liveInfo()+next(33,'К трансляции')+link(30,'Мой результат')+'<h2>Участники финала</h2>'+['Анна К.','Михаил Р.','Ольга Л.'].map(v=>card(icon('cup'),v,'Финалист')).join('')+'<p class="note">Демонстрационный список</p>')
 case 30:return finalist()
 case 31:return sheet(icon('cup'),'Подтверди участие','Сможешь присутствовать на финале лично сегодня в 19:00 МСК?',next('confirm','Да, буду лично')+link(30,'Решу позже'),30,finalist())
case 32:return page('Итоги отбора',liveInfo()+panel(cat,'Спасибо за участие!','В этот раз твои билеты не прошли отбор. Посмотри финал вместе с нами.')+next(33,'К трансляции')+link(29,'Финалисты'))
case 33:return broadcast()
 case 34:return winners()
 case 35:return sheet(car,'Ты выиграл<br>CHANGAN UNI-S!','Поздравляем с главным призом! Порядок получения приза смотри в официальных правилах. Подробности появятся в кабинете.',next(34,'Все победители'),34,winners())
 case 36:return page('ТуторФест',panel(cat,'Фестиваль завершён','Спасибо, что учился вместе с нами и участвовал в ТуторФесте!')+card(ticket,'Твоё участие','Билетов в розыгрыше — '+count,15)+card(icon('cup'),'Победители','Итоги розыгрыша',34)+next(11,'На главную'))
 default:return misc(n)
 }}
function later(a){
 if(a==='confirm'){confirmed=true;return go(30)}
 if(a==='retry'&&id===41&&!retried){retried=true;return action('buy')}
}
won=id===35

const notices={
37:[gem,'Задание выполнено!','Ты прошёл 5 уроков. На баланс ТуторФеста начислено 50 алмазов.',21,'Мой баланс'],
38:[icon('tasks'),'Новые задания','Загляни на ТуторФест, выполняй задания и пополняй баланс алмазов.',18,'К заданиям'],
40:[icon('cup'),'Итоги ТуторФеста','Результаты розыгрыша опубликованы. Узнай, кто выиграл автомобиль и другие призы.',34,'Смотреть итоги']
}
function notice(n){
const [pic,title,desc,target,label]=notices[n]
return returnHome().replace(/<section class="return scene">[\s\S]*?<\/section>/,`<section class="notice">${close(11)}<small>${pic} ТуторФест</small><h2>${title}</h2><p>${desc}</p>${next(target,label)}</section>`)
}
const skeletons={7:[320,144,84,100],18:[140,90,90,90,90,90],23:[300,180,56],15:[170,88,88,88]}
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
 ['star','Оцени приложение','Расскажи о впечатлениях',50,'Оценить']
]
Object.assign(paths,{share:'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',phone:'M6 2h12v20H6zM11 18h2'})
let chosen=0,received=new Set(),prize='phones'
const task=()=>challenges[chosen]
const available=()=>challenges.map((_,i)=>i).filter(i=>!received.has(i))
function taskRow(i){
 const [symbol,title,desc,value,label,v,total]=challenges[i]
 return `<article class="job"><em>${icon(symbol)}</em><div><b>${title}</b><p>${desc}</p>${total?`<div class="mini"><progress max="${total}" value="${v}"></progress>${v}/${total}</div>`:''}</div><section><b>${gem}+${value}</b>${btn('job'+i,v?'Продолжить':label,'miniBtn')}</section></article>`
}
function tasksView(short){
 const list=available()
 const intro=short?`<div class="funds">${gem}<div><strong>${money} алмазов</strong><p>100 алмазов = 1 билет</p></div></div><h2>Доступные задания</h2>`:
 `<section class="earn"><div><small>${gem} ${money} алмазов</small><h1>Зарабатывай<br>алмазы</h1><p>Выбирай задания и получай<br>алмазы за активность</p></div>${box}</section>`
 return page(short?'Мои алмазы':'Задания',intro+(list.length?`<div class="jobs">${list.slice(0,short?4:10).map(taskRow).join('')}</div>`:'<p>Все задания выполнены</p>')+(short?next(18,'Все задания'):list.length>5?'<p class="scrollTip">Всего заданий — '+list.length+' · Листай вниз ↓</p>':''))
}
function taskPage(finished){
 const [symbol,title,desc,value,label,v,total]=task()
 return page(finished?'Задание выполнено':'Задание',panel(finished?cat:icon(symbol),finished?'Готово!':title,finished?'Награда за задание «'+title+'» уже на балансе.':desc)+(total?progressBlock(finished?total:v):'')+card(gem,finished?'Начислено':'Награда',value+' алмазов')+(finished?next(21,'Посмотреть баланс'):next('finish',label))+link(18,'Все задания'),18)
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
const prizeName=()=>products[prize][0]
const prizePic=()=>productArt(prize)
function purchaseSummary(){
 return sheet(ticket,bought===1?'Билет добавлен!':'Билеты добавлены!',`<span class="gain">+${bought} ${bought===1?'билет':bought<5?'билета':'билетов'}</span>`,`<section class="totals"><b>Теперь у тебя</b><div class="row"><div>${gem}<div>Алмазы<strong>${money}</strong></div></div><div>${ticket}<div>Билеты<strong>${count}</strong></div></div></div></section>`+next(15,'Мои билеты'))
}


const schedule=late?'Через 3 дня · 19:00 МСК':'Сегодня в 19:00 МСК' 
const liveInfo=()=>`<section class="liveInfo"><small>${icon('play')} Трансляция финала</small><h1>${schedule}</h1><p>Демонстрационное расписание</p></section>`
const broadcast=()=>page('Трансляция финала',`<section class="scene stream"><small>Демоэфир</small>${car}${cat}</section>`+panel('','Финал ТуторФеста','Сегодня · 19:00 МСК. Здесь будет прямая трансляция розыгрыша главного приза.')+next(29,'Участники финала')+link(34,'Результаты розыгрыша'))
if([20,21,37].includes(id))award()
if(id===22)received=new Set(available())
render()
