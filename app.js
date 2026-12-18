'use strict';

// 외부 라이브러리·fetch 없이 file://에서도 동작합니다.
const $ = id => document.getElementById(id);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const REGIONS = [...new Set(ADMISSIONS.map(a => a.지역))].sort((a,b) => a.localeCompare(b,'ko'));
const FIELDS = [
  ['💻 컴퓨터·AI',['컴퓨터','소프트웨어','데이터','인공지능','AI','정보통신','정보보안','사이버','IT','게임']],
  ['🤖 기계·전자',['기계','전자','전기','로봇','반도체','자동차','메카트로닉스','모빌리티']],
  ['🏗️ 건축·환경',['건축','건설','토목','환경','도시','조경','공간']],
  ['🌊 해양·물류',['해양','물류','해운','항해','항만','수산','무역','유통','조선']],
  ['🩺 의료·건강',['간호','의학','의예','치의','치위생','약학','약과학','한의','보건','재활','물리치료','작업치료','응급','방사선','임상병리','건강','의료']],
  ['🧑‍🏫 교육',['교육','교직','유아','보육']],
  ['💰 경영·경제',['경영','경제','회계','세무','금융','비즈니스','창업','무역','마케팅']],
  ['🎨 디자인·미술',['디자인','미술','조형','회화','공예','만화','웹툰','패션','애니메이션']],
  ['🎬 미디어·방송',['미디어','방송','영상','영화','언론','광고','콘텐츠','커뮤니케이션','사진']],
  ['🌏 외국어·국제',['영어','영문','중국','중어','일본','일어','독어','독일','프랑스','불어','스페인','러시아','외국어','국제','글로벌','통번역']],
  ['🧬 생명·식품',['생명','바이오','식품','영양','생물','농업','원예','동물','산림','축산']],
  ['⚖️ 사회·행정·법',['사회','행정','법학','법무','경찰','소방','정치','복지','심리','상담','공공']],
  ['⚽ 체육·스포츠',['체육','스포츠','운동','태권도','레저','무도']],
  ['🔬 수학·과학',['수학','통계','물리','화학','과학','천문','지질','지구','신소재','에너지']],
  ['📚 인문·역사',['인문','역사','사학','철학','국어','국문','문헌','고고','문화','문학','종교','신학']],
  ['🎵 음악·공연',['음악','공연','연극','성악','기악','작곡','실용음악','무용','연기','뮤지컬']]
];
const SUBJECTS = {
  '국어':['국어','국문','문학','문예','언론','미디어'],
  '수학':['수학','통계','데이터','컴퓨터','금융','경제','기계','전자'],
  '영어':['영어','영문','국제','글로벌','무역','관광','항공서비스'],
  '사회':['사회','행정','정치','경제','경영','복지','법학','지리'],
  '역사':['역사','사학','고고','문화','인문'],
  '물리':['물리','기계','전자','전기','반도체','에너지','항공우주'],
  '화학':['화학','신소재','재료','약학','환경','에너지'],
  '생명과학':['생명','바이오','생물','간호','의학','의예','식품','동물','약학'],
  '지구과학':['지구','지질','해양','환경','대기','천문','자원'],
  '정보':['컴퓨터','소프트웨어','데이터','인공지능','AI','정보','보안','게임'],
  '미술':['미술','디자인','조형','건축','만화','웹툰','애니메이션'],
  '음악':['음악','공연','성악','기악','작곡','뮤지컬'],
  '체육':['체육','스포츠','운동','태권도','재활','레저']
};
// 같은 활동의 표현을 묶어 중복 가산하지 않습니다. 서로 다른 활동은 각각 +1.5점.
const EXPERIENCES = [
  [['코딩','프로그래밍','개발','알고리즘'],['컴퓨터','소프트웨어','인공지능','AI','데이터','정보']],
  [['봉사','멘토링'],['사회복지','복지','교육','간호','보건','상담']],
  [['로봇','아두이노','메이커'],['로봇','기계','전자','메카트로닉스']],
  [['영상','편집','방송','유튜브'],['영상','미디어','방송','영화','콘텐츠']],
  [['그림','디자인','웹툰','미술'],['디자인','미술','만화','웹툰','조형']],
  [['토론','학생회','정치','모의재판'],['정치','행정','사회','법학','법무','공공']],
  [['실험','과학탐구'],['화학','생명','물리','과학','신소재']],
  [['생물','생명','동물','식물'],['생명','바이오','생물','동물','원예']],
  [['환경','기후','생태'],['환경','에너지','지구','산림','해양']],
  [['축구','농구','야구','운동','스포츠','체육'],['체육','스포츠','운동','레저']],
  [['음악','밴드','합창','악기','노래'],['음악','공연','성악','작곡','기악']],
  [['연극','뮤지컬','댄스','춤'],['연극','공연','연기','뮤지컬','무용']],
  [['독서','글쓰기','역사','인문'],['문학','국문','인문','역사','사학','문헌','철학']],
  [['영어','외국어','통역','국제교류'],['영어','영문','국제','글로벌','통번역']],
  [['창업','경제','주식','마케팅'],['경영','경제','금융','창업','비즈니스','광고']],
  [['요리','식품','영양'],['식품','영양','조리']],
  [['건축','설계','건설'],['건축','토목','건설','도시']],
  [['바다','해양','물류'],['해양','수산','항해','해운','물류']],
  [['간호','응급','의료'],['간호','보건','의료','응급','의학']],
  [['수학','통계','데이터'],['수학','통계','데이터','컴퓨터']]
];
const STORAGE_KEY = 'ni-inseong-v1';
let storageFailed = false;
function readStored() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch { storageFailed=true; return {}; } }
const stored = readStored();
const cleanList = (list, valid) => Array.isArray(list) ? [...new Set(list.filter(x => valid.includes(x)))] : [];
const profile = {
  grade: typeof stored.profile?.grade === 'string' ? stored.profile.grade : '3.5',
  system: stored.profile?.system === '5' ? '5' : '9',
  ownership: ['all','public','private'].includes(stored.profile?.ownership) ? stored.profile.ownership : 'all',
  regions: cleanList(stored.profile?.regions,REGIONS),
  fields: cleanList(stored.profile?.fields,FIELDS.map(x=>x[0])),
  subjects: cleanList(stored.profile?.subjects,Object.keys(SUBJECTS)),
  experience: typeof stored.profile?.experience === 'string' ? stored.profile.experience.slice(0,300) : '',
  keyword: typeof stored.profile?.keyword === 'string' ? stored.profile.keyword.slice(0,100) : '',
  sort: ['fit','distance','competition','seats'].includes(stored.profile?.sort) ? stored.profile.sort : 'fit'
};
const favorites = new Set(Array.isArray(stored.favorites) ? stored.favorites.filter(i => Number.isInteger(i) && ADMISSIONS[i]) : []);
const savedUniversities = new Set(cleanList(stored.universities,Object.keys(UNIV_INFO)));
const selectedCompare = new Set();
const explore = {regions:['부산'],search:'',ownership:'all',sort:'competition',onlyStarred:false};
let universityFilter = '';
let pages = {safe:10,match:10,challenge:10};
let currentResults = {safe:[],match:[],challenge:[]};
let toastTimer;
function toast(message) { $('toast').textContent=message; $('toast').hidden=false; clearTimeout(toastTimer); toastTimer=setTimeout(()=>$('toast').hidden=true,3200); }
function persist() {
  try { localStorage.setItem(STORAGE_KEY,JSON.stringify({profile,favorites:[...favorites],universities:[...savedUniversities]})); }
  catch { if (!storageFailed) toast('저장 공간을 사용할 수 없어 이번 화면에서만 유지돼요.'); storageFailed=true; }
}
function format(value,unit='',digits=1) { return value == null || !Number.isFinite(value) ? '정보 없음' : value.toLocaleString('ko-KR',{maximumFractionDigits:digits})+unit; }
function interpolate(x,points) {
  if(x<=points[0][0]) return points[0][1];
  for(let i=1;i<points.length;i++) if(x<=points[i][0]) { const [x0,y0]=points[i-1], [x1,y1]=points[i]; return y0+(x-x0)/(x1-x0)*(y1-y0); }
  return points.at(-1)[1];
}
function convertGrade(grade) {
  const mids = cumulative => cumulative.map((v,i)=>(v+(cumulative[i-1]||0))/2);
  const mid5=mids([10,34,66,90,100]), mid9=mids([4,11,23,40,60,77,89,96,100]);
  const percentile=interpolate(grade,mid5.map((p,i)=>[i+1,p]));
  return interpolate(percentile,mid9.map((p,i)=>[p,i+1]));
}
function classify(grade,cut) {
  if (cut==null || !Number.isFinite(grade)) return null;
  const delta=grade-cut, epsilon=1e-9;
  return delta<=-.5+epsilon?'safe':delta<=.5+epsilon?'match':delta<=1+epsilon?'challenge':null;
}
const includesAny = (text,words) => words.some(w=>text.toLowerCase().includes(w.toLowerCase()));
function affinity(major) {
  let score=0; const reasons=[];
  for(const [label,words] of FIELDS) if(profile.fields.includes(label) && includesAny(major,words)) {score+=3;reasons.push('관심 '+label.replace(/^\S+\s/,'')+' +3');}
  for(const subject of profile.subjects) if(includesAny(major,SUBJECTS[subject])) {score+=2;reasons.push('과목 '+subject+' +2');}
  for(const [aliases,words] of EXPERIENCES) {
    const activity=aliases.find(w=>profile.experience.toLowerCase().includes(w.toLowerCase()));
    if(activity && includesAny(major,words)) {score+=1.5;reasons.push('경험 '+activity+' +1.5');}
  }
  // 사전에 없는 활동도 학과 이름과 공통되는 두 글자 이상 낱말이면 반영합니다.
  const known=EXPERIENCES.flatMap(x=>x[0]);
  const tokens=[...new Set(profile.experience.split(/[\s,·/，;]+/).filter(w=>w.length>=2 && !['동아리','활동','경험','참여','대회','프로젝트','좋아함'].includes(w)))];
  for(const word of tokens) if(!known.some(k=>word.toLowerCase().includes(k.toLowerCase())) && includesAny(major,[word])) {score+=1.5;reasons.push('경험 '+word+' +1.5');}
  return {fit:Math.round(Math.min(score,6.5)/6.5*100),reasons};
}
function ownershipMatches(value,filter) {return filter==='all'||(filter==='private'?value==='사립':/국립|공립/.test(value));}
function compareNumber(a,b,ascending=false) { if(a==null && b==null)return 0;if(a==null)return 1;if(b==null)return -1;return ascending?a-b:b-a; }
function starButton(id,isUniversity=false) {
  const active=isUniversity?savedUniversities.has(id):favorites.has(id);
  return `<button class="star" type="button" data-action="${isUniversity?'star-university':'star-major'}" data-id="${escapeHTML(id)}" aria-pressed="${active}" aria-label="${escapeHTML(isUniversity?id:ADMISSIONS[id].대학명+' '+ADMISSIONS[id].모집단위)} 관심 ${active?'해제':'저장'}">${active?'★':'☆'}</button>`;
}
function chips(container,values,selected,group) {
  $(container).innerHTML=values.map(v=>`<button type="button" class="chip" data-action="chip" data-group="${group}" data-value="${escapeHTML(v)}" aria-pressed="${selected.includes(v)}">${escapeHTML(v)}</button>`).join('');
}
function renderProfileChips() {
  chips('region-chips',REGIONS,profile.regions,'regions');
  chips('field-chips',FIELDS.map(x=>x[0]),profile.fields,'fields');
  chips('subject-chips',Object.keys(SUBJECTS),profile.subjects,'subjects');
}
function syncInputs() {
  for(const id of ['grade','system','ownership','experience','keyword']) $(id).value=profile[id];
  $('rec-sort').value=profile.sort; updateGradeInput(); renderProfileChips();
}
function updateGradeInput() {const max=profile.system==='5'?5:9;$('grade').max=max;$('grade-help').textContent=`1.0 ~ ${max}.0 사이로 입력해 주세요`;}
function admissionCard(item) {
  const a=ADMISSIONS[item.id];
  return `<article class="admission-card"><div class="card-top"><div class="school-name">${escapeHTML(a.대학명)}</div>${starButton(item.id)}</div><h4>${escapeHTML(a.모집단위)}</h4><div class="tags"><span class="tag">${escapeHTML(a.지역)}</span><span class="tag">${escapeHTML(a.설립)}</span>${profile.system==='5'?'<span class="tag converted">환산 비교</span>':''}</div><p class="admission-type">${escapeHTML(a.전형명)}</p><div class="stats"><div><small>70% 컷</small><b>${format(a.컷70,'',2)}</b></div><div><small>경쟁률</small><b>${format(a.경쟁률,':1',2)}</b></div><div><small>모집인원</small><b>${format(a.모집인원,'명',0)}</b></div></div><div class="fit-row"><span>어울림</span><b>${item.fit}%</b></div><div class="track" role="meter" aria-label="어울림" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${item.fit}"><span style="width:${item.fit}%"></span></div><p class="reasons">${item.reasons.length?escapeHTML(item.reasons.join(' · ')):'관심 분야·과목·경험을 입력하면 어울림을 찾아드려요.'}${item.reasons.length>1?' <span class="muted">(최대 6.5점)</span>':''}</p></article>`;
}
function renderRecommendations(reset=true) {
  clearTimeout(debounce);
  if(reset) pages={safe:10,match:10,challenge:10};
  const raw=Number(profile.grade), valid=profile.grade.trim()!==''&&Number.isFinite(raw)&&raw>=1&&raw<=(profile.system==='5'?5:9);
  const grade=profile.system==='5'?convertGrade(raw):raw;
  $('conversion-note').hidden=!(valid&&profile.system==='5');
  $('conversion-note').textContent=`내 5등급제 ${raw}등급을 9등급제 ${grade.toFixed(2)}등급으로 바꿔 비교했어요. 대략적인 환산이라 참고만 해요.`;
  $('university-filter').hidden=!universityFilter;
  $('university-filter').innerHTML=`<span>${escapeHTML(universityFilter)} 학과만 보고 있어요</span><button type="button" class="text-button" data-action="clear-university">✕ 전체 대학 보기</button>`;
  if(!valid) { $('top-majors').innerHTML='';$('recommend-results').innerHTML=`<div class="panel empty"><strong>내 등급을 먼저 알려 줘!</strong>${profile.system==='5'?'1~5':'1~9'} 사이의 내신 평균 등급을 입력하면 추천이 시작돼요.</div>`;currentResults={safe:[],match:[],challenge:[]};return; }
  const results={safe:[],match:[],challenge:[]};
  const activeInterests=profile.fields.length||profile.subjects.length||profile.experience.trim();
  const fitCache=new Map();
  ADMISSIONS.forEach((a,id)=>{
    if(universityFilter&&a.대학명!==universityFilter)return;
    if(profile.regions.length&&!profile.regions.includes(a.지역))return;
    if(!ownershipMatches(a.설립,profile.ownership))return;
    if(profile.keyword&&!a.모집단위.toLowerCase().includes(profile.keyword.trim().toLowerCase()))return;
    const lane=classify(grade,a.컷70);if(!lane)return;
    if(!fitCache.has(a.모집단위))fitCache.set(a.모집단위,affinity(a.모집단위));
    const match=fitCache.get(a.모집단위);if(activeInterests&&match.fit===0)return;
    results[lane].push({id,...match,distance:Math.abs(grade-a.컷70)});
  });
  const comparator=(x,y)=>{
    const a=ADMISSIONS[x.id],b=ADMISSIONS[y.id];let result=0;
    if(profile.sort==='fit')result=y.fit-x.fit||x.distance-y.distance;
    if(profile.sort==='distance')result=x.distance-y.distance||y.fit-x.fit;
    if(profile.sort==='competition')result=compareNumber(a.경쟁률,b.경쟁률,true);
    if(profile.sort==='seats')result=compareNumber(a.모집인원,b.모집인원);
    return result||a.대학명.localeCompare(b.대학명,'ko')||x.id-y.id;
  };
  Object.values(results).forEach(items=>items.sort(comparator));currentResults=results;
  const all=Object.values(results).flat(), majors=new Map();
  for(const item of all) {const a=ADMISSIONS[item.id];if(!majors.has(a.모집단위))majors.set(a.모집단위,{name:a.모집단위,fit:item.fit,universities:new Set()});majors.get(a.모집단위).universities.add(a.대학명);}
  const top=[...majors.values()].sort((a,b)=>b.fit-a.fit||b.universities.size-a.universities.size||a.name.localeCompare(b.name,'ko')).slice(0,5);
  $('top-majors').innerHTML=top.length?`<div class="top-box"><h3>🎯 나와 어울리는 학과 TOP 5</h3><div class="chips">${top.map(m=>`<button class="chip top-chip" data-action="top-major" data-value="${escapeHTML(m.name)}">${escapeHTML(m.name)} <b>${m.fit}%</b><small>${m.universities.size}곳</small></button>`).join('')}</div></div>`:'';
  $('recommend-results').innerHTML=`<p class="result-meta">총 ${format(all.length,'개',0)} 전형 · ${format(new Set(all.map(x=>ADMISSIONS[x.id].대학명)).size,'개',0)} 대학·캠퍼스${all.length?'':' · 등급·지역·관심·학과 검색 조건을 넓혀 보세요.'}</p><div class="lanes">${[['safe','안정','조금 여유 있게, 나의 페이스로','🟢'],['match','적정','지금의 나와 가까운 스테이지','🔵'],['challenge','도전','한 걸음 더, 새로운 가능성','🟣']].map(([key,name,desc,icon])=>`<section class="lane ${key}"><header class="lane-header"><div><h3>${icon} ${name}</h3><small>${desc}</small></div><span class="lane-count">${results[key].length}</span></header><div class="lane-body">${results[key].length?results[key].slice(0,pages[key]).map(admissionCard).join(''):'<div class="empty">이 조건에 맞는 학과가 없어요.<br>검색 조건을 조금 넓혀 봐.</div>'}${results[key].length>pages[key]?`<button class="more" data-action="more" data-lane="${key}">+ 더 보기 (${results[key].length-pages[key]}개 남음)</button>`:''}</div></section>`).join('')}</div>`;
}

const universities=[...new Set(ADMISSIONS.map(a=>a.대학명))].map(name=>{
  const entries=ADMISSIONS.filter(a=>a.대학명===name);
  return {name,region:entries[0].지역,ownership:entries[0].설립,majors:new Set(entries.map(a=>a.모집단위)).size,info:UNIV_INFO[name]||{}};
});
const METRICS = [
  ['신입생경쟁률','신입생 경쟁률',20,':1','var(--sky)',2],
  ['취업률','취업률 · 2025',100,'%','var(--mint)',1],
  ['등록금','연 등록금',1000,'만원','var(--pink)',1],
  ['장학금','1인 연 장학금',800,'만원','var(--gold)',1],
  ['기숙사수용률','기숙사 수용률',100,'%','#9caaff',1]
];
function metricBar(info,[key,label,max,unit,color,digits]) {
  const value=info[key];
  return `<div class="metric ${value==null?'missing':''}" style="--metric:${color}"><div class="metric-head"><span>${label}</span><b>${format(value,unit,digits)}</b></div>${value==null?'':`<div class="track" role="meter" aria-label="${label}, ${max}${unit} 기준" aria-valuemin="0" aria-valuemax="${Math.max(max,value)}" aria-valuenow="${value}"><span style="width:${Math.min(100,value/max*100)}%"></span></div>`}</div>`;
}
function isStarredUniversity(name) {return savedUniversities.has(name)||[...favorites].some(id=>ADMISSIONS[id].대학명===name);}
function renderExplore() {
  chips('explore-regions',REGIONS,explore.regions,'explore');
  const key={competition:'신입생경쟁률',employment:'취업률',tuition:'등록금',scholarship:'장학금',dorm:'기숙사수용률'}[explore.sort];
  const list=universities.filter(u=>(!explore.regions.length||explore.regions.includes(u.region))&&ownershipMatches(u.ownership,explore.ownership)&&u.name.toLowerCase().includes(explore.search.trim().toLowerCase())&&(!explore.onlyStarred||isStarredUniversity(u.name)));
  list.sort((a,b)=>(key?compareNumber(a.info[key],b.info[key],key==='등록금'):0)||a.name.localeCompare(b.name,'ko'));
  $('univ-count').textContent=`🎓 ${list.length}개 대학`;
  $('university-grid').innerHTML=list.length?list.map(u=>`<article class="university-card"><div class="card-top"><h3>${escapeHTML(u.name)}</h3>${starButton(u.name,true)}</div><div class="tags"><span class="tag">${escapeHTML(u.region)}</span><span class="tag">${escapeHTML(u.ownership)}</span><span class="tag">재학생 ${format(u.info.재학생,'명',0)}</span><span class="tag">모집단위 ${u.majors}개</span></div>${METRICS.map(m=>metricBar(u.info,m)).join('')}<button class="recommend-school" data-action="recommend-school" data-name="${escapeHTML(u.name)}">🎯 이 대학 학과 추천 <span>↗</span></button></article>`).join(''):'<div class="panel empty"><strong>아직 만난 대학이 없어요.</strong>지역이나 검색 조건을 바꾸거나, 관심 대학을 추가해 보세요.</div>';
}
function renderFavorites() {
  $('fav-count').textContent=favorites.size+savedUniversities.size;
  $('favorites-list').innerHTML=favorites.size?[...favorites].map(id=>{
    const a=ADMISSIONS[id];return `<div class="favorite-row"><input type="checkbox" aria-label="${escapeHTML(a.대학명+' '+a.모집단위+' '+a.전형명)} 비교" data-compare="${id}" ${selectedCompare.has(id)?'checked':''}><div class="favorite-copy"><strong>${escapeHTML(a.대학명)} <span>${escapeHTML(a.모집단위)}</span></strong><small>${escapeHTML(a.전형명)} · ${escapeHTML(a.지역)} · 70% 컷 ${format(a.컷70,'',2)}</small></div>${starButton(id)}</div>`;
  }).join(''):'<div class="empty"><strong>너의 첫 관심 학과를 저장해 봐.</strong>추천 카드의 ☆을 누르면 여기에 모여요.</div>';
  $('saved-universities').innerHTML=savedUniversities.size?[...savedUniversities].map(name=>`<div class="chips"><button class="chip" data-action="recommend-school" data-name="${escapeHTML(name)}">${escapeHTML(name)} ↗</button>${starButton(name,true)}</div>`).join(''):'<p class="muted tiny">대학 둘러보기에서 ☆을 누르면 대학도 저장할 수 있어요.</p>';
  renderComparison();
}
function renderComparison() {
  const ids=[...selectedCompare].filter(id=>favorites.has(id));
  if(!ids.length){$('comparison').innerHTML='<div class="empty">☑ 관심 학과를 최대 3개 선택하면 비교표가 나타나요.</div>';return;}
  const rows=[['모집인원',a=>a.모집인원,'명',null,0],['경쟁률',a=>a.경쟁률,':1','low',2],['50% 컷',a=>a.컷50,'',null,2],['70% 컷',a=>a.컷70,'',null,2],['취업률 · 2025',(_,u)=>u.취업률,'%','high',1],['연 등록금',(_,u)=>u.등록금,'만원','low',1],['1인 연 장학금',(_,u)=>u.장학금,'만원','high',1],['기숙사 수용률',(_,u)=>u.기숙사수용률,'%','high',1]];
  $('comparison').innerHTML=`<p class="comparison-hint" id="comparison-hint">↔ 표가 화면보다 넓으면 좌우로 밀어서 비교해 보세요.</p><div class="comparison-wrap" role="region" aria-label="관심 학과 비교표" aria-describedby="comparison-hint" tabindex="0"><table class="compare-table"><caption>⚔️ 나의 대학 선택지 비교 <small>(${ids.length}/3)</small></caption><thead><tr><th scope="col">비교 항목</th>${ids.map(id=>{const a=ADMISSIONS[id];return `<th scope="col">${escapeHTML(a.대학명)}<small>${escapeHTML(a.모집단위)}<br>${escapeHTML(a.전형명)}</small></th>`;}).join('')}</tr></thead><tbody>${rows.map(([label,get,unit,direction,digits])=>{
    const values=ids.map(id=>get(ADMISSIONS[id],UNIV_INFO[ADMISSIONS[id].대학명]||{})), known=values.filter(v=>v!=null&&Number.isFinite(v));
    const best=direction&&known.length>=2?(direction==='low'?Math.min(...known):Math.max(...known)):null;
    return `<tr><th scope="row">${label}</th>${values.map(v=>`<td class="${best!==null&&v===best?'winner':''}">${best!==null&&v===best?'👑 ':''}${format(v,unit,digits)}</td>`).join('')}</tr>`;
  }).join('')}</tbody></table></div><p class="compare-note">👑 선택한 항목 중 경쟁률·등록금은 낮은 값, 취업률·장학금·기숙사는 높은 값에 표시해요. 동점이면 함께 표시하며 알려진 값이 2개 이상일 때만 비교해요. 대학 지표는 학과별 수치가 아니에요.</p>`;
}
function switchTab(name,focus=false) {
  document.querySelectorAll('[data-tab]').forEach(b=>{const active=b.dataset.tab===name;b.setAttribute('aria-selected',active);b.tabIndex=active?0:-1;if(active&&focus)b.focus();});
  for(const tab of ['recommend','explore','favorites']) $('panel-'+tab).hidden=tab!==name;
  if(name==='explore')renderExplore();if(name==='favorites')renderFavorites();
}
function recommendSchool(name) {
  universityFilter=name;
  // 명시적으로 고른 대학이 이전 지역·설립·학과 검색에 가려지지 않도록 해제합니다.
  profile.regions=[];profile.ownership='all';profile.keyword='';
  syncInputs();persist();renderRecommendations();switchTab('recommend');$('university-filter').scrollIntoView({block:'center',behavior:'smooth'});
}
let debounce;
function readProfileInputs() {
  for(const id of ['grade','system','ownership','experience','keyword']) profile[id]=$(id).value;
  profile.sort=$('rec-sort').value;updateGradeInput();persist();
}
$('profile').addEventListener('submit',e=>{e.preventDefault();clearTimeout(debounce);readProfileInputs();renderRecommendations();$('recommend-results').scrollIntoView({block:'start',behavior:'smooth'});});
$('profile').addEventListener('input',()=>{readProfileInputs();clearTimeout(debounce);debounce=setTimeout(renderRecommendations,160);});
$('profile').addEventListener('change',()=>{readProfileInputs();clearTimeout(debounce);renderRecommendations();});
$('rec-sort').addEventListener('change',()=>{profile.sort=$('rec-sort').value;persist();renderRecommendations();});
for(const [id,key] of [['univ-search','search'],['univ-ownership','ownership'],['univ-sort','sort']]) $(id).addEventListener(id==='univ-search'?'input':'change',()=>{explore[key]=$(id).value;renderExplore();});
$('only-starred').addEventListener('change',()=>{explore.onlyStarred=$('only-starred').checked;renderExplore();});
document.addEventListener('click',e=>{
  const tab=e.target.closest('[data-tab]');if(tab){switchTab(tab.dataset.tab);return;}
  const b=e.target.closest('[data-action]');if(!b)return;
  const action=b.dataset.action;
  if(action==='chip') {
    const group=b.dataset.group, value=b.dataset.value, list=group==='explore'?explore.regions:profile[group];
    const idx=list.indexOf(value);if(idx>=0)list.splice(idx,1);else list.push(value);
    b.setAttribute('aria-pressed',idx<0);
    if(group==='explore')renderExplore();else {persist();renderRecommendations();}
  }
  if(action==='more'){const oldY=window.scrollY;pages[b.dataset.lane]+=10;renderRecommendations(false);window.scrollTo(0,oldY);}
  if(action==='top-major'){profile.keyword=b.dataset.value;$('keyword').value=profile.keyword;persist();renderRecommendations();}
  if(action==='clear-university'){universityFilter='';renderRecommendations();}
  if(action==='recommend-school')recommendSchool(b.dataset.name);
  if(action==='star-major') {
    const id=Number(b.dataset.id);if(favorites.has(id)){favorites.delete(id);selectedCompare.delete(id);toast('관심 학과에서 해제했어요.');}else{favorites.add(id);toast('관심 학과에 저장했어요. ⭐');}
    persist();renderFavorites();
    // 결과 목록 전체를 다시 계산하지 않고 별 상태만 동기화합니다.
    document.querySelectorAll('[data-action="star-major"]').forEach(button=>{const id=Number(button.dataset.id),active=favorites.has(id);button.setAttribute('aria-pressed',active);button.textContent=active?'★':'☆';button.setAttribute('aria-label',ADMISSIONS[id].대학명+' '+ADMISSIONS[id].모집단위+' 관심 '+(active?'해제':'저장'));});
  }
  if(action==='star-university') {
    const name=b.dataset.id;if(savedUniversities.has(name)){savedUniversities.delete(name);toast('관심 대학에서 해제했어요.');}else{savedUniversities.add(name);toast('관심 대학에 저장했어요. ⭐');}
    persist();renderFavorites();renderExplore();
  }
});
document.addEventListener('change',e=>{
  if(!e.target.matches('[data-compare]'))return;
  const id=Number(e.target.dataset.compare);
  if(e.target.checked){if(selectedCompare.size>=3){e.target.checked=false;toast('비교는 최대 3곳까지 할 수 있어요.');return;}selectedCompare.add(id);}else selectedCompare.delete(id);
  renderComparison();
});
document.querySelector('.tabs').addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  const tabs=[...document.querySelectorAll('[data-tab]')],idx=tabs.indexOf(document.activeElement);if(idx<0)return;
  e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?2:(idx+(e.key==='ArrowRight'?1:2))%3;switchTab(tabs[next].dataset.tab,true);
});
syncInputs();renderRecommendations();renderFavorites();
if(storageFailed)toast('브라우저 저장소를 사용할 수 없어 이번 화면에서만 유지돼요.');
