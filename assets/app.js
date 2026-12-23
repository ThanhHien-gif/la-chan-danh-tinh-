
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu-btn'), links=document.querySelector('.navlinks');
 if(menu&&links) menu.addEventListener('click',()=>links.classList.toggle('open'));
 const page=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.navlinks a').forEach(a=>{if(a.getAttribute('href')===page)a.classList.add('active')});
 const strength=document.getElementById('password');
 if(strength){
  const out=document.getElementById('pw-result'),bar=document.querySelector('#pw-bar span'),criteria=document.getElementById('pw-criteria');
  strength.addEventListener('input',()=>{
   const p=strength.value; const tests=[p.length>=12,/[a-z]/.test(p)&&/[A-Z]/.test(p),/[0-9]/.test(p),/[^A-Za-z0-9]/.test(p)];
   const score=tests.filter(Boolean).length; const labels=['Ít nhất 12 ký tự','Có chữ hoa và chữ thường','Có chữ số','Có ký tự đặc biệt'];
   criteria.innerHTML=labels.map((x,i)=>`<div>${tests[i]?'✓':'○'} ${x}</div>`).join('');
   bar.style.width=(score*25)+'%';
   out.textContent=!p?'Nhập mật khẩu mẫu để kiểm tra.':score<=1?'Mật khẩu yếu – hãy tăng độ dài và độ đa dạng.':score<=3?'Mật khẩu trung bình – nên bổ sung tiêu chí còn thiếu.':'Mật khẩu mạnh hơn – vẫn nên dùng riêng cho từng tài khoản.';
  });
 }
 const quiz=document.getElementById('identity-quiz');
 if(quiz) quiz.addEventListener('submit',e=>{
  e.preventDefault();const data=new FormData(quiz);let score=0;
  ['q1','q2','q3','q4','q5'].forEach((q,i)=>{if(data.get(q)===['b','c','a','b','c'][i])score++});
  const r=document.getElementById('quiz-result');r.textContent=`Bạn trả lời đúng ${score}/5 câu. `+(score===5?'Xuất sắc!':score>=3?'Khá tốt! Hãy xem lại các câu chưa đúng.':'Hãy đọc lại nội dung và thử lại nhé.');
 });
 const scam=document.getElementById('scam-quiz');
 if(scam) scam.addEventListener('submit',e=>{
  e.preventDefault();const d=new FormData(scam);let s=0;
  ['s1','s2','s3','s4'].forEach((q,i)=>{if(d.get(q)===['a','b','a','b'][i])s++});
  document.getElementById('scam-result').textContent=`Bạn nhận diện đúng ${s}/4 tình huống. `+(s>=3?'Bạn có khả năng cảnh giác tốt!':'Hãy nhớ: dừng lại, kiểm tra, xác minh trước khi thao tác.');
 });
 const incident=document.getElementById('incident');
 if(incident) incident.addEventListener('change',()=>{
  const answers={
   access:'Dùng chức năng khôi phục chính thức của nền tảng; kiểm tra email/số điện thoại khôi phục; đăng xuất các phiên lạ sau khi lấy lại quyền truy cập.',
   password:'Đổi mật khẩu ngay từ thiết bị an toàn; đổi mật khẩu tương tự ở dịch vụ khác; bật xác thực hai lớp và đăng xuất phiên không nhận diện.',
   scam:'Ngừng trao đổi và không chuyển thêm tiền; lưu tin nhắn, đường link, hóa đơn; liên hệ ngân hàng qua kênh chính thức nếu đã giao dịch; báo cáo tài khoản lừa đảo.',
   leak:'Lưu bằng chứng; đổi mật khẩu liên quan; liên hệ nền tảng/tổ chức quản lý dữ liệu; theo dõi dấu hiệu giả mạo và cảnh báo người có liên quan.'
  };
  document.getElementById('incident-result').textContent=answers[incident.value]||'Chọn tình huống để xem hướng dẫn xử lý.';
 });
 const contact=document.getElementById('contact-form');
 if(contact) contact.addEventListener('submit',e=>{e.preventDefault();document.getElementById('contact-result').textContent='Cảm ơn bạn! Đây là biểu mẫu minh họa chạy tại trình duyệt; để nhận phản hồi thực tế, cần kết nối dịch vụ biểu mẫu hoặc email.';});
});
