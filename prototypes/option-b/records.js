// Ngày giờ và cuộc họp trước là dữ liệu minh hoạ cho kho biên bản.
const currentId='2026-12-01';
const meetings={
  [currentId]:{title:'Họp tiến độ dự án',date:'01/12/2026',hours:'20:00–21:24',people:FIXTURE.people},
  '2026-11-24':{title:'Khởi động dự án',date:'24/11/2026',hours:'19:00–19:30',people:['Anh','Minh','Lan']}
};
// Dữ liệu demo riêng của B (không nằm trong fixture): lời đổi người và một từ AI nghe nhầm.
const changeLine={who:'Anh',at:'21:22',t:'Thôi để Huy làm API thay Lan nhé.'};
const misheard={wrong:'men-tơ',right:'mentor'};
const transcript=[
  {who:'Anh',at:'20:02',t:'Hôm nay mình chốt đề tài và lịch demo nhé.'},
  {who:'Huy',at:'20:06',t:'Mình vote làm app chia việc nhóm, mentor cũng gợi ý hướng đó.'},
  {who:'Anh',at:'20:09',t:'Ok, chốt đề tài app chia việc nhóm. Demo với mentor vào Chủ nhật.'},
  ...FIXTURE.tasks.map(task=>task.quote),
  changeLine,
  {who:'Anh',at:'21:24',t:'Thôi hôm nay vậy đã, mọi người nghỉ sớm.'}
];
function initialRecord(id){
  const current=id===currentId;
  const record={manual:false,ok:!current,cases:{},
    decisions:current?FIXTURE.decisions.join('\n').replaceAll(misheard.right,misheard.wrong):'Thống nhất khảo sát nhu cầu chia việc trong nhóm.',
    tasks:current?freshTasks().map(task=>({...task,p:task.p||task.sugP,h:task.h||task.sugH})):
      [{v:'Chuẩn bị câu hỏi khảo sát',p:'Lan',h:'Thứ Sáu',quote:{who:'Lan',at:'19:22',t:'Mình sẽ chuẩn bị câu hỏi trước thứ Sáu.'}}]};
  if(current)for(const fixId of readFeedback())applyChange(record,fixId);
  return record;
}
// Kịch bản demo: yêu cầu sửa viết sẵn, khoá là id của việc trong FIXTURE.
const feedbackFixes={
  2:{ask:'Lan chưa chốt hạn API, đừng tự điền Thứ Sáu.',change:{h:'Chưa chốt'},
    reply:'Mình đã bỏ hạn Thứ Sáu do mình đoán. Việc “Kết nối API” vẫn của Lan, hạn ghi “Chưa chốt”.'},
  3:{ask:'Kiểm thử chưa ai nhận, đừng tự gán người và hạn.',change:{p:'Chưa phân công',h:'Chưa chốt'},
    reply:'Mình đã gỡ Huy và hạn Chủ nhật. Việc “Kiểm thử” để “Chưa phân công”, hạn “Chưa chốt”.'},
  5:{ask:'Lỗi upload ảnh mới là câu hỏi, Minh chưa nhận việc.',change:{p:'Minh (chờ xác nhận)',h:'Chưa chốt'},
    reply:'Mình đã sửa người phụ trách thành “Minh (chờ xác nhận)” và bỏ hạn Thứ Sáu.'}
};
// Kịch bản demo: một đoạn AI nghe chưa rõ (hạn trong câu của Minh).
const unclear={taskId:1,word:'thứ Năm',guess:'Thứ Năm',
  options:[['Thứ Năm','Đúng là thứ Năm'],['Thứ Sáu','Là thứ Sáu'],['Chờ hỏi lại','Chưa chắc, hỏi lại Minh']]};
const isUnclear=task=>task.id===unclear.taskId&&task.heard===undefined&&task.h===unclear.guess;
const markUnclear=text=>esc(text).replace(unclear.word,`<span class="unheard" title="AI nghe chưa rõ">${unclear.word}</span>`);
const unclearButtons=()=>unclear.options.map(([value,label])=>`<button type="button" class="chip-fix" data-heard="${value}">${label}</button>`).join('');
function applyHeard(record,value){
  const task=record.tasks.find(item=>item.id===unclear.taskId);
  if(task){task.h=value;task.heard=value}
}
function saveHeard(value){
  const record=readRecord(currentId)||initialRecord(currentId);
  applyHeard(record,value);record.ok=false;writeRecord(currentId,record);
}
const recordKey=id=>'daa.optionB.minutes.v1.'+id;
function readRecord(id){
  const saved=localStorage.getItem(recordKey(id));
  return saved?JSON.parse(saved):null;
}
function writeRecord(id,record){localStorage.setItem(recordKey(id),JSON.stringify(record))}
function resetRecords(){
  for(const id of Object.keys(meetings))localStorage.removeItem(recordKey(id));
  localStorage.removeItem(feedbackKey);
}
// Phản hồi đã gửi (danh sách id việc) của cuộc họp đang diễn ra.
const feedbackKey='daa.optionB.feedback.v1';
function readFeedback(){return JSON.parse(localStorage.getItem(feedbackKey)||'[]')}
function logFeedback(fixId){
  localStorage.setItem(feedbackKey,JSON.stringify([...new Set([...readFeedback(),fixId])]));
}
const isFixed=(task,fixId)=>Object.entries(feedbackFixes[fixId].change).every(([key,value])=>task[key]===value);
// Trả về true nếu biên bản thực sự đổi.
function applyChange(record,fixId){
  const task=record.tasks.find(item=>item.id===fixId);
  if(!task||isFixed(task,fixId))return false;
  Object.assign(task,feedbackFixes[fixId].change);return true;
}
// Lưu phản hồi và sửa biên bản ngay; biên bản đã duyệt mà bị sửa thì chờ duyệt lại.
function saveFeedback(fixId){
  const record=readRecord(currentId)||initialRecord(currentId);
  if(applyChange(record,fixId))record.ok=false;
  logFeedback(fixId);writeRecord(currentId,record);
}
