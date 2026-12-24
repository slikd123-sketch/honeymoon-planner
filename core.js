/* 신혼여행 플래너 v3 — 데이터, 저장, 규칙 계산 (화면은 screens.js) */
const D=window.DATA,C=D.contract,F=D.fl;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I={
 home:'<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
 plan:'<path d="M5 5h14v15H5zM5 9.5h14M9 3v4M15 3v4"/>',
 isl:'<path d="M12 20c0-6 .5-9 2-12M14 8c-2-3-5-3-7-1 3 0 5 0 7 1zM14 8c0-3 3-5 6-3-3 0-5 1-6 3zM14 8c3-1 5 1 5 4-1-2-3-3-5-4zM4 20c3-2 13-2 16 0"/>',
 sg:'<path d="M4 20h16M6 20V9M12 20V9M18 20V9M4 8c5-3 11-3 17-1"/>',
 rd:'<path d="M9 5H6v15h12V5h-3M9 3.5h6v3H9zM8.5 13l2.500 2.500 4.500-5"/>',
 x:'<path d="M7 7l10 10M17 7L7 17"/>',
 star:'<path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6L3.400 9.800l6-.8z"/>',
 copy:'<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>',
 grip:'<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3.2"/>',
 up:'<path d="M6 15l6-6 6 6"/>',lt:'<path d="M15 6l-6 6 6 6"/>',rt:'<path d="M9 6l6 6-6 6"/>',dn:'<path d="M6 9l6 6 6-6"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const man=n=>(n>=1e7?Math.round(n/1e4):Math.round(n/1e3)/10).toLocaleString('ko-KR')+'만원';
const parts=s=>String(s).split(' · ').filter(Boolean);
const dots=a=>`<ul class="dots">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;

/* 열흘 */
const DAYS=[['10/11','월'],['10/12','화'],['10/13','수'],['10/14','목'],['10/15','금'],['10/16','토'],['10/17','일'],['10/18','월'],['10/19','화'],['10/20','수']].map(([d,w])=>({d,w,n:d.slice(3)}));
/* 방 세 가지. 순서는 앱에서 골라요 (정하기 전에는 '메이야푸시'로만 보여요) */
const ROOM={b:{n:'비치풀빌라',k:'비치',v:2,c:'#D9480F'},s:{n:'슬라이드 빌라',k:'슬라이드',v:2,c:'#C2255C'},w:{n:'워터풀빌라',k:'워터',v:1,c:'#8F5A00'}};
const ORDERS=['bsw','bws','sbw','swb','wbs','wsb'];
const roomOf=i=>{if(!S.ord)return null;let n=1;for(const k of S.ord){if(i>=n&&i<n+ROOM[k].v)return k;n+=ROOM[k].v}return null};
const moveDays=()=>S.ord?[2,3,4,5].filter(i=>roomOf(i)!==roomOf(i-1)):[];
const T0=new Date(2027,9,11),DAY=86400000,now=()=>new Date();
const today0=()=>{const n=now();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const until=dt=>Math.round((dt-today0())/DAY);

/* 저장: 이 휴대폰에만 */
const KEY='hm3.v1';
const base=()=>({done:{},who:{},meal:{},tour:{},own:{},eat:{},sgx:{},night:'',sg:'',cls:'b',ret:'14:55',extra:{},target:'',exp:[],mem:{},wish:[],pack:{},packx:[],theme:'auto',hide:0,asked:{},sug:0,ord:'bsw',sl:{},seat:{},alert:''});
let S=base(),saveFail=0,U=null,tt;
let FIRST=1;try{const j=localStorage.getItem(KEY);if(j){S=Object.assign(base(),JSON.parse(j));FIRST=0}}catch(e){}
/* 12/24 방 순서 기본값: 비치 → 슬라이드 → 워터 (끌어서 바꿔요) */
if(!S.ordv){if(!S.ord)S.ord='bsw';S.done.alt=1;S.ordv=1}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));saveFail=0}catch(e){saveFail=1;toast('저장하지 못했어요. 사진이 많으면 몇 장 지워 주세요.')}if(window.syncSoon)syncSoon()};
const toast=(m,undo)=>{const t=$('#toast');t.innerHTML=`<span>${esc(m)}</span>${undo?'<button data-a="undo">되돌리기</button>':''}`;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),undo?6000:2600)};
const change=(fn,msg)=>{U=JSON.stringify(S);fn();save();draw(1);if(msg&&!saveFail)toast(msg,1)};
const V={ph:null,day:null,see:'전체',eat:'전체',rest:0,hotel:null,mem:0,plan:'all'};

/* 환율: 이상한 값이면 버리고 저장된 값을 써요 */
let FX={USD:1340,SGD:1047.5,d:''};
fetch('https://api.frankfurter.dev/v1/latest?from=USD&to=KRW,SGD').then(r=>r.json()).then(j=>{if(j.rates&&j.rates.KRW>800&&j.rates.KRW<2500){FX={USD:j.rates.KRW,SGD:j.rates.KRW/j.rates.SGD,d:j.date};draw(1)}}).catch(()=>{});

/* 메이야푸시 규칙 (계약 특전 기준) */
const R={
 fili:{n:'Fili 뷔페'},
 alif:{n:'Alif 아시안',q:2},
 thaana:{n:'Thaana 지중해',q:2},
 bubble:{n:'Bubble 수중',q:1,over:{l:199,d:299}},
 baa:{n:'Baa 바',only:'l'},
 sukun:{n:'Sukun 데판야키',only:'d',usd:90}};
const TOUR={dolphin:['돌고래 투어',95,'2시간'],sunset:['선셋 크루즈',195,'2시간'],fish:['선셋 피싱',100,'2시간'],reef:['하우스리프 스노클링',55,'1~2시간']};
const SPA={couple:['커플 스파','50분'],head:['헤드 앤 숄더 마사지','45분'],photo:['기념 사진 촬영','15분']};
const ISL=[1,2,3,4,5],SLOT={am:'오전',pm:'오후'};
const use=k=>ISL.flatMap(i=>['l','d'].filter(m=>(S.meal[i]||{})[m]===k).map(m=>[i,m]));
const booked=()=>Object.entries(S.tour).filter(([,v])=>v&&v[0]!=='');
const trips=()=>booked().filter(([k])=>TOUR[k]);
const mealCount=()=>ISL.reduce((q,i)=>q+(i===1?['d']:['l','d']).filter(m=>(S.meal[i]||{})[m]).length,0);

/* 무료 횟수를 넘긴 만큼 예산에 자동으로 더해요 (두 사람) */
const paidUSD=()=>{const o=[];
 use('sukun').forEach(([i])=>o.push([`${DAYS[i].d} Sukun`,180]));
 use('bubble').slice(1).forEach(([i,m])=>o.push([`${DAYS[i].d} Bubble 추가`,R.bubble.over[m]*2]));
 trips().slice(2).forEach(([k])=>o.push([TOUR[k][0]+' 추가',TOUR[k][1]*2]));
 return o};

/* 처음 열면 추천 일정으로 시작해요 (정하기 전까지 '추천'으로 표시) */
const eatName=e=>e.ko.replace(/ \(.*/,'');
const WD=['일','월','화','수','목','금','토'];
const shut=(e,dow)=>{const s=e.closed.split('(')[0];return s.includes(WD[dow]+'요일')||new RegExp('(^|·)'+WD[dow]+'·').test(s)};

/* 싱가포르 이틀: 칸마다 하나씩 */
const SGDEF={'7am':'카통 산책','7l':'328 카통 락사','7pm':'해변 공원 자전거','7d':'라군 푸드빌리지 사테','8am':'가든스 돔','8l':'맥스웰 푸드센터','8pm':'머라이언 파크','8d':'점보 시푸드'};
const SGNOTE={'카통 산책':'페라나칸 집 골목, 무료','328 카통 락사':'작은 그릇 S$7.30','해변 공원 자전거':'2인용 첫 1시간 S$20','라군 푸드빌리지 사테':'꼬치 S$1, 현금 챙기기','맥스웰 푸드센터':'티엔티엔 치킨라이스 S$5부터'};
const slot=k=>S.sl[k]??SGDEF[k];
const short=t=>({'328 카통 락사':'카통 락사','해변 공원 자전거':'해변 공원','라군 푸드빌리지 사테':'사테','맥스웰 푸드센터':'맥스웰','점보 시푸드':'칠리크랩','머라이언 파크':'머라이언'}[t]||t);
const tourAt=(i,s)=>{const f=booked().find(([,v])=>+v[0]===i&&v[1]===s);return f?f[0]:''};
const tn=k=>(TOUR[k]||SPA[k])[0];

/* 일정 검사: 걸리는 것과 고치는 버튼 */
function check(){
 const o=[],bad=(i,b,t,fix)=>o.push({i,b,t,fix});
 ['alif','thaana'].forEach(k=>{const u=use(k);if(u.length>2)bad(u[2][0],`${R[k].n} ${u.length}번`,'무료는 2번까지예요',{a:'meal',i:u[2][0],m:u[2][1],to:'fili',l:'Fili로'})});
 const b=use('bubble');
 if(b.length>1)bad(b[1][0],`Bubble ${b.length}번`,`두 번째부터 두 사람 $${R.bubble.over[b[1][1]]*2}`,{a:'meal',i:b[1][0],m:b[1][1],to:'fili',l:'Fili로'});
 else if(b.length&&b[0][1]==='l')bad(b[0][0],'Bubble 특전을 점심에','저녁은 $299, 점심은 $199짜리예요');
 const tk=trips();if(tk.length>2)bad(+tk[2][1][0],`투어 ${tk.length}번`,'무료는 1인 2번이에요. 나머지는 예산에 더했어요');
 booked().forEach(([k,v])=>{const i=+v[0];
  if(v[1]==='am'&&(i===1||moveDays().includes(i)))bad(i,tn(k),i===1?'섬에 도착하는 시간이에요':'오전에 방을 옮겨요',{a:'tour',k,l:'옮기기'});
  else if(v[1]==='am'&&(k==='sunset'||k==='fish'))bad(i,tn(k),'해 질 무렵 투어예요',{a:'tour',k,l:'옮기기'})});
 [7,8].forEach(i=>['l','d'].forEach(m=>{const e=D.eats.find(x=>eatName(x)===slot(i+m));if(e&&shut(e,(i+1)%7))bad(i,eatName(e),'이날 쉬어요',{a:'sl',k:i+m,l:'원래대로'})}));
 if(slot('7l')==='맥스웰 푸드센터')bad(7,'티엔티엔 치킨라이스','월요일은 쉬어요');
 if(S.ret==='00:20'||S.ret==='02:25')bad(8,'밤에 공항으로',`10/20 ${S.ret} 비행기예요`);
 return o}
/* 투어를 걸리지 않는 빈칸으로 옮겨요 */
function moveTour(k){const pm=k==='sunset'||k==='fish'||k==='dolphin',L=[];ISL.forEach(i=>['am','pm'].forEach(s=>{if((s==='am'&&(pm||i===1||moveDays().includes(i)))||(tourAt(i,s)&&tourAt(i,s)!==k))return;L.push([i,s])}));
 const at=S.tour[k]||[2],f=L.sort((a,b)=>Math.abs(a[0]-at[0])-Math.abs(b[0]-at[0]))[0];if(f)S.tour[k]=f;return !!f}

/* 추천: 빈칸만 채워요 */
function fill(){
 const P={1:{d:'fili'},2:{l:'fili',d:'thaana'},3:{l:'alif',d:'bubble'},4:{l:'baa',d:'alif'},5:{l:'thaana',d:'fili'}};let n=0;
 for(const i of ISL)for(const m of ['l','d']){S.meal[i]=S.meal[i]||{};let k=P[i][m];if(S.meal[i][m]||!k)continue;if(R[k].q&&use(k).length>=R[k].q)k='fili';S.meal[i][m]=k;n++}
 const at={sunset:[2,'pm'],dolphin:[5,'pm'],couple:[3,'am'],head:[5,'am'],photo:[4,'pm']};
 Object.entries(at).forEach(([k,v])=>{if(S.tour[k]&&S.tour[k][0]!=='')return;if(TOUR[k]&&trips().length>=2)return;S.tour[k]=v;const o=booked().find(([q,z])=>q!==k&&+z[0]===v[0]&&z[1]===v[1]);if(o||(v[1]==='am'&&moveDays().includes(v[0])))if(!moveTour(k)){S.tour[k]=['',''];return}n++});
 return n}

const ORD={새벽:60,아침:425,오전:600,점심:750,오후:1000,저녁:1140,밤:1400};
const ord=t=>{const m=/^(\d\d?):(\d\d)/.exec(t);return m?+m[1]*60+ +m[2]:ORD[t]??1439};
const pick=(L,id)=>L.find(h=>h.id===id);
/* 하루 일정. k: m 이동, f 식사, t 투어, c 도시 / e: 고칠 수 있는 칸 */
function events(i){
 const e=[],a=(t,k,h,s,r,o)=>e.push(Object.assign({t,k,h,s:s||'',r:r||''},o)),n1=pick(D.night1,S.night),sg=pick(D.sgh,S.sg);
 if(i===0){a('11:05','m','인천 출발','SQ611, 비행 6시간 30분');a('16:35','m','싱가포르 도착','환승 3시간 50분');a('20:25','m','싱가포르 출발','SQ438, 비행 4시간 25분');a('21:50','m','말레 도착','여권과 IMUGA QR 꺼내 두기');a('밤','c',n1?n1.ko:'공항 근처 숙소',n1?'공항 픽업 무료':'아직 안 골랐어요','',n1?0:{go:'#night'})}
 if(i===1){a('아침','m','공항으로 돌아가기','비행기 시각은 리조트가 알려줘요');a('오전','m','수상비행기 35분','위탁 20kg, 기내 5kg까지');a('14:00','m','메이야푸시 체크인',S.ord?ROOM[roomOf(1)].n+'부터':'보통 이 시각 이후')}
 if(ISL.includes(i)){const m=S.meal[i]||{};
  if(i>1){a('07:00','f','Fili 뷔페','10:00까지','무료');if(moveDays().includes(i))a('오전','m','방 옮기기',`${ROOM[roomOf(i-1)].k}에서 ${ROOM[roomOf(i)].n}로`)}
  ['am','pm'].forEach(s=>{const k=tourAt(i,s);if(i===1&&s==='am'&&!k)return;const T=TOUR[k],P=SPA[k];a(SLOT[s],k?'t':'x',k?tn(k):'쉬는 시간',T?T[2]+', 시각은 리조트 확인':P?P[1]+', 시간 예약':'','',{e:'tour',q:s})});
  if(i>1){const k=m.l;a('점심',k?'f':'x',k?R[k].n:'점심 고르기',k==='alif'||k==='thaana'?'코스, 전날 예약':k==='bubble'?'5코스, 1인 $199':k==='baa'?'14:30부터 16:00까지':k?'12:30부터 14:30까지':'','',{e:'meal',q:'l'});a('16:00','f','Raagu 바 타파스','18:00까지','무료')}
  const k=m.d;a('저녁',k?'f':'x',k?R[k].n:'저녁 고르기',k==='alif'||k==='thaana'?'코스, 전날 예약':k==='bubble'?'7코스, 1인 $299':k==='sukun'?'두 사람 $180':k?'18:30부터 21:00까지':'','',{e:'meal',q:'d'});
  if(i<5)a('21:00','m','내일 식당 예약 마감',['l','d'].map(q=>(R[(S.meal[i+1]||{})[q]]||{n:'미정'}).n.split(' ')[0]).join(', '),'앱에서');
  if(i===5)a('밤','m','정산하고 짐 싸기','추가 요금은 오늘 밤에')}
 if(i===6){a('아침','m','리조트 출발','시각은 전날 저녁에 알려줘요');a('13:05','m','말레 출발','싱가포르항공 직항 5시간');a('21:05','m','싱가포르 도착','입국 뒤 바로 호텔로');a('밤','c',sg?sg.ko:'싱가포르 호텔',sg?'늦은 체크인 알려 두기':'아직 안 골랐어요','',sg?0:{go:'#hotel'})}
 if(i===7||i===8)[['am','오전','c'],['l','점심','f'],['pm','오후','c'],['d','저녁','f']].forEach(([s,t,k])=>{const n=slot(i+s),x=D.eats.find(q=>eatName(q)===n),y=SEE.find(q=>q[0]===n);a(t,n?k:'x',n||'비어 있어요',SGNOTE[n]||(x?`${x.area}`:y?`${y[1]}, ${y[2]}`:''),'',{e:'sl',q:s})});
 if(i===8)a('20:00','c','스펙트라 분수 쇼','21:00에 한 번 더','무료');
 if(i===9){const r=F.ret.find(x=>x.dep===S.ret)||F.ret[F.ret.length-1];if(r.dep==='14:55')a('오전','c','주얼 창이 폭포','10:00부터','무료');a(r.dep,'m','싱가포르 출발','싱가포르항공 직항');a(r.arr,'m','인천 도착','')}
 (S.own[i]||[]).forEach((x,j)=>a(x.t||'아무때','c',x.h,'','',{own:j}));
 return e.map((x,j)=>[ord(x.t),j,x]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]).map(x=>x[2])}
const stayName=i=>i===0?(pick(D.night1,S.night)||{ko:'공항 근처 숙소'}).ko:i<6?(S.ord?ROOM[roomOf(i)].n:'메이야푸시'):i<9?(pick(D.sgh,S.sg)||{ko:'싱가포르 호텔'}).ko:'우리 집';
const stayColor=i=>i===0||i===9?'#5B6170':i<6?(S.ord?ROOM[roomOf(i)].c:'#D9480F'):'#5F3DC4';

/* 싱가포르 볼 곳: 이름, 시간, 값, 갈래 (singapore.json see 순서) */
const SEE=[['가든 랩소디 쇼','19:45, 20:45','무료','밤'],['가든스 돔','09:00~21:00','S$46','실내'],['스펙트라 분수 쇼','20:00, 21:00','무료','밤'],['세라비 루프톱 바','16:00~01:00','S$38부터','밤'],['나이트 사파리','19:00~24:00','S$58','밤'],['센토사 케이블카','08:45~22:00','S$35','낮'],['리버 크루즈','11:00~22:00','US$22쯤','밤'],['주얼 창이 폭포','10:00~22:00','무료','실내'],['보태닉 가든','05:00~24:00','무료','낮'],['버드 파라다이스','09:00~18:00','S$49','낮'],['리버 원더스','10:00~19:00','S$45','낮'],['불아사','09:00~17:00','무료','실내'],['술탄 모스크','10~12시, 14~16시','무료','실내'],['하지 레인','12:00~22:00','무료','낮'],['리틀인디아 사원','05:30~21:00','무료','실내'],['내셔널 갤러리','10:00~19:00','S$20부터','실내'],['팀랩 퓨처 월드','09:00~18:00','S$35','실내'],['마리나 전망대','09:30~22:00','S$35부터','낮'],['머라이언 파크','24시간','무료','낮'],['센토사 해변','언제든','S$4','낮'],['카통 산책','언제든','무료','낮'],['페라나칸 뮤지엄','10:00~19:00','S$18','실내']];

/* 할 일 */
const dt=(y,m,d)=>new Date(y,m-1,d);
const TASK=[
 ['alt','방 순서 정하기',dt(2026,12,15),'정하면 팜투어에 알리기','#rooms'],
 ['out','출국 항공권 결제',dt(2026,12,1),'10/11 11:05, SQ611','#flights'],
 ['ret','귀국 항공권 결제',dt(2026,12,1),'10/17 말레, 10/20 싱가포르','#flights'],
 ['mail','리조트 확인 메일',dt(2027,2,1),'허니문 증빙, 빌라 위치'],
 ['n1','첫날 밤 숙소 예약',dt(2027,4,1),'공항 픽업이 되는 곳','#night'],
 ['sg','싱가포르 호텔 예약',dt(2027,4,1),'늦은 체크인 알리기','#hotel'],
 ['pass','여권 유효기간 확인',dt(2027,7,5),'2028년 4월 18일 뒤까지'],
 ['pay','리조트 잔금 내기',dt(2027,8,12),'8월 27일까지'],
 ['ins','여행자 보험 들기',dt(2027,9,5),'두 사람 모두'],
 ['cert','영문 혼인증명서 준비',dt(2027,9,5),'허니문 특전에 필요'],
 ['cash','달러와 eSIM 준비',dt(2027,9,27),'팁 1, 5, 10달러'],
 ['doc','확정 안내문 받기',dt(2027,10,1),'10월 4일까지'],
 ['imuga','몰디브 입국 신고',dt(2027,10,8),'도착 96시간 전부터, 무료'],
 ['kg','짐 무게 재기',dt(2027,10,10),'위탁 20kg, 기내 5kg','#bag'],
 ['sgac','싱가포르 입국 신고',dt(2027,10,15),'10월 17일까지, MyICA 앱']];
const WHO=['담당','신랑','신부','같이'];
const ddl=d=>{const n=until(d);return n<0?['지금',1]:n===0?['오늘',1]:n<=14?[`${n}일`,1]:[`${d.getFullYear()===now().getFullYear()?'':String(d.getFullYear()).slice(2)+'. '}${d.getMonth()+1}/${d.getDate()}`,0]};
const ASK=['방을 옮길 때 짐도 옮겨 주나요?','그린택스 1인 1박 $12가 견적에 들어 있나요?','특전 투어에 글라스바텀 보트가 정말 있나요?','인빌라 다이닝도 올인클루시브에 들어가나요?','10월 12일부터 17일까지 투어 시간표를 미리 받을 수 있나요?','사진 촬영 15분에 사진 파일 값도 들어 있나요?','스파 가격에 세금과 봉사료가 들어 있나요?','허니문 특전 증빙은 언제 발급한 서류여야 하나요?'];

/* 돈: 비치 2 + 슬라이드 2 + 워터 1 계약 1인 $4,028 (12/24 사용자 확인) */
const RESORT=C.alt.pp_usd*2;
const ourOut=()=>(S.cls==='b'?F.biz:F.eco).find(x=>x.dep==='11:05'&&x.air.startsWith('싱가포르'));
const outP=()=>{const f=ourOut();return f.base||f.price},retP=()=>F.ret[0].price;
/* 좌석 옵션: 싱가포르항공 공식 요금표 (1인 1구간, USD) */
const SEATO=[['','안 함',0],['std','일반석 지정',15],['fwd','앞쪽 좌석',25],['xl','다리 넓은 자리',60]],SEATO2=SEATO.concat([['pe','프리미엄 이코노미 좌석',60],['pexl','프리미엄 이코노미 다리 넓은 자리',90]]);
const SEGS=[['o1','인천 → 싱가포르','10/11',SEATO],['o2','싱가포르 → 말레','10/11',SEATO2],['r1','말레 → 싱가포르','10/17',SEATO],['r2','싱가포르 → 인천','10/20',SEATO]];
const segOn=g=>!(S.cls==='b'&&g[0][0]==='o');
const seatUSD=()=>SEGS.reduce((a,g)=>{if(!segOn(g))return a;const o=g[3].find(x=>x[0]===(S.seat[g[0]]||''));return a+(o?o[2]:0)*2},0);
const airTotal=()=>(outP()+retP())*2+seatUSD()*FX.USD;
const series=()=>F.hist.map(h=>{const o=S.cls==='b'?h.ob:h.oyb;return {d:h.d,v:o&&h.ret?(o+h.ret)*2:0}}).filter(x=>x.v);
function money(){
 const n1=pick(D.night1,S.night),n1p=n1?n1.rooms[0].krw:Math.min(...D.night1.map(h=>h.rooms[0].krw)),sg=pick(D.sgh,S.sg),sgp=(sg||D.sgh[0]).rooms[0].night*3,px=paidUSD(),p=px.reduce((a,x)=>a+x[1],0);
 return [
  {k:'resort',n:'메이야푸시 5박',v:RESORT*FX.USD,s:`$${RESORT.toLocaleString()}, 수상비행기 포함`,st:'계약',c:'#D9480F'},
  {k:'air',n:'항공권 두 사람',v:airTotal(),s:`갈 때 ${S.cls==='b'?'비즈니스':'이코노미'}, 올 때 이코노미${seatUSD()?`, 좌석 $${seatUSD()}`:''}`,st:S.done.out&&S.done.ret?'결제':'오늘 값',c:'#2F5BD8',h:'#flights'},
  {k:'sg',n:'싱가포르 3박',v:sgp,s:sg?sg.ko:'가장 싼 호텔 기준',st:sg?(S.done.sg?'예약':'고름'):'예상',c:'#5F3DC4',h:'#hotel'},
  {k:'n1',n:'첫날 밤 1박',v:n1p,s:n1?n1.ko:'가장 싼 숙소 기준',st:n1?(S.done.n1?'예약':'고름'):'예상',c:'#5B6170',h:'#night'},
  ...(p?[{k:'px',n:'리조트 추가 요금',v:p*FX.USD,s:px.map(x=>`${x[0]} $${x[1]}`).join(', '),st:'추가',c:'#C2255C',h:'#plan'}]:[]),
  ...[['food','싱가포르 식비와 입장료','#E8890C'],['shop','쇼핑과 선물','#B8336A'],['etc','보험, eSIM, 팁','#8A93A6']].map(x=>({k:x[0],n:x[1],v:+(S.extra[x[0]]||0)*1e4,inp:1,c:x[2]}))]}

const PACK={
 '서류와 돈':['여권 두 개','영문 혼인관계증명서','리조트 확인서 출력','싱가포르행 전자항공권','달러 소액권','해외 결제 카드 두 장'],
 '바다':['수영복 두 벌씩','래시가드','스노클 마스크','아쿠아슈즈','방수 폰케이스','선크림 넉넉히'],
 '저녁 식사':['긴바지(드레스코드)','셔츠와 원피스','단정한 샌들'],
 '전자제품':['멀티어댑터(D, G타입)','보조배터리는 기내에','충전기'],
 '약과 생활':['멀미약','지사제와 진통제','벌레 기피제','접이식 우산'],
 '가져가면 안 돼요':['술과 돼지고기','전자담배']};


/* 식당 9곳: 계약 자료와 후기를 짧게 (final.json rest) */
const FOOD=[
 {h:['아침 07:00~10:00','점심 12:30~14:30','저녁 18:30~21:00'],m:['아침: 뷔페, 즉석 요리, 화덕 피자','점심, 저녁: 뷔페, 테마 코너, 바비큐','테마는 요일마다 바뀌어요'],g:['매번 구성이 달라 안 질려요','해산물과 디저트가 다양해요']},
 {h:['점심, 저녁 코스'],m:['똠얌꿍, 락사, 쏨땀, 칠리 갈릭 새우','팟타이, 그린커리, 쿵파오 치킨, 농어찜','망고 찹쌀밥, 말차 브라우니'],p:['스시 $26, 연어 $49','와규 $130, 랍스터 1kg $170'],g:['물가 자리에서 상어가 보여요','쌀국수를 추천해요']},
 {h:['점심, 저녁 코스'],m:['부라티나, 후무스, 참치 타르타르','농어, 트러플 리조또, 라구 파스타','바스크 치즈케이크, 티라미수'],p:['양고기 $49, 와규 $130','랍스터 1kg $170'],g:['바다 위 자리에서 거북이가 보여요']},
 {h:['식사 14:30~16:00','음료 10:00~23:00'],m:['와규 버거, 피시앤칩스, 샌드위치','화덕 피자 4종, 샐러드, 월남쌈'],g:['매일 공연과 DJ가 있어요']},
 {h:['타파스 16:00~18:00','음료 10:00~23:00'],m:['감바스, 칼라마리, 트러플 크로켓','참치 타타키, 새우 튀김, 감자튀김'],g:['타파스와 칵테일이 제일 좋았대요','2층 수영장이 노을 명소예요']},
 {h:['24시간'],m:['낮, 저녁: 샌드위치, 포케볼, 랩','16:00~18:00: 애프터눈 티','새벽: 야식과 간단한 아침'],p:['생코코넛 $8, 레드불 $10'],g:['커피와 간식 먹기 편해요']},
 {h:['저녁 7코스 $299','점심 5코스 $199','아침 $190'],m:['저녁: 버터 랍스터나 와규','점심: 안심이나 미소 농어','바닷속 6m, 12석'],g:['창밖으로 상어와 가오리가 지나가요','저녁에 큰 너스 상어가 자주 보여요'],b:['메인은 맛있고 나머지는 보통이에요','식전 와인과 생수는 따로 내요']},
 {h:['저녁 19:00~22:00'],m:['미소국, 스시 모둠','채끝이나 타이거새우, 농어','사케 한 잔 포함'],p:['랍스터나 와규 추가 $80'],g:['셰프 퍼포먼스가 재밌어요'],b:['다른 손님과 철판을 같이 써요']},
 {h:['시간은 확인 필요'],m:['소믈리에 시음과 타파스','와인 200종'],g:['와인 취향 찾기 좋아요']}];

if(FIRST){fill();S.sug=1}
