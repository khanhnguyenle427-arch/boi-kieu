/**
 * BÓI KIỀU - Cơ sở dữ liệu Quẻ Kiều & Hệ thống Luận giải Văn học - Tâm lý Học thuật (Nhóm 6)
 * 
 * QUY TRÌNH LUẬN GIẢI 3 BƯỚC BẮT BUỘC:
 * BƯỚC 1: Xác định chính xác hoàn cảnh của câu thơ trong Truyện Kiều.
 * BƯỚC 2: Xác định trạng thái tâm lý đặc thụ mà câu thơ phản ánh (do dự, giằng xé, quá nôn nóng, tổn thương, bị cảm xúc chi phối...).
 * BƯỚC 3: Phân tích vấn đề thực tế người rút rất có thể đang gặp phải khi đồng cảm với quẻ này.
 * 
 * TUYỆT ĐỐI KHÔNG DÙNG CÂU SÁO RỖNG (Hãy cố gắng, Hãy tin vào bản thân, Mọi chuyện rồi sẽ ổn, Hãy mạnh mẽ, Hãy kiên trì).
 * Lời khuyên phải như một người từng trải / người thầy phân tích sắc bén, có giá trị hành động ngay trong hôm nay.
 */

const TRUYEN_KIEU_DATABASE = [
  {
    id: 1,
    verses: [
      "Cỏ non xanh tận chân trời,",
      "Cành lê trắng điểm một vài bông hoa."
    ],
    location: "Đoạn Kiều du xuân ngày Tết Thanh Minh",
    context: "Câu thơ xuất hiện ở phần đầu tác phẩm, khi chị em Thúy Kiều vãn cảnh xuân. Đây là thời khắc thiên nhiên bừng bừng sức sống, tâm hồn con người hoàn toàn thuần khiết và thanh thản trước khi bị cuốn vào những dâu bể đời người.",
    symbolism: "'Cỏ non xanh' phủ khắp chân trời tượng trưng cho một không gian rộng mở và khởi đầu hoàn toàn chưa bị vẩn đục. 'Cành lê trắng điểm một vài bông hoa' là nghệ thuật chấm phá kinh điển: không dùng sắc màu sặc sỡ át vía mà dùng điểm xuyết tinh tế để tạo nên sự cân bằng, thanh nhã tuyệt đối.",
    psychState: "Trạng thái tâm lý: Tâm trí mở rộng, khao khát khởi đầu mới nhưng dễ bị phân tán bởi quá nhiều lựa chọn hoặc dự định phô trương.",
    interpretation: "Nếu bạn đồng cảm với câu Kiều này hôm nay, rất có thể bạn đang đứng trước một trang mới trong công việc hoặc mối quan hệ, nhưng lại cảm thấy mông lung vì có quá nhiều hướng đi hoặc quá nhiều luồng thông tin xung quanh. Bạn đang có xu hướng muốn ôm đồm nhiều thứ cùng lúc hoặc cố gắng làm điều gì đó thật rầm rộ. Câu Kiều này đặt ra một lăng kính ứng xử: Vẻ đẹp và hiệu quả thực sự không đến từ việc làm rầm rộ hay tô vẽ quá nhiều, mà nằm ở sự tập trung vào một vài điểm cốt lõi nhất (như một vài bông lê trắng trên nền cỏ xanh).",
    strengths: [
      "Tư duy trong sáng, không bị vướng bận bởi những ác cảm cũ",
      "Khả năng nhìn thấy tiềm năng và cơ hội trong hoàn cảnh mới",
      "Gu thẩm mỹ và khả năng quan sát chi tiết tốt",
      "Sự sẵn sàng mở lòng đón nhận trải nghiệm"
    ],
    cautions: [
      "Tránh sự ngây thơ quá mức khi đánh giá độ phức tạp của thực tế",
      "Đừng dàn trải năng lượng cho 5-10 mục tiêu cùng lúc khiến lực bị xé lẻ",
      "Cần ranh giới rõ ràng giữa sự lạc quan và chuẩn bị kế hoạch thực tế"
    ],
    advice: [
      "Nếu đang có nhiều ý tưởng, hãy chọn ra duy nhất 1 công việc quan trọng nhất để hoàn thành trong ngày hôm nay.",
      "Rút bớt các chi tiết rườm rà trong kế hoạch; chỉ giữ lại những bước hành động trực tiếp mang lại giá trị.",
      "Tạm thời ngắt kết nối với các nguồn tin tức gây nhiễu để tâm trí lấy lại sự minh mẫn.",
      "Khi trình bày ý tưởng với người khác, hãy đi thẳng vào điểm cốt lõi thay vì diễn giải lan man.",
      "Quan sát kỹ lưỡng phản ứng của môi trường xung quanh trước khi đưa ra cam kết lớn."
    ],
    immediateActions: [
      "Viết ra giấy 1 mục tiêu duy nhất phải hoàn thành trước 17h hôm nay",
      "Dọn dẹp bàn làm việc, bỏ đi 3 đồ dùng rườm rà không cần thiết",
      "Lập tức từ chối một cuộc hẹn/yêu cầu không liên quan đến mục tiêu cốt lõi",
      "Dành 15 phút yên tĩnh để kiểm tra lại tính khả thi của kế hoạch cá nhân"
    ],
    inspirationalQuote: "Vẻ đẹp đỉnh cao của tư duy nằm ở sự tinh giản: không phải là thêm vào cho đến khi không thể thêm, mà là bớt đi cho đến khi không thể bớt."
  },
  {
    id: 2,
    verses: [
      "Người quốc sắc kẻ thiên tài,",
      "Tình trong như đã mặt ngoài còn tình."
    ],
    location: "Đoạn Thúy Kiều gặp gỡ Kim Trọng lần đầu",
    context: "Khoảnh khắc Thúy Kiều và Kim Trọng vừa gặp nhau trong buổi chiều Thanh Minh. Cả hai nhận ra sự đồng điệu sâu sắc về trí tuệ và tâm hồn nhưng vẫn giữ phong thái e ấp, chuẩn mực của lễ nghi truyền thống.",
    symbolism: "Sự đối ứng 'quốc sắc' - 'thiên tài' đại diện cho sự cân bằng giữa giá trị thẩm mỹ và năng lực trí tuệ. Cụm từ 'tình trong' và 'mặt ngoài' phản ánh ranh giới giữa cảm xúc bùng cháy bên trong và sự kiềm chế, lịch thiệp bên ngoài.",
    psychState: "Trạng thái tâm lý: Đang bị giằng xé giữa mong muốn bộc lộ cảm xúc dạt dào và sự e ngại, ngập ngừng chưa dám đưa ra tuyên bố dứt khoát.",
    interpretation: "Nhiều khả năng bạn đang có một ý tưởng xuất sắc, một sự hợp tác tiềm năng hoặc một tình cảm sâu sắc với ai đó, nhưng bạn cứ chần chừ ở khoảng giữa: không dám tiến thẳng mà cũng không muốn từ bỏ. Bạn liên tục suy đoán thái độ của đối phương hoặc chờ đợi một 'thời điểm hoàn hảo' không bao giờ đến. Câu Kiều này chỉ ra rằng: Sự thấu hiểu ngầm là nền tảng tốt, nhưng nếu cứ dừng lại ở 'mặt ngoài còn tình' mà không thiết lập sự trao đổi rõ ràng, bạn sẽ tự đánh mất cơ hội biến tiềm năng thành kết quả thực tế.",
    strengths: [
      "Khả năng cảm nhận sự đồng điệu và đọc vị đối phương nhạy bén",
      "Ứng xử lịch thiệp, tôn trọng ranh giới của người khác",
      "Có tư duy chuẩn mực và coi trọng giá trị lâu dài",
      "Sự sâu sắc trong tình cảm và công việc"
    ],
    cautions: [
      "Tránh việc giả định rằng đối phương 'tự hiểu' mà không cần bạn nói ra",
      "Đừng để sự lo sợ bị từ chối làm tê liệt hành động trực tiếp",
      "Cần ranh giới giữa phong thái lịch sự và sự thiếu dứt khoát"
    ],
    advice: [
      "Nếu đang ngập ngừng trong một thỏa thuận, hãy chủ động gửi một thông điệp/đề xuất rõ ràng trong hôm nay.",
      "Ngừng việc đoán ý đối phương; hãy đặt câu hỏi trực tiếp nhưng lịch thiệp để xác nhận thông tin.",
      "Chuyển hóa cảm xúc quý mến hoặc sự hào hứng thành một kế hoạch hợp tác có số liệu/thời hạn cụ thể.",
      "Thiết lập ngay ranh giới và kỳ vọng của bạn trong công việc để tránh hiểu lầm về sau.",
      "Nếu đã nhận thấy sự đồng điệu, hãy tự tin bước tới một bước thay vì thụ động chờ đợi."
    ],
    immediateActions: [
      "Gửi tin nhắn hoặc email đặt vấn đề thẳng thắn với người bạn đang hợp tác",
      "Viết ra 3 điều bạn kỳ vọng nhất ở đối phương/đối tác lúc này",
      "Nói trực tiếp một lời cảm ơn hoặc công nhận năng lực của người đồng hành",
      "Chốt thời gian cụ thể cho cuộc gặp hoặc thảo luận tiếp theo"
    ],
    inspirationalQuote: "Sự thấu hiểu ngầm chỉ là hạt mầm; phải dũng cảm cất lời và hành động thì hạt mầm đó mới đơm hoa kết trái."
  },
  {
    id: 3,
    verses: [
      "Dưới cầu nước chảy trong veo,",
      "Bên cầu tơ liễu bóng chiều thướt tha."
    ],
    location: "Đoạn Kiều ngoái nhìn lại nơi gặp gỡ Kim Trọng",
    context: "Thúy Kiều trên đường trở về sau cuộc gặp Kim Trọng. Cảnh vật chân cầu vẫn ngần ấy nhưng bóng chiều đã buông xuống, dòng nước trôi đi không trở lại, phản chiếu tâm trạng lưu luyến và cảm giác man man trước sự trôi chảy của thời gian.",
    symbolism: "'Nước chảy trong veo' là biểu tượng của sự trôi đi vĩnh viễn của khoảnh khắc và tính chất không thể đảo ngược của thời gian. 'Tơ liễu bóng chiều' gợi sự mềm mại, nhạy cảm nhưng cũng phản ánh trạng thái chới với khi một giai đoạn vừa khép lại.",
    psychState: "Trạng thái tâm lý: Đang chìm đắm trong hoài niệm, cảm thấy nuối tiếc một cơ hội đã qua hoặc ngập ngừng không muốn rời bỏ một trạng thái an toàn cũ.",
    interpretation: "Bạn có thể đang dành quá nhiều năng lượng tâm trí để dằn dỗi về một quyết định trong quá khứ, một mối quan hệ đã đổi thay hoặc một cơ hội bạn cảm thấy mình chưa làm tốt. Bạn giống như người đứng trên cầu nhìn dòng nước trôi đi mà lòng ngẩn ngơ. Nguyễn Du qua câu thơ này nhắc nhở một thực tế khắc nghiệt: Dòng nước dưới cầu đã chảy qua thì không bao giờ quay lại. Việc cố níu giữ cảm xúc cũ chỉ làm bạn kiệt sức. Bạn cần chấp nhận quy luật chuyển dời và tập trung vào những gì đang ở ngay trước mắt.",
    strengths: [
      "Tâm hồn nhạy cảm, có khả năng đúc kết bài học từ cảm xúc",
      "Biết trân trọng những giá trị và kỷ niệm đẹp",
      "Sự điềm tĩnh và khả năng quan sát chiều sâu của hoàn cảnh",
      "Khả năng thích ứng mềm mại như cành liễu trước biến động"
    ],
    cautions: [
      "Tránh thói quen lãng mạn hóa quá khứ mà coi nhẹ thực tại",
      "Đừng để sự hoài niệm biến thành cớ để trì hoãn các nhiệm vụ hiện tại",
      "Cần dứt khoát đóng lại những chương đã qua để giải phóng năng lượng"
    ],
    advice: [
      "Hãy chấp nhận rằng một việc đã kết thúc và dừng ngay việc đóng vai 'nạn nhân của quá khứ'.",
      "Tập trung toàn bộ chú ý vào nhiệm vụ cấp bách nhất của ngày hôm nay thay vì mơ mộng.",
      "Thực hiện một hành động cụ thể để dọn dẹp những tàn dư của giai đoạn cũ.",
      "Giữ thái độ mềm mại nhưng dứt khoát khi đối diện với sự thay đổi nhân sự hoặc kế hoạch.",
      "Nhìn nhận sự kết thúc không phải là mất mát, mà là không gian trống để điều mới bắt đầu."
    ],
    immediateActions: [
      "Xóa hoặc lưu trữ (archive) các tài liệu/tin nhắn cũ đang làm bạn bận tâm",
      "Lập bảng kế hoạch công việc mới cho 7 ngày tới",
      "Thay đổi không gian phòng làm việc để tạo cảm giác khởi đầu mới",
      "Tập trung giải quyết dứt điểm 1 việc tồn đọng từ tuần trước"
    ],
    inspirationalQuote: "Đừng đứng trên cầu ôm tiếc nuối dòng nước đã trôi qua; hãy vững bước qua cầu để đi tiếp hành trình phía trước."
  },
  {
    id: 4,
    verses: [
      "Nỗi niềm hướng thiếu dốc lòng,",
      "Vầng trăng ai xẻ làm đôi,",
      "Nửa in gối chiếc nửa soi dặm trường."
    ],
    location: "Đoạn Thúy Kiều tiễn Thúc Sinh về quê thưa chuyện với Hoàn Thư",
    context: "Đêm tiễn biệt Thúc Sinh. Kiều chấp nhận cảnh 'gối chiếc' cô đơn ở lại để Thúc Sinh về giải quyết nghĩa vụ gia đình. Nguyễn Du ví vầng trăng chia đôi như sự phân chia không gian và gánh nặng trách nhiệm mà Kiều phải chịu đựng.",
    symbolism: "'Trăng xẻ làm đôi' là biểu tượng thi pháp phi thường về sự chia cắt nguồn lực, không gian và tâm trí. Nửa trăng soi người đi dặm trường, nửa trăng ở lại với gối chiếc, phản chiếu tình thế phải gánh vác trách nhiệm đơn độc.",
    psychState: "Trạng thái tâm lý: Đang cảm thấy cô đơn, bị quá tải vì phải tự mình gánh vác công việc hoặc phải san sẻ nguồn lực/thời gian cho quá nhiều trách nhiệm.",
    interpretation: "Bạn có thể đang ở trong tình thế phải tự mình xoay xở một công việc khó khăn mà không có sự hỗ trợ từ người khác, hoặc bạn đang phải phân thân giữa trách nhiệm cá nhân và nghĩa vụ với tập thể/gia đình. Cảm giác cô độc và thiếu hụt nguồn lực có thể đang đè nặng lên bạn. Câu Kiều này phân tích rằng: Sự phân chia hay cô đơn hiện tại là một cái giá tất yếu để giải quyết một bài toán dài hạn. Thay vì oán trách sự thiếu hỗ trợ, hãy học cách tối ưu hóa phần năng lượng còn lại của mình và tập trung hoàn thành phần việc thuộc về trách nhiệm của bạn.",
    strengths: [
      "Bản lĩnh độc lập, khả năng chịu đựng áp lực cao",
      "Sự hy sinh vì mục tiêu chung hoặc lợi ích dài hạn",
      "Tinh thần trách nhiệm và sự kiên định khi ở một mình",
      "Sự sâu sắc trong việc thấu hiểu hoàn cảnh của người khác"
    ],
    cautions: [
      "Tránh tâm lý tự tội nghiệp bản thân (self-pity) khi phải làm việc đơn độc",
      "Đừng ôm ôm ôm ôm ôm tất cả công việc mà không lên tiếng yêu cầu sự giúp đỡ khi cần",
      "Cần chú ý bảo vệ sức khỏe thể chất khi đang chịu áp lực tinh thần"
    ],
    advice: [
      "Phân chia lại quỹ thời gian trong ngày: dành riêng 1 khoảng thời gian cho bản thân mà không ai có thể can thiệp.",
      "Chấp nhận sự thiếu hụt nguồn lực tạm thời và tập trung làm tốt nhất trong khả năng hiện có.",
      "Nếu công việc quá tải, hãy liệt kê rõ ràng những phần cần hỗ trợ và gửi yêu cầu giúp đỡ cụ thể.",
      "Tránh việc đòi hỏi người khác phải hiểu chính xác nỗi niềm của bạn lúc này.",
      "Giữ sự kiên định với mục tiêu dài hạn dẫu chặng đường hiện tại có đơn độc."
    ],
    immediateActions: [
      "Viết ra 3 việc bạn có thể ủy quyền hoặc nhờ người khác hỗ trợ ngay",
      "Tắt toàn bộ thông báo điện thoại trong 1 giờ để nghỉ ngơi phục hồi",
      "Tự nấu hoặc mua cho mình một bữa ăn tử tế",
      "Hoàn thành phần việc quan trọng nhất mà bạn đã hứa với đối tác"
    ],
    inspirationalQuote: "Vầng trăng dù khuyết một nửa vẫn tỏa sáng giữa đêm thâu; con người khi đứng một mình mới nhận ra sức mạnh thực sự của bản thân."
  },
  {
    id: 5,
    verses: [
      "Sông Tương một dải nông sờ,",
      "Bên trông ngóng mỏi bên chờ ngẩn ngơ."
    ],
    location: "Đoạn Kim Trọng và Thúy Kiều tương tư cách trở",
    context: "Kim Trọng chuyển đến trọ học cạnh nhà Thúy Kiều. Khoảng cách địa lý giữa hai nhà rất gần (nông sờ) nhưng vì lễ nghi mà chưa thể gặp mặt, khiến cả hai cùng rơi vào trạng thái bồn chồn, khắc khoải chờ đợi.",
    symbolism: "'Sông Tương' tượng trưng cho sự ngăn cách. Sự tương phản giữa 'dải nông sờ' (khoảng cách rất ngắn) và 'ngóng mỏi - chờ ngẩn ngơ' thể hiện sự nôn nóng tâm lý làm cho thời gian và khoảng cách như bị kéo dài vô tận.",
    psychState: "Trạng thái tâm lý: Đang quá nôn nóng, bồn chồn chờ đợi một kết quả, một tin tức hoặc sự phản hồi từ người khác.",
    interpretation: "Bạn đang rơi vào trạng thái đứng ngồi không yên vì chờ đợi một quyết định, một kết quả thi cử/phỏng vấn hoặc câu trả lời từ đối phương. Sự sốt ruột khiến bạn liên tục kiểm tra tin nhắn, làm gián đoạn mọi hoạt động khác và tự tạo ra căng thẳng không cần thiết. Câu Kiều này cảnh báo: Sự nôn nóng của bạn không thể đẩy nhanh tiến độ của hoàn cảnh khách quan. Càng 'ngẩn ngơ' chờ đợi, bạn càng lãng phí năng lượng hiện tại. Điều bạn cần làm ngay lúc này là kéo tâm trí về với những công việc thực tế đang nằm trong tầm kiểm soát của mình.",
    strengths: [
      "Khao khát mãnh liệt và sự tập trung cao độ vào mục tiêu",
      "Sự chân thành và tâm huyết với điều đang theo đuổi",
      "Sức bền tinh thần khi hướng về một kết quả cụ thể"
    ],
    cautions: [
      "Tránh sự thụ động, bỏ bê các nhiệm vụ khác chỉ vì mải chờ đợi",
      "Đừng nhắn tin thúc ép hoặc tỏ thái độ gây áp lực cho đối phương",
      "Cần kiểm soát cảm xúc để không đưa ra các hành động bồng bột do nôn nóng"
    ],
    advice: [
      "Đặt điện thoại sang một bên và giao cho mình một công việc có thời hạn hoàn thành rõ ràng trong 2 giờ tới.",
      "Ngừng việc liên tục kiểm tra kết quả; hãy thiết lập 1 khung giờ duy nhất trong ngày để cập nhật thông tin.",
      "Chuyển hóa sự nôn nóng thành hành động chuẩn bị cho các kịch bản có thể xảy ra.",
      "Nếu người khác chưa phản hồi, hãy cho họ không gian thay vì thúc ép.",
      "Tập trung hoàn thiện những công việc cá nhân còn dở dang."
    ],
    immediateActions: [
      "Khóa ứng dụng nhắn tin/email trong 90 phút để tập trung làm việc",
      "Lập kế hoạch dự phòng cho trường hợp kết quả không như ý",
      "Hoàn thành một bài tập hoặc báo cáo đang bị hoãn lại",
      "Đi dạo hoặc vận động thể thao để giải tỏa sự bồn chồn"
    ],
    inspirationalQuote: "Mọi quả ngọt đều cần thời gian để chín; sự nôn nóng chỉ làm đắng chát khoảng thời gian chờ đợi."
  },
  {
    id: 6,
    verses: [
      "Thau rửa sạch làu làu ngọc thốt,",
      "Vẹn tròn như trước chẳng hề nao."
    ],
    location: "Lời Nguyễn Du ngợi ca phẩm giá kiên trung của Thúy Kiều",
    context: "Dù trải qua 15 năm lưu lạc tủi nhục, bị vùi dập bởi những thế lực bất lương, Thúy Kiều vẫn giữ trọn tấm lòng hiếu thảo, sự vị tha và phẩm giá trong sạch. Nguyễn Du khẳng định bản chất tốt đẹp của cô như ngọc quý qua thau rửa càng tỏ tường.",
    symbolism: "'Ngọc thốt' được thau rửa là hình ảnh biểu trưng cho việc gột rửa những oan khuất, tổn thương và hoài nghi để trả lại giá trị nguyên bản. ' chẳng hề nao' thể hiện bản lĩnh nội tại không bị biến chất bởi nghịch cảnh.",
    psychState: "Trạng thái tâm lý: Đang cảm thấy bị tổn thương tự trọng, bị hiểu lầm hoặc vừa trải qua một thất bại làm nảy sinh tâm lý tự hoài nghi bản thân.",
    interpretation: "Có thể bạn vừa gặp phải sự bất công, bị người khác đánh giá sai lệch hoặc trải qua một thất bại khiến bạn nghi ngờ năng lực và giá trị của chính mình. Bạn cảm thấy mình bị 'vấy bẩn' hoặc sứt mẻ tự trọng. Nguyễn Du qua hình ảnh 'ngọc thốt' nhắn gửi một phân tích sâu sắc: Giá trị thực sự của một con người hay một sản phẩm không phụ thuộc vào những lời dèm pha hay sự cố tạm thời bên ngoài. Giống như viên ngọc dù rơi xuống bùn vẫn là ngọc. Điều bạn cần lúc này không phải là đi thanh minh với thế giới, mà là âm thầm 'thau rửa' - làm sạch tâm trí, chắt lọc bài học và tiếp tục sống đúng với nguyên tắc của mình.",
    strengths: [
      "Nội lực tự chữa lành và khả năng phục hồi sau tổn thương",
      "Giữ vững chuẩn mực đạo đức và phẩm giá cá nhân",
      "Sự kiên định, không dễ bị khuất phục bởi dư luận",
      "Trung thực với chính mình"
    ],
    cautions: [
      "Tránh sa vào các cuộc tranh cãi vô bổ để cố chứng minh mình đúng",
      "Đừng để sự tổn thương biến thành thái độ bất cần hoặc hận thù",
      "Cần tách biệt giữa lỗi lầm trong hành động và giá trị con người bạn"
    ],
    advice: [
      "Ngừng ngay việc giải thích hay phân sưa với những người đã có định kiến về bạn.",
      "Tập trung chứng minh năng lực bằng những kết quả công việc thực tế và đo lường được.",
      "Tự viết ra danh sách những giá trị cốt lõi và thành tựu bạn đã thực sự đạt được.",
      "Tháo bỏ những nhãn dán tiêu cực mà người khác cố tình gán cho bạn.",
      "Rút kinh nghiệm từ vấp giáp nhưng tuyệt đối không tự hạ thấp bản thân."
    ],
    immediateActions: [
      "Chặn hoặc ngắt kết nối với 1 nguồn thông tin độc hại/người gieo tiêu cực",
      "Viết ra 3 điểm mạnh cốt lõi nhất của bạn mà không ai có thể phủ nhận",
      "Tập trung hoàn thành 1 sản phẩm/nhiệm vụ với chất lượng cao nhất",
      "Thực hiện một việc tốt ẩn danh để củng cố sự tự tôn nội tại"
    ],
    inspirationalQuote: "Ngọc quý không vì lấm bụi mà mất đi sắc trong; bản lĩnh con người thể hiện ở chỗ sau giông bão vẫn giữ vẹn tròn phẩm giá."
  },
  {
    id: 7,
    verses: [
      "Từ công vai rộng lưng eo,",
      "Hùm thiêng khi đã về reo góc trời."
    ],
    location: "Đoạn Từ Hải xuất hiện xây dựng cơ đồ vùng bá một phương",
    context: "Từ Hải - chí khí anh hùng tự do lẫy lừng. Sự xuất hiện của Từ Hải không chỉ đem lại tự do cho Thúy Kiều mà còn thể hiện tinh thần chủ động nắm bắt vận mệnh, không chịu khuất phục trước bất kỳ sự áp đặt nào.",
    symbolism: "'Vai rộng lưng eo' là hình ảnh thể chất uy nghi, khả năng gánh vác việc lớn. 'Hùm thiêng về reo góc trời' biểu tượng cho sức mạnh bứt phá, tính độc lập và khả năng tạo ra một vùng trời riêng.",
    psychState: "Trạng thái tâm lý: Đang quá phụ thuộc vào sự giúp đỡ của người khác, hoặc ngược lại: đang có khát vọng bứt phá nhưng lại e sợ sự dị nghị của số đông.",
    interpretation: "Bạn có thể đang ở trong một môi trường quá gò bó, hoặc đang cảm thấy chán nản vì phải làm việc dưới sự chỉ đạo thiếu thuyết phục. Bạn có năng lực và ý tưởng riêng nhưng lại e ngại không dám đứng ra làm chủ. Câu Kiều này đặt ra một bài toán bản lĩnh: Nếu muốn có vùng trời riêng ('về reo góc trời'), bạn phải chấp nhận rời khỏi vùng an toàn và dũng cảm gánh vác trách nhiệm ('vai rộng lưng eo'). Đã đến lúc ngừng đóng vai người phụ thuộc để bước lên làm chủ cuộc chơi của chính mình.",
    strengths: [
      "Tầm nhìn rộng lớn, tinh thần độc lập cao",
      "Tố chất lãnh đạo và khả năng đưa ra quyết định lớn",
      "Khí phách dũng cảm, không sợ khác biệt",
      "Khả năng gánh vác gánh nặng cho người khác"
    ],
    cautions: [
      "Tránh sự chủ quan, kiêu ngạo coi thường các yếu tố rủi ro chi tiết",
      "Đừng để sự quyết đoán biến thành hành động độc đoán, thiếu lắng nghe",
      "Cần tính toán kỹ lưỡng hậu cần và nguồn lực trước khi bứt phá"
    ],
    advice: [
      "Hãy đứng ra nhận trách nhiệm chính trong dự án/công việc bạn đang theo đuổi.",
      "Ngừng tìm kiếm sự cho phép hay tán thưởng từ những người không cùng tầm nhìn.",
      "Lập bản kế hoạch hành động dứt khoát với mục tiêu và mốc thời gian rõ ràng.",
      "Bảo vệ và tạo chỗ dựa vững chắc cho những người đồng đội tin tưởng bạn.",
      "Tự tin thể hiện quan điểm cá nhân trong các cuộc thảo luận quan trọng."
    ],
    immediateActions: [
      "Đề xuất một giải pháp dứt khoát cho một vấn đề tồn đọng trong nhóm",
      "Tự mình quyết định 1 việc mà trước đây bạn luôn phải hỏi ý kiến người khác",
      "Lập danh sách 3 nguồn lực bạn cần chủ động tự tích lũy",
      "Tập phong thái nói chuyện dứt khoát, mạch lạc trước gương"
    ],
    inspirationalQuote: "Vùng trời riêng không dành cho người chờ đợi sự ban phát; nó chỉ thuộc về kẻ dũng cảm tự tay gánh vác vận mệnh."
  },
  {
    id: 8,
    verses: [
      "Trời còn để có hôm nay,",
      "Tan sương đầu ngõ vén mây giữa trời."
    ],
    location: "Đoạn Kim Trọng và Thúy Kiều đoàn tụ sau 15 năm gian truân",
    context: "Câu thơ xúc động ở phần kết tác phẩm khi Kim - Kiều tái ngộ. Bao nhiêu u tối, oan khuất và chia cắt kéo dài 15 năm cuối cùng đã khép lại, nhường chỗ cho ánh sáng của sự thật và niềm vui đoàn tụ.",
    symbolism: "'Sương đầu ngõ' và 'mây giữa trời' tượng trưng cho những nghi ngờ, trắc trở, u uất tích tụ lâu ngày. 'Tan sương', 'vén mây' đại diện cho sự làm sáng tỏ, sự hòa giải và ánh sáng rực rỡ của sự thật.",
    psychState: "Trạng thái tâm lý: Đang bị nghi ngờ, chịu đựng khúc mắc kéo dài hoặc chuẩn bị bước vào giai đoạn hòa giải sau mâu thuẫn.",
    interpretation: "Rất có thể bạn vừa trải qua một giai đoạn bị hiểu lầm, công việc bị tắc nghẽn hoặc mối quan hệ rơi vào bế tắc u uất. Cảm giác u ám ('sương mờ, mây phủ') làm bạn mệt mỏi. Nguyễn Du đưa ra một góc nhìn giải tỏa: Những vướng mắc dài hạn đang đến thời điểm tự nhiên để tháo gỡ. Ánh sáng của sự thật và sự thấu hiểu đang hé lộ. Điều quan trọng nhất lúc này là bạn phải sẵn sàng buông bỏ những oán giận cũ để đón nhận sự hòa giải và bước vào một chương mới thanh thản hơn.",
    strengths: [
      "Sự kiên trì chịu đựng qua giai đoạn gian nan nhất",
      "Tâm hồn vị tha, sẵn sàng tháo gỡ mâu thuẫn",
      "Lòng tin vào sự thật và giá trị lâu dài",
      "Khả năng mở lòng đón nhận khởi đầu mới"
    ],
    cautions: [
      "Tránh tâm lý bới móc lại những sai lầm cũ khi đối phương đã muốn hòa giải",
      "Đừng nghi ngờ niềm vui hiện tại chỉ vì thói quen đề phòng quá mức",
      "Cần trân trọng và giữ gìn sự kết nối vừa được hàn gắn"
    ],
    advice: [
      "Chủ động lên tiếng tháo gỡ khúc mắc với thái độ chân thành, không oán trách.",
      "Nếu người khác ngỏ lời hòa giải, hãy rộng lượng đón nhận thay vì cố chấp.",
      "Tập trung vào giải pháp cho tương lai thay vì tranh cãi ai đúng ai sai trong quá khứ.",
      "Bày tỏ lòng biết ơn đối với những người đã ở bên bạn trong lúc khó khăn.",
      "Tận hưởng sự bình yên hiện tại với một tâm thế nhẹ nhàng."
    ],
    immediateActions: [
      "Gửi một tin nhắn chủ động làm hòa hoặc mở lời tháo gỡ khúc mắc",
      "Nói một lời cảm ơn chân thành đến người đã đồng hành cùng bạn",
      "Viết ra 3 điều tích cực nhất bạn rút ra được sau giai đoạn khó khăn",
      "Mở rộng tất cả cửa sổ trong nhà để đón không khí tươi mới"
    ],
    inspirationalQuote: "Sau sương mờ mây u uất, bầu trời sẽ tự vén mây trả lại ánh sáng; lòng người biết tha thứ sẽ tìm thấy bình an."
  },
  {
    id: 9,
    verses: [
      "Cho hay muôn sự tại trời,",
      "Trời sinh ra cũng có thời gian nan."
    ],
    location: "Lời đúc kết triết lý nhân sinh của Nguyễn Du ở phần kết",
    context: "Lời đúc kết của Nguyễn Du khi nhìn lại kiếp đời lưu lạc của Thúy Kiều. Thi nhân chỉ ra rằng thử thách là một phần tất yếu của quy luật tự nhiên, và cách con người tiếp nhận gian nan mới làm nên phẩm giá.",
    symbolism: "'Muôn sự tại trời' không phải sự phó mặc buông xuôi, mà là thái độ nhận thức đúng đắn về quy luật khách quan. 'Thời gian nan' là giai đoạn thử thách cần thiết để tôi luyện nội lực.",
    psychState: "Trạng thái tâm lý: Đang bất an, oán trách hoàn cảnh hoặc cố gắng cưỡng lại một thay đổi ngoài tầm kiểm soát.",
    interpretation: "Bạn có thể đang cảm thấy bất mãn vì mọi chuyện không diễn ra theo đúng kế hoạch của mình, hoặc gặp phải những biến cố khách quan (thay đổi chính sách, biến động thị trường, sự cố cá nhân) khiến bạn kiệt sức vì cố cưỡng lại. Nguyễn Du phân tích rất thẳng thắn: Thử thách và sự đứt gãy là một phần của quy luật vận hành ('Trời sinh ra cũng có thời gian nan'). Càng chống đối những điều bất khả kháng, bạn càng kiệt sức. Lời khuyên ở đây là hãy bình thản chấp nhận thực tại, ngừng đổ lỗi cho hoàn cảnh và tập trung năng lượng vào những gì bạn CÓ THỂ thay đổi ngay lúc này.",
    strengths: [
      "Tâm thế bao dung và khả năng chấp nhận thực tế",
      "Trí tuệ nhìn bao quát quy luật cuộc sống",
      "Sự bình thản trước biến động bên ngoài",
      "Bản lĩnh thích ứng cao"
    ],
    cautions: [
      "Tránh tâm lý phó mặc tiêu cực, coi mọi thứ là do số phận an bài",
      "Đừng lấy lý do 'thời gian nan' để bào chữa cho sự lười biếng hay thiếu chuẩn bị",
      "Cần phân biệt giữa điều không thể đổi và điều có thể cải thiện"
    ],
    advice: [
      "Phân loại ngay các vấn đề hiện tại thành 2 nhóm: Điều kiểm soát được và Điều không thể kiểm soát.",
      "Dừng ngay việc phàn nàn về những điều thuộc nhóm 'Không thể kiểm soát'.",
      "Dành 100% năng lượng để giải quyết dứt điểm các việc thuộc nhóm 'Kiểm soát được'.",
      "Duy trì thói quen sinh hoạt lành mạnh để giữ vững thể lực và tinh thần.",
      "Coi giai đoạn khó khăn này là bài kiểm tra độ bền nội lực của bạn."
    ],
    immediateActions: [
      "Vẽ hai cột trên giấy: 'Kiểm soát được' & 'Không kiểm soát được', gạch bỏ cột 2",
      "Thực hiện ngay 1 hành động cải thiện tình hình trong cột 1",
      "Tập thiền hoặc hít thở sâu 10 phút để lấy lại sự tĩnh tại",
      "Đọc một tài liệu phân tích bài học từ sự thất bại"
    ],
    inspirationalQuote: "Bão tố không sinh ra để đè bẹp cây cối, mà để lọc bỏ những cành mục và giúp rễ cây bám sâu hơn vào lòng đất."
  },
  {
    id: 10,
    verses: [
      "Phong lưu rất mực hồng quần,",
      "Xuân xanh xấp xỉ tới tuần cập kê."
    ],
    location: "Đoạn giới thiệu chị em Thúy Kiều ở đầu tác phẩm",
    context: "Khắc họa vẻ đẹp thanh xuân rực rỡ và nếp sống gia giáo, chỉn chu của chị em Thúy Kiều trong độ tuổi đẹp nhất của cuộc đời.",
    symbolism: "'Hồng quần' biểu trưng cho sự chuẩn mực, văn hóa và nền tảng tốt. 'Xuân xanh', 'cập kê' là biểu tượng của năng lượng khởi đầu dồi dào, sự sẵn sàng bước vào chặng đường mới.",
    psychState: "Trạng thái tâm lý: Đang quá tự tin vào sự thuận lợi hiện tại dẫn đến lơ là, hoặc ngược lại: đang có nền tảng rất tốt nhưng lại thiếu sự tích lũy chiều sâu.",
    interpretation: "Bạn đang ở trong một giai đoạn khá thuận lợi, năng lượng dồi dào và nhận được nhiều sự tán thưởng từ xung quanh. Tuy nhiên, sự thuận lợi này có thể khiến bạn nảy sinh tâm lý chủ quan, chỉ chăm chút cho vẻ bề ngoài hoặc những kết quả ngắn hạn mà quên mất việc rèn luyện nội lực cho những thử thách lớn hơn phía trước. Câu Kiều này nhắc nhở: Thanh xuân hay sự thuận lợi ban đầu là món quà, nhưng nếu không tranh thủ giai đoạn bình yên này để tích lũy tri thức và bản lĩnh thực sự, bạn sẽ rất dễ chới với khi thời thế thay đổi.",
    strengths: [
      "Năng lượng tươi trẻ, sự lạc quan và sức hút cá nhân",
      "Nền tảng học vấn/kỹ năng ban đầu tốt",
      "Phong thái lịch thiệp, dễ tạo thiện cảm",
      "Sự sẵn sàng học hỏi"
    ],
    cautions: [
      "Tránh sự thỏa mãn quá sớm với những thành công nhỏ ban đầu",
      "Đừng chỉ tập trung vào hình thức mà bỏ qua chiều sâu chất lượng",
      "Cần chuẩn bị phương án dự phòng cho các tình huống bất ngờ"
    ],
    advice: [
      "Dành thời gian rèn luyện thêm một kỹ năng chuyên môn sâu thay vì chỉ dừng ở mức 'biết qua'.",
      "Đầu tư nâng cao chất lượng nội dung công việc thay vì chỉ đầu tư cho hình thức trình bày.",
      "Giữ thái độ khiêm tốn và lắng nghe góp ý từ những người đi trước.",
      "Trân trọng điều kiện thuận lợi hiện tại để tạo đà phát triển bền vững.",
      "Xây dựng mạng lưới mối quan hệ dựa trên sự chân thành và tôn trọng."
    ],
    immediateActions: [
      "Đăng ký hoặc bắt đầu học một khóa học nâng cao chuyên môn",
      "Đọc 1 cuốn sách chuyên ngành thay vì lướt mạng xã hội",
      "Rà soát lại kế hoạch tài chính cá nhân cho 6 tháng tới",
      "Chủ động xin góp ý thẳng thắn từ một người thầy/người anh đi trước"
    ],
    inspirationalQuote: "Vẻ đẹp rực rỡ ban đầu là bệ phóng; tri thức và bản lĩnh tích lũy mới là thứ giữ cho ta bay xa."
  }
];

// Thuật toán chọn quẻ ngẫu nhiên không lặp lại (Anti-repetition memory)
class KieuOracleEngine {
  constructor(database) {
    this.db = database;
    this.drawnHistory = this.loadHistory();
  }

  loadHistory() {
    try {
      const saved = localStorage.getItem('boi_kieu_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  saveHistory() {
    try {
      localStorage.setItem('boi_kieu_history', JSON.stringify(this.drawnHistory));
    } catch (e) {
      console.warn('Cannot save history to localStorage', e);
    }
  }

  drawCard() {
    // Nếu đã rút hết toàn bộ bộ quẻ, reset lại lịch sử ngoại trừ quẻ gần nhất
    if (this.drawnHistory.length >= this.db.length) {
      const lastDrawn = this.drawnHistory[this.drawnHistory.length - 1];
      this.drawnHistory = lastDrawn ? [lastDrawn] : [];
    }

    // Lọc ra các quẻ chưa rút gần đây
    const availableCards = this.db.filter(card => !this.drawnHistory.includes(card.id));

    // Chọn ngẫu nhiên một quẻ từ danh sách hợp lệ
    const randomIndex = Math.floor(Math.random() * availableCards.length);
    const selectedCard = availableCards[randomIndex];

    // Cập nhật lịch sử
    this.drawnHistory.push(selectedCard.id);
    this.saveHistory();

    return selectedCard;
  }
}
