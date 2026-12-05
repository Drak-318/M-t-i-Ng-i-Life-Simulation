/* Life probability extension — original scenarios, no paid AI. */
(function installLife(root){
 const catalog=[
 ["home01","home",6,11,"Bữa sáng không có kế hoạch","Trong bếp còn vài nguyên liệu. Buổi sáng đủ chậm để chuẩn bị một bữa ăn.",["Nấu bữa sáng",0,4,-2,25],["Mua đồ ăn", -45000,3,-1,15],["Dọn bếp",0,-2,-1,30],["Nghỉ thêm",0,6,-2,40]],
 ["home02","home",8,21,"Việc nhà tồn đọng","Đồ giặt đã đầy giỏ. Căn hộ cũng cần được dọn.",["Giặt đồ",0,-3,-2,35],["Dọn một góc",0,-2,-1,20],["Thuê dịch vụ",-100000,1,-2,10],["Để hôm khác",0,2,1,10]],
 ["home03","home",7,22,"Cuộc gọi gia đình","Một người thân gọi hỏi tình hình dạo này.",["Gọi lại",0,-2,-2,20],["Nhắn hẹn giờ",0,0,0,5],["Chia sẻ việc đang bận",0,-1,-1,12],["Chờ lúc thuận tiện",0,1,1,5]],
 ["home04","home",17,23,"Một tối tự học","Một khóa học ngắn đang dang dở.",["Học một bài",0,-4,0,45],["Ghi lại kế hoạch",0,-1,-1,15],["Đọc vài trang",0,-1,-2,25],["Nghỉ ngơi",0,5,-3,40]],
 ["home05","home",18,24,"Thiết bị cần sửa","Chiếc quạt phát tiếng kêu lạ. Cần cân nhắc chi phí.",["Đặt lịch sửa",-120000,-1,-2,15],["Tra bảo hành",0,-2,0,20],["Mượn quạt tạm",0,-1,-1,20],["Tắt và để mai",0,0,1,5]],
 ["office01","office",8,18,"Deadline thay đổi","Nhóm nhận thông báo thời hạn được đẩy lên.",["Ưu tiên việc chính",0,-5,3,60],["Thống nhất phạm vi",0,-2,-1,20],["Nhờ phân công lại",0,-2,0,15],["Cập nhật tiến độ",0,-1,0,10]],
 ["office02","office",8,18,"Một đồng nghiệp cần hỗ trợ","Đồng nghiệp đang gặp khó ở một phần công việc.",["Hỗ trợ trực tiếp",0,-4,1,35],["Gửi tài liệu",0,-1,0,10],["Hẹn sau giờ",0,0,0,5],["Giải thích đang bận",0,0,-1,5]],
 ["office03","office",8,18,"Ý tưởng cải tiến","Có một bước lặp lại trong quy trình làm việc.",["Đề xuất thử nghiệm",0,-3,1,30],["Ghi ý tưởng",0,-1,0,10],["Hỏi ý kiến nhóm",0,-2,0,15],["Tiếp tục việc hiện tại",0,-1,-1,10]],
 ["office04","office",11,14,"Giờ nghỉ trưa","Nhóm đang chọn chỗ ăn, còn Minh muốn một khoảng nghỉ.",["Ăn cùng nhóm",-55000,-2,-2,40],["Ăn riêng",-40000,3,-3,30],["Đi bộ ngắn",0,-1,-3,20],["Nghỉ tại bàn",0,2,-1,20]],
 ["office05","office",15,20,"Cơ hội học nghề","Một buổi chia sẻ kỹ năng được thông báo.",["Đăng ký",0,-3,0,45],["Xin tài liệu",0,-1,0,10],["Hẹn đợt sau",0,1,-1,5],["Trao đổi với nhóm",0,-2,0,20]],
 ["cafe01","cafe",7,22,"Một bàn cạnh cửa sổ","Quán còn một chỗ yên tĩnh nhìn ra phố.",["Đọc sách",-40000,2,-3,35],["Làm việc riêng",-40000,-3,0,45],["Quan sát phố",-35000,2,-2,25],["Rời quán",0,0,0,5]],
 ["cafe02","cafe",8,22,"Bạn cũ ghé qua","Một người quen tình cờ có mặt trong quán.",["Chào hỏi",0,-1,-1,10],["Hỏi thăm công việc",0,-2,-1,20],["Hẹn dịp khác",0,0,0,5],["Giữ khoảng riêng",0,1,0,5]],
 ["cafe03","cafe",7,22,"Mạng chập chờn","Kết nối mạng làm gián đoạn kế hoạch.",["Làm ngoại tuyến",0,-2,0,25],["Đổi chỗ",0,-1,0,10],["Đọc sách",0,2,-2,20],["Về nhà",0,0,-1,10]],
 ["cafe04","cafe",9,22,"Quán đông bất ngờ","Tiếng nói chuyện khiến việc tập trung khó hơn.",["Chờ bàn yên",0,-1,1,20],["Đổi kế hoạch",0,0,-1,10],["Mua mang đi",-35000,0,-1,10],["Rời đi",0,0,0,5]],
 ["cafe05","cafe",10,22,"Bảng tin cộng đồng","Một nhóm tổ chức buổi chia sẻ sách vào cuối tuần.",["Ghi lịch",0,-1,0,5],["Hỏi thêm",0,-2,0,15],["Chia sẻ với bạn",0,-1,0,5],["Bỏ qua",0,0,0,5]],
 ["park01","park",6,21,"Lối đi yên tĩnh","Công viên có gió nhẹ và một lối đi ít người.",["Đi dạo",0,-2,-5,30],["Ngồi nghỉ",0,4,-3,25],["Đọc sách",0,1,-2,30],["Về nhà",0,0,0,10]],
 ["park02","park",6,21,"Buổi sinh hoạt cộng đồng","Một nhóm đang chuẩn bị hoạt động vệ sinh công viên.",["Tham gia một lúc",0,-4,-2,35],["Hỏi lịch lần tới",0,-1,0,10],["Gửi lời động viên",0,0,-1,5],["Tiếp tục đi dạo",0,-1,-2,20]],
 ["park03","park",7,20,"Mưa đến sớm","Mây kéo đến, vài giọt mưa rơi xuống lối đi.",["Tìm chỗ trú",0,0,0,15],["Về nhà",0,-1,0,20],["Đợi mưa tạnh",0,1,-1,25],["Đổi lịch",0,0,-1,10]],
 ["park04","park",6,21,"Một khoảng thời gian trống","Lịch hẹn thay đổi, Minh có thêm một giờ.",["Lên kế hoạch tuần",0,-1,-2,20],["Nghe nhạc",0,3,-3,30],["Gọi người thân",0,-1,-2,15],["Quan sát phố",0,2,-2,25]],
 ["park05","park",6,20,"Hàng cây mới","Một đoạn đường vừa được trồng cây và mở lại.",["Khám phá lối mới",0,-2,-2,25],["Ghi nhớ đường",0,0,-1,10],["Chụp ảnh cảnh vật",0,-1,-2,15],["Đi lối cũ",0,-1,0,15]],
 ["shop01","shop",7,23,"Danh sách đồ thiết yếu","Một vài món đồ trong nhà đã hết.",["Mua đủ",-160000,-1,-2,20],["Mua phần cần nhất",-75000,-1,0,15],["So sánh giá",0,-1,0,15],["Quay lại sau",0,0,1,5]],
 ["shop02","shop",7,23,"Sản phẩm hết hàng","Món cần mua đã hết trên kệ.",["Chọn món thay thế",-45000,-1,0,10],["Hỏi lịch nhập",0,-1,0,5],["Tìm cửa hàng khác",0,-2,1,25],["Đổi kế hoạch",0,0,-1,5]],
 ["shop03","shop",7,23,"Hàng chờ dài","Chỉ có một quầy đang hoạt động.",["Chờ đến lượt",0,-2,1,20],["Mua sau",0,0,0,5],["Kiểm tra giỏ hàng",0,-1,0,10],["Bớt món chưa cần",0,0,-1,5]],
 ["shop04","shop",7,23,"Chi phí tuần này","Tờ danh sách nhắc tới những khoản nhỏ đã phát sinh.",["Lập lại ngân sách",0,-1,-2,15],["Mua theo danh sách",-90000,-1,0,15],["Hoãn khoản tùy chọn",0,0,-1,5],["Kiểm tra hóa đơn",0,-1,0,10]],
 ["shop05","shop",7,23,"Nhân viên mới","Nhân viên đang tìm vị trí một sản phẩm.",["Chờ và hỏi lịch sự",0,0,-1,10],["Tự tìm",0,-1,0,10],["Chọn món khác",-35000,0,0,10],["Quay lại sau",0,0,0,5]],
 ["restaurant01","restaurant",11,22,"Bữa ăn cùng bạn bè","Một nhóm bạn đang bàn chuyện gặp nhau.",["Tham gia",-110000,-2,-2,50],["Hẹn lần khác",0,0,0,5],["Đề xuất chỗ vừa túi tiền",-65000,-1,-1,40],["Ăn riêng",-45000,2,-1,25]],
 ["restaurant02","restaurant",11,22,"Món quen thay đổi","Quán vừa đổi thực đơn.",["Thử món mới",-95000,1,-1,30],["Chọn món đơn giản",-45000,2,-1,25],["Xem thêm lựa chọn",0,0,0,10],["Ăn ở nơi khác",0,-1,0,15]],
 ["restaurant03","restaurant",11,22,"Một người bạn đến muộn","Người bạn báo đang vướng công việc.",["Chờ thêm",0,-1,0,20],["Hẹn lại",0,0,-1,5],["Gọi món trước",-55000,2,-1,25],["Thống nhất giờ mới",0,0,0,5]],
 ["restaurant04","restaurant",11,22,"Chia sẻ cơ hội nghề nghiệp","Một người quen kể về lớp kỹ năng đang mở.",["Hỏi thông tin",0,-1,0,15],["Ghi chú",0,0,0,5],["Đề nghị gửi tài liệu",0,-1,0,10],["Đổi chủ đề",0,0,0,5]],
 ["restaurant05","restaurant",11,22,"Quán sắp đóng cửa","Nhân viên thông báo chỉ còn ít thời gian phục vụ.",["Gọi món nhanh",-45000,2,0,20],["Mua mang về",-55000,1,0,15],["Chuyển địa điểm",0,-1,0,15],["Về nhà",0,0,-1,10]]
 ];
 const followups={
 "home03:0": [
  "home",
  7,
  22,
  "Gia đình gửi lời nhắn",
  "Sau cuộc gọi trước, người thân gửi lời nhắn hỏi khi nào Minh có thể ghé thăm.",
  [
   "Sắp xếp lịch",
   0,
   -1,
   -1,
   10
  ],
  [
   "Gọi lại",
   0,
   -2,
   -1,
   20
  ],
  [
   "Hẹn tuần sau",
   0,
   0,
   0,
   5
  ],
  [
   "Để sau",
   0,
   0,
   0,
   5
  ]
 ],
 "home04:0": [
  "home",
  17,
  24,
  "Bài học có ích",
  "Kiến thức từ buổi học trước giúp Minh hiểu một việc đang vướng.",
  [
   "Ghi lại cách làm",
   0,
   -2,
   -1,
   20
  ],
  [
   "Thực hành thêm",
   0,
   -4,
   0,
   40
  ],
  [
   "Chia sẻ ghi chú",
   0,
   -1,
   0,
   10
  ],
  [
   "Nghỉ ngơi",
   0,
   4,
   -2,
   25
  ]
 ],
 "office02:0": [
  "office",
  8,
  18,
  "Đồng nghiệp chia sẻ tài liệu",
  "Người từng được Minh hỗ trợ gửi tài liệu có thể giúp nhóm tiết kiệm thời gian.",
  [
   "Xem tài liệu",
   0,
   -2,
   -1,
   20
  ],
  [
   "Cảm ơn và hẹn đọc",
   0,
   0,
   0,
   5
  ],
  [
   "Chia sẻ cho nhóm",
   0,
   -1,
   0,
   10
  ],
  [
   "Tiếp tục việc chính",
   0,
   0,
   0,
   5
  ]
 ],
 "office03:0": [
  "office",
  8,
  18,
  "Phản hồi về đề xuất",
  "Nhóm đã đọc ý tưởng cải tiến của Minh và muốn thử ở phạm vi nhỏ.",
  [
   "Thử nghiệm",
   0,
   -4,
   2,
   45
  ],
  [
   "Trao đổi tiêu chí",
   0,
   -2,
   -1,
   20
  ],
  [
   "Đề nghị đồng nghiệp góp ý",
   0,
   -2,
   0,
   20
  ],
  [
   "Lùi thời điểm thử",
   0,
   0,
   -1,
   5
  ]
 ],
 "office05:0": [
  "office",
  8,
  18,
  "Lịch buổi chia sẻ",
  "Thông báo mới về buổi chia sẻ kỹ năng đã được gửi đến nhóm.",
  [
   "Xem nội dung",
   0,
   -1,
   0,
   10
  ],
  [
   "Đăng ký lịch",
   0,
   -1,
   0,
   10
  ],
  [
   "Xin tài liệu sau",
   0,
   0,
   0,
   5
  ],
  [
   "Không tham dự",
   0,
   0,
   -1,
   5
  ]
 ],
 "cafe05:0": [
  "cafe",
  10,
  22,
  "Buổi chia sẻ sách",
  "Bảng tin cập nhật nội dung của buổi chia sẻ Minh từng ghi lịch.",
  [
   "Đọc thông tin",
   0,
   -1,
   0,
   10
  ],
  [
   "Tham gia một phần",
   0,
   -3,
   -2,
   35
  ],
  [
   "Ghi lại chủ đề",
   0,
   0,
   0,
   5
  ],
  [
   "Để dịp khác",
   0,
   0,
   0,
   5
  ]
 ],
 "restaurant04:0": [
  "restaurant",
  11,
  22,
  "Tài liệu từ người quen",
  "Người quen gửi thông tin lớp kỹ năng từng được nhắc tới.",
  [
   "Đọc thông tin",
   0,
   -1,
   0,
   10
  ],
  [
   "Hỏi về lịch học",
   0,
   -1,
   0,
   15
  ],
  [
   "Lưu tài liệu",
   0,
   0,
   0,
   5
  ],
  [
   "Bỏ qua",
   0,
   0,
   0,
   5
  ]
 ],
 "shop04:0": [
  "shop",
  7,
  23,
  "Danh sách mua sắm mới",
  "Sau khi lập lại ngân sách, Minh nhận ra có món chưa cần mua.",
  [
   "Mua phần thiết yếu",
   -65000,
   -1,
   -2,
   15
  ],
  [
   "Kiểm tra giá",
   0,
   -1,
   0,
   10
  ],
  [
   "Hoãn mua",
   0,
   0,
   -1,
   5
  ],
  [
   "Về nhà",
   0,
   0,
   0,
   10
  ]
 ]
};
 function followRow(source){return ["follow:"+source,...followups[source]]}
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 function ensure(s){if(!s.life||s.life.version!==1)s.life={version:1,clock:((s.week||1)-1)*10080+(s.day-1)*1440+s.min,seed:((Date.now()^Math.floor(Math.random()*4294967296))>>>0)||1,seen:{},pending:[],offer:null,visits:{},log:[],career:0,family:0,learning:0};const l=s.life;l.ready=Array.isArray(l.ready)?l.ready:[];l.week=1+Math.floor(l.clock/10080);return l}
 function random(l){let x=l.seed>>>0||1;x^=x<<13;x^=x>>>17;x^=x<<5;l.seed=x>>>0;return l.seed/4294967296}
 function eligible(s,loc){const l=ensure(s),h=s.min/60;return catalog.filter(r=>r[1]===loc&&h>=r[2]&&h<r[3]&&(l.seen[r[0]]===undefined||l.clock-l.seen[r[0]]>=2880))}
 function weight(s,r){let w=1;if(s.stress>=55&&["park01","home01","home04","cafe01"].includes(r[0]))w*=2;if(s.money<500000&&["shop04","restaurant02"].includes(r[0]))w*=2;if(s.energy<30&&["home01","park01","office04"].includes(r[0]))w*=2;if(r[0]==="office01"&&s.day===2)w*=1.6;if(r[0]==="office05"&&ensure(s).learning>0)w*=1.5;return w}
 function offer(s,loc){let l=ensure(s);l.ready=l.ready.filter(p=>p.expires>l.clock&&Object.hasOwn(followups,p.source));const due=l.ready.find(p=>{const row=followRow(p.source);return row[1]===loc&&s.min/60>=row[2]&&s.min/60<row[3]});if(due)return scene(s,followRow(due.source));if(l.offer?.loc===loc&&l.offer.clock===l.clock){const r=catalog.find(r=>r[0]===l.offer.id);return r?scene(s,r):null}if(l.visits[loc]!==undefined&&l.clock-l.visits[loc]<60)return null;const pool=eligible(s,loc);if(!pool.length)return null;let pick=random(l)*pool.reduce((a,r)=>a+weight(s,r),0);let r=pool[pool.length-1];for(const candidate of pool){pick-=weight(s,candidate);if(pick<0){r=candidate;break}}l.offer={id:r[0],loc,clock:l.clock};return scene(s,r)}
 function scene(s,r){const options=r.slice(6).map((c,i)=>[c[0],{money:c[1],energy:c[2],stress:c[3],m:r[0]+":"+i,lifeId:r[0],lifeChoice:i,lifeMinutes:c[4]}]).filter(c=>s.money+c[1].money>=0);return ["life:"+r[0],r[4],r[5],options]}
 function accept(s,e){if(!e.lifeId)return;const l=ensure(s),r=e.lifeId.startsWith("follow:")&&Object.hasOwn(followups,e.lifeId.slice(7))?followRow(e.lifeId.slice(7)):catalog.find(r=>r[0]===e.lifeId);if(!r)return;if(e.lifeId.startsWith("follow:"))l.ready=l.ready.filter(p=>p.source!==e.lifeId.slice(7));l.seen[r[0]]=l.clock;l.visits[r[1]]=l.clock;l.offer=null;l.log.push({id:r[0],choice:e.lifeChoice,clock:l.clock});if(l.log.length>200)l.log.shift();
 const choices={"home03:0":["family",2,1440],"home04:0":["learning",3,1440],"office02:0":["career",2,2880],"office03:0":["career",3,2880],"office05:0":["learning",2,1440],"cafe05:0":["learning",1,1440],"restaurant04:0":["career",1,1440],"shop04:0":["stress",-2,1440]};
 const v=choices[e.m];if(v)l.pending.push({key:v[0],delta:v[1],due:l.clock+v[2],source:e.m})}
 function advance(s,minutes){const l=ensure(s);l.clock+=minutes;const due=l.pending.filter(p=>p.due<=l.clock);l.pending=l.pending.filter(p=>p.due>l.clock);for(const p of due){const target=p.key==="stress"?s:l;target[p.key]=clamp((target[p.key]||0)+p.delta,0,100);s.memories.push({id:"consequence:"+p.source,day:1+Math.floor(p.due/1440)%7,min:p.due%1440,week:1+Math.floor(p.due/10080)});if(Object.hasOwn(followups,p.source)&&l.clock<p.due+7*1440&&!l.ready.some(x=>x.source===p.source))l.ready.push({source:p.source,expires:p.due+7*1440})}l.week=1+Math.floor(l.clock/10080);l.ready=l.ready.filter(p=>p.expires>l.clock);return due}
 root.LifeProbability={catalog,followups,ensure,eligible,weight,offer,accept,advance};
})(globalThis);
