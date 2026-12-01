/* Dựng khung các khối trường từ SCHOOLS trong data/schedule.js */
(()=>{
  const box=document.getElementById("schools");
  const first=SCHOOLS.findIndex(s=>s.exams.length);
  const openIdx=first<0?0:first;
  box.innerHTML=SCHOOLS.map((s,i)=>
    '<div class="school'+(i===openIdx?"":" cl")+'"><div class="sh">'+
      '<div class="logo"><b>'+s.id+'</b>'+(s.logo?'<img src="'+s.logo+'" alt="Logo '+s.id+'" onerror="this.remove()">':"")+'</div>'+
      '<div class="si"><span class="reg">'+s.region+'</span><h3>'+s.name+'</h3><span class="abbr">'+s.id+'</span>'+(s.sub?'<small>'+s.sub+'</small>':"")+'</div>'+
      '<a class="btn btn-line" href="'+s.fb+'" target="_blank" rel="noopener">Facebook ↗</a>'+
    '</div><div class="sb">'+
      (s.exams.length?'<div id="ex-'+s.id+'"></div>':'<div class="upd"><span class="badge s-later">Đang cập nhật</span>Lịch thi và trạng thái đăng ký sẽ được đăng khi có thông báo.</div>')+
    '</div></div>').join("");
})();
