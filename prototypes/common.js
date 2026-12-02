/* Tiện ích dùng chung: icon, toast, nút "Làm lại từ đầu". Dựng từ prototype gốc của Phan Bá An. */
const I={check:'<polyline points="4 12 10 18 20 6"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',cam:'<rect x="3" y="7" width="13" height="10" rx="2"/><path d="m16 11 5-3v8l-5-3"/>',scr:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',end:'<path d="M3 15c5-5 13-5 18 0l-2 3-4-2v-2a10 10 0 0 0-6 0v2l-4 2z"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',back:'<polyline points="15 5 8 12 15 19"/>',plus:'<path d="M12 5v14M5 12h14"/>'};
const ic=(n,st='')=>`<svg class="ic" viewBox="0 0 24 24" style="${st}">${I[n]}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now=()=>new Date().toTimeString().slice(0,5);
const COL={Minh:'#3b82f6',Lan:'#22c55e',Huy:'#8b5cf6',Anh:'#f59e0b'};
const DAYS=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
const PEOPLE=FIXTURE.people;
const TEAM=FIXTURE.team;
/* bản sao mới của danh sách việc mỗi lần reset */
const freshTasks=()=>FIXTURE.tasks.map(t=>({...t}));
const toastEl=document.getElementById('toast');let tt;
const toast=t=>{toastEl.textContent=t;toastEl.hidden=false;clearTimeout(tt);tt=setTimeout(()=>toastEl.hidden=true,2600)};
let timers=[];const later=(f,ms)=>timers.push(setTimeout(f,ms));
/* mỗi trang option gọi setupPage(hàm khởi tạo + vẽ lại) */
function setupPage(start){
  start();
  document.getElementById('reset').addEventListener('click',()=>{timers.forEach(clearTimeout);timers=[];start();toast('Đã đặt lại từ đầu')});
}
