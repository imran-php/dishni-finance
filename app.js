const $=s=>document.querySelector(s), app=$('#app'),modal=$('#modal')
const i=(name,size=21)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||''}</svg>`
const brand='<a class="brand" href="#home"><img src="logo.svg" alt="">dishni finance</a>'
const btn=(label,action,icon='',cls='primary')=>`<button class="${cls}" data-act="${action}">${icon?i(icon):''}${label}</button>`
const roles=['Покупатель','Продавец','Администратор'],roleIcons=['UserRound','Store','UserRoundCog']
const steps=[
['FilePlus2','Создание договора','Продавец добавляет покупателя и создаёт заявку.'],
['ClipboardList','Условия сделки','Продавец указывает товар, итоговую цену и срок рассрочки.'],
['Link2','Ссылка покупателю','После одобрения продавец передаёт покупателю ссылку на договор.'],
['FilePenLine','Подписание','Обе стороны проверяют условия и подписывают договор.'],
['CalendarDays','График платежей','Сервис рассчитывает суммы и даты платежей.'],
['ChartNoAxesCombined','Контроль выплат','Обе стороны видят историю платежей и остаток долга.']]
const features=[['Мои договоры','Проверяйте условия сделки и скачивайте документы.','Следите за ближайшим платежом и остатком долга.','Сверяйте даты и суммы уже внесённых платежей.'],['Новая сделка','Добавьте покупателя и укажите товар, цену и срок.','Передайте ссылку на согласование договора.','Отмечайте поступления и следите за статусами сделок.'],['Управление заявками','Рассматривайте заявки и фиксируйте решение.','Находите просроченные платежи по всем договорам.','Формируйте документы и проверяйте сводку по выплатам.']]
const faq=[['Кто заключает договор?','Продавец и покупатель. dishni finance помогает оформить сделку и вести учёт платежей. Сервис не выкупает товар и не финансирует покупку.'],['Как рассчитывается платёж?','Итоговая цена делится на число месяцев. Если разделить сумму поровну до копейки нельзя, разница учитывается в последнем платеже.'],['Где найти график и документы?','В кабинете откройте «Мои договоры» и выберите нужную покупку. После подписания под условиями появится график. Копии доступны в разделе «Документы».'],['Можно ли оформить реальную сделку?','Сейчас доступна демонстрация. Подписи и отметки об оплате условные, данные хранятся в этом браузере. Для проверки используйте вымышленные сведения.']]
function phone(){return `<div class="art" aria-hidden="true"><div class="mobile"><div class="glass">
<div class="status">9:41 <span></span><b>▮▮▮ ${i('Wifi',15)} ${i('BatteryFull',19)}</b></div>
<div class="phbrand"><img src="logo.svg">dishni finance <em>${i('Bell',20)}</em></div>
<div class="balance">Остаток к оплате<strong>120 000 ₽</strong><div class="line"><div></div></div><small>Выплачено 60 000 ₽ из 180 000 ₽</small></div>
<div class="phhead">Мои договоры <small>Все</small></div>
${[['Smartphone','iPhone 16 Pro','10 000 ₽'],['Laptop','MacBook Air','4 000 ₽'],['Sofa','Мебель','1 000 ₽']].map(([ic,t,x])=>`<div class="phrow"><span>${i(ic,21)}</span><div>${t}<small>Активен</small></div><b>${x}<small>в месяц</small></b></div>`).join('')}
</div></div>
<div class="float signed"><span>${i('BadgeCheck',27)}</span><div>Договор подписан<small>Обеими сторонами</small></div></div>
<div class="float due"><span>${i('CalendarDays',28)}</span><div><small>Ближайший платёж</small><strong>15 000 ₽</strong><small>15 января</small></div></div></div>`}
const login=btn('Войти в кабинет','login','UserRound','outline')
function landing(){app.innerHTML=`<header><div class="wrap bar">${brand}<nav><a href="#how">Как это работает</a><a href="#features">Возможности</a><a href="#faq">Вопросы и ответы</a></nav>${login}${btn('Меню','menu','Menu','menu')}</div></header>
<main><section class="hero"><div class="pattern"></div><div class="wrap inner"><div class="copy">
<h1>Исламская рассрочка.<br>Прозрачные условия.</h1>
<p>Оформляйте договоры рассрочки между продавцом и покупателем в едином цифровом пространстве.</p>
<div class="actions">${btn('Создать договор','create','Plus')}${login}</div></div>${phone()}</div></section>
<section class="wrap block" id="how"><h2>Как это работает</h2><div class="steps">${steps.map(([icon,title,desc],j)=>`<article><div class="tile">${i(icon,35)}<b>${j+1}</b></div><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div></section>
<section id="features"><div class="wrap block"><h2>Возможности кабинета</h2><div class="tabs">${roles.map((r,j)=>btn(r,'tab:'+j,'','tab')).join('')}</div><div id="feature"></div></div></section>
<section class="wrap block" id="faq"><h2>Вопросы и ответы</h2>${faq.map(([q,a])=>`<details><summary>${q}${i('Plus')}</summary><p>${a}</p></details>`).join('')}</section></main>
<footer><div class="wrap bar">${brand}<small>Демонстрационная версия</small>${login}</div></footer>`;tab(0)}
function tab(n){document.querySelectorAll('.tab').forEach((el,j)=>el.classList.toggle('selected',n===j));let [title,...list]=features[n];$('#feature').innerHTML=`<div class="featureline"><div><h3>${title}</h3>${list.map(t=>'<p>'+i('CircleCheck')+t+'</p>').join('')}${btn('Открыть кабинет','role:'+n)}</div><div class="mini"><b>${i(roleIcons[n])} ${roles[n]}</b>${[['Остаток к оплате','120 000 ₽','Ближайший платёж','15 000 ₽'],['Товар','iPhone 16 Pro','Срок рассрочки','12 месяцев'],['На рассмотрении','3 заявки','Активные договоры','12 договоров']][n].map((x,j)=>j%2?'<strong>'+x+'</strong>':'<small>'+x+'</small>').join('')}</div></div>`}


const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const money=k=>(k/100).toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽'
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const today=()=>iso(new Date()),fmt=d=>new Date(d+'T12:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})
function shift(d,n){let x=new Date(d+'T12:00'),day=x.getDate();x.setDate(1);x.setMonth(x.getMonth()+n);x.setDate(Math.min(day,new Date(x.getFullYear(),x.getMonth()+1,0).getDate()));return iso(x)}
function seed(){let data=[['iPhone 16 Pro',120000,12,4,0,'active'],['MacBook Air',48000,12,4,0,'active'],['Мебель',12000,12,4,0,'active'],['Планшет',36000,6,0,1,'wait'],['Холодильник',42000,7,2,2,'active'],['Кофемашина',24000,4,4,0,'active'],['Монитор',30000,6,0,0,'sign']]
let buyers=['Адам Алиев','Марьям Умарова','Тимур Хасанов']
return {buyers,seller:'Магазин «Сафа»',events:[],contracts:data.map(([item,amount,months,num,b,status],j)=>{let first=shift(today(),j===4?-3:j===5?-5:1-num);return {id:1048-j,item,total:amount*100,months,first,buyer:buyers[b],seller:'Магазин «Сафа»',status,sign:[status==='active',status!=='wait'],paid:Array.from({length:num},(_,k)=>shift(first,k))}})}}
const key='dishni-finance-demo-v1'
let data=JSON.parse(localStorage.getItem(key)||'null')||seed(),role=0,page='overview',filter='',timer
function toast(t){$('#notice').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',3500)}
function save(msg,c){if(msg)data.events.unshift({msg,date:today(),id:c?.id});localStorage.setItem(key,JSON.stringify(data));if(msg)toast(msg)}
function schedule(c){let base=Math.floor(c.total/c.months);return Array.from({length:c.months},(_,j)=>({c,j,date:shift(c.first,j),amount:j===c.months-1?c.total-base*j:base,paid:c.paid[j]}))}
const sum=arr=>arr.reduce((s,p)=>s+p.amount,0),rest=c=>c.total-sum(schedule(c).filter(p=>p.paid)),late=p=>!p.paid&&p.date<today()
function state(c){return c.status==='active'?rest(c)===0?'closed':schedule(c).some(late)?'late':'active':c.status}
const labels={wait:'На рассмотрении',sign:'На подписании',active:'Активен',closed:'Завершён',late:'Просрочка',reject:'Отклонена',paid:'Оплачен',next:'Предстоит'}
const badge=s=>`<span class="badge ${s}">${labels[s]}</span>`
const visible=()=>data.contracts.filter(c=>role!==0||c.buyer===(sessionStorage.buyer||data.buyers[0])&&!['wait','reject'].includes(c.status))
const payments=()=>visible().filter(c=>c.status==='active').flatMap(schedule).sort((a,b)=>a.date.localeCompare(b.date))
function pop(title,body){modal.innerHTML=`<div class="spread"><h3>${title}</h3><button data-act="close" aria-label="Закрыть">${i('X')}</button></div>${body}`;if(!modal.open)modal.showModal();modal.scrollTop=0}
function loginBox(){pop('Войти в кабинет',`<p>Выберите роль для демонстрации. Данные сохраняются только в этом браузере.</p>${roles.map((t,j)=>`<button class="role" data-act="role:${j}"><span class="roleicon">${i(roleIcons[j])}</span>${t}</button>`).join('')}`)}
const pages={overview:['Обзор','LayoutDashboard'],deals:['Мои договоры','FileText'],create:['Создать договор','FilePlus2'],requests:['Заявки','ClipboardList'],people:['Контрагенты','UsersRound'],calendar:['Календарь платежей','CalendarDays'],history:['История платежей','History'],docs:['Документы','FileCheck2'],analytics:['Финансовая аналитика','ChartNoAxesCombined'],alerts:['Уведомления','Bell'],settings:['Настройки','Settings']}
const allowed=()=>Object.keys(pages).filter(k=>!(k==='create'&&role!==1||['analytics','requests'].includes(k)&&role!==2))
const title=k=>k==='deals'&&role===2?'Все договоры':k==='deals'&&role===1?'История сделок':pages[k]?.[0]||'Договор'
function go(r,p='overview'){modal.close();filter='';let hash='#cab/'+r+'/'+p;if(location.hash===hash)render();else location.hash=hash}
function render(){modal.close();let [where,r,p,id]=location.hash.slice(1).split('/');if(where!=='cab'){landing();requestAnimationFrame(()=>{if(['features','how','faq'].includes(where))document.getElementById(where).scrollIntoView();else window.scrollTo(0,0)});return}
role=[0,1,2].includes(+r)?+r:0;page=p;filter='';if(!allowed().includes(p)&&p!=='deal')page='overview'
let current=visible().find(c=>c.id===+id)
app.innerHTML=`<div class="shell"><aside>${brand}<div class="links">${allowed().map(k=>`<a href="#cab/${role}/${k}" class="${page===k?'on':''}">${i(pages[k][1])}${title(k)}</a>`).join('')}</div><a href="#home">${i('LogOut')} На главную</a></aside>
<div class="desk"><div class="top spread"><div class="row"><button class="menu" data-act="side">Меню${i('Menu')}</button><span>Демо-режим</span></div><div class="row"><button data-act="alerts" aria-label="Уведомления">${i('Bell')}</button>${btn(roles[role],'login',roleIcons[role],'switch')}</div></div>
<main class="workspace"><div class="spread heading"><h2>${page==='deal'&&current?'Договор № '+current.id:title(page)}</h2>${role===1&&page!=='create'?btn('Создать договор','create','Plus'):''}</div>
${page==='deal'?current?detail(current):'<p>Договор недоступен. Откройте ссылку в том же браузере, где создана заявка.</p>':body()}</main></div></div>`
window.scrollTo({top:0,behavior:'instant'})}
const empty='<p class="empty">Здесь пока нет записей.</p>'
function table(head,rows){return rows.length?`<div class="scroll"><table><thead><tr>${head.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`:empty}
const link=c=>`<a class="dlink" href="#cab/${role}/deal/${c.id}">${esc(c.item)}<small>№ ${c.id}</small></a>`
function deals(list,docs=false){return table(['Договор',role?'Покупатель':'Продавец','Стоимость','Статус',''],list.map(c=>`<tr><td>${link(c)}</td><td>${esc(role?c.buyer:c.seller)}</td><td>${money(c.total)}</td><td>${badge(state(c))}</td><td>${docs?btn('Скачать','download:'+c.id,'Download','text'):btn('Открыть','detail:'+c.id,'','text')}</td></tr>`))}
function paytable(arr){return table(['По графику','Договор','Платёж','Статус',role?'Действие':'Дата оплаты'],arr.map(p=>`<tr><td>${fmt(p.date)}</td><td>${link(p.c)}</td><td>${money(p.amount)}</td><td>${badge(p.paid?'paid':late(p)?'late':'next')}</td><td>${p.paid?fmt(p.paid):role?btn('Отметить оплату','pay:'+p.c.id+':'+p.j,'Check','text'):'—'}</td></tr>`))}
const panel=(title,body)=>`<section class="panel"><h3>${title}</h3>${body}</section>`
function body(){let cs=visible(),ps=payments(),due=ps.filter(p=>!p.paid),paid=ps.filter(p=>p.paid).sort((a,b)=>b.paid.localeCompare(a.paid)),requests=cs.filter(c=>c.status==='wait')
let totals=`<div class="totals">${[[role?'Осталось получить':'Остаток к оплате',sum(due)],['Оплачено',sum(paid)],['Просрочено',sum(due.filter(late))]].map(([t,n])=>`<div><small>${t}</small><strong>${money(n)}</strong></div>`).join('')}</div>`
switch(page){
case 'overview':return '<p class="subtitle">'+esc(role===0?sessionStorage.buyer||data.buyers[0]:role===1?data.seller:'Все сделки')+'</p>'+totals+(role===2?panel('Заявки на рассмотрении',deals(requests)):panel('Ближайшие платежи',paytable(due.slice(0,3))))+panel(title('deals'),deals(cs.slice(0,5)))
case 'analytics':return totals+panel('Выплаты по договорам',cs.filter(c=>c.status==='active').map(c=>`<div class="barrow"><div class="spread">${link(c)}<span>${money(c.total-rest(c))} из ${money(c.total)}</span></div><progress value="${c.total-rest(c)}" max="${c.total}"></progress></div>`).join('')||empty)
case 'requests':return panel('Ожидают решения',deals(requests))+panel('Рассмотренные заявки',deals(cs.filter(c=>c.status!=='wait')))
case 'deals':case 'docs':return `<section class="panel"><div class="filters"><input aria-label="Поиск договора" id="query" placeholder="Товар, номер или имя"><select id="state" aria-label="Статус"><option value="">Все статусы</option>${Object.keys(labels).slice(0,6).map(k=>'<option value="'+k+'">'+labels[k]+'</option>').join('')}</select></div><div id="results">${deals(cs,page==='docs')}</div></section>`
case 'calendar':return panel('График платежей',`<div class="filters"><input aria-label="Месяц" type="month" id="month"><select id="payfilter" aria-label="Тип платежа"><option value="due">К оплате</option><option value="late">Только просроченные</option><option value="all">Все платежи</option></select></div><div id="results">${paytable(due)}</div>`)
case 'history':return panel('Внесённые платежи',paytable(paid))
case 'people':return panel(role?'Покупатели':'Продавцы',(role===1?btn('Добавить покупателя','add','UserRoundPlus','light'):'')+table(['Имя или название','Договоров'],[...new Set(role?data.buyers:cs.map(c=>c.seller))].map(x=>'<tr><td>'+esc(x)+'</td><td>'+cs.filter(c=>(role?c.buyer:c.seller)===x).length+'</td></tr>')))
case 'alerts':return panel('События',data.events.filter(e=>cs.some(c=>c.id===e.id)).map(e=>`<a class="event" href="#cab/${role}/deal/${e.id}">${esc(e.msg)} · № ${e.id}<small>${fmt(e.date)}</small></a>`).join('')+(requests.length&&role===2?'<a class="event" href="#cab/2/requests">Новые заявки · '+requests.length+'</a>':'')+due.slice(0,3).map(p=>`<a class="event" href="#cab/${role}/deal/${p.c.id}">${late(p)?'Просрочен платёж':'Платёж'} · ${money(p.amount)} · ${esc(p.c.item)}<small>${fmt(p.date)}</small></a>`).join('')+(!due.length&&!cs.length?empty:''))
case 'settings':return panel('Демонстрационный профиль',`<div class="stack">${!role?'<label>Покупатель<select id="buyerSwitch">'+data.buyers.map(x=>'<option '+(x===(sessionStorage.buyer||data.buyers[0])?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label>':''}${btn('Сменить роль','login','UserRound','light')}<p>Сброс удалит созданные в этом браузере демодоговоры и восстановит примеры.</p>${btn('Сбросить демоданные','reset','Trash2','warn')}</div>`)
case 'create':return panel('Заявка на рассрочку',`<p>Продавец — ${esc(data.seller)}. Используйте вымышленные данные.</p><form id="newdeal" class="formgrid"><label>Покупатель<input name="buyer" maxlength="70" list="buyers" placeholder="Имя и фамилия" required pattern=".*\\S.*"><datalist id="buyers">${data.buyers.map(b=>'<option value="'+esc(b)+'">').join('')}</datalist></label><label>Товар<input name="item" placeholder="Название товара" maxlength="90" required pattern=".*\\S.*"></label><label>Итоговая стоимость, ₽<input name="amount" type="number" step="0.01" min="1" max="999999999" required placeholder="120 000"></label><label>Срок, месяцев<input name="months" type="number" min="1" max="60" required value="12"></label><label>Первый платёж<input name="first" type="date" required min="${today()}" max="2099-12-31" value="${shift(today(),1)}"></label><div id="calc"></div><button class="primary">Отправить на рассмотрение</button></form>`)
}}
function detail(c){
let controls='',status=state(c)
if(c.status==='wait')controls=role===2?btn('Одобрить','approve:'+c.id,'Check')+btn('Отклонить','reject:'+c.id,'X','warn'):btn('Открыть как администратор','as:2:'+c.id,'UserRoundCog','light')
if(c.status==='sign'){
controls=role<2&&!c.sign[role]?btn('Подписать в деморежиме','sign:'+c.id,'PenLine'):''
if(role!==0)controls+=btn('Ссылка покупателю','share:'+c.id,'Link2','light')
if(role!==1&&!c.sign[1])controls+=btn('Открыть как продавец','as:1:'+c.id,'Store','light')
if(role!==0&&!c.sign[0])controls+=btn('Открыть как покупатель','as:0:'+c.id,'UserRound','light')}
return panel(esc(c.item),badge(status)+`<div class="facts">${[['Продавец',esc(c.seller)],['Покупатель',esc(c.buyer)],['Итоговая стоимость',money(c.total)],['Срок',c.months+' мес.'],['Первый платёж',fmt(c.first)],['Остаток',money(rest(c))]].map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')}</div>
<p>Продавец · ${c.sign[1]?'Подписано':'Нет подписи'} &nbsp; Покупатель · ${c.sign[0]?'Подписано':'Нет подписи'}</p><div class="actions">${controls}${btn('Скачать документ','download:'+c.id,'Download','light')}${btn('Печать / PDF','print','Printer','light')}</div>`)+(c.status==='active'?panel('График платежей',paytable(schedule(c))):'')+'<p class="note">Демонстрационная версия. Подписи и платежи условные. Документ не имеет юридической силы.</p>'}
function download(c){let html=`<!doctype html><meta charset="utf-8"><title>Договор № ${c.id}</title><style>body{font:16px/1.6 sans-serif;margin:6%;color:#142c49}table{width:100%;text-align:left}td,th{padding:8px;border-bottom:1px solid #ccc}</style><b>dishni finance · Демонстрация без юридической силы</b><h1>Карточка договора рассрочки № ${c.id}</h1>Статус · ${labels[state(c)]}<p>Продавец · ${esc(c.seller)}<br>Покупатель · ${esc(c.buyer)}<br>Товар · ${esc(c.item)}<br>Цена · ${money(c.total)}<br>Срок · ${c.months} мес.<br>Первый платёж · ${fmt(c.first)}<br>Остаток · ${money(rest(c))}</p><p>Демоподпись продавца · ${c.sign[1]?'есть':'нет'}<br>Демоподпись покупателя · ${c.sign[0]?'есть':'нет'}</p>${c.status==='active'?table(['Дата','Сумма','Дата оплаты'],schedule(c).map(p=>'<tr><td>'+fmt(p.date)+'</td><td>'+money(p.amount)+'</td><td>'+(p.paid?fmt(p.paid):'—')+'</td></tr>')):''}`
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='dishni-finance-'+c.id+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function confirmBox(title,desc,act,label){pop(title,'<p>'+desc+'</p><div class="actions">'+btn(label,act)+btn('Отмена','close','','light')+'</div>')}
document.addEventListener('click',async e=>{
let el=e.target.closest('[data-act]');if(!el){if(e.target.closest('nav a'))$('nav').classList.remove('open');if(e.target.closest('.links a'))$('aside').classList.remove('shown');return}
let [act,v,k]=el.dataset.act.split(':'),n=+v,c=data.contracts.find(c=>c.id===n)
switch(act){
case 'login':return loginBox()
case 'close':return modal.close()
case 'menu':return $('nav').classList.toggle('open')
case 'side':return $('aside').classList.toggle('shown')
case 'tab':return tab(n)
case 'role':return go(n)
case 'create':return go(1,'create')
case 'detail':return go(role,'deal/'+n)
case 'alerts':return go(role,'alerts')
case 'as':if(!n)sessionStorage.buyer=data.contracts.find(x=>x.id===+k).buyer;return go(n,'deal/'+k)
case 'add':return pop('Добавить покупателя','<form id="newbuyer" class="stack"><label>Имя и фамилия<input name="name" maxlength="70" required pattern=".*\\S.*" placeholder="Вымышленные данные"></label><button class="primary">Добавить</button></form>')
case 'print':return window.print()
case 'download':return download(c)
case 'approve':c.status='sign';save('Заявка одобрена',c);break
case 'reject':return confirmBox('Отклонить заявку?',esc(c.item)+' · '+money(c.total),'rejected:'+n,'Отклонить')
case 'rejected':c.status='reject';save('Заявка отклонена',c);break
case 'sign':return confirmBox('Подтвердить условия?',roles[role]+' · '+esc(c.item)+' · '+money(c.total)+' на '+c.months+' мес. Это имитация подписи.','signed:'+n,'Подтвердить')
case 'signed':c.sign[role]=true;if(c.sign.every(Boolean))c.status='active';save(c.status==='active'?'Договор подписан. График сформирован':roles[role]+' подтвердил условия',c);break
case 'pay':{let p=schedule(c)[+k];return confirmBox('Отметить оплату?',money(p.amount)+' за '+fmt(p.date)+'. Деньги не списываются.','paid:'+n+':'+k,'Подтвердить')}
case 'paid':c.paid[+k]=today();save('Платёж отмечен',c);break
case 'share':{let url=location.href.split('#')[0]+'#buyer/'+n;return pop('Ссылка покупателю',`<p>Для демонстрации откройте ссылку в этом же браузере. На другом устройстве данные недоступны.</p><input id="url" aria-label="Ссылка на договор" readonly value="${esc(url)}"><div class="actions">${btn('Скопировать','copy','Copy')}${btn('Открыть','as:0:'+n,'','light')}</div>`)}
case 'copy':$('#url').select();try{await navigator.clipboard.writeText($('#url').value);modal.close();toast('Ссылка скопирована')}catch{if(document.execCommand('copy')){modal.close();toast('Ссылка скопирована')}else pop('Копирование','<p>Скопируйте ссылку вручную из поля.</p>'+$('#url').outerHTML)}return
case 'reset':return confirmBox('Сбросить демоданные?','Созданные записи и изменения будут удалены из этого браузера.','clear','Сбросить')
case 'clear':data=seed();sessionStorage.removeItem('buyer');save();break
}render()})
document.addEventListener('submit',e=>{e.preventDefault();let f=e.target,x=Object.fromEntries(new FormData(f));let buyer=(x.buyer||x.name||'').trim();if(!buyer)return
if(!data.buyers.includes(buyer))data.buyers.push(buyer)
if(f.id==='newbuyer'){save();render();toast('Покупатель добавлен');return}
let c={id:Math.max(...data.contracts.map(c=>c.id))+1,item:x.item.trim(),total:Math.round(+x.amount*100),months:+x.months,first:x.first,buyer,seller:data.seller,status:'wait',sign:[false,false],paid:[]}
data.contracts.unshift(c);save('Заявка отправлена на рассмотрение',c);go(1,'deal/'+c.id)})
document.addEventListener('input',e=>{let id=e.target.id
if(id==='buyerSwitch'){sessionStorage.buyer=e.target.value;render()}
if(id==='query'||id==='state'){let q=$('#query').value.toLowerCase().trim(),s=$('#state').value;$('#results').innerHTML=deals(visible().filter(c=>(!s||state(c)===s)&&[c.item,c.buyer,c.seller,c.id].join(' ').toLowerCase().includes(q)),page==='docs')}
if(id==='month'||id==='payfilter'){let t=$('#payfilter').value;$('#results').innerHTML=paytable(payments().filter(p=>p.date.startsWith($('#month').value)&&(t==='all'||(t==='late'?late(p):!p.paid))))}
if(e.target.form?.id==='newdeal'){let f=e.target.form;$('#calc').textContent=f.amount.value>0&&f.months.value>0?'В месяц ≈ '+money(Math.floor(Math.round(+f.amount.value*100)/+f.months.value)):''}})
function route(){if(location.hash.startsWith('#buyer/')){let id=+location.hash.split('/')[1],c=data.contracts.find(c=>c.id===id);if(c)sessionStorage.buyer=c.buyer;location.replace('#cab/0/deal/'+id);return}render()}
window.addEventListener('hashchange',route)
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){data=JSON.parse(e.newValue);if(location.hash.startsWith('#cab/')&&!$('form'))render()}})
route()
