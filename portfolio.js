const $=s=>document.querySelector(s), dialog=$('dialog'), toggle=$('#toggle');
const projects=catalog.filter(p=>p.visible!==false && (p.cover || p.images?.length))
 .map(p=>({...p,images:p.images?.length?p.images:[p.cover]}));
const cards=$('.cards'), count=projects.filter(p=>!p.study).length;
cards.classList.toggle('pairs',count===2||count===4);
cards.classList.toggle('single',count===1);
const coverDescriptions={
 '41.webp':'Lucky, a retro service robot with slot machine eyes',
 '14.webp':'Stylized city environment in the mobile game Courier Guy',
 '49.webp':'Medieval collection of 3D weapons and shields',
 'S10.webp':'Steampunk mechanical props with weathered metal surfaces'
};
projects.forEach((p,i)=>{
 const b=document.createElement('button'),pic=document.createElement('picture'),im=document.createElement('img');
 const name=document.createElement('strong'),category=document.createElement('span');
 im.src=p.cover||p.images[0];im.loading='lazy';im.alt=p.coverAlt||coverDescriptions[p.cover]||p.title;b.setAttribute('aria-label',[p.title,p.category].filter(Boolean).join(' '));im.style.objectPosition=p.position||'center';
 name.textContent=p.title;category.textContent=p.category||'';
 pic.append(im);b.append(pic,name,category);b.onclick=()=>openProject(i);if(p.study){
 const strip=document.createElement('div');
 for(const src of p.previews||[im.src]){const item=document.createElement('img');item.loading='lazy';item.alt='';item.src=src;strip.append(item)}
 const info=document.createElement('div'),link=document.createElement('div');
 link.textContent='View studies →';info.append(name,category,link);b.replaceChildren(info,strip);$('.studies').append(b)
 }else cards.append(b)
});
const featured=Math.max(0,projects.findIndex(p=>p.featured));
const f=projects[featured];
if(f){
 const hero=$('.orbit img');
 hero.src=f.hero||f.cover||f.images[0];hero.alt=f.heroAlt||(f.hero==='lucky.webp'?hero.alt:f.title);
 $('.orbit').setAttribute('aria-label','Explore '+f.title);
 $('.base button').textContent=[f.title,f.year].filter(Boolean).join(', ');
 document.querySelectorAll('[data-feature]').forEach(b=>b.onclick=()=>openProject(featured))
}else{
 $('.orbit').remove();$('.base button').remove();cards.remove()
}
function menu(open){toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu'}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)});
let project,index;
function show(step){
 const total=project.images.length;
 index=(index+step+total)%total;
 $('#shot').src=project.images[index];
 $('#shot').alt=project.title+' — gallery image '+(index+1);
 $('#credit').textContent=project.captions?.[index]||'';
 $('#counter').textContent=(index+1)+' / '+total;
}
function openProject(n){
 project=projects[n];index=0;
 for(const field of ['title','lead','story','tools'])$('#'+field).textContent=project[field]||'';
 $('#links').replaceChildren(...Object.entries(project.links||{}).filter(([,url])=>/^https?:\/\//i.test(url)).map(([text,url])=>{
 const a=document.createElement('a');a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
 }));
 show(0);dialog.showModal();dialog.scrollTop=0;
}
$('#next').onclick=()=>show(1);$('#prev').onclick=()=>show(-1);
$('#closeBtn').onclick=()=>dialog.close();
dialog.onclick=e=>{
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if(dialog.open && ['ArrowRight','ArrowLeft'].includes(e.key))show(e.key==='ArrowRight'?1:-1)
});
let start;
$('#shot').ontouchstart=e=>start=e.touches[0];
$('#shot').ontouchend=e=>{
 if(!start)return;
 const end=e.changedTouches[0],dx=end.clientX-start.clientX;
 if(Math.abs(dx)>Math.max(48,Math.abs(end.clientY-start.clientY)))show(dx<0?1:-1);
 start=null
};
if(f && matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
 $('header').onpointermove=e=>$('.orbit').style.setProperty('--dx',((e.clientX/innerWidth-.5)*15)+'px');
 $('header').onpointerleave=()=>$('.orbit').style.setProperty('--dx','0px')
}
