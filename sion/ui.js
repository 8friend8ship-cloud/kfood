'use strict';
const app=document.getElementById('app'), icons={logo:'M2 11h20q-1 10-10 10T2 11M7 21h10M8 8c-3-3 2-3 0-6M13 8c-3-3 2-3 0-6M18 8c-3-3 2-3 0-5',home:'M3 10l9-7 9 7v11h-6v-7H9v7H3z',fridge:'M5 3h14v18H5zM5 10h14M9 6v1M9 13v3',save:'M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5Z',list:'M4 6h2m4 0h10M4 12h2m4 0h10M4 18h2m4 0h10',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',back:'M14 5l-7 7 7 7',go:'M9 5l7 7-7 7',plus:'M4 12h16M12 4v16'};
const icon=k=>' <svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg> ';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const st={fav:[],pan:[],cart:[],resume:null};try{Object.assign(st,JSON.parse(localStorage.getItem('sion-meals-1')||'{}'))}catch{}
let timeout;function say(t){let el=document.querySelector('#toast');el.textContent=t;clearTimeout(timeout);timeout=setTimeout(()=>el.textContent='',2100)}
function save(){try{localStorage.setItem('sion-meals-1',JSON.stringify(st))}catch{say('이 기기에서 저장할 수 없어요')}}
const D=Array.isArray(window.DATA)?DATA.filter(d=>d.title?.trim()&&d.ing&&d.steps?.length):[];
const plated=new Set('2967 3364 2952 2987 3219 3067 3058 3064 3065 2958 3071 2991 3181 2954 2994 3082 3000 2989 2999 2978 3077 3225 3060 3579 2977 3088 275 3094 705 481 3577 2975 362 3090'.split(' '));
for(const d of D)if(plated.has(d.id)){d.prep=d.hero;d.hero='plated/'+d.id+'.webp'}
const extras=[
['김치볶음밥','김치 80g, 밥 200g, 계란 1개, 식용유 2작은술','김치를 잘게 썰고 팬에 기름 절반을 둘러 중불에서 볶아요.|밥을 넣고 덩어리를 풀면서 골고루 따뜻해질 때까지 볶아요.|남은 기름으로 계란을 속까지 익혀 밥 위에 얹어요.'],
['간장계란밥','밥 200g, 계란 1개, 간장 1작은술, 참기름 1작은술','계란을 냄비에 담고 잠길 만큼 물을 부어요.|완숙으로 삶아 식힌 뒤 껍질을 벗기고 으깨요.|따뜻한 밥에 계란을 올리고 간장과 참기름을 나눠 넣으며 비벼요.'],
['담백한 두부구이','두부 150g','단단한 두부를 두께 1cm로 썰어요.|키친타월로 물기를 가볍게 눌러 빼요.|코팅 팬에 두부를 올려 중약불로 앞뒤가 노릇해질 때까지 구워요.'],
['돼지고기 양파볶음','돼지고기 150g, 양파 80g, 대파 20g, 간장 2작은술, 식용유 1작은술','양파는 채 썰고 대파는 어슷 썰어요. 얇은 돼지고기는 별도 도마에서 잘라요.|기름을 두른 팬에 고기를 펼쳐 속까지 충분히 익혀요.|양파와 대파를 넣고 간장을 가장자리에 둘러 양파가 부드러워질 때까지 볶아요.']
].map(([title,ing,s],i)=>({title,ing,id:'q'+i,steps:s.split('|'),cat:'간편 조합',method:'1인분',quick:true}));
const all=[...D,...extras],find=id=>all.find(d=>d.id===id);
const norm=s=>s.toLowerCase().replace(/\s+/g,'').replace(/달걀|계란/g,'계란').replace(/쇠고기|소불고기|우육/g,'소고기').replace(/돼지목살|삼겹살|돈육/g,'돼지고기').replace(/묵은지|신김치/g,'김치').replace(/쌀밥|찬밥/g,'밥').replace(/야채/g,'채소').replace(/고춧가루/g,'고추가루');
const common='김치 밥 계란 두부 대파 양파 감자 돼지고기 소고기 닭고기 당근 양배추 애호박 콩나물 오징어 고등어 간장 된장 참기름 식용유'.split(' ');
const dict=[...new Set([...common,...'고추장 설탕 소금 후추 마늘 청양고추 고추가루 통깨 식초 맛술 밀가루 부침가루 새우 가지 팽이버섯 표고버섯 느타리버섯 숙주 시금치 미역 부추 바지락 쪽파 배추 오이 토마토 브로콜리 단호박 우엉 황태 닭가슴살 닭다리살 들깨가루 다시마 멸치 버터 파프리카 콩나물 굴소스 꿀 우유 올리브오일 생강 어묵'.split(' ')])].sort((a,b)=>b.length-a.length);
function match(d){const s=norm(d.ing),has=st.pan.filter(k=>k==='배추'?s.replaceAll('양배추','').includes('배추'):k==='파'?/대파|쪽파|실파/.test(s):s.includes(k)),miss=[];let rest=s;
for(const k of dict){if(rest.includes(k)){rest=rest.replaceAll(k,'');if(!st.pan.some(p=>k===p||k.includes(p)&&p.length>1&&!['배추','마늘','고추'].includes(p)))miss.push(k)}}
return {d,has,miss,score:has.length*8+has.filter(k=>norm(d.title).includes(k)).length*2-miss.length*.45}}
function ranked(){return all.map(match).filter(m=>m.has.length).sort((a,b)=>b.score-a.score)}
const btn=(c,t,cls='',label='')=>`<button type="button" class="${cls}" data-c="${esc(c)}" ${label?'aria-label="'+esc(label)+'"':''}>${t}</button>`;
const img=(f,t,l='lazy')=>`<img src="${window.PHOTOS?.[f]||esc(f)}" alt="${esc(t)}" loading="${l}" onerror="this.className='bad';this.parentElement.insertAdjacentText('beforeend','사진을 불러올 수 없어요')">`;
const bar=(t,r='')=>'<div class="bar"><h2>'+esc(t)+'</h2>'+r+'</div>';
const empty=t=>'<div class="empty">'+t+btn('home','집밥 둘러보기','btn light')+'</div>';
const hint=t=>'<p class="hint">'+esc(t)+'</p>';
const byId=id=>find(id)?.title||'';
const heart=d=>btn('fav:'+d.id,icon('save'),'heart '+(st.fav.includes(d.id)?'active':''),d.title+(st.fav.includes(d.id)?' 저장 해제':' 저장'));
const tile=d=>`<div class="tile">${btn('open:'+d.id,'<span class="thumb">'+img(d.hero,d.title)+'</span><b>'+esc(d.title)+'</b><small>'+esc(d.cat)+' · '+d.steps.length+'단계</small>','full')}${heart(d)}</div>`;
const grid=ds=>'<div class="grid">'+ds.map(tile).join('')+'</div>';
let view='home',q='',cat='전체',limit=12,scale=1,pos=0,current,previous='home',scrollY0=0;
function nav(){return '<nav>'+[['home','홈'],['fridge','냉장고'],['save','저장한 요리'],['list','장보기']].map(([k,t])=>btn(k,icon(k)+t,k===view?'sel':'')).join('')+'</nav>'}
const header=t=>'<header>'+(t?btn('back',icon('back'),'x','돌아가기')+'<b>'+esc(t)+'</b>'+btn('fav:'+current.id,icon('save'),'x '+(st.fav.includes(current.id)?'active':''),'저장 전환'):'<strong>'+icon('logo')+'시온집밥</strong><span class="beta">집밥 연구실</span>')+'</header>';
const entry=(v,p)=>`<form class="search">${icon('search')}<input aria-label="${p}" autocomplete="off" maxlength="90" value="${esc(v)}" placeholder="${p}"><button>${view==='fridge'?'추가':'검색'}</button></form>`;
function trips(){const t=(window.TRIP||[]).filter(i=>find(i.link));if(!t.length)return '';return bar('서울 맛집에서 얻은 집밥 아이디어')+hint('시온 여행앱의 AI 연출 사진이에요. 누르면 비슷한 집밥 레시피가 열려요. 식당의 실제 메뉴와는 다를 수 있어요.')+'<div class="scroll">'+t.map(i=>btn('open:'+i.link,'<span class="thumb">'+img('trip/'+i.file,i.name+' AI 연출')+'</span><small>'+esc(i.name)+' · AI 연출</small><b>'+esc(byId(i.link))+' ›</b>','trip')).join('')+'</div>'}
function home(){
const keep=st.resume&&find(st.resume.id),cats=['전체',...new Set(D.map(d=>d.cat))];
let r=(cat==='신규'?D.slice(100).reverse():D).filter(d=>(cat==='전체'||cat==='신규'||cat===d.cat)&&q.split(/[,，\s]+/).every(w=>norm(d.title+' '+d.ing+' '+d.method).includes(translateWord(w))));
const simple=q&&cat==='전체'?all.filter(d=>d.quick).filter(d=>q.split(/[,，\s]+/).every(w=>norm(d.title+' '+d.ing).includes(translateWord(w)))):[];
const show=cat==='전체'&&!q,hero=r[0];if(show)r=r.slice(0,100);
return header()+entry(q,'요리 이름이나 재료로 찾기')+'<div class="scroll">'+cats.map((k,i)=>btn('cat:'+i,esc(k),'pill '+(k===cat?'on':''))).join('')+'</div>'+
(keep?btn('continue','이어 만들기 · '+esc(keep.title)+' '+(st.resume.pos+1)+'단계 ›','btn light full'):'')+
(show&&hero?btn('open:'+hero.id,img(hero.hero,hero.title,'eager')+'<div><em>오늘의 집밥</em><b>'+esc(hero.title)+'</b><span>'+esc(hero.method)+' · 사진으로 보는 '+hero.steps.length+'단계</span>'+icon('go')+'</div>','hero')+btn('fridge','<span><b>냉장고에 뭐가 있나요?</b><br><small>가진 재료로 만들 수 있는 요리 찾기</small></span>'+icon('go'),'bar spot full'):'')+
(show&&D.length>100?bar('새로 들어온 집밥','<small>최근 등록</small>')+grid(D.slice(100).reverse().slice(0,2))+(D.length>102?btn('new','신규 레시피 전체 보기','btn light full'):''):'')+bar(show?'우리집 밥상 '+Math.min(100,D.length)+'선':(q?'“'+q+'”':cat)+' · '+(r.length+simple.length)+'개',q?btn('home','검색 지우기','sub'):'')+
simple.map(d=>btn('open:'+d.id,'<b>'+esc(d.title)+'</b> · 1인분 간편 조합<br><small>'+esc(d.ing)+'</small>','spot full')).join('')+(r.length?grid(r.slice(show?1:0,limit+(show?1:0))):simple.length?'':empty('일치하는 요리가 없어요. 재료 한 가지로 찾아보세요.'))+
(show?trips():'')+(r.length>limit+(show?1:0)?btn('more','요리 더 보기 '+icon('plus'),'btn light full'):'')+
'<footer>레시피·조리 사진 제공처  식품의약품안전처 식품안전나라<br>여행 사진  시온 여행앱 · AI 연출</footer>'}
function fridge(){const results=ranked();return header()+'<h1>우리 집 냉장고</h1>'+hint('있는 재료를 고르거나 쉼표로 나눠 입력하세요.')+entry('','예) 김치, 밥, 달걀')+'<div class="wrap">'+[...new Set([...st.pan,...common])].map((k,i)=>btn('pan:'+i,esc(k)+(st.pan.includes(k)?' ×':''),'pill '+(st.pan.includes(k)?'on':''))).join('')+'</div>'+bar('재료로 추천받기',btn('reset','초기화','sub'))+(st.pan.length?hint('겹치는 재료와 더 필요한 재료 수로 정렬해요. 조미료와 수량은 상세 재료표에서 확인하세요.')+(results.length?results.slice(0,12).map(({d,has,miss})=>btn('open:'+d.id,'<b>'+esc(d.title)+'</b> · '+esc(d.cat)+'<div class="small">있는 재료  '+esc(has.join(', '))+'</div><div class="small">추가 확인  '+esc(miss.join(', ')||'상세 재료와 분량 확인')+'</div>','spot full')).join(''):empty('이 재료가 들어간 요리를 찾지 못했어요.')):hint('선택한 재료와 저장한 요리는 이 기기에만 남아요.'))}
function measure(s,n){return n===1?s:s.replace(/(\d+(?:\.\d+)?(?:\/\d+)?)\s*(kg|g|ml|㎖|㎏|㎎|큰술|작은술|개|모|줄기|마리|컵|조각|장|쪽|알|뿌리|줌|스푼|꼬집|T|t|L|리터)/gi,(_,v,u)=>{let [a,b=1]=v.split('/');return b==0?_:Number((a/b*n).toFixed(3))+u})}
function detail(){const d=current,m=match(d);return header('레시피')+(d.hero?img(d.hero,d.title,'eager').replace('<img','<img class="cover"'):'')+'<h1>'+esc(d.title)+'</h1><p class="small">'+esc(d.cat)+' · '+esc(d.method)+' · '+d.steps.length+'단계</p>'+
(d.url?'<a class="small" rel="noopener noreferrer" target="_blank" href="'+esc(d.url)+'">식품안전나라 원문과 사진 보기 ↗</a>':hint('시온집밥 간편 조합 · 별도 제안'))+bar('재료와 분량','<small>원문 기준</small>')+(d.prep?'<details class="spot"><summary>준비할 재료 사진 보기</summary>'+img(d.prep,d.title+' 재료').replace('<img','<img class="cover"')+'</details>':'')+
'<div class="scroll">'+[.5,1,2,3].map(n=>btn('scale:'+n,n+'배','pill '+(n===scale?'on':''))).join('')+'</div>'+
(scale!==1?hint('참고용 환산입니다. 인분·범위·기타 단위는 원문과 대조하세요. 간은 조금씩 조절하세요.'):'')+
measure(d.ing,scale).split(/,\s*(?![^(]*\))|(?=[●•])/).map(v=>'<div class="ing">'+esc(v)+'</div>').join('')+
(m.miss.length?'<div class="spot">장보기 후보 · '+esc(m.miss.join(', '))+hint('냉장고와 비교한 주요 재료예요. 빠진 재료는 직접 추가하세요.')+btn('add','장보기 목록에 담기','btn light full')+'</div>':'')+
bar('만드는 법')+d.steps.map((s,i)=>'<div class="step"><span class="n">'+(i+1)+'</span><div>'+esc(s)+(d.pics?img(d.pics[i],(i+1)+'단계'):'')+'</div></div>').join('')+'<div class="sticky">'+btn('start','한 단계씩 따라 하기 '+icon('go'),'btn full')+'</div>'}
function cook(){const d=current;st.resume={id:d.id,pos,scale};save();return header(d.title)+bar((pos+1)+' / '+d.steps.length+'단계')+(d.pics?img(d.pics[pos],'조리 사진','eager').replace('<img','<img class="cover"'):'')+'<p class="cook">'+esc(d.steps[pos])+'</p><div class="actions">'+btn('prev',pos?'이전':'재료 보기','btn light')+btn('next',pos===d.steps.length-1?'요리 완료':'다음 단계','btn')+'</div><details class="spot"><summary>재료 보기 · '+scale+'배</summary>'+esc(measure(d.ing,scale))+'</details>'}
function render(y=0){let h=view==='home'?home():view==='fridge'?fridge():view==='detail'?detail():view==='cook'?cook():view==='save'?header()+bar('저장한 요리')+(st.fav.some(find)?grid(st.fav.map(find).filter(d=>d&&!d.quick))+st.fav.map(find).filter(d=>d?.quick).map(d=>btn('open:'+d.id,esc(d.title),'btn light full')).join(''):empty('하트를 눌러 다음에 만들 요리를 모아보세요.')):header()+bar('장보기 목록')+entry('','재료를 직접 추가하세요')+hint('이미 담은 재료는 눌러서 지워요.')+st.cart.map((v,i)=>btn('del:'+i,esc(v)+'　×','ing full')).join('');app.innerHTML=h+nav();window.scrollTo(0,y);if(!y&&view==='home')app.querySelector('.pill.on')?.scrollIntoView({inline:'nearest',block:'nearest'})}
app.onsubmit=e=>{e.preventDefault();const s=e.target.querySelector('input').value.trim();if(view==='home'){q=s;cat='전체';limit=12}else{const key=view==='list'?'cart':'pan';st[key]=[...new Set([...st[key],...s.split(key==='pan'?/[,，\s]+/:/[,，\n]+/).map(t=>key==='pan'?translateWord(t):t.trim()).filter(Boolean)])];save()}render()};
function toggle(a,v){let i=a.indexOf(v);if(i<0)a.unshift(v);else a.splice(i,1);save()}
app.onclick=e=>{const el=e.target.closest('[data-c]');if(!el)return;let [c,k]=el.dataset.c.split(':'),y=0;
switch(c){
case 'home':cat='전체';q='';limit=12;view=c;break;
case 'new':cat='신규';q='';limit=12;view='home';break;
case 'list':case 'fridge':case 'save':view=c;break;
case 'open':previous=view;scrollY0=scrollY;current=find(k);scale=1;view='detail';break;
case 'back':if(view==='cook')view='detail';else{view=previous;y=scrollY0}break;
case 'cat':cat=['전체',...new Set(D.map(d=>d.cat))][k];limit=12;break;
case 'more':limit+=12;y=scrollY;break;
case 'pan':toggle(st.pan,[...new Set([...st.pan,...common])][k]);y=scrollY;break;
case 'reset':st.pan=[];save();break;
case 'fav':toggle(st.fav,k);say(st.fav.includes(k)?'저장했어요':'저장을 해제했어요');y=scrollY;break;
case 'scale':scale=Number(k);y=scrollY;break;
case 'add':st.cart=[...new Set([...st.cart,...match(current).miss])];save();say('장보기 목록에 담았어요');y=scrollY;break;
case 'del':st.cart.splice(+k,1);save();y=scrollY;break;
case 'start':pos=0;view='cook';break;
case 'continue':previous='home';scrollY0=0;current=find(st.resume.id);pos=st.resume.pos;scale=st.resume.scale;view='cook';break;
case 'prev':if(pos)pos--;else view='detail';break;
case 'next':if(pos+1<current.steps.length)pos++;else{st.resume=null;save();view='home';say('한 끼 완성! 맛있게 드세요.')}break;
}render(y)};

window.COOK="AGFzbQEAAAABKAdgAX8AYAF/AX9gAABgAn9/AX1gAAF/YAd/f39/f39/AX9gAn9/AX8DDAsAAQECAwQFBgEGAQUDAQARBgkBfwFBgIDAAAsHYwwGbWVtb3J5AgAFcmVzZXQAAARyZWFkAAEDYWN0AAIEdGljawADA3BvcwAEBXNjb3JlAAUJc2NlbmVHYXBzAAYHcG9ydGlvbgAHBm1vdGlvbgAIBGZpdDQACQZzdHlsZTQACgrqEguvBAEHf0EAIABBiQZqIgE2AtyAwIAAQQBBADYC5IDAgABBAEEANgLggMCAAEEAQQA2AuiAwIAAQQBBADYC7IDAgABBAEEANgLwgMCAAEEAQQA2AvSAwIAAQQBBADYC+IDAgABBAEEANgL8gMCAAEEAQQA2AoCBwIAAQQBBADYChIHAgABBACECQQAhAwNAAkAgACACdkEBcUUNACADQd8ASg0AIANB3wAgA2siBEEFIARBBUkbIgRqQQFqIQUgBEEcbEEcaiEGIANBHGxBkIHAgABqIQdBACEEA0AgByAEaiIDQRhqIAI2AgAgA0EQakEANgIAIAMgAUGNzOUAbEHf5rvjA2oiAUEIdkH//wNxs0MAAAA4lEMAAIC/kkOuR+E+lDgCACADQQRqIAFBjczlAGxB3+a74wNqIgFBCHZB//8DcbNDAAAAOJRDAACAv5JD7FE4PpRD7FE4PpI4AgAgA0EIaiABQY3M5QBsQd/mu+MDaiIBQQh2Qf//A3GzQwAAADiUQwAAgL+SQ65H4T6UOAIAIANBDGogAUGNzOUAbEHf5rvjA2oiAUEIdkH//wNxs0MAAAA4lEMAAIC/kkPNzMw+lDgCACADQRRqIAFBjczlAGxB3+a74wNqIgFBCHZB//8DcbNDAAAAOJRDAACAv5JDzczMPpQ4AgAgBiAEQRxqIgRHDQALQQAgBTYChIHAgABBACABNgLcgMCAACAFIQMLIAJBAWoiAkEURw0ACwuZAQEBf0EAIQECQAJAAkACQAJAAkACQAJAAkACQCAADgkAAQIDBAUGBwgJC0EAKALogMCAAA8LQQAoAoSBwIAADwtBACgC/IDAgAAPC0EAKAL4gMCAAEHkAG0PC0EAKAL0gMCAAEHkAG0PC0EAKALwgMCAAA8LQQAoAoCBwIAADwtBACgC5IDAgAAPC0EAKALggMCAACEBCyABC54EAgN/An1BACEBAkBBACgChIHAgAAiAkEMSA0AQQAoAuiAwIAAIgNBBEYNAAJAIABBAUcNACADDQBBASEBQQBBACgC5IDAgAAiAkEBajYC5IDAgAAgAkECSA0BQQBBATYC6IDAgABBAQ8LAkACQCAAQQJHDQAgA0EBRw0AQQBBAjYC/IDAgABBAEECNgLogMCAAAwBCyADQX5xQQJHDQECQCAAQQNHDQBBACgC7IDAgAANACADQQJHDQBBAEEMNgLsgMCAAEEAQQAoAvCAwIAAQQFqNgLwgMCAAEEAQQA2AuCAwIAAQQAoAtyAwIAAIQBBkIHAgAAhAQNAIAFBDGogAUEIaioCAEMAAADAlCIEIAEqAgAiBSAFkiIFkyAAQY3M5QBsQd/mu+MDaiIAQQh2Qf//A3GzQwAAADiUQwAAgL+SkjgCACABQRRqIAQgBZIgAEGNzOUAbEHf5rvjA2oiAEEIdkH//wNxs0MAAAA4lEMAAIC/kpI4AgAgAUEQaiAAQY3M5QBsQd/mu+MDaiIAQQh2Qf//A3GzQwAAADiUQwAAgL+SQwAAwD+SOAIAIAFBHGohASACQX9qIgINAAtBACAANgLcgMCAAAwBCwJAIABBBEcNACADQQJHDQBBAEEAKAL8gMCAAEEBakEDcTYC/IDAgABBAQ8LQQAhASAAQQVHDQEgA0EDRw0BQQBBBDYC6IDAgAALQQEhAQsgAQuHBQgEfwF9AX8CfQF/An0BfwJ9AkBBACgC6IDAgAAiAEF8akF+SQ0AAkBBACgC7IDAgAAiAUEBSA0AQQAgAUF/ajYC7IDAgAALAkAgAEECRw0AQQEhAUEAQQAoAoCBwIAAQQFqNgKAgcCAAAJAQQAoAvyAwIAAIgBFDQBBAEEAKALggMCAAEEBajYC4IDAgAALAkBBACgC+IDAgAAiAkGPzgBKDQBBACACIABBBHRqIgE2AviAwIAAIAFBj84ASiEBCwJAAkAgAEEBSA0AQQAoAuCAwIAAQeAASA0AQQBBACgC9IDAgAAgAEEObGoiADYC9IDAgAAMAQtBACgC9IDAgAAhAAsCQCAAQZHOAEgNAEEAQZDOADYC9IDAgAALIAFBACgC8IDAgABBAkpxQQFHDQBBAEEDNgLogMCAAEEAQZDOADYC+IDAgABBAEEANgL8gMCAAAtBACgChIHAgAAiA0EBSA0AQZCBwIAAIQADQCAAQRBqIgEgASoCAEPhepS+kiIEOAIAIAAgACoCACAAQQxqIgUqAgAiBkMAAPBBlZIiBzgCACAAQQhqIgIgAioCACAAQRRqIggqAgAiCUMAAPBBlZIiCjgCACAAQQRqIgsgCyoCACAEQwAA8EGVkiIMOAIAAkAgByAHlCAKIAqUkiINQz0K1z5eRQ0AIAIgCkN7FG4/lCIKOAIAIAAgB0N7FG4/lCIHOAIAIAggCowiCTgCACAFIAeMIgY4AgALAkAgDCANQ+xROD6UQ4/CdT2SIgddRQ0AIAEgBEOuR2G+lDgCACALIAc4AgAgCCAJQ/YoXD+UOAIAIAUgBkP2KFw/lDgCAAsgAEEcaiEAIANBf2oiAw0ACwsLewEBfUMAAAAAIQICQCAAQQBIDQBBACgChIHAgAAgAEwNAAJAAkACQAJAIAEOAwABAgMLIABBHGxBkIHAgABqKgIADwsgAEEcbEGUgcCAAGoqAgAPCyAAQRxsQZiBwIAAaioCAA8LIABBHGxBqIHAgABqKAIAsiECCyACCy4BAX9BACEAAkBBACgC6IDAgABBBEcNAEEAKAL0gMCAAEGcf21B5ABqIQALIAALOQAgAUEBSEEBdCAAQQFIciACQQJHQQJ0ciADQQNIQQN0ciAERUEEdHIgBUVBBXRyIAZBA0hBBnRyCzIBAX9BACECAkAgAEETSw0AIAFBf2pBB0sNACAAQQJ0QYCAwIAAaigCACABbCECCyACCyMAAkACQAJAIAAOAgIBAAtBAkEDIABBAkYbDwtBASEACyAACzcAIABBnH9qQQJtQQpBAEF5IAEbIAFBAkYbakHkAGoiAUH+ACABQf4ASBsiAUHSACABQdIAShsLfwEHf0G/hD0hAUEAIQJBACEDA0AgA0ECdEHQgMCAAGooAgAhBEF4IQVBACEGA0AgACAFQQhqIgV1Qf8BcSAEIAV1Qf8BcWsiByAHbCAGaiEGIAVBEEkNAAsgAyACIAYgAUgiBRshAiAGIAEgBRshASADQQFqIgNBA0cNAAsgAgsLcQIAQYCAwAALXLQAAAA8AAAAAQAAAGQAAAAPAAAAHgAAACgAAAA8AAAAUAAAAFoAAABQAAAAUAAAADwAAAAoAAAAUAAAABQAAAAjAAAAPAAAAEEAAAAFAAAAS0dCAFNmWABWPTAAAEHcgMAACwQpAAAA";window.TV={"351-2": ["옥천함흥냉면", "경기 양평군", "비빔냉면 & 완자수육반반", "https://www.youtube.com/watch?v=b1QaEmNk4X0", null], "350-1": ["앵두나무집", "경기 성남시", "묵무침 & 묵사발 & 된장찌개", "https://www.youtube.com/watch?v=xgxr5G3FrcA", null], "349-1": ["진관사", "서울 은평구", "사찰음식", "https://www.youtube.com/watch?v=r8FzOJvo3Ts", null], "349-3": ["사랑해꽃돼지", "경기 용인시", "생삼겹살", "https://www.youtube.com/watch?v=FCuG9yW5NbI", null], "348-2": ["어라 속초생선찜 생선구이", "경기 고양시", "모둠찜", "https://www.youtube.com/watch?v=qxpDaX8-rKA&t=80s", 80], "347-1": ["해비치 게장 전문", "전남 보성군", "게장정식", "https://www.youtube.com/watch?v=SiKL939ut40", null], "344-3": ["해오름식당", "제주 제주시", "옛날통갈비 & 모둠꼬치", "https://www.youtube.com/watch?v=W6pCPxIz7-E", null], "341-1": ["진도아리랑", "서울 강동구", "진도매생이국 & 낙지호박초무침", "https://www.youtube.com/watch?v=zIptwY0m8q4", 0], "341-2": ["청와옥 본사직영학동점", "서울 강남구", "편백정식 & 영양솥밥 & 오징어숯불구이", "https://www.youtube.com/watch?v=7xT2jYkhG1c", 0], "341-3": ["조선옥", "서울 중구", "전통양념갈비 & 평양식냉면", "https://www.youtube.com/watch?v=Z60pmyMQEmM", 0], "340-2": ["다람 강동본점", "서울 강동구", "프리미엄모둠 A& 스페셜김치큰접시 & 옥상된장찌개", "https://www.youtube.com/watch?v=MQ-KR7lozKc&t=39s", 39], "340-3": ["늘복집 수서본점", "서울 강남구", "사시미다복정식", "https://www.youtube.com/watch?v=ThTnmjCyRFk&t=48s", 48], "338-2": ["오미막국수", "강원 양구군", "사과막국수 & 감자전", "https://www.youtube.com/watch?v=5PUNS5S1xlI", null], "337-3": ["강촌", "광주 서구", "쏘가리회 & 쏘가리탕", "https://www.youtube.com/watch?v=hVuWmWr0Gq4", null], "336-2": ["마산식당", "부산 부산진구", "돼지국밥 & 삼겹수육", "https://www.youtube.com/watch?v=YP-SCqkcut0", null], "334-3": ["한근집", "경기 안양시", "한우모둠 & 된장죽", "https://www.youtube.com/watch?v=qGJQt2zMOkQ", null], "333-3": ["홍천한우수라영농조합법인", "강원 홍천군", "한우구이 & 한우육개장", "https://www.youtube.com/watch?v=n8ql7tdNpSI", null], "332-1": ["우물가향목", "인천 연수구", "묵은지돼지고기짜글이찌개", "https://www.youtube.com/watch?v=0FGfo3YsPgI", null], "331-2": ["송내촌산나물밥", "경북 문경시", "발효산나물밥 & 손두부구이", "https://www.youtube.com/watch?v=SHk1y-D818M", null], "328-1": ["문발애", "경기 파주시", "직화불백한상", "https://www.youtube.com/watch?v=4p5_KqDABKw", null], "328-3": ["평양만두", "경기 파주시", "평양만두전골 & 동치미국수", "https://www.youtube.com/watch?v=KkHNMTWPZzg", null], "327-3": ["옥바우", "경남 거제시", "굴코스", "https://www.youtube.com/watch?v=BqzhberGJu4", null], "326-3": ["서귀포시축협 축산물플라자", "제주 서귀포시", "흑우", "https://www.youtube.com/watch?v=4FYpCWpzMhg", null], "325-3": ["백마가든", "제주 제주시", "말육회 & 생고기 & 특수부위구이", "https://www.youtube.com/watch?v=oqoUU94IKSI", null], "321-1": ["수원갈비스토리", "경기 수원시", "한우 양념갈비&한우곰탕", "https://www.youtube.com/watch?v=-AoMJ2eMN5s", null], "320-3": ["삼정", "강원 횡성군", "삼정한우", "https://www.youtube.com/watch?v=hZsoTvJ3B00", null], "319-2": ["정은이네칼국수", "경기 하남시", "김치고추장칼제비", "https://www.youtube.com/watch?v=wq84Ormj_e8", null], "319-3": ["털보집", "경기 하남시", "장어구이 & 섞어매운탕", "https://www.youtube.com/watch?v=G1Ek7o1hvyQ", null], "318-2": ["세유정", "경남 창녕군", "오징어볶음&동태전&양파물회", "https://www.youtube.com/watch?v=jxW-dMqC4NU", null], "318-3": ["부잣집보쌈", "경남 창녕군", "해물보쌈", "https://www.youtube.com/watch?v=r558cM4cOlM", null], "317-2": ["복성식당", "전남 진도군", "꽃게찜 & 꽃게탕", "https://www.youtube.com/watch?v=EmwsUxcVktM", null], "316-3": ["영동정육식당", "충북 영동군", "한우모둠한판", "https://www.youtube.com/watch?v=33ps1jI9gRY", null], "314-5": ["엄지네", "충남 서천군", "꽃게 & 흰다리새우 & 대합 상차림", "https://www.youtube.com/watch?v=BpYT3CLoU-I", null], "313-2": ["창원집식당", "경남 창원시", "맛보기소양수육&한우육회비빔밥", "https://www.youtube.com/watch?v=V-9VrSdGcAI", null], "313-3": ["나들이식당", "경남 창원시", "복소금구이&복불고기&복찌개", "https://www.youtube.com/watch?v=PyctUD_dW48", null], "311-1": ["콩대박", "세종", "콩서방밥상", "https://www.youtube.com/watch?v=V_ubG-gVuNA", null], "311-2": ["세종옥", "세종", "간장꽃게장정식", "https://www.youtube.com/watch?v=fK8XAUxR_xQ", null], "308-1": ["중석씨의바다", "충남 당진시", "자연산막회 & 산더미해물칼국수", "https://www.youtube.com/watch?v=UvbDL2cnqOU", null], "308-2": ["옹기종기보리밥", "충남 당진시", "보리밥정식", "https://www.youtube.com/watch?v=OagJDzIe9ds&t=55s", 55], "308-3": ["태봉면옥", "충남 당진시", "대호만자연산민물장어", "https://www.youtube.com/watch?v=mz_EFD64A-o", null], "307-1": ["제주해인물회", "강원 강릉시", "멍게비빔밥 & 모둠물회", "https://www.youtube.com/watch?v=leWrcv0ioqY", null], "306-3": ["명성호", "경기 화성시", "농어회&해물한상", "https://www.youtube.com/watch?v=Zaiunm0GzPI", null], "305-1": ["서리단", "경남 양산시", "흑임자옹심이 & 물비빔메밀면 & 들기름메밀면", "https://www.youtube.com/watch?v=L1JERoledtA", null], "305-3": ["자갈치산곰장어", "경남 양산시", "소금구이 & 양념구이", "https://www.youtube.com/watch?v=Og9q-qFO1JU", null], "304-2": ["우동선", "경기 이천시", "자루소바 & 붓카케우동", "https://www.youtube.com/watch?v=T6AFHoXvPec", null], "304-3": ["이천쌀밥집", "경기 이천시", "이천쌀밥정식 & 명인청국장", "https://www.youtube.com/watch?v=aUZVgXXBo3E", null], "303-3": ["마당있는집", "충남 금산군", "귀빈상", "https://www.youtube.com/watch?v=wRilfP6Zx90", null], "300-1": ["엄지가든", "전남 목포시", "육회가마솥집밥", "https://www.youtube.com/watch?v=QS4tNmwSSkk", null], "300-2": ["태동반점", "전남 목포시", "중깐세트", "https://www.youtube.com/watch?v=K-g-7UFCYSw", null], "299-1": ["관기정육식당", "충북 보은군", "두리찌개", "https://www.youtube.com/watch?v=cqrG9LYExlc", null], "299-2": ["구병산골가든", "충북 보은군", "자연산버섯전골", "https://www.youtube.com/watch?v=qrEFDQY2_Mc", null], "299-3": ["운영정육점", "충북 보은군", "고기 한판 & 청국장", "https://www.youtube.com/watch?v=rwSt5Ss6UTk", null], "298-2": ["할매피순대", "전북 부안군", "피순대 & 순대국밥", "https://www.youtube.com/watch?v=3fWBqW9VAMg", null], "298-3": ["군산식당", "전북 부안군", "백합정식", "https://www.youtube.com/watch?v=MCQj_axmq-o", null], "297-1": ["춘천집", "강원 춘천시", "회냉면 & 접시갈비", "https://www.youtube.com/watch?v=LRX6YmuP9X8", null], "297-2": ["춘천호 메기구이와 메기매운탕", "강원 춘천시", "캣피시바비큐와스튜 & 나물밥", "https://www.youtube.com/watch?v=XTdLKDeY-_k", null], "296-1": ["하옹", "경남 하동군", "재첩참게가리장정식", "https://www.youtube.com/watch?v=VTL3LWfE3iE", null], "293-1": ["후포시장수산", "경북 울진군", "붉은대게 판매", "https://www.youtube.com/watch?v=YvDHgTAvezs", null], "293-2": ["토박이횟집", "경북 울진군", "모둠회", "https://www.youtube.com/watch?v=UPAk8jKFTBw", null], "293-3": ["진해식당", "경북 울진군", "차돌박이연탄구이", "https://www.youtube.com/watch?v=9lZ6cx_9p7Q", null], "292-3": ["곰탕과닭계장", "경북 영주시", "갈비살 & 양념갈비살", "https://www.youtube.com/watch?v=N-Zi4AdOAsg", null], "290-3": ["강변다찌", "경남 통영시", "통영다찌", "https://www.youtube.com/watch?v=QAaCIVZgiVI", null], "289-2": ["매지리대추나무막국수", "강원 원주시", "수 육&물막국수", "https://www.youtube.com/watch?v=TsHJcaRs914", null], "288-2": ["보자기", "전남 담양군", "곰보배추우렁쌈밥정식", "https://www.youtube.com/watch?v=Ed0k7_CAcig", null], "288-3": ["장미가든", "전남 담양군", "메기찜 & 빙어튀김", "https://www.youtube.com/watch?v=SWyRLpVC5Zo", null], "287-1": ["시장팥죽", "전남 함평군", "동지팥죽", "https://www.youtube.com/watch?v=dQ1ElDowqxs", null], "287-3": ["시골집", "전남 함평군", "닭코스", "https://www.youtube.com/watch?v=yMh-fshw3b4", null], "286-1": ["바다를쌈하다", "인천 연수구", "돌판멸치쌈밥 & 멸치구이 & 멸치회무침", "https://www.youtube.com/watch?v=VA7QmthvN48", null], "286-2": ["장독집", "인천 연수구", "장육쌈 & 장국밥", "https://www.youtube.com/watch?v=r0VjXfm9Jp4", null], "285-1": ["봉래식당", "경기 남양주시", "흑돼지숯불구이 & 보리밥", "https://www.youtube.com/watch?v=0LJeeOpCD9A", null], "285-3": ["한우큰솥집", "경기 남양주시", "소머리곰탕 & 접시수육", "https://www.youtube.com/watch?v=AED5mMfV5js", null], "281-1": ["부산식당", "대전 유성구", "순댓국 & 머릿고기무침", "https://www.youtube.com/watch?v=K51eKHxE4fQ", null], "281-2": ["비래골손두부", "대전 대덕구", "모두부 & 비지전 & 두부버섯전골", "https://www.youtube.com/watch?v=e4HYIsGyD-k", null], "281-3": ["현암뚝방구이", "대전 동구", "돼지고추장구이 & 소내장우거지국밥", "https://www.youtube.com/watch?v=49NepYWrK94", null], "280-2": ["영산포등대홍어", "전남 나주시", "홍어정식", "https://www.youtube.com/watch?v=lNAwjxzEbww", null], "280-3": ["훈이네집", "전남 나주시", "병어찜", "https://www.youtube.com/watch?v=SFm4yzPcVgo", null], "276-1": ["신락원", "서울 동대문구", "신락면 & 향라두치새우 & 유산슬", "https://www.youtube.com/watch?v=0DL2n_aUess", null], "275-1": ["뉴성우정식당", "전남 신안군", "홍어회 & 홍어전 & 홍어탕", "https://www.youtube.com/watch?v=EUWdN5r3I5o", null], "271-1": ["물망초설렁탕전문업소", "전남 여수시", "설렁탕 & 모둠수육", "https://www.youtube.com/watch?v=N3uHgKHv1i0", null], "271-2": ["구백식당", "전남 여수시", "군평선이구이&아귀탕", "https://www.youtube.com/watch?v=yVf-cRJ25CA", null], "271-3": ["짱구네간장게장", "전남 여수시", "게장백반", "https://www.youtube.com/watch?v=88Mp-LBOm-4", null], "270-1": ["장터소머리국밥", "충남 예산군", "수육 & 소머리국밥", "https://www.youtube.com/watch?v=LFM_bCwQUbQ", null], "270-2": ["시골집", "충남 예산군", "새우찌개", "https://www.youtube.com/watch?v=cY075Urtx14", null], "270-3": ["광시털보신흥식당", "충남 예산군", "털보알아서", "https://www.youtube.com/watch?v=KKVzJWqAnlU", null], "269-1": ["은희네 손칼국수", "경기 시흥시", "칼국수 & 찐만두 & 오늘의 전", "https://www.youtube.com/watch?v=1Ms8tzgylsw", null], "267-1": ["정다운식당", "전남 고흥군", "자연산모듬구이", "https://www.youtube.com/watch?v=Q_t3yxji9H8", null], "267-3": ["정가식당", "전남 고흥군", "장어탕", "https://www.youtube.com/watch?v=K1stzM6qE40", null], "266-2": ["오누이식당", "충남 홍성군", "김치말이전골", "https://www.youtube.com/watch?v=Ppksm3y2L3g", null], "265-2": ["병천유황오리 본점", "서울 종로구", "오리훈제샤브샤브", "https://www.youtube.com/watch?v=uBBmPMpfsNo", null], "265-3": ["오리재", "서울 마포구", "생오리구이", "https://www.youtube.com/watch?v=LWhpBALNdgE", null], "262-1": ["제일식당", "경기 용인시", "모둠 & 순대국밥", "https://www.youtube.com/watch?v=OJSjoYbrEKg", null], "262-3": ["행복한마당", "경기 용인시", "산나물등갈비찜", "https://www.youtube.com/watch?v=VpbxrfXXKG0", null], "259-2": ["진미평양냉면", "서울 강남구", "평양냉면&제육 반", "https://www.youtube.com/watch?v=T3vhJEc-wuo", null], "259-3": ["만두랑", "경기 파주시", "콩국수", "https://www.youtube.com/watch?v=LLkAEmFcZyY", null], "258-3": ["걸구네횟집", "강원 삼척시", "모둠회", "https://www.youtube.com/watch?v=5d9O9m8YppE", null], "256-3": ["강변산들", "전남 해남군", "한우특수부위모둠&육회&생고기", "https://www.youtube.com/watch?v=BBpE7aepeGQ", null], "255-3": ["감포생아귀", "경기 수원시", "아귀수육 & 아귀찜", "https://www.youtube.com/watch?v=SwaItbobEMg", null], "254-1": ["느티나무갈비", "경기 포천시", "생갈비 & 양념갈비", "https://www.youtube.com/watch?v=tIcNSo1goZI", null], "251-2": ["평남면옥", "경기 동두천시", "냉면&돼지고기편육&돼지고기계자무침", "https://www.youtube.com/watch?v=P2NbDuvx0cw", null], "251-3": ["흙집", "경기 동두천시", "돼지갈비", "https://www.youtube.com/watch?v=EI6vnf0gHXg", null], "249-2": ["개성손만두", "경기 광명시", "찐만두 & 만둣국", "https://www.youtube.com/watch?v=l1oac_DP6_Q", null], "248-1": ["외포리꽃게집", "인천 강화군", "꽃게탕", "https://www.youtube.com/watch?v=6gGYmQGxHH0", null], "248-3": ["온돌집", "인천 강화군", "병어찜", "https://www.youtube.com/watch?v=5FPcA5Yi0j0", null], "247-2": ["다원정", "경남 밀양시", "소고기 한 상 & 육회", "https://www.youtube.com/watch?v=QO_0VbQkGKQ", null], "246-2": ["송월냉면", "서울 강동구", "열무냉면", "https://www.youtube.com/watch?v=MhNQ_BeUeoM", null], "245-1": ["영순식당", "경북 문경시", "백반 & 돼지석쇠", "https://www.youtube.com/watch?v=OsxNwf_6L0E", null], "244-1": ["두부공방", "경기 광주시", "두부보쌈 & 능이두부전골", "https://www.youtube.com/watch?v=cCxjLWtcSoA", null], "243-2": ["지리산억새집", "전북 남원시", "토종닭백숙 & 도토리묵무침", "https://www.youtube.com/watch?v=V5i5xrBZmbU", null], "243-3": ["지리산나물밥", "전북 남원시", "나물밥", "https://www.youtube.com/watch?v=viyGfHACGas", null], "242-3": ["해동횟집", "부산 기장군", "멸치세트", "https://www.youtube.com/watch?v=_xO-seC6lLg", null], "239-3": ["장수꽃게장전문점", "충남 당진시", "꽃게장 & 꽃게탕", "https://www.youtube.com/watch?v=njD9Wj-NuYs", null], "238-2": ["실비막국수", "강원 춘천시", "막국수 & 수육", "https://www.youtube.com/watch?v=mJEgCoZ_zkU", null], "236-2": ["주천묵집", "강원 영월군", "메밀묵밥 & 감자옹심이", "https://www.youtube.com/watch?v=oTQr6FPUku4", null], "234-1": ["조박사토종순대국", "서울 송파구", "순대국 & 선지국", "https://www.youtube.com/watch?v=KJngNRGMAZY", null], "234-3": ["간이횟집", "서울 송파구", "광어 & 우럭회", "https://www.youtube.com/watch?v=ZZRH1_m7TwI", null], "232-1": ["양지바위횟집", "경남 거제시", "대구탕 & 대구찜", "https://www.youtube.com/watch?v=LAQ1-XChfwc", null], "232-2": ["명화식당", "경남 거제시", "굴이모카세", "https://www.youtube.com/watch?v=34W3xZANOoI", null], "232-3": ["바다식당", "경남 거제시", "바다정식", "https://www.youtube.com/watch?v=btaRTZeiYqg", null], "231-2": ["화사랑아사도", "경기 의정부시", "소갈비아사도", "https://www.youtube.com/watch?v=1i9EmNVgqH4", 0], "230-3": ["먹골농장", "경기 양주시", "참나무장작오리구이", "https://www.youtube.com/watch?v=3fIoMVWKxXo", null], "229-1": ["옥우촌한우", "대구 달성군", "막구이 & 취나물돌솥밥 & 소찌개", "https://www.youtube.com/watch?v=42cE9X2fxT8", null], "228-3": ["모꼬지", "경기 성남시", "암퇘지생갈비 & 암퇘지마늘양념갈비", "https://www.youtube.com/watch?v=CicSnY9XMpk", null], "226-1": ["철원평야가든", "강원 철원군", "연잎밥정식", "https://www.youtube.com/watch?v=g5SHG56R3h4", null], "226-2": ["풍전면옥", "강원 철원군", "막국수", "https://www.youtube.com/watch?v=KCRFkLJHq0I", null], "226-3": ["어랑손만두국", "강원 철원군", "만두전골", "https://www.youtube.com/watch?v=m9al606-YXk", null], "225-1": ["나래밭쉼터", "강원 홍천군", "토종닭참숯구이", "https://www.youtube.com/watch?v=vMSDL4tX1os", null], "225-3": ["시골막국수", "강원 홍천군", "막국수 , 감자전 , 모두부", "https://www.youtube.com/watch?v=77aQekHh4Us", null], "224-1": ["가우도수라상", "전남 강진군", "백반정식", "https://www.youtube.com/watch?v=mK7PjxgLs0Q", null], "224-3": ["도반", "전남 강진군", "사찰음식", "https://www.youtube.com/watch?v=lPgmqaHUBwg", null], "223-1": ["영광호", "경기 남양주시", "업진 & 토시 & 안창 & 살치 & 마구리", "https://www.youtube.com/watch?v=NuTE3fYkgoU", null], "223-3": ["황주생고기", "경기 동두천시", "육사시미 & 한우불고기 - 숯불 / 전골", "https://www.youtube.com/watch?v=T5uxp55BQm8", null], "221-2": ["육일한우거지장터국밥", "경기 여주시", "소고기우거지장국밥", "https://www.youtube.com/watch?v=jHrrnsr3Msk", null], "219-3": ["참나무닭나라", "서울 성북구", "장작구이통닭 & 골벵이무침", "https://www.youtube.com/watch?v=ZEua2FFbgI4", null], "218-1": ["연산시장도토리묵", "충남 논산시", "도토리묵정식", "https://www.youtube.com/watch?v=CZJ5WD61zVE", null], "218-2": ["만나식당", "충남 논산시", "젓갈백반", "https://www.youtube.com/watch?v=uUgeYsr7NxM", null], "214-3": ["양주재래식손두부", "경기 양주시", "", "https://www.youtube.com/watch?v=2oHftiLV6jk", null], "212-1": ["전씨네막국수", "강원 인제군", "막국수", "https://www.youtube.com/watch?v=gefcO7ggwzk", null], "212-2": ["함흥냉면옥", "강원 속초시", "함흥냉면", "https://www.youtube.com/watch?v=ZCJQXOBtjJE&t=58s", 58], "210-1": ["금촌집", "인천 중구", "잡탕전골", "https://www.youtube.com/watch?v=WlZgnDIUcLM", null], "210-2": ["서해호", "인천 동구", "민어활치코스", "https://www.youtube.com/watch?v=XduV3VLqUl8", null], "210-3": ["부일안창살", "인천 부평구", "치마살육사시미 & 안창살구이", "https://www.youtube.com/watch?v=zeWxwpywotU", 0], "208-1": ["이로운밥상", "서울 서대문구", "연잎밥정식 & 부추전", "https://www.youtube.com/watch?v=U0on9EkI6BU", null], "206-2": ["지중해", "경남 거제시", "파전 & 성게비빔밥", "https://www.youtube.com/watch?v=vWAck4sVVBE", null], "204-1": ["여가", "경북 김천시", "소고기능이국", "https://www.youtube.com/watch?v=IVNq0B-a6cc", null], "204-3": ["장연선원조삼거리불고기", "경북 김천시", "소금구이 & 양념불고기", "https://www.youtube.com/watch?v=-qlS6_DUOuA", null], "202-2": ["지혜횟집", "경북 포항시", "고급모듬회 & 명품물회", "https://www.youtube.com/watch?v=QU-KRpwM9tc", null], "202-3": ["꽁치다대기추어탕", "경북 포항시", "꽁치추어탕 & 꽁치회밥", "https://www.youtube.com/watch?v=ZiJSuU9v6po", null], "198-1": ["두모리해장국", "경기 남양주시", "양선지해장국", "https://www.youtube.com/watch?v=RLpMnJsBLqM", null], "198-2": ["무등보리밥정식", "경기 남양주시", "보리밥정식", "https://www.youtube.com/watch?v=UCmMp4QodIE", null], "198-4": ["고기를사랑하는집", "경기 남양주시", "삼겹살 & 항정살 & 물냉면", "https://www.youtube.com/watch?v=EDiBBNXPxhE", null], "195-4": ["동기간", "경기 가평군", "닭볶음탕 & 감자전", "https://www.youtube.com/watch?v=y6puwROj8RE", null], "192-3": ["꼬끄더그릴", "서울 강남구", "닭모둠구이 & 모둠채소구이", "https://www.youtube.com/watch?v=XGGqWh2TOwY", null], "188-3": ["회산막국수", "강원 원주시", "흑돼지수육 & 메밀코다리막국수", "https://www.youtube.com/watch?v=ZPgOtWF1hyE", null], "187-4": ["화산한우숯불", "경북 경주시", "육회 & 갈비살소금구이 & 갈비살양념구이", "https://www.youtube.com/watch?v=dIqoDXoBCiA", null], "186-1": ["처음처럼", "강원 양구군", "매운등갈비", "https://www.youtube.com/watch?v=s7aNi5YJxMs", null], "186-4": ["전주식당", "강원 양구군", "두부구이 & 촌두부전골", "https://www.youtube.com/watch?v=rz9-jem4Gc0", null], "185-1": ["두미만두", "경기 부천시", "접시만두", "https://www.youtube.com/watch?v=fYDIHfRQcW8", null], "185-2": ["미쓰발랑코", "경기 부천시", "반반짜글이 & 스파게티", "https://www.youtube.com/watch?v=K4uO3sjgVhM", null], "184-2": ["다래옥", "경기 김포시", "녹두전 & 만두전골", "https://www.youtube.com/watch?v=RhQ0qnKv1RY", null], "183-1": ["유정식당", "경북 울진군", "물곰탕 & 문어볶음", "https://www.youtube.com/watch?v=rxja_zFLlwU", null], "181-1": ["오대감", "전남 해남군", "생고기 & 특수부위고기", "https://www.youtube.com/watch?v=6ZgmtXKCpOw", null], "181-2": ["성내식당", "전남 해남군", "샤브샤브", "https://www.youtube.com/watch?v=Gc_X2StmBJA", null], "181-3": ["국일생갈비", "대구 중구", "특생갈비 & 양념갈비", "https://www.youtube.com/watch?v=ljtaOuB3UoE", null], "180-3": ["터가든", "충남 보령시", "굴정식", "https://www.youtube.com/watch?v=mRajCyNErBc", null], "178-3": ["감꽃마을토종순대", "충남 아산시", "순대정식 & 순대국밥", "https://www.youtube.com/watch?v=EElkN8GW-b4", null], "178-4": ["신정식당", "충남 아산시", "닭수육 & 온면 & 밀냉면", "https://www.youtube.com/watch?v=edvhQrlP9G4", null], "177-3": ["순할머니손칼국수", "경남 합천군", "전통칼국수 & 부추전", "https://www.youtube.com/watch?v=svI4E7-gJZE", null], "177-4": ["약천메기탕", "경남 합천군", "새우탕 + 메기전골 세트", "https://www.youtube.com/watch?v=OpRsLpcYl3Q", null], "174-2": ["강남참게장", "전북 임실군", "참게장정식", "https://www.youtube.com/watch?v=eJ0eSKD3c4g", null], "174-4": ["오수장어", "전북 임실군", "장어구이", "https://www.youtube.com/watch?v=N4qjd5blqKg", null], "172-1": ["강변손두부", "경기 하남시", "생두부 & 하얀순두부 & 빨간순두부", "https://www.youtube.com/watch?v=hkb3Tzqo7zA", null], "172-2": ["대문집", "경기 남양주시", "한우고기말이 & 강된장볶음밥", "https://www.youtube.com/watch?v=Xz71sDm8DKE", null], "172-3": ["창모루", "경기 하남시", "해물칼제비", "https://www.youtube.com/watch?v=c86v96iWTOU", null], "171-3": ["매봉식당", "대전 대덕구", "고기품은두부전골", "https://www.youtube.com/watch?v=OzxT-J4Q1k4", null], "171-4": ["산막골가든", "대전 서구", "흑돼지구이", "https://www.youtube.com/watch?v=txnN8ijOmGs", null], "169-1": ["낙타민박", "강원 화천군", "산채비빔밥", "https://www.youtube.com/watch?v=ZfumUxjzRxM", null], "169-2": ["솥", "강원 화천군", "콩탕 & 사골손만두국", "https://www.youtube.com/watch?v=wm-UF6gBy4A", null], "169-3": ["삼호가든", "강원 화천군", "깨죽삼계탕", "https://www.youtube.com/watch?v=_yomeitE7f0", null], "169-4": ["모퉁이", "강원 화천군", "갈비수육 & 들기름젓갈비빔면", "https://www.youtube.com/watch?v=99E9nqobKAE", null], "167-3": ["한밭갈비", "경남 사천시", "돼지생갈비", "https://www.youtube.com/watch?v=6dluw5hnRyw", null], "167-4": ["비엔나실비", "경남 사천시", "실비 한 상", "https://www.youtube.com/watch?v=2JvvyJkc9DY", null], "166-1": ["왕곰탕", "충남 부여군", "양탕 & 양수육", "https://www.youtube.com/watch?v=tqK0d7nqIZ8", null], "166-2": ["큰손식당", "충남 논산시", "젓갈정식백반 & 삼겹살", "https://www.youtube.com/watch?v=znR9vxmKEao", null], "164-2": ["한샘이네", "전남 목포시", "병어회", "https://www.youtube.com/watch?v=SQu7Nc_mG18", null], "163-3": ["원두막", "경기 파주시", "닭볶음탕&파전", "https://www.youtube.com/watch?v=gMQlzRMWy6o", null], "162-1": ["원조초계탕", "경기 동두천시", "초계탕 한 상", "https://www.youtube.com/watch?v=naqACFmTskY", null], "161-2": ["수정냉면", "충남 서천군", "물냉면&회냉면", "https://www.youtube.com/watch?v=mFkK0i2iLbM", null], "161-4": ["어항생선매운탕", "충남 서천군", "꽃게찜&우럭매운탕", "https://www.youtube.com/watch?v=5-FZ1qE5_Oo", null], "160-2": ["딸부자막국수", "강원 동해시", "물막국수&회비빔막국수&수육", "https://www.youtube.com/watch?v=mCgynYRe35c", null], "160-3": ["허구한날", "강원 삼척시", "문어숙회 한 상", "https://www.youtube.com/watch?v=kfY8YqhasWs&t=20s", 20], "159-2": ["아빠가잡아온붉은대게", "강원 속초시", "대게", "https://www.youtube.com/watch?v=qfKQg523ORo", null], "159-4": ["미가", "강원 속초시", "황태구이정식", "https://www.youtube.com/watch?v=rTu6I2rI3BY", null], "159-5": ["성도횟집", "강원 양양군", "참가자미", "https://www.youtube.com/watch?v=F-bRvzUQF1Q", null], "158-4": ["솔가의집", "경기 용인시", "양념돼지갈비반상", "https://www.youtube.com/watch?v=FxP9kF0sF68", null], "156-1": ["재두식당", "경남 남해군", "멸치쌈밥 & 도토리묵", "https://www.youtube.com/watch?v=-MFsTkGoJLw", null], "154-4": ["재인식당", "경기 연천군", "율무백숙 & 장떡", "https://www.youtube.com/watch?v=qX5AJE7dnbw", null], "153-2": ["산능이본가", "강원 정선군", "곤드레밥", "https://www.youtube.com/watch?v=b-nPkuU9yDw", null], "153-5": ["낙원회관", "강원 정선군", "특수부위&일반부위", "https://www.youtube.com/watch?v=FedNuyErzA8", null], "152-1": ["만경식당", "전북 완주군", "홍어찌개백반", "https://www.youtube.com/watch?v=Ig_yNCS8H8Q", null], "150-1": ["귀연당", "충남 공주시", "곰탕", "https://www.youtube.com/watch?v=dRmMw95U6ZY", null], "149-1": ["쉐누", "경기 가평군", "라클레트&뿔레빠네&꼬꼬뱅", "https://www.youtube.com/watch?v=Q9rxw_gWUCM", null], "149-3": ["황보네주막", "경기 가평군", "두부김치&감자전&멸치국수", "https://www.youtube.com/watch?v=rBb25KtnaC0", null], "148-4": ["부두식당", "강원 고성군", "생선조림&도치알탕", "https://www.youtube.com/watch?v=nLGHdDhKvFg", null], "147-2": ["고미꽃시래", "경기 성남시", "꽃시래 2인 세트 한 상 차림", "https://www.youtube.com/watch?v=MdVWdq2GsCQ", null], "147-4": ["참향", "경기 성남시", "참향五味뼈등심&청국장찌개", "https://www.youtube.com/watch?v=5ohMVFyvpf4", null], "146-3": ["텃밭", "전남 순천시", "토종닭숯불구이반반", "https://www.youtube.com/watch?v=8DqnrEMyWjU", null], "145-2": ["내호냉면", "부산 남구", "물밀면, 양념가오리회", "https://www.youtube.com/watch?v=WUBkecmzEs8", null], "143-4": ["중앙먹거리", "전남 영광군", "병어조림", "https://www.youtube.com/watch?v=MVauz7CLx9w", null], "142-3": ["일경식당", "대구 동구", "명품순대국밥&명품왕순대", "https://www.youtube.com/watch?v=25CCfA7JfME", null], "142-4": ["진미통닭", "대구 동구", "튀김똥집&마늘똥집", "https://www.youtube.com/watch?v=HX3znrNVEkc", null], "141-2": ["김서방네닭갈비", "강원 태백시", "물닭갈비", "https://www.youtube.com/watch?v=jbUW5k2eFd4", null], "141-4": ["현대실비식당", "강원 태백시", "편육회&한우모둠&선지해장국", "https://www.youtube.com/watch?v=tn5VdNveqH4", null], "140-1": ["이화횟집", "경기 화성시", "낙지전골&산낙지회", "https://www.youtube.com/watch?v=Sg_KAtBagNE", null], "140-2": ["전주토속음식점", "경기 화성시", "모둠생선찜&양푼생대구탕", "https://www.youtube.com/watch?v=ixdnr7hb4rw", null], "140-3": ["뚝방집", "경기 화성시", "생고기&막창&어죽", "https://www.youtube.com/watch?v=txV2IfqZiuk", null], "139-1": ["걸구쟁이네", "경기 여주시", "나물밥상", "https://www.youtube.com/watch?v=UpGWuPHUicU", null], "139-3": ["마당집추어탕", "경기 여주시", "추어탕&추어튀김", "https://www.youtube.com/watch?v=nUcH48fi3rA", null], "139-4": ["포뜰오리", "경기 여주시", "포뜰정식코스&특수부위", "https://www.youtube.com/watch?v=prcqgpnh5TQ", null], "136-4": ["북청해장국", "강원 강릉시", "무늬오징어회&홍게찜&홍게탕&게볶음밥", "https://www.youtube.com/watch?v=xw3ob_I5dGc", null], "136-5": ["저팔계콧구멍", "강원 강릉시", "주먹고기&껍데기&강된장", "https://www.youtube.com/watch?v=TuyMdy8f1xI", null], "135-1": ["칸티푸르 레스토랑", "경기 안산시", "카레&난&탄두리치킨", "https://www.youtube.com/watch?v=wcYvAq4kfuI", null], "135-2": ["팔곡가든", "경기 안산시", "오리산채나물정식", "https://www.youtube.com/watch?v=x01Xrq2kq6w", null], "134-2": ["남포수산", "전남 장흥군", "굴구이&굴라면&굴떡국", "https://www.youtube.com/watch?v=JdbjLaJaM0Y", null], "134-4": ["만나숯불갈비", "전남 장흥군", "장흥삼합", "https://www.youtube.com/watch?v=0CBA5WvfA6E", null], "129-3": ["경동오징어국수", "대전 동구", "두부오징어두루치기&족발양념구이", "https://www.youtube.com/watch?v=SpqKMjjnSpE", null], "128-1": ["원풍식당", "충남 태안군", "박속밀국낙지탕", "https://www.youtube.com/watch?v=584B9CtCxf8", null], "124-1": ["안양명물 순대곱창골목", "경기 안양시", "", "https://www.youtube.com/watch?v=TKfPwVP0wPw", null], "124-2": ["호계분식", "경기 안양시", "전라도 백반", "https://www.youtube.com/watch?v=qdVbK5LL1bY", null], "123-1": ["대성식당", "충남 보령시", "전어구이&전어무침&대하구이&꽃게찜", "https://www.youtube.com/watch?v=qvkmSGYCM5U", null], "123-2": ["사천성", "충남 보령시", "라조면&라조기", "https://www.youtube.com/watch?v=4ozx-ANQ7FM", null], "123-4": ["샘물식당", "충남 보령시", "쫄복탕&복찜", "https://www.youtube.com/watch?v=jVWgzoz0ozA", null], "120-1": ["밀양시골밥상", "울산 중구", "생가자미찌개", "https://www.youtube.com/watch?v=3wmZj8z5sBI", null], "118-1": ["용흥궁 식당", "인천 강화군", "젓국갈비", "https://www.youtube.com/watch?v=-H7qIAeFJAs", null], "116-2": ["개성집", "경기 남양주시", "오이소박이냉국수&찐만두", "https://www.youtube.com/watch?v=fAuHlrRFJvY", null], "116-4": ["광천정육점식당", "경기 남양주시", "소머리수육&소고기주물럭", "https://www.youtube.com/watch?v=1uTerCKEJtU", null], "114-2": ["남경식당", "강원 고성군", "문어곱창전골, 섭국", "https://www.youtube.com/watch?v=JpeMNIqiJh4", null], "113-1": ["한라산아래첫마을", "제주 서귀포시", "제주메밀 물냉면&비비작작면", "https://www.youtube.com/watch?v=dGUf2MAOuG8", null], "113-2": ["혼차롱식개집", "제주 서귀포시", "혼차롱세트&소라적꼬지", "https://www.youtube.com/watch?v=0cFg2WvMCVk", null], "113-3": ["돈지식당", "제주 서귀포시", "자리코스", "https://www.youtube.com/watch?v=6-Po2FRHULk", null], "112-2": ["샘물매운탕", "경기 포천시", "매운탕", "https://www.youtube.com/watch?v=zvHm5mSHRTA", null], "112-3": ["사리원", "경기 포천시", "생등심구이&시래기찌개", "https://www.youtube.com/watch?v=ns3Q3AAu1C4", null], "111-2": ["동해바다 곰치국", "강원 동해시", "곰치국", "https://www.youtube.com/watch?v=EaqgKNCN8n0", null], "111-3": ["부흥횟집", "강원 동해시", "모둠회, 물회, 대구탕", "https://www.youtube.com/watch?v=yua0mEO2ZrM", null], "109-1": ["사자평명물식당", "경남 밀양시", "정식&더덕구이", "https://www.youtube.com/watch?v=J3V1Q3B3ZAU", null], "108-2": ["현대물텀벙", "인천 동구", "아귀찜&아귀탕", "https://www.youtube.com/watch?v=P22OyJn_ROY", null], "108-3": ["대성불고기", "인천 중구", "주인장 특선 한우&새우젓찌개", "https://www.youtube.com/watch?v=GN3nyWcgFm4", null], "108-4": ["신포동집", "인천 중구", "홍어회&홍어무침&홍어탕", "https://www.youtube.com/watch?v=JLDGnU3m-ZI", null], "107-1": ["호반식당", "충남 예산군", "민물새우김치전&어죽&붕어조림", "https://www.youtube.com/watch?v=txM_knzDju0", null], "107-2": ["60년전통예산장터국밥", "충남 예산군", "소머리수육&소머리국밥", "https://www.youtube.com/watch?v=YgZz06YQDUg", null], "98-3": ["두꺼비스넥", "경기 안성시", "오이김밥", "https://www.youtube.com/watch?v=0FhXmQ027HY", null], "97-1": ["모꼬지바지락 요리 전문점", "전북 고창군", "바지락 정식", "https://www.youtube.com/watch?v=QjPp2lYi8MQ", null], "97-2": ["작은항구", "전북 고창군", "장어구이&바지락 칼국수", "https://www.youtube.com/watch?v=tM2W0SRvs7A", null], "93-2": ["고려당", "전북 익산시", "찐빵&만두&소바", "https://www.youtube.com/watch?v=DjTv460aFzU", null], "91-1": ["봉정식당", "전남 여수시", "조기매운탕&용서대조림", "https://www.youtube.com/watch?v=GmTtnRF06ys", null], "86-2": ["운암콩나물국밥", "전북 전주시", "콩나물국밥&모주", "https://www.youtube.com/watch?v=IvJ2Uw-tsv8", null], "86-5": ["금암피순대", "전북 전주시", "특 순대국밥", "https://www.youtube.com/watch?v=9WVPemGEcJw", null], "85-2": ["갈매기횟집", "충남 홍성군", "굴밥&굴 물회", "https://www.youtube.com/watch?v=XjnOzXYdir4", null], "85-3": ["꽃동산횟집", "충남 홍성군", "백반&세꼬시", "https://www.youtube.com/watch?v=KkjYoCkLr0w", null], "85-4": ["깜씨네", "충남 홍성군", "갈매기살&칼국수", "https://www.youtube.com/watch?v=z3Gj94s_b2c", null], "81-1": ["임진대가집", "경기 파주시", "참게매운탕", "https://www.youtube.com/watch?v=kLfDkJsuDP0", null], "78-1": ["경주원조콩국", "경북 경주시", "콩국", "https://www.youtube.com/watch?v=B7YmaBtGAFo", null], "78-7": ["백학정", "전북 정읍시", "떡갈비백반", "https://www.youtube.com/watch?v=LJJ_CrMcBVI", null], "77-1": ["국화회관", "전북 정읍시", "우렁이쌈밥정식", "https://www.youtube.com/watch?v=QtK0d7Xebqg", null], "77-3": ["고부동학고을한우", "전북 정읍시", "한우 등심구이&사골 우거지", "https://www.youtube.com/watch?v=VPxLFhqf0n0", null], "74-4": ["산청흑돼지", "경남 진주시", "갈비수육&땡초갈비찜", "https://www.youtube.com/watch?v=WZaxxjMNtzQ", null], "73-1": ["해변회식당", "경북 영덕군", "종합물회&조개구이", "https://www.youtube.com/watch?v=u56uoxN2nlQ", null], "73-2": ["시장밥집", "경북 영덕군", "백반", "https://www.youtube.com/watch?v=rmQrcmfhl4Y", null], "72-3": ["동막골", "전북 남원시", "연탄돼지갈비", "https://www.youtube.com/watch?v=cGMRRylhzEI", null], "71-3": ["텃밭가든", "전남 영암군", "닭구이", "https://www.youtube.com/watch?v=W4QP8mNz6zI", null], "70-2": ["강민주의 들밥", "경기 이천시", "돌솥밥&보리굴비&간장게장", "https://www.youtube.com/watch?v=UNLXjLzD4dM", null], "70-3": ["돌댕이 석촌골 농가맛집", "경기 이천시", "볏섬만두전골", "https://www.youtube.com/watch?v=nrJdJtWeER8", null], "67-3": ["하얀집", "전남 나주시", "나주곰탕", "https://www.youtube.com/watch?v=QXS96B3W_R0", null], "66-2": ["샘말식당", "경기 가평군", "되비지콩탕", "https://www.youtube.com/watch?v=ECSf3qj3UjA", null], "64-1": ["군령포하모자연횟집", "경남 고성군", "하모", "https://www.youtube.com/watch?v=FEq67E0BcP0", null], "64-3": ["옥천식당", "경남 고성군", "닭국&파전", "https://www.youtube.com/watch?v=P6wOkKQEe9M", null], "63-4": ["들림횟집", "충북 충주시", "송어 비빔회&매운탕", "https://www.youtube.com/watch?v=-dT9dL0HBLM", null], "62-4": ["유등숯불돼지갈비", "전북 순창군", "숯불갈비", "https://www.youtube.com/watch?v=CvwwX_jqTl8", null], "59-3": ["대박집", "전남 완도군", "생선탕", "https://www.youtube.com/watch?v=mxIuruH15LA", null], "59-4": ["장도식당슈퍼", "전남 완도군", "낙지 한상", "https://www.youtube.com/watch?v=Pi4pm-P6Iuo", null], "59-6": ["동백식당", "전남 완도군", "장어구이", "https://www.youtube.com/watch?v=_br0VJWQ3rI", null], "58-1": ["홍쌍리 청매실 농원", "전남 광양시", "매실비빔밥&편육", "https://www.youtube.com/watch?v=8Wh7Vz7A0w4", null], "56-3": ["중국 물만두", "인천 부평구", "배추물만두&돼지위볶음&마라두부", "https://www.youtube.com/watch?v=8S5v2jDy4b0", null], "56-5": ["부암갈비", "인천 남동구", "돼지생갈비&젓갈볶음밥", "https://www.youtube.com/watch?v=bTK3TnGRb1s", null], "54-4": ["안흥식당", "충남 태안군", "아나고스키야키", "https://www.youtube.com/watch?v=ug8wxiJUyMk", null], "52-1": ["오대산 내고향", "강원 홍천군", "산채백반", "https://www.youtube.com/watch?v=2jbwJCXpxX0", null], "52-3": ["원미막국수", "강원 홍천군", "약밥닭", "https://www.youtube.com/watch?v=f0B4plJhLKg", null], "49-4": ["양지 석쇠 불고기", "경기 용인시", "석쇠 매운 오징어 구이& 석쇠 돼지 불고기", "https://www.youtube.com/watch?v=c0CrvTqRYFU", null], "46-4": ["회령 손만둣국", "경기 양평군", "만둣국&접시만두", "https://www.youtube.com/watch?v=b8iGhTf8HyY", null], "45-2": ["항구마차", "강원 강릉시", "문어숙회, 문어무침", "https://www.youtube.com/watch?v=zJKtriC-RuU", null], "42-3": ["산양식당", "경남 통영시", "통영비빔밥&소머리곰탕", "https://www.youtube.com/watch?v=XcumCEeDXeY", null], "42-5": ["통영식당", "경남 통영시", "멸치쌈밥", "https://www.youtube.com/watch?v=VcRgSGYr7Mc", null], "39-4": ["갑을식당", "경남 함양군", "곱창전골", "https://www.youtube.com/watch?v=P9AS9lSgOZk", null], "36-4": ["돈타래게장정식", "인천 부평구", "간장게장정식", "https://www.youtube.com/watch?v=HmUEDiUp4wo", null], "36-5": ["송미옥", "인천 동구", "복중탕, 복회", "https://www.youtube.com/watch?v=icnyE46Cw3M&t=39s", 39], "34-3": ["제천 시락국", "충북 제천시", "시래기국&시래기밥", "https://www.youtube.com/watch?v=ys2t5vKncs0", null], "34-4": ["시골 순두부", "충북 제천시", "산초구이, 두부찌개", "https://www.youtube.com/watch?v=Di_1SRc2jGY", null], "33-1": ["정다운식당", "전남 여수시", "물메기탕", "https://www.youtube.com/watch?v=cENe1s-2jUU", null], "33-4": ["미로횟집", "전남 여수시", "대광어회", "https://www.youtube.com/watch?v=T1ToyUQtNmg", null], "27-5": ["한우식당", "전남 구례군", "피순대, 순대국밥", "https://www.youtube.com/watch?v=UMI5vzxdRoI", null], "25-3": ["몰고랑식당", "제주 서귀포시", "몸국, 흑돼지국", "https://www.youtube.com/watch?v=fXCkI9QPLeE", null], "24-3": ["휘모리", "경남 창원시", "탱수국", "https://www.youtube.com/watch?v=tSCve2sywPY", null], "23-6": ["창신식당", "광주 서구", "돼지고기, 황실이전, 황실이짜박이", "https://www.youtube.com/watch?v=vQcihYCBUTs", null], "21-2": ["연밀", "경기 수원시", "육즙만두, 소힘줄장조림, 건두부요리", "https://www.youtube.com/watch?v=ULt0HIXTshQ", null], "18-5": ["한벽집", "전북 전주시", "민물 오모가리탕", "https://www.youtube.com/watch?v=4UKlCBmDXyU", null], "17-1": ["대원식당", "전남 순천시", "한정식", "https://www.youtube.com/watch?v=aWhiaJTTRNY", null], "17-4": ["풍미 통닭", "전남 순천시", "마늘 통닭", "https://www.youtube.com/watch?v=Yj5dIPUiudI", null], "14-5": ["형제집", "대전 중구", "연탄 불고기", "https://www.youtube.com/watch?v=lWznNWTU200", null], "13-1": ["명월집", "인천 중구", "김치찌개", "https://www.youtube.com/watch?v=3DEJI4jdbcg", null], "11-1": ["하나로 식당", "전남 신안군", "병어조림", "https://www.youtube.com/watch?v=O_PNknVAlhQ", null], "10-1": ["울릉도 호박집", "강원 삼척시", "생선 모둠찜", "https://www.youtube.com/watch?v=1GWqUWaW5_4", null], "10-3": ["한우실비구이", "강원 삼척시", "한우연탄구이", "https://www.youtube.com/watch?v=AvrFv6JpFNo", null], "9-5": ["영란횟집", "전남 목포시", "민어회 / 민어전 / 민어회무침 / 민어탕", "https://www.youtube.com/watch?v=9bsmeGq84dM", null], "8-4": ["미락식당", "전남 목포시", "꽃게비빔밥 / 통치 생선구이", "https://www.youtube.com/watch?v=1E_7nyFqEZ8", null], "5-3": ["동막호", "인천 강화군", "밴댕이회 / 참소라구이", "https://www.youtube.com/watch?v=AaQZAOFBcRw", null], "2-3": ["가야슈퍼", "충남 서산시", "쑥전", "https://www.youtube.com/watch?v=aineF1mfiEU", null]};window.ART={"351-2": ["tv-yang351b.webp", 1, 1, 0], "350-1": ["tv-region2812.webp", 6, 6, 12], "349-1": ["tv-region2812.webp", 6, 6, 15], "349-3": ["tv-region2812.webp", 6, 6, 17], "341-1": ["tv-region2812.webp", 6, 6, 3], "341-2": ["tv-region2812.webp", 6, 6, 4], "341-3": ["tv-region2812.webp", 6, 6, 5], "340-2": ["tv-region2812.webp", 6, 6, 7], "340-3": ["tv-region2812.webp", 6, 6, 8], "338-2": ["tv-region2812.webp", 6, 6, 21], "331-2": ["tv-mun331b.webp", 1, 1, 0], "327-3": ["tv-region2812.webp", 6, 6, 22], "320-3": ["tv-region2812.webp", 6, 6, 23], "318-2": ["tv-region2812.webp", 6, 6, 28], "308-1": ["tv-region2812.webp", 6, 6, 32], "308-3": ["tv-region2812.webp", 6, 6, 31], "307-1": ["tv-region2812.webp", 6, 6, 33], "304-3": ["tv-region2812.webp", 6, 6, 35], "246-2": ["tv-food246.webp", 2, 1, 0], "231-2": ["tv-u231b.webp", 1, 1, 0], "226-3": ["tv-region2812.webp", 6, 6, 24], "36-4": ["tv-region2812.webp", 6, 6, 25]};window.THUMBS={"b1QaEmNk4X0": "hqdefault", "xgxr5G3FrcA": "hqdefault", "r8FzOJvo3Ts": "hqdefault", "FCuG9yW5NbI": "hqdefault", "qxpDaX8-rKA": "hqdefault", "SiKL939ut40": "hqdefault", "W6pCPxIz7-E": "hqdefault", "zIptwY0m8q4": "hqdefault", "7xT2jYkhG1c": "hqdefault", "Z60pmyMQEmM": "hqdefault", "MQ-KR7lozKc": "hqdefault", "ThTnmjCyRFk": "hqdefault", "5PUNS5S1xlI": "hqdefault", "hVuWmWr0Gq4": "hqdefault", "YP-SCqkcut0": "hqdefault", "qGJQt2zMOkQ": "hqdefault", "n8ql7tdNpSI": "hqdefault", "0FGfo3YsPgI": "hqdefault", "SHk1y-D818M": "hqdefault", "4p5_KqDABKw": "hqdefault", "KkHNMTWPZzg": "hqdefault", "BqzhberGJu4": "hqdefault", "4FYpCWpzMhg": "hqdefault", "oqoUU94IKSI": "hqdefault", "-AoMJ2eMN5s": "hqdefault", "hZsoTvJ3B00": "hqdefault", "wq84Ormj_e8": "hqdefault", "G1Ek7o1hvyQ": "hqdefault", "jxW-dMqC4NU": "hqdefault", "r558cM4cOlM": "hqdefault", "EmwsUxcVktM": "hqdefault", "33ps1jI9gRY": "hqdefault", "BpYT3CLoU-I": "hqdefault", "V-9VrSdGcAI": "hqdefault", "PyctUD_dW48": "hqdefault", "V_ubG-gVuNA": "hqdefault", "fK8XAUxR_xQ": "hqdefault", "UvbDL2cnqOU": "hqdefault", "OagJDzIe9ds": "hqdefault", "mz_EFD64A-o": "hqdefault", "leWrcv0ioqY": "hqdefault", "Zaiunm0GzPI": "hqdefault", "L1JERoledtA": "hqdefault", "Og9q-qFO1JU": "hqdefault", "T6AFHoXvPec": "hqdefault", "aUZVgXXBo3E": "hqdefault", "wRilfP6Zx90": "hqdefault", "QS4tNmwSSkk": "hqdefault", "K-g-7UFCYSw": "hqdefault", "cqrG9LYExlc": "hqdefault", "qrEFDQY2_Mc": "hqdefault", "rwSt5Ss6UTk": "hqdefault", "3fWBqW9VAMg": "hqdefault", "MCQj_axmq-o": "hqdefault", "LRX6YmuP9X8": "hqdefault", "XTdLKDeY-_k": "hqdefault", "VTL3LWfE3iE": "hqdefault", "YvDHgTAvezs": "hqdefault", "UPAk8jKFTBw": "hqdefault", "9lZ6cx_9p7Q": "hqdefault", "N-Zi4AdOAsg": "hqdefault", "QAaCIVZgiVI": "hqdefault", "TsHJcaRs914": "hqdefault", "Ed0k7_CAcig": "hqdefault", "SWyRLpVC5Zo": "hqdefault", "dQ1ElDowqxs": "hqdefault", "yMh-fshw3b4": "hqdefault", "VA7QmthvN48": "hqdefault", "r0VjXfm9Jp4": "hqdefault", "0LJeeOpCD9A": "hqdefault", "AED5mMfV5js": "hqdefault", "K51eKHxE4fQ": "hqdefault", "e4HYIsGyD-k": "hqdefault", "49NepYWrK94": "hqdefault", "lNAwjxzEbww": "hqdefault", "SFm4yzPcVgo": "hqdefault", "0DL2n_aUess": "hqdefault", "EUWdN5r3I5o": "hqdefault", "N3uHgKHv1i0": "hqdefault", "yVf-cRJ25CA": "hqdefault", "88Mp-LBOm-4": "hqdefault", "LFM_bCwQUbQ": "hqdefault", "cY075Urtx14": "hqdefault", "KKVzJWqAnlU": "hqdefault", "1Ms8tzgylsw": "hqdefault", "Q_t3yxji9H8": "hqdefault", "-ndR0Kxd2JA": "hqdefault", "K1stzM6qE40": "hqdefault", "Ppksm3y2L3g": "hqdefault", "uBBmPMpfsNo": "hqdefault", "LWhpBALNdgE": "hqdefault", "OJSjoYbrEKg": "hqdefault", "VpbxrfXXKG0": "hqdefault", "T3vhJEc-wuo": "hqdefault", "LLkAEmFcZyY": "hqdefault", "5d9O9m8YppE": "hqdefault", "BBpE7aepeGQ": "hqdefault", "SwaItbobEMg": "hqdefault", "tIcNSo1goZI": "hqdefault", "P2NbDuvx0cw": "hqdefault", "EI6vnf0gHXg": "hqdefault", "l1oac_DP6_Q": "hqdefault", "6gGYmQGxHH0": "hqdefault", "5FPcA5Yi0j0": "hqdefault", "QO_0VbQkGKQ": "hqdefault", "MhNQ_BeUeoM": "hqdefault", "OsxNwf_6L0E": "hqdefault", "cCxjLWtcSoA": "hqdefault", "V5i5xrBZmbU": "hqdefault", "viyGfHACGas": "hqdefault", "_xO-seC6lLg": "hqdefault", "njD9Wj-NuYs": "hqdefault", "mJEgCoZ_zkU": "hqdefault", "oTQr6FPUku4": "hqdefault", "KJngNRGMAZY": "hqdefault", "ZZRH1_m7TwI": "hqdefault", "LAQ1-XChfwc": "hqdefault", "34W3xZANOoI": "hqdefault", "btaRTZeiYqg": "hqdefault", "1i9EmNVgqH4": "hqdefault", "3fIoMVWKxXo": "hqdefault", "42cE9X2fxT8": "hqdefault", "CicSnY9XMpk": "hqdefault", "g5SHG56R3h4": "hqdefault", "KCRFkLJHq0I": "hqdefault", "m9al606-YXk": "hqdefault", "vMSDL4tX1os": "hqdefault", "77aQekHh4Us": "hqdefault", "mK7PjxgLs0Q": "hqdefault", "lPgmqaHUBwg": "hqdefault", "NuTE3fYkgoU": "hqdefault", "T5uxp55BQm8": "hqdefault", "jHrrnsr3Msk": "hqdefault", "ZEua2FFbgI4": "hqdefault", "CZJ5WD61zVE": "hqdefault", "uUgeYsr7NxM": "hqdefault", "2oHftiLV6jk": "hqdefault", "gefcO7ggwzk": "hqdefault", "ZCJQXOBtjJE": "hqdefault", "WlZgnDIUcLM": "hqdefault", "XduV3VLqUl8": "hqdefault", "zeWxwpywotU": "hqdefault", "U0on9EkI6BU": "hqdefault", "vWAck4sVVBE": "hqdefault", "IVNq0B-a6cc": "hqdefault", "-qlS6_DUOuA": "hqdefault", "QU-KRpwM9tc": "hqdefault", "ZiJSuU9v6po": "hqdefault", "RLpMnJsBLqM": "hqdefault", "UCmMp4QodIE": "hqdefault", "EDiBBNXPxhE": "hqdefault", "y6puwROj8RE": "hqdefault", "XGGqWh2TOwY": "hqdefault", "ZPgOtWF1hyE": "hqdefault", "dIqoDXoBCiA": "hqdefault", "s7aNi5YJxMs": "hqdefault", "rz9-jem4Gc0": "hqdefault", "fYDIHfRQcW8": "hqdefault", "K4uO3sjgVhM": "hqdefault", "RhQ0qnKv1RY": "hqdefault", "rxja_zFLlwU": "hqdefault", "6ZgmtXKCpOw": "hqdefault", "Gc_X2StmBJA": "hqdefault", "ljtaOuB3UoE": "hqdefault", "mRajCyNErBc": "hqdefault", "EElkN8GW-b4": "hqdefault", "edvhQrlP9G4": "hqdefault", "svI4E7-gJZE": "hqdefault", "OpRsLpcYl3Q": "hqdefault", "eJ0eSKD3c4g": "hqdefault", "N4qjd5blqKg": "hqdefault", "hkb3Tzqo7zA": "hqdefault", "Xz71sDm8DKE": "hqdefault", "c86v96iWTOU": "hqdefault", "OzxT-J4Q1k4": "hqdefault", "txnN8ijOmGs": "hqdefault", "ZfumUxjzRxM": "hqdefault", "wm-UF6gBy4A": "hqdefault", "_yomeitE7f0": "hqdefault", "99E9nqobKAE": "hqdefault", "6dluw5hnRyw": "hqdefault", "2JvvyJkc9DY": "hqdefault", "tqK0d7nqIZ8": "hqdefault", "znR9vxmKEao": "hqdefault", "SQu7Nc_mG18": "hqdefault", "gMQlzRMWy6o": "hqdefault", "naqACFmTskY": "hqdefault", "mFkK0i2iLbM": "hqdefault", "5-FZ1qE5_Oo": "hqdefault", "mCgynYRe35c": "hqdefault", "kfY8YqhasWs": "hqdefault", "qfKQg523ORo": "hqdefault", "rTu6I2rI3BY": "hqdefault", "F-bRvzUQF1Q": "hqdefault", "FxP9kF0sF68": "hqdefault", "-MFsTkGoJLw": "hqdefault", "qX5AJE7dnbw": "hqdefault", "b-nPkuU9yDw": "hqdefault", "FedNuyErzA8": "hqdefault", "Ig_yNCS8H8Q": "hqdefault", "dRmMw95U6ZY": "hqdefault", "Q9rxw_gWUCM": "hqdefault", "rBb25KtnaC0": "hqdefault", "nLGHdDhKvFg": "hqdefault", "MdVWdq2GsCQ": "hqdefault", "5ohMVFyvpf4": "hqdefault", "8DqnrEMyWjU": "hqdefault", "WUBkecmzEs8": "hqdefault", "MVauz7CLx9w": "hqdefault", "25CCfA7JfME": "hqdefault", "HX3znrNVEkc": "hqdefault", "jbUW5k2eFd4": "hqdefault", "tn5VdNveqH4": "hqdefault", "Sg_KAtBagNE": "hqdefault", "ixdnr7hb4rw": "hqdefault", "txV2IfqZiuk": "hqdefault", "UpGWuPHUicU": "hqdefault", "nUcH48fi3rA": "hqdefault", "prcqgpnh5TQ": "hqdefault", "xw3ob_I5dGc": "hqdefault", "TuyMdy8f1xI": "hqdefault", "wcYvAq4kfuI": "hqdefault", "x01Xrq2kq6w": "hqdefault", "JdbjLaJaM0Y": "hqdefault", "0CBA5WvfA6E": "hqdefault", "SpqKMjjnSpE": "hqdefault", "584B9CtCxf8": "hqdefault", "TKfPwVP0wPw": "hqdefault", "qdVbK5LL1bY": "hqdefault", "qvkmSGYCM5U": "hqdefault", "4ozx-ANQ7FM": "hqdefault", "jVWgzoz0ozA": "hqdefault", "3wmZj8z5sBI": "hqdefault", "-H7qIAeFJAs": "hqdefault", "fAuHlrRFJvY": "hqdefault", "1uTerCKEJtU": "hqdefault", "JpeMNIqiJh4": "hqdefault", "dGUf2MAOuG8": "hqdefault", "0cFg2WvMCVk": "hqdefault", "6-Po2FRHULk": "hqdefault", "zvHm5mSHRTA": "hqdefault", "ns3Q3AAu1C4": "hqdefault", "EaqgKNCN8n0": "hqdefault", "yua0mEO2ZrM": "hqdefault", "J3V1Q3B3ZAU": "hqdefault", "P22OyJn_ROY": "hqdefault", "GN3nyWcgFm4": "hqdefault", "JLDGnU3m-ZI": "hqdefault", "txM_knzDju0": "hqdefault", "YgZz06YQDUg": "hqdefault", "0FhXmQ027HY": "hqdefault", "QjPp2lYi8MQ": "hqdefault", "tM2W0SRvs7A": "hqdefault", "DjTv460aFzU": "hqdefault", "GmTtnRF06ys": "hqdefault", "IvJ2Uw-tsv8": "hqdefault", "9WVPemGEcJw": "hqdefault", "XjnOzXYdir4": "hqdefault", "KkjYoCkLr0w": "hqdefault", "z3Gj94s_b2c": "hqdefault", "kLfDkJsuDP0": "hqdefault", "B7YmaBtGAFo": "hqdefault", "LJJ_CrMcBVI": "hqdefault", "QtK0d7Xebqg": "hqdefault", "VPxLFhqf0n0": "hqdefault", "WZaxxjMNtzQ": "mqdefault", "u56uoxN2nlQ": "mqdefault", "rmQrcmfhl4Y": "default", "cGMRRylhzEI": "mqdefault", "W4QP8mNz6zI": "mqdefault", "UNLXjLzD4dM": "hqdefault", "nrJdJtWeER8": "hqdefault", "QXS96B3W_R0": "hqdefault", "ECSf3qj3UjA": "hqdefault", "FEq67E0BcP0": "hqdefault", "P6wOkKQEe9M": "hqdefault", "-dT9dL0HBLM": "hqdefault", "CvwwX_jqTl8": "hqdefault", "mxIuruH15LA": "hqdefault", "Pi4pm-P6Iuo": "hqdefault", "_br0VJWQ3rI": "hqdefault", "8Wh7Vz7A0w4": "hqdefault", "8S5v2jDy4b0": "hqdefault", "bTK3TnGRb1s": "hqdefault", "ug8wxiJUyMk": "hqdefault", "2jbwJCXpxX0": "hqdefault", "f0B4plJhLKg": "hqdefault", "c0CrvTqRYFU": "hqdefault", "b8iGhTf8HyY": "hqdefault", "zJKtriC-RuU": "hqdefault", "XcumCEeDXeY": "hqdefault", "VcRgSGYr7Mc": "hqdefault", "P9AS9lSgOZk": "hqdefault", "HmUEDiUp4wo": "hqdefault", "icnyE46Cw3M": "hqdefault", "ys2t5vKncs0": "hqdefault", "Di_1SRc2jGY": "hqdefault", "cENe1s-2jUU": "hqdefault", "T1ToyUQtNmg": "hqdefault", "UMI5vzxdRoI": "hqdefault", "fXCkI9QPLeE": "hqdefault", "tSCve2sywPY": "hqdefault", "vQcihYCBUTs": "hqdefault", "ULt0HIXTshQ": "hqdefault", "4UKlCBmDXyU": "hqdefault", "aWhiaJTTRNY": "hqdefault", "Yj5dIPUiudI": "hqdefault", "lWznNWTU200": "hqdefault", "3DEJI4jdbcg": "hqdefault", "O_PNknVAlhQ": "hqdefault", "1GWqUWaW5_4": "hqdefault", "AvrFv6JpFNo": "hqdefault", "9bsmeGq84dM": "hqdefault", "1E_7nyFqEZ8": "hqdefault", "AaQZAOFBcRw": "hqdefault", "aineF1mfiEU": "hqdefault", "z0V0ZJsK8O0": "hqdefault", "ZCeUVyL3unY": "hqdefault", "N25BfiwhdnA": "hqdefault", "EZluX6OW-7k": "hqdefault", "0D92tSYyRmk": "hqdefault"};

// Sion kitchen R2
const K=new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob(window.COOK),x=>x.charCodeAt(0)))).exports;
const market={KR:['한국','쿠팡','https://www.coupang.com/np/search?q='],US:['United States','Amazon','com'],JP:['日本','Amazon','co.jp'],GB:['UK','Amazon','co.uk'],CA:['Canada','Amazon','ca'],AU:['Australia','Amazon','com.au'],SG:['Singapore','Amazon','sg'],DE:['Deutschland','Amazon','de'],FR:['France','Amazon','fr'],IT:['Italia','Amazon','it'],ES:['España','Amazon','es'],NL:['Nederland','Amazon','nl'],MX:['México','Amazon','com.mx'],BR:['Brasil','Amazon','com.br'],PL:['Polska','Amazon','pl'],SE:['Sverige','Amazon','se'],AE:['UAE','Amazon','ae']};
const terms={};for(let line of `명태|pollock|スケトウダラ
미나리|water dropwort|セリ
메밀면|soba noodles|そば麺
깻잎|perilla leaves|えごまの葉
새송이버섯|king oyster mushrooms|エリンギ
북어채|dried shredded pollock|干しタラ
가래떡|rice cake sticks|トッポギ餅
유자청|citron preserve|ゆず茶
레몬|lemon|レモン
사과|apple|りんご
아보카도|avocado|アボカド
고구마|sweet potato|さつまいも
매실액|plum syrup|梅シロップ
양상추|lettuce|レタス
새싹|sprouts|スプラウト
명란|pollock roe|明太子
찹쌀|glutinous rice|もち米
곤드레|Korean thistle|高麗あざみ
바질|basil|バジル
밥|cooked rice|ご飯
쌀|rice|米
김치|kimchi|キムチ
계란|eggs|卵
두부|tofu|豆腐
간장|soy sauce|醤油
설탕|sugar|砂糖
소금|salt|塩
고추장|gochujang|コチュジャン
된장|Korean soybean paste|韓国味噌
고추가루|gochugaru|韓国唐辛子粉
마늘|garlic|にんにく
생강|ginger|生姜
참기름|sesame oil|ごま油
식용유|cooking oil|食用油
올리브오일|olive oil|オリーブオイル
후추|pepper|こしょう
통깨|sesame seeds|いりごま
맛술|rice cooking wine|みりん
식초|vinegar|酢
부침가루|Korean pancake mix|チヂミ粉
밀가루|wheat flour|小麦粉
전분|starch|片栗粉
새우|shrimp|エビ
대파|green onion|長ねぎ
쪽파|scallion|小ねぎ
양파|onion|玉ねぎ
감자|potato|じゃがいも
돼지고기|pork|豚肉
소고기|beef|牛肉
닭고기|chicken|鶏肉
닭가슴살|chicken breast|鶏むね肉
닭다리살|chicken thigh|鶏もも肉
당근|carrot|人参
양배추|cabbage|キャベツ
애호박|Korean zucchini|ズッキーニ
콩나물|soybean sprouts|豆もやし
오징어|squid|イカ
고등어|mackerel|サバ
청양고추|Korean hot chili|青唐辛子
홍고추|red chili|赤唐辛子
청고추|green chili|青唐辛子
가지|eggplant|なす
팽이버섯|enoki mushroom|えのき
표고버섯|shiitake|しいたけ
느타리버섯|oyster mushroom|ひらたけ
숙주|mung bean sprouts|もやし
시금치|spinach|ほうれん草
미역|wakame|わかめ
부추|garlic chives|ニラ
바지락|clams|あさり
배추|napa cabbage|白菜
오이|cucumber|きゅうり
토마토|tomato|トマト
브로콜리|broccoli|ブロッコリー
단호박|kabocha squash|かぼちゃ
우엉|burdock|ごぼう
황태|dried pollock|干しタラ
들깨가루|perilla powder|えごま粉
다시마|kelp|昆布
멸치|dried anchovies|煮干し
버터|butter|バター
파프리카|bell pepper|パプリカ
굴소스|oyster sauce|オイスターソース
꿀|honey|はちみつ
우유|milk|牛乳
어묵|fish cakes|おでん
전복|abalone|あわび
오리고기|duck meat|鴨肉
갈치|cutlass fish|タチウオ
만두피|dumpling wrappers|餃子の皮
김|seaweed sheets|韓国のり
만두|dumplings|餃子
칼국수|Korean knife cut noodles|カルグクス
카레|curry powder|カレー粉
닭봉|chicken wings|手羽元
소불고기|beef bulgogi|プルコギ用牛肉
참치|tuna|ツナ
다진마늘|minced garlic|おろしにんにく
녹말가루|cornstarch|片栗粉
고추|chili peppers|唐辛子
연근|lotus root|れんこん
낙지|octopus|タコ
꽃게|blue crab|ワタリガニ
연어|salmon|サーモン
유부|fried tofu pockets|油揚げ
곤약|konjac|こんにゃく
돼지갈비|pork ribs|豚スペアリブ
당면|sweet potato noodles|春雨
빵|bread|パン
식빵|sandwich bread|食パン
딸기|strawberries|いちご
요거트|yogurt|ヨーグルト
춘장|chunjang|チュンジャン
또띠아|tortilla|トルティーヤ
무|daikon radish|大根
시래기|dried radish greens|干し大根の葉
콩|soybeans|大豆
치즈|cheese|チーズ
견과류|mixed nuts|ミックスナッツ
차돌박이|beef brisket|牛バラ薄切り
대구|cod fish|タラ
민어|croaker fish|ニベ
고사리|bracken|わらび
물|drinking water|水
소면|somyeon noodles|そうめん
들기름|perilla oil|えごま油
비름나물|amaranth greens|ヒユナ
골뱅이|canned whelk|つぶ貝
양지|beef brisket|牛バラ肉
호박|pumpkin|かぼちゃ
검은콩|black beans|黒豆
들깨|perilla seeds|えごま
파인애플|pineapple|パイナップル
양송이|button mushrooms|マッシュルーム`.split('\n')){let a=line.split('|');terms[a[0]]=a}
const items=Object.keys(terms).sort((a,b)=>b.length-a.length)
const presets=[
['연복쌈','이연복','z0V0ZJsK8O0','춘장 돼지고기 쌈','돼지고기 120g, 오이 40g, 양파 50g, 춘장 1작은술, 또띠아 2장, 식용유 1작은술','오이와 양파를 잘게 채 썰어 따로 담아요.|별도 도마에서 고기를 얇게 썰고 기름을 두른 팬에 속까지 익혀요.|양파와 춘장을 넣고 남은 수분을 볶아내세요.|따뜻한 또띠아 위에 고기와 오이를 얹어 감싸요.','돼지고기','25회'],
['다이김','김풍','ZCeUVyL3unY','구운 김 채소 덮밥','김 2장, 밥 180g, 당근 25g, 양파 40g, 간장 1작은술, 참기름 1작은술, 물 80ml','구운 김을 잘게 부숴 물에 풀어 두세요.|당근과 양파를 다져 참기름에 천천히 볶아요.|김을 넣고 끓여 걸쭉해지면 간장으로 간을 맞춰요.|따뜻한 밥 위에 한 숟가락씩 올려요.','김','2015.08.17'],
['새로 깐풍치킨','이연복','N25BfiwhdnA','대파 깐풍치킨','익힌 닭고기 150g, 대파 20g, 간장 2작은술, 식초 1작은술, 설탕 1작은술, 마늘 5g, 식용유 1작은술','완전히 익힌 닭고기를 한입 크기로 자릅니다.|간장과 식초, 설탕을 섞어 소스를 만들어요.|기름에 대파와 마늘을 볶고 닭고기를 넣어 충분히 데워요.|소스를 가장자리에 둘러 빠르게 버무립니다.','닭고기','2015.09.21'],
['갈쌈만두','이연복','EZluX6OW-7k','갈치 두부 찐만두','갈치 90g, 만두피 6장, 두부 60g, 부추 15g, 참기름 1작은술','갈치 살을 익혀 껍질과 잔가시를 꼼꼼히 제거해요.|물기를 짠 두부와 다진 부추, 생선살을 참기름에 섞어요.|만두피에 소를 나눠 담고 가장자리를 물로 붙여요.|김 오른 찜기에 간격을 두고 올려 만두피와 속이 충분히 익을 때까지 쪄요.','만두','2015.09.07'],
['풍살기','김풍','0D92tSYyRmk','딸기 요거트 토스트','식빵 1장, 딸기 60g, 요거트 30g, 꿀 1작은술','딸기를 씻어 물기를 닦고 얇게 잘라요.|팬에 식빵 양면을 노릇하게 굽고 잠깐 식혀요.|요거트를 펴 바르고 딸기와 꿀을 얹어요.','딸기','39회']
].map(([show,chef,video,title,ing,s,key,date],i)=>({id:'tv'+i,title,show,chef,video,ing,steps:s.split('|'),key,date,method:'1인 기준',cat:'방송 응용',quick:true}))
all.push(...presets)
const kit=['밥','김치','계란','두부','대파','당근','양파','새우','소고기','닭고기','돼지고기','감자','양배추','시금치','토마토','치즈','파프리카','브로콜리','오징어','버터']
const colors=['#fff6dd','#ce4932','#ffbf27','#ffefd2','#7bb960','#ff913b','#f4d6f0','#ff906b','#904b35','#f3c678','#ce8674','#e3c578','#afd279','#418645','#d73221','#ffb41a','#f77928','#287232','#fae2eb','#ffdd63']
const kitchenData='sion-kitchen-r2'
let store2={region:({ko:'KR',ja:'JP'})[navigator.language.slice(0,2)]||'US',lang:0,recipes:[],profile:{hair:2},best:0}
try{const a=JSON.parse(localStorage.getItem(kitchenData));if(a?.recipes&&Array.isArray(a.recipes)&&market[a.region])store2=a}catch{}
const persist=()=>{try{localStorage.setItem(kitchenData,JSON.stringify(store2));return true}catch{say('기기 저장 실패 · 백업을 내려받으세요');return false}}
const syncCustom=()=>{for(let n=all.length-1;n>=0;n--)if(all[n].custom)all.splice(n,1);all.push(...store2.recipes)}
syncCustom()
const L=(a,b,c)=>[a,b,c][store2.lang]||a
const action=(code,title,cls='pill')=>'<button type="button" data-r="'+esc(code)+'" class="'+cls+'">'+title+'</button>'
const anchor=(u,t,c='out')=>'<a class="'+c+'" target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+t+' ↗</a>'
const field=(id,v,max=64)=>'<input id="'+id+'" value="'+esc(v)+'" maxlength="'+max+'">'
const yt=id=>'https://www.youtube.com/watch?v='+id
const country=()=>'<label class="country">'+L('배송 국가','Ship to','配送先')+' <select id="region">'+Object.entries(market).map(([k,a])=>'<option value="'+k+'" '+(k===store2.region?'selected':'')+'>'+a[0]+'</option>').join('')+'</select></label>'
const langUI=()=>'<div class="row">'+['한국어','EN','日本語'].map((v,i)=>action('lang:'+i,v,'pill '+(store2.lang===i?'on':''))).join('')+'</div>'
const regionText=w=>Object.hasOwn(terms,w)?terms[w][store2.region==='KR'?0:store2.region==='JP'?2:1]:w
function shopping(w,k=store2.region){let [name,shop,host]=market[k],word=Object.hasOwn(terms,w)?terms[w][k==='KR'?0:k==='JP'?2:1]:w;return (k==='KR'?host:'https://www.amazon.'+host+'/s?k=')+encodeURIComponent(word)}
function extract(d){let s=norm(d.ing).replace(/삼계탕용닭|닭정육|닭다리(?!살)/g,'닭고기').replaceAll('대하','새우').replaceAll('후춧가루','후추').replaceAll('조금','');const raw=s,list=[];
 for(let word of items){if(word==='물'||word==='무'||word==='김'||word==='콩'||word==='밥')continue;if(s.includes(word)){list.push(word);s=s.replaceAll(word,' ')}}
 for(let w of ['김','무','콩','밥'])if(new RegExp('(^|[,\\s:])'+w+'[(0-9]').test(s)||s.includes(w+'(')||d.ing.match(new RegExp('(^|[, ]+)'+w+'\\s*[(0-9]')))list.push(w)
 if(/(?:쌀밥|찬밥|흰밥|잡곡밥)/.test(d.ing))list.push('밥')
 if(d.ing.includes('불고기')&&!d.ing.includes('돼지')&&!list.includes('소고기'))list.unshift('소고기')
 return [...new Set(list)].sort((a,b)=>(norm(d.title).includes(b)-norm(d.title).includes(a))||raw.indexOf(a)-raw.indexOf(b))}
let shopFor,returnShop='home',draft=null,tvQuery='',tvType=0,previewImport=null,assets={},selected=[0,1,2],gfx=null,raf=0,lastT=0,busy=false
function shopPage(){
 const other=w=>store2.region==='KR'?'https://search.shopping.naver.com/search/all?query='+encodeURIComponent(w):'https://www.google.com/search?tbm=shop&gl='+store2.region+'&q='+encodeURIComponent(regionText(w))
 const list=shopFor?extract(shopFor):[...st.cart]
 return header()+action('retshop','‹ '+L('돌아가기','Back','戻る'),'sub')+'<h1>'+esc(shopFor?.title||L('장보기','Shopping list','買い物'))+'</h1>'+country()+(store2.region==='KR'&&!window.OFFLINE?'<a class="btn light full" href="/shop5.html?app=food" rel="noopener" target="_blank">계란 · 한국 쇼핑 메모 보기 ↗</a>':'')+hint(L('AI 재료 예시 · 제휴 표시 외에는 일반 검색입니다. 실제 상품 사진, 가격과 배송은 판매처에서 확인하세요.','AI examples · only marked links are affiliated. Verify size, delivery, stock and price at the store.','AI参考画像・提携表示以外は一般検索です。価格と配送条件は購入先で確認してください。'))+(shopFor?'<details><summary>'+L('원본 재료표','Ingredients','材料')+'</summary>'+esc(measure(shopFor.ing,scale))+'</details>':'')+
 '<div class="row shopline">'+field('extraWord','')+action('query',L('추가 검색','Search','検索'),'btn light')+'</div><div id="searchLink"></div>'+
 list.map((w,i)=>'<div class="shopline row"><div><b>'+esc(w)+'</b><br><small>'+esc(w==='냉면'&&store2.region==='KR'?'메밀면 예시':regionText(w))+(st.pan.includes(w)?L(' · 보유',' · Have',' · あり'):'')+'</small></div>'+'<div>'+anchor(shopping(w),market[store2.region][1])+' '+anchor(other(w),L('대안','Alt','他'),'sub')+'</div>'+(shopFor?action('buy:'+i,st.cart.includes(w)?'✓':'+','x light'):'')+'</div>').join('')+
 (shopFor?action('takeAll',L('없는 재료 장보기 담기','Add missing ingredients','不足食材を追加'),'btn full'):'')+hint('기본 매장 외 검색어 직접 입력 가능 · 비제휴') }
function shows(d){
 const keys=['해물칼국수','닭고기','삼겹','고등어','콩국수','두부','불고기','감자전','육개장','해장국','꽃게','돼지갈비','떡갈비','칼국수','매운탕','수육','비빔밥','버섯','곰탕','콩나물','잡채','전복','새우','오징어','고추장','해물','한우','미역국','막국수','김치','만두','갈비','국수','수제비','바지락','보쌈','된장','연근','메밀','고기','삼계','낙지','배추','비빔','들깨','감자','장어','닭','쌈밥','도미','숙주','생선','우엉','오이']
 let words=keys.filter(k=>norm(d.title).includes(k)&&k!=='고기')
 return Object.entries(TV).map(([id,v])=>({id,v,word:words.find(w=>norm(v[2]).includes(w))})).filter(t=>t.word).sort((a,b)=>b.word.length-a.word.length).slice(0,3)}
function tvLink([name,where,menu,url,at],id){return '<div class="showrow"><small>백반기행 '+id.split('-')[0]+'회 · '+esc(where)+'</small><b>'+esc(name)+'</b><span>'+esc(menu)+'</span>'+anchor(url,L('식당 관련 영상','Video','動画')+(at?' · '+Math.floor(at/60)+':'+String(at%60).padStart(2,'0'):''))+'</div>'}
function videos(d){const linked=shows(d);let relevant=presets.filter(p=>p===d||extract(d).includes(p.key)||d.title.includes(p.key))
return bar(L('관련 방송','Watch','関連動画'))+(linked.length?hint('같은 재료나 메뉴를 다뤘던 식당의 방송이에요. 영상에는 다른 음식도 나올 수 있어요.'):'')+(d.video?'<p class="spot">냉장고를 부탁해 · '+d.chef+'의 '+d.show+'<br>'+anchor(yt(d.video),'JTBC 방송 원본')+'<br><small>아래는 가정용으로 다시 구성한 요리입니다.</small></p>':'')+linked.map(v=>tvLink(v.v,v.id)).join('')+relevant.filter(i=>i!==d).slice(0,2).map(i=>'<div class="spot">'+anchor(yt(i.video),'냉장고를 부탁해 · '+esc(i.show))+btn('open:'+i.id,'집밥으로 응용하기 ›','sub full')+'</div>').join('')+(!linked.length&&!relevant.length?hint('이 요리에 연결이 확인된 방송은 아직 없어요.'):'')+anchor('https://www.youtube.com/results?search_query='+encodeURIComponent(d.title+' 만드는 법'),esc(d.title)+' '+L('영상 검색','video search','動画検索'))}
function tvPage(){let list=Object.entries(TV).filter(([k,v])=>norm(k.split('-')[0]+'회 '+v.slice(0,3).join(' ')).includes(norm(tvQuery)))
return header()+'<h1>'+L('방송 보고 한 끼','TV kitchen','番組で料理')+'</h1><div class="scroll">'+['냉장고를 부탁해','백반기행 '+Object.keys(TV).length+'곳'].map((t,i)=>action('channel:'+i,t,'pill '+(tvType===i?'on':''))).join('')+'</div>'+
(tvType?'<div class="row shopline">'+field('tvQ',tvQuery)+action('tvSearch',L('검색','Search','検索'),'btn light')+'</div>'+hint('회차·지역·식당·메뉴로 검색 · 시온 여행앱 연결 자료')+anchor('https://travel.contents-os.com/','시온 여행앱 열기')+bar(list.length+'곳')+list.slice(0,tvLimit).map(([k,v])=>{let d=D.find(d=>shows(d).some(x=>x.id===k));return tvLink(v,k)+(d?btn('open:'+d.id,esc(d.title)+' 응용하기 ›','sub full'):'')}).join('')+(list.length>tvLimit?action('tvMore','더 보기','btn light full'):''):
hint('JTBC 공식 영상과 장보기·따라하기용 집밥 응용안을 함께 담았어요.')+presets.map(d=>'<article class="showrow"><small>'+d.chef+' · '+d.date+'</small><h2>'+d.show+'</h2><p>'+esc(d.title)+'</p><div class="actions">'+anchor(yt(d.video),L('방송 영상','Watch','動画'))+btn('open:'+d.id,L('따라 하기','Cook','作る'),'btn light')+'</div></article>').join(''))}
let tvLimit=12

function translateWord(w){return norm(items.find(k=>terms[k].some(s=>norm(s)===norm(w)))||w)}

const names=()=>selected.map(i=>kit[i])
const recipe=(d,id)=>({id,custom:true,quick:true,cat:'내 레시피',method:'사용자 편집',title:d.title,ing:d.ing,steps:d.steps,base:d.base||''})
function newDraft(d){
 draft=d?{...recipe(d,d.custom?d.id:''),base:d.custom?d.base:d.id,title:(d.custom?'':'나의 ')+d.title,ing:measure(d.ing,scale)}:{id:'',title:'',ing:'',steps:[]};view='edit'
}
function editPage(){return header()+bar(L('나만의 레시피','My recipe','マイレシピ'))+
 '<div class="edit"><label>'+L('요리 이름','Name','名前')+field('myname',draft.title,96)+'</label><label>'+L('재료와 분량','Ingredients & amounts','材料と分量')+'<textarea rows="4" id="mying" maxlength="3000">'+esc(draft.ing)+'</textarea></label><label>'+L('한 줄에 한 단계','One step per line','手順は一行ずつ')+'<textarea id="mysteps" rows="8" maxlength="6400">'+esc(draft.steps.join('\n'))+'</textarea></label></div>'+
 action('commit',L('기기에 저장','Save to device','端末に保存'),'btn full')+action('cancelEdit',L('취소','Cancel','キャンセル'),'sub full')}
const download=(s,name,type='application/json')=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function validRecipe(d){return d&&[d.title,d.ing].every(s=>typeof s==='string'&&s.trim())&&d.title.length<=96&&d.ing.length<=3000&&Array.isArray(d.steps)&&d.steps.length>0&&d.steps.length<=50&&d.steps.every(v=>typeof v==='string'&&v.trim())&&d.steps.join('\n').length<=6400}
function validateBackup(a){
 if(a?.format!=='SION_KITCHEN_2'||!Array.isArray(a.recipes)||a.recipes.length>500||!a.recipes.every(r=>validRecipe(r)&&/^u[0-9a-f]{8,36}$/.test(r.id)&&typeof r.base==='string'&&/^(?:[0-9]{1,7}|tv[0-9]|q[0-9])?$/.test(r.base))||new Set(a.recipes.map(r=>r.id)).size!==a.recipes.length)throw Error()
 for(let k of ['cart','fav','pan'])if(!Array.isArray(a[k])||a[k].length>1000||!a[k].every(v=>typeof v==='string'&&v.length<=160))throw Error()
 return {recipes:a.recipes.map(r=>recipe(r,r.id)),fav:a.fav,pan:a.pan,cart:a.cart,region:Object.hasOwn(market,a.region)?a.region:'KR'}
}
function settings(){return header()+bar(L('내 요리 노트','My cookbook','マイレシピ'))+langUI()+hint(L('조리 원문은 한국어입니다.','Original steps are in Korean.','調理本文は韓国語です。'))+country()+
 action('newRecipe',L('＋ 레시피 직접 쓰기','＋ Write recipe','＋ レシピ作成'),'btn full')+
 store2.recipes.map(d=>'<div class="row shopline">'+btn('open:'+d.id,esc(d.title),'sub')+action('edit:'+d.id,L('편집','Edit','編集'))+'</div>').join('')+
 bar(L('다운로드와 복원','Download & restore','保存と復元'))+
 (window.OFFLINE?hint('오프라인 파일 사용 중'): '<a href="Sion-Kitchen.html" download="Sion-Kitchen.html" class="btn light full">'+L('앱 전체 내려받기 · 오프라인 HTML','Download offline HTML app','オフライン版を保存')+'</a>')+
 hint(L('앱 파일과 내 기록은 별개예요. 파일·기기·주소를 바꿀 때 백업도 함께 옮기세요. 쇼핑과 방송은 인터넷이 필요합니다.','Move your backup separately. Shopping & videos need internet.','データは別途バックアップしてください。動画・買い物は通信が必要です。'))+
 '<div class="actions">'+action('export',L('기록 백업','Export JSON','書き出す'),'btn light')+action('import',L('복원 미리보기','Import','読込'),'btn light')+'</div>'+hint('내 레시피 · 찜 · 냉장고 · 장보기만 JSON에 저장해요. 백업은 암호화되지 않아요.')+
 (previewImport?'<div class="spot"><b>레시피 '+previewImport.recipes.length+'개 · 장보기 '+previewImport.cart.length+'개</b><p>지금 기록을 교체합니다. 먼저 백업하세요.</p>'+action('accept','기록 교체','btn')+action('drop','취소')+'</div>':'')+
 '<div id="look4"></div>'+action('game',L('주방으로 이동','Enter kitchen','キッチンへ'),'sub full')+
 '<p class="hint" id="resultNote"></p>'}
function pickFile(kind){
 const input=document.createElement('input');input.type='file';input.accept=kind==='actor'||kind==='room'?'.glb':'.json,application/json'
 input.onchange=async()=>{try{const file=input.files[0];if(!file)return
 if(kind==='actor'||kind==='room'){
 if(file.size>40*1024*1024)throw Error();const buf=await file.arrayBuffer(),v=new DataView(buf)
 if(v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2||v.getUint32(8,true)!==buf.byteLength)throw Error()
 let meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,v.getUint32(12,true))))
 if(!meta.scenes?.length||[...meta.buffers||[],...meta.images||[]].some(x=>x.uri))throw Error()
 assets[kind]=buf;render();return}
 if(file.size>6000000)throw Error();const j=JSON.parse(await file.text())
 if(kind==='fashion'){let p=j.person
 if(j.format!=='SION_CLOSET_1'||!p||![p.skin,p.shade].every(v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v))||!Number.isInteger(p.hair)||p.hair<0||p.hair>4)throw Error()
 store2.profile={skin:p.skin,shade:p.shade,hair:p.hair};persist();say('패션 아바타 설정 적용');return}
 previewImport=validateBackup(j);render(scrollY)
 }catch{say('파일을 확인하세요. 기존 기록은 유지됩니다.')}};input.click()
}
function gamePage(){
 return header()+bar(L('주방 연습실','Sion Kitchen','シオンの台所'),'<small>BEST '+store2.best+'</small>')+
 '<div class="stage"><canvas id="scene"></canvas><span id="stageBadge"></span><span id="level"></span></div><div class="line"><div id="power"></div></div><div id="guide"></div><div id="controls" class="actions"></div>'+
 '<div class="row bar">'+action('retry',L('다시 시작','Restart','リセット'),'sub')+action('fromGame',L('조합으로 레시피 쓰기','Create recipe','レシピにする'),'sub')+'</div>'+
 '<div class="wrap kit">'+kit.map((k,i)=>action('select:'+i,'<i style="background:'+colors[i]+'"></i>'+esc(terms[k][store2.lang]),'pill '+(selected.includes(i)?'on':''))).join('')+'</div>'+
 hint(L('재료 2~8개 · 좌우로 돌려보기 · 게임 점수와 시간은 실제 조리 기준이 아닙니다.','Select 2–8 ingredients. Drag to rotate. Simulation only.','食材を2～8個選択。調理時間はゲーム専用です。'))+
 '<p class="hint">연습 주방에서는 옷 색과 핏을 캐릭터에 맞춰 보여 드려요. 청담자이 체험은 준비 중입니다.</p>'
}
function refreshPlay(){
 let a=K.read(0),l=K.read(7),h=K.read(2),m=K.read(5),pct=K.read(3)
 let labels=[L('손질','Prep','下ごしらえ'),L('화구','Stove','コンロ'),L('볶기','Stir fry','炒める'),L('담기','Plate','盛り付け'),L('완성','Served','完成')]
 const step=(i,t)=>action('do:'+i,t,'btn')
 document.querySelector('#controls').innerHTML=[step(1,L('썰기','Chop','切る')+' '+l+'/3'),step(2,L('팬에 넣기','Into pan','投入')),step(3,L('뒤집기','Stir','混ぜる')+' '+m)+step(4,L('불 조절','Heat','火力')+' '+h+'/3'),step(5,labels[3]),action('fromGame',L('레시피 만들기','Write recipe','レシピ作成'),'btn')][a]
 document.querySelector('#guide').textContent=selected.length<2?L('재료를 더 골라주세요','Add more ingredients','食材を追加'):a===2?L('3번 이상 뒤집어 타지 않게 볶으세요.','Stir 3+ times to prevent burning.','3回以上混ぜましょう。'):a===4?L('완성 점수 ','Score ','スコア ')+K.score()+'/100':names().map(w=>terms[w][store2.lang]).join(' · ')
 document.querySelector('#stageBadge').textContent=labels[a];document.querySelector('#level').textContent=pct+'%'
 document.querySelector('#power').style.width=pct+'%'
}
function startPlay(){
 const c=document.querySelector('#scene')
 K.reset(selected.reduce((mask,i)=>mask|1<<i,0));refreshPlay()
 try{const p=SionLink.current();gfx=makeKitchen(c,K,p?{fit:p,skin:p.s,shade:p.d,hair:p.h}:store2.profile,colors,assets)}catch{gfx=null}
 let ctx
 if(!gfx){let copy=c.cloneNode();c.replaceWith(copy);copy.width=680;copy.height=460;ctx=copy.getContext('2d');say('호환 화면으로 실행합니다')}
 lastT=0;let old=-1
 const loop=t=>{if(view!=='game')return;if(!lastT||t-lastT>400)lastT=t;while(t-lastT>=1000/30){K.tick();lastT+=1000/30}
 let a=K.read(0);if(a!==old){old=a;refreshPlay()}
 document.querySelector('#level').textContent=K.read(3)+'% · '+L('탐 ','Burn ','焦げ ')+K.read(4)+'%'
 document.querySelector('#power').style.width=K.read(3)+'%'
 if(gfx)gfx.draw(t)
 else{ctx.fillStyle='#cf9c6c';ctx.fillRect(0,0,680,460);ctx.fillStyle=a===4?'white':'#253d37';ctx.beginPath();ctx.arc(340,230,205,0,7);ctx.fill();for(let i=0;i<K.read(1);i++){ctx.fillStyle=colors[K.pos(i,3)];ctx.fillRect(331+K.pos(i,0)*262,222+K.pos(i,2)*262-K.pos(i,1)*50,24,18)}}
 raf=requestAnimationFrame(loop)}
 loop(performance.now())
}
function leavePlay(){cancelAnimationFrame(raf);gfx?.dispose();gfx=null}


const original=render,legacy=app.onclick;
const shortcuts=()=>'<div class="short">'+[["tv",L("방송 요리","TV recipes","番組")],["game",L("요리 게임","Kitchen","料理ゲーム")],["settings",L("내 노트","Notebook","ノート")]].map(([k,t],i)=>action(k,icon(['go','logo','list'][i])+t,'shortcut')).join('')+'</div>'
function detailsButtons(){
 let out='<div class="tools">'+action('buyRecipe',L('재료 구매','Shop','材料を買う'),'btn')+action('edit:'+current.id,L(current.custom?'편집':'내 방식으로','Customize','アレンジ'),'btn light')+action('links',L('관련 영상','Videos','動画'),'btn light')+'</div>'
 return out+action('trygame',L('이 재료로 주방 게임 ›','Play with these ingredients','料理ゲームへ'),'sub full')+(current.custom?action('copy','사본 만들기','sub')+action('remove','이 레시피 삭제','sub'):'')
}
render=function(y=0){
 leavePlay()
 let custom={game:gamePage,settings,shop:shopPage,edit:editPage,tv:tvPage}
 if(Object.hasOwn(custom,view)){app.innerHTML=custom[view]()+nav();if(view==='game')startPlay()}
 else{
 original(y)
 if(view==='home'){app.querySelector('header').insertAdjacentHTML('afterend',shortcuts());app.querySelector('.beta').outerHTML=action('settings',L('내 노트 · ↓','Settings · ↓','設定 · ↓'),'beta')
 app.querySelector('footer')?.insertAdjacentHTML('beforebegin',langUI())}
 if(view==='detail'){
 app.querySelector('h1').nextElementSibling.insertAdjacentHTML('afterend',detailsButtons())
 const last=app.querySelector('.sticky');last.insertAdjacentHTML('beforebegin','<section id="watch">'+videos(current)+'</section>')
 if(current.video||current.custom){let intro=app.querySelector('.hint');if(intro)intro.textContent=current.video?'방송을 참고한 시온집밥 응용안입니다.':'기기에 저장된 개인 레시피입니다.'}
 if(current.base&&find(current.base))app.querySelector('.tools').insertAdjacentHTML('afterend',btn('open:'+current.base,'원본 레시피 보기','sub full'))}
 if(view==='save')app.querySelector('header').insertAdjacentHTML('afterend',action('settings',L('내 레시피 · 백업과 복원','My recipes & backup','マイレシピとバックアップ'),'btn light full'))
 if(view==='list')app.querySelector('form').insertAdjacentHTML('afterend',action('shopList',L('목록으로 재료 구매','Shop this list','材料を買う'),'btn full'))
 }
 let labels=[['홈','Home','ホーム'],['냉장고','Fridge','冷蔵庫'],['저장한 요리','Saved','保存'],['장보기','Shopping','買い物']]
 app.querySelectorAll('nav button').forEach((el,i)=>el.lastChild.textContent=L(...labels[i]))
 if(store2.lang){const placeholder=app.querySelector('.search input');if(placeholder){placeholder.placeholder=L('','Korean name or ingredient','韓国語の食材名');placeholder.nextElementSibling.textContent=view==='home'?L('','Search','検索'):L('','Add','追加')}}
 if(y)window.scrollTo(0,y);else window.scrollTo(0,0)
}
function takeBackup(){return {format:'SION_KITCHEN_2',region:store2.region,recipes:store2.recipes,cart:st.cart,pan:st.pan,fav:st.fav}}
function storeRecipes(next){
 let old=store2.recipes;store2.recipes=next
 if(!persist()){store2.recipes=old;return false}
 syncCustom();return true
}
app.onchange=e=>{if(e.target.id==='region'&&Object.hasOwn(market,e.target.value)){store2.region=e.target.value;persist();render(scrollY)}}
app.onclick=e=>{
 const b=e.target.closest('[data-r]');if(!b){if(view==='edit'&&e.target.closest('[data-c]')&&!confirm('편집을 중단할까요?'))return;return legacy(e)}
 const [c,i]=b.dataset.r.split(':');let y=0
 switch(c){
 case 'settings':view='settings';break
 case 'lang':store2.lang=+i;persist();y=scrollY;break
 case 'game':view='game';break
 case 'tv':view='tv';break
 case 'tvMore':tvLimit+=12;y=scrollY;break
 case 'tvSearch':tvQuery=document.querySelector('#tvQ').value.trim();tvLimit=12;break
 case 'channel':tvType=+i;tvQuery='';tvLimit=12;break
 case 'buyRecipe':shopFor=current;returnShop=view;view='shop';break
 case 'shopList':shopFor=null;returnShop=view;view='shop';break
 case 'retshop':view=returnShop;break
 case 'query':{const w=document.querySelector('#extraWord').value.trim();if(!w)return;document.querySelector('#searchLink').innerHTML=anchor(shopping(w),esc(w)+' · '+market[store2.region][1]);return}
 case 'buy':toggle(st.cart,extract(shopFor)[+i]);y=scrollY;break
 case 'takeAll':st.cart=[...new Set([...st.cart,...extract(shopFor).filter(v=>!st.pan.includes(v))])];save();view='list';break
 case 'links':document.querySelector('#watch').scrollIntoView({behavior:'smooth'});return
 case 'trygame':{let a=kit.map((k,i)=>extract(current).includes(k)?i:-1).filter(i=>i>=0).slice(0,8);selected=a;view='game';if(a.length<2)say('아래에서 가상 재료를 골라 주세요');break}
 case 'edit':newDraft(find(i));break
 case 'newRecipe':newDraft();break
 case 'copy':newDraft(current);draft.id='';draft.title+=' (사본)';break
 case 'remove':if(!confirm('기기의 이 레시피를 삭제할까요?'))return;if(!storeRecipes(store2.recipes.filter(r=>r.id!==current.id)))return;st.fav=st.fav.filter(id=>id!==current.id);if(st.resume?.id===current.id)st.resume=null;save();view='settings';break
 case 'commit':{
 const value=k=>document.querySelector('#'+k).value.trim()
 const rec=recipe({...draft,title:value('myname'),ing:value('mying'),steps:value('mysteps').split('\n').map(x=>x.trim()).filter(Boolean)},draft.id||'u'+crypto.randomUUID().replaceAll('-',''))
 if(!validRecipe(rec)){say('요리 이름·재료·조리법을 확인하세요');return}
 if(!storeRecipes([rec,...store2.recipes.filter(r=>r.id!==rec.id)]))return
 if(st.resume?.id===rec.id){st.resume=null;save()}
 current=rec;view='detail';previous='settings';scrollY0=0;scale=1;draft=null;say('기기에 저장했어요');break}
 case 'cancelEdit':view='settings';break
 case 'export':download(JSON.stringify(takeBackup()),'SionKitchen-backup.json');return
 case 'import':case 'fashion':case 'actor':case 'room':pickFile(c);return
 case 'basic':assets={};break
 case 'drop':previewImport=null;break
 case 'accept':if(!previewImport)return
 if(!storeRecipes(previewImport.recipes))return
 Object.assign(st,{pan:previewImport.pan,fav:previewImport.fav.filter(find),cart:previewImport.cart,resume:null});store2.region=previewImport.region;previewImport=null;save();persist();say('복원 완료');break
 case 'select':if(K.read(0)>0){say('다시 시작하면 재료를 바꿀 수 있어요');return}
 if(selected.includes(+i))selected=selected.filter(x=>x!==+i);else if(selected.length<8)selected.push(+i);else{say('최대 8개까지 선택해요');return}
 y=scrollY;break
 case 'fromGame':if(!selected.length){say('재료를 골라주세요');return}newDraft();draft.ing=selected.map(i=>kit[i]+' '+K.portion(i,1)+(i===2?'개':'g')).join(', ');draft.title=names().slice(0,2).join(' ')+' 조합';draft.steps=['제안 분량을 검토하고 재료별 손질 방법을 적으세요.','재료에 맞춰 순서와 익힘 정도를 정하고 조리합니다.','그릇에 담습니다.'];break
 case 'do':if(!K.act(+i)){if(selected.length<2)say('재료를 2개 이상 골라주세요');return}
 if(K.read(0)===4){store2.best=Math.max(store2.best,K.score());persist()}refreshPlay();return
 case 'retry':break
 default:return
 }render(y)
}


const noodle={id:'home351',title:'오이채 비빔냉면',method:'1인분',cat:'시온집밥 · 방송 응용',quick:true,ing:'냉면 150g, 오이 40g, 계란 1개, 고추장 2작은술, 식초 2작은술, 설탕 1작은술, 참기름 1작은술',steps:['계란은 완숙으로 삶아 식힌 뒤 반으로 잘라요. 깨끗이 씻은 오이는 가늘게 채 썰어요.','고추장과 식초, 설탕을 먼저 섞어 설탕이 풀리면 참기름을 넣어요.','냉면은 포장지에 표시된 시간대로 삶고 찬물에 여러 번 헹궈 물기를 꼭 빼요.','면에 소스를 조금씩 넣으며 버무린 후 오이와 계란을 얹어요. 수육은 생략한 1인분 응용입니다.']}
all.push(noodle)
terms['냉면']=['냉면','Korean naengmyeon noodles','韓国冷麺'];items.unshift('냉면')
const boards=["밥 김치 계란 두부 대파 당근 양파 새우 소고기 닭고기 돼지고기 감자 양배추 시금치 토마토 치즈","오이 마늘 고추 소금 간장 참기름 식용유 고추장 된장 고추가루 설탕 후추 표고버섯 무 생강 통깨","명태 미나리 메밀면 깻잎 새송이버섯 북어채 가래떡 유자청 레몬 사과 아보카도 고구마 매실액 양상추 새싹 명란 찹쌀 곤드레 바질 쌀 올리브오일 맛술 식초 부침가루 밀가루","전분 쪽파 닭가슴살 닭다리살 애호박 콩나물 오징어 고등어 청양고추 홍고추 청고추 가지 팽이버섯 느타리버섯 숙주 미역 부추 바지락 배추 브로콜리 단호박 우엉 황태 들깨가루 다시마","멸치 버터 파프리카 굴소스 꿀 우유 어묵 전복 오리고기 갈치 만두피 김 만두 칼국수 카레 닭봉 소불고기 참치 다진마늘 연근 낙지 꽃게 연어 유부 곤약","돼지갈비 당면 빵 식빵 딸기 요거트 춘장 또띠아 시래기 콩 견과류 차돌박이 대구 민어 고사리 소면 들기름 비름나물 골뱅이 양지 호박 검은콩 들깨 파인애플 양송이"].map(x=>x.split(' ')), idxMap=new Map()
boards.forEach((row,i)=>row.forEach((word,p)=>idxMap.set(word,['food'+'ABCDEF'[i]+'.webp',i<2?4:5,i<2?4:5,p])))
idxMap.set('냉면',idxMap.get('메밀면'));idxMap.set('녹말가루',idxMap.get('전분'))
const photoURL=f=>window.PHOTOS?.[f]||f
function sprite(a,label,cls=''){
 let [f,w,h,t]=a
 return '<span role="img" aria-label="'+esc(label)+'" class="tile '+cls+'" style="background-image:url('+photoURL(f)+');background-size:'+w*100+'% '+h*100+'%;background-position:'+(w>1?100*(t%w)/(w-1):0)+'% '+(h>1?100*Math.floor(t/w)/(h-1):0)+'%"></span>'
}
const ai=d=>sprite(['atlas.webp',3,3,(d.id[0]==='t'?0:5)+Number(d.id.at(-1))],d.title+' AI 예시')
function mat(w){const a=idxMap.get(w);return a?sprite(a,(w==='냉면'?'메밀면 예시':w+' AI 예시'),'grocery'):'<span class="grocery tile unknown">'+(w==='물'?'💧':icon('list'))+'</span>'}
function poster(id,url,title){
 let v=url.match(/[?&]v=([\w-]{11})/)?.[1],p=THUMBS[v],a=ART[id]
 let ok=!window.OFFLINE&&['hqdefault','mqdefault','default'].includes(p)
 let text=a?'여행앱 · AI 연출':ok?'YouTube · 방송 미리보기':'원본 영상 보기'
 return '<a class="film" href="'+esc(url)+'" rel="noopener noreferrer" target="_blank" aria-label="'+esc(title)+' 영상 열기">'+(a?sprite(a,title+' AI 연출'):ok?'<img src="https://i.ytimg.com/vi/'+v+'/'+p+'.jpg" alt="'+esc(title)+' 관련 방송" loading="lazy" onerror="this.nextElementSibling.textContent=\'방송 영상 보기\';this.remove()">':'')+'<span class="stamp">'+text+'</span><span class="play">▶</span></a>'
}
tvLink=function([name,where,menu,url,at],id){
 const tag='백반기행 '+id.split('-')[0]+'회'
 const watch=L('방송 보기','Watch','再生')+(at?' · '+Math.floor(at/60)+':'+String(at%60).padStart(2,'0'):'')
 const choices=[...D,...extras,...presets].map(d=>[d,['감자전','비빔냉면','된장찌개','수육','비빔밥','불고기','갈비','두부','칼국수','새우','김치','오징어','국수','전복','해장국','비빔','만두','냉면','메밀','삼겹살','닭','쌈','돼지고기','배추','청국장','떡볶이','오리','버섯','잡채','조림','해물','양파','소고기','고등어','밥'].find(q=>menu.includes(q)&&d.title.includes(q))]).filter(x=>x[1]&&x[1]!=='밥').sort((a,b)=>b[1].length-a[1].length)
 let d=menu.includes('비빔냉면')?noodle:choices[0]?.[0]
 return '<article class="filmcard">'+poster(id,url,name)+'<div class="caption"><small>'+tag+'　·　'+esc(where)+'</small><h2>'+esc(name)+'</h2><p>'+esc(menu)+'</p><div class="actions">'+anchor(url,watch)+(d?btn('open:'+d.id,'연관 집밥 ›','btn light'):'')+'</div>'+(d?'<small class="match">추천 요리　'+esc(d.title)+'</small>':'')+'</div></article>'
}
tvPage=function(){
 let list=Object.entries(TV).filter(([k,v])=>norm(k.split('-')[0]+'회 '+v.slice(0,3).join(' ')).includes(norm(tvQuery)))
 let fr=presets.filter(d=>norm([d.title,d.show,d.chef,d.ing,d.date].join(' ')).includes(norm(tvQuery)))
 return header()+'<h1>방송 보고 한 끼</h1><div class="tabs">'+['냉장고를 부탁해','백반기행 '+Object.keys(TV).length+'곳'].map((t,i)=>action('channel:'+i,t,'pill '+(tvType===i?'on':''))).join('')+'</div><div class="row shopline">'+field('tvQ',tvQuery).replace('<input ','<input placeholder="'+(tvType?'회차 · 지역 · 식당 · 메뉴':'셰프 · 방송 요리 · 재료')+'" ')+action('tvSearch','검색','btn light')+'</div>'+
 '<div class="tvline"><b>'+(tvType?list.length+'곳':fr.length+'개 응용 요리')+'</b>'+(tvType?anchor('https://travel.contents-os.com/','시온 여행앱','sub'):'<small>JTBC · 가정용으로 재구성</small>')+'</div>'+
 (tvType?list.slice(0,tvLimit).map(([id,v])=>tvLink(v,id)).join('')+(list.length>tvLimit?action('tvMore','더 보기','btn light full'):''):
 fr.map(d=>'<article class="filmcard"><div class="film">'+ai(d)+'<span class="stamp">집밥 응용 · AI 연출</span></div><div class="caption"><small>'+d.chef+'　·　'+d.date+'</small><h2>'+esc(d.show)+'</h2><p>'+esc(d.title)+'</p><div class="actions">'+anchor(yt(d.video),'방송 보기')+btn('open:'+d.id,'따라 하기 ›','btn')+'</div></div></article>').join(''))+
 (!(tvType?list:fr).length?hint('검색 결과가 없어요. 다른 단어로 찾아보세요.'):'')
}
app.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.id==='tvQ')app.querySelector('[data-r="tvSearch"]').click()})
const before3=render
render=function(y=0){
 before3(y)
 if(view==='detail'&&current===noodle)app.querySelector('header').insertAdjacentHTML('afterend','<div class="film ownhero">'+sprite(ART['351-2'],'냉면과 수육 연출')+'<span class="stamp">여행앱 AI 예시 · 수육 제외</span></div>')
 if(view==='detail'&&/^(tv[0-4]|q[0-3])$/.test(current.id))app.querySelector('header').insertAdjacentHTML('afterend','<div class="film ownhero">'+ai(current)+'<span class="stamp">시온집밥 · AI 연출</span></div>')
 if(view==='home')app.querySelector('.short').insertAdjacentHTML('afterend','<a class="ownbar" href="Sion-Own.html">시온 레시피북　·　9가지 집밥 <b>열기 ›</b></a>')
 if(view==='shop'){
 const list=shopFor?extract(shopFor):[...st.cart]
 app.querySelectorAll('div.shopline.row').forEach(el=>{if(el.querySelector('input'))return;const w=el.querySelector('b')?.textContent;if(!w)return;el.classList.add('grocer');el.insertAdjacentHTML('afterbegin',mat(w))})
 }
 if(view==='cook'&&current.id==='q0')app.querySelector('.cook').insertAdjacentHTML('beforebegin','<div class="film ownhero">'+sprite(['process.webp',2,2,pos+1],'김치볶음밥 단계별 조리 예시')+'<span class="stamp">AI 조리 예시</span></div>')
 if(view==='detail'&&current.id==='q0')app.querySelectorAll('.step>div').forEach((el,i)=>el.insertAdjacentHTML('beforeend','<div class="film ownhero">'+sprite(['process.webp',2,2,i+1],'조리 예시')+'<span class="stamp">AI 연출</span></div>'))
 if(view==='game'||view==='tv'&&!tvType){
 const h='<div class="host"><img src="'+photoURL('host.webp')+'" alt="시온 R56 렌더"><div><small>청담자이 · 시온 R56</small><b>오늘은 김치볶음밥</b>'+(window.OFFLINE?btn('open:q0','레시피 보기 ›','sub'):'<a href="today.mp4">추천 영상 보기　▶</a>')+'</div></div>'
 if(view==='game'){
 app.querySelector('.stage').insertAdjacentHTML('beforebegin',window.OFFLINE?h:'<section class="xi"><video poster="'+photoURL('host.webp')+'" playsinline preload="none" controls src="today.mp4"></video><div class="caption"><small>청담자이 주방 · R56 정지 렌더</small><h2>오늘은 김치볶음밥</h2><div class="actions">'+btn('open:q0','따라 하기','btn')+'<button class="btn light" onclick="document.querySelector(\'.stage\').scrollIntoView({block:\'center\'})">3D 게임 ↓</button></div></div></section><details class="spot"><summary>청담자이 · 로봇 조리 동작 보기</summary><p class="hint">기존 32본 로봇 동작 84프레임 · 시온의 손 연결은 검수 전입니다.</p><video src="robot.mp4" controls playsinline muted loop preload="none"></video></details><h2>기본 캐릭터로 연습</h2>')
 }
 else app.querySelector('.filmcard')?.insertAdjacentHTML('afterend',h)
 }
 if(view==='game')app.querySelectorAll('.kit button').forEach((b,i)=>{b.querySelector('i').outerHTML=mat(kit[i])})
 if(y)window.scrollTo(0,y)
}
function go3(){
 const hash=location.hash
 if(hash==='#baekban'||hash==='#jtbc'){view='tv';tvType=+(hash==='#baekban');tvQuery='';tvLimit=12}
 if(hash==='#shop'){shopFor=find('340');returnShop='home';view='shop'}
 if(hash==='#kitchen')view='game'
 if(D.length)render()
}
window.addEventListener('hashchange',go3)

const before4=render
function mount4(){
 const h=document.createElement('div');h.id='look4'
 const slot=app.querySelector('#look4')
 if(!slot){let header=app.querySelector('header');if(!header)return;header.after(h)}
 SionLink.mount(slot||h)
}
function deals4(){
 const rows=[...app.querySelectorAll('.grocer')]
 const kr=store2.region==='KR'
 let count=0
 for(const row of rows){
 const w=row.querySelector('b').textContent
 const primary=row.querySelector('a.out')
 const url=kr&&window.CP4?.until>Date.now()&&Object.hasOwn(CP4.map,w)&&CP4.map[w]
 if(primary&&url&&/^https:\/\/link\.coupang\.com\/a\/[a-zA-Z0-9_-]+$/.test(url)){
 primary.href=url;primary.classList.add('paid4');primary.rel='sponsored noopener noreferrer'
 primary.textContent=L('쿠팡 제휴 ↗','Coupang Ad ↗','クーパン広告 ↗')
 count++
 }
 const enc=encodeURIComponent(regionText(w))
 const el=document.createElement('div');el.className='other4'
 el.innerHTML=anchor('https://www.temu.com/search_result.html?search_key='+enc,L('테무','Temu','Temu'),'sub')+anchor('https://www.aliexpress.com/wholesale?SearchText='+enc,L('알리익스프레스','AliExpress','AliExpress'),'sub')
 row.append(el)
 }
 if(rows.length)rows[0].insertAdjacentHTML('beforebegin','<div class="info4">'+(count?'<strong>이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</strong><br>':'')+L('테무·알리는 일반 검색입니다. 판매처에서 배송 국가와 식품 구매 가능 여부를 확인하세요.','Temu and AliExpress are standard searches. Check delivery country and food availability.','Temu・AliExpressは一般検索です。配送先と食品の取扱いをご確認ください。')+'</div>')
}
render=function(y=0){
 before4(y)
 let p=SionLink.current()
 if(view==='game'||app.querySelector('#look4'))mount4()
 if(view==='game'||view==='tv'){
 let rgb=p?.c[0]||p?.c[1]||'#586653'
 const i=typeof K?.style4==='function'?K.style4(parseInt(rgb.slice(1),16)):1
 const mp='look-'+i+'.mp4',img=photoURL('host-'+i+'.webp')
 const xi=app.querySelector('.xi')
 if(xi){
 const vid=xi.querySelector('video')
 vid.poster=img;vid.src=mp
 xi.querySelector('small').textContent='시온 R56 · '+['차콜','올리브','네이비'][i]+' 배색 예시 · 정지 렌더'
 const title=app.querySelector('.stage').previousElementSibling
 if(title?.tagName==='H2')title.textContent=p?'내 코디로 요리 연습':'기본 캐릭터로 연습'
 if(p){document.getElementById('look4').after(title);app.querySelector('.stage').before(title)
 const game=app.querySelector('.stage');xi.querySelector('button[onclick]')?.remove()
 const detail=xi.nextElementSibling
 app.querySelector('.kit')?.after(xi)
 if(detail?.tagName==='DETAILS')xi.after(detail)
 }
 }
 const host=app.querySelector('.host')
 if(host){host.querySelector('img').src=img;const a=host.querySelector('a');if(a)a.href=mp}
 app.querySelectorAll('a[href="https://travel.contents-os.com/"]').forEach(a=>a.onclick=e=>{e.preventDefault();SionLink.go('travel')})
 }
 if(view==='home'){
 const bar=app.querySelector('.ownbar')
 if(bar&&!window.OFFLINE)bar.insertAdjacentHTML('afterend','<div id="look4"></div>')
 if(!window.OFFLINE)mount4()
 }
 if(view==='shop')deals4()
 if(y)window.scrollTo(0,y)
}
window.addEventListener('sionlook',()=>{if(['game','home','tv'].includes(view)||app.querySelector('#look4'))render()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&view==='shop'&&document.querySelector('.paid4')&&Date.now()>=window.CP4?.until)render(scrollY)})
document.addEventListener('click',e=>{const a=e.target.closest?.('.paid4');if(a&&Date.now()>=CP4.until){e.preventDefault();render(scrollY);say('제휴 링크 유효 기간이 지나 일반 검색으로 바꿨어요.')}},true)
go3()