// Ngày giờ và cuộc họp trước là dữ liệu minh hoạ cho kho biên bản.
const currentId='2026-12-01';
const meetings={
  [currentId]:{title:'Họp tiến độ dự án',date:'01/12/2026',hours:'20:00–21:24',people:FIXTURE.people},
  '2026-11-24':{title:'Khởi động dự án',date:'24/11/2026',hours:'19:00–19:30',people:['Anh','Minh','Lan']}
};
const transcript=[
  {who:'Anh',at:'20:02',t:'Hôm nay mình chốt đề tài và lịch demo nhé.'},
  {who:'Huy',at:'20:06',t:'Mình vote làm app chia việc nhóm, mentor cũng gợi ý hướng đó.'},
  {who:'Anh',at:'20:09',t:'Ok, chốt đề tài app chia việc nhóm. Demo với mentor vào Chủ nhật.'},
  ...FIXTURE.tasks.map(task=>task.quote),
  {who:'Anh',at:'21:24',t:'Thôi hôm nay vậy đã, mọi người nghỉ sớm.'}
];
function initialRecord(id){
  const current=id===currentId;
  return {manual:false,ok:!current,
    decisions:current?FIXTURE.decisions.join('\n'):'Thống nhất khảo sát nhu cầu chia việc trong nhóm.',
    tasks:current?freshTasks().map(task=>({...task,p:task.p||task.sugP,h:task.h||task.sugH})):
      [{v:'Chuẩn bị câu hỏi khảo sát',p:'Lan',h:'Thứ Sáu',quote:{who:'Lan',at:'19:22',t:'Mình sẽ chuẩn bị câu hỏi trước thứ Sáu.'}}]};
}
const recordKey=id=>'daa.optionB.minutes.v1.'+id;
function readRecord(id){
  const saved=localStorage.getItem(recordKey(id));
  return saved?JSON.parse(saved):null;
}
function writeRecord(id,record){localStorage.setItem(recordKey(id),JSON.stringify(record))}
function resetRecords(){for(const id of Object.keys(meetings))localStorage.removeItem(recordKey(id))}
