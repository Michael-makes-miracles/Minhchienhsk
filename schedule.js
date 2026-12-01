/* =====================================================================
   DỮ LIỆU LỊCH THI — đây là file bạn sẽ sửa thường xuyên nhất.
   Sửa xong, lưu lại và đẩy lên GitHub là website tự cập nhật.
   ===================================================================== */

const ZALO="https://zalo.me/0389996469";

// Link Google Form dùng cho các đợt đã mở form (đặt vào cột thứ 3 của đợt thi)
const FORM1="https://docs.google.com/forms/d/e/1FAIpQLScPvzdVBiqp-pt1Eh4bFVgd8cM1AnbHIWO4neKVWfwTn1S87A/viewform?usp=header";

// Mỗi trường hiển thị tối đa bao nhiêu đợt ở trạng thái "Sắp mở đăng ký"
const SOON_COUNT=3;

/* ---------------------------------------------------------------------
   DANH SÁCH TRƯỜNG
   - id        : tên ngắn, hiện trên nút chọn nhanh (không đổi sau khi đã dùng)
   - name      : tên đầy đủ
   - region    : MIỀN BẮC / MIỀN TRUNG / MIỀN NAM
   - sub       : dòng phụ nhỏ dưới tên (không cần thì xóa)
   - fb        : link Fanpage
   - logo      : đường dẫn ảnh trong thư mục images/
   - exams     : danh sách đợt thi. Để [] nếu trường chưa có lịch ("Đang cập nhật").
                 Mỗi đợt: ["ngày thi","ngày mở đăng ký dự kiến"]  (định dạng AAAA-TT-NN)
                 hoặc thêm link form: ["ngày thi","ngày mở đăng ký",FORM1]
                 Đợt chưa có form thì nút sẽ dẫn sang Zalo.
   --------------------------------------------------------------------- */
const SCHOOLS=[
  {id:"HANU",name:"Trường Đại học Hà Nội",region:"MIỀN BẮC",sub:"Điểm thi Viện Khổng Tử",
   fb:"https://www.facebook.com/HSKVienKhongTuHanu",logo:"images/hanu.png",
   exams:[
 ["2027-01-09","2026-12-07",FORM1],["2027-01-23","2026-12-21",FORM1],["2027-02-27","2027-01-18"],
 ["2027-03-14","2027-02-15"],["2027-03-21","2027-02-22"],["2027-04-11","2027-03-08"],["2027-04-18","2027-03-15"],
 ["2027-08-21","2027-07-19"],["2027-09-12","2027-08-09"],["2027-10-16","2027-09-13"],
 ["2027-11-07","2027-10-04"],["2027-11-14","2027-10-11"],["2027-12-11","2027-11-08"]
   ]},
  {id:"ULIS",name:"Trường Đại học Ngoại Ngữ - ĐHQGHN",region:"MIỀN BẮC",
   fb:"https://www.facebook.com/profile.php?id=100065248250882",logo:"images/ulis.jpg",
   exams:[]},
  {id:"DongA",name:"Trường Đại học Đông Á - Đà Nẵng",region:"MIỀN TRUNG",
   fb:"https://www.facebook.com/HSKDANANG",logo:"images/donga.jpg",
   exams:[]},
  {id:"HCMUE",name:"Trường Đại học Sư Phạm TP.HCM",region:"MIỀN NAM",
   fb:"https://www.facebook.com/ktt.hcmue",logo:"images/hcmue.png",
   exams:[]}
];

/* Lịch thi chung toàn quốc (bảng tham khảo). Dấu * = công bố điểm lùi do nghỉ lễ */
// HSK 1–6 và khẩu ngữ: [ngày thi, hạn ĐK giấy, hạn ĐK máy, điểm giấy, điểm máy, điểm khẩu ngữ]
const T16=[["09/01","13/12/2026","30/12/2026","*19/02","25/01","29/01"],["14/03","15/02","04/03","*16/04","29/03","*07/04"],["10/04","14/03","31/03","*17/05","26/04","30/04"],["16/05","19/04","06/05","16/06","31/05","07/06"],["26/06","30/05","16/06","26/07","12/07","16/07"],["18/07","21/06","08/07","18/08","02/08","09/08"],["21/08","25/07","11/08","21/09","06/09","10/09"],["12/09","16/08","02/09","*19/10","*28/09","*11/10"],["16/10","19/09","06/10","16/11","01/11","05/11"],["07/11","11/10","28/10","07/12","22/11","29/11"],["11/12","14/11","01/12","*14/01/2028","27/12","*04/01"]];
// HSK 7–9: [ngày thi, hạn đăng ký, công bố điểm]
const T79=[["23/05","09/05","23/06"],["20/11","06/11","20/12"]];
