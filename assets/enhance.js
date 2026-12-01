(()=>{
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches, IO=typeof IntersectionObserver==="function";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const pad2=n=>String(n).padStart(2,"0");
/* Đồng hồ đếm ngược: từng số chuyển động riêng */
window.setCd=(el,ms)=>{
  const s=Math.max(0,Math.floor(ms/1000));
  const v=[Math.floor(s/86400),pad2(Math.floor(s%86400/3600)),pad2(Math.floor(s%3600/60)),pad2(s%60)];
  if(!el._u){el.innerHTML="<i></i> ngày <i></i>:<i></i>:<i></i>";el._u=$$("i",el);el._v=[]}
  v.forEach((x,i)=>{if(el._v[i]!==x){const u=el._u[i];u.textContent=x;if(el._v[i]!==undefined&&!RM){u.classList.remove("roll");void u.offsetWidth;u.classList.add("roll")}el._v[i]=x}});
};
/* Hiện dần khi cuộn */
const io=IO&&!RM?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"}):null;
const rv=(el,i)=>{if(!io)return;el.classList.add("rv");el.style.setProperty("--d",i||0);io.observe(el)};
$$(".head").forEach(e=>rv(e));
$$(".about .pwrap").forEach(e=>rv(e));
$$(".about .kicker,.about .title,.about .lead").forEach((e,i)=>rv(e,i));
$$(".check").forEach((e,i)=>rv(e,i+2));
$$("#faq details").forEach((e,i)=>rv(e,i));
$$(".cta").forEach(e=>rv(e));
/* Số liệu chạy đếm */
$$(".stats b[data-n]").forEach(b=>{
  const n=+b.dataset.n,suf=b.dataset.s||"",fmt=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,".")+suf;
  if(RM||!IO)return;
  b.textContent=fmt(0);
  const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();
    const t0=performance.now(),D=1500;
    (function f(t){const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);b.textContent=fmt(Math.round(n*e));if(p<1)requestAnimationFrame(f)})(t0);
  },{threshold:.6});o.observe(b);
});
/* Khối trường: thu gọn / mở ra */
const schools=$$(".school");
function setState(s,open){
  s.classList.toggle("cl",!open);
  $(".sb",s).inert=!open;
  const t=$(".tog",s);t.setAttribute("aria-expanded",open);$("span",t).textContent=open?"Thu gọn":"Xem lịch thi";
}
schools.forEach(s=>{
  const k=$(".abbr",s).textContent.trim();s.dataset.k=k;s.id="s-"+k;
  const sb=$(".sb",s),w=document.createElement("div");w.className="sbw";w.id="sb-"+k;sb.replaceWith(w);w.appendChild(sb);
  const t=document.createElement("button");t.type="button";t.className="btn tog";t.setAttribute("aria-controls",w.id);
  t.innerHTML='<span></span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const fb=$(".sh>a.btn",s),m=document.createElement("p");m.className="more";
  m.innerHTML='Xem chi tiết tại <a href="'+fb.href+'" target="_blank" rel="noopener">trang Fanpage của '+$("h3",s).textContent+' ↗</a>';
  sb.appendChild(m);fb.replaceWith(t);
  setState(s,!s.classList.contains("cl"));
  $(".sh",s).addEventListener("click",e=>{if(e.target.closest("a"))return;setState(s,s.classList.contains("cl"))});
});
/* Nút chọn trường nhanh */
const info=schools.map(s=>({k:s.dataset.k,name:$("h3",s).textContent,img:$(".logo img",s)}));
function mk(c){
  info.forEach(i=>{
    const b=document.createElement("button");b.type="button";b.className="pk";b.dataset.k=i.k;b.title=i.name;
    b.innerHTML='<span class="pl"><em>'+i.k+'</em></span><span class="pt"><b>'+i.k+'</b><small>Đang cập nhật</small></span>';
    if(i.img){const im=i.img.cloneNode();im.removeAttribute("onerror");im.onerror=()=>im.remove();$(".pl",b).appendChild(im)}
    b.addEventListener("click",()=>pick(i.k));c.appendChild(b);
  });
}
mk($("#pickHero"));mk($("#pickBar"));
function setStat(k,cls,txt){$$('.pk[data-k="'+k+'"]').forEach(b=>{b.classList.remove("ok","soon");if(cls)b.classList.add(cls);$("small",b).textContent=txt})}
function mark(k){$$(".pk").forEach(b=>b.classList.toggle("on",b.dataset.k===k))}
mark((schools.find(s=>!s.classList.contains("cl"))||schools[0]).dataset.k);
SCHOOLS.forEach(s=>{if(s.exams.length)setStat(s.id,"ok","Đã có lịch")});
function pick(k){
  const t=schools.find(s=>s.dataset.k===k);let after=false;
  schools.forEach(s=>{
    if(s===t){setState(s,true);after=true}
    else{if(!after)s.classList.add("nt");setState(s,false)}
  });
  mark(k);void document.body.offsetHeight;
  t.scrollIntoView({behavior:RM?"auto":"smooth",block:"start"});
  t.classList.remove("hl");void t.offsetWidth;t.classList.add("hl");
  t.addEventListener("animationend",()=>t.classList.remove("hl"),{once:true});
  requestAnimationFrame(()=>schools.forEach(s=>s.classList.remove("nt")));
}
/* Gọi sau mỗi lần dựng lịch */
window.onBuilt=map=>{
  Object.keys(map).forEach(k=>{
    const rows=map[k];
    const st=rows.some(r=>r.st==="open")?["ok","Đang mở đăng ký"]:rows.some(r=>r.st==="soon")?["soon","Sắp mở đăng ký"]:["ok","Đã có lịch"];
    setStat(k,st[0],st[1]);
    $$("#ex-"+k+" .row").forEach((r,i)=>rv(r,i));
  });
};
/* FAQ / lịch chung: mở đóng mượt */
$$("details").forEach(d=>{
  const s=$("summary",d);let a=null;
  s.addEventListener("click",e=>{
    if(RM||!d.animate)return;e.preventDefault();if(a)a.cancel();
    const bd=d.offsetHeight-d.clientHeight,ease="cubic-bezier(.22,1,.36,1)";
    d.style.overflow="hidden";
    if(d.open){
      a=d.animate({height:[d.offsetHeight+"px",s.offsetHeight+bd+"px"]},{duration:320,easing:ease});
      a.onfinish=()=>{d.open=false;d.style.overflow="";a=null};
    }else{
      const from=d.offsetHeight;d.open=true;const to=d.offsetHeight;
      a=d.animate({height:[from+"px",to+"px"]},{duration:380,easing:ease});
      a.onfinish=()=>{d.style.overflow="";a=null};
    }
  });
});
/* Thanh menu: đổ bóng, tiến trình, mục đang xem */
const nav=$(".nav"),bar=$("#bar");let tk=false;
function onScroll(){tk=false;const y=scrollY,m=document.documentElement.scrollHeight-innerHeight;nav.classList.toggle("sc",y>8);bar.style.transform="scaleX("+(m>0?Math.min(1,y/m):0)+")"}
addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
if(IO){
  const links=$$(".links a:not(.btn)");
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("act",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
  ["about","schedule","faq"].forEach(id=>so.observe(document.getElementById(id)));
}
})();
