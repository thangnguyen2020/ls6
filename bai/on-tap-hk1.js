/* ÔN TẬP HỌC KÌ I – PHÂN MÔN LỊCH SỬ (bài 7 – 10)
   Bài kiểm tra 25 phút, chấm thang điểm 10. Câu hỏi soạn lại theo đề cương ôn tập và SGK,
   không chép nguyên văn sách. Muốn thêm câu hỏi: thêm dòng vào các mảng TN, DS, DK, NOI, SX, NAM, TL.
   Phần II (mảng TL) trước đây là tự luận, nay là các câu nhiều lựa chọn theo chủ đề để con vừa học vừa ôn. */
(function(){
var TEN={"bai-07":"Bài 7. Ai Cập và Lưỡng Hà","bai-08":"Bài 8. Ấn Độ","bai-09":"Bài 9. Trung Quốc","bai-10":"Bài 10. Hy Lạp và La Mã"};

/* ---- 1. Trắc nghiệm nhiều lựa chọn: [bài, câu hỏi, đúng, sai1, sai2, sai3, giải thích, 1 = có trong đề cương] ---- */
var TN=[
 ["bai-08","Nền văn minh Ấn Độ cổ đại hình thành chủ yếu ở đâu?","Lưu vực sông Ấn và sông Hằng","Lưu vực sông Ơ-phơ-rát và Ti-gơ-rơ","Lưu vực sông Hoàng Hà và Trường Giang","Lưu vực sông Nin","Ấn Độ cổ đại gắn với hai con sông lớn là sông Ấn và sông Hằng.",1],
 ["bai-07","Nền văn minh Ai Cập cổ đại hình thành chủ yếu ở đâu?","Lưu vực sông Nin","Lưu vực sông Ấn và sông Hằng","Lưu vực sông Ơ-phơ-rát và Ti-gơ-rơ","Lưu vực sông Hoàng Hà và Trường Giang","Ai Cập là “tặng phẩm của sông Nin”, ở đông bắc châu Phi.",1],
 ["bai-09","Hai con sông lớn gắn với văn minh Trung Quốc cổ đại là","sông Hoàng Hà và Trường Giang","sông Ấn và sông Hằng","sông Nin và sông Ấn","sông Ti-gơ-rơ và Ơ-phơ-rát","Văn minh Trung Quốc ra đời ở lưu vực Hoàng Hà, rồi mở rộng xuống Trường Giang.",1],
 ["bai-09","Ý nghĩa nổi bật của việc phát minh ra giấy và kĩ thuật in là gì?","Giúp lưu giữ và truyền bá kiến thức rộng rãi hơn","Thay thế mọi cách giao tiếp bằng lời nói","Chỉ dùng cho buôn bán trên biển","Chấm dứt mọi cuộc chiến tranh","Có giấy và kĩ thuật in, sách vở được làm ra nhiều hơn nên kiến thức lan rộng.",1],
 ["bai-08","Đặc điểm nổi bật của xã hội Ấn Độ cổ đại là gì?","Xã hội chia thành các đẳng cấp có địa vị khác nhau","Mọi người đều có địa vị bình đẳng","Người dân được tự chọn đẳng cấp","Xã hội chỉ chia theo nghề nghiệp","Chế độ Vác-na chia xã hội thành 4 đẳng cấp, sinh ra ở đẳng cấp nào thì ở mãi đẳng cấp đó.",1],
 ["bai-09","Thứ tự ra đời của ba triều đại đầu tiên ở Trung Quốc là","Hạ – Thương – Chu","Chu – Thương – Hạ","Thương – Hạ – Chu","Hạ – Chu – Thương","Nhà Hạ (thế kỉ XXI TCN), nhà Thương (1523 TCN), nhà Chu (1027 TCN).",1],
 ["bai-09","Nho giáo được truyền sang Việt Nam, Triều Tiên, Nhật Bản cho thấy điều gì?","Sự giao lưu văn hoá giữa Trung Quốc và các nước trong khu vực","Các nước châu Á có phong tục giống hệt nhau","Các nước láng giềng phụ thuộc hoàn toàn vào Trung Quốc","Văn hoá bản địa bị thay thế hoàn toàn","Các nước tiếp thu Nho giáo nhưng vẫn giữ văn hoá riêng, đó là giao lưu văn hoá.",1],
 ["bai-09","Vì sao chữ viết Trung Quốc cổ đại vẫn có giá trị với việc nghiên cứu lịch sử ngày nay?","Giúp lưu giữ và tìm hiểu thông tin về quá khứ","Thay thế hết các chữ viết khác","Giúp mọi nước dùng chung một ngôn ngữ","Xoá bỏ khác biệt văn hoá giữa các dân tộc","Chữ viết ghi lại sự việc, nhờ đó người sau đọc được chuyện xưa.",1],
 ["bai-08","Đóng góp nào của người Ấn Độ cổ đại ảnh hưởng lớn tới toán học thế giới?","Hệ chữ số có số 0","Hệ chữ cái La-tinh","Kĩ thuật làm giấy","Chữ tượng hình","Người Ấn Độ sáng tạo 10 chữ số, đặc biệt là số 0; người Ả Rập truyền sang châu Âu.",1],
 ["bai-09","Nho giáo có ảnh hưởng lâu dài ở nhiều nước châu Á chủ yếu vì","đưa ra quan niệm về đạo đức, trật tự và quan hệ xã hội","đề cao chinh phục, mở rộng lãnh thổ","khuyên mọi việc thuận theo tự nhiên","bàn về cách làm nông nghiệp và thủ công","Nho giáo dạy cách cư xử trong gia đình, xã hội, giúp giữ trật tự nên được nhiều nước tiếp thu.",1],
 ["bai-07","Ai Cập cổ đại nằm ở khu vực nào?","Đông Bắc châu Phi","Tây Nam Á","Nam Âu","Đông Á","Ai Cập ở đông bắc châu Phi, dọc hai bên bờ sông Nin.",0],
 ["bai-07","“Lưỡng Hà” có nghĩa là gì?","Vùng đất giữa hai con sông","Vùng đất có hai mùa","Hai vương quốc","Vùng có hai dãy núi","Lưỡng Hà nằm giữa sông Ơ-phơ-rát và sông Ti-gơ-rơ.",0],
 ["bai-07","Khoảng năm 3200 TCN, ai thống nhất các nôm, lập nhà nước Ai Cập?","Vua Mê-nét","Vua Ha-mu-ra-bi","Pê-ri-clét","Tần Thuỷ Hoàng","Mê-nét thống nhất các nôm, mở đầu nhà nước Ai Cập.",0],
 ["bai-07","Vua Ai Cập được gọi là gì?","Pha-ra-ông","En-xi","Hoàng đế","Bra-man","Pha-ra-ông nghĩa là “kẻ ngự trong cung điện”.",0],
 ["bai-07","Người Lưỡng Hà viết chữ hình nêm trên vật liệu gì?","Đất sét ướt","Giấy pa-pi-rút","Mai rùa, xương thú","Lá cọ","Họ dùng que nhọn ấn lên đất sét ướt rồi phơi khô.",0],
 ["bai-07","Người Ai Cập viết chữ tượng hình chủ yếu trên","giấy pa-pi-rút","đất sét ướt","thẻ tre","vải lụa","Giấy pa-pi-rút làm từ cây sậy mọc ven sông Nin.",0],
 ["bai-07","Hệ đếm 60 của người Lưỡng Hà ngày nay vẫn dùng để làm gì?","Tính giờ, phút, giây","Đo chiều dài","Đếm tiền","Đo cân nặng","1 giờ = 60 phút, 1 phút = 60 giây.",0],
 ["bai-07","Kim tự tháp Kê-ốp cao khoảng bao nhiêu?","147 m","47 m","1 470 m","14 m","Kim tự tháp Kê-ốp cao khoảng 147 m.",0],
 ["bai-07","Công trình nào thuộc Lưỡng Hà cổ đại?","Vườn treo Ba-bi-lon","Kim tự tháp Kê-ốp","Đền Pác-tê-nông","Đại bảo tháp San-chi","Vườn treo Ba-bi-lon là kì quan của Lưỡng Hà.",0],
 ["bai-07","Nhà nước Ai Cập và Lưỡng Hà cổ đại thuộc kiểu nhà nước nào?","Quân chủ chuyên chế","Dân chủ chủ nô","Cộng hoà","Đế chế La Mã","Vua đứng đầu và có toàn quyền.",0],
 ["bai-07","Năm 539 TCN, Lưỡng Hà bị ai chinh phục?","Người Ba Tư","Người La Mã","Người Hy Lạp","Người A-ri-a","Năm 539 TCN, Ba Tư chiếm Lưỡng Hà.",0],
 ["bai-08","Chế độ Vác-na chia xã hội Ấn Độ thành mấy đẳng cấp?","4","3","5","2","Bra-man, Ksa-tri-a, Vai-si-a, Su-đra.",0],
 ["bai-08","Đẳng cấp cao nhất trong chế độ Vác-na là","Bra-man","Ksa-tri-a","Vai-si-a","Su-đra","Bra-man gồm tăng lữ, quý tộc.",0],
 ["bai-08","Phật giáo do ai sáng lập?","Xít-đác-ta Gô-ta-ma (Thích Ca Mâu Ni)","Khổng Tử","Hô-me","Vua A-sô-ca","Phật giáo hình thành khoảng thế kỉ VI TCN.",0],
 ["bai-08","Hai bộ sử thi nổi tiếng của Ấn Độ là","Ma-ha-bha-ra-ta và Ra-ma-y-a-na","I-li-át và Ô-đi-xê","Kinh Thi và Sở Từ","Sử kí và Hán thư","Hai sử thi này ảnh hưởng nhiều tới văn học Đông Nam Á.",0],
 ["bai-08","Công trình kiến trúc tiêu biểu của Ấn Độ cổ đại là","Đại bảo tháp San-chi","Vạn Lý Trường Thành","Đấu trường Cô-li-dê","Kim tự tháp Kê-ốp","Cùng với cột đá A-sô-ca.",0],
 ["bai-08","Ai học chữ số Ấn Độ rồi truyền sang châu Âu?","Người Ả Rập","Người La Mã","Người Trung Quốc","Người Ai Cập","Vì thế ngày nay nhiều người gọi là “chữ số Ả Rập”.",0],
 ["bai-09","Năm 221 TCN, ai thống nhất Trung Quốc?","Tần Thuỷ Hoàng","Lưu Bang","Khổng Tử","Ốc-ta-vi-út","Vua nước Tần thống nhất Trung Quốc và xưng Hoàng đế.",0],
 ["bai-09","Chữ khắc trên mai rùa, xương thú của Trung Quốc gọi là gì?","Giáp cốt văn","Chữ hình nêm","Chữ Phạn","Chữ tượng hình","Có từ thời nhà Thương, là nguồn gốc của chữ Hán.",0],
 ["bai-09","Ai là người đặt nền móng cho Nho giáo?","Khổng Tử","Lão Tử","Tư Mã Thiên","Hoa Đà","Khổng Tử là nhà tư tưởng lớn của Trung Quốc.",0],
 ["bai-09","Thứ nào KHÔNG nằm trong bốn phát minh của Trung Quốc?","Đồng hồ","Giấy","La bàn","Thuốc nổ","Bốn phát minh: giấy, thuốc nổ, la bàn, kĩ thuật in.",0],
 ["bai-09","Nông dân mất ruộng, nhận ruộng của địa chủ để cày và nộp tô gọi là gì?","Tá điền","Quý tộc","Nô lệ","Thương nhân","Tá điền phải nộp tô cho địa chủ.",0],
 ["bai-09","Bộ Sử kí nổi tiếng là của ai?","Tư Mã Thiên","Ban Cố","Khổng Tử","Hê-rô-đốt","Tư Mã Thiên viết Sử kí.",0],
 ["bai-10","Trung tâm của Hy Lạp cổ đại ở đâu?","Miền nam bán đảo Ban-căng","Bán đảo I-ta-li-a","Đông Bắc châu Phi","Lưu vực sông Hằng","Lãnh thổ Hy Lạp cổ đại rộng hơn Hy Lạp ngày nay.",0],
 ["bai-10","Thành bang tiêu biểu cho nền dân chủ cổ đại là","A-ten","Xpác","Rô-ma","Ba-bi-lon","Ở A-ten, Đại hội nhân dân bàn và biểu quyết việc hệ trọng.",0],
 ["bai-10","Người La Mã để lại hệ chữ cái nào ngày nay vẫn dùng?","Chữ cái La-tinh","Chữ hình nêm","Giáp cốt văn","Chữ Phạn","Chữ cái La-tinh A, B, C… và chữ số La Mã I, V, X…",0],
 ["bai-10","Ai là tác giả hai bản trường ca I-li-át và Ô-đi-xê?","Hô-me","Xô-phốc","Pi-ta-go","Khổng Tử","Hô-me là nhà thơ Hy Lạp cổ đại.",0],
 ["bai-10","Công trình nào là của La Mã cổ đại?","Đấu trường Cô-li-dê","Đền Pác-tê-nông","Vườn treo Ba-bi-lon","Đại bảo tháp San-chi","Đền Pác-tê-nông là của Hy Lạp.",0],
 ["bai-10","Nhóm nào toàn là nhà toán học Hy Lạp cổ đại?","Pi-ta-go, Ta-lét, Ác-si-mét","Hô-me, Xô-phốc, Pê-ri-clét","Khổng Tử, Lão Tử, Hoa Đà","Mê-nét, Ha-mu-ra-bi, A-sô-ca","Ba nhà toán học nổi tiếng của Hy Lạp.",0],
 ["bai-10","Năm 27 TCN, ai mở đầu thời kì đế chế La Mã?","Ốc-ta-vi-út","Pê-ri-clét","Lưu Bang","Mê-nét","Ốc-ta-vi-út được tôn là Đấng tối cao.",0],
 ["bai-10","Đất đai Hy Lạp nhiều núi, đồng bằng nhỏ hẹp nên thích hợp trồng","nho và ô liu","lúa nước","lúa mì trên đồng bằng rộng","chè và cà phê","Người Hy Lạp làm rượu nho, dầu ô liu để buôn bán qua biển.",0]
];

/* ---- 2. Đúng / sai: {b, doan, y:[[ý, đúng?, giải thích] x3], dc} ---- */
var DS=[
 {b:"bai-07",dc:1,doan:"Sông Nin dài khoảng 6 500 km. Phù sa sông Nin bồi đắp thành một dải đất màu mỡ, có nơi dày tới 10 m. Mỗi năm nước sông Nin tưới cho cây trồng, lại là đường giao thông quan trọng. Nhờ vậy, vùng đất khô cằn trở thành nơi trù phú.",
  y:[["Ai Cập được hình thành trên lưu vực sông Nin.",true,"Đúng. Ai Cập là “tặng phẩm của sông Nin”."],
     ["Phù sa sông Nin góp phần tạo nên vùng đất thuận lợi cho nông nghiệp.",true,"Đúng. Đất phù sa màu mỡ, dễ trồng trọt."],
     ["Văn minh Ai Cập phát triển hoàn toàn nhờ tự nhiên, không do con người.",false,"Sai. Thiên nhiên thuận lợi, nhưng con người phải đắp đê, đào kênh, làm thuỷ lợi mới phát triển được."]]},
 {b:"bai-07",dc:1,doan:"Giống sông Nin ở Ai Cập, hai sông Ti-gơ-rơ và Ơ-phơ-rát rất quan trọng với Lưỡng Hà. Mùa xuân, băng tuyết trên núi tan, nước hai sông dâng cao gây lũ lớn. Nước rút đi để lại lớp phù sa màu mỡ, hợp trồng lúa mì, lúa mạch. Hai con sông còn là đường buôn bán, nối Lưỡng Hà với nhiều vùng khác.",
  y:[["Lưỡng Hà được hình thành trên lưu vực sông Ti-gơ-rơ và Ơ-phơ-rát.",true,"Đúng. Lưỡng Hà là vùng đất giữa hai con sông."],
     ["Lũ lụt tuy gây ngập nhưng bồi đắp phù sa, thuận lợi cho nông nghiệp.",true,"Đúng. Lớp phù sa sau lũ rất màu mỡ."],
     ["Sự phát triển của Lưỡng Hà chỉ do tự nhiên, không cần con người thích ứng.",false,"Sai. Người Lưỡng Hà phải làm đê, đào kênh, biết lợi dụng và chế ngự dòng sông."]]},
 {b:"bai-08",doan:"Ấn Độ cổ đại có hai con sông lớn là sông Ấn và sông Hằng. Lưu vực sông Ấn chịu ảnh hưởng của sa mạc nên ít mưa, khô nóng; lưu vực sông Hằng nhờ gió mùa nên mưa nhiều. Người A-ri-a từ Trung Á vào miền Bắc Ấn Độ và lập ra chế độ Vác-na.",
  y:[["Ấn Độ cổ đại hình thành ở lưu vực sông Ấn và sông Hằng.",true,"Đúng."],
     ["Lưu vực sông Ấn mưa rất nhiều nhờ gió mùa.",false,"Sai. Lưu vực sông Hằng mới mưa nhiều nhờ gió mùa; sông Ấn khô nóng."],
     ["Chế độ Vác-na chia xã hội thành 4 đẳng cấp.",true,"Đúng. Bra-man, Ksa-tri-a, Vai-si-a, Su-đra."]]},
 {b:"bai-09",doan:"Văn minh Trung Quốc ra đời ở lưu vực sông Hoàng Hà, sau đó lan xuống sông Trường Giang. Năm 221 TCN, vua nước Tần thống nhất Trung Quốc, xưng Hoàng đế và thống nhất đo lường, tiền tệ, chữ viết, pháp luật.",
  y:[["Văn minh Trung Quốc ra đời đầu tiên ở lưu vực sông Hoàng Hà.",true,"Đúng."],
     ["Lưu Bang là người thống nhất Trung Quốc năm 221 TCN.",false,"Sai. Đó là Tần Thuỷ Hoàng. Lưu Bang lập nhà Hán năm 206 TCN."],
     ["Nhà Tần thống nhất cả chữ viết và tiền tệ.",true,"Đúng. Cùng với đo lường và pháp luật."]]},
 {b:"bai-10",doan:"Hy Lạp cổ đại có bờ biển dài, nhiều vũng vịnh, đất đai nhiều núi, đồng bằng nhỏ hẹp. Người Hy Lạp sống trong các thành bang. Ở A-ten, Đại hội nhân dân gồm công dân nam từ 18 tuổi trở lên bàn và quyết định việc hệ trọng.",
  y:[["Hy Lạp có nhiều hải cảng vì bờ biển có nhiều vũng vịnh.",true,"Đúng. Nhờ vậy buôn bán đường biển phát triển."],
     ["Hy Lạp có đồng bằng rộng lớn, rất hợp trồng lúa nước.",false,"Sai. Đồng bằng nhỏ hẹp, hợp trồng nho và ô liu."],
     ["Mọi người dân A-ten, kể cả nô lệ, đều được dự Đại hội nhân dân.",false,"Sai. Chỉ công dân nam từ 18 tuổi trở lên."]]},
 {b:"bai-07",doan:"Người Ai Cập và Lưỡng Hà cổ đại để lại nhiều thành tựu: chữ tượng hình, chữ hình nêm, hệ đếm, lịch, kim tự tháp và vườn treo Ba-bi-lon.",
  y:[["Chữ hình nêm là chữ viết của người Lưỡng Hà.",true,"Đúng. Viết trên đất sét ướt."],
     ["Người Ai Cập dùng hệ đếm 60.",false,"Sai. Ai Cập dùng hệ đếm 10, Lưỡng Hà mới dùng hệ đếm 60."],
     ["Lịch của họ có 12 tháng, mỗi tháng 29 hoặc 30 ngày.",true,"Đúng."]]},
 {b:"bai-08",doan:"Người Ấn Độ cổ đại sáng tạo chữ Phạn, hai bộ sử thi lớn và 10 chữ số. Ấn Độ cũng là quê hương của đạo Bà La Môn (sau là đạo Hin-đu) và Phật giáo.",
  y:[["Người Ấn Độ sáng tạo ra số 0.",true,"Đúng. Người Ả Rập học rồi truyền sang châu Âu."],
     ["Phật giáo do Khổng Tử sáng lập.",false,"Sai. Phật giáo do Xít-đác-ta Gô-ta-ma sáng lập. Khổng Tử đặt nền móng Nho giáo."],
     ["Đạo Bà La Môn là tôn giáo ra đời sớm nhất ở Ấn Độ.",true,"Đúng."]]}
];

/* ---- 3. Điền khuyết: đoạn văn có [[từ cần điền]]; mỗi đề chọn 4 chỗ trống; nhieu = từ gây nhiễu ---- */
var DK=[
 {b:"bai-09",dc:1,doan:"Ấn Độ và Trung Quốc cổ đại để lại nhiều thành tựu. Ở Ấn Độ, bên cạnh Phật giáo còn có [[Hin-đu giáo]]. Người Ấn Độ sáng tác bộ sử thi [[Ma-ha-bha-ra-ta]] và Ra-ma-y-a-na, ảnh hưởng lớn tới [[văn học]] Đông Nam Á. Ở Trung Quốc, [[Kinh Thi]] và Sở Từ là những tập thơ cổ tiêu biểu. Về tư tưởng, [[Nho giáo]] do Khổng Tử sáng lập. Người Trung Quốc còn phát minh ra [[la bàn]] và thuốc súng, giúp ích cho đi biển và quân sự.",
  nhieu:["chữ Phạn","toán học","Phật giáo","Sử kí"]},
 {b:"bai-07",doan:"Người Ai Cập viết chữ [[tượng hình]] trên giấy [[pa-pi-rút]]. Người Lưỡng Hà viết chữ [[hình nêm]] trên [[đất sét]]. Ai Cập dùng hệ đếm [[10]], còn Lưỡng Hà dùng hệ đếm [[60]].",
  nhieu:["Phạn","mai rùa","12","La-tinh"]},
 {b:"bai-10",doan:"Người La Mã sáng tạo ra chữ cái [[La-tinh]] và chữ số La Mã. Nhà thơ [[Hô-me]] để lại hai bản trường ca I-li-át và Ô-đi-xê. Hy Lạp có nhà toán học [[Pi-ta-go]]. Đền [[Pác-tê-nông]] ở A-ten và đấu trường [[Cô-li-dê]] ở Rô-ma là những công trình nổi tiếng.",
  nhieu:["Khổng Tử","San-chi","hình nêm","Kê-ốp"]},
 {b:"bai-09",doan:"Từ thời nhà Thương, người Trung Quốc khắc chữ trên mai rùa, xương thú, gọi là [[giáp cốt văn]]. [[Tư Mã Thiên]] viết bộ Sử kí. Bốn phát minh nổi tiếng là giấy, thuốc nổ, [[la bàn]] và [[kĩ thuật in]]. Năm 221 TCN, [[Tần Thuỷ Hoàng]] thống nhất Trung Quốc.",
  nhieu:["chữ hình nêm","Lưu Bang","đồng hồ","Hô-me"]},
 {b:"bai-08",doan:"Chế độ [[Vác-na]] chia xã hội Ấn Độ thành bốn đẳng cấp, cao nhất là [[Bra-man]]. Người Ấn Độ sáng tạo ra chữ [[Phạn]] và 10 chữ số, đặc biệt là số [[0]]. [[Phật giáo]] do Xít-đác-ta Gô-ta-ma sáng lập.",
  nhieu:["Su-đra","Nho giáo","1","tượng hình"]}
];

/* ---- 4. Nối: mỗi bộ có nhiều cặp, mỗi đề lấy 4 cặp ---- */
var NOI=[
 {b:"bai-07",ten:"Nối mỗi nền văn minh với dòng sông của nó",cap:[["Ai Cập","Sông Nin"],["Lưỡng Hà","Sông Ti-gơ-rơ và Ơ-phơ-rát"],["Ấn Độ","Sông Ấn và sông Hằng"],["Trung Quốc","Sông Hoàng Hà và Trường Giang"]]},
 {b:"bai-10",ten:"Nối mỗi công trình với nơi có công trình đó",cap:[["Kim tự tháp Kê-ốp","Ai Cập"],["Vườn treo Ba-bi-lon","Lưỡng Hà"],["Đại bảo tháp San-chi","Ấn Độ"],["Vạn Lý Trường Thành","Trung Quốc"],["Đền Pác-tê-nông","Hy Lạp"],["Đấu trường Cô-li-dê","La Mã"]]},
 {b:"bai-09",ten:"Nối mỗi người với việc làm nổi bật",cap:[["Mê-nét","Thống nhất Ai Cập (khoảng 3200 TCN)"],["Tần Thuỷ Hoàng","Thống nhất Trung Quốc (221 TCN)"],["Khổng Tử","Đặt nền móng cho Nho giáo"],["Hô-me","Trường ca I-li-át và Ô-đi-xê"],["Tư Mã Thiên","Viết bộ Sử kí"],["Ốc-ta-vi-út","Mở đầu thời đế chế La Mã"],["Xít-đác-ta Gô-ta-ma","Sáng lập Phật giáo"]]},
 {b:"bai-07",ten:"Nối mỗi loại chữ viết với nền văn minh",cap:[["Chữ tượng hình","Ai Cập"],["Chữ hình nêm","Lưỡng Hà"],["Chữ Phạn","Ấn Độ"],["Giáp cốt văn","Trung Quốc"],["Chữ cái La-tinh","La Mã"]]},
 {b:"bai-08",ten:"Nối mỗi tên gọi với ý nghĩa",cap:[["Pha-ra-ông","Vua Ai Cập cổ đại"],["En-xi","Vua (người đứng đầu) ở Lưỡng Hà"],["Bra-man","Đẳng cấp cao nhất ở Ấn Độ"],["Tá điền","Nông dân nhận ruộng của địa chủ, nộp tô"],["Thành bang","Nước nhỏ có thành thị làm trung tâm"],["Viện Nguyên lão","Giúp việc cho Hoàng đế La Mã"]]}
];

/* ---- 5. Sắp xếp mốc thời gian: [sự kiện, năm (số âm = TCN), cách ghi năm] ---- */
var SX=[
 {b:"bai-09",ten:"Trung Quốc",su:[["Nhà Hạ được thành lập",-2050,"Thế kỉ XXI TCN"],["Mở đầu nhà Thương",-1523,"1523 TCN"],["Mở đầu nhà Chu",-1027,"1027 TCN"],["Nhà Tần thống nhất Trung Quốc",-221,"221 TCN"],["Lưu Bang lập nhà Hán",-206,"206 TCN"],["Nhà Tuỳ được thành lập",581,"581"]]},
 {b:"bai-07",ten:"Ai Cập và Lưỡng Hà",su:[["Mê-nét thống nhất Ai Cập",-3200,"khoảng 3200 TCN"],["Các thành bang của người Xu-me",-3000,"khoảng 3000 TCN"],["Ha-mu-ra-bi làm vua Ba-bi-lon",-1792,"1792 TCN"],["Ba Tư chiếm Lưỡng Hà",-539,"539 TCN"],["La Mã chiếm Ai Cập",-50,"giữa thế kỉ I TCN"]]},
 {b:"bai-08",ten:"Ấn Độ",su:[["Khởi đầu văn minh sông Ấn",-2500,"2500 TCN"],["Khởi đầu văn minh sông Hằng",-1500,"1500 TCN"],["Mở đầu Vương quốc Ma-ga-đa",-600,"600 TCN"],["Thành lập Vương triều Mô-ri-a",-321,"321 TCN"],["Vương triều Mô-ri-a bị lật đổ",-185,"185 TCN"]]},
 {b:"bai-10",ten:"Hy Lạp và La Mã",su:[["La Mã: thời kì vương chính",-753,"753 TCN"],["La Mã: thời kì cộng hoà",-510,"510 TCN"],["Hy Lạp bị La Mã thôn tính",-30,"30 TCN"],["Ốc-ta-vi-út mở đầu thời đế chế",-27,"27 TCN"],["Đế chế Tây La Mã bị tiêu diệt",476,"476"]]},
 {b:"bai-07",ten:"Nhiều nền văn minh",su:[["Mê-nét thống nhất Ai Cập",-3200,"khoảng 3200 TCN"],["Khởi đầu văn minh sông Ấn",-2500,"2500 TCN"],["La Mã: thời kì vương chính",-753,"753 TCN"],["Nhà Tần thống nhất Trung Quốc",-221,"221 TCN"],["Đế chế Tây La Mã bị tiêu diệt",476,"476"]]}
];

/* ---- 6. Điền năm: [bài, câu hỏi, số đúng, có TCN?, giải thích] ---- */
var NAM=[
 ["bai-07","Mê-nét thống nhất Ai Cập vào khoảng năm",3200,1,"Khoảng năm 3200 TCN."],
 ["bai-07","Ba Tư chiếm Lưỡng Hà vào năm",539,1,"Năm 539 TCN."],
 ["bai-08","Văn minh sông Ấn khởi đầu khoảng năm",2500,1,"Khoảng năm 2500 TCN."],
 ["bai-08","Vương triều Mô-ri-a được thành lập năm",321,1,"Năm 321 TCN."],
 ["bai-09","Nhà Tần thống nhất Trung Quốc năm",221,1,"Năm 221 TCN."],
 ["bai-09","Lưu Bang lập ra nhà Hán năm",206,1,"Năm 206 TCN."],
 ["bai-09","Nhà Tuỳ thống nhất lại Trung Quốc năm",581,0,"Năm 581 (Công nguyên)."],
 ["bai-09","Nhà Thương mở đầu năm",1523,1,"Năm 1523 TCN."],
 ["bai-10","La Mã bắt đầu thời kì vương chính năm",753,1,"Năm 753 TCN."],
 ["bai-10","Ốc-ta-vi-út mở đầu thời đế chế La Mã năm",27,1,"Năm 27 TCN."],
 ["bai-10","Đế chế Tây La Mã bị tiêu diệt năm",476,0,"Năm 476 (Công nguyên)."],
 ["bai-10","La Mã chuyển sang thời kì cộng hoà năm",510,1,"Năm 510 TCN."]
];

/* ---- 7. Phần II – Trắc nghiệm theo chủ đề (trước đây là tự luận): mỗi chủ đề 2 điểm = 4 câu x 0,5.
   {b: bài, dc: 1 = có trong đề cương, q: chủ đề, c: [[câu hỏi, đúng, sai1, sai2, sai3, giải thích], … 4 câu]} ---- */
var TL=[
 {b:"bai-10",dc:1,q:"Thành tựu tiêu biểu về chữ viết, khoa học, kiến trúc và điêu khắc của Hy Lạp và La Mã cổ đại",c:[
  ["Hệ chữ cái nào của người La Mã cổ đại ngày nay được dùng phổ biến trên thế giới?","Chữ cái La-tinh (A, B, C…)","Chữ tượng hình","Chữ hình nêm","Giáp cốt văn","Người La Mã hoàn thiện hệ chữ cái La-tinh (A, B, C…) và chữ số La Mã (I, V, X…). Chữ Việt ngày nay cũng dùng chữ cái La-tinh."],
  ["Nhóm nào gồm toàn các nhà toán học nổi tiếng của Hy Lạp cổ đại?","Pi-ta-go, Ta-lét, Ác-si-mét","Khổng Tử, Lão Tử, Tư Mã Thiên","Hoa Đà, Trương Hành, Tư Mã Thiên","Mê-nét, Ham-mu-ra-bi, Tần Thuỷ Hoàng","Pi-ta-go, Ta-lét, Ác-si-mét là nhà toán học Hy Lạp. Người Hy Lạp, La Mã còn làm ra dương lịch; sử học có Hê-rô-đốt."],
  ["Hai công trình kiến trúc nào thuộc về Hy Lạp và La Mã cổ đại?","Đền Pác-tê-nông và đấu trường Cô-li-dê","Kim tự tháp và tượng Nhân sư","Vạn Lý Trường Thành và lăng Ly Sơn","Đại bảo tháp San-chi và cột đá A-sô-ca","Đền Pác-tê-nông ở Hy Lạp, đấu trường Cô-li-dê ở La Mã. Các công trình còn lại thuộc Ai Cập, Trung Quốc, Ấn Độ."],
  ["Bức tượng nào là tác phẩm điêu khắc nổi tiếng của Hy Lạp cổ đại?","Tượng Thần Vệ nữ Mi-lô","Tượng Nhân sư","Tượng binh lính đất nung","Tượng Nữ thần Tự do","Điêu khắc Hy Lạp nổi tiếng có tượng Thần Vệ nữ Mi-lô, Lực sĩ ném đĩa, Nữ thần A-tê-na. Tượng Nữ thần Tự do ở Mỹ mới làm từ thế kỉ XIX."]]},
 {b:"bai-08",dc:1,q:"Thành tựu tiêu biểu về chữ viết, văn học, tôn giáo, khoa học, kiến trúc và điêu khắc của Ấn Độ cổ đại",c:[
  ["Người Ấn Độ cổ đại dùng chữ gì, và có hai bộ sử thi nào nổi tiếng?","Chữ Phạn; sử thi Ma-ha-bha-ra-ta và Ra-ma-y-a-na","Chữ hình nêm; sử thi I-li-át và Ô-đi-xê","Chữ La-tinh; sử thi Ma-ha-bha-ra-ta và Ra-ma-y-a-na","Chữ Phạn; Kinh Thi và Sử kí","Người Ấn Độ dùng chữ Phạn và có hai bộ sử thi Ma-ha-bha-ra-ta, Ra-ma-y-a-na. I-li-át, Ô-đi-xê là của Hy Lạp; Kinh Thi, Sử kí là của Trung Quốc."],
  ["Những tôn giáo nào ra đời ở Ấn Độ cổ đại?","Đạo Bà La Môn (sau thành đạo Hin-đu) và Phật giáo","Nho giáo và Đạo giáo","Thiên Chúa giáo và Hồi giáo","Đạo Bà La Môn và Nho giáo","Ấn Độ là quê hương của đạo Bà La Môn (sau là đạo Hin-đu) và Phật giáo. Nho giáo ra đời ở Trung Quốc."],
  ["Phát minh khoa học nào của người Ấn Độ cổ đại cả thế giới dùng đến ngày nay?","Các chữ số, đặc biệt là số 0","Giấy và kĩ thuật in","Hệ đếm 60","Chữ số La Mã (I, V, X)","Người Ấn Độ sáng tạo ra các chữ số, nổi bật là số 0. Giấy, kĩ thuật in là của Trung Quốc; hệ đếm 60 là của Lưỡng Hà."],
  ["Công trình nào là kiến trúc tiêu biểu của Ấn Độ cổ đại?","Đại bảo tháp San-chi","Đền Pác-tê-nông","Vườn treo Ba-bi-lon","Vạn Lý Trường Thành","Kiến trúc, điêu khắc tiêu biểu của Ấn Độ cổ đại là đại bảo tháp San-chi và cột đá A-sô-ca."]]},
 {b:"bai-09",dc:1,q:"Thành tựu tiêu biểu về chữ viết, văn học, tư tưởng, khoa học, kiến trúc và điêu khắc của Trung Quốc cổ đại",c:[
  ["Chữ viết đầu tiên của người Trung Quốc, khắc trên mai rùa và xương thú, gọi là gì?","Giáp cốt văn","Chữ hình nêm","Chữ Phạn","Chữ tượng hình trên giấy pa-pi-rút","Giáp cốt văn khắc trên mai rùa, xương thú là nguồn gốc của chữ Hán. Văn học có Kinh Thi."],
  ["Ai khởi xướng Nho giáo, và ai viết bộ Sử kí?","Khổng Tử khởi xướng Nho giáo; Tư Mã Thiên viết Sử kí","Lão Tử khởi xướng Nho giáo; Khổng Tử viết Sử kí","Tư Mã Thiên khởi xướng Nho giáo; Lão Tử viết Sử kí","Khổng Tử khởi xướng Nho giáo; Hoa Đà viết Sử kí","Khổng Tử là người sáng lập Nho giáo, Lão Tử gắn với Đạo gia. Tư Mã Thiên là nhà sử học, tác giả Sử kí."],
  ["Bốn phát minh nổi tiếng của Trung Quốc cổ đại là","giấy, thuốc nổ, la bàn, kĩ thuật in","giấy, số 0, la bàn, dương lịch","giấy pa-pi-rút, thuốc nổ, hệ đếm 60, kĩ thuật in","lịch 12 tháng, ướp xác, la bàn, giấy","Bốn phát minh lớn: giấy, thuốc nổ, la bàn, kĩ thuật in. Trung Quốc còn có địa động nghi (đo động đất) và thầy thuốc giỏi Hoa Đà."],
  ["Đâu là công trình kiến trúc, điêu khắc tiêu biểu của Trung Quốc cổ đại?","Vạn Lý Trường Thành và tượng binh lính đất nung ở lăng Ly Sơn","Kim tự tháp và tượng Nhân sư","Đền Pác-tê-nông và tượng Thần Vệ nữ Mi-lô","Đại bảo tháp San-chi và cột đá A-sô-ca","Vạn Lý Trường Thành và đội quân tượng đất nung ở lăng Ly Sơn (lăng Tần Thuỷ Hoàng) là công trình nổi tiếng của Trung Quốc."]]},
 {b:"bai-10",dc:1,q:"Thành tựu của các nền văn minh cổ đại còn lưu giữ đến ngày nay và cách bảo tồn di sản",c:[
  ["Thành tựu nào của các nền văn minh cổ đại vẫn được dùng hằng ngày đến nay?","Chữ cái La-tinh, chữ số có số 0, cách chia giờ – phút – giây theo hệ đếm 60","Chữ hình nêm viết trên tấm đất sét","Giáp cốt văn khắc trên mai rùa","Giấy pa-pi-rút để ghi chép","Chữ cái La-tinh, chữ số có số 0, hệ đếm 60 (1 giờ = 60 phút, 1 phút = 60 giây), dương lịch… vẫn được dùng hằng ngày."],
  ["Nhóm nào gồm toàn công trình thời cổ đại còn tồn tại đến ngày nay?","Kim tự tháp Ai Cập, Vạn Lý Trường Thành, đấu trường Cô-li-dê","Tháp Ép-phen, kim tự tháp, Vạn Lý Trường Thành","Tượng Nữ thần Tự do, đền Pác-tê-nông, đại bảo tháp San-chi","Vườn treo Ba-bi-lon, tháp Ép-phen, đấu trường Cô-li-dê","Kim tự tháp, Vạn Lý Trường Thành, Cô-li-dê, đền Pác-tê-nông… vẫn còn. Tháp Ép-phen và tượng Nữ thần Tự do mới xây từ thế kỉ XIX; vườn treo Ba-bi-lon thì không còn nữa."],
  ["Là học sinh lớp 6, việc làm nào giúp bảo tồn và phát huy giá trị di sản?","Tìm hiểu, học tập và giới thiệu giá trị của di sản cho mọi người","Khắc tên mình lên di tích để làm kỉ niệm","Nhặt gạch, đá ở di tích mang về làm kỉ vật","Không cần quan tâm vì di sản đã quá cũ","Tìm hiểu, học tập, giới thiệu di sản cho người khác là cách bảo tồn và phát huy giá trị di sản phù hợp với học sinh."],
  ["Khi đi tham quan một di tích lịch sử, con nên làm gì?","Giữ vệ sinh, không vẽ bậy, làm theo hướng dẫn và ủng hộ việc trùng tu","Trèo lên tượng, hiện vật để chụp ảnh cho đẹp","Vứt rác vào góc khuất cho đỡ phải mang","Sờ, cạy thử hiện vật xem có phải đồ thật không","Giữ gìn khi tham quan (không xả rác, không vẽ bậy), ủng hộ trùng tu và phát triển du lịch hợp lí là cách bảo vệ di sản."]]},
 {b:"bai-07",q:"Thành tựu văn hoá tiêu biểu của người Ai Cập và Lưỡng Hà cổ đại",c:[
  ["Chữ viết của người Ai Cập và người Lưỡng Hà cổ đại lần lượt là","chữ tượng hình (trên giấy pa-pi-rút) và chữ hình nêm (trên đất sét)","chữ hình nêm (trên đất sét) và chữ tượng hình (trên giấy pa-pi-rút)","chữ Phạn và giáp cốt văn","chữ cái La-tinh và chữ tượng hình","Người Ai Cập viết chữ tượng hình trên giấy pa-pi-rút; người Lưỡng Hà viết chữ hình nêm trên tấm đất sét."],
  ["Về toán học, người Ai Cập và người Lưỡng Hà dùng hệ đếm nào?","Ai Cập: hệ đếm 10; Lưỡng Hà: hệ đếm 60","Ai Cập: hệ đếm 60; Lưỡng Hà: hệ đếm 10","Cả hai đều dùng hệ đếm 2","Ai Cập: hệ đếm 12; Lưỡng Hà: hệ đếm 20","Ai Cập dùng hệ đếm 10, Lưỡng Hà dùng hệ đếm 60. Cả hai đều biết tính diện tích các hình."],
  ["Người Ai Cập cổ đại giỏi y học, nổi tiếng với kĩ thuật nào?","Ướp xác","Châm cứu","Mổ bằng thuốc gây mê","Tiêm vắc-xin","Người Ai Cập biết ướp xác. Người Ai Cập và Lưỡng Hà còn làm ra lịch 12 tháng, mỗi tháng 29 hoặc 30 ngày."],
  ["Ghép đúng công trình kiến trúc với nơi xây dựng:","Kim tự tháp, tượng Nhân sư (Ai Cập); vườn treo Ba-bi-lon (Lưỡng Hà)","Vườn treo Ba-bi-lon (Ai Cập); kim tự tháp, tượng Nhân sư (Lưỡng Hà)","Đền Pác-tê-nông (Ai Cập); đấu trường Cô-li-dê (Lưỡng Hà)","Vạn Lý Trường Thành (Ai Cập); đại bảo tháp San-chi (Lưỡng Hà)","Kim tự tháp và tượng Nhân sư ở Ai Cập; vườn treo Ba-bi-lon ở Lưỡng Hà."]]},
 {b:"bai-08",q:"Điều kiện tự nhiên của Ấn Độ cổ đại và chế độ đẳng cấp Vác-na",c:[
  ["Ấn Độ cổ đại nằm ở đâu và có địa hình thế nào?","Bán đảo ở Nam Á; phía bắc có dãy Hi-ma-lay-a, miền Trung và Nam có cao nguyên Đê-can","Ở đông bắc châu Phi, hai bên là sa mạc","Ở Đông Á, giữa hai sông Hoàng Hà và Trường Giang","Ở Nam Âu, nhiều núi, bờ biển khúc khuỷu","Ấn Độ là bán đảo ở Nam Á: phía bắc là dãy Hi-ma-lay-a, miền Trung và Nam là cao nguyên Đê-can."],
  ["Vì sao lưu vực sông Hằng mưa nhiều hơn lưu vực sông Ấn?","Nhờ có gió mùa thổi vào mang theo mưa","Vì tuyết trên núi Hi-ma-lay-a tan thành mưa","Vì người dân đào nhiều kênh mương","Vì sông Hằng chảy qua sa mạc","Sông Ấn và sông Hằng bồi đắp đồng bằng. Lưu vực sông Ấn khô nóng, còn lưu vực sông Hằng mưa nhiều nhờ gió mùa."],
  ["Chế độ Vác-na chia xã hội Ấn Độ thành 4 đẳng cấp, từ cao xuống thấp là","Bra-man – Ksa-tri-a – Vai-si-a – Su-đra","Ksa-tri-a – Bra-man – Su-đra – Vai-si-a","Su-đra – Vai-si-a – Ksa-tri-a – Bra-man","Vai-si-a – Bra-man – Ksa-tri-a – Su-đra","Cao nhất là Bra-man (tăng lữ), rồi Ksa-tri-a (vương công, vũ sĩ), Vai-si-a (nông dân, thương nhân), thấp nhất là Su-đra."],
  ["Chế độ Vác-na dựa trên điều gì, và ai bị coi là thấp kém nhất?","Dựa trên sự phân biệt chủng tộc, màu da; thấp kém nhất là người Pa-ri-a","Dựa trên tài năng; thấp kém nhất là người Bra-man","Dựa trên tuổi tác; thấp kém nhất là trẻ em","Dựa trên sự giàu nghèo; thấp kém nhất là người Vai-si-a","Vác-na dựa trên phân biệt chủng tộc, màu da. Người Pa-ri-a (“không được chạm đến”) bị coi là thấp kém nhất."]]},
 {b:"bai-09",q:"Nhà Tần thống nhất Trung Quốc và những thay đổi trong xã hội thời Tần – Hán",c:[
  ["Năm 221 TCN, ai thống nhất Trung Quốc và xưng Hoàng đế?","Vua nước Tần (Tần Thuỷ Hoàng)","Khổng Tử","Lưu Bang (nhà Hán)","Vua nhà Chu","Năm 221 TCN, vua nước Tần thống nhất Trung Quốc, xưng Hoàng đế, tức Tần Thuỷ Hoàng."],
  ["Sau khi thống nhất, nhà Tần đã làm gì để đất nước thống nhất lâu dài?","Thống nhất đo lường, tiền tệ, chữ viết và pháp luật","Chia đất nước thành nhiều thành bang tự trị","Bỏ chữ viết, chỉ dùng tiếng nói","Lập Đại hội nhân dân để bầu vua","Nhà Tần thống nhất đo lường, tiền tệ, chữ viết và pháp luật trong cả nước."],
  ["Thời Tần – Hán, giai cấp địa chủ gồm những ai?","Quý tộc, quan lại chiếm nhiều ruộng đất và một số nông dân giàu lên","Những nông dân mất ruộng phải đi cày thuê","Những nô lệ vừa được giải phóng","Các thương nhân từ nước ngoài đến","Quý tộc, quan lại chiếm nhiều ruộng đất cùng một số nông dân giàu lên trở thành địa chủ."],
  ["Nông dân bị mất ruộng thời Tần – Hán trở thành ai?","Tá điền: nhận ruộng của địa chủ để cày và phải nộp tô","Địa chủ: cho người khác thuê ruộng","Quý tộc: được vua ban thêm đất","Thương nhân: đi buôn bán khắp nơi","Nông dân mất ruộng thành tá điền, nhận ruộng của địa chủ để cày cấy và phải nộp tô (một phần thu hoạch)."]]},
 {b:"bai-10",q:"Tổ chức nhà nước của thành bang A-ten và đế chế La Mã",c:[
  ["Ở thành bang A-ten, Đại hội nhân dân gồm những ai?","Công dân nam từ 18 tuổi trở lên","Tất cả mọi người, kể cả nô lệ","Chỉ có vua và quý tộc","Chỉ có phụ nữ và người già","Đại hội nhân dân A-ten gồm công dân nam từ 18 tuổi trở lên, bàn và quyết định các việc hệ trọng."],
  ["Đại hội nhân dân A-ten bầu ra những cơ quan nào?","Hội đồng 500 người, Toà án 6 000 thẩm phán, Hội đồng 10 tư lệnh","Viện Nguyên lão và Hoàng đế","Bốn đẳng cấp Bra-man, Ksa-tri-a, Vai-si-a, Su-đra","Vua chuyên chế và các quan lại địa phương","Đại hội bầu ra Hội đồng 500 người, Toà án 6 000 thẩm phán, Hội đồng 10 tư lệnh. Đó là nền dân chủ cổ đại."],
  ["Ai mở đầu thời kì đế chế ở La Mã, vào năm nào?","Ốc-ta-vi-út, năm 27 TCN","Ốc-ta-vi-út, năm 221 TCN","Tần Thuỷ Hoàng, năm 27 TCN","Mê-nét, năm 3200 TCN","Năm 27 TCN, Ốc-ta-vi-út mở đầu thời đế chế La Mã. (Năm 221 TCN là năm nhà Tần thống nhất Trung Quốc.)"],
  ["Trong đế chế La Mã, quyền lực nằm trong tay ai?","Hoàng đế nắm mọi quyền; Viện Nguyên lão giúp việc, Đại hội nhân dân chỉ còn hình thức","Đại hội nhân dân quyết định mọi việc hệ trọng","Viện Nguyên lão có quyền cao hơn Hoàng đế","Hội đồng 10 tư lệnh nắm mọi quyền","Thời đế chế, Hoàng đế đứng đầu và nắm mọi quyền; Viện Nguyên lão giúp việc; Đại hội nhân dân chỉ còn là hình thức."]]},
 {b:"bai-07",q:"Tác động của điều kiện tự nhiên (các dòng sông) đến sự hình thành văn minh Ai Cập và Lưỡng Hà",c:[
  ["Ai Cập và Lưỡng Hà cổ đại nằm ở đâu?","Ai Cập ở đông bắc châu Phi, bên sông Nin; Lưỡng Hà ở giữa hai sông Ti-gơ-rơ và Ơ-phơ-rát","Ai Cập ở giữa hai sông Ti-gơ-rơ và Ơ-phơ-rát; Lưỡng Hà ở đông bắc châu Phi, bên sông Nin","Ai Cập ở Nam Á, bên sông Hằng; Lưỡng Hà ở Đông Á, bên sông Hoàng Hà","Cả hai đều ở Nam Âu, ven biển Địa Trung Hải","Ai Cập ở đông bắc châu Phi bên sông Nin; Lưỡng Hà (“vùng đất giữa hai con sông”) nằm giữa sông Ti-gơ-rơ và Ơ-phơ-rát."],
  ["Vì sao nông nghiệp ở Ai Cập và Lưỡng Hà phát triển sớm?","Các dòng sông bồi đắp phù sa màu mỡ, đất mềm dễ canh tác","Có nhiều mỏ sắt để làm công cụ","Khí hậu lạnh giá quanh năm","Đất đồi núi cằn cỗi nên người dân phải chăm hơn","Phù sa màu mỡ, đất mềm, dễ canh tác bằng công cụ thô sơ nên nông nghiệp phát triển sớm."],
  ["Ngoài cung cấp nước và phù sa, các dòng sông còn có vai trò gì?","Là đường giao thông, buôn bán giữa các vùng","Ngăn cách hoàn toàn các vùng với nhau","Chỉ dùng để đánh bắt cá","Không có vai trò nào khác","Các dòng sông còn là đường giao thông quan trọng, giúp đi lại, buôn bán giữa các vùng."],
  ["Vì sao nhà nước ở Ai Cập và Lưỡng Hà ra đời rất sớm?","Vì phải cùng nhau đắp đê, đào kênh, làm thuỷ lợi nên cần liên kết và tổ chức quản lí","Vì có rất nhiều đồ dùng bằng sắt","Vì người dân hay đi buôn bán ở xa","Vì người nước ngoài đến xây dựng giúp","Để trị thuỷ và làm thuỷ lợi, con người phải liên kết, tổ chức lại; từ đó các nhà nước sớm ra đời."]]}
];

/* ================= CẤU TRÚC ĐỀ ================= */
var PHUT=25;
var CAU={tn:8,ds:2,dk:4,noi:4,nam:2};
var DIEM={tn:.25,ds:.25,dk:.25,noi:.125,sx:.125,nam:.25,tlY:.5};
var KEY_ID="on-tap-hk1";

function pick(a,n,sh){return sh(a).slice(0,n)}
function taoDe(kieu,sh){
  var dc=kieu==="dc",nc=kieu==="nc";
  function loc(a,f){return dc?a.filter(f):nc?a.filter(function(x){return !f(x)}):a}
  var poolTN=loc(TN,function(x){return x[7]});
  var tn=pick(poolTN,CAU.tn,sh).map(function(x){var o=sh([x[2],x[3],x[4],x[5]]);return {b:x[0],q:x[1],o:o,d:o.indexOf(x[2]),g:x[6]}});
  var poolDS=loc(DS,function(x){return x.dc});
  var ds=pick(poolDS,CAU.ds,sh);
  var poolDK=loc(DK,function(x){return x.dc});
  var dk0=pick(poolDK,1,sh)[0];
  var parts=dk0.doan.split(/\[\[|\]\]/),ans=[];for(var i=1;i<parts.length;i+=2)ans.push(i);
  var chon=sh(ans).slice(0,CAU.dk).sort(function(a,b){return a-b});
  var seg=[],dung=[];parts.forEach(function(t,i){if(i%2===0)seg.push({t:t});else if(chon.indexOf(i)>=0){seg.push({o:dung.length});dung.push(t)}else seg.push({k:t})});
  var bank=sh(dung.concat(dk0.nhieu.filter(function(w){return dung.indexOf(w)<0}).slice(0,3)));
  var dk={b:dk0.b,seg:seg,dung:dung,bank:bank};
  var n0=pick(NOI,1,sh)[0],cap=pick(n0.cap,CAU.noi,sh);
  var noi={b:n0.b,ten:n0.ten,trai:cap.map(function(c){return c[0]}),phai:sh(cap.map(function(c){return c[1]})),dung:cap.map(function(c){return c[1]})};
  var s0=pick(SX,1,sh)[0],ev=pick(s0.su,4,sh);
  var sx={b:s0.b,ten:s0.ten,su:ev.map(function(e){return {t:e[0],y:e[1],n:e[2]}})};
  var nam=pick(NAM,CAU.nam,sh).map(function(x){return {b:x[0],q:x[1],d:x[2],tcn:x[3],g:x[4]}});
  var poolTL=loc(TL,function(x){return x.dc});
  var tl=pick(poolTL,2,sh).map(function(x){return {b:x.b,q:x.q,c:x.c.map(function(c){var o=sh([c[1],c[2],c[3],c[4]]);return {q:c[0],o:o,d:o.indexOf(c[1]),g:c[5]}})}});
  return {kieu:kieu,tn:tn,ds:ds.map(function(d){return {b:d.b,doan:d.doan,y:d.y}}),dk:dk,noi:noi,sx:sx,nam:nam,tl:tl};
}
function xaoDe(de,sh){
  var tn=sh(de.tn).map(function(q){var o=sh(q.o);return {b:q.b,q:q.q,o:o,d:o.indexOf(q.o[q.d]),g:q.g}});
  var ds=sh(de.ds).map(function(d){return {b:d.b,doan:d.doan,y:sh(d.y)}});
  var dk={b:de.dk.b,seg:de.dk.seg,dung:de.dk.dung,bank:sh(de.dk.bank)};
  var cap=sh(de.noi.trai.map(function(t,i){return [t,de.noi.dung[i]]}));
  var noi={b:de.noi.b,ten:de.noi.ten,trai:cap.map(function(c){return c[0]}),dung:cap.map(function(c){return c[1]}),phai:sh(de.noi.phai)};
  return {kieu:de.kieu,lamLai:(de.lamLai||0)+1,tn:tn,ds:ds,dk:dk,noi:noi,sx:{b:de.sx.b,ten:de.sx.ten,su:sh(de.sx.su)},nam:sh(de.nam),tl:sh(de.tl).map(function(t){return {b:t.b,q:t.q,c:t.c.map(function(q){var o=sh(q.o);return {q:q.q,o:o,d:o.indexOf(q.o[q.d]),g:q.g}})}})};
}
var TEN_KIEU={dc:"Theo đề cương",nc:"Ngoài đề cương",nn:"Trộn ngẫu nhiên"};
function traLoiMoi(de){return {tn:de.tn.map(function(){return -1}),ds:de.ds.map(function(d){return d.y.map(function(){return null})}),dk:de.dk.dung.map(function(){return null}),noi:de.noi.trai.map(function(){return null}),sx:[],nam:de.nam.map(function(){return ""}),tl:de.tl.map(function(t){return t.c.map(function(){return -1})})}}
/* Bài làm lưu từ bản cũ (phần II tự luận): thay phần II bằng câu nhiều lựa chọn cùng chủ đề */
function laDeCu(de){return !!(de&&de.tl&&de.tl.some(function(t){return !t.c}))}
function nangCapDe(de,tr,sh){
  var dung=[];de.tl=de.tl.map(function(t){var g=TL.filter(function(x){return x.b===t.b&&dung.indexOf(x)<0})[0]||TL.filter(function(x){return dung.indexOf(x)<0})[0];dung.push(g);
    return {b:g.b,q:g.q,c:g.c.map(function(c){var o=sh([c[1],c[2],c[3],c[4]]);return {q:c[0],o:o,d:o.indexOf(c[1]),g:c[5]}})}});
  tr.tl=de.tl.map(function(t){return t.c.map(function(){return -1})});
}
function chuanHoa(s){return String(s||"").replace(/[^0-9]/g,"")}

var TU=[["bai-07",/Ai Cập|Lưỡng Hà|Mê-nét|Pha-ra-ông|En-xi|tượng hình|hình nêm|Kim tự tháp|Vườn treo/],["bai-08",/Ấn Độ|Bra-man|Xít-đác-ta|Phạn|San-chi/],["bai-09",/Trung Quốc|Tần|Khổng Tử|Tư Mã Thiên|Tá điền|Giáp cốt|Vạn Lý/],["bai-10",/Hy Lạp|La Mã|La-tinh|Hô-me|Ốc-ta-vi-út|Thành bang|Nguyên lão|Pác-tê-nông|Cô-li-dê/]];
function doanBai(t,f){for(var i=0;i<TU.length;i++)if(TU[i][1].test(t))return TU[i][0];return f}
function cham(de,tr){
  var r={tn:0,ds:0,dk:0,noi:0,sx:0,nam:0,sai:[]};
  de.tn.forEach(function(q,i){if(tr.tn[i]===q.d)r.tn+=DIEM.tn;else r.sai.push({k:"tn",b:q.b,t:q.q+" <b>→ "+q.o[q.d]+"</b>"})});
  de.ds.forEach(function(d,i){d.y.forEach(function(y,j){if(tr.ds[i][j]===y[1])r.ds+=DIEM.ds;else r.sai.push({k:"ds",b:d.b,t:"“"+y[0]+"” <b>→ "+(y[1]?"Đúng":"Sai")+"</b>"})})});
  de.dk.dung.forEach(function(w,i){if(tr.dk[i]===w)r.dk+=DIEM.dk;else r.sai.push({k:"dk",b:de.dk.b,t:"Chỗ trống ("+(i+1)+") phải điền: <b>"+w+"</b>"})});
  de.noi.trai.forEach(function(t,i){if(tr.noi[i]===de.noi.dung[i])r.noi+=DIEM.noi;else r.sai.push({k:"noi",b:doanBai(t+" "+de.noi.dung[i],de.noi.b),t:"Nối đúng: <b>"+t+" – "+de.noi.dung[i]+"</b>"})});
  var dungSX=de.sx.su.map(function(e,i){return i}).sort(function(a,b){return de.sx.su[a].y-de.sx.su[b].y});
  dungSX.forEach(function(k,i){if(tr.sx[i]===k)r.sx+=DIEM.sx});if(r.sx<DIEM.sx*4)r.sai.push({k:"sx",b:de.sx.b,t:"Thứ tự đúng ("+de.sx.ten+"): "+dungSX.map(function(k){return de.sx.su[k].t+" ("+de.sx.su[k].n+")"}).join(" → ")});
  de.nam.forEach(function(q,i){if(Number(chuanHoa(tr.nam[i]))===q.d)r.nam+=DIEM.nam;else r.sai.push({k:"nam",b:q.b,t:q.q+" <b>"+q.d+(q.tcn?" TCN":"")+"</b>"})});
  r.tl=0;de.tl.forEach(function(t,i){t.c.forEach(function(q,j){if(tr.tl[i]&&tr.tl[i][j]===q.d)r.tl+=DIEM.tlY;else r.sai.push({k:"tl",b:t.b,t:q.q+" <b>→ "+q.o[q.d]+"</b>"})})});
  r.dungSX=dungSX;r.tracNghiem=r.tn+r.ds+r.dk+r.noi+r.sx+r.nam;r.tong=r.tracNghiem+r.tl;return r;
}
function fmt(x){x=Math.round(x*1000)/1000;return String(x).replace(".",",")}
function mmss(s){s=Math.max(0,Math.round(s));return (s/60|0)+":"+("0"+s%60).slice(-2)}

/* ================= CSS ================= */
var CSS='.kt-sub{display:flex;flex-direction:column;gap:8px;padding:10px 0;border-top:2px dashed var(--line)}.kt-sub:first-of-type{border-top:0}.kt-subq{font-size:17px;font-weight:700}'+
'.kt-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:8px 12px;box-shadow:0 4px 12px rgba(40,30,70,.08)}'+
'.kt-clock{font-family:var(--f-display);font-weight:800;font-size:28px;color:var(--indigo);min-width:84px;display:flex;align-items:center;gap:6px}.kt-clock svg{width:26px;height:26px}'+
'.kt-clock.low{color:var(--bad);animation:a-pulse 1s infinite}.kt-done{flex:1;min-width:120px;color:var(--muted);font-weight:700}.kt-done .progress{margin-top:4px}'+
'.kt-bar .btn{min-height:46px;font-size:18px;padding:8px 16px}'+
'.kt-part{font-family:var(--f-display);color:var(--terra);font-size:22px;margin:6px 4px 0}'+
'.kt-q{display:flex;flex-direction:column;gap:10px}.kt-q h3{font-size:19px;line-height:1.4;margin:0;font-family:var(--f-body);font-weight:700}.kt-q h3 .n{display:inline-grid;place-items:center;min-width:30px;height:30px;border-radius:9px;background:var(--indigo);color:#fff;font-family:var(--f-display);margin-right:8px;font-size:16px;padding:0 6px}'+
'.kt-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}@media (max-width:640px){.kt-opts{grid-template-columns:1fr}}'+
'.kt-opt{background:#fff;border:3px solid var(--line);border-radius:14px;padding:10px 12px;font-size:17px;font-weight:600;text-align:left;min-height:52px;display:flex;gap:10px;align-items:center;color:var(--ink)}.kt-opt .l{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid var(--indigo);display:grid;place-items:center;font-weight:800;color:var(--indigo)}'+
'.kt-opt.on{border-color:var(--indigo);background:#e8edfb}.kt-opt.on .l{background:var(--indigo);color:#fff}'+
'.kt-opt.right{border-color:var(--good);background:#e6f6ec}.kt-opt.wrong{border-color:var(--bad);background:#fde8e6}'+
'.kt-doan{background:#fff6e0;border-left:5px solid var(--saffron);border-radius:12px;padding:10px 14px;font-size:16.5px;line-height:1.55}'+
'.kt-ds{display:grid;grid-template-columns:1fr auto;gap:8px 10px;align-items:center}.kt-ds .y{font-size:17px}.kt-ds .y b{color:var(--terra)}.kt-ds .tf{display:flex;gap:6px}'+
'.kt-tf{border:3px solid var(--line);background:#fff;border-radius:12px;font-weight:800;font-size:16px;padding:6px 12px;min-height:44px;min-width:64px;color:var(--ink)}.kt-tf.on{background:var(--indigo);border-color:var(--indigo);color:#fff}.kt-tf.right{border-color:var(--good);background:#e6f6ec;color:var(--ink)}.kt-tf.wrong{border-color:var(--bad);background:#fde8e6;color:var(--ink)}'+
'@media (max-width:560px){.kt-ds{grid-template-columns:1fr}}'+
'.kt-para{font-size:17.5px;line-height:2.3}.kt-para .k{font-weight:700;color:var(--indigo)}'+
'.kt-blank{display:inline-block;min-width:120px;border:0;border-bottom:3px dashed var(--indigo);background:#eef2fd;border-radius:8px 8px 0 0;padding:2px 10px;font:inherit;font-weight:700;color:var(--ink);line-height:1.5;margin:0 2px}.kt-blank.act{background:#ffe7a8;border-bottom-color:var(--saffron)}.kt-blank.full{border-bottom-style:solid}.kt-blank .s{font-size:13px;color:var(--muted);margin-right:4px}'+
'.kt-blank.right{background:#e6f6ec;border-bottom-color:var(--good)}.kt-blank.wrong{background:#fde8e6;border-bottom-color:var(--bad)}'+
'.kt-bank{display:flex;flex-wrap:wrap;gap:8px}.kt-bank .chip{touch-action:auto;cursor:pointer}.kt-bank .chip.used{opacity:.3}'+
'.kt-noi{display:grid;grid-template-columns:1fr 1fr;gap:10px 18px}.kt-noi .col{display:flex;flex-direction:column;gap:8px}'+
'.kt-it{position:relative;background:#fff;border:3px solid var(--line);border-radius:14px;padding:10px 12px 10px 42px;font-size:16px;font-weight:600;text-align:left;min-height:52px;color:var(--ink)}.kt-it .tag{position:absolute;left:8px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;background:var(--line);display:grid;place-items:center;font-weight:800;font-size:14px;color:var(--ink)}'+
'.kt-it.sel{border-color:var(--saffron);background:#fff1d2}.kt-it.pair .tag{color:#fff}'+
'.kt-sx{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media (max-width:640px){.kt-sx{grid-template-columns:1fr}.kt-noi{gap:8px 10px}.kt-it{font-size:15px;padding-left:38px}}'+
'.kt-sx .col{display:flex;flex-direction:column;gap:8px;min-height:60px;border:2px dashed var(--line);border-radius:14px;padding:8px}.kt-sx .col h4{margin:0;font-size:15px;color:var(--muted)}'+
'.kt-sx .kt-it.used{opacity:.3}'+
'.kt-nam{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.kt-nam input{font:inherit;font-size:20px;font-weight:800;width:120px;padding:8px 10px;border:3px solid var(--line);border-radius:12px;text-align:center}.kt-nam input:focus{border-color:var(--indigo);outline:0}.kt-nam .u{font-weight:800;color:var(--terra)}'+
'.kt-tl textarea{width:100%;min-height:110px;font:inherit;font-size:16px;padding:10px;border:3px solid var(--line);border-radius:12px;resize:vertical}'+
'.kt-g{font-size:15px;color:#2d5a3a;background:#eaf6ee;border-radius:10px;padding:8px 12px}.kt-g.bad{background:#fdeceb;color:#7a2620}'+
'.kt-score .bong{width:96px;flex:none}.kt-score{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.kt-score .big{font-family:var(--f-display);font-size:64px;font-weight:800;color:var(--indigo);line-height:1}.kt-score .big small{font-size:28px;color:var(--muted)}'+
'.kt-tab{width:100%;border-collapse:collapse;font-size:16px}.kt-tab td,.kt-tab th{padding:7px 8px;border-bottom:1px solid var(--line);text-align:left}.kt-tab td:last-child,.kt-tab th:last-child{text-align:right;font-weight:800;white-space:nowrap}'+
'.kt-chk{display:flex;gap:10px;align-items:flex-start;font-size:16px;padding:6px 0;cursor:pointer}.kt-chk input{width:24px;height:24px;flex:none;margin-top:1px;accent-color:var(--good)}'+
'.kt-sai li{margin:4px 0}.kt-hist{display:flex;flex-direction:column;gap:6px}.kt-hist .h{display:flex;justify-content:space-between;gap:10px;background:#fff;border:2px solid var(--line);border-radius:12px;padding:8px 12px;font-size:15px}.kt-hist .h b{font-family:var(--f-display);font-size:18px;color:var(--indigo)}'+
'.kt-modes{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}@media (max-width:820px){.kt-modes{grid-template-columns:1fr}}.kt-mode{text-align:left;border:3px solid var(--c);background:#fff;border-radius:18px;padding:14px;box-shadow:0 4px 0 var(--c);color:var(--ink);font:inherit}.kt-mode b{display:block;font-family:var(--f-display);font-size:21px;color:var(--c)}.kt-mode span{font-size:15px;color:var(--muted)}'+
'.kt-onlai{display:flex;flex-wrap:wrap;gap:8px}.kt-onlai .btn{font-size:16px;min-height:44px;padding:6px 14px}'+
'.kt-on{border-top:2px dashed var(--line);padding-top:10px;margin-top:10px}.kt-on h3{margin:0 0 4px;font-size:19px;color:var(--indigo)}.kt-on h3 span{font-size:14px;color:#fff;background:var(--bad);border-radius:999px;padding:2px 10px;margin-left:6px;vertical-align:middle}.kt-huong{margin:6px 0;font-size:15.5px;background:#fff6e0;border-radius:10px;padding:8px 12px}'+
'.kt-filter{display:flex;gap:8px;flex-wrap:wrap}.kt-filter .btn{font-size:16px;min-height:42px;padding:6px 14px}';
function addCss(){if(document.getElementById("kt-css"))return;var st=document.createElement("style");st.id="kt-css";st.textContent=CSS;document.head.appendChild(st)}

var CLOCK='<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 8v5l3 2M9 2h6" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';
var MAUNOI=["#2f4fa8","#c65a3a","#2e9e5b","#7b4fc4","#d94f8a","#f29a1f"];

/* ================= GIAO DIỆN ================= */
function render(panel,api){
  addCss();
  var S=api.S,el=api.el;
  var K=S.kiemTra[KEY_ID]=S.kiemTra[KEY_ID]||{lan:[]};
  var timer=null,M=MOD;
  function stop(){if(timer){clearInterval(timer);timer=null}}
  M.truocKhiRoi=function(go){
    if(!K.dangLam){stop();return true}
    var ov=el("div",{class:"overlay"}),sh=el("div",{class:"sheet",role:"dialog"});
    sh.innerHTML='<div class="guide">'+api.bongSvg()+'<div class="bubble">Con đang làm bài. Bài làm được <b>giữ lại</b>, lát nữa mở lại sẽ làm tiếp, đồng hồ vẫn chạy nhé.</div></div><div class="row"><button class="btn" data-k="o">Làm tiếp</button><button class="btn alt" data-k="r">Ra mục lục</button><button class="btn warm" data-k="n">Nộp bài luôn</button></div>';
    ov.appendChild(sh);document.body.appendChild(ov);
    sh.onclick=function(e){var k=e.target.dataset&&e.target.dataset.k;if(!k)return;ov.remove();if(k==="r"){stop();go()}else if(k==="n"){nop()}};
    return false;
  };

  /* ---------- trang đầu ---------- */
  function home(){
    stop();panel.innerHTML="";api.setHash(KEY_ID);
    if(K.dangLam&&laDeCu(K.dangLam.de)){nangCapDe(K.dangLam.de,K.dangLam.tr,api.shuffle);api.save()}
    if(K.xem&&laDeCu(K.xem.de)){delete K.xem;api.save()}
    if(K.dangLam&&K.dangLam.het>Date.now()){lam();return}
    if(K.dangLam){nop();return}
    var lan=K.lan||[];
    var h='<div class="guide">'+api.bongSvg()+'<div class="bubble">Bài kiểm tra <b>25 phút</b> ôn bài 7 đến bài 10. Làm xong bấm <b>Nộp bài</b>, Bông chấm điểm và chỉ ra câu sai để con ôn lại.</div></div>';
    h+='<div class="box"><h2 style="margin:0 0 8px">Cấu trúc đề (thang điểm 10)</h2><table class="kt-tab"><tr><th>Phần</th><th>Điểm</th></tr>'+
      '<tr><td><b>I. Trắc nghiệm</b> (6 điểm)<br>8 câu chọn đáp án · 2 đoạn tư liệu đúng/sai (6 ý) · điền 4 từ vào đoạn văn · nối 4 cặp · sắp xếp 4 mốc thời gian · điền 2 năm</td><td>6</td></tr>'+
      '<tr><td><b>II. Trắc nghiệm theo chủ đề</b> (4 điểm)<br>2 chủ đề, mỗi chủ đề 4 câu chọn đáp án (0,5 điểm/câu). Bông chấm luôn và giải thích từng câu</td><td>4</td></tr></table></div>';
    h+='<div class="kt-modes"><button class="kt-mode" data-m="dc" style="--c:#2f4fa8"><b>Đề theo đề cương</b><span>Câu hỏi soạn theo đề cương ôn tập của lớp, thêm phần nối, sắp xếp và điền năm.</span></button>'+
      '<button class="kt-mode" data-m="nc" style="--c:#2e9e5b"><b>Đề ngoài đề cương</b><span>Câu hỏi mới để ôn thêm, cùng cấu trúc và cùng thang điểm như đề cương.</span></button>'+
      '<button class="kt-mode" data-m="nn" style="--c:#c65a3a"><b>Đề trộn ngẫu nhiên</b><span>Bốc từ cả hai nguồn ('+(TN.length+DS.length*3+NAM.length+TL.length*4)+' câu), mỗi lần một đề khác.</span></button></div>'+
      '<p class="hint" style="margin:0">Đề nào cũng đảo thứ tự câu hỏi và đáp án mỗi lần làm, để con hiểu bài chứ không nhớ vị trí đáp án.</p>';
    if(lan.length){
      var best=lan.reduce(function(m,x){return Math.max(m,x.tong)},0);
      h+='<div class="box"><h2 style="margin:0 0 8px">Các lần đã làm</h2><p class="hint" style="margin:0 0 8px">Điểm cao nhất: <b>'+fmt(best)+'</b>/10</p><div class="kt-hist">'+lan.slice().reverse().slice(0,10).map(function(x){var d=new Date(x.t);return '<div class="h"><span>'+d.toLocaleDateString("vi-VN")+' '+("0"+d.getHours()).slice(-2)+':'+("0"+d.getMinutes()).slice(-2)+' · '+(TEN_KIEU[x.kieu]||"Ngẫu nhiên")+(x.lamLai?" (làm lại)":"")+' · '+mmss(x.giay)+'</span><span>Trắc nghiệm '+fmt(x.tn)+' · Phần II '+(x.tlCham?fmt(x.tl):"chưa chấm")+' · <b>'+fmt(x.tong)+'</b></span></div>'}).join("")+'</div></div>';
    }
    panel.innerHTML=h;
    panel.querySelectorAll(".kt-mode").forEach(function(b){b.onclick=function(){
      var de=taoDe(b.dataset.m,api.shuffle);
      K.dangLam={de:de,tr:traLoiMoi(de),bd:Date.now(),het:Date.now()+PHUT*60000};api.save();lam();
    }});
  }

  /* ---------- làm bài ---------- */
  function lam(){
    stop();var L=K.dangLam,de=L.de,tr=L.tr;panel.innerHTML="";window.scrollTo(0,0);
    var bar=el("div",{class:"kt-bar"});
    bar.innerHTML='<div class="kt-clock" id="ktClock">'+CLOCK+'<span>25:00</span></div><div class="kt-done"><span id="ktDem"></span><div class="progress"><i id="ktPro" style="width:0"></i></div></div><button class="btn warm" id="ktNop">Nộp bài</button>';
    panel.appendChild(bar);
    var tong=de.tn.length+de.ds.length*3+de.dk.dung.length+de.noi.trai.length+1+de.nam.length+de.tl.reduce(function(s,t){return s+t.c.length},0);
    function dem(){var c=0;tr.tn.forEach(function(x){if(x>=0)c++});tr.ds.forEach(function(a){a.forEach(function(x){if(x!==null)c++})});tr.dk.forEach(function(x){if(x)c++});tr.noi.forEach(function(x){if(x)c++});if(tr.sx.length===de.sx.su.length)c++;tr.nam.forEach(function(x){if(chuanHoa(x))c++});tr.tl.forEach(function(a){a.forEach(function(x){if(x>=0)c++})});
      $("#ktDem").textContent="Đã làm "+c+"/"+tong;$("#ktPro").style.width=Math.round(c/tong*100)+"%";return c}
    function $(s){return panel.querySelector(s)}
    function luu(){api.save();dem()}
    var so=0;
    function part(t){panel.appendChild(el("h2",{class:"kt-part"},t))}
    function box(title){so++;var b=el("div",{class:"box kt-q"});b.innerHTML='<h3><span class="n">'+so+'</span>'+title+'</h3>';panel.appendChild(b);return b}
    part("Phần I. Trắc nghiệm (6 điểm)");
    // nhiều lựa chọn
    de.tn.forEach(function(q,i){var b=box(q.q);var o=el("div",{class:"kt-opts"});
      q.o.forEach(function(t,j){var bt=el("button",{class:"kt-opt"+(tr.tn[i]===j?" on":"")},'<span class="l">'+"ABCD"[j]+'</span><span>'+t+'</span>');bt.onclick=function(){tr.tn[i]=j;o.querySelectorAll(".kt-opt").forEach(function(x,k){x.classList.toggle("on",k===j)});luu()};o.appendChild(bt)});
      b.appendChild(o)});
    // đúng sai
    de.ds.forEach(function(d,i){var b=box("Đọc đoạn tư liệu, chọn <b>Đúng</b> hoặc <b>Sai</b> cho mỗi ý.");b.appendChild(el("div",{class:"kt-doan"},d.doan));
      var g=el("div",{class:"kt-ds"});d.y.forEach(function(y,j){g.appendChild(el("div",{class:"y"},'<b>'+"abc"[j]+')</b> '+y[0]));var tf=el("div",{class:"tf"});
        [["Đúng",true],["Sai",false]].forEach(function(v){var bt=el("button",{class:"kt-tf"+(tr.ds[i][j]===v[1]?" on":"")},v[0]);bt.onclick=function(){tr.ds[i][j]=v[1];tf.querySelectorAll(".kt-tf").forEach(function(x){x.classList.remove("on")});bt.classList.add("on");luu()};tf.appendChild(bt)});g.appendChild(tf)});
      b.appendChild(g)});
    // điền khuyết
    (function(){var b=box("Chọn từ trong khung để điền vào chỗ trống: chạm vào chỗ trống, rồi chạm vào từ. Chạm lại chỗ đã điền để xoá.");
      var bank=el("div",{class:"kt-bank"}),para=el("div",{class:"kt-para"}),act=0;
      function veLai(){para.innerHTML=de.dk.seg.map(function(s){if(s.t!=null)return s.t;if(s.k!=null)return '<span class="k">'+s.k+'</span>';return '<button class="kt-blank'+(tr.dk[s.o]?" full":"")+(act===s.o?" act":"")+'" data-o="'+s.o+'"><span class="s">('+(s.o+1)+')</span>'+(tr.dk[s.o]||"…")+'</button>'}).join("");
        bank.innerHTML=de.dk.bank.map(function(w){return '<button class="chip'+(tr.dk.indexOf(w)>=0?" used":"")+'">'+w+'</button>'}).join("")}
      para.onclick=function(e){var t=e.target.closest(".kt-blank");if(!t)return;var o=+t.dataset.o;if(tr.dk[o]){tr.dk[o]=null;luu()}act=o;veLai()};
      bank.onclick=function(e){var t=e.target.closest(".chip");if(!t)return;var w=t.textContent;var k=tr.dk.indexOf(w);if(k>=0)tr.dk[k]=null;tr.dk[act]=w;
        var nx=-1;for(var i=1;i<=tr.dk.length;i++){var c=(act+i)%tr.dk.length;if(!tr.dk[c]){nx=c;break}}if(nx>=0)act=nx;luu();veLai()};
      b.appendChild(bank);b.appendChild(para);veLai()})();
    // nối
    (function(){var b=box(de.noi.ten+": chạm một ô bên trái, rồi chạm ô bên phải hợp với nó.");var g=el("div",{class:"kt-noi"}),L1=el("div",{class:"col"}),R1=el("div",{class:"col"}),sel=-1;
      function veLai(){L1.innerHTML=de.noi.trai.map(function(t,i){var c=tr.noi[i]!==null?MAUNOI[i]:"";return '<button class="kt-it'+(sel===i?" sel":"")+(c?" pair":"")+'" data-i="'+i+'" style="'+(c?"border-color:"+c:"")+'"><span class="tag" style="'+(c?"background:"+c:"")+'">'+(i+1)+'</span>'+t+'</button>'}).join("");
        R1.innerHTML=de.noi.phai.map(function(t,jj){var i=tr.noi.indexOf(t),c=i>=0?MAUNOI[i]:"";return '<button class="kt-it'+(c?" pair":"")+'" data-j="'+jj+'" style="'+(c?"border-color:"+c:"")+'"><span class="tag" style="'+(c?"background:"+c:"")+'">'+(i>=0?i+1:"?")+'</span>'+t+'</button>'}).join("")}
      L1.onclick=function(e){var t=e.target.closest(".kt-it");if(!t)return;var i=+t.dataset.i;if(tr.noi[i]!==null){tr.noi[i]=null;luu()}sel=i;veLai()};
      R1.onclick=function(e){var t=e.target.closest(".kt-it");if(!t)return;var w=de.noi.phai[+t.dataset.j];var k=tr.noi.indexOf(w);if(sel<0){if(k>=0){tr.noi[k]=null;luu();veLai()}else api.toast("Chạm một ô bên trái trước nhé.");return}if(k>=0)tr.noi[k]=null;tr.noi[sel]=w;
        sel=-1;for(var i=0;i<tr.noi.length;i++)if(tr.noi[i]===null){sel=i;break}luu();veLai()};
      g.appendChild(L1);g.appendChild(R1);b.appendChild(g);veLai()})();
    // sắp xếp
    (function(){var b=box("Sắp xếp các sự kiện ("+de.sx.ten+") theo thứ tự thời gian, từ <b>sớm nhất</b> đến <b>muộn nhất</b>. Chạm lần lượt các sự kiện; chạm lại để bỏ.");
      var g=el("div",{class:"kt-sx"}),A=el("div",{class:"col"}),B=el("div",{class:"col"});
      function veLai(){A.innerHTML='<h4>Các sự kiện</h4>'+de.sx.su.map(function(e,i){return '<button class="kt-it'+(tr.sx.indexOf(i)>=0?" used":"")+'" data-i="'+i+'"><span class="tag">•</span>'+e.t+'</button>'}).join("");
        B.innerHTML='<h4>Thứ tự của con</h4>'+tr.sx.map(function(k,j){return '<button class="kt-it pair" data-i="'+k+'" style="border-color:var(--indigo)"><span class="tag" style="background:var(--indigo)">'+(j+1)+'</span>'+de.sx.su[k].t+'</button>'}).join("")}
      A.onclick=function(e){var t=e.target.closest(".kt-it");if(!t)return;var i=+t.dataset.i;if(tr.sx.indexOf(i)<0)tr.sx.push(i);luu();veLai()};
      B.onclick=function(e){var t=e.target.closest(".kt-it");if(!t)return;var i=+t.dataset.i;tr.sx.splice(tr.sx.indexOf(i),1);luu();veLai()};
      g.appendChild(A);g.appendChild(B);b.appendChild(g);veLai()})();
    // điền năm
    de.nam.forEach(function(q,i){var b=box("Điền năm: "+q.q+" …?");var r=el("div",{class:"kt-nam"});
      r.innerHTML='<span>Năm</span><input inputmode="numeric" pattern="[0-9]*" maxlength="5" aria-label="Năm" value="'+(tr.nam[i]||"")+'"><span class="u">'+(q.tcn?"TCN":"(Công nguyên)")+'</span>';
      r.querySelector("input").oninput=function(){tr.nam[i]=this.value;luu()};b.appendChild(r)});
    part("Phần II. Trắc nghiệm theo chủ đề (4 điểm)");
    de.tl.forEach(function(t,i){var b=box("Chủ đề: "+t.q+" <i style='color:var(--muted);font-weight:500'>(2 điểm · 4 câu, mỗi câu 0,5 điểm)</i>");b.classList.add("kt-chude");
      t.c.forEach(function(q,j){var w=el("div",{class:"kt-sub"});w.appendChild(el("div",{class:"kt-subq"},'<b>'+"abcd"[j]+')</b> '+q.q));var o=el("div",{class:"kt-opts"});
        q.o.forEach(function(x,k){var bt=el("button",{class:"kt-opt"+(tr.tl[i][j]===k?" on":"")},'<span class="l">'+"ABCD"[k]+'</span><span>'+x+'</span>');bt.onclick=function(){tr.tl[i][j]=k;o.querySelectorAll(".kt-opt").forEach(function(y,m){y.classList.toggle("on",m===k)});luu()};o.appendChild(bt)});
        w.appendChild(o);b.appendChild(w)})});
    var nb=el("div",{class:"row",style:"justify-content:center"});nb.innerHTML='<button class="btn warm" id="ktNop2">Nộp bài</button>';panel.appendChild(nb);
    function hoiNop(){var c=dem();var ov=el("div",{class:"overlay"}),sh=el("div",{class:"sheet",role:"dialog"});
      sh.innerHTML='<div class="guide">'+api.bongSvg()+'<div class="bubble">Con đã làm <b>'+c+'/'+tong+'</b> phần. Nộp bài bây giờ nhé?</div></div><div class="row"><button class="btn warm" data-k="y">Nộp bài</button><button class="btn alt" data-k="n">Làm tiếp</button></div>';
      ov.appendChild(sh);document.body.appendChild(ov);sh.onclick=function(e){var k=e.target.dataset&&e.target.dataset.k;if(!k)return;ov.remove();if(k==="y")nop()}}
    $("#ktNop").onclick=hoiNop;$("#ktNop2").onclick=hoiNop;
    var canh=false;
    function tick(){if(!document.body.contains(bar)){stop();return}var con=(L.het-Date.now())/1000;var ck=$("#ktClock");ck.querySelector("span").textContent=mmss(con);
      if(con<=300){ck.classList.add("low");if(!canh){canh=true;api.toast("Còn 5 phút nữa!")}}
      if(con<=0){stop();api.toast("Hết giờ! Bông nộp bài cho con.");nop()}}
    dem();tick();timer=setInterval(tick,1000);
  }

  /* ---------- nộp & kết quả ---------- */
  function nop(){
    stop();var L=K.dangLam;if(!L){home();return}
    var r=cham(L.de,L.tr);
    var giay=Math.min(PHUT*60,Math.round((Date.now()-L.bd)/1000));
    var lanMoi={t:Date.now(),kieu:L.de.kieu,lamLai:L.de.lamLai||0,giay:giay,tn:r.tracNghiem,tl:r.tl,tlCham:true,tong:r.tong};
    K.lan.push(lanMoi);if(K.lan.length>50)K.lan=K.lan.slice(-50);
    K.xem={de:L.de,tr:L.tr,lan:K.lan.length-1};
    delete K.dangLam;api.save();api.beep("badge");ketQua();
  }
  function ketQua(){
    stop();var X=K.xem;if(!X){home();return}var de=X.de,tr=X.tr,r=cham(de,tr),lan=K.lan[X.lan]||{};
    panel.innerHTML="";window.scrollTo(0,0);api.setHash(KEY_ID);
    var top=el("div",{class:"box"});panel.appendChild(top);
    function veTop(){var tl=r.tl,tong=r.tong;
      var loi=tong>=9?"Xuất sắc! Con nắm bài rất chắc.":tong>=7?"Giỏi lắm! Xem lại vài câu sai là ổn.":tong>=5?"Khá rồi! Con ôn lại các bài Bông gợi ý nhé.":"Mình ôn lại thêm rồi làm lại nhé, con sẽ tiến bộ!";
      top.innerHTML='<div class="kt-score">'+api.bongSvg()+'<div><div class="big">'+fmt(tong)+'<small>/10</small></div><div style="font-weight:700">'+loi+'</div><div class="hint">Thời gian làm: '+mmss(lan.giay||0)+' · '+"Đề "+(TEN_KIEU[de.kieu]||"ngẫu nhiên").toLowerCase()+(de.lamLai?" · làm lại lần "+de.lamLai:"")+'</div></div></div>'+
      '<table class="kt-tab" style="margin-top:10px"><tr><th>Phần</th><th>Điểm</th></tr>'+
      [["Chọn đáp án ("+de.tn.length+" câu)",r.tn,de.tn.length*DIEM.tn],["Đúng / sai (6 ý)",r.ds,de.ds.length*3*DIEM.ds],["Điền từ (4 chỗ)",r.dk,de.dk.dung.length*DIEM.dk],["Nối (4 cặp)",r.noi,de.noi.trai.length*DIEM.noi],["Sắp xếp mốc thời gian",r.sx,4*DIEM.sx],["Điền năm (2 câu)",r.nam,de.nam.length*DIEM.nam]].map(function(x){return '<tr><td>'+x[0]+'</td><td>'+fmt(x[1])+' / '+fmt(x[2])+'</td></tr>'}).join("")+
      '<tr><td><b>Phần I. Trắc nghiệm</b></td><td>'+fmt(r.tracNghiem)+' / 6</td></tr><tr><td><b>Phần II. Trắc nghiệm theo chủ đề</b> ('+de.tl.length*4+' câu)</td><td>'+fmt(tl)+' / 4</td></tr></table>';
      lan.tl=tl;lan.tlCham=true;lan.tong=tong;api.save()}
    veTop();
    // ôn lại
    var on=el("div",{class:"box"});panel.appendChild(on);
    function veOn(){
      var ds=r.sai.slice();
      if(!ds.length){on.innerHTML='<h2 style="margin:0">Không sai chỗ nào. Tuyệt vời! Con có thể thử đề ngoài đề cương để ôn thêm.</h2>';return}
      var nhom={};ds.forEach(function(x){(nhom[x.b]=nhom[x.b]||[]).push(x)});
      var thu=Object.keys(nhom).sort(function(a,b){return nhom[b].length-nhom[a].length||(a<b?-1:1)});
      var h='<h2 style="margin:0 0 4px">Hướng dẫn ôn tập</h2><p class="hint" style="margin:0 0 6px">Con sai hoặc còn thiếu <b>'+ds.length+'</b> chỗ. Ôn theo thứ tự dưới đây, bài nhiều lỗi nhất trước.</p>';
      h+=thu.map(function(b,n){var a=nhom[b],k={};a.forEach(function(x){k[x.k]=1});
        var loi=[],nut=[];
        if(k.tn||k.ds||k.dk||k.noi){loi.push("đọc lại phần <b>Học bài</b>, rồi lật <b>Thẻ nhớ</b> và làm <b>Đố vui</b> để nhớ tên, khái niệm");nut.push(["hoc","Học bài"],["the","Thẻ nhớ"],["quiz","Đố vui"])}
        if(k.sx||k.nam){loi.push("chơi lại <b>Thời gian</b> để nhớ các mốc năm");nut.push(["tl","Thời gian"])}
        if(k.tl){loi.push("xem lại các <b>chủ đề lớn</b> (thành tựu, điều kiện tự nhiên, xã hội, nhà nước) trong phần Học bài, rồi tự kể lại bằng lời của con");if(!k.tn&&!k.ds&&!k.dk&&!k.noi)nut.push(["hoc","Học bài"],["quiz","Đố vui"])}
        var coBai=api.LIST.some(function(x){return x.id===b});
        return '<div class="kt-on"><h3>'+(n+1)+'. '+(TEN[b]||b)+' <span>'+a.length+' chỗ</span></h3><ul class="kt-sai">'+a.map(function(x){return '<li>'+x.t+'</li>'}).join("")+'</ul>'+
          '<p class="kt-huong">Cách ôn: '+loi.join("; ")+'.</p>'+(coBai?'<div class="kt-onlai">'+nut.map(function(u){return '<button class="btn alt" data-b="'+b+'" data-t="'+u[0]+'">'+u[1]+'</button>'}).join("")+'</div>':'')+'</div>'}).join("");
      h+='<p class="hint" style="margin:8px 0 0">Ôn xong, bấm <b>Làm lại đề này</b> ở cuối trang: câu hỏi và đáp án sẽ được đảo vị trí.</p>';
      on.innerHTML=h;
      on.querySelectorAll("[data-b]").forEach(function(x){x.onclick=function(){api.openBai(x.dataset.b,x.dataset.t)}});
    }
    veOn();
    // xem lại đáp án
    panel.appendChild(el("h2",{class:"kt-part"},"Xem lại bài làm"));
    var fl=el("div",{class:"kt-filter"});fl.innerHTML='<button class="btn" data-f="all">Tất cả</button><button class="btn alt" data-f="sai">Chỉ câu sai</button>';panel.appendChild(fl);
    var rv=el("div",{style:"display:flex;flex-direction:column;gap:14px"});panel.appendChild(rv);
    function g(ok,t){return '<div class="kt-g'+(ok?"":" bad")+'">'+(ok?"✓ ":"✗ ")+t+'</div>'}
    function veRv(chiSai){var h="",n=0;
      de.tn.forEach(function(q,i){n++;var ok=tr.tn[i]===q.d;if(chiSai&&ok)return;
        h+='<div class="box kt-q"><h3><span class="n">'+n+'</span>'+q.q+'</h3><div class="kt-opts">'+q.o.map(function(t,j){return '<div class="kt-opt'+(j===q.d?" right":j===tr.tn[i]?" wrong":"")+'"><span class="l">'+"ABCD"[j]+'</span><span>'+t+'</span></div>'}).join("")+'</div>'+g(ok,(tr.tn[i]<0?"Con chưa chọn. ":"")+q.g)+'</div>'});
      de.ds.forEach(function(d,i){n++;var ok=d.y.every(function(y,j){return tr.ds[i][j]===y[1]});if(chiSai&&ok)return;
        h+='<div class="box kt-q"><h3><span class="n">'+n+'</span>Đúng hay sai?</h3><div class="kt-doan">'+d.doan+'</div>'+d.y.map(function(y,j){var me=tr.ds[i][j],okj=me===y[1];return '<div><b>'+"abc"[j]+')</b> '+y[0]+' <i>(con chọn: '+(me===null?"chưa chọn":me?"Đúng":"Sai")+')</i>'+g(okj,y[2])+'</div>'}).join("")+'</div>'});
      n++;(function(){var ok=de.dk.dung.every(function(w,i){return tr.dk[i]===w});if(chiSai&&ok)return;
        h+='<div class="box kt-q"><h3><span class="n">'+n+'</span>Điền từ vào chỗ trống</h3><div class="kt-para">'+de.dk.seg.map(function(s){if(s.t!=null)return s.t;if(s.k!=null)return '<span class="k">'+s.k+'</span>';var w=tr.dk[s.o],okb=w===de.dk.dung[s.o];return '<span class="kt-blank '+(okb?"right":"wrong")+'">'+(okb?w:(w?'<s>'+w+'</s> → ':'')+de.dk.dung[s.o])+'</span>'}).join("")+'</div></div>'})();
      n++;(function(){var ok=de.noi.trai.every(function(t,i){return tr.noi[i]===de.noi.dung[i]});if(chiSai&&ok)return;
        h+='<div class="box kt-q"><h3><span class="n">'+n+'</span>'+de.noi.ten+'</h3>'+de.noi.trai.map(function(t,i){var okn=tr.noi[i]===de.noi.dung[i];return g(okn,'<b>'+t+'</b> – '+de.noi.dung[i]+(okn?"":' <i>(con nối: '+(tr.noi[i]||"chưa nối")+')</i>'))}).join("")+'</div>'})();
      n++;(function(){var ok=r.sx===4*DIEM.sx;if(chiSai&&ok)return;
        h+='<div class="box kt-q"><h3><span class="n">'+n+'</span>Sắp xếp mốc thời gian: '+de.sx.ten+'</h3><p style="margin:0">Thứ tự đúng:</p>'+r.dungSX.map(function(k,j){var oks=tr.sx[j]===k;return g(oks,(j+1)+'. '+de.sx.su[k].t+' <b>('+de.sx.su[k].n+')</b>'+(oks?"":' <i>(con xếp: '+(tr.sx[j]!=null?de.sx.su[tr.sx[j]].t:"trống")+')</i>'))}).join("")+'</div>'})();
      de.nam.forEach(function(q,i){n++;var ok=Number(chuanHoa(tr.nam[i]))===q.d;if(chiSai&&ok)return;
        h+='<div class="box kt-q"><h3><span class="n">'+n+'</span>'+q.q+' …?</h3>'+g(ok,'Con điền: '+(chuanHoa(tr.nam[i])||"trống")+'. '+q.g)+'</div>'});
      de.tl.forEach(function(t,i){n++;var ok=t.c.every(function(q,j){return tr.tl[i][j]===q.d});if(chiSai&&ok)return;
        h+='<div class="box kt-q"><h3><span class="n">'+n+'</span>Chủ đề: '+t.q+'</h3>'+t.c.map(function(q,j){var me=tr.tl[i][j],okj=me===q.d;if(chiSai&&okj)return "";
          return '<div class="kt-sub"><div class="kt-subq"><b>'+"abcd"[j]+')</b> '+q.q+'</div><div class="kt-opts">'+q.o.map(function(x,k){return '<div class="kt-opt'+(k===q.d?" right":k===me?" wrong":"")+'"><span class="l">'+"ABCD"[k]+'</span><span>'+x+'</span></div>'}).join("")+'</div>'+g(okj,(me<0?"Con chưa chọn. ":"")+q.g)+'</div>'}).join("")+'</div>'});
      rv.innerHTML=h||'<p class="hint">Không có câu sai nào.</p>'}
    veRv(false);
    fl.onclick=function(e){var b=e.target.closest("[data-f]");if(!b)return;fl.querySelectorAll(".btn").forEach(function(x){x.classList.toggle("alt",x!==b)});veRv(b.dataset.f==="sai")};
    var end=el("div",{class:"row",style:"justify-content:center"});end.innerHTML='<button class="btn warm" id="ktLamLai">Làm lại đề này (đảo câu)</button><button class="btn" id="ktLai">Làm đề khác</button><button class="btn alt" id="ktVe">Về trang ôn tập</button>';panel.appendChild(end);
    end.querySelector("#ktLai").onclick=function(){delete K.xem;api.save();home()};
    end.querySelector("#ktLamLai").onclick=function(){var d2=xaoDe(de,api.shuffle);delete K.xem;K.dangLam={de:d2,tr:traLoiMoi(d2),bd:Date.now(),het:Date.now()+PHUT*60000};api.save();home()};
    end.querySelector("#ktVe").onclick=function(){delete K.xem;api.save();home()};
  }

  if(K.dangLam)home();else if(K.xem)ketQua();else home();
}

var MOD={id:KEY_ID,so:0,ten:"Ôn tập học kì I",phuDe:"Bài 7 – 10 · 25 phút",kiemTra:true,render:render,
  _test:{xaoDe:xaoDe,TN:TN,DS:DS,DK:DK,NOI:NOI,SX:SX,NAM:NAM,TL:TL,taoDe:taoDe,cham:cham,traLoiMoi:traLoiMoi}};
dangKyBai(MOD);
})();
