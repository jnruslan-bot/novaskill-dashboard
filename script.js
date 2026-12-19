const el=id=>document.getElementById(id)
const fmt=(x,d=2)=>x.toLocaleString('ru-RU',{maximumFractionDigits:d})
const names=['Тёплые контакты','Горячие заявки'], months=['Июнь','Июль','Август']
const series=[[92,127,176],[9,14,18]], stages=[[100,64,18,7],[100,82,61,43]]
const demand=48, hours=7, minimum=Math.ceil(demand/hours)
const base=(s,n=minimum)=>Math.ceil(n*7/s)
function total(s,r,n=minimum){
 const staff=base(s,n)
 return staff+Math.ceil(staff*r/100)
}
const range=s=>total(s,20)+'–'+total(s,30)
const growth=series.map(a=>'+'+fmt((a[2]/a[0]-1)*100,1)+'%')
el('kpi').innerHTML=[growth[1],'8 ч 40 мин',stages[1][3]+'%'].map((v,i)=>'<div><b>'+v+'</b>'+['Рост горячих заявок','Медиана первого касания','Конверсия горячих заявок в оплату за 14 дней'][i]+'</div>').join('')
el('chain').innerHTML='Полный переход · базовый расчёт<b>'+range(5)+' менеджеров</b>Без учёта руководителя · 5/2 · резерв 20–30%<br>У подрядчика сейчас 12 менеджеров.'
let period=2
function tabs(id,labels,start,render){
 const box=el(id)
 box.className='tabs'
 labels.forEach((t,i)=>{
 const btn=document.createElement('button')
 btn.textContent=t
 btn.onclick=()=>{Array.from(box.children).forEach(b=>b.setAttribute('aria-pressed',b===btn));render(i)}
 box.append(btn)
 })
 box.children[start].click()
}
function bar(label,value,width,color='var(--blue)'){
 return `<div class="bar"><div class="row">${label}<strong>${value}</strong></div><div class="track"><div style="width:${width}%;background:${color}"></div></div></div>`
}
tabs('months',months,2,m=>{
 period=m;el('period').textContent=months[m]
 el('trend').innerHTML=series.map((a,i)=>{
 const color=i?'var(--orange)':'var(--blue)'
 const points=a.map((v,j)=>[32+j*108,124-v/a[2]*98])
 const line=points.join(' ')
 return `<div style="color:${color}"><b>${a[m]}</b>${names[i]}
 <svg viewBox="-12 -9 304 168" role="img" aria-label="${a.map((v,j)=>months[j]+' '+v).join(', ')}">
 <defs><linearGradient id="g${i}" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".23"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
 <rect x="${points[m][0]-29}" width="58" height="154" rx="10" fill="currentColor" opacity=".07"/>
 <path d="M0 124H280 M0 85H280 M0 46H280" stroke="#dde4ef" stroke-dasharray="4"/>
 <polygon points="32,124 ${line} 248,124" fill="url(#g${i})"/>
 <polyline points="${line}" stroke="currentColor" stroke-width="3" fill="none"/>
 ${points.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="${j===m?7:5}" fill="currentColor" stroke="white" stroke-width="2"/><text x="${x}" y="${y-12}">${a[j]}</text><text x="${x}" y="144" fill="${m===j?'currentColor':'#66728a'}">${months[j]}</text>`).join('')}</svg></div>`
 }).join('')+'<small>Отдельные шкалы · В августе на одну горячую заявку приходилось ≈ '+fmt(series[0][2]/series[1][2],1)+' тёплого контакта.</small>'
})
const volumes=[series[0][2],420,690]
el('growth').textContent='Июнь → август · Тёплые '+growth[0]+' · Горячие '+growth[1]
el('peak').innerHTML=volumes.map((v,i)=>bar(['Август','В дни запуска','Максимум'][i],v+(i?' · ×'+fmt(v/volumes[0]):''),100*v/volumes[2])).join('')
el('work').innerHTML='<table><tr><th></th><th>Менеджер</th><th>Смена ≈</th></tr>'+[96,118,128,6.2].map((v,i)=>`<tr><td>${['Попытки звонка','Сообщения','Телефон, мин','Активность, ч'][i]}</td><td>${fmt(v)}</td><td>${fmt(v*9.2,0)}</td></tr>`).join('')+'</table>'
el('speed').innerHTML=[6,34,65].map((v,i)=>bar(['Ответ за 15 минут','Ответ за 3 рабочих часа','Только автоответ в начале переписки'][i],v+'%',v,'var(--orange)')).join('')+'<small>После автоответа человек подключается позже или не подключается.</small>'
tabs('types',names,1,i=>{
 const a=stages[i]
 el('gaps').innerHTML=['Без диалога','Диалог без заказа или взноса','Заказ или взнос без полной оплаты за 14 дней'].map((label,j)=>'<div>'+label+' <strong>'+ (a[j]-a[j+1])+'</strong></div>').join('')
 el('funnel').innerHTML=stages[i].map((v,j)=>bar(['Поступило','Начали диалог','Оформили заказ или внесли деньги','Полностью оплатили за 14 дней'][j],v,v,i?'var(--orange)':'var(--blue)')).join('')
})
el('compare').textContent='Горячие заявки имеют примерно в '+fmt(stages[1][3]/stages[0][3])+' раза более высокую конверсию в полную оплату и требуют приоритета. Проверьте причины выпадения на каждом этапе. Разрыв между этапами не означает окончательный отказ.'
el('conversion').innerHTML=names.map((n,i)=>'<span>'+n+' <strong>'+stages[i][3]+'%</strong></span>').join('')

const groups=[
 ['А · Поток и конверсия',[
 ['warm','Тёплые контакты в день',176],['hot','Горячие заявки в день',18],
 ['wc','Конверсия тёплых, %',7,'pct'],['hc','Конверсия горячих, %',43,'pct']]],
 ['Б · Трудозатраты и штат',[
 ['need','Работа отдела, ч/день',48,'hours'],['useful','Полезные часы за смену',7,'hours'],
 ['count','Менеджеры ежедневно',7,'range'],['schedule','График',5,'select','5/2'],['reserve','Резерв, %',20,'range']]],
 ['В · Оценки затрат, ₽/мес.',[
 ['agents','Менеджеры подрядчика, чел.',12],['fee','Тариф за менеджера',100000,'cash','100 000'],
 ['extra','Доплаты подрядчику',0,'cash','0 условно'],['salary','Менеджер до НДФЛ',100000,'cash','≈ 103 000'],
 ['boss','Руководитель до НДФЛ',180000,'cash'],['tax','Взносы, %',30,'pct'],['other','Прочие расходы своего отдела',100000,'cash']]]]
function field([id,label,value,type,ref]){
 let control
 if(type==='select')control='<select id="schedule"><option value="5">5/2</option><option value="6">6/1</option></select>'
 else if(type==='range')control='<output id="'+id+'Out"></output><input type="range" id="'+id+'" value="'+value+'" '+(id==='count'?'min="3" max="15" step="1"':'min="0" max="30" step="5"')+'>'
 else control='<input type="number" required id="'+id+'" min="'+(type==='hours'?0.01:0)+'" step="'+(type?0.01:1)+'" max="'+(type==='pct'?100:type==='hours'?100000:type==='cash'?1e10:1e8)+'" value="'+value+'"><small id="'+id+'Error"></small>'
 return '<tr><td><label for="'+id+'">'+label+'</label></td><td>'+(ref??fmt(value))+'</td><td>'+control+'</td></tr>'
}
el('fields').innerHTML=groups.map(([title,rows],i)=>'<tr><th colspan="3"><button type="button" class="fold" aria-expanded="'+(i===1)+'">'+title+'</button></th></tr>'+rows.map(field).join('')).join('')
function toggleGroup(btn,open){
 btn.setAttribute('aria-expanded',open)
 let row=btn.closest('tr').nextElementSibling
 while(row&&!row.querySelector('th')){
  row.hidden=!open
  row=row.nextElementSibling
 }
}
document.querySelectorAll('.fold').forEach(btn=>{
 toggleGroup(btn,btn.ariaExpanded==='true')
 btn.onclick=()=>{if(btn.ariaExpanded==='true'&& !el('scenario').checkValidity())return;toggleGroup(btn,btn.ariaExpanded!=='true')}
})
const form=el('scenario')
const rub=v=>fmt(v)+' ₽'
const line=(label,value)=>'<div><span>'+label+'</span><strong>'+value+'</strong></div>'
function invalid(message){
 el('alertTop').textContent=''
 el('notice').textContent=message
 for(const id of ['summaryCost','result','cost','paid','quick'])el(id).textContent='Расчёт приостановлен. '+message
}
function update(){
 const p={}
 let bad=false
 for(const input of form.querySelectorAll('input,select')){
  p[input.id]=Number(input.value)
  if(input.type!=='number')continue
  const ok=input.validity.valid&&Number.isFinite(p[input.id])
  input.setAttribute('aria-invalid',!ok)
  el(input.id+'Error').textContent=ok?'':'От '+fmt(+input.min)+' до '+fmt(+input.max)+(input.step==='1'?', целое число':', до 2 знаков после запятой')
  bad ||= !ok
 }
 const {need,useful,count:n,schedule:s,reserve:r}=p
 el('countOut').value=n
 el('reserveOut').value=r+'%'
 if(bad)return invalid('Исправьте выделенные поля сценария.')
 const work=Math.round(need*100), productive=Math.round(useful*100)
 const min=Math.ceil(work/productive)
 el('count').min=Math.min(3,min,n)
 el('count').max=Math.max(15,min,n)
 const capacity=n*productive, balance=(capacity-work)/100
 const status=n<min?'Дефицит':n===min?'Баланс':'Резерв'
 const load=fmt(work*100/capacity,1)+'%'
 const staff=total(s,r,n)
 const cents=x=>Math.round(x*100)
 const outside=p.agents*cents(p.fee)+cents(p.extra)
 const payroll=staff*cents(p.salary)+cents(p.boss)
 const own=payroll+Math.round(payroll*cents(p.tax)/10000)+cents(p.other)
 if(![outside,own].every(Number.isSafeInteger))return invalid('Сумма слишком велика для точного расчёта. Уменьшите значения.')
 el('notice').textContent=''
 const diff=own-outside
 const delta=(diff>0?'+':'')+rub(diff/100)
 const message=diff>0?'Собственный отдел требует дополнительных расходов. Для достижения финансового преимущества эти расходы необходимо покрыть дополнительным маржинальным доходом до учёта затрат отдела продаж.':diff<0?'Предполагаемое снижение расходов — '+rub(-diff/100)+' в месяц. Экономия сама по себе не доказывает улучшение финансового результата.':'Расходы равны. Сравните фактические продажи и маржинальный доход команд.'
 const percent=outside===0?'процент не определён при нулевой базе':(diff>0?'+':'')+fmt(diff/outside*100,2)+'%'
 const warning=n<min?'Дефицит · финансовый сценарий не обеспечивает необходимый объём работы. Не хватает '+fmt(-balance)+' ч в день.':''
 el('alertTop').textContent=warning
 const costs=line('Аутсорсинг',rub(outside/100))+line('Свой отдел · '+staff+' мен.',rub(own/100))+line('Разница к аутсорсингу',delta+' · '+percent)
 el('summaryCost').innerHTML='Разница в месяц · свой отдел к аутсорсингу<b>'+delta+' <em>'+percent+'</em></b>Свой отдел ('+staff+' мен. + руководитель) — '+rub(own/100)+'<br>Аутсорсинг — '+rub(outside/100)+' · оценка сценария'
 el('quick').classList.toggle('warn',!!warning)
 el('quick').textContent=warning||status+' · '+load+' · штат '+staff+' чел. · разница '+delta+'/мес.'
 el('cost').innerHTML='<div class="warning">'+warning+'</div><h3>Расходы в месяц</h3><div class="costs">'+costs+line('Из них ФОТ своего отдела',rub(payroll/100))+'</div><p>'+message+'</p><small>Разовые расходы запуска и временная работа двух команд не включены. Для расчёта прибыли нет данных о ценах курсов, выручке и маржинальности.</small>'
 el('paid').textContent='Тёплые контакты — '+fmt(p.warm*p.wc/100,4)+' · Горячие заявки — '+fmt(p.hot*p.hc/100,4)
 const rows=[['Минимум ежедневно',min],['Нагрузка на менеджера',fmt(need/n)+' ч'],['Доступно команде',fmt(capacity/100)+' ч'],['Баланс часов',(balance>0?'+':'')+fmt(balance)+' ч'],['Базовый штат',base(s,n)]]
 const explanation=balance<0?'Не хватает '+fmt(-balance)+' ч в день. Увеличьте смену до '+min+' чел.':balance===0?'Смена покрывает потребность без запаса часов.':'Потребность покрыта. Запас — '+fmt(balance)+' ч в день.'
 el('result').innerHTML='<h3><span data-status="'+status+'">'+status+'</span> · в смене '+n+' чел.</h3><div class="pair"><div><b>'+load+'</b>Загрузка</div><div><b>'+staff+' чел.</b>С резервом</div></div><strong>'+explanation+'</strong><dl>'+rows.map(([l,v])=>'<div><dt>'+l+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
}
el('start').textContent='В сценарии руководитель учтён в расходах отдельно от менеджеров.'
form.oninput=form.onchange=update
form.onsubmit=e=>e.preventDefault()
el('take').onclick=()=>{toggleGroup(document.querySelector('.fold'),true);el('warm').value=series[0][period];el('hot').value=series[1][period];update()}
el('reset').onclick=()=>{el('count').min=3;el('count').max=15;form.reset();update()}
update()
