/* Kịch bản demo các tình huống khó của biên bản. Dùng chung cho phòng họp và kho biên bản.
   Mọi trạng thái nằm trong biên bản đang lưu (task.* và record.cases) nên Hoàn tác và Làm lại từ đầu vẫn đúng.
   Cần records.js nạp trước. */
const taskOf=(record,id)=>record.tasks.find(task=>task.id===id);
const casesOf=record=>record.cases||{};

// Mỗi tình huống: when() trả về câu cảnh báo (hoặc '' nếu không còn gì để hỏi), actions là các nút.
const CASES={
  // 1. Đổi ý giữa họp
  change:{taskId:2,title:'AI thấy đổi người',
    when:record=>casesOf(record).change===undefined&&taskOf(record,2)?.p==='Lan'
      ?`Lúc ${changeLine.at}, ${changeLine.who} nói: “${changeLine.t}” Chuyển việc “Kết nối API” sang Huy?`:'',
    actions:()=>[['yes','Chuyển sang Huy'],['no','Vẫn giữ Lan']],
    apply(record,value){
      record.cases={...casesOf(record),change:value};
      if(value==='yes'){const task=taskOf(record,2);task.p='Huy';task.moved=true}
      return value==='yes'?'Đã chuyển “Kết nối API” sang Huy và giữ lịch sử đổi người.':'Giữ Lan làm “Kết nối API”.';
    }},
  // 2. Hạn mơ hồ
  due:{taskId:2,title:'Hạn còn mơ hồ',
    when(record){const task=taskOf(record,2);return task&&task.due===undefined&&(task.h===task.sugH||task.h==='Chưa chốt')
      ?'Lan nói “còn hạn thì để tính sau”. Bạn muốn chốt hạn API ngày nào?':''},
    actions:()=>[['Thứ Năm','Thứ Năm'],['Thứ Sáu','Thứ Sáu'],['Thứ Bảy','Thứ Bảy'],['Chưa chốt','Để sau']],
    apply(record,value){const task=taskOf(record,2);task.h=value;task.due=value;return `Đã ghi hạn API: “${value}”.`}},
  // 3. Câu hỏi bị hiểu thành nhận việc
  nudge:{taskId:5,title:'Chưa ai nhận việc',
    when(record){const task=taskOf(record,5);
      if(!task||task.accepted||!(task.p===task.sugP||task.p.includes('chờ xác nhận')))return '';
      return task.nudged?'Đã nhắc Minh (mô phỏng). Đang chờ Minh trả lời.'
        :'“Lỗi upload ảnh chắc Minh xem được nhỉ?” là câu hỏi, Minh chưa trả lời nhận việc.'},
    actions:record=>taskOf(record,5).nudged?[['yes','Giả lập: Minh nhận'],['no','Giả lập: Minh không nhận']]:[['nudge','Nhắc Minh xác nhận']],
    apply(record,value){const task=taskOf(record,5);
      if(value==='nudge'){task.nudged=true;task.p='Minh (chờ xác nhận)';return 'Đã gửi lời nhắc cho Minh (mô phỏng).'}
      task.accepted=true;task.p=value==='yes'?'Minh':'Chưa phân công';
      return value==='yes'?'Minh đã nhận việc sửa lỗi upload ảnh.':'Minh không nhận. Việc để “Chưa phân công”.'}},
  // 5. Việc tồn từ cuộc họp trước
  carry:{title:'Việc tồn từ họp 24/11',
    when:record=>casesOf(record).carry===undefined?'“Chuẩn bị câu hỏi khảo sát” của Lan, hạn Thứ Sáu, chưa được đánh dấu xong.':'',
    actions:()=>[['done','Đã xong'],['move','Chuyển sang cuộc họp này']],
    apply(record,value){
      record.cases={...casesOf(record),carry:value};
      if(value==='done')return 'Đã đánh dấu xong việc của cuộc họp trước.';
      record.tasks.push({id:'carry',v:'Chuẩn bị câu hỏi khảo sát',p:'Lan',h:'Chưa chốt',
        quote:{who:'Lan',at:'19:22 ngày 24/11',t:'Mình sẽ chuẩn bị câu hỏi trước thứ Sáu.'}});
      return 'Đã chuyển việc sang cuộc họp này, cần chốt hạn mới.';
    }},
  // 6. Phụ thuộc và trùng tải
  order:{taskId:3,title:'Hạn có thể không hợp lý',
    when(record){const task=taskOf(record,3);if(!task||task.order||task.h!=='Chủ nhật')return '';
      const busy=record.tasks.filter(item=>item.p===task.p&&item.h===task.h).length;
      return 'Kiểm thử đang hạn Chủ nhật, trùng ngày demo. Nên xong trước đó.'+(task.p==='Huy'&&busy>1?` Huy đang có ${busy} việc cùng hạn Chủ nhật.`:'')},
    actions:()=>[['move','Dời sang Thứ Bảy'],['keep','Vẫn để Chủ nhật']],
    apply(record,value){const task=taskOf(record,3);task.order=value;
      if(value==='move')task.h='Thứ Bảy';
      return value==='move'?'Đã dời hạn kiểm thử sang Thứ Bảy.':'Giữ hạn kiểm thử Chủ nhật.'}},
  // 7. Nghe nhầm thuật ngữ
  term:{title:'Có thể nghe nhầm từ',
    when:record=>casesOf(record).term===undefined&&record.decisions.includes(misheard.wrong)
      ?`Mình ghi “${misheard.wrong}”. Có phải ý là “${misheard.right}”?`:'',
    actions:()=>[['fix',`Sửa tất cả thành “${misheard.right}”`],['keep','Giữ nguyên']],
    apply(record,value){
      record.cases={...casesOf(record),term:value};
      if(value==='fix')record.decisions=record.decisions.replaceAll(misheard.wrong,misheard.right);
      return value==='fix'?`Đã sửa mọi chỗ thành “${misheard.right}”.`:`Giữ “${misheard.wrong}”.`;
    }}
};
const caseButtons=(kind,record)=>CASES[kind].actions(record).map(([value,label])=>
  `<button type="button" class="chip-fix" data-case="${kind}" data-value="${value}">${esc(label)}</button>`).join('');
function caseBox(kind,record){
  const text=CASES[kind].when(record);
  return text?`<div class="warn" role="note"><b>⚠ ${CASES[kind].title}.</b> ${esc(text)}<div class="choices">${caseButtons(kind,record)}</div></div>`:'';
}
const taskCases=(task,record)=>Object.keys(CASES).filter(kind=>CASES[kind].taskId===task.id).map(kind=>caseBox(kind,record)).join('');

// 4. Những điểm còn chưa rõ, nhắc trước khi duyệt.
function openItems(record){
  const items=[];
  for(const task of record.tasks){
    const why=[];
    if(!task.p||/Chưa|chờ/.test(task.p)||(task.p===task.sugP&&!task.accepted&&!task.ack))why.push('người làm');
    if(!task.h||/Chưa|Chờ/.test(task.h)||(task.h===task.sugH&&!task.due&&!task.order&&!task.ack))why.push('hạn');
    if(isUnclear(task))why.push('đoạn nghe chưa rõ');
    if(task.id===2&&CASES.change.when(record))why.push('đề nghị đổi người');
    if(why.length)items.push(`${task.v||'Việc chưa đặt tên'}: ${why.join(', ')}`);
  }
  if(CASES.term.when(record))items.push(`Từ “${misheard.wrong}” có thể bị nghe nhầm`);
  if(CASES.carry.when(record))items.push('Việc tồn từ họp 24/11 chưa xử lý');
  return items;
}

// 8. Sau khi duyệt: gửi phần việc cho từng người, họ nhận hoặc từ chối.
function deliveryBox(record){
  const rows=record.tasks.map((task,index)=>{
    const assigned=task.p&&!/Chưa|chờ/.test(task.p);
    const reply=!assigned?'<span class="muted">Chưa có người nhận</span>':task.ack?'<span class="ack">Đã nhận ✓</span>'
      :`<span class="choices"><button type="button" class="chip-fix" data-reply="ack" data-row="${index}">Nhận việc</button><button type="button" class="chip-fix" data-reply="reject" data-row="${index}">Không phải mình</button></span>`;
    return `<li><span><b>${esc(assigned?task.p:'?')}</b> · ${esc(task.v)} · hạn ${esc(task.h)}</span>${reply}</li>`;
  }).join('');
  return `<section class="delivery"><h3>Đã gửi phần việc cho từng người</h3><p class="legend">Mô phỏng phản hồi của thành viên. Ai từ chối thì biên bản quay lại chờ duyệt.</p><ul>${rows}</ul></section>`;
}
function applyReply(record,index,reply){
  const task=record.tasks[index];
  if(reply==='ack'){task.ack=true;delete task.rejected;return}
  task.rejected=task.p;task.p='Chưa phân công';delete task.ack;record.ok=false;
}
