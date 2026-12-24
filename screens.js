/* 신혼여행 플래너 v3 — 화면과 버튼 */
const phase=()=>{if(V.ph)return V.ph;const n=until(T0);return n>0?'pre':n>-10?'on':'post'};
const curDay=()=>{if(V.day!=null)return V.day;const n=-until(T0);return n>=0&&n<10?n:3};
const im=(n,a='')=>`<img src="img/${n}.webp" alt="${a}" loading="lazy">`;
const nav=(L,k,l)=>`<nav class="nav" aria-label="${l}">${L.map(([a,n])=>`<a href="#${a}" aria-current="${a===k}">${n}</a>`).join('')}</nav>`;
const sgm=(a,L,on)=>`<div class="sgm" role="group">${L.map(([k,n])=>`<button data-a="${a}" data-k="${k}" aria-pressed="${on===k}">${n}</button>`).join('')}</div>`;
const table=(L,c='')=>`<table class="tb ${c}">${L.map(r=>`<tr>${r.map((x,i)=>`<td${r.length>2&&i===1?' class="g"':''}>${esc(x)}</td>`).join('')}</tr>`).join('')}</table>`;
const dl=L=>`<dl class="dl">${L.filter(x=>x[1]&&x[1].length).map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${[].concat(b).map(x=>`<p>${esc(x)}</p>`).join('')}</dd></div>`).join('')}</dl>`;
const bul=L=>`<ul class="bul p">${L.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const xb=(a,j,l)=>`<button class="x" data-a="${a}" data-j="${j}" aria-label="${esc(l)} 지우기">${ic('x')}</button>`;
const todo=t=>{const on=!!S.done[t[0]],w=S.who[t[0]]||0,[l,h]=ddl(t[2]);return `<li class="td ${on?'on':''}"><button class="ck" role="checkbox" aria-checked="${on}" aria-label="${esc(t[1])}" data-a="done" data-k="${t[0]}"></button><div><h3>${t[4]&&!on?`<a href="${t[4]}">${esc(t[1])}</a>`:esc(t[1])}</h3><span>${esc(t[3])}</span></div><em class="nw ${h&&!on?'r':'g'}">${on?'끝':l}</em><button class="who ${w?'on':''}" data-a="who" data-k="${t[0]}" aria-label="담당 바꾸기, 지금 ${WHO[w]}">${WHO[w]}</button></li>`};

/* 항공 가격 선 */
const spark=()=>{const v=series().map(x=>x.v),mn=Math.min(...v),mx=Math.max(...v);return `<svg class="sp" viewBox="0 0 120 28" preserveAspectRatio="none" aria-hidden="true"><polyline points="${v.map((x,i)=>`${i*120/(v.length-1)},${25-(x-mn)/((mx-mn)||1)*22}`).join(' ')}"/></svg>`};
function chart(){const a=series(),v=a.map(x=>x.v),W=358,mn=Math.min(...v),mx=Math.max(...v),la=v.length-1,x=i=>6+i*(W-12)/la,y=q=>78-(q-mn)/((mx-mn)||1)*48,lo=v.lastIndexOf(mn),up=v[la-1]<=v[la];
 const t=(i,s,u,an)=>`<text x="${x(i)}" y="${y(v[i])+(u?-10:19)}" text-anchor="${an}" font-size="12" font-weight="650" fill="#16181D" paint-order="stroke" stroke="#fff" stroke-width="5">${s}</text>`;
 return `<svg class="m" viewBox="0 0 ${W} 118" style="width:calc(100% - 32px);margin:4px 16px 0;display:block" role="img" aria-label="최근 두 사람 항공권. 최저 ${man(mn)}, 지금 ${man(v[la])}"><polyline points="${v.map((q,i)=>x(i)+','+y(q)).join(' ')}" fill="none" stroke="#2F5BD8" stroke-width="2.2"/><circle cx="${x(la)}" cy="${y(v[la])}" r="4" fill="#C92A2A"/>${lo!==la?`<circle cx="${x(lo)}" cy="${y(mn)}" r="4" fill="#2F5BD8"/>${t(lo,'최저 '+man(mn),0,lo<2?'start':'middle')}`:''}${t(la,'지금 '+man(v[la]),up,'end')}<text x="6" y="114" font-size="12" fill="#5F6573">${a[0].d.slice(5).replace('-','/')}</text><text x="${W-6}" y="114" text-anchor="end" font-size="12" fill="#5F6573">${a[la].d.slice(5).replace('-','/')}</text></svg>`}

/* ── 홈 ── */
function home(){const p=phase();if(p==='on')return homeOn();if(p==='post')return homePost();
 const n1=pick(D.night1,S.night),sg=pick(D.sgh,S.sg),n=Math.max(0,until(T0)),M=money(),tot=M.reduce((a,x)=>a+x.v,0),r=F.ret.find(x=>x.dep===S.ret),tk=TASK.filter(t=>!S.done[t[0]]).sort((a,b)=>a[2]-b[2]),ck=check(),row=(h,c,d,a,b,e,w)=>`<a href="${h}"><i style="background:${c}"></i><time>${d}</time><p><h3>${esc(a)}</h3><span>${esc(b)}</span></p><em class="nw ${w?'r':'g'}">${e}</em></a>`.replace('<p><h3>','<p class="z"><b class="h">').replace('</h3>','</b>');
 let isl='';if(S.ord){let q=1;for(const k of S.ord){isl+=row('#rooms',ROOM[k].c,DAYS[q].d,`${ROOM[k].n} ${ROOM[k].v}박`,q===1?'수상비행기 35분':'오전에 방 옮기기','계약',0);q+=ROOM[k].v}}
 else isl=row('#rooms','#D9480F','10/12','메이야푸시 5박','비치 2, 슬라이드 2, 워터 1','방 순서 고르기',1);
 return `<div class="top">${im('mey00','메이야푸시 비치풀빌라')}<div><b>10월 신혼여행</b><span>D-${n}</span></div></div>
 <div class="sg">${row('#night','#5B6170','10/11','말레 1박',n1?n1.ko:'21:50 도착',n1?(S.done.n1?'예약':'골랐어요'):'숙소 고르기',!n1)}${isl}${row('#hotel','#5F3DC4','10/17','싱가포르 3박',sg?sg.ko:'21:05 도착',sg?(S.done.sg?'예약':'골랐어요'):'호텔 고르기',!sg)}${row('#flights','#5B6170','10/20','집으로',`${r.dep} 출발, ${r.arr} 인천`,S.done.ret?'결제':'결제 전',!S.done.ret)}</div>
 <h2>먼저 할 일</h2><ul class="bx">${tk.slice(0,S.ord?3:4).map(todo).join('')||'<li class="tx">모두 끝냈어요</li>'}</ul>
 <h2>돈</h2><div class="bx mn"><a href="#flights"><span>항공권 두 사람</span>${spark()}<b class="m">${man((outP()+retP())*2)}</b></a><a href="#budget"><span>지금까지 예산</span><u>${M.filter(x=>x.v).map(x=>`<i style="flex:${x.v};background:${x.c}"></i>`).join('')}</u><b class="m">${man(tot)}</b></a></div>
 ${ck.length?`<h2>일정에서 볼 것</h2><div class="bx">${ck.map(errRow).join('')}</div>`:''}`}
const errRow=x=>`<div class="er"><button data-a="day" data-i="${x.i}" class="g">${DAYS[x.i].d}</button><p><h3>${esc(x.b)}</h3><span>${esc(x.t)}</span></p>${x.fix?`<button class="sbtn" data-a="fix" data-f='${JSON.stringify(x.fix)}'>${x.fix.l}</button>`:''}</div>`.replace('<p><h3>','<div><h3>').replace('</span></p>','</span></div>');

function homeOn(){const i=curDay(),mv=i<6;
 return `<div class="hd"><h1>${DAYS[i].d.replace('/','월 ')}일 ${DAYS[i].w}</h1><span class="g">${i+1}일째</span></div>${week(i)}${dayBody(i)}
 <h2>얼마일까</h2>${fxBox(mv?'USD':'SGD')}<h2>쓴 돈</h2>${expBox(mv)}<h2>급할 때</h2>${sos(mv)}`}
function homePost(){const m=S.mem,L=DAYS.filter((_,i)=>m[i]&&(m[i].t||m[i].s||(m[i].p||[]).length)).length,b=DAYS.map((_,i)=>[i,(m[i]||{}).s||0]).filter(x=>x[1]).sort((a,c)=>c[1]-a[1])[0];
 return `<div class="hd"><h1>둘의 열흘</h1><span class="g">${L}일 기록${b?`, 가장 좋았던 날 ${DAYS[b[0]].d}`:''}</span></div>${memBox()}`}

/* ── 일정 ── */
const week=i=>`<div class="wk" role="group" aria-label="날짜">${DAYS.map((d,j)=>`<button data-a="day" data-i="${j}" aria-pressed="${i===j}" style="--c:${stayColor(j)}" aria-label="${d.d} ${d.w}"><span>${d.w}</span><b>${d.n}</b></button>`).join('')}</div>`;
function cells(i){
 const o=[],a=(t,c,n=1)=>o.push([t,c,n]),SL={am:0,l:1,pm:2,d:3},meal=m=>{const k=(S.meal[i]||{})[m];return [k?R[k].n.split(' ')[0]:'',k&&R[k].q?'fr':'']},tr=s=>{const k=tourAt(i,s);return [k?({couple:'커플 스파',head:'마사지',photo:'사진 촬영',reef:'스노클링'}[k]||TOUR[k][0]):'',k?'fr':'']};
 if(i===0)return [['인천 출발 11:05','mv',2],['환승 3:50','mv',1],['말레 21:50','mv',1]];
 if(i===1)return [['수상비행기','mv',1],['체크인','mv',1],[...tr('pm'),1],[...meal('d'),1]];
 if(i<6){const am=tr('am'),mvd=moveDays().includes(i);return [mvd&&!am[0]?['방 옮기기','mv',1]:[am[0],am[1]+(mvd&&am[0]?' bad':''),1],[...meal('l'),1],[...tr('pm'),1],[...meal('d'),1]]}
 if(i===6)return [['섬 출발','mv',1],['말레 13:05','mv',2],['도착 21:05','mv',1]];
 if(i<9)return ['am','l','pm','d'].map(s=>[short(slot(i+s)||''),'',1]);
 const r=F.ret.find(x=>x.dep===S.ret);return r.dep==='14:55'?[['주얼 창이','',1],['출발 14:55','mv',2],['인천 22:20','mv',1]]:[['출발 '+r.dep,'mv',2],['인천 '+r.arr,'mv',2]]}
function plan(){
 const all=V.plan==='all',i=curDay(),head=`<div class="hd"><h1>일정</h1>${sgm('pl',[['all','열흘 전체'],['day','하루씩']],V.plan)}</div>`;
 if(!all)return head+week(i)+dayBody(i,1);
 let g='<div class="t3"><i></i><i></i>'+['오전','점심','오후','저녁'].map(x=>`<em>${x}</em>`).join(''),st=0;
 for(let j=1;j<=10;j++)if(j===10||stayName(j)!==stayName(st)){g+=`<span class="st" style="grid-row:${st+2}/span ${j-st};background:${stayColor(st)}"></span>`;st=j}
 DAYS.forEach((d,j)=>{g+=`<button class="dt" style="grid-row:${j+2}" data-a="day" data-i="${j}" aria-label="${d.d} 일정 열기"><b>${d.n}</b><span>${d.w}</span></button>`;let c=3;cells(j).forEach(([t,k,n])=>{g+=`<button class="ce ${k}" style="grid-row:${j+2};grid-column:${c}/span ${n}" data-a="day" data-i="${j}" tabindex="-1">${esc(t)}</button>`;c+=n})});
 const ck=check();
 return head+g+`</div><div class="key"><span><i style="background:#DCE6FF"></i>이동</span><span><i style="background:#FFDDB8"></i>특전으로 무료</span></div>
 ${S.sug?`<div class="p" style="display:flex;gap:6px;padding-bottom:4px"><button class="btn k" style="flex:1" data-a="okplan">추천 일정 그대로 쓰기</button><button class="btn" data-a="clr">섬 일정 비우기</button></div>`:mealCount()<9||trips().length<2?'<div class="p"><button class="btn k w100" data-a="fill">빈칸 채우기</button></div>':''}
 ${S.ord?'':`<h2>방 순서</h2><p class="tx" style="padding-top:0">아직 안 정해서 섬 5박을 한 색으로 뒀어요.</p><div class="p"><a class="btn w100" href="#rooms">방 순서 고르기</a></div>`}
 ${ck.length?`<h2>볼 것 ${ck.length}개</h2><div class="bx">${ck.map(errRow).join('')}</div>`:''}`}
const opt=(L,v)=>L.map(([k,n])=>`<option value="${esc(k)}" ${k===v?'selected':''}>${esc(n)}</option>`).join('');
const pk=(id,L,v,l,lab='바꾸기')=>`<span class="pw" data-l="${lab}"><select class="pk" id="${id}" data-s="${id}" aria-label="${esc(l)} ${lab}">${opt(L,v)}</select></span>`;
function edit(i,e){
 if(e.e==='meal')return pk(`meal-${i}-${e.q}`,[['','비움'],...Object.entries(R).filter(([,r])=>!r.only||r.only===e.q).map(([k,r])=>[k,r.n+(r.usd?` 1인 $${r.usd}`:k==='bubble'?' 특전 1번':r.q?` 무료 ${r.q}번`:' 무료')])],(S.meal[i]||{})[e.q]||'',e.t);
 if(e.e==='tour')return pk(`tour-${i}-${e.q}`,[['','쉬는 시간'],...Object.entries(TOUR).map(([k,t])=>[k,`${t[0]} $${t[1]}`]),...Object.entries(SPA).map(([k,t])=>[k,`${t[0]} ${t[1]}`])],tourAt(i,e.q),e.t);
 const k=i+e.q,L=e.q==='l'||e.q==='d'?[...new Set([SGDEF[k],...D.eats.map(eatName)])].map(n=>{const x=D.eats.find(q=>eatName(q)===n);return [n,n+(x&&shut(x,(i+1)%7)?' (휴무)':'')]}):[...new Set([SGDEF[k],...SEE.map(x=>x[0])])].map(n=>[n,n]);
 return pk('sl-'+k,[['','비움'],...L],slot(k),e.t)}
function dayBody(i,ed){
 const ev=events(i),ck=check().sort((a,b)=>(b.i===i)-(a.i===i)),nx=moveDays().includes(i+1)?'내일 방 옮기기':i===5?'내일 섬 출발':i===8?`내일 ${S.ret} 출발`:'',K={m:'m1',f:'f',t:'t',c:'c',x:''};
 const q=(n,k,m)=>{const u=k==='tour'?trips().length:use(k).length;return `<div><b>${n}</b><span>${Array.from({length:Math.max(m,u)},(_,j)=>`<i class="${j<u?(j>=m?'o':'u'):''}"></i>`).join('')}</span><em>${u}/${m}</em></div>`};
 return `<div class="wh"><b>${DAYS[i].d.replace('/','월 ')}일 ${DAYS[i].w}</b><span>${esc(stayName(i))}</span>${nx?`<em class="bl">${nx}</em>`:''}</div>
 <div class="bx">${ev.map(e=>`<div class="rw"><time>${e.t}</time><i class="${K[e.k]}"></i><p><b class="h">${esc(e.h)}</b><span>${esc(e.s)}</span></p>${e.e?edit(i,e):e.own!=null?xb('delown',i+'.'+e.own,e.h):e.go?`<a class="r" href="${e.go}">고르기</a>`:`<em>${e.r}</em>`}</div>`).join('')}</div>
 ${ck.length?`<h2>볼 것</h2><div class="bx">${ck.map(errRow).join('')}</div>`:''}
 <form class="f" data-f="own"><input class="in tm" id="ot" name="t" type="time" aria-label="시간"><input class="in" id="oh" name="h" required aria-label="할 것" placeholder="직접 넣기"><button class="btn">넣기</button></form>
 ${ISL.includes(i)?`<h2>5박 동안 쓰는 무료 횟수</h2><div class="p qt">${q('Alif 아시안','alif',2)}${q('Thaana 지중해','thaana',2)}${q('Bubble 수중','bubble',1)}${q('그룹 투어','tour',2)}</div><h2>저녁 옷차림</h2><p class="p">긴바지와 셔츠. 수영복과 민소매는 못 들어가요.</p>`:''}`}

/* ── 리조트 ── */
const RN=[['rooms','방'],['cmp','비교'],['food','식당'],['tours','투어'],['perks','포함'],['arrive','가는 길'],['night','첫날 밤']];
const RESN=[['Fili','뷔페','무료'],['Alif','아시안','무료 2번'],['Thaana','지중해','무료 2번'],['Baa','수영장 바','무료'],['Raagu','선셋 바','무료'],['Hatharu Dhan','24시간 카페','무료'],['Bubble','수중 식당','특전 1번'],['Sukun','데판야키','$90'],['Raa','와인 셀러','$90']];
const cut=s=>s.replace(/ · /g,', ');
const RES={
 rooms(){let q=1;const rw=[...S.ord].map((k,j)=>{const r=ROOM[k],a=q;q+=r.v;return `<li class="dg" data-k="${k}" style="--c:${r.c}"><span class="gh" data-drag="${j}" aria-hidden="true">${ic('grip')}</span><i></i><p><b class="h">${r.n} ${r.v}박</b><span>${DAYS[a].d} ~ ${DAYS[a+r.v].d}</span></p><button class="mv" data-a="mvr" data-j="${j}" data-d="-1" aria-label="${r.n} 앞으로" ${j?'':'disabled'}>${ic('up')}</button><button class="mv" data-a="mvr" data-j="${j}" data-d="1" aria-label="${r.n} 뒤로" ${j<2?'':'disabled'}>${ic('dn')}</button></li>`}).join('');
  return `<h2>방 순서</h2><div class="odh">${ISL.map(i=>`<span>${DAYS[i].d}</span>`).join('')}</div><div class="od"><u>${[...S.ord].map(k=>`<i style="background:${ROOM[k].c};grid-column:span ${ROOM[k].v}">${ROOM[k].k}</i>`).join('')}</u></div><ol class="dgl" aria-label="방 순서, 끌어서 바꾸기">${rw}</ol><p class="tx">왼쪽 점을 끌거나 화살표로 순서를 바꿔요. 방은 ${moveDays().map(i=>DAYS[i].d).join(', ')} 오전에 옮겨요.</p>
  ${check().filter(x=>/방을 옮겨요/.test(x.t)).length?`<div class="bx">${check().filter(x=>/방을 옮겨요/.test(x.t)).map(errRow).join('')}</div>`:''}
  <div style="height:10px"></div><div class="ph3">${im('mey00','비치풀빌라')}${im('mey08','비치풀빌라 수영장')}${im('mey05','비치풀빌라 침실')}</div><div class="rh"><b>비치풀빌라 2박</b><span>모래사장 앞, 개인 수영장</span></div>
  <div class="ph3 two">${im('mey01','슬라이드 빌라')}${im('mey02','위에서 본 슬라이드 빌라')}</div><div class="rh"><b>워터풀빌라 위드 슬라이드 2박</b><span>바다로 미끄럼틀</span></div>
  <div class="ph3 two">${im('mey03','워터풀빌라')}${im('mey14','수상 빌라 길')}</div><div class="rh"><b>워터풀빌라 1박</b><span>바다 위, 개인 수영장</span></div>
  <h2>투숙객이 찍은 사진 ${rs('meyyafushi').ggal.length}장</h2>${gal('mgg',rs('meyyafushi').ggal,'sm')}
  <h2>계약</h2>${table([['계약','팜투어, 12월 12일'],['값',`두 사람 $${RESORT.toLocaleString()}`],['식사','프리미엄 올인클루시브'],['가는 법','수상비행기 35분, 왕복 포함'],['방 옮기는 시간','버틀러에게 확인']])}`},
 food(){const r=FOOD[V.rest],n=RESN[V.rest];
  return `${gal('mfd',rs('meyyafushi').gal.filter(x=>/레스토랑|바$|디너|석양/.test(x[1])))}<h2>식당 9곳</h2><div class="g3">${RESN.map((x,j)=>`<button data-a="rest" data-j="${j}" aria-pressed="${V.rest===j}"><b>${x[0]}</b><span class="${/2번|1번/.test(x[2])?'free':''}">${x[2].startsWith('$')?'1인 '+x[2]:x[2]}</span></button>`).join('')}</div>
  <div class="rh" style="padding:16px 16px 6px"><b>${n[0]}</b><span>${n[1]}, ${n[2].startsWith('$')?'1인 '+n[2]:n[2]}</span></div>
  ${dl([['시간',r.h],['메뉴',r.m],['따로 내는 것',r.p],['예약',[3,4,5].includes(V.rest)?'':'전날 21:00까지 리조트 앱에서'],['저녁 옷',[0,1,2,6].includes(V.rest)?'긴바지와 셔츠':''],['좋았대요',r.g],['아쉬웠대요',r.b]])}
  <h2>특별한 식사</h2>${table([['플로팅 조식','2인','$320'],['로맨틱 비치 디너 자리','2인','$160'],['비치 디너 코스','1인','$140~190'],['바다 위 디너 자리','2인','$130']])}<h2>마실 것</h2>${bul(['Baa, Raagu, Sky Lounge에서 10:00부터 23:00까지 무료','칵테일, 와인, 맥주, 샴페인, 주스','방 미니바는 하루 한 번 채워 줘요'])}`},
 tours(){return `<h2>무료 투어 4개 중 2번</h2>${table(Object.entries(TOUR).sort((a,b)=>b[1][1]-a[1][1]).map(([k,t])=>[t[0],S.tour[k]&&S.tour[k][0]!==''?`${DAYS[S.tour[k][0]].d} ${SLOT[S.tour[k][1]]}`:t[2],`$${t[1]}`]))}
  <h2>먼저 알아 둘 것</h2>${bul(['선셋 크루즈는 주 1번만 한다는 후기가 있어요','인원이 차면 마감돼서 첫날 예약하는 게 좋대요','어른 4명이 모여야 출발해요','날씨로 취소돼도 돈으로 바꿔 주지 않아요'])}
  <h2>무료 스파와 사진</h2>${table(Object.entries(SPA).map(([k,t])=>[t[0],t[1],S.tour[k]&&S.tour[k][0]!==''?`${DAYS[S.tour[k][0]].d} ${SLOT[S.tour[k][1]]}`:'안 정함']))}
  <h2>돈 내는 투어, 1인</h2>${table(C.exc.paid.map(x=>[x[0].replace(/ \(.*/,''),x[1].replace('15/30/60분','15분부터').replace('1회',''),x[2].replace(/^도니 (\$\d+).*/,'$1부터').replace(/^1명 (\$\d+).*/,'$1').replace(/^(\$\d+) \/.*/,'$1부터').replace(/^(\$\d+) \+.*/,'$1부터')]))}
  <h2>스파 메뉴, 1인</h2>${table(C.spa.menu.map(x=>[x[0].replace(/ \(.*/,'').replace(' / ',', '),x[1],x[2]]))}<p class="tx">09:00부터 19:00까지. 4시간 전까지 취소하지 않으면 50%를 내요.</p>
  <h2>10월 바다</h2>${table(D.marine.map(x=>[x.a.replace(/\(.*/,''),x.h.replace(/\(.*/,'').replace('/',', '),x.o]))}`},
 perks(){return `<h2>포함된 것</h2>${bul(['수상비행기 왕복','공항 마중과 VIP 라운지','식사와 음료','카누, 패들보드, 스노클 장비','피트니스, 테니스, 배드민턴','버틀러, 하루 두 번 방 정리'])}
  <h2>우리 특전</h2>${table([['슬라이드 빌라 업그레이드','팜투어','2박'],['Bubble 식사','리조트','1번'],['커플 스파 50분','리조트','1번'],['사진 촬영 15분','리조트','1번'],['그룹 투어','5박','2번'],['마사지 45분','5박','1번'],['침대 장식, 과일, 와인','허니문','1번']])}<p class="tx">허니문 특전은 결혼 12개월 안 증빙 서류가 필요해요.</p>
  <h2>따로 돈 드는 것</h2>${table([['그린택스','1인 1박','$12'],['Sukun, Raa','1인','$90'],['플로팅 조식','2인','$320'],['유료 투어','1인','$30부터'],['스파 연장 15분','1인','$30'],['생코코넛','1개','$8']])}<p class="tx">그린택스가 견적에 들어 있는지는 팜투어에 확인해야 해요. 정산은 떠나기 전날 밤에 해요.</p>
  <h2>내는 순서</h2>${table(C.pay.map(p=>[p[0],cut(p[1].replace(/ \(.*/,'').replace('여권 사본 필요 · 항공사 기한 안','여권 사본 필요').replace(' · 문자·메일로 안내',''))]))}`},
 arrive(){const T=['여권, 귀국편, IMUGA QR','짐표 사진 찍어 두기','술과 전자담배는 안 돼요','호텔 직원이 팻말 들고 기다려요'];
  return `<h2>10/11 가는 날</h2><ol class="tl">${D.mv.tl.slice(0,4).concat([['23시쯤','공항 근처 호텔','입국 30분~1시간, 차 15분']]).map(x=>`<li><time>${esc(x[0])}</time><b>${esc(x[1])}</b><span>${esc(x[2])}</span></li>`).join('')}</ol>
  <h2>10/11 밤, 말레 공항</h2>${dl([['내리기','10분에서 20분'],['입국 심사',['15분에서 30분, 몰리면 90분까지',T[0]]],['짐 찾기',['10분에서 30분',T[1]]],['세관',['5분에서 10분',T[2]]],['숙소 차',['5분에서 15분',T[3]]]])}
  <h2>10/12 아침, 섬으로</h2>${dl([['체크인',['도착홀 수상비행기 카운터','넘는 짐은 1kg에 $5, 가방 하나 32kg까지']],['버스','수상비행기 터미널까지 10분쯤'],['라운지',['보통 1시간에서 2시간','길면 3시간에서 4시간도 기다려요']],['비행','35분. 낮에만 떠요'],['도착','체크인은 보통 14:00 이후']])}
  <h2>입국 규칙</h2>${bul(['IMUGA 신고는 도착 96시간 안에, 한 사람에 한 건','술, 돼지고기, 전자담배는 못 가져가요','면세점 술도 압수돼요','말레 시내에서는 어깨와 다리를 가려요','산호와 조개는 가져오지 않아요','콘센트는 230V, D와 G타입'])}
  <h2>10/17 아침, 돌아갈 때</h2>${dl([['섬 출발','08:30에서 09:30쯤, 전날 저녁에 알려줘요'],['공항','출발 3시간 전에 열려요'],['마감','카운터는 보통 출발 60분 전']])}
  ${mvInfo()}`},
 night(){const H=D.night1,c=(l,f)=>`<tr><th>${l}</th>${H.map(h=>`<td class="${S.night===h.id?'on':''}">${f(h)}</td>`).join('')}</tr>`,w=n=>`<span class="m">${Math.round(n/1e3)/10}만</span>`;
  return `<h2>10/11 첫날 밤 숙소</h2><table class="tb cmp"><tr><th></th>${H.map(h=>`<td class="${S.night===h.id?'on':''}"><img src="${h.img}" alt="${esc(h.ko)}"></td>`).join('')}</tr>${c('이름',h=>`<b>${esc(h.ko.replace(' 훌후말레','').replace('호텔 ','').replace(' 호텔',''))}</b>`)}${c('기본 방',h=>w(h.rooms[0].krw))}${c('바다 방',h=>w(h.rooms[1].krw))}${c('아침',h=>/^조식 포함/.test(h.rooms[0].meal)?'포함':'확인')}${c('평점',h=>h.score)}${c('후기',h=>h.reviews.toLocaleString()+'개')}${c('공항 차',()=>'무료')}${c('공항까지',()=>'15분')}${c('취소',h=>/10-04/.test(h.rooms[0].cancel)?'10/4 전':'10/11 전')}${c('',h=>`<button class="sbtn ${S.night===h.id?'on':''}" data-a="night" data-k="${h.id}">${S.night===h.id?'골랐어요':'고르기'}</button>`)}</table><p class="tx">두 사람 1박, 세금 포함. 12월 4일 아고다 값이에요.</p>
  ${H.map(h=>`<h2>${esc(h.ko.replace(' 훌후말레','').replace('호텔 ','').replace(' 호텔',''))} 사진 ${h.gal.length+h.ggal.length}장</h2>${gal('n1'+h.id,h.gal.concat(h.ggal),'sm')}${h.good.length?`<div class="gb" style="padding-top:10px"><div><h3>좋았대요</h3><ul>${h.good.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>아쉬웠대요</h3><ul>${h.bad.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`:''}`).join('')}
  <h2>예약할 때</h2>${bul(['도착 편명과 21:50 도착을 미리 알리기','그린택스는 체크인할 때 따로 내요','다음 날 아침 일찍 공항으로 가요'])}<div class="p" style="display:flex;gap:6px;padding-top:8px">${H.map(h=>`<a class="btn" style="flex:1;padding:0 4px;font-size:12px" href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.ko.replace(' 훌후말레','').replace('호텔 ','').replace(' 호텔',''))} 보기</a>`).join('')}</div>`}};

/* ── 싱가포르 ── */
const SN=[['hotel','호텔'],['see','볼 곳'],['eat','먹을 곳'],['move','이동과 돈'],['entry','입국']];
const SLN={'7am':'18일 오전','7pm':'18일 오후','8am':'19일 오전','8pm':'19일 오후','7l':'18일 점심','7d':'18일 저녁','8l':'19일 점심','8d':'19일 저녁'};
const put=(id,n,ks)=>{const at=ks.find(k=>slot(k)===n);return pk(id,[['','빼기'],...ks.map(k=>[k,SLN[k]])],at||'',n,at?SLN[at].replace('일 ','일'):'넣기')};
const SGS={
 hotel(){const h=pick(D.sgh,V.hotel||S.sg)||pick(D.sgh,'prmb')||D.sgh[0],ps=x=>x.rooms[0].night*3;
  return `${h.gal&&h.gal.length?`<div class="rh" style="padding:14px 16px 8px"><b>${esc(h.ko)}</b><span class="m">3박 ${man(ps(h))}</span></div>${gal('sg'+h.id,h.gal)}`:`<div class="big">${h.img?`<img src="${h.img}" alt="${esc(h.ko)}">`:''}<div><b>${esc(h.ko)}</b><span class="m">3박 ${man(ps(h))}</span></div></div>`}
  ${dl([['위치',cut(h.area)+', 공항에서 '+h.ap],['방',h.rooms.slice(0,2).map(r=>`${r.room.replace(' / ',', ')} ${man(r.night*3)}`)],['좋았대요',h.good.slice(0,3)],['아쉬웠대요',h.bad.slice(0,2)],['허니문',h.hm.slice(0,2)],['포함',(h.inc||[]).map(x=>`${x[0]}: ${x[1]}`)],['식당',(h.dine||[]).map(x=>`${x[0]}: ${x[1]}`)],['팁',h.tip||[]]])}
  <div class="p" style="padding-top:10px"><button class="btn w100 ${S.sg===h.id?'':'k'}" data-a="sg" data-k="${h.id}">${S.sg===h.id?'골랐어요. 누르면 취소':'이 호텔로 고르기'}</button></div>
  <h2>10곳, 싼 순서</h2>${D.sgh.map(x=>`<button class="hr" data-a="hot" data-k="${x.id}" aria-pressed="${x.id===h.id}">${x.img?`<img src="${x.img}" alt="">`:'<s class="no">사진 없음</s>'}<p><b class="h">${esc(x.ko)}</b><span>${esc(cut(x.area))}, ${esc(x.ap)}</span></p><b class="m ${S.sg===x.id?'r':''}">${man(ps(x))}</b></button>`).join('')}<p class="tx">기본 방 3박, 두 사람 세금 포함. 12월 13일 아고다 값이에요.</p>`},
 see(){D.areas.forEach((a,i)=>GL['ar'+i]=a.ph);return `<h2>동네 ${D.areas.length}곳</h2><div class="gl ac">${D.areas.map((a,i)=>`<button class="gi" data-a="gl" data-g="ar${i}" data-j="0" aria-label="${esc(a.n)} 사진 보기">${a.ph[0]?`<img src="${esc(a.ph[0][0])}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}<span><b>${esc(a.n)}</b><br>${esc(cut(a.best||''))}</span></button>`).join('')}</div>
 <h2>볼 곳 22곳</h2><div class="ft">${['전체','무료','낮','밤','실내'].map(k=>`<button data-a="see" data-k="${k}" aria-pressed="${V.see===k}">${k}</button>`).join('')}</div><div class="bx">${SEE.map((x,j)=>[x,j]).filter(([x])=>V.see==='전체'||x[2]===V.see||x[3]===V.see).map(([x,j])=>`<div class="li th">${thumb('se'+j,(D.see[j].ph||[]).map(u=>[u,x[0]]))}<p><b class="h">${x[0]}</b><span>${x[1]}, ${x[2]}</span></p>${put('see-'+j,x[0],['7am','7pm','8am','8pm'])}</div>`).join('')}</div>
 ${sgMore()}`},
 eat(){const ty=['전체',...new Set(D.eats.map(e=>e.type))],pr=e=>{const p=e.prices.find(x=>!/확인 못|미공개|없음|참고만/.test(x.price)&&!/워크숍|와인 페어링|업그레이드/.test(x.dish)),c=x=>x.replace(/\s*\(.*/,'').replace(/ \/ .*/,'').replace(/^(약|1인) /,'').replace(' 1,200g 이상','').replace('말차 익스프레션 ','');return p?c(p.dish)+' '+c(p.price):c(e.dishes[0])};
  return `<h2>꼭 먹어볼 것 ${D.dish5.length}가지</h2>${gal('dish',D.dish5.map(d=>d.ph[0]?[d.ph[0][0],d.t]:null).filter(Boolean))}${table(D.dish5.map(d=>[d.t,d.price.split(', ')[0].replace(/\s*\(.*$/,'').replace(/^.*?(S\$)/,'$1').replace(/\+\+.*/,'++')]))}
 <h2>먹을 곳 ${D.eats.length}곳</h2><div class="ft">${ty.map(k=>`<button data-a="eatf" data-k="${esc(k)}" aria-pressed="${V.eat===k}">${esc(k)}</button>`).join('')}</div><div class="bx">${D.eats.map((e,j)=>[e,j]).filter(([e])=>V.eat==='전체'||e.type===V.eat).map(([e,j])=>{const off=[7,8].filter(i=>shut(e,(i+1)%7)).map(i=>DAYS[i].n+'일');return `<div class="li th">${thumb('ea'+j,e.ph)}<p><b class="h">${esc(eatName(e))}${off.length?`<em class="r">${off.join(', ')} 휴무</em>`:''}</b><span>${esc(e.area.replace(/\(.*/,''))}, ${esc(pr(e))}</span></p>${put('eat-'+j,eatName(e),['7l','7d','8l','8d'])}</div>`}).join('')}</div>
 <h2>식당에서</h2>${dl(D.dine_tips.filter(x=>!/규칙/.test(x[0])).slice(0,4).map(x=>[x[0],x[1].split(/(?<=요\.)\s/)[0].replace(/\.$/,'')]))}`},
 move(){return `<h2>10/20 마지막 날</h2>${dl(D.s4.last.map(x=>[x[0],[x[1],x[2]]]))}
 <h2>공항에서 시내로</h2>${table([['MRT','30~35분','S$2.27쯤'],['택시','30분','S$25~45에 할증'],['그랩','20~40분','S$25~40'],['버스 36번','60~90분','S$2.10~2.50']])}<p class="tx">21:05에 도착하면 MRT 막차가 23:18이에요. 택시는 밤 할증이 붙어요.</p>
  <h2>시내에서</h2>${dl([['MRT',['S$1.28에서 2.57','쓰던 비자, 마스터 카드로 바로 찍어요','해외 카드는 하루 S$0.60이 더 붙어요']],['택시','기본 S$4.60부터'],['그랩','앱에서 값을 먼저 보고 불러요']])}
  <h2>돈</h2>${dl([['환율',`S$1에 ${won(FX.SGD)}`],['카드','대부분 돼요. 호커센터는 현금 챙기기'],['++','봉사료 10%와 세금 9%가 더 붙는다는 뜻'],['세금 환급',['같은 가게에서 S$100 이상 사면 돼요','여권 실물이 필요해요','창이공항 기계에서 신청해요']],['팁','거의 안 줘요']])}`},
 entry(){return `<h2>입국 준비</h2>${dl([['비자','없이 최대 90일'],['여권','6개월 이상 남기기'],['입국 신고',['SG Arrival Card, 무료','10월 15일부터 17일 사이에 내요','MyICA 앱이나 ICA 공식 사이트']],['입국 심사','자동출입국을 바로 쓸 수 있어요'],['귀국편','인천행 전자항공권 저장해 두기']])}<h2>가져가면 안 돼요</h2>${dl([['전자담배','가지고만 있어도 벌금 최대 S$10,000'],['껌','못 가져가요'],['담배','한 갑도 신고하고 세금을 내요'],['술','1인 2리터까지 면세']])}<h2>10월 날씨</h2>${table([['낮 최고','31.8도'],['밤 최저','25.0도'],['비 오는 날','한 달 15일']])}<h2>급할 때</h2>${sos(0)}`}};

/* ── 준비 ── */
const DN=[['todo','할 일'],['flights','항공'],['budget','예산'],['docs','서류'],['bag','짐'],['memory','기록'],['tools','도구']];
const sos=mv=>table(mv?[['통합 긴급','경찰, 구급, 소방','911'],['경찰','911 안 될 때','119'],['구급차','말레 근처','102'],['해안경비대','바다 사고','191'],['한국대사관','스리랑카 겸임','+94 11 269 9036'],['영사콜센터','24시간','+82 2 3210 0404']]:[['영사콜센터','24시간','+82 2 3210 0404'],['경찰','','999'],['구급차, 소방','','995'],['한국대사관','낮','+65 6256 1188'],['한국대사관','밤, 주말','+65 9654 3528']]);
const fxBox=k=>`<div class="p" style="display:grid;grid-template-columns:120px 1fr;gap:12px;align-items:center"><input class="in" id="fx1" inputmode="decimal" data-fx="${k}" value="100" aria-label="${k==='USD'?'달러':'싱가포르 달러'}"><p><b id="fx1o" style="font-size:17px">${won(100*FX[k])}</b><br><span class="g">${k==='USD'?'미국 달러':'싱가포르 달러'}, 1에 ${won(FX[k])}</span></p></div>`;
const expBox=mv=>{const t=S.exp.reduce((a,x)=>a+x.krw,0);return `<form class="f" data-f="exp" style="padding-top:0"><input class="in" id="exn" name="n" aria-label="어디에" placeholder="어디에"><input class="in" id="exa" name="a" inputmode="decimal" required aria-label="금액" placeholder="금액" style="flex:0 0 74px"><select class="in" id="exc" name="c" aria-label="돈 종류" style="flex:0 0 72px"><option>USD</option><option ${mv?'':'selected'}>SGD</option><option>KRW</option></select><button class="btn">적기</button></form>${S.exp.length?`<div class="bx">${S.exp.map((x,j)=>`<div class="li"><p><b class="h">${esc(x.n||'이름 없음')}</b></p><div style="display:flex;align-items:center"><b class="m">${won(x.krw)}</b>${xb('delexp',j,x.n)}</div></div>`).join('')}<div class="li"><h3>합계</h3><b class="m" style="font-size:15px">${won(t)}</b></div></div>`:''}`};
const memBox=()=>{const i=V.mem,m=S.mem[i]||{};return `<div class="mo" role="group" aria-label="날짜">${DAYS.map((d,j)=>{const q=S.mem[j]||{},p=(q.p||[])[0];return `<button data-a="mem" data-j="${j}" aria-pressed="${i===j}" style="--c:${stayColor(j)}" aria-label="${d.d} 기록">${p?`<img src="${p}" alt="">`:''}<b>${d.n}</b><span>${q.s?'별 '+q.s:q.t?'적음':''}</span></button>`}).join('')}</div>
 <div class="wh" style="align-items:center;padding-bottom:0"><b>${DAYS[i].d.replace('/','월 ')}일 ${DAYS[i].w}</b><span>${esc(stayName(i))}</span><div class="star" role="group" aria-label="별점">${[1,2,3,4,5].map(n=>`<button data-a="star" data-n="${n}" class="${(m.s||0)>=n?'on':''}" aria-label="${n}점" aria-pressed="${m.s===n}">${ic('star')}</button>`).join('')}</div></div>
 <div class="p"><textarea class="in" id="mem${i}" data-mem="${i}" aria-label="그날 기록" placeholder="이날 가장 좋았던 순간">${esc(m.t||'')}</textarea><div class="pics">${(m.p||[]).map((s,j)=>`<div><img src="${s}" alt="사진 ${j+1}">${xb('delph',j,'사진')}</div>`).join('')}${(m.p||[]).length<3?`<label>사진 넣기<input type="file" accept="image/*" data-ph="${i}" aria-label="사진 넣기"></label>`:''}</div></div>
 <h2>다음에 가고 싶은 곳</h2><form class="f" data-f="wish" style="padding-top:0"><input class="in" id="wi" name="w" required aria-label="가고 싶은 곳" placeholder="예: 1주년 교토"><button class="btn">담기</button></form><div class="p">${S.wish.map((x,j)=>`<div class="li"><h3>${esc(x)}</h3>${xb('delwish',j,x)}</div>`).join('')}</div><div class="p" style="padding-top:10px"><button class="btn w100" data-a="copymem">${ic('copy')}기록을 글로 복사</button></div>`};
const PK5=Object.entries(PACK);
const RD={
 todo(){const tk=[...TASK].sort((a,b)=>(!!S.done[a[0]])-(!!S.done[b[0]])||a[2]-b[2]),n=TASK.filter(t=>S.done[t[0]]).length;
  return `<h2 style="display:flex;justify-content:space-between">할 일<span class="g">${n} / ${TASK.length} 끝</span></h2><ul class="bx">${tk.map(todo).join('')}</ul><h2>팜투어에 물어볼 것</h2><div class="bx">${ASK.map((q,j)=>`<div class="td" style="grid-template-columns:30px 1fr;height:auto;min-height:42px"><button class="ck" role="checkbox" aria-checked="${!!S.asked[j]}" aria-label="답 받음: ${esc(q)}" data-a="ask" data-k="${j}"></button><p>${esc(q)}</p></div>`).join('')}</div><div class="p" style="padding-top:10px"><button class="btn w100" data-a="copyask">${ic('copy')}남은 질문 복사</button></div>`},
 flights(){const L=(S.cls==='b'?F.biz:F.eco).slice(0,5),sq=ourOut(),A=x=>x.air.replace(/ \/ .*/,'').replace('말레이시아 항공','말레이시아').split(', ')[0],NT={'00:20':'10/19 밤 공항으로','02:25':'10/19 밤 공항으로','08:10':'아침 일찍 공항으로','14:55':'오전에 주얼 창이'},o=outP(),r=retP(),su=seatUSD(),tot=airTotal(),tg=+S.alert*1e4,cd=sq.cards&&sq.cards[0],chk=F.checked.slice(5).replace('-','/');
  const row=(t,s,p,on,a)=>`<${a?`button data-a="${a[0]}" data-k="${a[1]}" role="radio" aria-checked="${!!on}"`:'div'} class="flr ${on?'on':''}"><b class="t">${t}</b><p><b>${s[0]}</b>${s[1]?`<span>${s[1]}</span>`:''}</p><b class="m pr">${p}</b></${a?'button':'div'}>`;
  const segSel=g=>`<label class="fs"><span><b>${g[1]}</b><small>${g[2]}</small></span><select class="in" data-seat="${g[0]}">${g[3].map(x=>`<option value="${x[0]}" ${(S.seat[g[0]]||'')===x[0]?'selected':''}>${x[1]}${x[2]?` $${x[2]}`:''}</option>`).join('')}</select></label>`;
  return `<div class="hd" style="height:54px"><p><b class="num m">${won(tot)}</b></p>${sgm('cls',[['b','비즈니스'],['y','이코노미']],S.cls)}</div>
  <table class="tb fsum"><tr><th></th><th>1인</th><th>2인</th></tr>
  <tr><td>갈 때 ${S.cls==='b'?'비즈니스':'이코노미'}</td><td class="m">${won(o)}</td><td class="m">${won(o*2)}</td></tr>
  <tr><td>올 때 이코노미</td><td class="m">${won(r)}</td><td class="m">${won(r*2)}</td></tr>
  ${su?`<tr><td>좌석 옵션</td><td class="m">$${su/2}</td><td class="m">${won(su*FX.USD)}</td></tr>`:''}
  <tr class="sm"><td>합계</td><td class="m">${won(tot/2)}</td><td class="m">${won(tot)}</td></tr></table>
  <p class="tx">네이버 ${chk} 값${F.status.out.how==='fail'?' (오늘은 못 읽어서 전날 값)':''}</p>
  <h2>가격 흐름</h2>${chart()}
  <div class="fs al"><span><b>목표가</b><small>두 사람 왕복</small></span><label class="g" style="display:flex;align-items:center;gap:6px"><input class="in" data-alert="1" inputmode="numeric" style="width:96px;text-align:right" placeholder="0" value="${esc(S.alert)}">만원</label></div>
  ${tg?`<p class="tx ${tot<=tg?'bl':'r'}">${tot<=tg?`목표가 아래예요. <span class="m">${man(tg-tot)}</span> 싸요`:`목표가보다 <span class="m">${man(tot-tg)}</span> 비싸요`}</p>`:''}
  <h2>갈 때 <small>10/11 인천 → 말레 · 1인</small></h2><div class="bx">${L.map(x=>row(`${x.dep}<small>→ ${x.arr}</small>`,[A(x)+(x===sq?' <em class="tg">우리 편</em>':''),x.dur+(x===sq&&cd?`</span><span class="bl" style="font-weight:400">${esc(cd[0].replace(/\(.*$/,''))} 결제 <span class="m">${won(cd[1])}</span>`:'')],won(x.base||x.price),x===sq)).join('')}</div>
  <h2>올 때 <small>이코노미 · 1인 <span class="m">${won(r)}</span></small></h2><div class="bx">${row('13:05<small>→ 21:05</small>',['10/17 말레 → 싱가포르','정해짐'],'',1)}</div>
  <h3 class="sh">10/20 싱가포르 → 인천, 하나 고르기</h3><div class="bx" role="radiogroup" aria-label="인천행 시간">${F.ret.map(x=>row(`${x.dep}<small>→ ${x.arr}</small>`,['싱가포르항공',NT[x.dep]||''],S.ret===x.dep?'골랐어요':'',S.ret===x.dep,['ret',x.dep])).join('')}</div>
  <h2>좌석 옵션 <small>1인 1구간 · 공식 요금표</small></h2><div class="p">${SEGS.filter(segOn).map(segSel).join('')}</div>${S.cls==='b'?'<p class="tx">갈 때 비즈니스는 좌석 지정이 무료예요.</p>':''}
  <div class="p" style="display:flex;gap:6px;margin-top:12px"><a class="btn" style="flex:1" href="${esc(F.url[S.cls==='b'?'biz':'eco'])}" target="_blank" rel="noopener">갈 때 네이버</a><a class="btn" style="flex:1" href="${esc(F.url.ret)}" target="_blank" rel="noopener">올 때 네이버</a></div>`},
 docs(){const L=docsAll(),q=V.dcat||'all',F2=q==='all'?L:L.filter(d=>d.cat===q);
  return `<div class="p" style="padding-top:12px"><div class="chips">${[['all','전체',L.length]].concat(DCAT.map(c=>[c[0],c[1],L.filter(d=>d.cat===c[0]).length]).filter(c=>c[2])).map(c=>`<button class="chip" data-a="dcat" data-k="${c[0]}" aria-pressed="${q===c[0]}">${c[1]} ${c[2]}</button>`).join('')}</div></div>
  <div class="bx" style="margin-top:8px">${F2.sort((a,b)=>(a.date||'9').localeCompare(b.date||'9')).map(d=>`<div class="dc"><p><b class="h">${esc(d.title)}${d.sample?' <em class="g" style="font-style:normal;font-weight:400">예시</em>':''}</b><span>${esc(DCAT.find(c=>c[0]===d.cat)?.[1]||'기타')}${d.date?' · '+esc(d.date.slice(5).replace('-','/')):''}${d.code?` · <span class="m">${esc(d.code)}</span>`:''}</span>${d.memo?`<span>${esc(d.memo)}</span>`:''}</p><span class="dcb">${d.img?`<button class="sbtn" data-a="dimg" data-k="${d.id}">사진</button>`:''}${d.code?`<button class="sbtn" data-a="dcopy" data-k="${d.id}">번호 복사</button>`:''}${d.sample?'':xb('ddel',d.id,d.title)}</span></div>`).join('')||'<p class="tx">아직 없어요</p>'}</div>
  <h2>서류 넣기</h2><form class="p" data-f="doc" style="display:grid;gap:6px;padding-top:4px"><input class="in" name="title" required placeholder="이름 (예: 싱가포르 호텔 바우처)"><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><select class="in" name="cat">${DCAT.map(c=>`<option value="${c[0]}">${c[1]}</option>`).join('')}</select><input class="in" name="date" type="date" min="2026-12-01" max="2027-10-31"></div><input class="in" name="code" placeholder="예약 번호 (없으면 비워요)"><input class="in" name="memo" placeholder="메모"><label class="btn">${ic('copy')}사진 고르기<input type="file" name="img" accept="image/*" hidden></label><button class="btn k">넣기</button></form>
  <p class="tx">${trip()?'둘이 같이 보는 중이라 상대 폰에도 보여요.':'도구에서 둘이 같이 쓰기를 켜면 상대 폰에도 보여요.'}</p>`},
 budget(){const M=money(),t=M.reduce((a,x)=>a+x.v,0),g=+S.target*1e4;
  return `<div class="hd" style="height:54px"><b class="num m">${man(t)}</b><label class="g" style="display:flex;align-items:center;gap:6px" for="tg">목표<input class="in" id="tg" data-target="1" inputmode="numeric" style="width:86px;height:36px;text-align:right" placeholder="0" value="${esc(S.target)}">만원</label></div>${g?`<p class="p ${t>g?'r':'g'}">목표보다 <span class="m">${man(Math.abs(t-g))}</span> ${t>g?'많아요':'적어요'}</p>`:''}<div class="bar" role="img" aria-label="항목별 비율">${M.filter(x=>x.v).map(x=>`<i style="background:${x.c};flex:${x.v}"></i>`).join('')}</div>
  <div class="p">${M.map(x=>x.inp?`<div class="bud"><i style="background:${x.c}"></i><h3>${x.n}</h3><label for="ex-${x.k}"><input class="in" id="ex-${x.k}" data-extra="${x.k}" inputmode="numeric" placeholder="0" value="${esc(S.extra[x.k]||'')}">만원</label></div>`:`<div class="bud"><i style="background:${x.c}"></i><p><b class="h">${x.n}${x.st==='예상'?`<em class="r" style="margin-left:5px">예상</em>`:`<em class="g" style="margin-left:5px;font-weight:400">${x.st}</em>`}</b><span>${esc(x.s).replace(/\$[\d,]+/g,'<span class="m" style="display:inline">$&</span>')}</span></p><b class="m">${x.h?`<a href="${x.h}">${man(x.v)}</a>`:man(x.v)}</b></div>`).join('')}</div><p class="tx">예상은 아직 안 고른 곳이라 가장 싼 값으로 넣었어요.</p><h2>팜투어에 내는 순서</h2>${table([['계약금','40만원'],['잔금','8월 12일에서 27일'],['확정 안내문','10월 1일에서 4일']])}`},
 bag(){const all=PK5.slice(0,5).flatMap(([,a])=>a).concat(S.packx),n=all.filter(x=>S.pack[x]).length,it=(x,j)=>`<li><button class="ck" role="checkbox" aria-checked="${!!S.pack[x]}" aria-label="${esc(x)}" data-a="pack" data-k="${esc(x)}"></button>${esc(x)}${j!=null?xb('delpack',j,x):''}</li>`;
  return `<h2 style="display:flex;justify-content:space-between">챙길 것<span class="g">${n} / ${all.length}</span></h2>${PK5.slice(0,5).map(([h,a])=>`<p class="p g" style="padding-top:8px">${h}</p><ul class="pk2">${a.map(x=>it(x)).join('')}</ul>`).join('')}${S.packx.length?`<p class="p g" style="padding-top:8px">더 챙길 것</p><ul class="pk2">${S.packx.map(it).join('')}</ul>`:''}<form class="f" data-f="pack"><input class="in" id="pk" name="p" required aria-label="더 챙길 것" placeholder="더 챙길 것"><button class="btn">넣기</button></form>
  <h2>짐 무게</h2><div class="kg">${[['a','신랑 위탁',20],['b','신부 위탁',20],['c','신랑 기내',5],['d','신부 기내',5]].map(([q,l,m])=>{const v=+(S.extra['kg'+q]||0);return `<label for="kg${q}">${l}<input class="in" id="kg${q}" data-extra="kg${q}" inputmode="decimal" placeholder="${m}kg" value="${esc(S.extra['kg'+q]||'')}">${v?`<span class="${v>m?'r':'g'}">${Math.round(Math.abs(v-m)*10)/10}kg ${v>m?'초과':'여유'}</span>`:''}</label>`}).join('')}</div><p class="tx">수상비행기 기준이에요. 넘으면 1kg에 $5예요.</p><h2>가져가면 안 돼요</h2>${bul(['술과 돼지고기','전자담배'])}`},
 memory:()=>`<div style="height:10px"></div>${memBox()}`,
 tools(){const n=now(),h=(n.getUTCHours()+9)%24,z=x=>String((h+x+24)%24).padStart(2,'0')+':'+String(n.getUTCMinutes()).padStart(2,'0');
  return `<h2>지금 시각</h2>${table([['한국','',z(0)],['싱가포르','1시간 늦어요',z(-1)],['몰디브','4시간 늦어요',z(-4)]])}<h2>환율</h2>${fxBox('USD')}<div style="height:8px"></div>${table([['1 싱가포르 달러',won(FX.SGD)]])}
  <h2>첫 화면 미리 보기</h2><div class="p">${sgm('ph',[['pre','출발 전'],['on','여행 중'],['post','다녀온 뒤']],phase())}</div><p class="tx">날짜가 되면 저절로 바뀌어요.</p>
  ${location.protocol.startsWith('http')?`<h2>예전 화면</h2><div class="p" style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><a class="btn" href="classic.html#stay-maldives">리조트 3곳 비교</a><a class="btn" href="classic.html">예전 첫 화면</a></div><p class="tx">에메랄드 5박 계산, 투숙객 사진, AI 상담, 테마는 예전 화면에 있어요.</p>`:''}
  <h2>둘이 같이 쓰기</h2>${syncBox()}
  ${WX?`<h2>지금 날씨</h2>${table(WX)}`:''}
  <h2>AI에게 물어볼 때</h2><div class="p"><button class="btn w100" data-a="copyai">${ic('copy')}우리 여행을 글로 복사</button></div>
  <h2>캡처할 때</h2><div class="p"><button class="btn w100 ${S.hide?'k':''}" data-a="hide" aria-pressed="${!!S.hide}">${S.hide?'금액 가리는 중':'금액 가리기'}</button></div>
  <h2>급할 때, 몰디브</h2>${sos(1)}<h2>급할 때, 싱가포르</h2>${sos(0)}
  <h2>다른 폰으로 옮기기</h2><div class="p"><button class="btn w100" data-a="backup">${ic('copy')}내 기록 복사</button></div><form data-f="restore" class="p" style="padding-top:8px;display:grid;gap:6px"><textarea class="in" id="bk" name="b" required aria-label="복사한 기록 붙여넣기" placeholder="복사한 기록 붙여넣기"></textarea><button class="btn">불러오기</button></form>
  <p class="tx">사진: 메이야푸시 공식, 아고다와 호텔 공식, 위키미디어 공용</p>`}};

const summary=()=>'[우리 신혼여행]\n2027년 10월 11일~20일, 2명\n'+DAYS.map((d,i)=>`\n${d.d}(${d.w}) 숙소: ${stayName(i)}\n`+events(i).filter(e=>e.k!=='x').map(e=>`- ${e.t} ${e.h}`).join('\n')).join('\n')+`\n\n[메이야푸시] 비치풀빌라 2박, 워터풀빌라 위드 슬라이드 2박, 워터풀빌라 1박${S.ord?'':' (순서 미정)'}. 올인클루시브. 5박 동안 Alif 2번, Thaana 2번, Bubble 1번, 그룹 투어 2번 무료\n\n모르는 가격이나 시간은 지어내지 말고 확인이 필요하다고 말해 줘.`;
function copy(t,m){const no=()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();let r=0;try{r=document.execCommand('copy')}catch(e){}a.remove();toast(r?m:'복사가 막혔어요. 다시 눌러 주세요')};navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast(m),no):no()}

/* 화면 이동 */
const MAP={home:'home',plan:'plan'};RN.forEach(([k])=>MAP[k]='res');SN.forEach(([k])=>MAP[k]='sg');DN.forEach(([k])=>MAP[k]='rd');
const TABS=[['home','홈','home'],['plan','일정','plan'],['rooms','리조트','isl'],['hotel','싱가포르','sg'],['todo','준비','rd']];
function draw(keep){
 const h=location.hash.slice(1),k=MAP[h]?h:'home',v=MAP[k],y=scrollY,act=document.activeElement&&document.activeElement.id,ft=$('.ft')?$('.ft').scrollLeft:0;
 document.body.classList.toggle('hide-num',!!S.hide);
 $('#app').innerHTML=v==='home'?home():v==='plan'?plan():v==='res'?nav(RN,k,'리조트 메뉴')+RES[k]():v==='sg'?nav(SN,k,'싱가포르 메뉴')+SGS[k]():nav(DN,k,'준비 메뉴')+RD[k]();
 $('#tabs').innerHTML=TABS.map(([a,n,i])=>`<a href="#${a}" ${MAP[a]===v?'aria-current="page"':''}>${ic(i)}${n}</a>`).join('');
 if(keep){scrollTo(0,y);if($('.ft'))$('.ft').scrollLeft=ft;const e=act&&document.getElementById(act);if(e)e.focus({preventScroll:true})}else scrollTo(0,0)}
addEventListener('hashchange',()=>{$('#toast').classList.remove('on');draw()});

const A={
 undo(){if(U){S=JSON.parse(U);U=null;save();draw(1);toast('되돌렸어요')}},
 ph(b){V.ph=b.dataset.k;location.hash='home'},
 pl(b){V.plan=b.dataset.k;draw()},
 day(b){V.day=+b.dataset.i;const on=phase()==='on'&&(location.hash||'#home')==='#home';if(on)return draw(1);V.plan='day';if(location.hash==='#plan')draw();else location.hash='plan'},
 done(b){const k=b.dataset.k,on=S.done[k];change(()=>S.done[k]=on?0:1,on?'다시 할 일로 옮겼어요':'끝냈어요')},
 who(b){const k=b.dataset.k;change(()=>S.who[k]=((S.who[k]||0)+1)%4)},
 ask(b){const k=b.dataset.k;change(()=>S.asked[k]=S.asked[k]?0:1)},
 ord(b){const k=b.dataset.k,on=S.ord===k;change(()=>{S.ord=on?'':k;S.done.alt=on?0:1},on?'방 순서를 미정으로 뒀어요':'방 순서를 일정에 넣었어요')},
 mvr(b){const j=+b.dataset.j,t=j+ +b.dataset.d;if(t<0||t>2)return;const o=[...S.ord];[o[j],o[t]]=[o[t],o[j]];change(()=>{S.ord=o.join('');S.done.alt=1},'방 순서를 바꿨어요')},
 fix(b){const f=JSON.parse(b.dataset.f);let ok=1;change(()=>{if(f.a==='meal')S.meal[f.i][f.m]=f.to;if(f.a==='tour')ok=moveTour(f.k);if(f.a==='sl')delete S.sl[f.k]});toast(ok?(f.a==='tour'?`${DAYS[S.tour[f.k][0]].d} ${SLOT[S.tour[f.k][1]]}로 옮겼어요`:'고쳤어요'):'옮길 빈칸이 없어요',ok)},
 rest(b){V.rest=+b.dataset.j;draw(1)},hot(b){V.hotel=b.dataset.k;draw()},
 night(b){const k=b.dataset.k,on=S.night===k;change(()=>S.night=on?'':k,on?'선택을 풀었어요':'일정과 예산에 넣었어요')},
 sg(b){const k=b.dataset.k,on=S.sg===k;change(()=>{S.sg=on?'':k;V.hotel=k},on?'선택을 풀었어요':'일정과 예산에 넣었어요')},
 cls(b){change(()=>S.cls=b.dataset.k)},ret(b){change(()=>S.ret=b.dataset.k,'일정에 넣었어요')},
 okplan(){change(()=>S.sug=0,'섬 일정을 정했어요')},clr(){change(()=>{S.meal={};S.tour={};S.sug=0},'섬 일정을 비웠어요')},
 fill(){let n;change(()=>n=fill());toast(n?`빈칸 ${n}개를 채웠어요`:'채울 칸이 없어요',n)},
 delown(b){const [i,j]=b.dataset.j.split('.');change(()=>S.own[i].splice(+j,1),'지웠어요')},
 see(b){V.see=b.dataset.k;draw(1)},eatf(b){V.eat=b.dataset.k;draw(1)},
 pack(b){const k=b.dataset.k;change(()=>S.pack[k]=S.pack[k]?0:1)},delpack(b){change(()=>S.packx.splice(+b.dataset.j,1),'지웠어요')},
 delexp(b){change(()=>S.exp.splice(+b.dataset.j,1),'지웠어요')},delwish(b){change(()=>S.wish.splice(+b.dataset.j,1),'지웠어요')},
 mem(b){V.mem=+b.dataset.j;draw(1)},star(b){const n=+b.dataset.n;change(()=>{const m=S.mem[V.mem]=S.mem[V.mem]||{};m.s=m.s===n?0:n})},delph(b){change(()=>S.mem[V.mem].p.splice(+b.dataset.j,1),'사진을 지웠어요')},
 hide(){change(()=>S.hide=S.hide?0:1)},
 copyai(){copy(summary(),'우리 여행을 복사했어요')},copyask(){const q=ASK.filter((_,j)=>!S.asked[j]);copy('안녕하세요. 메이야푸시 10월 12일 5박 계약 건으로 여쭤볼게요.\n\n'+q.map((x,i)=>`${i+1}. ${x}`).join('\n'),`질문 ${q.length}개를 복사했어요`)},
 copymem(){copy('둘의 열흘\n'+DAYS.map((d,i)=>{const m=S.mem[i]||{};return m.t||m.s?`\n${d.d}(${d.w}) ${stayName(i)}${m.s?`, 별 ${m.s}개`:''}\n${m.t||''}`:''}).join(''),'기록을 복사했어요')},
 backup(){const c=JSON.parse(JSON.stringify(S));Object.values(c.mem).forEach(m=>delete m.p);copy(JSON.stringify(c),'복사했어요. 사진은 빼고 옮겨요')}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a]){A[b.dataset.a](b);return}const l=e.target.closest('a[href^="#"]');if(l&&l.getAttribute('href')===(location.hash||'#home')){e.preventDefault();if(l.closest('#tabs')&&MAP[location.hash.slice(1)]==='plan')V.plan='all';draw()}else if(l&&l.getAttribute('href')==='#plan')V.plan='all'});
document.addEventListener('change',e=>{const t=e.target,q=t.dataset;
 if(q.s){const [a,b,c]=q.s.split('-');
  if(a==='meal')change(()=>{(S.meal[b]=S.meal[b]||{})[c]=t.value},'식사를 바꿨어요');
  if(a==='tour')change(()=>{const o=tourAt(+b,c);if(o)S.tour[o]=['',''];if(t.value)S.tour[t.value]=[+b,c]},'일정을 바꿨어요');
  if(a==='sl')change(()=>S.sl[b]=t.value,'일정을 바꿨어요');
  if(a==='see'||a==='eat'){const n=a==='see'?SEE[b][0]:eatName(D.eats[b]);change(()=>{Object.keys(SGDEF).forEach(k=>{if(slot(k)===n)S.sl[k]=''});if(t.value)S.sl[t.value]=n},t.value?`${SLN[t.value]}에 넣었어요`:'뺐어요')}}
 else if(q.extra){const v=t.value.replace(/[^\d.]/g,'');change(()=>S.extra[q.extra]=isNaN(+v)?'':v)}
 else if(q.target)change(()=>S.target=t.value.replace(/\D/g,''));
 else if(q.alert)change(()=>S.alert=t.value.replace(/\D/g,''));
 else if(q.seat)change(()=>S.seat[q.seat]=t.value,'좌석 옵션을 넣었어요');
 else if(q.ph!=null&&t.files[0])addPhoto(+q.ph,t.files[0])});
function addPhoto(i,f){const im=new Image(),u=URL.createObjectURL(f);im.onerror=()=>toast('이 사진은 열 수 없어요. JPG로 바꿔 주세요');
 im.onload=()=>{const k=Math.min(1,720/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);const s=c.toDataURL('image/jpeg',.72);
  change(()=>{const m=S.mem[i]=S.mem[i]||{};(m.p=m.p||[]).push(s)});if(saveFail){S.mem[i].p.pop();save();draw(1);toast('저장 공간이 가득 찼어요. 다른 사진을 지워 주세요')}};im.src=u}
document.addEventListener('input',e=>{const q=e.target.dataset;if(q.fx)$('#fx1o').textContent=won((parseFloat(e.target.value.replace(/,/g,''))||0)*FX[q.fx]);if(q.mem!=null){(S.mem[q.mem]=S.mem[q.mem]||{}).t=e.target.value;save()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),k=f.dataset.f;
 if(k==='own'){const i=curDay();change(()=>(S.own[i]=S.own[i]||[]).push({t:v.t,h:v.h.trim()}),`${DAYS[i].d}에 넣었어요`)}
 if(k==='wish')change(()=>S.wish.push(v.w.trim()),'담았어요');if(k==='pack')change(()=>S.packx.push(v.p.trim()),'넣었어요');
 if(k==='exp'){const a=parseFloat(v.a.replace(/,/g,''));if(!(a>0))return toast('금액을 숫자로 적어 주세요');change(()=>S.exp.push({n:v.n.trim(),krw:Math.round(a*(v.c==='KRW'?1:FX[v.c]))}),'적었어요')}
 if(k==='restore'){let j;try{j=JSON.parse(v.b)}catch(_){}if(!j||!j.done||!j.mem)return toast('처음부터 끝까지 붙여 넣어 주세요');const p=S.mem;change(()=>{S=Object.assign(base(),j);Object.entries(p).forEach(([i,m])=>{if(m.p)(S.mem[i]=S.mem[i]||{}).p=m.p})},'불러왔어요')}});

/* 방 순서 끌어서 바꾸기 */
document.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-drag]');if(!h)return;e.preventDefault();const L=h.closest('.dgl'),li=h.closest('li'),items=[...L.children],from=items.indexOf(li),y0=e.clientY,R=items.map(x=>x.getBoundingClientRect()),hh=R[0].height;let to=from;
 li.classList.add('on');h.setPointerCapture(e.pointerId);
 const mv=ev=>{const dy=ev.clientY-y0;li.style.transform=`translateY(${dy}px)`;const c=R[from].top+hh/2+dy;to=Math.max(0,Math.min(items.length-1,R.findIndex(r=>c<r.bottom)<0?items.length-1:R.findIndex(r=>c<r.bottom)));
  items.forEach((x,k)=>{if(x===li)return;x.style.transform=(k>from&&k<=to)?`translateY(${-hh}px)`:(k<from&&k>=to)?`translateY(${hh}px)`:''})};
 const up=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);items.forEach(x=>x.style.transform='');li.classList.remove('on');
  if(to!==from){const o=[...S.ord],[k]=o.splice(from,1);o.splice(to,0,k);change(()=>{S.ord=o.join('');S.done.alt=1},'방 순서를 바꿨어요')}};
 h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up)});

/* ===== 12/24 예전 앱에서 가져온 것: 둘이 같이 쓰기, 서류함, 날씨, 예전 기록 ===== */
const API='https://honeymoon-api.slikd123.workers.dev',LG=k=>{try{return localStorage.getItem(k)}catch(e){return null}},LP=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},LJ=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const trip=()=>LG('wp_trip')||'',XK=['wp_budget','wp_bk','wp_ck','wp_alert','wp_plan','my_resorts','hm3.sync'],SY={msg:'',at:'',busy:0};let syT=null;
const api=(p,o={})=>fetch(API+p,Object.assign({},o,{headers:{'Content-Type':'application/json','X-Trip':trip()}})).then(r=>r.json().then(j=>(j._s=r.status,j)));
const shareCopy=()=>{const c=JSON.parse(JSON.stringify(S));Object.values(c.mem||{}).forEach(m=>{if(m)delete m.p});delete c.theme;delete c.hide;return JSON.stringify(c)};
const stamp=()=>{const d=new Date();SY.at=`${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};
function applySrv(sc){const c=Object.assign({},sc),x=c._x||{};delete c._x;LP('wp_sched',JSON.stringify(c));XK.forEach(k=>{if(typeof x[k]==='string')LP(k,x[k])});
 if(x['hm3.sync']){try{const n=JSON.parse(x['hm3.sync']),mem=S.mem||{};S=Object.assign(base(),n,{theme:S.theme,hide:S.hide});Object.keys(mem).forEach(i=>{if(mem[i]&&mem[i].p)(S.mem[i]=S.mem[i]||{}).p=mem[i].p});LP(KEY,JSON.stringify(S))}catch(e){}}return !!x['hm3.sync']}
function pushNow(){if(!trip())return Promise.resolve();LP('hm3.sync',shareCopy());const sc=LJ('wp_sched',null)||{d:{}},x={};XK.forEach(k=>{const v=LG(k);if(v!=null)x[k]=v});
 return api('/sched',{method:'PUT',body:JSON.stringify({sched:Object.assign({},sc,{_x:x}),base:LJ('wp_sv',null),who:LJ('wp_me','A')})}).then(j=>{
  if(j._s===200){LP('wp_sv',JSON.stringify(j.sv));stamp();SY.msg=''}
  else if(j._s===409){applySrv(j.sched);LP('wp_sv',JSON.stringify(j.sv));SY.msg='상대가 먼저 고쳐서 최신으로 바꿨어요. 방금 고친 건 다시 해 주세요.';draw(1)}
  else if(j._s===401){SY.msg='서버가 코드가 틀렸다고 해요.'}}).catch(()=>{SY.msg='서버에 못 보냈어요. 인터넷이 되면 다시 맞춰요.'})}
window.syncSoon=()=>{if(!trip()||SY.busy)return;clearTimeout(syT);syT=setTimeout(pushNow,900)};
function pull(){if(!trip())return Promise.resolve();SY.busy=1;
 return api('/state').then(j=>{SY.busy=0;
  if(j._s===401){SY.msg='코드가 틀렸어요. 대문자·소문자를 확인해 주세요.';try{localStorage.removeItem('wp_trip')}catch(e){}draw(1);return}
  if(j._s!==200){SY.msg='서버에 연결하지 못했어요.';draw(1);return}
  let has=0;if(j.sched&&j.sv!==LJ('wp_sv',null)){has=applySrv(j.sched);LP('wp_sv',JSON.stringify(j.sv))}else has=!!(j.sched&&j.sched._x&&j.sched._x['hm3.sync']);
  stamp();SY.msg='';if(!has)pushNow();
  api('/docs').then(d=>{if(d._s===200&&d.docs){const loc=LJ('wp_docs',[]),mine={};loc.forEach(x=>mine[x.id]=x);LP('wp_docs',JSON.stringify(loc.filter(x=>x.local).concat(d.docs.map(x=>{const m=mine[x.id];return m&&typeof m.img==='string'?Object.assign({},x,{img:m.img}):x}))));if((location.hash||'').startsWith('#docs'))draw(1)}}).catch(()=>{});
  draw(1)}).catch(()=>{SY.busy=0;SY.msg='인터넷 연결을 확인해 주세요. 이 폰에는 저장돼 있어요.';draw(1)})}
const syncBox=()=>trip()?`<div class="bx"><div class="li"><p><b class="h">둘이 같이 보는 중</b><span>${SY.at?'마지막으로 맞춘 때 '+SY.at:'맞추는 중'}${SY.msg?' · '+esc(SY.msg):''}</span></p><button class="sbtn" data-a="synow">지금 맞추기</button></div></div><div class="p" style="padding-top:8px"><button class="btn w100" data-a="syoff">이 폰 연결 끊기</button></div>`
 :`<form class="f" data-f="trip" style="padding-top:0"><input class="in" name="c" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="우리 여행 코드" aria-label="우리 여행 코드" required><button class="btn k">연결</button></form><p class="tx">${SY.msg?esc(SY.msg):'코드를 한 번 넣으면 일정, 할 일, 서류가 두 폰에 맞춰져요. 사진 기록은 폰마다 따로예요.'}</p>`;
Object.assign(A,{synow(){toast('맞추는 중이에요');pull()},syoff(){if(!confirm('이 폰의 연결을 끊을까요? 저장된 내용은 남아요.'))return;try{localStorage.removeItem('wp_trip')}catch(e){}SY.msg='연결을 끊었어요.';draw(1)}});

/* 서류함: 예전 앱과 같은 wp_docs 를 같이 써요 */
const DCAT=[['air','항공'],['stay','숙소'],['tour','투어·입장'],['move','이동'],['food','식당 예약'],['id','입국·신분'],['ins','보험·돈'],['etc','기타']];
const SDOC=[{id:'s7',cat:'id',title:'몰디브 IMUGA 신고서',date:'2027-10-11',memo:'도착 96시간 전부터 공식 사이트에서 작성 · 1인 1건',sample:1},{id:'s8',cat:'id',title:'싱가포르 SG Arrival Card',date:'2027-10-17',memo:'입국 3일 전부터 작성',sample:1}];
const docsAll=()=>{const L=LJ('wp_docs',[]).filter(d=>!d.sample);return L.length?L:SDOC};
Object.assign(A,{dcat(b){V.dcat=b.dataset.k;draw(1)},
 dcopy(b){const d=docsAll().find(x=>x.id===b.dataset.k);if(d)copy(d.code,'예약 번호를 복사했어요')},
 ddel(b){if(!confirm('이 서류를 지울까요?'))return;const id=b.dataset.j;LP('wp_docs',JSON.stringify(LJ('wp_docs',[]).filter(x=>x.id!==id)));if(trip())api('/docs/'+id,{method:'DELETE'}).catch(()=>{});draw(1);toast('지웠어요')},
 dimg(b){const d=docsAll().find(x=>x.id===b.dataset.k);if(!d)return;const show=src=>{const o=document.createElement('div');o.className='lb';o.innerHTML=`<img src="${esc(src)}" alt="${esc(d.title)}"><button class="btn" data-lbx>닫기</button>`;document.body.append(o);o.onclick=()=>o.remove()};
  if(typeof d.img==='string')show(d.img);else if(trip())api('/file/'+d.id).then(j=>{if(j.data)show(j.data);else toast('사진을 못 받았어요')});else toast('사진은 처음 넣은 폰에 있어요')}});
function shrinkImg(f){return new Promise(ok=>{const im=new Image(),u=URL.createObjectURL(f);im.onerror=()=>ok(null);im.onload=()=>{const k=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.72))};im.src=u})}
document.addEventListener('submit',async e=>{const f=e.target,k=f.dataset.f;if(k!=='doc'&&k!=='trip')return;e.preventDefault();e.stopImmediatePropagation();
 if(k==='trip'){const v=String(f.c.value).normalize('NFC').replace(/[\s\u200B-\u200D\uFEFF]/g,'');if(/[^\x21-\x7E]/.test(v)){SY.msg='코드에 한글이 들어갔어요. 영문 키보드로 다시 넣어 주세요.';draw(1);return}LP('wp_trip',v);SY.msg='연결하는 중이에요';draw(1);pull();return}
 const fd=new FormData(f),file=fd.get('img'),img=file&&file.size?await shrinkImg(file):null,d={id:'d'+Date.now().toString(36),cat:fd.get('cat'),title:String(fd.get('title')).trim(),date:fd.get('date')||'',code:String(fd.get('code')||'').trim(),memo:String(fd.get('memo')||'').trim(),img:img||''};
 const L=LJ('wp_docs',[]).filter(x=>!x.sample);L.push(d);try{localStorage.setItem('wp_docs',JSON.stringify(L))}catch(er){toast('저장 공간이 부족해요. 사진을 빼고 넣어 주세요');return}
 if(trip()){api('/docs',{method:'POST',body:JSON.stringify({doc:Object.assign({},d,{img:!!d.img})})}).catch(()=>{});if(img)api('/file/'+d.id,{method:'PUT',body:JSON.stringify({data:img})}).catch(()=>{})}
 draw();toast('서류를 넣었어요')},true);

/* 날씨: 말레·싱가포르 지금 (open-meteo) */
let WX=null;
Promise.all([['말레',4.1755,73.5093],['싱가포르',1.2903,103.8519]].map(p=>Promise.all([fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p[1]}&longitude=${p[2]}&current=temperature_2m,precipitation&timezone=auto`).then(r=>r.json()).catch(()=>null),p[0]==='말레'?fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${p[1]}&longitude=${p[2]}&current=wave_height&timezone=auto`).then(r=>r.json()).catch(()=>null):null]).then(([w,m])=>w&&w.current?[p[0],`${Math.round(w.current.temperature_2m)}도${w.current.precipitation?', 비':''}`,m&&m.current?`파도 ${m.current.wave_height}m`:'']:null))).then(a=>{a=a.filter(Boolean);if(a.length){WX=a;if((location.hash||'')==='#tools')draw(1)}});

/* 예전 앱 기록 가져오기 (한 번) */
(function(){if(S.imp)return;let n=0;try{
 const bu=LJ('wp_budget',{}),g=bu&&bu.v2&&bu.v2.goal;if(g&&!S.target){S.target=String(g);n++}
 const sc=LJ('wp_sched',null),ml=sc&&sc.meal;if(ml)Object.keys(ml).forEach(i=>{if(!ISL.includes(+i))return;['l','d'].forEach(m=>{const nm=String((ml[i]||{})[m]||'').split(' ')[0].toLowerCase();if(R[nm]&&!(S.meal[i]||{})[m]){(S.meal[i]=S.meal[i]||{})[m]=nm;n++}})});
 const ex=LJ('wp_exp',[]);if(Array.isArray(ex)&&!S.exp.length)ex.forEach(x=>{const r=x.c==='KRW'?1:FX[x.c]||(x.c==='MVR'?FX.USD/15.4:0);if(x.a&&r){S.exp.push({n:x.k||'예전 기록',krw:Math.round(x.a*r)});n++}});
}catch(e){}S.imp=1;S.impn=n;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}})();
setTimeout(pull,300);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')pull()});

/* ── 사진 넘겨보기 ── */
const GL={};
const gal=(k,L,c='')=>{if(!L||!L.length)return '';GL[k]=L;return `<div class="gl ${c}" aria-label="사진 ${L.length}장">${L.map((x,j)=>`<button class="gi" data-a="gl" data-g="${k}" data-j="${j}" aria-label="${esc(x[1]||'사진')} 크게 보기"><img src="${esc(x[0])}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"><span>${esc(x[1]||'')}</span>${j===0?`<em>${L.length}장</em>`:''}</button>`).join('')}</div>`};
A.gl=b=>{const L=GL[b.dataset.g];if(!L)return;let j=+b.dataset.j,x0=null;const o=document.createElement('div');o.className='lbx';o.setAttribute('role','dialog');o.setAttribute('aria-label','사진 크게 보기');
 o.innerHTML=`<img alt="" referrerpolicy="no-referrer"><p></p><button class="lx" aria-label="닫기">${ic('x')}</button><button class="lp" aria-label="이전 사진">${ic('lt')}</button><button class="ln" aria-label="다음 사진">${ic('rt')}</button>`;
 const sh=()=>{o.querySelector('img').src=L[j][0];o.querySelector('p').textContent=`${L[j][1]||''}  ${j+1} / ${L.length}`},go=d=>{j=(j+d+L.length)%L.length;sh()};
 const close=pop=>{o.remove();document.body.style.overflow='';removeEventListener('popstate',onp);removeEventListener('keydown',onk);if(!pop&&history.state&&history.state.lbx)history.back()},onp=()=>close(1),onk=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
 o.onclick=e=>{if(e.target.closest('.ln'))go(1);else if(e.target.closest('.lp'))go(-1);else if(e.target.closest('.lx')||e.target===o)close()};
 o.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});o.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(dx<0?1:-1)});
 document.body.append(o);document.body.style.overflow='hidden';sh();try{history.pushState({lbx:1},'')}catch(_){}addEventListener('popstate',onp);addEventListener('keydown',onk);o.querySelector('.lx').focus()};

/* ── 리조트 3곳 비교 ── */
const rs=id=>D.res.find(r=>r.id===id)||{gal:[],ggal:[]};
const RSN={meyyafushi:'메이야푸시',constance:'콘스탄스',fasmendhoo:'에메랄드'};
const usd=n=>'$'+Math.round(n).toLocaleString('en-US');
const shrt=s=>String(s||'').replace(/^(허니문리조트 특전|리조트 허니문 특전[^:]*):\s*/,'').replace(/\s*\([^)]*\)/g,'').trim();
const r5opt=r=>({P:r.rooms.filter(x=>x.p4),E:r.rooms.filter(x=>x.ex)});
const r5=r=>{if(r.id==='meyyafushi')return {pp:C.alt.pp_usd,two:RESORT,disc:0};const {P,E}=r5opt(r),c=(S.c5||{})[r.id]||[0,0],a=P[c[0]]||P[0],e=E[c[1]]||E[0];if(!a||!e)return null;const pp=a.p4+e.ex,d=r.id==='fasmendhoo'&&D.n5&&D.n5.disc?D.n5.disc.usd:0;return {pp,two:pp*2,disc:d}};
const rlab=x=>x.n.replace(/ 위드풀/g,' 풀')+(x.pl==='HBAI'?' 특가':'');
RES.cmp=function(){V.cmp=V.cmp||'constance';const L=D.res,c=(l,f)=>`<tr><th>${l}</th>${L.map(r=>`<td class="${r.id==='meyyafushi'?'on':''}">${f(r)}</td>`).join('')}</tr>`,r=rs(V.cmp),p=r5(r);
 return `<h2>리조트 3곳 비교</h2><table class="tb cmp rc"><tr><th></th>${L.map(r=>`<td class="${r.id==='meyyafushi'?'on':''}"><button data-a="cmpk" data-k="${r.id}" aria-label="${esc(r.ko)} 사진 보기" style="display:block;width:100%">${r.gal[0]?`<img src="${esc(r.gal[0][0])}" alt="" referrerpolicy="no-referrer">`:''}</button></td>`).join('')}</tr>
 ${c('이름',r=>`<b>${RSN[r.id]}</b>${r.id==='meyyafushi'?'<br><em class="tg">확정</em>':''}`)}
 ${c('5박 2인',r=>{const q=r5(r);return q?`<b class="m">${usd(q.two)}</b><br><span class="g m">${man(q.two*FX.USD)}</span>${q.disc?`<br><span class="bl m">할인 시 ${usd(q.two-q.disc)}</span>`:''}`:'확인 필요'})}
 ${c('수상비행기',r=>esc((r.move||'').replace('수상비행기 ','')))}
 ${c('식당',r=>r.dining.length+'곳')}${c('바',r=>r.bars+'곳')}
 ${c('수영장',r=>(r.pool||'확인 필요').split(' + ').map(esc).join('<br>'))}${c('크기',r=>esc((r.size||'').split(' · ')[0]))}
 ${c('리프',r=>esc(r.reef?r.reef.replace(/\s*\(.*\)/,''):'확인 필요'))}
 ${c('개장',r=>esc(String(r.open||'').slice(0,4)))}
 ${c('아고다',r=>`${r.score}<br><span class="g">후기 ${Number(r.reviews||0).toLocaleString()}</span>`)}
 ${c('블로그',r=>r.posts.length+'개')}</table>
 <div class="p" style="padding-top:18px">${sgm('cmpk',L.map(r=>[r.id,RSN[r.id]]),V.cmp).replace('class="sgm"','class="sgm w3"')}</div>
 <h2>${RSN[r.id]} 사진 ${r.gal.length}장</h2>${gal('rg'+r.id,r.gal)}
 <h2>투숙객이 찍은 사진 ${r.ggal.length}장</h2>${gal('rgg'+r.id,r.ggal,'sm')}
 <h2>후기 요약</h2><div class="gb"><div><h3>좋았대요</h3><ul>${r.good.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>아쉬웠대요</h3><ul>${r.bad.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
 ${r.id==='meyyafushi'?`<h2>계약</h2>${table([['1인',usd(C.alt.pp_usd)],['2인',usd(RESORT)],['원화',man(RESORT*FX.USD)]])}`:(()=>{const {P,E}=r5opt(r),cc=(S.c5||{})[r.id]||[0,0];return `<h2>5박 가격 <small class="g">허니문리조트 ${esc(r.qdate||'')} 견적</small></h2>
  <div class="bx"><div class="fs c5"><label for="c4${r.id}">4박 방</label><select class="in" id="c4${r.id}" data-c5="${r.id}.0">${P.map((x,i)=>`<option value="${i}" ${i===cc[0]?'selected':''}>${esc(rlab(x))} ${usd(x.p4)}</option>`).join('')}</select></div>
  <div class="fs c5"><label for="c1${r.id}">1박 더</label><select class="in" id="c1${r.id}" data-c5="${r.id}.1">${E.map((x,i)=>`<option value="${i}" ${i===cc[1]?'selected':''}>${esc(rlab(x))} ${usd(x.ex)}</option>`).join('')}</select></div></div>
  ${p?`<table class="tb fsum"><tr><td>1인</td><td class="m">${usd(p.pp)}</td></tr><tr><td>2인</td><td class="m"><b>${usd(p.two)}</b> <span class="g">${man(p.two*FX.USD)}</span></td></tr>${p.disc?`<tr><td>$${p.disc} 할인 시</td><td class="m"><b class="bl">${usd(p.two-p.disc)}</b> <span class="g">${man((p.two-p.disc)*FX.USD)}</span></td></tr>`:''}<tr><td>메이야푸시와 차이</td><td class="m">${(p.two-p.disc-RESORT)>0?'+':''}${usd(p.two-p.disc-RESORT).replace('$-','-$')}</td></tr></table>`:''}`})()}
 ${r.hm.length?`<h2>허니문 특전</h2>${bul(r.hm.map(shrt))}`:''}
 ${r.ai.length?`<h2>올인클에 들어 있는 것</h2>${bul(r.ai.map(shrt))}`:''}
 ${r.promo.length?`<h2>1월 31일까지 예약하면</h2>${bul(r.promo.map(x=>shrt(x[1])))}`:''}
 <h2>블로그 후기 ${r.posts.length}개</h2><div class="bx">${r.posts.slice().sort((a,b)=>(b.d||'').localeCompare(a.d||'')).map(x=>`<a class="li pl" href="${esc(x.u)}" target="_blank" rel="noopener"><p><b class="h">${esc(shrt(x.v||x.t||'후기'))}</b><span>${esc((x.d||'').slice(2).replace(/-/g,'.'))}</span></p>${ic('rt')}</a>`).join('')}</div>
 <div class="p" style="display:flex;flex-wrap:wrap;gap:6px;padding-top:12px">${r.agoda?`<a class="btn" href="${esc(r.agoda)}" target="_blank" rel="noopener">아고다</a>`:''}${r.id==='fasmendhoo'?(D.pdfs||[]).map(x=>`<a class="btn" href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])} PDF</a>`).join(''):''}</div>`};
A.cmpk=b=>{V.cmp=b.dataset.k;draw(1)};
document.addEventListener('change',e=>{const t=e.target;if(!t.dataset||!t.dataset.c5)return;const [id,i]=t.dataset.c5.split('.');S.c5=S.c5||{};(S.c5[id]=S.c5[id]||[0,0])[+i]=+t.value;save();draw(1)});

/* ── 사진 작은 칸 · 몰디브 정보 · 싱가포르 더 보기 ── */
const thumb=(k,L)=>{if(!L||!L.length)return '<i class="tn0"></i>';GL[k]=L;return `<button class="tn" data-a="gl" data-g="${k}" data-j="0" aria-label="사진 ${L.length}장 보기"><img src="${esc(L[0][0])}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"><em>${L.length}</em></button>`};
const tiles=L=>`<div class="tl3">${L.map(x=>`<div><span>${esc(x[0])}</span><b>${esc(x[1])}</b>${x[2]?`<small>${esc(x[2])}</small>`:''}</div>`).join('')}</div>`;
const num=s=>{const m=/[\d.]+(?:~[\d.]+)?/.exec(String(s||''));return m?m[0]:''};
function mvInfo(){const W=D.mv.wx||{};
 return `<h2>한국인 후기 ${D.mv.kr.length}가지</h2><div class="bx">${D.mv.kr.map(r=>`<div class="kr"><p><b>${esc(r.t)}</b><em class="${/일치/.test(r.fit)?'bl':'g'}">${/일치/.test(r.fit)?'공식과 같아요':'후기에서만'}</em></p>${r.d.split(' · ').slice(0,3).map(x=>`<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div>
 <h2>10월 날씨</h2>${tiles([['기온',num(W.air_c)+'℃','낮 30, 밤 25'],['바다',num(W.sea_c)+'℃','수영하기 좋아요'],['비',num(W.rain_mm)+'mm','해마다 차이 커요'],['비 오는 날',num(W.rain_days)+'일','소나기 위주'],['해',num(W.sun_h)+'시간','하루'],['자외선','11+','매우 높음']])}
 <h2>돈과 인터넷</h2>${tiles([['환율','15.42','$1에 루피야'],['결제','카드, 달러','루피야 거의 안 써요'],['팁','하루 $2~5','방 담당, 의무 아님'],['현금','$1, 5, 10','깨끗한 지폐'],['유심','$50','30일 100GB'],['와이파이','대개 무료','먼 빌라는 약해요']])}`}
function sgMore(){const X=D.s4;return `<h2>10월 날씨</h2>${tiles(X.wx.map(x=>[x[1],x[2],x[3]]))}
 <h2>비 올 때 실내 ${X.rainy.length}곳</h2>${table(X.rainy.map(x=>[x.t.replace(/\s*\(.*\)/,''),x.h,x.p.replace(/\s*\(.*\)/,'')]))}
 <h2>쇼핑 ${X.shop.length}곳</h2>${table(X.shop.map(x=>[x.t,x.b.slice(0,2).join(', '),x.h]))}
 <h2>기념품</h2>${table(X.souv.map(x=>[x[0],x[2],x[1].replace(/\s*\(.*\)/,'')]))}`}

draw();