/* Logic lịch thi: trạng thái, đồng hồ đếm ngược, bảng lịch chung */
const D=["Chủ nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"];
const vn=s=>new Date(s+"T00:00:00+07:00"), fmt=s=>s.split("-").reverse().join("/");

function rowsOf(s){
  const now=Date.now();let soon=0;
  return s.exams.map(([e,o,f])=>{
    const ex=vn(e).getTime()+864e5, op=vn(o).getTime();
    const st=ex<now?"done":op<=now?"open":(soon++<SOON_COUNT?"soon":"later");
    return {e,o,f,op,st};
  }).filter(r=>r.st!=="done");
}
function rowHtml(r){
  const badge={open:["s-open","Đã mở đăng ký"],soon:["s-soon","Sắp mở đăng ký"],later:["s-later","Chưa mở đăng ký"]}[r.st];
  const link=r.f||ZALO, lab=r.st==="soon"?(r.f?"Giữ slot ngay":"Nhắn Zalo giữ slot"):(r.f?"Đăng ký ngay":"Nhắn Zalo đăng ký");
  const act=r.st==="later"?'<span class="none">Chưa mở</span>':`<a class="btn btn-red" href="${link}" target="_blank" rel="noopener">${lab} →</a>`;
  const cd=r.st==="soon"?`<br>Mở sau: <span class="cd" data-t="${r.op}"></span>`:"";
  return `<div class="row"><div class="d">${fmt(r.e)}<small>${D[vn(r.e).getDay()]}</small></div><div class="o"><span class="badge ${badge[0]}">${badge[1]}</span><br>Mở đăng ký dự kiến: <b>${fmt(r.o)}</b>${cd}</div>${act}</div>`;
}
function build(){
  const map={};let nx=null;
  const multi=SCHOOLS.filter(s=>s.exams.length).length>1;
  SCHOOLS.forEach(s=>{
    if(!s.exams.length)return;
    const rows=rowsOf(s);map[s.id]=rows;
    document.getElementById("ex-"+s.id).innerHTML=rows.map(rowHtml).join("")||'<p class="note">Hiện chưa có đợt thi nào.</p>';
    rows.filter(r=>r.st==="soon"||r.st==="later").forEach(r=>{if(!nx||r.op<nx.op)nx={...r,k:s.id}});
  });
  const hl=document.getElementById("heroLabel");
  if(nx){hl.textContent="Đợt "+fmt(nx.e).slice(0,5)+(multi?" · "+nx.k:"")+" mở đăng ký sau";hl.dataset.t=nx.op;}
  window.onBuilt&&onBuilt(map);
}
function tick(){
  const now=Date.now();
  document.querySelectorAll(".cd").forEach(el=>{const d=el.dataset.t-now;if(d<=0)return build();setCd(el,d)});
  const hl=document.getElementById("heroLabel"),hc=document.getElementById("heroCd");
  if(hl.dataset.t){const d=hl.dataset.t-now;if(d<=0)return build();setCd(hc,d);hc.style.cssText="font-weight:800;color:var(--warn)"}
}
const c=v=>v[0]==="*"?`<span style="color:#d9822b">※</span>${v.slice(1)}`:v;
document.getElementById("t16").innerHTML=T16.map(r=>`<tr><td>${r[0]}/2027</td>${r.slice(1).map(v=>`<td>${c(v)}</td>`).join("")}</tr>`).join("");
document.getElementById("t79").innerHTML=T79.map(r=>`<tr><td>${r[0]}/2027</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("");
document.getElementById("yr").textContent=new Date().getFullYear();
build();tick();setInterval(tick,1000);
