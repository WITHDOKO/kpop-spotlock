'use strict';
const $=s=>document.querySelector(s);
const langQuery=new URLSearchParams(location.search).get('lang');
let lang=['ko','en'].includes(langQuery)?langQuery:(navigator.language.toLowerCase().startsWith('ko')?'ko':'en');
const en={
 a1:'In a text-only chat you can ask for a timed editing brief and a checklist. A review MP4 requires a compatible assistant with access to the source file, code execution, and local video decoding and encoding tools. Skill support varies by setup.',
 a2:'This page only plays the demo. It never asks for your source video. Use approved footage in your own workspace and check the data settings of your chosen AI service before sharing it.',
 a3:'The skill tells the assistant to pause edits when the skin is hidden, track from both directions and inspect the first visible frame. A person still needs to review uncertain frames.',
 a4:'Sales are not open. The planned price is US$7 per month for the skill and updates. Your AI subscription and video software are separate. Billing, cancellation, and refund details will be available before checkout opens.'
};
document.querySelectorAll('[data-i]').forEach(el=>{if(el.textContent)en[el.dataset.i]=el.textContent});
const ko={
 demo:'시연',how:'사용 방법',price:'가격',tag:'AI 영상 피부 보정 스킬',h1:'잡티 한 점만.',h2:'표정은 그대로.',
 lead:'어느 쪽 볼의 어떤 잡티인지 AI에게 말해 보세요. 피부결과 조명, 표정을 살리면서 지정한 부분만 따라가도록 안내합니다.',
 watch:'공식 영상 보기',for:'지원 환경',before:'보정 전',after:'보정 후',source:'AI로 만든 가상 모델',noteTitle:'수정 요청 한 줄로 시작하세요.',brief:'어디를 얼마나 바꿀지, 어떤 부분은 그대로 둘지 정해 주세요. 상황별 예시를 골라 복사할 수 있습니다.',
 ex0:'잡티 한 점',ex1:'가려진 순간',ex2:'강도 조절',sample:'요청 예시',copy:'문구 복사',
 st1:'스킬 추가',st1p:'ZIP 압축을 풀고 kpop-spotlock 폴더를 사용 중인 AI 도구의 스킬 폴더에 추가하세요.',
 st2:'수정할 부분 지정',st2p:'작업 환경에서 원본 영상을 열고 보정할 부분과 유지할 영역을 알려주세요.',
 st3:'검토본 확인',st3p:'검토용 MP4와 확인이 필요한 프레임을 함께 살펴보세요. 텍스트 채팅에서는 편집 지시서와 검수표를 요청할 수 있습니다.',
 test:'확대 비교',proofTitle:'같은 프레임을 더 가까이.',proof:'가상의 성인 모델을 담은 4초 영상입니다. AI가 스킬을 읽고 이 컷에 맞춘 코드와 로컬 영상 도구로 보정했습니다. 공식 영상의 스캔 효과는 전후 비교를 위한 연출입니다.',
 limits:'이번 테스트는 한 컷의 잡티 한 점을 다룹니다. 조명이 달라지거나 얼굴이 가려지거나 여러 명이 등장하는 장면은 별도 확인이 필요합니다.',
 plan:'출시 예정 구독 요금',per:'/ 월',planTitle:'편집자 1인용 구독',includes:'Markdown 문서 4개가 담긴 스킬 ZIP과 업데이트를 제공합니다. AI 서비스와 영상 도구는 별도입니다.',
 pre:'출시 준비 중 · 현재 결제는 열려 있지 않습니다.',
 q1:'채팅만으로도 영상을 보정할 수 있나요?',a1:'텍스트 채팅에서는 구간별 편집 지시서와 검수표를 요청할 수 있습니다. 검토용 MP4를 만들려면 원본 파일 접근, 코드 실행, 영상 디코딩과 인코딩을 지원하는 환경이 필요합니다. 스킬 지원 여부도 미리 확인하세요.',
 q2:'이 페이지에 영상을 올려야 하나요?',a2:'이곳에서는 시연 영상만 재생합니다. 편집 권한을 확보한 원본을 본인의 작업 환경에서 사용하고, AI 서비스의 데이터 설정을 먼저 확인하세요.',
 q3:'마이크에 볼이 가려지면 어떻게 하나요?',a3:'가려진 부분은 보정을 멈추고, 앞뒤로 추적해 다시 보이는 첫 프레임을 확인하도록 안내합니다. 판단이 어려운 프레임은 사람이 직접 확인해야 합니다.',
 q4:'지금 결제할 수 있나요?',a4:'아직 판매 전입니다. 스킬과 업데이트를 월 7달러에 제공할 예정이며 AI 이용료와 영상 소프트웨어 비용은 포함되지 않습니다. 결제·해지·환불 조건은 판매 시작 전에 안내합니다.',
 filmCaption:'공식 영상 · 1분',direct:'MP4 열기'
};
const notes={
 en:['Remove just the red spot on the performer’s right cheek. Keep the pores, cheek highlight and expression. Leave the neck untouched.','Pause the retouch when the microphone covers the spot. Check the first visible frame after it moves away and flag uncertain frames by timecode.','From 00:12 to 00:14, reduce the existing cheek correction by 20%. Keep the rest of the approved edit and export a separate review MP4.'],
 ko:['남자 배우 본인 기준 오른쪽 볼의 붉은 뾰루지 한 점만 지워줘. 모공과 광대의 빛, 표정은 살리고 목은 그대로 둬.','마이크에 잡티가 가려지면 보정을 멈춰줘. 다시 보이는 첫 프레임부터 확인하고, 판단이 어려운 부분은 시간으로 표시해 줘.','12초부터 14초 직전까지 기존 볼 보정만 20% 줄여줘. 나머지 승인된 부분은 그대로 두고 검토용 MP4를 따로 만들어 줘.']
};
let example=0,processed=false,zoom=false,frame=24,ready=false;
const src=$('#source'),stage=$('#stage'),ctx=stage.getContext('2d'),pic=$('#picture'),seek=$('#seek'),film=$('#film'),screenDlg=$('#screen');
const choice=(a,b)=>lang==='ko'?b:a;
function exampleSelect(n){
 example=n;$('#quote').textContent=notes[lang][n];$('#copyStatus').textContent='';
 document.querySelectorAll('[data-example]').forEach((e,i)=>e.setAttribute('aria-pressed',i===n));
}
function updateText(){
 document.documentElement.lang=lang; document.title='KPOP SPOTLOCK — '+choice('Targeted skin retouching for video','AI 영상 피부 보정 스킬');
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=(lang==='ko'?ko:en)[e.dataset.i]);
 $('#zoom').setAttribute('aria-label',choice('Zoom detail','잡티 부위 확대'));
 $('#fallback').alt=processed?choice('AI portrait after retouch','가상 모델 보정 후'):choice('AI portrait before retouch','가상 모델 보정 전');
 $('#lang span').textContent=lang.toUpperCase();
 $('#lang').setAttribute('aria-label',choice('한국어로 보기','View in English'));
 $('#menu').setAttribute('aria-label',choice('Menu','메뉴'));$('#close').setAttribute('aria-label',choice('Close','닫기'));
 $('.tabs').setAttribute('aria-label',choice('Comparison','전후 비교'));seek.setAttribute('aria-label',choice('Frame','프레임'));
 $('#file').href='product-'+lang+'.mp4';
 exampleSelect(example); render(frame);playerLabel();
}
$('#lang').onclick=()=>{lang=lang==='ko'?'en':'ko';updateText();const u=new URL(location.href);u.searchParams.set('lang',lang);try{history.replaceState(null,'',u)}catch{}};
const menu=$('#menu'), nav=$('#nav');
function menuChange(isOpen){nav.classList.toggle('active',isOpen);menu.setAttribute('aria-expanded',isOpen)}
menu.onclick=()=>menuChange(!nav.classList.contains('active'));document.addEventListener('click',e=>{if(!menu.contains(e.target))menuChange(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('active')){menuChange(false);menu.focus()}});
function playerLabel(){
 $('#run use').setAttribute('href',src.paused?'#play':'#pause');
 $('#run').setAttribute('aria-label',src.paused?choice('Play sample','시연 재생'):choice('Pause sample','시연 정지'));
}
function render(n){
 frame=Math.min(95,Math.max(0,n));
 const x=markerXY[2*frame],y=markerXY[2*frame+1];
 if(ready&&src.readyState>=2&&!src.seeking){
   const q=processed?1080:0;
   if(zoom)ctx.drawImage(src,q+x-180,y-190,360,380,0,0,1080,1140);
   else ctx.drawImage(src,q,0,1080,1140,0,0,1080,1140);
 }
 $('.spot').style.left=(x/10.8)+'%';$('.spot').style.top=(y/11.4)+'%';
 seek.value=frame;seek.style.setProperty('--progress',(frame/95*100)+'%');
 $('#clock').textContent='00:0'+Math.floor(frame/24)+':'+String(frame%24).padStart(2,'0');
 seek.setAttribute('aria-valuetext',choice('Frame ','프레임 ')+(frame+1)+' / 96');
}
function setSide(v){
 processed=v;$('#raw').setAttribute('aria-pressed',!v);$('#clean').setAttribute('aria-pressed',v);
 pic.classList.toggle('after',v);$('#fallback').src=v?'finish.jpg':'cover.jpg';
 $('#fallback').alt=v?choice('AI portrait after retouch','가상 모델 보정 후'):choice('AI portrait before retouch','가상 모델 보정 전');
 render(frame);
}
$('#raw').onclick=()=>setSide(false);$('#clean').onclick=()=>setSide(true);
$('#zoom').onclick=()=>{zoom=!zoom;pic.classList.toggle('macro',zoom);$('#zoom').setAttribute('aria-pressed',zoom);$('#zoom use').setAttribute('href',zoom?'#cross':'#plus');render(frame)};
function requestFrame(){
 if(!src.paused && !src.ended){if(src.requestVideoFrameCallback)src.requestVideoFrameCallback((t,data)=>{if(!src.paused&&!src.seeking)render(Math.round(data.mediaTime*24));requestFrame()});else requestAnimationFrame(()=>{if(!src.paused&&!src.seeking)render(Math.floor(src.currentTime*24));requestFrame()})}
}
function initPlayer(){if(ready)return;ready=true;src.currentTime=(frame+.05)/24}
src.addEventListener('loadedmetadata',initPlayer);
src.onseeked=()=>render(Math.floor(src.currentTime*24+.001));
src.onloadeddata=()=>{if(!src.seeking)render(Math.floor(src.currentTime*24))};
src.onplay=()=>{playerLabel();requestFrame()};src.onpause=playerLabel;
src.onended=()=>{render(95);playerLabel()};
function fallbackOnly(){ready=false;stage.hidden=true;$('#zoom').hidden=true;$('#zoom').style.display='none';$('.control').style.display='none';$('.spot').style.display='none'}
src.onerror=fallbackOnly;
$('#run').onclick=async()=>{if(!src.paused){src.pause();return}if(frame>=95)src.currentTime=0;try{await src.play()}catch(e){if(e.name!=='AbortError')fallbackOnly()}};
seek.oninput=()=>{src.pause();frame=Number(seek.value);src.currentTime=(frame+.05)/24;seek.style.setProperty('--progress',(frame/95*100)+'%')};
document.querySelectorAll('[data-example]').forEach(e=>e.onclick=()=>exampleSelect(+e.dataset.example));
let copiedTimer;$('#copyBtn').onclick=async()=>{
 clearTimeout(copiedTimer);
 const t=$('#quote');try{await navigator.clipboard.writeText(t.textContent);$('#copyBtn span').textContent=choice('Copied','복사 완료')}
 catch{const range=document.createRange();range.selectNodeContents(t);const s=getSelection();s.removeAllRanges();s.addRange(range);$('#copyStatus').textContent=choice('Text selected. Use Copy.','선택한 문구를 복사하세요.')}
 copiedTimer=setTimeout(()=>{$('#copyBtn span').textContent=choice('Copy prompt','문구 복사')},2400);
};
$('.filmOpen').onclick=()=>{src.pause();screenDlg.showModal();film.src=$('#file').href;film.play().catch(()=>{});$('#close').focus()};
$('#close').onclick=()=>screenDlg.close();screenDlg.onclose=()=>{film.pause();film.removeAttribute('src');film.load()};
screenDlg.onclick=e=>{if(e.target===screenDlg)screenDlg.close()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){src.pause();film.pause()}});
updateText();setSide(false);
if(src.readyState>=1)initPlayer();else if(src.error)fallbackOnly();
if(['127.0.0.1','localhost'].includes(location.hostname)&&location.port==='47831'){
 let revision,checking=false;
 async function refresh(){if(document.hidden||checking||!src.paused||screenDlg.open)return;checking=true;
 try{const res=await fetch('/__revision',{cache:'no-store'});if(!res.ok)return;const {revision:r}=await res.json();if(r&&revision&&r!==revision)location.reload();revision=r}catch{}finally{checking=false}}
 refresh();setInterval(refresh,3500);
}
