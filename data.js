// Từ điển: chữ Hán | pinyin | Hán Việt | nghĩa tiếng Việt | cấp HSK
const RAW = `
爱|ài|ÁI|yêu, thích|1
八|bā|BÁT|số tám|1
爸爸|bàba|BẢ BẢ|bố, ba|1
杯子|bēizi|BÔI TỬ|cái cốc, cái ly|1
北京|Běijīng|BẮC KINH|Bắc Kinh|1
本|běn|BẢN|quyển (lượng từ cho sách); vốn, gốc|1
不|bù|BẤT|không|1
不客气|bú kèqi|BẤT KHÁCH KHÍ|đừng khách sáo, không có gì|1
菜|cài|THÁI|món ăn; rau|1
茶|chá|TRÀ|trà|1
吃|chī|NGẬT|ăn|1
出租车|chūzūchē|XUẤT TÔ XA|xe taxi|1
打电话|dǎ diànhuà|ĐẢ ĐIỆN THOẠI|gọi điện thoại|1
大|dà|ĐẠI|to, lớn|1
的|de|ĐÍCH|(trợ từ) của|1
点|diǎn|ĐIỂM|giờ; điểm; một chút|1
电脑|diànnǎo|ĐIỆN NÃO|máy tính|1
电视|diànshì|ĐIỆN THỊ|tivi|1
电影|diànyǐng|ĐIỆN ẢNH|phim, điện ảnh|1
东西|dōngxi|ĐÔNG TÂY|đồ vật, đồ đạc|1
都|dōu|ĐÔ|đều, tất cả|1
读|dú|ĐỘC|đọc|1
对不起|duìbuqǐ|ĐỐI BẤT KHỞI|xin lỗi|1
多|duō|ĐA|nhiều|1
多少|duōshao|ĐA THIỂU|bao nhiêu|1
儿子|érzi|NHI TỬ|con trai|1
二|èr|NHỊ|số hai|1
饭店|fàndiàn|PHẠN ĐIẾM|nhà hàng; khách sạn|1
飞机|fēijī|PHI CƠ|máy bay|1
分钟|fēnzhōng|PHÂN CHUNG|phút|1
高兴|gāoxìng|CAO HỨNG|vui vẻ, vui mừng|1
个|gè|CÁ|cái, chiếc (lượng từ chung)|1
工作|gōngzuò|CÔNG TÁC|công việc; làm việc|1
狗|gǒu|CẨU|con chó|1
汉语|Hànyǔ|HÁN NGỮ|tiếng Hán, tiếng Trung|1
好|hǎo|HẢO|tốt, hay, đẹp|1
喝|hē|HÁT|uống|1
和|hé|HÒA|và, với|1
很|hěn|NGẬN|rất|1
后面|hòumiàn|HẬU DIỆN|phía sau|1
回|huí|HỒI|quay về, trở lại|1
会|huì|HỘI|biết, có thể; sẽ|1
火车站|huǒchēzhàn|HỎA XA TRẠM|ga tàu hỏa|1
几|jǐ|KỶ|mấy|1
家|jiā|GIA|nhà, gia đình|1
叫|jiào|KHIẾU|gọi, tên là|1
今天|jīntiān|KIM THIÊN|hôm nay|1
九|jiǔ|CỬU|số chín|1
开|kāi|KHAI|mở; lái (xe)|1
看|kàn|KHÁN|nhìn, xem|1
看见|kànjiàn|KHÁN KIẾN|nhìn thấy|1
块|kuài|KHỐI|đồng (tiền); miếng|1
来|lái|LAI|đến, tới|1
老师|lǎoshī|LÃO SƯ|giáo viên, thầy cô|1
了|le|LIỄU|(trợ từ) đã, rồi|1
冷|lěng|LÃNH|lạnh|1
里|lǐ|LÝ|bên trong|1
零|líng|LINH|số không|1
六|liù|LỤC|số sáu|1
妈妈|māma|MA MA|mẹ|1
吗|ma|MA|(trợ từ nghi vấn) không?|1
买|mǎi|MÃI|mua|1
猫|māo|MIÊU|con mèo|1
没|méi|MỘT|không (có), chưa|1
没关系|méi guānxi|MỘT QUAN HỆ|không sao, không có gì|1
米饭|mǐfàn|MỄ PHẠN|cơm|1
明天|míngtiān|MINH THIÊN|ngày mai|1
名字|míngzi|DANH TỰ|tên|1
哪|nǎ|NA|nào|1
哪儿|nǎr|NA NHI|ở đâu|1
那|nà|NA|kia, đó|1
呢|ne|NI|(trợ từ) thì sao, còn ... thì sao|1
能|néng|NĂNG|có thể|1
你|nǐ|NỄ|bạn, anh, chị (ngôi thứ hai)|1
年|nián|NIÊN|năm|1
女儿|nǚ'ér|NỮ NHI|con gái|1
朋友|péngyou|BẰNG HỮU|bạn bè|1
漂亮|piàoliang|PHIÊU LƯỢNG|xinh đẹp|1
苹果|píngguǒ|BÌNH QUẢ|quả táo|1
七|qī|THẤT|số bảy|1
前面|qiánmiàn|TIỀN DIỆN|phía trước|1
钱|qián|TIỀN|tiền|1
请|qǐng|THỈNH|mời; xin vui lòng|1
去|qù|KHỨ|đi|1
热|rè|NHIỆT|nóng|1
人|rén|NHÂN|người|1
认识|rènshi|NHẬN THỨC|quen biết, nhận ra|1
日|rì|NHẬT|ngày; mặt trời|1
三|sān|TAM|số ba|1
商店|shāngdiàn|THƯƠNG ĐIẾM|cửa hàng|1
上|shàng|THƯỢNG|trên; lên|1
上午|shàngwǔ|THƯỢNG NGỌ|buổi sáng|1
少|shǎo|THIỂU|ít|1
谁|shéi|THÙY|ai|1
什么|shénme|THẬP MA|cái gì|1
十|shí|THẬP|số mười|1
时候|shíhou|THỜI HẬU|lúc, khi|1
是|shì|THỊ|là|1
书|shū|THƯ|sách|1
水|shuǐ|THỦY|nước|1
水果|shuǐguǒ|THỦY QUẢ|hoa quả, trái cây|1
睡觉|shuìjiào|THỤY GIÁC|ngủ|1
说|shuō|THUYẾT|nói|1
四|sì|TỨ|số bốn|1
岁|suì|TUẾ|tuổi|1
他|tā|THA|anh ấy, ông ấy|1
她|tā|THA|cô ấy, bà ấy|1
太|tài|THÁI|quá, lắm|1
天气|tiānqì|THIÊN KHÍ|thời tiết|1
听|tīng|THÍNH|nghe|1
同学|tóngxué|ĐỒNG HỌC|bạn học|1
喂|wèi|UY|a lô (khi nghe điện thoại)|1
我|wǒ|NGÃ|tôi|1
我们|wǒmen|NGÃ MÔN|chúng tôi, chúng ta|1
五|wǔ|NGŨ|số năm|1
喜欢|xǐhuan|HỈ HOAN|thích|1
下|xià|HẠ|dưới; xuống|1
下午|xiàwǔ|HẠ NGỌ|buổi chiều|1
下雨|xiàyǔ|HẠ VŨ|trời mưa|1
先生|xiānsheng|TIÊN SINH|ông, ngài; chồng|1
现在|xiànzài|HIỆN TẠI|bây giờ, hiện tại|1
想|xiǎng|TƯỞNG|muốn; nhớ; nghĩ|1
小|xiǎo|TIỂU|nhỏ, bé|1
小姐|xiǎojiě|TIỂU THƯ|cô, tiểu thư|1
些|xiē|TA|một vài, một số|1
写|xiě|TẢ|viết|1
谢谢|xièxie|TẠ TẠ|cảm ơn|1
星期|xīngqī|TINH KỲ|tuần; thứ (trong tuần)|1
学生|xuésheng|HỌC SINH|học sinh|1
学习|xuéxí|HỌC TẬP|học tập|1
学校|xuéxiào|HỌC HIỆU|trường học|1
一|yī|NHẤT|số một|1
衣服|yīfu|Y PHỤC|quần áo|1
医生|yīshēng|Y SINH|bác sĩ|1
医院|yīyuàn|Y VIỆN|bệnh viện|1
椅子|yǐzi|Ỷ TỬ|cái ghế|1
有|yǒu|HỮU|có|1
月|yuè|NGUYỆT|tháng; mặt trăng|1
在|zài|TẠI|ở, tại; đang|1
再见|zàijiàn|TÁI KIẾN|tạm biệt|1
怎么|zěnme|CHẨM MA|thế nào, sao|1
怎么样|zěnmeyàng|CHẨM MA DẠNG|như thế nào|1
这|zhè|GIÁ|đây, này|1
中国|Zhōngguó|TRUNG QUỐC|Trung Quốc|1
中午|zhōngwǔ|TRUNG NGỌ|buổi trưa|1
住|zhù|TRÚ|ở, sống|1
桌子|zhuōzi|TRÁC TỬ|cái bàn|1
字|zì|TỰ|chữ|1
昨天|zuótiān|TẠC THIÊN|hôm qua|1
坐|zuò|TỌA|ngồi; đi (xe)|1
做|zuò|TỐ|làm|1
吧|ba|BA|(trợ từ) nhé, đi|2
白|bái|BẠCH|màu trắng|2
百|bǎi|BÁCH|trăm|2
帮助|bāngzhù|BANG TRỢ|giúp đỡ|2
报纸|bàozhǐ|BÁO CHỈ|báo, tờ báo|2
比|bǐ|TỶ|so với, hơn|2
别|bié|BIỆT|đừng|2
长|cháng|TRƯỜNG|dài; (đọc zhǎng) lớn lên, mọc|2
唱歌|chàng gē|XƯỚNG CA|hát|2
出|chū|XUẤT|ra|2
穿|chuān|XUYÊN|mặc, đi (giày)|2
次|cì|THỨ|lần|2
从|cóng|TÙNG|từ|2
错|cuò|THÁC|sai|2
打篮球|dǎ lánqiú|ĐẢ LAM CẦU|chơi bóng rổ|2
大家|dàjiā|ĐẠI GIA|mọi người|2
到|dào|ĐÁO|đến|2
得|de|ĐẮC|(trợ từ bổ ngữ)|2
等|děng|ĐẲNG|đợi, chờ|2
弟弟|dìdi|ĐỆ ĐỆ|em trai|2
第一|dì yī|ĐỆ NHẤT|thứ nhất|2
懂|dǒng|ĐỔNG|hiểu|2
对|duì|ĐỐI|đúng; đối với|2
房间|fángjiān|PHÒNG GIAN|căn phòng|2
非常|fēicháng|PHI THƯỜNG|vô cùng, rất|2
服务员|fúwùyuán|PHỤC VỤ VIÊN|nhân viên phục vụ|2
高|gāo|CAO|cao|2
告诉|gàosu|CÁO TỐ|nói cho biết|2
哥哥|gēge|CA CA|anh trai|2
给|gěi|CẤP|cho, đưa|2
公共汽车|gōnggòng qìchē|CÔNG CỘNG KHÍ XA|xe buýt|2
公司|gōngsī|CÔNG TY|công ty|2
贵|guì|QUÝ|đắt; quý|2
过|guo|QUÁ|(trợ từ) đã từng|2
还|hái|HOÀN|vẫn, còn|2
孩子|háizi|HÀI TỬ|đứa trẻ, con|2
好吃|hǎochī|HẢO NGẬT|ngon|2
黑|hēi|HẮC|màu đen|2
红|hóng|HỒNG|màu đỏ|2
欢迎|huānyíng|HOAN NGHÊNH|chào mừng, hoan nghênh|2
回答|huídá|HỒI ĐÁP|trả lời|2
机场|jīchǎng|CƠ TRƯỜNG|sân bay|2
鸡蛋|jīdàn|KÊ ĐẢN|trứng gà|2
件|jiàn|KIỆN|chiếc (lượng từ cho áo, sự việc)|2
教室|jiàoshì|GIÁO THẤT|phòng học|2
姐姐|jiějie|THƯ THƯ|chị gái|2
介绍|jièshào|GIỚI THIỆU|giới thiệu|2
进|jìn|TIẾN|vào|2
近|jìn|CẬN|gần|2
就|jiù|TỰU|thì, liền, ngay|2
觉得|juéde|GIÁC ĐẮC|cảm thấy|2
咖啡|kāfēi|CA PHÊ|cà phê|2
开始|kāishǐ|KHAI THỦY|bắt đầu|2
考试|kǎoshì|KHẢO THÍ|thi, kỳ thi|2
可能|kěnéng|KHẢ NĂNG|có thể, có lẽ|2
可以|kěyǐ|KHẢ DĨ|có thể, được|2
课|kè|KHÓA|bài học, tiết học|2
快|kuài|KHOÁI|nhanh|2
快乐|kuàilè|KHOÁI LẠC|vui vẻ, hạnh phúc|2
累|lèi|LUY|mệt|2
离|lí|LY|cách (khoảng cách)|2
两|liǎng|LƯỠNG|hai (dùng với lượng từ)|2
路|lù|LỘ|đường|2
旅游|lǚyóu|LỮ DU|du lịch|2
卖|mài|MẠI|bán|2
慢|màn|MẠN|chậm|2
忙|máng|MANG|bận|2
每|měi|MỖI|mỗi|2
妹妹|mèimei|MUỘI MUỘI|em gái|2
门|mén|MÔN|cửa|2
男人|nánrén|NAM NHÂN|đàn ông|2
女人|nǚrén|NỮ NHÂN|phụ nữ|2
旁边|pángbiān|BÀNG BIÊN|bên cạnh|2
跑步|pǎobù|BÀO BỘ|chạy bộ|2
便宜|piányi|TIỆN NGHI|rẻ|2
票|piào|PHIẾU|vé|2
妻子|qīzi|THÊ TỬ|vợ|2
起床|qǐchuáng|KHỞI SÀNG|thức dậy, ngủ dậy|2
千|qiān|THIÊN|nghìn|2
晴|qíng|TÌNH|trời nắng, quang đãng|2
去年|qùnián|KHỨ NIÊN|năm ngoái|2
让|ràng|NHƯỢNG|để, bảo, nhường|2
上班|shàngbān|THƯỢNG BAN|đi làm|2
身体|shēntǐ|THÂN THỂ|cơ thể, sức khỏe|2
生病|shēngbìng|SINH BỆNH|bị ốm|2
生日|shēngrì|SINH NHẬT|sinh nhật|2
时间|shíjiān|THỜI GIAN|thời gian|2
事情|shìqing|SỰ TÌNH|sự việc, chuyện|2
手表|shǒubiǎo|THỦ BIỂU|đồng hồ đeo tay|2
手机|shǒujī|THỦ CƠ|điện thoại di động|2
送|sòng|TỐNG|tặng; tiễn; đưa|2
虽然|suīrán|TUY NHIÊN|tuy rằng|2
但是|dànshì|ĐÃN THỊ|nhưng|2
所以|suǒyǐ|SỞ DĨ|cho nên, vì vậy|2
因为|yīnwèi|NHÂN VỊ|bởi vì|2
它|tā|THA|nó|2
踢足球|tī zúqiú|THÍCH TÚC CẦU|đá bóng|2
题|tí|ĐỀ|câu hỏi, đề bài|2
跳舞|tiàowǔ|KHIÊU VŨ|nhảy múa|2
外|wài|NGOẠI|bên ngoài|2
完|wán|HOÀN|xong, hết|2
玩|wán|NGOẠN|chơi|2
晚上|wǎnshang|VÃN THƯỢNG|buổi tối|2
为什么|wèi shénme|VỊ THẬP MA|tại sao|2
问|wèn|VẤN|hỏi|2
问题|wèntí|VẤN ĐỀ|vấn đề, câu hỏi|2
西瓜|xīguā|TÂY QUA|dưa hấu|2
希望|xīwàng|HY VỌNG|hy vọng|2
洗|xǐ|TẨY|rửa, giặt|2
笑|xiào|TIẾU|cười|2
新|xīn|TÂN|mới|2
姓|xìng|TÍNH|họ (tên họ)|2
休息|xiūxi|HƯU TỨC|nghỉ ngơi|2
雪|xuě|TUYẾT|tuyết|2
颜色|yánsè|NHAN SẮC|màu sắc|2
眼睛|yǎnjing|NHÃN TINH|mắt|2
羊肉|yángròu|DƯƠNG NHỤC|thịt cừu|2
药|yào|DƯỢC|thuốc|2
要|yào|YẾU|muốn; cần; sắp|2
也|yě|DÃ|cũng|2
已经|yǐjīng|DĨ KINH|đã|2
一起|yìqǐ|NHẤT KHỞI|cùng nhau|2
意思|yìsi|Ý TƯ|ý nghĩa; ý tứ|2
阴|yīn|ÂM|trời âm u|2
游泳|yóuyǒng|DU VỊNH|bơi|2
右边|yòubian|HỮU BIÊN|bên phải|2
左边|zuǒbian|TẢ BIÊN|bên trái|2
鱼|yú|NGƯ|cá|2
远|yuǎn|VIỄN|xa|2
运动|yùndòng|VẬN ĐỘNG|vận động, thể thao|2
再|zài|TÁI|lại, nữa|2
早上|zǎoshang|TẢO THƯỢNG|buổi sáng sớm|2
丈夫|zhàngfu|TRƯỢNG PHU|chồng|2
找|zhǎo|TRẢO|tìm; trả lại (tiền thừa)|2
着|zhe|TRỨ|(trợ từ) đang, ... (trạng thái)|2
真|zhēn|CHÂN|thật, thực sự|2
正在|zhèngzài|CHÍNH TẠI|đang|2
知道|zhīdào|TRI ĐẠO|biết|2
准备|zhǔnbèi|CHUẨN BỊ|chuẩn bị|2
走|zǒu|TẨU|đi bộ; rời đi|2
最|zuì|TỐI|nhất|2
作业|zuòyè|TÁC NGHIỆP|bài tập|2
阿姨|āyí|A DI|cô, dì; người giúp việc|3
矮|ǎi|ẢI|thấp, lùn|3
爱好|àihào|ÁI HẢO|sở thích|3
安静|ānjìng|AN TĨNH|yên tĩnh|3
搬|bān|BAN|chuyển, dọn|3
办法|bànfǎ|BIỆN PHÁP|cách, biện pháp|3
办公室|bàngōngshì|BIỆN CÔNG THẤT|văn phòng|3
帮忙|bāngmáng|BANG MANG|giúp đỡ|3
包|bāo|BAO|cái túi; gói|3
饱|bǎo|BÃO|no|3
北方|běifāng|BẮC PHƯƠNG|phương bắc|3
被|bèi|BỊ|bị, được (câu bị động)|3
鼻子|bízi|TỊ TỬ|cái mũi|3
比较|bǐjiào|TỶ GIÁC|tương đối, khá; so sánh|3
比赛|bǐsài|TỶ TÁI|cuộc thi đấu|3
必须|bìxū|TẤT TU|bắt buộc, phải|3
变化|biànhuà|BIẾN HÓA|thay đổi, biến đổi|3
别人|biérén|BIỆT NHÂN|người khác|3
冰箱|bīngxiāng|BĂNG TƯƠNG|tủ lạnh|3
不但|búdàn|BẤT ĐÃN|không những|3
菜单|càidān|THÁI ĐƠN|thực đơn|3
参加|cānjiā|THAM GIA|tham gia|3
草|cǎo|THẢO|cỏ|3
层|céng|TẦNG|tầng|3
差|chà|SAI|kém, thiếu|3
超市|chāoshì|SIÊU THỊ|siêu thị|3
衬衫|chènshān|SẤN SAM|áo sơ mi|3
成绩|chéngjì|THÀNH TÍCH|thành tích, điểm số|3
城市|chéngshì|THÀNH THỊ|thành phố|3
迟到|chídào|TRÌ ĐÁO|đến muộn|3
除了|chúle|TRỪ LIỄU|ngoài ra, trừ|3
船|chuán|THUYỀN|thuyền, tàu|3
春|chūn|XUÂN|mùa xuân|3
词典|cídiǎn|TỪ ĐIỂN|từ điển|3
聪明|cōngming|THÔNG MINH|thông minh|3
打扫|dǎsǎo|ĐẢ TẢO|quét dọn|3
打算|dǎsuan|ĐẢ TOÁN|dự định|3
带|dài|ĐỚI|mang theo, dẫn|3
担心|dānxīn|ĐẢM TÂM|lo lắng|3
蛋糕|dàngāo|ĐẢN CAO|bánh ngọt, bánh kem|3
当然|dāngrán|ĐƯƠNG NHIÊN|đương nhiên|3
地|de|ĐỊA|(trợ từ trạng ngữ)|3
灯|dēng|ĐĂNG|đèn|3
地方|dìfang|ĐỊA PHƯƠNG|nơi, chỗ|3
地铁|dìtiě|ĐỊA THIẾT|tàu điện ngầm|3
地图|dìtú|ĐỊA ĐỒ|bản đồ|3
电梯|diàntī|ĐIỆN THÊ|thang máy|3
电子邮件|diànzǐ yóujiàn|ĐIỆN TỬ BƯU KIỆN|email, thư điện tử|3
东|dōng|ĐÔNG|phía đông|3
冬|dōng|ĐÔNG|mùa đông|3
动物|dòngwù|ĐỘNG VẬT|động vật|3
短|duǎn|ĐOẢN|ngắn|3
锻炼|duànliàn|ĐOÀN LUYỆN|rèn luyện, tập thể dục|3
饿|è|NGẠ|đói|3
耳朵|ěrduo|NHĨ ĐÓA|tai|3
发烧|fāshāo|PHÁT THIÊU|sốt|3
发现|fāxiàn|PHÁT HIỆN|phát hiện|3
方便|fāngbiàn|PHƯƠNG TIỆN|thuận tiện|3
放心|fàngxīn|PHÓNG TÂM|yên tâm|3
分|fēn|PHÂN|phân chia; điểm; phút|3
复习|fùxí|PHỤC TẬP|ôn tập|3
附近|fùjìn|PHỤ CẬN|gần đây, lân cận|3
干净|gānjìng|CAN TỊNH|sạch sẽ|3
感冒|gǎnmào|CẢM MẠO|cảm cúm|3
感兴趣|gǎn xìngqù|CẢM HỨNG THÚ|có hứng thú|3
刚才|gāngcái|CƯƠNG TÀI|vừa nãy|3
个子|gèzi|CÁ TỬ|vóc dáng, chiều cao|3
根据|gēnjù|CĂN CỨ|căn cứ vào|3
跟|gēn|CÂN|với, cùng; theo|3
更|gèng|CÁNH|càng, hơn|3
公园|gōngyuán|CÔNG VIÊN|công viên|3
故事|gùshi|CỐ SỰ|câu chuyện|3
关心|guānxīn|QUAN TÂM|quan tâm|3
关于|guānyú|QUAN VU|về, liên quan đến|3
国家|guójiā|QUỐC GIA|đất nước, quốc gia|3
过去|guòqù|QUÁ KHỨ|quá khứ; đi qua|3
还是|háishi|HOÀN THỊ|hay là; vẫn|3
害怕|hàipà|HẠI PHẠ|sợ hãi|3
河|hé|HÀ|sông|3
黑板|hēibǎn|HẮC BẢN|bảng đen|3
护照|hùzhào|HỘ CHIẾU|hộ chiếu|3
花|huā|HOA|hoa; tiêu (tiền)|3
画|huà|HỌA|vẽ; bức tranh|3
坏|huài|HOẠI|hỏng, xấu|3
环境|huánjìng|HOÀN CẢNH|môi trường|3
换|huàn|HOÁN|đổi, thay|3
会议|huìyì|HỘI NGHỊ|cuộc họp|3
或者|huòzhě|HOẶC GIẢ|hoặc là|3
几乎|jīhū|KỶ HỒ|hầu như|3
机会|jīhuì|CƠ HỘI|cơ hội|3
极|jí|CỰC|cực kỳ|3
记得|jìde|KÝ ĐẮC|nhớ|3
季节|jìjié|QUÝ TIẾT|mùa|3
检查|jiǎnchá|KIỂM TRA|kiểm tra|3
简单|jiǎndān|GIẢN ĐƠN|đơn giản|3
健康|jiànkāng|KIỆN KHANG|khỏe mạnh, sức khỏe|3
见面|jiànmiàn|KIẾN DIỆN|gặp mặt|3
讲|jiǎng|GIẢNG|nói, giảng|3
教|jiāo|GIÁO|dạy|3
脚|jiǎo|CƯỚC|chân, bàn chân|3
接|jiē|TIẾP|đón; nhận|3
街道|jiēdào|NHAI ĐẠO|đường phố|3
结婚|jiéhūn|KẾT HÔN|kết hôn|3
结束|jiéshù|KẾT THÚC|kết thúc|3
节日|jiérì|TIẾT NHẬT|ngày lễ|3
解决|jiějué|GIẢI QUYẾT|giải quyết|3
借|jiè|TÁ|mượn, cho mượn|3
经常|jīngcháng|KINH THƯỜNG|thường xuyên|3
经过|jīngguò|KINH QUÁ|đi qua; trải qua|3
经理|jīnglǐ|KINH LÝ|giám đốc, quản lý|3
旧|jiù|CỰU|cũ|3
决定|juédìng|QUYẾT ĐỊNH|quyết định|3
可爱|kě'ài|KHẢ ÁI|đáng yêu|3
渴|kě|KHÁT|khát|3
空调|kōngtiáo|KHÔNG ĐIỀU|điều hòa|3
哭|kū|KHỐC|khóc|3
裤子|kùzi|KHỐ TỬ|quần|3
筷子|kuàizi|KHOÁI TỬ|đũa|3
蓝|lán|LAM|màu xanh lam|3
老|lǎo|LÃO|già, cũ|3
离开|líkāi|LY KHAI|rời khỏi|3
礼物|lǐwù|LỄ VẬT|quà tặng|3
历史|lìshǐ|LỊCH SỬ|lịch sử|3
脸|liǎn|KIỂM|mặt, khuôn mặt|3
练习|liànxí|LUYỆN TẬP|luyện tập|3
辆|liàng|LƯỢNG|chiếc (lượng từ cho xe)|3
了解|liǎojiě|LIỄU GIẢI|hiểu, tìm hiểu|3
邻居|línjū|LÂN CƯ|hàng xóm|3
楼|lóu|LÂU|tòa nhà, tầng lầu|3
绿|lǜ|LỤC|màu xanh lá|3
马|mǎ|MÃ|con ngựa|3
马上|mǎshàng|MÃ THƯỢNG|ngay lập tức|3
满意|mǎnyì|MÃN Ý|hài lòng|3
帽子|màozi|MẠO TỬ|cái mũ|3
米|mǐ|MỄ|mét; gạo|3
面包|miànbāo|DIỆN BAO|bánh mì|3
面条|miàntiáo|DIỆN ĐIỀU|mì sợi|3
明白|míngbai|MINH BẠCH|hiểu, rõ ràng|3
拿|ná|NÃ|cầm, lấy|3
奶奶|nǎinai|NÃI NÃI|bà nội|3
南|nán|NAM|phía nam|3
难|nán|NAN|khó|3
难过|nánguò|NAN QUÁ|buồn|3
年级|niánjí|NIÊN CẤP|lớp, khối lớp|3
年轻|niánqīng|NIÊN KHINH|trẻ, trẻ tuổi|3
鸟|niǎo|ĐIỂU|con chim|3
努力|nǔlì|NỖ LỰC|cố gắng, nỗ lực|3
爬山|páshān|BA SƠN|leo núi|3
盘子|pánzi|BÀN TỬ|cái đĩa|3
胖|pàng|BÀNG|béo, mập|3
啤酒|píjiǔ|BI TỬU|bia|3
葡萄|pútao|BỒ ĐÀO|nho|3
普通话|pǔtōnghuà|PHỔ THÔNG THOẠI|tiếng phổ thông|3
其实|qíshí|KỲ THỰC|thật ra|3
其他|qítā|KỲ THA|khác, cái khác|3
奇怪|qíguài|KỲ QUÁI|kỳ lạ|3
骑|qí|KỴ|cưỡi, đi (xe đạp, xe máy)|3
起飞|qǐfēi|KHỞI PHI|cất cánh|3
清楚|qīngchu|THANH SỞ|rõ ràng|3
秋|qiū|THU|mùa thu|3
裙子|qúnzi|QUẦN TỬ|váy|3
然后|ránhòu|NHIÊN HẬU|sau đó|3
认为|rènwéi|NHẬN VI|cho rằng|3
认真|rènzhēn|NHẬN CHÂN|nghiêm túc, chăm chỉ|3
容易|róngyì|DUNG DỊ|dễ dàng|3
如果|rúguǒ|NHƯ QUẢ|nếu|3
伞|sǎn|TẢN|cái ô, dù|3
上网|shàngwǎng|THƯỢNG VÕNG|lên mạng|3
生气|shēngqì|SINH KHÍ|tức giận|3
声音|shēngyīn|THANH ÂM|âm thanh, giọng|3
世界|shìjiè|THẾ GIỚI|thế giới|3
试|shì|THÍ|thử|3
瘦|shòu|SẤU|gầy|3
叔叔|shūshu|THÚC THÚC|chú|3
舒服|shūfu|THƯ PHỤC|dễ chịu, thoải mái|3
树|shù|THỤ|cây|3
数学|shùxué|SỐ HỌC|toán học|3
刷牙|shuāyá|LOÁT NHA|đánh răng|3
双|shuāng|SONG|đôi (lượng từ)|3
水平|shuǐpíng|THỦY BÌNH|trình độ|3
司机|sījī|TƯ CƠ|tài xế|3
太阳|tàiyáng|THÁI DƯƠNG|mặt trời|3
特别|tèbié|ĐẶC BIỆT|đặc biệt|3
疼|téng|ĐÔNG|đau|3
提高|tígāo|ĐỀ CAO|nâng cao|3
体育|tǐyù|THỂ DỤC|thể dục, thể thao|3
甜|tián|ĐIỀM|ngọt|3
条|tiáo|ĐIỀU|(lượng từ cho vật dài)|3
同事|tóngshì|ĐỒNG SỰ|đồng nghiệp|3
同意|tóngyì|ĐỒNG Ý|đồng ý|3
头发|tóufa|ĐẦU PHÁT|tóc|3
突然|tūrán|ĐỘT NHIÊN|đột nhiên|3
图书馆|túshūguǎn|ĐỒ THƯ QUÁN|thư viện|3
腿|tuǐ|THỐI|chân (cẳng chân)|3
完成|wánchéng|HOÀN THÀNH|hoàn thành|3
碗|wǎn|OẢN|cái bát|3
万|wàn|VẠN|vạn, mười nghìn|3
忘记|wàngjì|VONG KÝ|quên|3
为|wèi|VỊ|vì, cho|3
为了|wèile|VỊ LIỄU|để, vì|3
位|wèi|VỊ|vị (lượng từ cho người, lịch sự)|3
文化|wénhuà|VĂN HÓA|văn hóa|3
西|xī|TÂY|phía tây|3
习惯|xíguàn|TẬP QUÁN|thói quen|3
洗手间|xǐshǒujiān|TẨY THỦ GIAN|nhà vệ sinh|3
洗澡|xǐzǎo|TẨY TẢO|tắm|3
夏|xià|HẠ|mùa hè|3
先|xiān|TIÊN|trước|3
相信|xiāngxìn|TƯƠNG TÍN|tin tưởng|3
香蕉|xiāngjiāo|HƯƠNG TIÊU|quả chuối|3
像|xiàng|TƯỢNG|giống như|3
小心|xiǎoxīn|TIỂU TÂM|cẩn thận|3
校长|xiàozhǎng|HIỆU TRƯỞNG|hiệu trưởng|3
鞋|xié|HÀI|giày|3
新闻|xīnwén|TÂN VĂN|tin tức|3
新鲜|xīnxiān|TÂN TIÊN|tươi, mới|3
行李箱|xínglixiāng|HÀNH LÝ TƯƠNG|vali|3
熊猫|xióngmāo|HÙNG MIÊU|gấu trúc|3
需要|xūyào|NHU YẾU|cần|3
选择|xuǎnzé|TUYỂN TRẠCH|lựa chọn|3
要求|yāoqiú|YẾU CẦU|yêu cầu|3
爷爷|yéye|GIA GIA|ông nội|3
一般|yìbān|NHẤT BAN|thông thường|3
一定|yídìng|NHẤT ĐỊNH|nhất định|3
一共|yígòng|NHẤT CỘNG|tổng cộng|3
一样|yíyàng|NHẤT DẠNG|giống nhau|3
以后|yǐhòu|DĨ HẬU|sau này|3
以前|yǐqián|DĨ TIỀN|trước đây|3
音乐|yīnyuè|ÂM NHẠC|âm nhạc|3
银行|yínháng|NGÂN HÀNG|ngân hàng|3
应该|yīnggāi|ỨNG CAI|nên, cần phải|3
影响|yǐngxiǎng|ẢNH HƯỞNG|ảnh hưởng|3
用|yòng|DỤNG|dùng, sử dụng|3
游戏|yóuxì|DU HÝ|trò chơi|3
有名|yǒumíng|HỮU DANH|nổi tiếng|3
又|yòu|HỰU|lại|3
遇到|yùdào|NGỘ ĐÁO|gặp phải|3
愿意|yuànyì|NGUYỆN Ý|bằng lòng, muốn|3
月亮|yuèliang|NGUYỆT LƯỢNG|mặt trăng|3
越|yuè|VIỆT|càng|3
站|zhàn|TRẠM|đứng; trạm, bến|3
张|zhāng|TRƯƠNG|tờ, tấm (lượng từ)|3
着急|zháojí|TRƯỚC CẤP|sốt ruột, lo lắng|3
照顾|zhàogù|CHIẾU CỐ|chăm sóc|3
照片|zhàopiàn|CHIẾU PHIẾN|bức ảnh|3
照相机|zhàoxiàngjī|CHIẾU TƯỚNG CƠ|máy ảnh|3
只|zhǐ|CHỈ|chỉ|3
中间|zhōngjiān|TRUNG GIAN|ở giữa|3
终于|zhōngyú|CHUNG VU|cuối cùng|3
种|zhǒng|CHỦNG|loại, kiểu|3
重要|zhòngyào|TRỌNG YẾU|quan trọng|3
周末|zhōumò|CHU MẠT|cuối tuần|3
主要|zhǔyào|CHỦ YẾU|chủ yếu|3
祝|zhù|CHÚC|chúc|3
注意|zhùyì|CHÚ Ý|chú ý|3
字典|zìdiǎn|TỰ ĐIỂN|từ điển chữ|3
自己|zìjǐ|TỰ KỶ|tự mình, bản thân|3
总是|zǒngshì|TỔNG THỊ|luôn luôn|3
嘴|zuǐ|CHỦY|miệng|3
最后|zuìhòu|TỐI HẬU|cuối cùng|3
最近|zuìjìn|TỐI CẬN|gần đây|3
作用|zuòyòng|TÁC DỤNG|tác dụng|3
`;

const EXAMPLES = {
  "你": [["你好！", "Nǐ hǎo!", "Xin chào!"]],
  "爱": [["我爱我的家。", "Wǒ ài wǒ de jiā.", "Tôi yêu gia đình tôi."]],
  "吃": [["你吃饭了吗？", "Nǐ chī fàn le ma?", "Bạn ăn cơm chưa?"]],
  "喝": [["我想喝茶。", "Wǒ xiǎng hē chá.", "Tôi muốn uống trà."]],
  "是": [["我是越南人。", "Wǒ shì Yuènán rén.", "Tôi là người Việt Nam."]],
  "叫": [["你叫什么名字？", "Nǐ jiào shénme míngzi?", "Bạn tên là gì?"]],
  "名字": [["你叫什么名字？", "Nǐ jiào shénme míngzi?", "Bạn tên là gì?"]],
  "多少": [["这个多少钱？", "Zhège duōshao qián?", "Cái này bao nhiêu tiền?"]],
  "钱": [["这个多少钱？", "Zhège duōshao qián?", "Cái này bao nhiêu tiền?"]],
  "喜欢": [["我喜欢学汉语。", "Wǒ xǐhuan xué Hànyǔ.", "Tôi thích học tiếng Trung."]],
  "去": [["你去哪儿？", "Nǐ qù nǎr?", "Bạn đi đâu?"]],
  "哪儿": [["你去哪儿？", "Nǐ qù nǎr?", "Bạn đi đâu?"]],
  "谢谢": [["谢谢你！", "Xièxie nǐ!", "Cảm ơn bạn!"]],
  "对不起": [["对不起，我来晚了。", "Duìbuqǐ, wǒ lái wǎn le.", "Xin lỗi, tôi đến muộn."]],
  "天气": [["今天天气很好。", "Jīntiān tiānqì hěn hǎo.", "Hôm nay thời tiết rất đẹp."]],
  "工作": [["你在哪儿工作？", "Nǐ zài nǎr gōngzuò?", "Bạn làm việc ở đâu?"]],
  "认识": [["认识你很高兴。", "Rènshi nǐ hěn gāoxìng.", "Rất vui được làm quen với bạn."]],
  "高兴": [["认识你很高兴。", "Rènshi nǐ hěn gāoxìng.", "Rất vui được làm quen với bạn."]],
  "会": [["我会说一点儿汉语。", "Wǒ huì shuō yìdiǎnr Hànyǔ.", "Tôi biết nói một chút tiếng Trung."]],
  "有": [["我有一个妹妹。", "Wǒ yǒu yí ge mèimei.", "Tôi có một em gái."]],
  "几": [["现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ là mấy giờ?"]],
  "现在": [["现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ là mấy giờ?"]],
  "在": [["我在家。", "Wǒ zài jiā.", "Tôi ở nhà."]],
  "想": [["我想去中国。", "Wǒ xiǎng qù Zhōngguó.", "Tôi muốn đi Trung Quốc."]],
  "买": [["我想买一个苹果。", "Wǒ xiǎng mǎi yí ge píngguǒ.", "Tôi muốn mua một quả táo."]],
  "怎么样": [["这个怎么样？", "Zhège zěnmeyàng?", "Cái này thế nào?"]],
  "因为": [["因为下雨，所以我不去。", "Yīnwèi xiàyǔ, suǒyǐ wǒ bú qù.", "Vì trời mưa nên tôi không đi."]],
  "所以": [["因为下雨，所以我不去。", "Yīnwèi xiàyǔ, suǒyǐ wǒ bú qù.", "Vì trời mưa nên tôi không đi."]],
  "可以": [["我可以进来吗？", "Wǒ kěyǐ jìnlai ma?", "Tôi có thể vào không?"]],
  "知道": [["我不知道。", "Wǒ bù zhīdào.", "Tôi không biết."]],
  "贵": [["太贵了！", "Tài guì le!", "Đắt quá!"]],
  "便宜": [["便宜一点儿吧。", "Piányi yìdiǎnr ba.", "Rẻ một chút đi."]],
  "懂": [["你懂吗？", "Nǐ dǒng ma?", "Bạn hiểu không?"]],
  "累": [["我今天很累。", "Wǒ jīntiān hěn lèi.", "Hôm nay tôi rất mệt."]],
  "好吃": [["这个菜很好吃。", "Zhège cài hěn hǎochī.", "Món này rất ngon."]],
  "学习": [["我们一起学习吧。", "Wǒmen yìqǐ xuéxí ba.", "Chúng ta cùng học nhé."]],
  "一起": [["我们一起学习吧。", "Wǒmen yìqǐ xuéxí ba.", "Chúng ta cùng học nhé."]],
  "朋友": [["他是我的好朋友。", "Tā shì wǒ de hǎo péngyou.", "Anh ấy là bạn tốt của tôi."]],
  "明天": [["明天见！", "Míngtiān jiàn!", "Hẹn gặp ngày mai!"]],
  "忙": [["你忙吗？", "Nǐ máng ma?", "Bạn có bận không?"]],
  "等": [["请等一下。", "Qǐng děng yíxià.", "Xin đợi một chút."]],
  "请": [["请坐。", "Qǐng zuò.", "Mời ngồi."]],
  "生日": [["祝你生日快乐！", "Zhù nǐ shēngrì kuàilè!", "Chúc bạn sinh nhật vui vẻ!"]],
  "快乐": [["祝你生日快乐！", "Zhù nǐ shēngrì kuàilè!", "Chúc bạn sinh nhật vui vẻ!"]],
  "为什么": [["你为什么学汉语？", "Nǐ wèi shénme xué Hànyǔ?", "Tại sao bạn học tiếng Trung?"]],
  "欢迎": [["欢迎你来越南！", "Huānyíng nǐ lái Yuènán!", "Chào mừng bạn đến Việt Nam!"]],
  "比": [["哥哥比我高。", "Gēge bǐ wǒ gāo.", "Anh trai cao hơn tôi."]],
  "已经": [["我已经吃饭了。", "Wǒ yǐjīng chī fàn le.", "Tôi đã ăn cơm rồi."]],
};

const PHRASES = [
  { title: "Chào hỏi", items: [
    ["你好！", "Nǐ hǎo!", "Xin chào!"],
    ["你好吗？", "Nǐ hǎo ma?", "Bạn khỏe không?"],
    ["我很好，谢谢。", "Wǒ hěn hǎo, xièxie.", "Tôi khỏe, cảm ơn."],
    ["好久不见！", "Hǎojiǔ bú jiàn!", "Lâu rồi không gặp!"],
    ["再见！", "Zàijiàn!", "Tạm biệt!"],
    ["认识你很高兴。", "Rènshi nǐ hěn gāoxìng.", "Rất vui được làm quen với bạn."],
  ]},
  { title: "Giới thiệu bản thân", items: [
    ["我叫阿明。", "Wǒ jiào Ā Míng.", "Tôi tên là Minh."],
    ["我是越南人。", "Wǒ shì Yuènán rén.", "Tôi là người Việt Nam."],
    ["我今年二十岁。", "Wǒ jīnnián èrshí suì.", "Năm nay tôi 20 tuổi."],
    ["我是学生。", "Wǒ shì xuésheng.", "Tôi là học sinh/sinh viên."],
    ["我在学汉语。", "Wǒ zài xué Hànyǔ.", "Tôi đang học tiếng Trung."],
  ]},
  { title: "Mua sắm", items: [
    ["这个多少钱？", "Zhège duōshao qián?", "Cái này bao nhiêu tiền?"],
    ["太贵了！", "Tài guì le!", "Đắt quá!"],
    ["便宜一点儿吧。", "Piányi yìdiǎnr ba.", "Rẻ một chút đi."],
    ["我要这个。", "Wǒ yào zhège.", "Tôi lấy cái này."],
    ["可以刷卡吗？", "Kěyǐ shuā kǎ ma?", "Có thể quẹt thẻ không?"],
  ]},
  { title: "Ăn uống", items: [
    ["服务员，点菜！", "Fúwùyuán, diǎn cài!", "Phục vụ ơi, gọi món!"],
    ["我要一杯咖啡。", "Wǒ yào yì bēi kāfēi.", "Tôi muốn một cốc cà phê."],
    ["很好吃！", "Hěn hǎochī!", "Rất ngon!"],
    ["买单。", "Mǎidān.", "Tính tiền."],
    ["不要辣。", "Bú yào là.", "Không cay."],
  ]},
  { title: "Hỏi đường", items: [
    ["洗手间在哪儿？", "Xǐshǒujiān zài nǎr?", "Nhà vệ sinh ở đâu?"],
    ["火车站怎么走？", "Huǒchēzhàn zěnme zǒu?", "Đến ga tàu đi thế nào?"],
    ["离这儿远吗？", "Lí zhèr yuǎn ma?", "Cách đây có xa không?"],
    ["往左拐。", "Wǎng zuǒ guǎi.", "Rẽ trái."],
    ["一直走。", "Yìzhí zǒu.", "Đi thẳng."],
  ]},
  { title: "Khi không hiểu", items: [
    ["我听不懂。", "Wǒ tīng bu dǒng.", "Tôi nghe không hiểu."],
    ["请再说一遍。", "Qǐng zài shuō yí biàn.", "Xin nói lại một lần nữa."],
    ["请说慢一点儿。", "Qǐng shuō màn yìdiǎnr.", "Xin nói chậm một chút."],
    ["这个字是什么意思？", "Zhège zì shì shénme yìsi?", "Chữ này nghĩa là gì?"],
  ]},
];

// Từ điển đầy đủ nằm trong data/dict.js (sinh bởi tools/build_data.py).
// RAW ở trên là phần nghĩa/Hán Việt biên soạn tay, được ưu tiên khi build.
