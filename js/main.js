
const SLIDES=[
  {id:'s-hero',label:'Início'},{id:'s-about',label:'Empresa'},
  {id:'s-ff',label:'Free Flow'},{id:'s-portico',label:'Pórtico'},
  {id:'s-infra',label:'Infraestrutura'},
  {id:'s-arch-sticky',label:'Equipamentos'},{id:'s-lidar',label:'LIDAR 360°'},
  {id:'s-ocr',label:'OCR'},{id:'s-eixo',label:'Câmera de Eixo'},
  {id:'s-rfid',label:'RFID'},
  {id:'s-proc',label:'Processamento'},
  {id:'s-dashboard',label:'Validação N2'},{id:'s-n3',label:'N3'},
  {id:'s-platform',label:'Plataforma'},{id:'s-redund',label:'Redundância'},
  {id:'s-intel',label:'Inteligência'},{id:'s-video',label:'Na Prática'},
  {id:'s-impact',label:'Impacto'},
  {id:'s-end',label:'Conclusão'},
];

const ARCH_STEPS=[
  {label:'Arquitetura · Visão Geral',title:'Layout de Equipamentos',
   desc:'Dois sentidos, duas faixas e acostamento cobertos por rede integrada de sensores — cada um acionado via gatilho inteligente do LIDAR 360°.',
   layer:null,eqImg:null,eqSub:'',eqTitle:'Layout Completo',
   eqDesc:'Distribuição top-down dos sensores sobre as faixas e acostamento.',specs:[],appImg:null},
  {label:'Sensor 01 · Gatilho Principal',title:'Sensor LIDAR 360°',
   desc:'Cria identificador único por veículo. Define pontos de gatilho inteligentes sincronizando todos os sensores com base no percurso real do veículo.',
   layer:'layer-lidar',eqImg:'assets/images/img018.jpg',eqSub:'VANJEE Technology',
   eqTitle:'LIDAR 360°',eqDesc:'Varredura completa da pista. Perfil único por veículo com precisão centimétrica.',
   specs:['360° scan','ID único','Multi-faixa','Gatilho ativo'],appImg:null},
  {label:'Sensor 02 · Leitura de Placa',title:'OCR Frontal / Traseira',
   desc:'Câmera VIDAR com duas lentes: OCR para placa e identificação de marca, modelo e cor. Até 120 FPS, captura a 320 km/h, processamento embarcado.',
   layer:'layer-ocr',eqImg:'assets/images/img019.jpg',eqSub:'Adaptive Recognition · VIDAR',
   eqTitle:'OCR Frontal / Traseira',eqDesc:'Alta precisão em múltiplas faixas e alta velocidade.',
   specs:['120 FPS','320 km/h','Multi-faixa','IA embarcada'],appImg:'assets/images/img020.jpg'},
  {label:'Sensor 03 · Classificação',title:'Câmera de Eixo',
   desc:'Deep learning para detecção e contagem de eixos 24/7. Gera imagens reconstruídas para confirmação visual e fornece metadados de classificação.',
   layer:'layer-eixo',eqImg:'assets/images/img021.jpg',eqSub:'Axle Counter · Adaptive Recognition',
   eqTitle:'Câmera de Eixo',eqDesc:'Reconhecimento por IA — classificação precisa em qualquer condição.',
   specs:['Deep Learning','24/7','Reconstrução visual','Metadados'],appImg:'assets/images/img022.jpg'},
  {label:'Sensor 04 · Identificação TAG',title:'Antena RFID / DSRC',
   desc:'Leitura de TAGs veiculares por radiofrequência. Identificação complementar ao OCR — identificação redundante para frotas com TAG ativa.',
   layer:'layer-rfid',eqImg:'assets/images/img023.jpg',eqSub:'RFID / DSRC · ACURA',
   eqTitle:'Antena RFID',eqDesc:'TAG passiva e ativa. Opera com OCR para identificação redundante.',
   specs:['RFID','DSRC','Multi-vendor','TAG ativa/passiva'],appImg:null},
];

let archCurrent=0;
const ARCH_TOTAL=ARCH_STEPS.length;
const scroller=document.getElementById('scroller');
const dotsWrap=document.getElementById('navDots');

SLIDES.forEach((s,i)=>{
  const b=document.createElement('button');
  b.className='nav-dot';b.title=s.label;
  b.addEventListener('click',()=>{
    const el=document.getElementById(s.id);
    if(el) scroller.scrollTo({top:el.offsetTop,behavior:'smooth'});
  });
  dotsWrap.appendChild(b);
});

function renderArch(step){
  archCurrent=step;
  const d=ARCH_STEPS[step];
  document.getElementById('archStepLabel').textContent=d.label;
  document.querySelectorAll('.diag-stack img').forEach(img=>img.classList.remove('active'));
  if(d.layer){document.getElementById(d.layer).classList.add('active');}
  else{document.querySelector('.diag-stack img:first-child').classList.add('active');}
  document.querySelectorAll('.arch-dot').forEach((dot,i)=>dot.classList.toggle('on',i===step));
  document.getElementById('archCounter').textContent=`${step+1} / ${ARCH_TOTAL}`;
  document.getElementById('archPrev').disabled=(step===0);
  document.getElementById('archNext').disabled=(step===ARCH_TOTAL-1);
  const specs=d.specs.map(s=>`<span class="espec">${s}</span>`).join('');
  const appHtml=d.appImg?`<div class="eq-app-img"><img src="${d.appImg}" alt="aplicação"></div>`:'';
  const eqHtml=d.eqImg
    ?`<div class="eq-card lit"><div class="eq-img-wrap"><img src="${d.eqImg}" alt="${d.eqTitle}"></div>
       <div><div class="eq-sub">${d.eqSub}</div><div class="eq-title">${d.eqTitle}</div>
       <div class="eq-desc">${d.eqDesc}</div><div class="eq-specs">${specs}</div></div></div>${appHtml}`
    :`<div class="eq-card"><div class="eq-img-wrap" style="font-size:1.8rem;background:rgba(116,96,255,.1)">🏗️</div>
       <div><div class="eq-title">${d.eqTitle}</div><div class="eq-desc">${d.eqDesc}</div></div></div>`;
  document.getElementById('archPanel').innerHTML=`<div><h2 class="arch-step-title">${d.title}</h2>
    <p class="arch-step-desc">${d.desc}</p></div>${eqHtml}`;
}
window.archStep=(dir)=>renderArch(Math.max(0,Math.min(ARCH_TOTAL-1,archCurrent+dir)));
window.archGoTo=(i)=>renderArch(i);
renderArch(0);

function updateUI(){
  const st=scroller.scrollTop,max=scroller.scrollHeight-scroller.clientHeight;
  document.getElementById('pb').style.width=(max>0?(st/max)*100:0)+'%';
  const dots=dotsWrap.querySelectorAll('.nav-dot');
  let active=0;
  SLIDES.forEach((s,i)=>{
    const el=document.getElementById(s.id);
    if(!el) return;
    if(el.getBoundingClientRect().top<=window.innerHeight*.45) active=i;
  });
  dots.forEach((d,i)=>d.classList.toggle('active',i===active));
}
scroller.addEventListener('scroll',updateUI,{passive:true});

const revObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on');});
},{threshold:0.08,root:null});
document.querySelectorAll('.reveal').forEach(el=>revObs.observe(el));

document.addEventListener('keydown',e=>{
  const inArch=document.getElementById('s-arch-sticky').getBoundingClientRect().top>-50&&
               document.getElementById('s-arch-sticky').getBoundingClientRect().top<window.innerHeight*.5;
  if(inArch&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
    e.preventDefault();archStep(e.key==='ArrowRight'?1:-1);return;
  }
  if(!['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key)) return;
  e.preventDefault();
  let cur=0;
  SLIDES.forEach((s,i)=>{
    const el=document.getElementById(s.id);
    if(!el) return;
    if(el.getBoundingClientRect().top>=-120&&el.getBoundingClientRect().top<window.innerHeight*.5) cur=i;
  });
  const dir=(e.key==='ArrowDown'||e.key==='PageDown')?1:-1;
  const next=Math.max(0,Math.min(SLIDES.length-1,cur+dir));
  document.getElementById(SLIDES[next].id)?.scrollIntoView({behavior:'smooth'});
});

scroller.addEventListener('scroll',()=>{
  document.querySelector('nav').style.background=
    scroller.scrollTop>60?'rgba(8,8,16,.98)':'rgba(8,8,16,.92)';
  const hv=document.querySelector('.hero-vid');
  if(hv&&scroller.scrollTop<window.innerHeight)
    hv.style.transform='translateY('+scroller.scrollTop*.28+'px)';
},{passive:true});

updateUI();
console.log('%cAIVX · MLFF Documentação Técnica','color:#7460ff;font-size:1.1rem;font-weight:bold');
console.log('%c↑↓ seções | ←→ equipamentos no diagrama','color:#74d5d0;font-size:.85rem');

/* ── expostos para i18n.js ── */
window.ARCH_STEPS = ARCH_STEPS;
window.archGetCurrent = function() { return archCurrent; };
