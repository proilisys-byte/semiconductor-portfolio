const programList=[
['반도체 산업과 생태계','신입사원, 비전공자','2~4시간','기존 강의','스마트폰 속 칩을 출발점으로 설계, 소재, 장비, 제조, 패키징 기업의 역할을 직무 카드로 연결합니다.','반도체 공급망과 나의 직무 지도'],
['8대 공정과 핵심 장비','신입사원, 기술직','7시간','개발 교안','공정마다 장비가 하는 일과 관리 항목을 짚고, 앞 공정의 이상이 뒤 공정에 남기는 흔적을 토론합니다.','공정별 핵심 품질특성(CTQ) 정리표'],
['FAB 직무 입문','제조기업 신입사원','21시간','개발 교안','3일간 전공정과 패키징을 연결해 익힙니다. 팀별로 FAB 모형을 만들고 물류 동선과 병목 개선안을 발표합니다.','FAB 배치 모형, 팀별 발표 자료'],
['제조 데이터로 찾는 생산성 개선 기회','생산관리자, 현장 리더','7시간','사내교육 응용','Excel에서 작업별 대기시간을 집계하고 생산 흐름을 막는 지점을 찾습니다. 개선 전후의 처리량을 비교합니다.','병목 분석표, 현장 검증 계획'],
['HBM과 첨단 패키징','반도체 입문자, 기술직','시간 협의','개발 교안','적층 구조와 TSV의 역할을 이해하고 열압착 본딩 사례에서 정렬과 접합 품질의 관계를 살펴봅니다.','접합 품질 확인 항목표'],
['생성형 AI를 활용한 품질 개선','생산, 설비, 품질 담당자','4시간','연구개발 중','가상 데이터 정리 1시간, Excel로 불량률과 손실 분석 1시간, 생성형 AI로 원인 가설 검토 1시간, 팀별 개선안 발표와 피드백 1시간으로 진행합니다.','공정별 손실 분석표, 개선 과제 제안서'],
['AI를 활용한 제조 원가절감','현장 관리자, 혁신 담당자','7시간','연구개발 중','재작업, 폐기, 대기 손실을 구분합니다. 생성형 AI가 정리한 절감 기회를 Excel에서 검산하고 중복 집계 여부를 확인합니다.','손실 원인별 비용 분석표, 절감 효과 산출서'],
['제조기업 AX 과제 발굴 워크숍','경영진, 부서장, 실무자','4~8시간','신규 제안','업무 흐름을 그려 반복 작업을 찾고 AI 적용 가능성, 데이터 준비 수준, 현장 위험과 기대 효과를 검토합니다.','과제 우선순위표, 소규모 검증 계획서'],
['AI를 활용한 ISO 품질경영 및 심사 대응','품질 담당자, 내부심사원','시간 협의','연구개발 중','가상 부적합 사례를 읽고 생성형 AI가 작성한 시정조치 초안에서 근거가 부족한 부분을 찾습니다.','시정조치 검토표, 효과 확인 계획']
];
function courseRows(items,firstOpen){return items.map(([t,w,h,kind,d,r],i)=>`<details ${firstOpen && i===0?'open':''}><summary><span>${t}<small>${kind}  /  ${h}</small></span>${plus}</summary><p><b>${w}</b><br>${d}</p><p><b>결과물</b>　${r}</p></details>`).join('')}
$('#courses').innerHTML=courseRows(programList.slice(0,5),true);
$('#researchList').innerHTML=courseRows(programList.slice(5),false);
const projectNotes=[
['생산관리 책임자로서 MES 실적을 분석하고 대기와 재작업을 줄이기 위한 작업 단위와 일정을 조정했습니다.','2023년 개선 전후의 처리 능력을 비교한 결과입니다. 연간 약 13억 원은 재직 당시 보고한 절감액입니다. 세부 원가 항목과 산식은 공개 자료에 포함하지 않았습니다.','작업 시작과 종료 시각만으로 대기 원인을 판단할 수 있을까요? 이전 공정 완료 시점과 재작업 이력을 함께 봅니다.'],
['신축 전담팀의 생산관리 실무 리더로서 라인 준비, 공정 적합성 평가, 단계별 생산 확대에 참여했습니다.','월 8만 장은 FAB에서 생산을 마친 웨이퍼 수입니다. 웨이퍼 전기검사(EDS) 운영 규모인 월 15만 장과 구분합니다.','장비별 처리 능력과 필요한 인원을 표로 작성하고 목표 생산량을 제한하는 공정을 찾습니다.'],
['칩 보관소의 재고와 위치를 연결하고, 작업자가 재고를 찾는 절차를 재구성했습니다.','한 건당 111초를 줄였습니다. 111초를 기존 140초로 나누면 약 79.3%입니다. 하루 전체 비효율 시간은 별도로 측정한 지표입니다.','탐색 건수가 다르면 절감 시간은 얼마나 달라질까요? 아래 실습에서 직접 계산해 보세요.'],
['포장 용기와 부자재 사용 방식, 작업 순서와 이동 동선을 함께 개선했습니다.','2020년 기준 연간 절감액과 하루 단축 시간을 각각 표시했습니다. 시간 절감액을 금액에 다시 더하지 않습니다.','포장 단위를 바꿀 때 비용과 함께 확인해야 할 품질 기준과 고객 요구사항을 정리합니다.'],
['생산 현장에서 반복 입력하는 항목을 찾아 자동화 전후의 작업 시간을 비교했습니다.','같은 이틀 기준으로 18분을 줄였습니다. 기존 21분 대비 약 85.7%입니다.','반복 입력 항목과 작업자의 최종 확인이 필요한 항목을 구분합니다.'],
['생산관리 담당자로서 바코드 시스템 개발과 도입에 참여하고 현장 사용자를 교육했습니다.','기록 방식과 이력 추적 범위의 변화가 핵심 성과입니다. 투입, 이동, 재고 확인 단계의 연결 여부로 확인합니다.','바코드가 누락된 가상 작업 기록을 보고 마지막으로 확인할 수 있는 위치를 찾습니다.'],
['현장 구성원의 요청을 개선 과제로 정리하고 해결 현황과 처리량 변화를 확인했습니다.','요청 84건 중 70건을 해결했습니다. 해결률 83.3%와 처리량 증가율 34.5%는 서로 다른 지표입니다.','빈도와 영향도를 기준으로 현장 요청을 분류하고 조치 후 확인할 지표를 선정합니다.']
];
function caseInfo(i){return projectNotes[i].map((v,n)=>'<h3>'+['제가 맡은 역할','성과를 확인한 기준','수업에서 다루는 질문과 활동'][n]+'</h3><p>'+v+'</p>').join('')}
const decks=[
['반도체 산업과 생태계',
['스마트폰의 칩은 누가 만들까요?','설계사는 기능과 회로를 정하고, 파운드리는 설계에 따라 웨이퍼에 회로를 구현합니다. 한 회사가 두 역할을 맡는 경우도 있습니다.','설계  /  웨이퍼 제조  /  조립과 검사'],
['장비 회사는 언제 참여할까요?','공정 기술자는 웨이퍼에 필요한 막의 두께를 정합니다. 장비 기술자는 그 두께를 일정하게 만들 수 있도록 장비의 상태를 관리합니다.','제품 요구사항과 장비 조건을 연결합니다.'],
['내 직무는 어디와 연결될까요?','막 두께가 기준을 벗어났습니다. 생산 담당자는 대상 LOT을 확인하고, 공정과 장비 담당자는 측정값과 작업 이력을 대조합니다.','토론 과제  /  각 직무가 먼저 확인할 기록 한 가지씩 고르기']],
['반도체 8대 공정',
['웨이퍼 위에 어떻게 회로를 그릴까요?','웨이퍼 제조, 산화, 포토, 식각, 증착과 이온주입, 금속 배선, 전기검사, 패키징으로 나누어 봅니다. 실제로는 여러 단계가 반복됩니다.','포토로 표시하고 식각으로 깎아 냅니다.'],
['식각 후 선폭이 달라졌다면','식각 직전 감광막 패턴의 폭과 식각 후 패턴의 폭을 비교합니다. 어느 단계에서 차이가 생겼는지부터 좁힙니다.','같은 위치, 같은 측정 기준으로 비교합니다.'],
['현장 판단 연습','식각 후 선폭만 확보한 상황입니다. 포토 단계의 영향과 식각 조건의 영향을 구분하려면 어떤 기록이 추가로 필요할까요?','활동  /  전후 측정값, 장비 번호, 작업 시각을 한 표로 정리하기']],
['FAB 생산관리와 병목',
['웨이퍼가 머무는 시간','작업 자체에 걸리는 시간과 다음 장비를 기다리는 시간을 구분합니다. 작업 완료 시각과 다음 공정 시작 시각의 차이를 확인합니다.','생산 흐름을 LOT 단위로 따라갑니다.'],
['대기시간을 계산해 보세요.','앞 공정은 오전 9시에 끝났고 다음 공정은 오전 10시 20분에 시작했습니다. 그 사이 이동에 10분이 걸렸습니다.','가상 사례  /  간격 80분 중 이동을 제외하면 70분'],
['70분 전체를 줄일 수 있을까요?','검사 승인 대기나 필수 냉각 시간이 포함됐는지 살펴봅니다. 대기 사유를 분류한 뒤 줄일 수 있는 구간을 찾습니다.','실습  /  필수 시간과 개선 가능한 시간을 구분하기']],
['HBM과 첨단 패키징',
['여러 층의 메모리를 연결하는 이유','HBM은 여러 메모리 칩을 쌓아 폭넓은 데이터 통로를 구성합니다. 칩 내부를 통과하는 전극과 층 사이 접합부를 나누어 살펴봅니다.','TSV는 칩을 위아래로 관통하는 전기 통로입니다.'],
['열압착 본더의 역할','미세한 접점을 맞추고 열과 압력을 가해 연결합니다. 칩의 위치와 기울기, 온도와 하중 이력을 함께 살펴봅니다.','정렬 오차가 접합 품질에 미치는 영향을 생각합니다.'],
['접합 불량을 조사한다면','한쪽 가장자리에서 불량이 반복됩니다. 불량 위치 지도와 장비의 정렬 기록을 겹쳐 보고 같은 패턴이 반복되는지 확인합니다.','토론  /  위치만으로 원인을 단정하기 어려운 이유 설명하기']],
['생성형 AI와 품질관리 7가지 도구',
['어떤 도구를 먼저 쓸까요?','체크시트로 기록하고 층별로 나눕니다. 파레토도는 우선순위, 특성요인도는 원인 가설, 히스토그램은 분포, 산점도는 관계, 관리도는 시간에 따른 변화를 살핍니다.','먼저 해결할 질문을 정한 뒤 도구를 고릅니다.'],
['같은 데이터, 다른 파레토도','불량 건수는 포토 50건, 식각 30건, 박막 20건입니다. 손실액은 각각 50만 원, 120만 원, 30만 원입니다.','손실액 누적 비율  /  식각 60%, 포토까지 85%, 전체 100%'],
['AI의 분석을 검토하는 방법','AI에 관측 사실과 원인 가설을 따로 정리하도록 요청합니다. 불량 건수와 손실액은 재계산하고 원인에 대한 설명은 설비별 이력으로 검증합니다.','과제  /  가설을 기각할 수 있는 근거 한 가지 찾기']],
['제조 데이터 기반 원가절감',
['작업시간은 얼마나 줄었나요?','실제 칩 재고 전산화 사례에서 한 건의 탐색 시간은 140초에서 29초로 줄었습니다. 하루 60건을 처리한다고 가정합니다.','111초 × 60건 = 하루 111분'],
['시간에 시급을 곱하면 될까요?','절약된 111분을 다른 업무에 쓰면 추가 업무를 할 여력이 생깁니다. 급여 지급액에 변화가 없다면 실제 지출액은 그대로입니다.','생산 여력 확보와 비용 절감을 구분합니다.'],
['어떤 근거가 필요할까요?','같은 물량을 처리할 때 줄어든 잔업비와 외주비를 비교합니다. 새 시스템의 운영비를 빼고 다른 효과와 겹치는 항목을 제외합니다.','활동  /  개선 효과별 증빙 자료를 한 장에 정리하기']]
];
$('#decks').innerHTML=decks.map(([t],i)=>i===4?"":`<button data-deck="${i}">${t}${plus}</button>`).join('');
function deck(i){
 const [name,...slides]=decks[i];let page=0;
 dlg.classList.add('large');openDlg(`<div class="inside book"><h2 id="dialogtitle">${name}</h2><div class="slide" aria-live="polite"></div><div class="pager"><button>이전</button><b></b><button>다음</button></div></div>`);
 const [back,next]=all('.pager button');
 function turn(){let [q,txt,hint]=slides[page];$('.slide').innerHTML=`<div class="kicker">FAB Classroom</div><h3>${q}</h3><p>${txt}</p><strong>${hint}</strong>`;$('.pager b').textContent=(page+1)+' / '+slides.length;back.disabled=page===0;next.disabled=page===slides.length-1}
 back.onclick=()=>{page--;turn()};next.onclick=()=>{page++;turn()};turn()
}
all('[data-deck]').forEach(b=>b.onclick=()=>deck(+b.dataset.deck));
const rows=[['포토',5000,50,10000],['식각',2000,30,40000],['박막',4000,20,15000]];
const fmt=x=>x.toLocaleString('ko-KR',{maximumFractionDigits:2});
const matrix=[['공정','검사 건수','불량 건수','건당 손실액(원)'],...rows];
$('#raw').innerHTML='<table aria-label="공정별 가상 검사 데이터">'+matrix.map((row,i)=>'<tr>'+row.map(x=>i?'<td>'+fmt(x)+'</td>':'<th>'+x+'</th>').join('')+'</tr>').join('')+'</table>';
const observations=[
['포토에서 불량 50건이 나왔습니다.','전체 불량 100건의 절반입니다. 포토는 검사량도 가장 많습니다. 각 공정에서 검사한 수량을 반영하면 순위가 어떻게 달라질까요?'],
['식각 불량률은 1.5%입니다.','식각은 2,000건 중 30건, 포토는 5,000건 중 50건이 불량입니다. 식각의 불량률이 포토보다 0.5%p 높습니다. 이제 건당 손실까지 살펴보세요.'],
['식각이 손실액의 60%를 차지합니다.','식각은 한 건에 4만 원씩 30건, 총 120만 원의 손실이 생겼습니다. 비용이 목표라면 식각부터 조사하되 실제로 줄일 수 있는 금액과 개선 비용을 함께 봅니다.']
];
function graph(k){
 const data=rows.map(([name,n,d,c])=>[name,[d,d/n*100,d*c/10000][k]]).sort((a,b)=>b[1]-a[1]);
 $('#plot').innerHTML=data.map(([name,v])=>`<div><b>${name}</b><span><i style="width:${100*v/data[0][1]}%"></i></span><strong>${fmt(v)}${['건','%','만 원'][k]}</strong></div>`).join('');
 $('#insight').textContent=observations[k][0];$('#lesson').textContent=observations[k][1];
 all('.modes button').forEach((b,i)=>b.setAttribute('aria-pressed',String(k===i)))
}
all('.modes button').forEach((b,i)=>b.onclick=()=>graph(i));graph(0);
const promptText='다음 교육용 가상 데이터로 공정별 불량률, 손실액, 손실액 누적 비율을 계산하고 손실액이 큰 순서로 정렬해 주세요. 관측된 사실과 원인 가설을 분리하고, 가설마다 추가로 필요한 데이터와 기각 조건을 적어 주세요. 이 자료만으로 확정할 수 없는 원인은 명시해 주세요.\n\n'+matrix.map(r=>r.join(', ')).join('\n');
$('#aiwork').onclick=()=>{
 dlg.classList.add('large');openDlg(`<div class="inside book"><div class="eyebrow">Manufacturing Lab</div><h2 id="dialogtitle">AI 분석에서 현장 검증까지</h2><p>공개용 가상 데이터로 구성한 실습 예시입니다. 이 페이지에서 외부 AI로 데이터를 전송하지 않습니다.</p>
 <h3>분석 요청문</h3><div class="prompt">${promptText}</div><button class="textlink" id="copyPrompt">요청문과 데이터 복사</button><span id="copied" role="status"></span>
 <h3>AI 답변 예시와 수치 검산</h3><table><thead><tr><th>공정</th><th>불량률</th><th>손실액</th><th>누적 비율</th></tr></thead><tbody><tr><td>식각</td><td>1.5%</td><td>120만 원</td><td>60%</td></tr><tr><td>포토</td><td>1%</td><td>50만 원</td><td>85%</td></tr><tr><td>박막</td><td>0.5%</td><td>30만 원</td><td>100%</td></tr></tbody></table>
 <p>식각의 손실액은 30건 × 4만 원 = 120만 원입니다. 포토 손실까지 더하면 전체 200만 원 중 170만 원으로 누적 비율은 85%입니다.</p>
 <h3>현장 판단 퀴즈</h3><p>“식각 손실이 가장 크므로 특정 장비가 원인입니다.” 이 결론을 채택하시겠습니까?</p>
 <div class="modes quiz"><button aria-pressed="false">장비 원인 확정</button><button aria-pressed="false">추가 검증 필요</button></div><div id="feedback" aria-live="polite"></div>
 <h3>개선 과제 제안서 예시</h3><p>식각 불량을 장비별로 나눠 조사합니다. 품질 담당자는 제품군과 검사 기준을 맞추고, 설비 담당자는 정비 전후 이력을 확인합니다. 개선 전후 같은 기간의 불량률과 실제 손실액을 비교해 효과를 판정합니다.</p><a class="primary btn report" href="worksheet.txt?v=2" download="식각_개선과제_실습지.txt">실습지와 검증 예시 내려받기</a></div>`);
 $('#copyPrompt').onclick=async()=>{try{await navigator.clipboard.writeText(promptText);$('#copied').textContent=' 복사했습니다.'}catch{let r=document.createRange();r.selectNodeContents($('.prompt'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copied').textContent=' 선택한 내용을 복사해 주세요.'}};
 all('.quiz button').forEach((b,i)=>b.onclick=()=>{all('.quiz button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));$('#feedback').textContent=(i?'맞습니다. ':'이 표에는 장비별 정보가 없습니다. ')+'특정 장비에 불량이 집중됐다는 설명은 가설입니다. 같은 제품과 기간에 장비별 검사 수량을 맞춰 비교하세요. 차이가 반복되지 않으면 다른 원인을 조사합니다.'});
};
function switchLab(id){
 all('[data-lab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lab===id)));
 all('.experiment').forEach(p=>p.hidden=p.id!==id)
}
all('[data-lab]').forEach(b=>b.onclick=()=>switchLab(b.dataset.lab));
function timeSavings(){
 calc();const days=+$('#days').value;$('#ndays').textContent=days+'일';
 const t=111*(+$('#count').value)*days/3600;
 $('#annual').textContent='월 '+fmt(t)+'시간, 연간 '+fmt(t*12)+'시간 절약 예상 (12개월 기준)'
}
$('#count').oninput=$('#days').oninput=timeSavings;timeSavings();
function simulator(id,title,desc,formula,fields,compute){
 const root=$('#'+id);
 root.innerHTML=`<div><h3>${title}</h3><p>${desc}</p><p class="note">교육용 가정값으로 계산합니다.</p><details><summary>계산 방법과 해석 ${plus}</summary><p>${formula}</p></details></div><div class="lab">${fields.map(([label,unit,min,max,step,v],i)=>`<label for="${id+i}">${label}<output for="${id+i}"></output></label><input type="range" id="${id+i}" min="${min}" max="${max}" step="${step}" value="${v}">`).join('')}<div class="saving" aria-live="polite"></div></div>`;
 const controls=[...root.querySelectorAll('input')];
 function update(){const vals=controls.map((el,i)=>{el.previousElementSibling.querySelector('output').textContent=fmt(+el.value)+fields[i][1];return +el.value});
 const [name,val]=compute(...vals);root.querySelector('.saving').innerHTML=name+'<strong>'+val+'</strong>'}
 root.oninput=update;update()
}
simulator('yieldlab','불량률이 낮아지면 얼마나 절약될까요?','월 생산량을 고정하고 개선 전후 불량률과 한 건의 손실액을 바꿔 보세요.','월 생산량 × (개선 전 불량률 − 개선 후 불량률) × 건당 손실액으로 계산합니다. 개선 활동의 투입 비용은 별도입니다.',[['월 생산량','개',1000,100000,1000,20000],['개선 전 불량률','%',0,10,0.1,3],['개선 후 불량률','%',0,10,0.1,2],['건당 손실액','원',1000,100000,1000,10000]],(n,a,b,c)=>[b>a?'월 손실 증가액':'월 손실 감소액',fmt(Math.round(n*Math.abs(a-b)/100*c))+'원']);
simulator('oee','설비가 돌아가면 모두 생산 시간일까요?','가동 중에도 속도가 느려지거나 불량이 발생하면 양품을 생산한 비율이 낮아집니다. 세 가지 조건을 바꿔 보세요.','OEE = 시간가동률 × 성능가동률 × 양품률입니다. 예를 들어 90%, 95%, 98%이면 0.90 × 0.95 × 0.98 = 83.79%입니다.',[['시간가동률','%',0,100,1,90],['성능가동률','%',0,100,1,95],['양품률','%',0,100,0.1,98]],(a,b,c)=>['설비종합효율(OEE)',fmt(a*b*c/10000)+'%']);
simulator('cost','어떤 손실을 줄여야 할까요?','월간 재작업비, 폐기비, 대기 비용 중 서로 중복되지 않는 항목을 합산하고 예상 개선율을 적용해 보세요.','(재작업비 + 폐기비 + 대기 비용) × 개선율입니다. 잠재 절감액이며, 실제 절감액은 지출 내역과 개선 비용을 확인한 후 계산합니다.',[['월 재작업비','만 원',0,5000,50,600],['월 폐기비','만 원',0,5000,50,900],['월 대기 비용','만 원',0,5000,50,500],['예상 개선율','%',0,100,1,15]],(a,b,c,d)=>['월 잠재 절감액',fmt((a+b+c)*d/100)+'만 원']);
const plans=[
['생산성 향상','MES 공정별 시작 및 종료 시각','대기시간이 긴 LOT 분류','필수 대기 사유를 제외한 뒤 실제 처리량 변화 확인'],
['불량 개선','제품별 검사량, 불량 유형, 발생 위치','불량 원인 가설과 추가 확인 항목 제안','제품 구성을 맞춘 뒤 장비별 불량률 비교'],
['설비효율 향상','정지 시각, 복구 시각, 보전 일지','반복 정지 사유 요약','설비 담당자가 원문과 대조한 후 정지시간 변화 확인'],
['제조 원가절감','재작업 시간, 자재 폐기량, 단가','손실 항목 분류와 중복 후보 탐색','재무 담당자와 증빙을 대조하고 실제 지출 차이 확인'],
['ISO 심사 대응','비식별 부적합 기록과 조치 이력','시정조치 초안과 누락 근거 정리','품질 책임자가 원인과 효과 검증 기록을 확인하고 승인']
];
$('#challenge').innerHTML=plans.map(([name],i)=>`<option value="${i}">${name}</option>`).join('');
function selectPlan(){$('#plan').innerHTML=plans[+$('#challenge').value].slice(1).map((v,i)=>'<div><b>'+['필요 데이터','AI 활용 제안','현장 검증'][i]+'</b>'+v+'</div>').join('')}
$('#challenge').onchange=selectPlan;selectPlan();
