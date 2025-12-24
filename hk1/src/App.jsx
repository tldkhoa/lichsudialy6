import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, XCircle, HelpCircle, FileText, RefreshCw, ChevronDown, ChevronUp, Edit3, ListChecks, Filter } from 'lucide-react';

const MultipleChoiceSection = () => {
  // Dữ liệu gốc 70 câu hỏi
  const originalQuestions = [
    // --- Phần 1: Câu hỏi cơ bản & SGK (1-20) ---
    {
      id: 1,
      question: "Người bản địa Đra-vi-đa đã xây dựng những thành thị dọc hai bên bờ sông Ấn vào khoảng thời gian nào?",
      options: ["Khoảng 1500 năm TCN", "Khoảng 2500 năm TCN", "Khoảng 2000 năm TCN", "Khoảng 3000 năm TCN"],
      correct: 1,
      explanation: "Văn bản xác định mốc thời gian người Đra-vi-đa xây dựng thành thị là khoảng 2500 năm TCN."
    },
    {
      id: 2,
      question: "Người A-ri-a từ vùng Trung Á di cư vào Bắc Ấn vào khoảng thời gian nào?",
      options: ["Khoảng 2500 năm TCN", "Khoảng 1500 năm TCN", "Năm 221 TCN", "Khoảng 1000 năm TCN"],
      correct: 1,
      explanation: "Văn bản ghi rõ người A-ri-a di cư vào Bắc Ấn khoảng 1500 năm TCN."
    },
    {
      id: 3,
      question: "Chế độ đẳng cấp ở Ấn Độ cổ đại được người A-ri-a thiết lập dựa trên cơ sở nào?",
      options: ["Sự phân biệt về tài sản", "Sự phân biệt về chủng tộc", "Sự phân biệt về tôn giáo", "Sự phân biệt về trình độ học vấn"],
      correct: 1,
      explanation: "Chế độ đẳng cấp dựa trên sự phân biệt chủng tộc giữa người A-ri-a và người Đra-vi-đa."
    },
    {
      id: 4,
      question: "Trong xã hội Ấn Độ cổ đại, đẳng cấp nào có vị thế cao nhất?",
      options: ["Su-đra", "Bra-man", "Vai-si-a", "Kha-trti-a"],
      correct: 1,
      explanation: "Bra-man (tăng lữ) là đẳng cấp cao nhất."
    },
    {
      id: 5,
      question: "Trước khi Tần Thủy Hoàng thống nhất Trung Quốc, tình hình chính trị diễn ra như thế nào?",
      options: ["Các tiểu quốc sống hòa bình", "Các tiểu quốc gây chiến tranh thôn tính lẫn nhau", "Nhà Chu cai trị vững chắc", "Bị xâm lược"],
      correct: 1,
      explanation: "Trong khoảng 2000 năm, các tiểu quốc liên tục gây chiến (thời Chiến Quốc)."
    },
    {
      id: 6,
      question: "Nhân vật nào đã có công đánh chiếm các nước và thống nhất Trung Quốc vào cuối thời nhà Chu?",
      options: ["Lưu Bang", "Tần Doanh Chính", "Hạng Vũ", "Khổng Tử"],
      correct: 1,
      explanation: "Tần Doanh Chính (Tần Thủy Hoàng) là người thống nhất Trung Quốc."
    },
    {
      id: 7,
      question: "Năm 221 TCN đánh dấu sự kiện quan trọng nào trong lịch sử Trung Quốc?",
      options: ["Nhà Chu thành lập", "Người A-ri-a xâm nhập", "Doanh Chính lên ngôi hoàng đế", "Phát minh ra kỹ thuật làm giấy"],
      correct: 2,
      explanation: "Năm 221 TCN, Doanh Chính lên ngôi hoàng đế, hiệu là Tần Thủy Hoàng."
    },
    {
      id: 8,
      question: "Đâu là một trong những ứng dụng thành tựu toán học của người Lưỡng Hà cổ đại?",
      options: ["Máy tính điện tử", "Thước đo độ", "Lịch dương", "Bàn tính gảy"],
      correct: 1,
      explanation: "Thước đo độ là ứng dụng từ hệ đếm 60 của người Lưỡng Hà."
    },
    {
      id: 9,
      question: "Loại giấy nào sau đây được nhắc đến với công dụng làm bìa sổ, bìa tập, bìa carton?",
      options: ["Giấy vệ sinh", "Giấy kraft", "Giấy than", "Giấy in ảnh"],
      correct: 1,
      explanation: "Giấy kraft được dùng làm bìa sổ, bìa tập, bìa carton."
    },
    {
      id: 10,
      question: "Vai trò bảo vệ môi trường của giấy được thể hiện qua việc thay thế vật liệu nào?",
      options: ["Gỗ và kim loại", "Túi nilon và ống hút nhựa", "Vải và sợi tổng hợp", "Thủy tinh"],
      correct: 1,
      explanation: "Giấy giúp thay thế túi nilon, ống hút nhựa khó phân hủy."
    },
    {
      id: 11,
      question: "Cấu tạo của Trái Đất bao gồm 3 lớp theo thứ tự từ ngoài vào trong là:",
      options: ["Vỏ Trái Đất, Nhân, Man-ti", "Vỏ Trái Đất, Man-ti, Nhân", "Man-ti, Vỏ Trái Đất, Nhân", "Nhân, Vỏ Trái Đất, Man-ti"],
      correct: 1,
      explanation: "Thứ tự: Vỏ Trái Đất -> Man-ti -> Nhân."
    },
    {
      id: 12,
      question: "Lớp vỏ Trái Đất có độ dày khoảng bao nhiêu?",
      options: ["Từ 5 km đến 70 km", "Gần 3000 km", "Trên 3000 km", "Khoảng 100 km"],
      correct: 0,
      explanation: "Vỏ Trái Đất dày từ 5 km đến 70 km."
    },
    {
      id: 13,
      question: "Trạng thái vật chất của lớp Vỏ Trái Đất là gì?",
      options: ["Lỏng đến rắn", "Quánh dẻo đến rắn", "Rắn chắc", "Khí và lỏng"],
      correct: 2,
      explanation: "Lớp vỏ Trái Đất có trạng thái rắn chắc."
    },
    {
      id: 14,
      question: "Nhiệt độ tối đa của lớp Vỏ Trái Đất là bao nhiêu?",
      options: ["Không quá 1000°C", "Khoảng 1500°C", "Khoảng 5000°C", "Khoảng 100°C"],
      correct: 0,
      explanation: "Nhiệt độ lớp vỏ tối đa không quá 1000°C."
    },
    {
      id: 15,
      question: "Lớp Man-ti có độ dày khoảng bao nhiêu?",
      options: ["Từ 5 km đến 70 km", "Gần 3000 km", "Trên 5000 km", "Khoảng 500 km"],
      correct: 1,
      explanation: "Lớp Man-ti dày gần 3000 km."
    },
    {
      id: 16,
      question: "Trạng thái vật chất đặc trưng của lớp Man-ti là gì?",
      options: ["Hoàn toàn lỏng", "Từ quánh dẻo đến rắn", "Rắn chắc như đá", "Khí nén"],
      correct: 1,
      explanation: "Lớp Man-ti có trạng thái từ quánh dẻo đến rắn."
    },
    {
      id: 17,
      question: "Lớp Nhân của Trái Đất có độ dày bao nhiêu?",
      options: ["Trên 3000 km", "Dưới 1000 km", "Khoảng 5 km", "Bằng độ dày lớp vỏ"],
      correct: 0,
      explanation: "Lớp Nhân dày trên 3000 km."
    },
    {
      id: 18,
      question: "Nhiệt độ cao nhất tại lớp Nhân khoảng bao nhiêu?",
      options: ["Khoảng 1000°C", "Khoảng 3000°C", "Khoảng 5000°C", "Khoảng 10000°C"],
      correct: 2,
      explanation: "Nhiệt độ cao nhất khoảng 5000°C."
    },
    {
      id: 19,
      question: "Trạng thái vật chất của lớp Nhân được mô tả như thế nào?",
      options: ["Chỉ có trạng thái khí", "Từ lỏng đến rắn", "Chỉ có trạng thái rắn", "Hoàn toàn quánh dẻo"],
      correct: 1,
      explanation: "Lớp Nhân gồm nhân ngoài (lỏng) và nhân trong (rắn)."
    },
    {
      id: 20,
      question: "Ứng dụng nào KHÔNG phải là vai trò của giấy được nêu trong văn bản?",
      options: ["Làm tiền giấy polymer", "Giấy viết, in ấn", "Giấy sinh hoạt", "Giấy kraft làm bìa"],
      correct: 0,
      explanation: "Tiền polymer làm từ nhựa, không phải giấy thông thường."
    },
    // --- Phần 2: Câu hỏi mở rộng (21-40) ---
    {
      id: 21,
      question: "Ngoài sông Ấn, nền văn minh Ấn Độ cổ đại còn gắn liền với dòng sông linh thiêng nào?",
      options: ["Sông Hoàng Hà", "Sông Hằng (Ganga)", "Sông Nin", "Sông Ti-gơ-rơ"],
      correct: 1,
      explanation: "Sông Hằng là dòng sông linh thiêng quan trọng của Ấn Độ."
    },
    {
      id: 22,
      question: "Trong bộ luật Ma-nu, quy định về đẳng cấp nhằm mục đích gì?",
      options: ["Khuyến khích bình đẳng", "Bảo vệ nô lệ", "Hợp pháp hóa sự bất bình đẳng", "Xóa bỏ ranh giới tộc người"],
      correct: 2,
      explanation: "Luật Ma-nu bảo vệ quyền lợi và địa vị thống trị của các đẳng cấp trên."
    },
    {
      id: 23,
      question: "Tôn giáo nào ra đời tại Ấn Độ cổ đại nhằm phản đối sự phân biệt đẳng cấp gay gắt?",
      options: ["Đạo Hồi", "Đạo Thiên Chúa", "Đạo Phật", "Đạo Nho"],
      correct: 2,
      explanation: "Đạo Phật chủ trương 'mọi người sinh ra đều bình đẳng'."
    },
    {
      id: 24,
      question: "Để thống nhất về mặt kinh tế, Tần Thủy Hoàng đã ban hành chính sách gì?",
      options: ["Chia ruộng đất", "Thống nhất đo lường và tiền tệ", "Miễn thuế", "Mở cửa giao thương"],
      correct: 1,
      explanation: "Thống nhất đo lường và tiền tệ giúp giao thương thuận lợi."
    },
    {
      id: 25,
      question: "Về văn hóa - tư tưởng, Tần Thủy Hoàng đã thống nhất điều gì?",
      options: ["Thống nhất chữ viết", "Phong tục tập quán", "Tôn giáo", "Trang phục"],
      correct: 0,
      explanation: "Thống nhất chữ viết (chữ Tiểu triện) là bước ngoặt quan trọng."
    },
    {
      id: 26,
      question: "Công trình quân sự đồ sộ nào được Tần Thủy Hoàng cho nối liền để ngăn chặn quân Hung Nô?",
      options: ["Tử Cấm Thành", "Vạn Lý Trường Thành", "Lăng mộ Tần Thủy Hoàng", "Cố cung"],
      correct: 1,
      explanation: "Vạn Lý Trường Thành được nối liền từ các đoạn tường thành cũ."
    },
    {
      id: 27,
      question: "Nguyên liệu chính để người Trung Quốc viết chữ TRƯỚC khi phát minh ra giấy là gì?",
      options: ["Da cừu", "Mai rùa, thẻ tre", "Vải lụa", "Vách đá"],
      correct: 1,
      explanation: "Trước khi có giấy, họ viết trên mai rùa (giáp cốt) và thẻ tre."
    },
    {
      id: 28,
      question: "Hệ đếm lấy số 60 làm cơ sở của người Lưỡng Hà vẫn còn ứng dụng trong lĩnh vực nào?",
      options: ["Đo chiều dài", "Tính tiền tệ", "Tính thời gian và đo góc", "Đo khối lượng"],
      correct: 2,
      explanation: "1 giờ = 60 phút, 1 vòng tròn = 360 độ."
    },
    {
      id: 29,
      question: "Người Lưỡng Hà viết chữ trên vật liệu gì là chủ yếu?",
      options: ["Giấy dó", "Đất sét ướt rồi phơi khô", "Thẻ tre", "Da động vật"],
      correct: 1,
      explanation: "Chữ hình nêm được khắc trên những tấm đất sét."
    },
    {
      id: 30,
      question: "Bộ luật nổi tiếng nhất của vùng Lưỡng Hà cổ đại là gì?",
      options: ["Luật 12 bảng", "Luật Ha-mu-ra-bi", "Luật Ma-nu", "Luật Hồng Đức"],
      correct: 1,
      explanation: "Bộ luật Ha-mu-ra-bi khắc trên bia đá."
    },
    {
      id: 31,
      question: "Thạch quyển bao gồm những thành phần nào?",
      options: ["Chỉ vỏ Trái Đất", "Vỏ Trái Đất và phần trên cùng của Man-ti", "Vỏ Trái Đất và toàn bộ Man-ti", "Man-ti và Nhân"],
      correct: 1,
      explanation: "Thạch quyển gồm vỏ Trái Đất và phần cứng mỏng phía trên của Man-ti."
    },
    {
      id: 32,
      question: "Sự di chuyển của các địa mảng (mảng kiến tạo) là do tác động của lớp nào?",
      options: ["Sức hút Mặt Trời", "Dòng đối lưu vật chất trong lớp Man-ti", "Lớp vỏ Trái Đất", "Sự quay của Nhân"],
      correct: 1,
      explanation: "Vật chất quánh dẻo trong Man-ti chuyển động tạo lực đẩy các mảng."
    },
    {
      id: 33,
      question: "Lớp vỏ Trái Đất được chia thành hai kiểu chính là:",
      options: ["Vỏ lục địa và vỏ đại dương", "Vỏ đá vôi và vỏ đá bazan", "Vỏ núi cao và vỏ đồng bằng", "Vỏ đất liền và vỏ biển đảo"],
      correct: 0,
      explanation: "Vỏ lục địa dày hơn, vỏ đại dương mỏng hơn."
    },
    {
      id: 34,
      question: "Khi khoan sâu vào lòng đất (phạm vi vỏ), cứ xuống sâu 100m thì nhiệt độ thay đổi thế nào?",
      options: ["Giảm 3 độ C", "Tăng thêm khoảng 3 độ C", "Không đổi", "Tăng 100 độ C"],
      correct: 1,
      explanation: "Theo quy luật địa nhiệt, trung bình sâu 100m tăng khoảng 3 độ C."
    },
    {
      id: 35,
      question: "Vật chất ở nhân ngoài của Trái Đất được cho là ở trạng thái nào?",
      options: ["Rắn chắc", "Lỏng", "Khí", "Quánh dẻo"],
      correct: 1,
      explanation: "Nhân ngoài ở trạng thái lỏng, tạo ra từ trường."
    },
    {
      id: 36,
      question: "Tại sao gọi là 'Văn minh sông Ấn' và 'Văn minh sông Hằng'?",
      options: ["Người dân sống dưới nước", "Hình thành nhờ nguồn nước các sông lớn", "Thờ thần sông", "Đặt tên vua theo sông"],
      correct: 1,
      explanation: "Nền văn minh nông nghiệp phụ thuộc vào phù sa và nước sông."
    },
    {
      id: 37,
      question: "Việc phát minh ra kỹ thuật làm giấy giúp ích gì lớn nhất cho giáo dục?",
      options: ["Sách đắt hơn", "Kiến thức được ghi chép, phổ biến rộng rãi", "Không phải đi học", "Dùng vẽ tranh"],
      correct: 1,
      explanation: "Giấy rẻ và nhẹ giúp tri thức lan tỏa dễ dàng hơn thẻ tre."
    },
    {
      id: 38,
      question: "Vì sao đỉnh núi Everest vẫn đang cao thêm mỗi năm?",
      options: ["Đắp thêm đất", "Hai mảng kiến tạo đang xô vào nhau", "Núi lửa phun", "Băng tuyết phủ"],
      correct: 1,
      explanation: "Do mảng Ấn Độ xô vào mảng Á-Âu đẩy núi cao lên."
    },
    {
      id: 39,
      question: "Đâu KHÔNG phải là thành tựu của người Lưỡng Hà?",
      options: ["Vườn treo Ba-bi-lon", "Chữ số 0", "Chữ hình nêm", "Lịch âm"],
      correct: 1,
      explanation: "Chữ số 0 là thành tựu vĩ đại của người Ấn Độ."
    },
    {
      id: 40,
      question: "Địa điểm nào sau đây nằm sâu nhất trong lòng Trái Đất?",
      options: ["Đáy vực Mariana", "Tâm của nhân Trái Đất", "Đáy lớp vỏ lục địa", "Ranh giới Man-ti và Nhân"],
      correct: 1,
      explanation: "Tâm Trái Đất nằm ở độ sâu khoảng 6370km."
    },
    // --- Phần 3: 30 Câu hỏi bổ sung mới (41-70) ---
    {
      id: 41,
      question: "Thành tựu vĩ đại nhất của người Ấn Độ về toán học là gì?",
      options: ["Tìm ra số Pi", "Phát minh ra số 0", "Hệ đếm 60", "Định lý Pytago"],
      correct: 1,
      explanation: "Chữ số 0 là phát minh vĩ đại của người Ấn Độ, là cơ sở cho tin học ngày nay."
    },
    {
      id: 42,
      question: "Con đường buôn bán nổi tiếng nối liền Trung Quốc với phương Tây gọi là gì?",
      options: ["Con đường gốm sứ", "Con đường tơ lụa", "Con đường gia vị", "Con đường trà"],
      correct: 1,
      explanation: "Con đường tơ lụa là tuyến đường giao thương huyết mạch thời cổ đại."
    },
    {
      id: 43,
      question: "Người Trung Quốc cổ đại thường viết chữ lên vật liệu nào trước khi có giấy?",
      options: ["Lá cọ", "Giấy Papyrus", "Mai rùa và thẻ tre", "Bìa cứng"],
      correct: 2,
      explanation: "Mai rùa (giáp cốt) và thẻ tre là vật liệu viết phổ biến thời nhà Thương, Chu."
    },
    {
      id: 44,
      question: "Vương triều nào được coi là thời kì hoàng kim của Ấn Độ cổ đại?",
      options: ["Vương triều Maurya", "Vương triều Gúp-ta", "Vương triều Harappa", "Vương triều Mogul"],
      correct: 1,
      explanation: "Thời Gúp-ta (Gupta) kinh tế, văn hóa, nghệ thuật Ấn Độ phát triển rực rỡ nhất."
    },
    {
      id: 45,
      question: "Tôn giáo nào của Trung Quốc chủ trương dùng 'Đức' để trị dân?",
      options: ["Phật giáo", "Đạo giáo", "Nho giáo", "Pháp gia"],
      correct: 2,
      explanation: "Nho giáo do Khổng Tử sáng lập đề cao chữ 'Nhân', dùng đức trị dân."
    },
    {
      id: 46,
      question: "Hai con sông Ti-gơ-rơ và Ơ-phrát đổ ra biển nào?",
      options: ["Biển Đỏ", "Địa Trung Hải", "Vịnh Ba Tư", "Biển Đen"],
      correct: 2,
      explanation: "Hạ lưu hai sông này đổ ra Vịnh Ba Tư."
    },
    {
      id: 47,
      question: "Người Lưỡng Hà cổ đại nổi tiếng với công trình kiến trúc nào?",
      options: ["Kim tự tháp", "Vạn Lý Trường Thành", "Vườn treo Ba-bi-lon", "Đấu trường La Mã"],
      correct: 2,
      explanation: "Vườn treo Ba-bi-lon là một trong 7 kỳ quan thế giới cổ đại."
    },
    {
      id: 48,
      question: "Chữ viết của người Lưỡng Hà được gọi là gì?",
      options: ["Chữ tượng hình", "Chữ hình nêm (cuneiform)", "Chữ cái La tinh", "Chữ Phạn"],
      correct: 1,
      explanation: "Họ dùng cây sậy vót nhọn ấn lên đất sét tạo thành hình giống cái nêm/đinh."
    },
    {
      id: 49,
      question: "Loại cây lương thực chính của người Lưỡng Hà là gì?",
      options: ["Lúa nước", "Lúa mì và chà là", "Ngô", "Khoai tây"],
      correct: 1,
      explanation: "Lúa mì, đại mạch và chà là là cây trồng chủ đạo."
    },
    {
      id: 50,
      question: "Trong xã hội Ấn Độ, đẳng cấp Vai-si-a bao gồm những ai?",
      options: ["Tăng lữ", "Vua chúa, võ sĩ", "Người bình dân (nông dân, thương nhân)", "Nô lệ"],
      correct: 2,
      explanation: "Vai-si-a là đẳng cấp thứ 3, gồm đại đa số người lao động tự do."
    },
    {
      id: 51,
      question: "Sông Hoàng Hà được mệnh danh là gì?",
      options: ["Sông Mẹ", "Sông Cha", "Dòng sông xanh", "Dòng sông thiêng"],
      correct: 0,
      explanation: "Hoàng Hà là cái nôi của văn minh Trung Hoa, gọi là sông Mẹ."
    },
    {
      id: 52,
      question: "Tư tưởng 'Pháp gia' được Tần Thủy Hoàng áp dụng chủ trương điều gì?",
      options: ["Dùng tình thương", "Dùng lễ nhạc", "Dùng luật pháp hà khắc", "Vô vi (không làm gì)"],
      correct: 2,
      explanation: "Pháp gia chủ trương dùng luật pháp nghiêm minh, thưởng phạt khắt khe để cai trị."
    },
    {
      id: 53,
      question: "Sử gia nổi tiếng nhất thời Hán, tác giả bộ 'Sử Ký' là ai?",
      options: ["Khổng Tử", "Tư Mã Thiên", "Lão Tử", "Mạnh Tử"],
      correct: 1,
      explanation: "Tư Mã Thiên là cha đẻ của sử học Trung Quốc."
    },
    {
      id: 54,
      question: "Bán kính của Trái Đất tại xích đạo khoảng bao nhiêu?",
      options: ["6378 km", "5000 km", "10000 km", "12000 km"],
      correct: 0,
      explanation: "Bán kính Trái Đất khoảng 6378km."
    },
    {
      id: 55,
      question: "Vỏ đại dương có đặc điểm gì khác với vỏ lục địa?",
      options: ["Dày hơn", "Mỏng hơn và chủ yếu là đá bazan", "Chủ yếu là đá granit", "Nóng hơn"],
      correct: 1,
      explanation: "Vỏ đại dương mỏng hơn (5-10km) và cấu tạo chính là đá bazan."
    },
    {
      id: 56,
      question: "Thành phần vật chất chủ yếu của nhân Trái Đất là gì?",
      options: ["Đất và Đá", "Nước và Khí", "Kim loại nặng (Sắt và Niken)", "Dung nham"],
      correct: 2,
      explanation: "Nhân Trái Đất cấu tạo chủ yếu bởi Sắt (Fe) và Niken (Ni)."
    },
    {
      id: 57,
      question: "Lớp nào chiếm thể tích và khối lượng lớn nhất của Trái Đất?",
      options: ["Vỏ Trái Đất", "Man-ti", "Nhân", "Khí quyển"],
      correct: 1,
      explanation: "Lớp Man-ti chiếm hơn 80% thể tích và 68% khối lượng Trái Đất."
    },
    {
      id: 58,
      question: "Nguyên nhân sinh ra động đất và núi lửa là gì?",
      options: ["Do gió bão", "Do tác động của nội lực (vận động kiến tạo)", "Do thủy triều", "Do con người"],
      correct: 1,
      explanation: "Sự dịch chuyển của các mảng kiến tạo (nội lực) gây ra động đất, núi lửa."
    },
    {
      id: 59,
      question: "Bản đồ là gì?",
      options: ["Hình vẽ Trái Đất", "Hình vẽ thu nhỏ một phần hoặc toàn bộ bề mặt Trái Đất lên mặt phẳng", "Ảnh chụp vệ tinh", "Mô hình quả địa cầu"],
      correct: 1,
      explanation: "Định nghĩa bản đồ trong SGK Địa lý 6."
    },
    {
      id: 60,
      question: "Ký hiệu bản đồ thường được chia làm mấy loại?",
      options: ["1 loại", "2 loại", "3 loại (điểm, đường, diện tích)", "4 loại"],
      correct: 2,
      explanation: "Ký hiệu điểm, ký hiệu đường và ký hiệu diện tích."
    },
    {
      id: 61,
      question: "Kinh tuyến gốc (0 độ) đi qua đài thiên văn nào?",
      options: ["Paris (Pháp)", "Greenwich (Anh)", "New York (Mỹ)", "Tokyo (Nhật)"],
      correct: 1,
      explanation: "Kinh tuyến gốc đi qua đài thiên văn Greenwich ngoại ô Luân Đôn."
    },
    {
      id: 62,
      question: "Trái Đất tự quay quanh trục theo hướng nào?",
      options: ["Đông sang Tây", "Tây sang Đông", "Bắc xuống Nam", "Nam lên Bắc"],
      correct: 1,
      explanation: "Trái Đất quay từ Tây sang Đông (ngược chiều kim đồng hồ nhìn từ cực Bắc)."
    },
    {
      id: 63,
      question: "Thời gian Trái Đất quay hết một vòng quanh trục là bao lâu?",
      options: ["12 giờ", "24 giờ (1 ngày đêm)", "365 ngày", "1 tháng"],
      correct: 1,
      explanation: "Chu kỳ tự quay là 24 giờ."
    },
    {
      id: 64,
      question: "Hệ quả của vận động tự quay quanh trục của Trái Đất là gì?",
      options: ["Sinh ra các mùa", "Ngày đêm luân phiên", "Thay đổi nhiệt độ theo năm", "Độ dài ngày đêm thay đổi"],
      correct: 1,
      explanation: "Do tự quay nên mọi nơi đều lần lượt được Mặt Trời chiếu sáng -> Ngày đêm."
    },
    {
      id: 65,
      question: "Trái Đất chuyển động quanh Mặt Trời theo quỹ đạo hình gì?",
      options: ["Hình tròn", "Hình Elip gần tròn", "Hình vuông", "Hình xoắn ốc"],
      correct: 1,
      explanation: "Quỹ đạo là hình elip gần tròn."
    },
    {
      id: 66,
      question: "Khi bán cầu Bắc ngả về phía Mặt Trời thì đó là mùa gì ở bán cầu Bắc?",
      options: ["Mùa Đông", "Mùa Hạ (Hè)", "Mùa Xuân", "Mùa Thu"],
      correct: 1,
      explanation: "Nhận được nhiều nhiệt và ánh sáng nhất -> Mùa Hạ."
    },
    {
      id: 67,
      question: "Lớp vỏ Trái Đất có vai trò gì quan trọng nhất?",
      options: ["Chứa nhiều vàng", "Là nơi tồn tại của các thành phần tự nhiên và xã hội loài người", "Giữ nhiệt cho Trái Đất", "Tạo ra từ trường"],
      correct: 1,
      explanation: "Vỏ Trái Đất là nơi sinh sống của con người và sinh vật."
    },
    {
      id: 68,
      question: "Thạch quyển nằm lơ lửng trên lớp nào?",
      options: ["Nhân trong", "Quyển mềm (lớp Manti trên)", "Vỏ đại dương", "Khí quyển"],
      correct: 1,
      explanation: "Thạch quyển di chuyển trượt trên lớp vật chất quánh dẻo của quyển mềm."
    },
    {
      id: 69,
      question: "Dụng cụ nào dùng để đo phương hướng trên bản đồ và thực địa?",
      options: ["Thước kẻ", "La bàn", "Nhiệt kế", "Đồng hồ"],
      correct: 1,
      explanation: "La bàn dùng để xác định phương hướng."
    },
    {
      id: 70,
      question: "Tỉ lệ bản đồ cho biết điều gì?",
      options: ["Độ đẹp của bản đồ", "Mức độ thu nhỏ khoảng cách trên bản đồ so với thực tế", "Diện tích bản đồ", "Số lượng địa danh"],
      correct: 1,
      explanation: "Tỉ lệ bản đồ thể hiện mức độ thu nhỏ của khoảng cách."
    }
  ];

  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showIncorrectOnly, setShowIncorrectOnly] = useState(false);

  // Xáo trộn câu hỏi khi component được mount
  useEffect(() => {
    const shuffleArray = (array) => {
      const newArray = [...array];
      for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
      }
      return newArray;
    };
    setShuffledQuestions(shuffleArray(originalQuestions));
  }, []);

  const handleSelect = (questionId, optionIndex) => {
    if (!showResults) {
      setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    }
  };

  const calculateScore = () => {
    let score = 0;
    shuffledQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correct) score++;
    });
    return score;
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
    setShowIncorrectOnly(false);
    // Xáo trộn lại khi làm lại
    const shuffleArray = (array) => {
      const newArray = [...array];
      for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
      }
      return newArray;
    };
    setShuffledQuestions(shuffleArray(originalQuestions));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tính số câu sai để hiển thị thông báo nếu cần
  const incorrectCount = shuffledQuestions.length - calculateScore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-700">Phần Trắc Nghiệm ({shuffledQuestions.length} câu)</h2>
        <button 
          onClick={resetQuiz}
          className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
        >
          <RefreshCw size={14} /> Xáo trộn lại
        </button>
      </div>

      {showIncorrectOnly && showResults && incorrectCount === 0 && (
        <div className="p-4 bg-green-100 text-green-800 rounded-lg text-center mb-4 animate-fadeIn">
          <CheckCircle className="inline-block mr-2" />
          Chúc mừng! Bạn đã trả lời đúng tất cả các câu hỏi.
        </div>
      )}

      {shuffledQuestions.map((q, index) => {
        const isCorrect = selectedAnswers[q.id] === q.correct;
        const userAnswer = selectedAnswers[q.id];
        
        // Logic ẩn câu đúng khi chế độ "Xem câu sai" được bật
        if (showResults && showIncorrectOnly && isCorrect) return null;

        return (
          <div key={q.id} className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${showResults ? (isCorrect ? 'border-green-500' : 'border-red-500') : 'border-blue-500'}`}>
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex gap-2">
              <span className="text-blue-600">Câu {index + 1}:</span> 
              {q.question}
            </h3>
            
            <div className="space-y-2">
              {q.options.map((opt, i) => (
                <div 
                  key={i}
                  onClick={() => handleSelect(q.id, i)}
                  className={`p-3 rounded border cursor-pointer flex items-center gap-3 transition-colors
                    ${showResults 
                      ? (i === q.correct 
                          ? 'bg-green-100 border-green-500 text-green-800 font-medium' 
                          : (i === userAnswer ? 'bg-red-100 border-red-500 text-red-800' : 'bg-gray-50 border-gray-200 opacity-70'))
                      : (userAnswer === i ? 'bg-blue-100 border-blue-500 text-blue-900' : 'hover:bg-gray-50 border-gray-200')
                    }
                  `}
                >
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0
                    ${showResults
                      ? (i === q.correct ? 'border-green-600 bg-green-600' : (i === userAnswer ? 'border-red-500' : 'border-gray-400'))
                      : (userAnswer === i ? 'border-blue-600 bg-blue-600' : 'border-gray-400')
                    }
                  `}>
                    {(showResults && i === q.correct) && <CheckCircle size={14} className="text-white" />}
                    {(showResults && i === userAnswer && i !== q.correct) && <XCircle size={14} className="text-red-500 bg-white rounded-full" />}
                    {(!showResults && userAnswer === i) && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                  {opt}
                </div>
              ))}
            </div>

            {showResults && (
              <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-sm rounded border border-blue-100 animate-fadeIn">
                <strong>Giải thích:</strong> {q.explanation}
              </div>
            )}
          </div>
        );
      })}

      <div className="sticky bottom-4 bg-white p-4 rounded-xl shadow-lg border border-gray-200 flex justify-between items-center z-10">
        <div className="text-gray-700 font-medium">
          {showResults ? (
            <span>Kết quả: <span className="text-2xl font-bold text-blue-600">{calculateScore()}/{shuffledQuestions.length}</span> câu đúng</span>
          ) : (
            <span>Đã làm: {Object.keys(selectedAnswers).length}/{shuffledQuestions.length} câu</span>
          )}
        </div>
        
        <div className="flex gap-3">
          {!showResults ? (
            <button 
              onClick={() => setShowResults(true)}
              disabled={Object.keys(selectedAnswers).length === 0}
              className={`px-6 py-2 rounded-lg font-bold transition flex items-center gap-2
                ${Object.keys(selectedAnswers).length > 0 
                  ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg transform hover:-translate-y-1' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
              `}
            >
              <CheckCircle size={20} />
              Nộp bài
            </button>
          ) : (
            <div className="flex gap-2">
              <button 
                onClick={() => setShowIncorrectOnly(!showIncorrectOnly)}
                className={`px-4 py-2 rounded-lg font-bold transition flex items-center gap-2 shadow-lg
                  ${showIncorrectOnly 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-orange-500 text-white hover:bg-orange-600'}
                `}
              >
                {showIncorrectOnly ? <ListChecks size={20} /> : <XCircle size={20} />}
                {showIncorrectOnly ? "Xem tất cả" : "Xem câu sai"}
              </button>
              <button 
                onClick={resetQuiz}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg font-bold hover:bg-gray-700 transition flex items-center gap-2 shadow-lg"
              >
                <RefreshCw size={20} />
                Làm lại
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const FillInTheBlankSection = () => {
  const exercises = [
    {
      id: 1,
      title: "Bài 1: Lịch sử Ấn Độ cổ đại",
      text: [
        "Khoảng 2500 năm TCN, người bản địa Đra-vi-đa đã xây dựng những thành thị đầu tiên dọc theo hai bờ ",
        { id: "q1_1", answer: ["Sông Ấn", "sông ấn"], placeholder: "(1)", options: ["Sông Hằng", "Sông Ấn", "Sông Nin", "Sông Hoàng Hà"] },
        ". Đến khoảng 1500 năm TCN, người ",
        { id: "q1_2", answer: ["A-ri-a", "a-ri-a", "aria"], placeholder: "(2)", options: ["Đra-vi-đa", "A-ri-a", "Sumer", "Hán"] },
        " từ Trung Á di cư vào và thống trị. Họ thiết lập chế độ đẳng cấp dựa trên sự phân biệt về ",
        { id: "q1_3", answer: ["Chủng tộc", "chủng tộc", "chung toc"], placeholder: "(3)", options: ["Tài sản", "Tôn giáo", "Chủng tộc", "Học vấn"] },
        ". Trong xã hội này, đẳng cấp tăng lữ ",
        { id: "q1_4", answer: ["Bra-man", "bra-man", "braman"], placeholder: "(4)", options: ["Su-đra", "Bra-man", "Kha-trti-a", "Vai-si-a"] },
        " có địa vị cao nhất, còn những người cùng khổ bị coi là ",
        { id: "q1_5", answer: ["Su-đra", "su-đra", "sudra", "su đra"], placeholder: "(5)", options: ["Bra-man", "Kha-trti-a", "Vai-si-a", "Su-đra"] },
        " đứng ở dưới đáy xã hội."
      ]
    },
    {
      id: 2,
      title: "Bài 2: Quá trình thống nhất Trung Quốc",
      text: [
        "Cuối thời nhà Chu là thời kỳ ",
        { id: "q2_1", answer: ["Chiến Quốc", "chiến quốc", "chien quoc"], placeholder: "(1)", options: ["Xuân Thu", "Chiến Quốc", "Tam Quốc", "Hán Sở"] },
        " hỗn loạn. Năm 221 TCN, Doanh Chính đã đánh bại các nước khác, thống nhất Trung Quốc và lên ngôi, lấy hiệu là ",
        { id: "q2_2", answer: ["Tần Thủy Hoàng", "tần thủy hoàng", "tan thuy hoang"], placeholder: "(2)", options: ["Lưu Bang", "Hạng Vũ", "Tần Thủy Hoàng", "Lý Thế Dân"] },
        ". Để củng cố đất nước, ông đã thống nhất ",
        { id: "q2_3", answer: ["Đo lường", "đo lường", "do luong"], placeholder: "(3)", options: ["Chữ viết", "Đo lường", "Quân sự", "Văn hóa"] },
        " và ",
        { id: "q2_4", answer: ["Tiền tệ", "tiền tệ", "tien te"], placeholder: "(4)", options: ["Tiền tệ", "Ruộng đất", "Thuế khóa", "Luật pháp"] },
        " để việc buôn bán thuận lợi hơn. Về quân sự, ông cho nối liền các đoạn tường thành cũ để tạo nên công trình ",
        { id: "q2_5", answer: ["Vạn Lý Trường Thành", "vạn lý trường thành", "van ly truong thanh"], placeholder: "(5)", options: ["Tử Cấm Thành", "Vạn Lý Trường Thành", "Cố Cung", "Di Hòa Viên"] },
        " nổi tiếng."
      ]
    },
    {
      id: 3,
      title: "Bài 3: Cấu tạo Trái Đất",
      text: [
        "Cấu tạo bên trong của Trái Đất gồm 3 lớp. Ngoài cùng là ",
        { id: "q3_1", answer: ["Vỏ Trái Đất", "vỏ trái đất", "vo trai dat"], placeholder: "(1)", options: ["Vỏ Trái Đất", "Man-ti", "Nhân", "Thạch quyển"] },
        ", đây là lớp cứng và ",
        { id: "q3_2", answer: ["Mỏng nhất", "mỏng nhất", "mong nhat"], placeholder: "(2)", options: ["Dày nhất", "Mỏng nhất", "Nóng nhất", "Lỏng nhất"] },
        " (chỉ dày từ 5km đến 70km). Tiếp theo là lớp Man-ti có độ dày gần 3.000km, vật chất ở trạng thái từ ",
        { id: "q3_3", answer: ["Quánh dẻo", "quánh dẻo", "quanh deo"], placeholder: "(3)", options: ["Rắn chắc", "Lỏng", "Khí", "Quánh dẻo"] },
        " đến rắn. Trong cùng là nhân Trái Đất, nơi có nhiệt độ cao nhất (khoảng 5.000°C) và thành phần chủ yếu là các ",
        { id: "q3_4", answer: ["Kim loại", "kim loại", "kim loai"], placeholder: "(4)", options: ["Đất đá", "Kim loại", "Khí nén", "Băng"] },
        " nặng. Nhiệt độ tối đa của lớp vỏ Trái Đất không vượt quá ",
        { id: "q3_5", answer: ["1000°C", "1000 độ c", "1.000°c"], placeholder: "(5)", options: ["100°C", "1000°C", "3000°C", "5000°C"] },
        "."
      ]
    },
    {
      id: 4,
      title: "Bài 4: Văn minh Lưỡng Hà",
      text: [
        "Người Lưỡng Hà đã xây dựng nền văn minh rực rỡ ở lưu vực hai con sông là Ti-gơ-rơ và ",
        { id: "q4_1", answer: ["Ơ-phrát", "ơ-phrát", "ophrat"], placeholder: "(1)", options: ["Sông Ấn", "Ơ-phrát", "Hoàng Hà", "Sông Nin"] },
        ". Họ đã phát minh ra loại chữ viết gọi là chữ ",
        { id: "q4_2", answer: ["Hình nêm", "hình nêm", "hinh nem"], placeholder: "(2)", options: ["Tượng hình", "Hình nêm", "Latinh", "Phạn"] },
        " và viết trên những tấm ",
        { id: "q4_3", answer: ["Đất sét", "đất sét", "dat set"], placeholder: "(3)", options: ["Giấy", "Đá", "Đất sét", "Da cừu"] },
        ". Về toán học, họ rất giỏi về số học và đã phát minh ra hệ đếm lấy số ",
        { id: "q4_4", answer: ["60", "sáu mươi"], placeholder: "(4)", options: ["10", "60", "100", "12"] },
        " làm cơ sở (lục thập phân)."
      ]
    },
    {
      id: 5,
      title: "Bài 5: Sông ngòi Trung Quốc",
      text: [
        "Hai con sông lớn nhất góp phần tạo nên nền văn minh Trung Quốc là sông ",
        { id: "q5_1", answer: ["Hoàng Hà", "hoàng hà", "hoang ha"], placeholder: "(1)", options: ["Mê Kông", "Hoàng Hà", "Hằng", "Nin"] },
        " và sông ",
        { id: "q5_2", answer: ["Trường Giang", "trường giang", "truong giang"], placeholder: "(2)", options: ["Trường Giang", "Ấn", "Amazon", "Đa-nuýp"] },
        ". Sông Hoàng Hà thường được người dân gọi là sông Mẹ nhưng cũng hay gây ra ",
        { id: "q5_3", answer: ["Lũ lụt", "lũ lụt", "lu lut"], placeholder: "(3)", options: ["Hạn hán", "Động đất", "Lũ lụt", "Sóng thần"] },
        " làm thiệt hại mùa màng và đời sống."
      ]
    },
    {
      id: 6,
      title: "Bài 6: Chuyển động của Trái Đất",
      text: [
        "Trái Đất tham gia vào hai chuyển động chính: tự quay quanh trục và quay quanh ",
        { id: "q6_1", answer: ["mặt trời"], placeholder: "(1)", options: ["Mặt Trăng", "Mặt Trời", "Sao Hỏa", "Sao Kim"] },
        ". Thời gian Trái Đất tự quay hết một vòng quanh trục là ",
        { id: "q6_2", answer: ["24 giờ", "24h"], placeholder: "(2)", options: ["12 giờ", "24 giờ", "365 ngày", "1 tháng"] },
        ". Hệ quả quan trọng nhất của việc Trái Đất chuyển động quanh Mặt Trời với trục nghiêng không đổi là sinh ra các ",
        { id: "q6_3", answer: ["mùa", "mùa trong năm"], placeholder: "(3)", options: ["Ngày đêm", "Mùa", "Giờ", "Năm"] },
        " trong năm."
      ]
    },
    {
      id: 7,
      title: "Bài 7: Bản đồ và đời sống",
      text: [
        "Bản đồ là hình vẽ thu nhỏ một phần hoặc toàn bộ bề mặt ",
        { id: "q7_1", answer: ["trái đất"], placeholder: "(1)", options: ["Mặt trăng", "Trái Đất", "Đại dương", "Lục địa"] },
        " lên mặt phẳng theo một tỉ lệ nhất định. Yếu tố quan trọng để xác định phương hướng trên bản đồ là ",
        { id: "q7_2", answer: ["la bàn", "kinh vĩ tuyến"], placeholder: "(2)", options: ["Thước kẻ", "La bàn", "Màu sắc", "Ký hiệu"] },
        "."
      ]
    }
  ];

  const [inputs, setInputs] = useState({});
  const [results, setResults] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  const handleInputChange = (e, questionId) => {
    setInputs({ ...inputs, [questionId]: e.target.value });
    if (results[questionId]) {
      const newResults = { ...results };
      delete newResults[questionId];
      setResults(newResults);
    }
  };

  const checkAnswers = (exerciseId) => {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    const newResults = { ...results };
    
    exercise.text.forEach(part => {
      if (typeof part === 'object') {
        const userAnswer = (inputs[part.id] || "").trim().toLowerCase();
        // Check if user answer matches any of the correct variations
        const isCorrect = part.answer.some(ans => ans.toLowerCase() === userAnswer);
        newResults[part.id] = isCorrect ? 'correct' : 'incorrect';
      }
    });

    setResults(newResults);
  };

  const toggleShowAnswers = (exerciseId) => {
    setShowAnswers(prev => ({...prev, [exerciseId]: !prev[exerciseId]}));
  };

  return (
    <div className="space-y-8">
      {exercises.map((exercise) => (
        <div key={exercise.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
            <Edit3 size={20} />
            {exercise.title}
          </h3>
          
          <div className="leading-loose text-lg text-gray-700">
            {exercise.text.map((part, index) => {
              if (typeof part === 'string') {
                return <span key={index}>{part}</span>;
              } else {
                const status = results[part.id];
                let borderClass = "border-gray-300 focus:border-blue-500 focus:ring-blue-500";
                if (status === 'correct') borderClass = "border-green-500 bg-green-50 text-green-700 font-bold";
                if (status === 'incorrect') borderClass = "border-red-500 bg-red-50";

                return (
                  <span key={index} className="inline-block relative mx-1">
                    <select
                      className={`px-2 py-1 pr-8 border-b-2 outline-none transition-colors cursor-pointer appearance-none bg-transparent ${borderClass} ${!inputs[part.id] ? "text-gray-400" : "text-black"}`}
                      value={inputs[part.id] || ""}
                      onChange={(e) => handleInputChange(e, part.id)}
                      disabled={status === 'correct'}
                    >
                       <option value="" disabled hidden>{part.placeholder}</option>
                       {part.options && part.options.map((opt, i) => (
                         <option key={i} value={opt} className="text-black">{opt}</option>
                       ))}
                    </select>
                    
                    <ChevronDown size={14} className="absolute right-0 top-2 pointer-events-none text-gray-500" />

                    {status === 'correct' && (
                      <CheckCircle size={16} className="absolute -top-3 -right-3 text-green-500 bg-white rounded-full z-10" />
                    )}
                    {status === 'incorrect' && (
                      <XCircle size={16} className="absolute -top-3 -right-3 text-red-500 bg-white rounded-full z-10" />
                    )}
                  </span>
                );
              }
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-4 items-center">
            <button
              onClick={() => checkAnswers(exercise.id)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2"
            >
              <CheckCircle size={18} />
              Kiểm tra đáp án
            </button>
            
            <button
              onClick={() => toggleShowAnswers(exercise.id)}
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition font-medium flex items-center gap-2"
            >
              <HelpCircle size={18} />
              {showAnswers[exercise.id] ? "Ẩn đáp án" : "Xem đáp án đúng"}
            </button>
          </div>

          {showAnswers[exercise.id] && (
            <div className="mt-4 p-4 bg-yellow-50 rounded border border-yellow-200 animate-fadeIn">
              <h4 className="font-bold text-yellow-800 mb-2">Đáp án đúng:</h4>
              <ul className="list-disc list-inside space-y-1">
                {exercise.text.map((part, idx) => {
                  if (typeof part === 'object') {
                    return (
                      <li key={idx} className="text-gray-700">
                        <span className="font-semibold">{part.placeholder}:</span> {part.answer[0]}
                      </li>
                    );
                  }
                  return null;
                })}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const EssaySection = () => {
  const questions = [
    {
      id: 1,
      category: "Lịch sử - Ấn Độ",
      question: "Tại sao nói chế độ đẳng cấp ở Ấn Độ cổ đại là một chế độ bất công? Việc phân chia đẳng cấp dựa trên chủng tộc để lại hậu quả gì?",
      answer: "Chế độ này bất công vì nó định đoạt số phận con người ngay từ khi sinh ra (cha mẹ đẳng cấp nào con đẳng cấp đó). Người đẳng cấp thấp (Su-đra) bị coi thường, làm việc nặng nhọc và không có quyền lợi, trong khi Bra-man được hưởng mọi đặc quyền chỉ vì họ là người A-ri-a. Hậu quả là tạo ra sự chia rẽ sâu sắc, kìm hãm sự phát triển và đoàn kết của xã hội Ấn Độ trong thời gian dài."
    },
    {
      id: 2,
      category: "Lịch sử - Trung Quốc",
      question: "Tần Thủy Hoàng là nhân vật có cả 'công' và 'tội'. Em hãy kể ra 2 công và 1 tội của ông?",
      answer: "Công: (1) Thống nhất đất nước chấm dứt chiến tranh triền miên thời Chiến Quốc; (2) Thống nhất đo lường, tiền tệ, chữ viết giúp kinh tế văn hóa phát triển.\n\nTội: Bắt lao dịch nặng nề (xây Vạn Lý Trường Thành, xây lăng mộ), luật pháp tàn bạo, chôn sống nho sĩ, đốt sách quý."
    },
    {
      id: 3,
      category: "Lịch sử - Lưỡng Hà",
      question: "Vì sao 'hệ đếm cơ số 60' của người Lưỡng Hà vẫn còn được sử dụng đến ngày nay?",
      answer: "Hệ đếm 60 (lục thập phân) ưu việt vì số 60 chia hết cho rất nhiều số (2, 3, 4, 5, 6, 10, 12, 15, 20, 30) nên rất tiện cho việc chia nhỏ. Ngày nay ta vẫn dùng trong đo thời gian (1 giờ = 60 phút, 1 phút = 60 giây) và đo góc trong hình học (1 vòng tròn = 360 độ)."
    },
    {
      id: 4,
      category: "Địa lý - Cấu tạo Trái Đất",
      question: "Tại sao chúng ta sống trên mặt đất thấy rất vững chãi, nhưng thực tế các lục địa vẫn đang di chuyển?",
      answer: "Vì lớp vỏ Trái Đất (nơi ta sống) không liền một khối mà bị chia cắt thành các mảng kiến tạo. Các mảng này nằm trên lớp Man-ti quánh dẻo. Vật chất trong lớp Man-ti luôn chuyển động (dòng đối lưu) khiến cho các mảng vỏ bên trên cũng bị trôi dạt theo, dù tốc độ rất chậm (chỉ vài cm mỗi năm)."
    },
    {
      id: 5,
      category: "Liên hệ thực tế",
      question: "So sánh việc viết trên thẻ tre và trên giấy. Ý nghĩa của phát minh ra giấy?",
      answer: "Thẻ tre: Nặng, cồng kềnh, khó mang vác, viết được ít chữ, khó lưu trữ.\n\nGiấy: Nhẹ, mỏng, giá rẻ, dễ mang theo, lưu trữ được nhiều.\n\nÝ nghĩa: Giúp kiến thức được in ấn và lan truyền rộng rãi, giá thành rẻ giúp nhiều người (trong đó có học sinh nghèo) có cơ hội được tiếp cận tri thức."
    }
  ];

  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="space-y-4">
      {questions.map((q) => (
        <div key={q.id} className="bg-white rounded-lg shadow-sm border border-blue-100 overflow-hidden">
          <button
            onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
            className="w-full text-left p-4 bg-blue-50 hover:bg-blue-100 transition flex justify-between items-start gap-4"
          >
            <div>
              <span className="inline-block px-2 py-1 bg-blue-200 text-blue-800 text-xs font-bold rounded mb-2">
                {q.category}
              </span>
              <h3 className="font-semibold text-gray-800">{q.question}</h3>
            </div>
            {expandedId === q.id ? <ChevronUp className="text-blue-500 shrink-0 mt-1" /> : <ChevronDown className="text-blue-500 shrink-0 mt-1" />}
          </button>
          
          {expandedId === q.id && (
            <div className="p-5 bg-white border-t border-blue-100 animate-fadeIn">
              <h4 className="font-bold text-green-700 flex items-center gap-2 mb-2">
                <BookOpen size={18} />
                Gợi ý trả lời:
              </h4>
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                {q.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default function HistoryGeographyReview() {
  const [activeTab, setActiveTab] = useState('quiz');

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 bg-gray-50 min-h-screen font-sans">
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">Ôn tập Lịch sử & Địa lý 6</h1>
        <p className="text-gray-600">Bộ sách Chân trời sáng tạo</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        <button
          onClick={() => setActiveTab('quiz')}
          className={`px-4 md:px-6 py-3 rounded-full font-medium transition flex items-center gap-2 ${
            activeTab === 'quiz'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
          }`}
        >
          <ListChecks size={20} />
          Trắc nghiệm
        </button>
        <button
          onClick={() => setActiveTab('fillBlank')}
          className={`px-4 md:px-6 py-3 rounded-full font-medium transition flex items-center gap-2 ${
            activeTab === 'fillBlank'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
          }`}
        >
          <Edit3 size={20} />
          Điền khuyết
        </button>
        <button
          onClick={() => setActiveTab('essay')}
          className={`px-4 md:px-6 py-3 rounded-full font-medium transition flex items-center gap-2 ${
            activeTab === 'essay'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
          }`}
        >
          <FileText size={20} />
          Tự luận
        </button>
      </div>

      <div className="transition-all duration-300">
        {activeTab === 'quiz' && <MultipleChoiceSection />}
        {activeTab === 'fillBlank' && <FillInTheBlankSection />}
        {activeTab === 'essay' && <EssaySection />}
      </div>

      <div className="mt-12 text-center text-gray-500 text-sm">
        <p>Chúc các em ôn tập tốt và đạt kết quả cao!</p>
      </div>
    </div>
  );
}