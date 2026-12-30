const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const plus='<svg aria-hidden="true"><use href="#plus"/></svg>';
const cases=[
['생산성','웨이퍼 번인 검사(WLBI) 개선','처리 능력 35% 향상','process-0','웨이퍼 번인 검사 공정의 처리 능력을 높이고 연간 약 13억 원을 절감했습니다.','수작업 설비에서 대기와 재작업이 발생해 생산 흐름이 끊겼습니다.','2023년 제조실행시스템(MES)의 생산 실적과 LOT 이력을 분석했습니다. 대기와 재작업이 몰리는 지점을 찾아 작업 단위와 일정을 조정했습니다.',[['처리 능력','35% 향상'],['연간 원가 절감','약 13억 원']]],
['생산성','8인치 FAB 구축과 양산','월 8만 장 양산','process-1','건설 초기부터 생산관리 전담팀에 참여해 8인치 라인을 양산 체제로 전환했습니다.','신규 라인에서 공정별 생산능력과 인력 배치를 관리할 기준이 필요했습니다.','생산관리 실무를 맡아 라인 구축과 공정 적합성 평가에 참여하고, 생산계획과 병목 관리 체계를 마련해 생산량을 단계적으로 늘렸습니다. 월 8만 장은 FAB 산출량 기준입니다.',[['FAB 월 생산량','8만 장'],['운영 인력','380명']]],
['자동화','Die Bank 재고 전산화','LOT 탐색 시간 79.3% 단축','process-2','칩 재고와 보관 위치를 연결해 LOT 한 건을 찾는 시간을 140초에서 29초로 줄였습니다.','수기로 관리하던 칩 보관소에서 필요한 LOT의 위치와 수량을 확인하는 데 시간이 오래 걸렸습니다.','재고와 보관 위치를 전산화하고 탐색 순서를 바꿨습니다. 수기 작업은 84단계에서 66단계로, 하루 비효율 시간은 283분에서 105분으로 감소했습니다.',[['개선 전','140초'],['개선 후','29초']], [140,29,'초']],
['원가절감','웨이퍼 포장과 동선 개선','연간 52만 5천 달러 절감','process-3','포장 용기와 부자재 사용을 줄이고 작업 동선을 단축했습니다.','LOT 하나를 두 개의 용기에 나누어 포장하면서 자재비와 이동 시간이 발생했습니다.','포장 용기를 LOT당 2개에서 1개로 줄이고 스페이서 링을 제외했습니다. 작업 순서와 이동 동선을 함께 개선해 하루 4.7시간을 단축했습니다.',[['연간 절감액','52.5만 달러'],['업무 효율','21% 향상']]],
['자동화','WLBI 반복 입력 자동화','입력 시간 약 86% 단축','clean-0','설비 작업 조건과 LOT 정보의 입력을 자동화했습니다.','작업자가 설비마다 레시피와 LOT 정보를 반복해서 입력해야 했습니다.','수동 입력을 자동화하고 변경 전후의 입력 시간을 이틀 단위로 비교했습니다. 이틀에 21분이던 작업을 3분으로 줄였습니다.',[['개선 전','21분'],['개선 후','3분']], [21,3,'분']],
['자동화','생산 바코드 시스템 도입','LOT 이력 추적 체계 구축','clean-1','자재 투입, 이동, 재고 확인을 바코드로 연결했습니다.','수기로 기록한 자재와 LOT 정보는 입력 실수가 발생하기 쉽고 이동 이력을 파악하기 어려웠습니다.','자재, LOT, 보관 위치를 바코드로 식별하고 각 단계에서 위치와 상태를 기록하도록 했습니다. 시스템 도입과 사용자 교육을 함께 진행했습니다.',[['입력 방식','바코드 인식'],['개선 효과','오입력 감소']]],
['생산성','현장 의견 기반 개선','현장 요청 84건 중 70건 해결','clean-2','작업자의 의견을 개선 과제로 정리하고 실제 처리량 변화를 확인했습니다.','현장에서 반복되는 작업 불편을 파악하고 작업자가 직접 개선에 참여할 수 있는 방법이 필요했습니다.','현장 의견 84건을 수집해 70건을 해결했습니다. 총 처리량은 약 34.5% 늘었고 일 생산성 지표(DLP)는 21.6에서 23.6으로 높아졌습니다.',[['요청 해결률','약 83%'],['총 처리량','약 34.5% 증가']]]
];
const classes=[['삼성전자 DS부문','CL2 입문교육 「반도체 생태계 이해」','3회','123명'],['DB하이텍','직업계고 생산직 반도체 실무교육','2회','50명'],['용인특례시','시민 대상 반도체 교육','3회'],['MTS코퍼레이션','고등학교 1~3학년 반도체 기초교육','7회'],['부산 마이스터고','교원 대상 반도체 산업 및 제조공정 연수','1회'],['인천상공회의소','반도체고 1학년 기초교육','1회'],['반도체고등학교','재학생 대상 반도체 특강','1회']];
const career=[['2024 — 현재','프리랜서','반도체 전문강사, FAB 생산관리 자문','2025년 7월부터 반도체 공정과 직무를 강의하고 있습니다. 제조 현장의 AI 활용 방안을 연구하고 관련 교육과정을 기획하고 있습니다.'],['2016.09 — 2023.08','온세미','부천사업장 생산파트장(부장)','8인치 FAB 구축, 생산 인력 380명 운영, 월 15만 장 규모의 웨이퍼 전기검사(EDS) 생산과 출하를 담당했습니다.'],['1999.04 — 2016.09','페어차일드코리아반도체','생산팀 과장, TPM 운영팀 대리','MES 기반 생산관리, 전사적 생산보전(TPM) 기획 및 운영, 통계적 품질관리와 6시그마 생산혁신을 수행했습니다.'],['1990.11 — 1999.04','삼성전자','부천사업장 생산대리','4인치, 5인치 FAB의 생산 계획과 실적, 인력 운영, 품질과 환경안전을 담당했습니다.']];
const awards=[['Innovation Showcase 2016 대상','2017.01 · onsemi','혁신적이고 창의적인 아이디어로 문제점을 개선하여 MPOH 향상에 기여한 성과입니다.'],['Design Thinking Contest 2014 입상','2015.01 · 페어차일드코리아','8인치 작업 시 통증을 개선해 Engagement를 높인 사례로 입상했습니다.'],['생산 혁신상','2014.08 · 페어차일드코리아','8인치 신제품 조기 개발, Cycle time 개선 및 WIP Turn을 World Best 수준으로 향상시켜 회사의 경쟁력 향상에 기여했습니다.'],['모범상','1997.11 · 삼성전자','투철한 책임감과 도전의식으로 맡은 바 직무를 충실히 수행하며 매사에 솔선수범하고 근면성실하여 타의 모범이 되었습니다. 삼성전자 창립 28주년을 맞아 수상했습니다.']];
const forums=[['AIT기술포럼 반도체 산업과 ESG 세미나 패널','2026.11.28 · AIT기술포럼','반도체 산업과 ESG 세미나에 패널로 참여했습니다.'],['경기도 노사민정협의회 반도체·AI 간담회','2026.11.26 · 경기도 노사민정협의회','중소기업 AI 적용 과제를 논의했습니다.']];
const credentials=[['2015년 국무총리 표창',[['국무총리 표창','2015 · 국무총리','반도체 산업발전에 기여한 공로로 표창을 받았습니다.'],['전국 TPM 대회 준우승','','전국 TPM 대회에서 준우승한 수상 경력입니다.'],['사내 6시그마 생산혁신 프로젝트 대상','','사내 6시그마 생산혁신 프로젝트에서 대상을 받은 수상 경력입니다.']]],['수상 내역',awards],['전문 자격 및 인증',[['ISO 9001','선임심사원','자격을 취득했습니다.'],['ISO 14001','선임심사원','자격을 취득했습니다.'],['ISO 45001','선임심사원','자격을 취득했습니다.'],['ESG','심사원',''],['6시그마','블랙벨트 · 사내 인증',''],['채용면접관','','']]],['학력과 전문교육',[['고려사이버대학교 디지털경영학과','2008 · 경영학사',''],['AI 풀스택 6개월 과정','모두의연구소','수강했습니다.'],['창업멘토양성과정','한양대학교','수료했습니다.'],['통계적 품질관리 과정','','수료했습니다.'],['사내 리더십 과정','','수료했습니다.']]],['포럼 및 산업 활동',forums]];
function accordions(items){return items.map(([t,d],i)=>{const body=Array.isArray(d)?'<div class="awards">'+d.map(([n,m,x])=>'<div class="awarditem"><h4>'+n+'</h4>'+(m?'<span class="awardmeta">'+m+'</span>':'')+(x?'<p>'+x+'</p>':'')+'</div>').join('')+'</div>':'<p>'+d+'</p>';return '<details '+(i===0?'open':'')+'><summary>'+t+plus+'</summary>'+body+'</details>'}).join('')}
$('#cred').innerHTML=accordions(credentials);
$('.timeline').innerHTML=career.map(([date,c,r,t])=>'<article><span>'+date+'</span><h3>'+c+'</h3><b>'+r+'</b><p>'+t+'</p></article>').join('');
$('#lectures').innerHTML=classes.map(([c,d,n,p])=>'<div class="lecture"><div><b>'+c+'</b><span>'+d+'</span></div><div><b>'+n+'</b>'+(p?'<span>'+p+'</span>':'')+'</div></div>').join('');
let cat='전체',expanded=false;
const grid=$('#cards'),more=$('#more');
const filters=['전체','생산성','자동화','원가절감'];
$('.filters').innerHTML=filters.map(k=>'<button aria-pressed="'+(k===cat)+'">'+k+'</button>').join('');
function render(){
 const sub=cases.map((item,i)=>({item,i})).filter(e=>cat==='전체'||e.item[0]===cat);
 grid.innerHTML=sub.slice(0,expanded?sub.length:3).map(({item:[k,t,m,f,s],i})=>'<button class="card" data-case="'+i+'" aria-label="'+t+' 상세 보기"><div class="picture"><img src="'+f+'.webp" alt="" loading="lazy"><span>'+k+'</span></div><div class="copy"><span>'+m+'</span><h3>'+t+'</h3><p>'+s+'</p><span class="casebtn">자세히 보기 '+plus+'</span></div></button>').join('');
 more.hidden=sub.length<=3;more.setAttribute('aria-expanded',String(expanded));more.innerHTML=expanded?'프로젝트 접기 <span>−</span>':'프로젝트 더 보기 '+plus;
}
render();
more.onclick=()=>{expanded=!expanded;render();if(!expanded){$('#projects').scrollIntoView();$('.filters button').focus({preventScroll:true})}else all('.card')[3].focus({preventScroll:true})};
all('.filters button').forEach(b=>b.onclick=()=>{cat=b.textContent;expanded=false;all('.filters button').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));render()});
function setTab(id){all('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===id)));all('.panel').forEach(p=>p.hidden=p.id!==id)}
all('[data-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
function calc(){let n=+$('#count').value; $('#num').textContent=n+'회'; [['before',140],['after',29],['saved',111]].forEach(([id,v])=>{let t=v*n; $('#'+id).textContent=Math.floor(t/60)+'분'+(t%60?' '+t%60+'초':'')})}
calc();$('#count').oninput=calc;
const dlg=$('#details'),content=$('.content');
function openDlg(markup){content.innerHTML=markup;dlg.showModal();dlg.scrollTop=0;document.body.classList.add('modal')}
dlg.onclose=()=>{document.body.classList.remove('modal');content.innerHTML='';dlg.classList.remove('large')};
$('.close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
function showCase(i){
 let [tag,t,m,f,s,problem,solution,data,bars]=cases[i];
 openDlg('<img alt="" class="banner" src="'+f+'.webp"><div class="inside"><div class="eyebrow">'+tag+'</div><h2 id="dialogtitle">'+t+'</h2><div class="results">'+data.map(([key,val])=>'<div>'+key+'<b>'+val+'</b></div>').join('')+'</div><h3>현장의 과제</h3><p>'+problem+'</p><h3>개선 방법</h3><p>'+solution+'</p>'+(bars?'<div class="barplot">'+bars.slice(0,2).map((x,j)=>'<div>'+(j?'개선 후':'개선 전')+'<span><i style="width:'+100*x/bars[0]+'%"></i></span><b>'+x+bars[2]+'</b></div>').join('')+'</div>':'')+caseInfo(i)+'<p class="note">재직 당시 사내 보고 기준</p>'+(i===2?'<button id="try" class="primary">시간 절감 실습하기</button>':'')+'</div>');
 if($('#try'))$('#try').onclick=()=>{dlg.close();switchLab('practice');$('#lab').scrollIntoView();$('#count').focus({preventScroll:true})}
}
grid.onclick=e=>{let c=e.target.closest('[data-case]');if(c)showCase(+c.dataset.case)};
const email='proalismart@gmail.com';
function contact(){
 menu(false);openDlg('<div class="inside talk"><div class="eyebrow">Contact</div><h2 id="dialogtitle">강의 및 협업 문의</h2><p>반도체 교육, 제조혁신 컨설팅, 제조 AI 공동 연구를 원하시면 대상, 희망 일정, 주제를 이메일로 알려주세요.</p><div class="address"><b>성주희</b><span>경기도 용인시, 프로젝트 단위 협업</span><a href="mailto:'+email+'">'+email+'</a></div><div class="actions"><a class="btn primary" href="mailto:'+email+'?subject='+encodeURIComponent('반도체 교육 및 제조혁신 협업 문의')+'&body='+encodeURIComponent('안녕하세요, 성주희 강사님.\n\n소속 및 성함\n교육 대상 및 인원\n희망 일정 및 장소\n문의 내용\n')+'"><svg><use href="#mail"/></svg>이메일 쓰기</a><button id="copyemail"><svg><use href="#copy"/></svg>주소 복사</button></div><p id="message" aria-live="polite"></p></div>');
 $('#copyemail').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(email);ok=true}catch{let sel=window.getSelection(),range=document.createRange();range.selectNodeContents($('.address a'));sel.removeAllRanges();sel.addRange(range);try{ok=document.execCommand('copy')}catch{}}
 $('#message').textContent=ok?'이메일 주소를 복사했습니다.':'주소를 선택했습니다. 복사 기능을 이용해 주세요.'}
}
all('[data-contact]').forEach(b=>b.onclick=contact);
function menu(open){$('header').classList.toggle('open',open);$('.mobile').setAttribute('aria-expanded',String(open));$('.mobile').setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')}
$('.mobile').onclick=()=>menu(!$('header').classList.contains('open'));document.addEventListener('click',e=>{if(!e.target.closest('.mobile'))menu(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const links=all('nav a');
function active(){let current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=130).pop()||links[0];links.forEach(a=>{if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',active,{passive:true});active()
