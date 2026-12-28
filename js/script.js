const $=s=>document.querySelector(s);
const root=document.documentElement;
const themeButton=$('#themeButton');
const savedTheme=localStorage.getItem('dn-portfolio-theme');
if(savedTheme)root.dataset.theme=savedTheme;
themeButton.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('dn-portfolio-theme',root.dataset.theme)});
const nav=$('#mainNav');
$('#mobileMenu').addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
$('#year').textContent=new Date().getFullYear();
function updateClock(){const now=new Date();$('#clock').textContent=now.toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false})+' IST'}
updateClock();setInterval(updateClock,60000);
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;$('#scrollProgress').style.width=(max?scrollY/max*100:0)+'%'},{passive:true});
const details={
 flight:{category:'DATA PIPELINE · INTERACTIVE DASHBOARD',title:'Real-Time Flight Operations Intelligence Platform',summary:'An end-to-end project that tracks live aircraft activity over India and South Asia using OpenSky Network data, a Python ingestion workflow and an interactive Streamlit dashboard.',approach:'The workflow retrieves aircraft telemetry from the OpenSky Network API, validates incoming records, applies retry and deduplication safeguards, and stores the data in Supabase/PostgreSQL. GitHub Actions schedules recurring ingestion. The dashboard presents live geospatial views, operational metrics and anomaly indicators.',tools:'Python · PostgreSQL / Supabase · REST APIs · GitHub Actions · Streamlit · Plotly',links:[['Live dashboard','https://flight-intelligence-fjju36xjnnqfhduaqimhfj.streamlit.app/'],['GitHub repository','https://github.com/durga1916/flight-intelligence']]},
 retail:{category:'BUSINESS ANALYTICS · BI REPORTING',title:'Retail Sales Data Analysis',summary:'An end-to-end retail analytics project analysing 1.28M+ sales records across 10 states to understand product-category performance, profit distribution and regional trends.',approach:'Used SQL joins, aggregations and subqueries to explore sales records and identify key patterns. Built interactive Power BI dashboards to track sales performance, regional trends and month-over-month growth, then cross-validated regional data with Excel Pivot Tables and VLOOKUP.',tools:'SQL · Excel · Power BI · Data Validation · DAX',links:[['GitHub profile','https://github.com/durga1916']]}
};
const dialog=$('#caseDialog');
function openCase(key){const d=details[key];$('#dialogCategory').textContent=d.category;$('#dialogTitle').textContent=d.title;$('#dialogSummary').textContent=d.summary;$('#dialogApproach').textContent=d.approach;$('#dialogTools').textContent=d.tools;const links=$('#dialogLinks');links.replaceChildren();d.links.forEach(([label,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=label+' ↗';links.append(a)});dialog.showModal()}
document.querySelectorAll('[data-project]').forEach(el=>el.addEventListener('click',()=>openCase(el.dataset.project)));
$('#dialogClose').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
$('#copyEmail').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('durgalakshminaralasetti443@gmail.com');$('#copyStatus').textContent='Email address copied.'}catch(e){$('#copyStatus').textContent='Email: durgalakshminaralasetti443@gmail.com'}});
