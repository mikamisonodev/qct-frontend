export interface POILocalization {
    lang: string;
    langLabel: string;
    name: string;
    description: string;
}

export interface POI {
    id: string;
    name: string;
    description: string;
    category: "spiritual" | "scenic" | "historical" | "amenity" | "food";
    categoryLabel: string;
    location: {
        lat: number;
        lng: number;
    };
    address: string;
    images: string[];
    geofenceRadius: number;
    audioPriority: number;
    audioStatus: "completed" | "processing" | "failed";
    isActive: boolean;
    activationRequested: boolean;
    rating: number;
    reviewsCount: number;
    listenCount: number;
    localizations: Record<string, POILocalization>;
    openingHours: string;
}

export const MOCK_POIS: POI[] = [
    {
        id: "poi-01-ga-ba-den",
        name: "Ga Bà Đen",
        description:
            "Nhà ga cáp treo Bà Đen - Sun World Ba Den Mountain được Tổ chức Kỷ lục Guinness công nhận là 'Nhà ga cáp treo lớn nhất thế giới' với diện tích gần 11.000m². Thiết kế độc bản mô phỏng 3 ngọn núi: núi Bà, núi Phụng và núi Heo. Điểm xuất phát của các tuyến cáp treo hiện đại Doppelmayr đưa du khách lên Chùa Bà và đỉnh núi 986m.",
        category: "amenity",
        categoryLabel: "Nhà ga Cáp treo",
        location: { lat: 11.3582, lng: 106.1595 },
        address: "Chân Núi Bà Đen, Xã Thạnh Tân, TP. Tây Ninh",
        images: ["/images/pois/ga-ba-den.jpg"],
        geofenceRadius: 50,
        audioPriority: 1,
        audioStatus: "completed",
        isActive: true,
        activationRequested: false,
        rating: 4.9,
        reviewsCount: 5280,
        listenCount: 24500,
        openingHours: "06:00 - 20:30 (Mở cửa hàng ngày)",
        localizations: {
            vi: {
                lang: "vi",
                langLabel: "Tiếng Việt",
                name: "Ga Bà Đen",
                description:
                    "Ga Bà Đen là nhà ga cáp treo lớn nhất thế giới được Tổ chức Kỷ lục Guinness công nhận với diện tích gần 11.000m². Thiết kế kiến trúc độc bản mô phỏng hình dạng 3 đỉnh núi thiêng: núi Bà, núi Phụng và núi Heo. Nhà ga được trang bị hệ thống cáp treo Doppelmayr hàng đầu Châu Âu, là điểm khởi hành đưa du khách vượt mây ngàn lên Chùa Bà và đỉnh núi cao 986m.",
            },
            en: {
                lang: "en",
                langLabel: "English",
                name: "Ba Den Cable Car Station",
                description:
                    "Ba Den Station is certified by Guinness World Records as the World's Largest Cable Car Station, encompassing nearly 11,000 square meters. The unique architectural design mimics the three sacred mountain peaks: Ba, Phung, and Heo. Equipped with premier Doppelmayr cable car technology, it serves as the launching station ascending pilgrims up to Ba Pagoda and the 986m mountain summit.",
            },
            ja: {
                lang: "ja",
                langLabel: "日本語",
                name: "バーデン駅 (ギネス世界記録)",
                description:
                    "バーデン駅はギネス世界記録に認定された世界最大のロープウェイ駅（面積約11,000平方メートル）です。バーデン山、フン山、ヘオ山の3つの峰を象徴する優美な屋根構造が特徴で、最新鋭のロープウェイでバーデン寺や山頂へ快適にアクセスできます。",
            },
            zh: {
                lang: "zh",
                langLabel: "中文",
                name: "黑婆山索车站 (吉尼斯世界纪录)",
                description:
                    "黑婆山缆车站经吉尼斯世界纪录认证为全球最大的缆车站，总建筑面积近11,000平方米。建筑外观仿照婆山、凤山、猪山三座雄峰之形态，配备欧洲顶尖Doppelmayr索道系统，是通往黑婆寺与986米山顶的宏伟起点。",
            },
        },
    },
    {
        id: "poi-02-chua-ba",
        name: "Linh Sơn Tiên Thạch Tự (Chùa Bà)",
        description:
            "Ngôi chùa cổ hơn 300 năm tuổi tọa lạc ở độ cao 350m trên sườn Núi Bà Đen, gắn liền với huyền tích Linh Sơn Thánh Mẫu linh thiêng bậc nhất Nam Bộ. Quần thể chùa sở hữu mái ngói rêu phong, kiến trúc cổ kính hòa quyện giữa rừng đá ngàn năm, là điểm tựa tâm linh của hàng triệu tín đồ Phật tử thập phương.",
        category: "spiritual",
        categoryLabel: "Tâm linh & Cổ tự",
        location: { lat: 11.3695, lng: 106.1632 },
        address: "Lưng chừng Núi Bà Đen, Xã Thạnh Tân, TP. Tây Ninh",
        images: ["/images/pois/chua-ba.jpg"],
        geofenceRadius: 40,
        audioPriority: 2,
        audioStatus: "completed",
        isActive: true,
        activationRequested: false,
        rating: 5.0,
        reviewsCount: 12400,
        listenCount: 45200,
        openingHours: "05:00 - 22:00 (Mở cửa hàng ngày)",
        localizations: {
            vi: {
                lang: "vi",
                langLabel: "Tiếng Việt",
                name: "Linh Sơn Tiên Thạch Tự (Chùa Bà)",
                description:
                    "Linh Sơn Tiên Thạch Tự (thường gọi là Chùa Bà hay Điện Bà) là trung tâm tâm linh quan trọng nhất của quần thể danh thắng Núi Bà Đen. Tọa lạc tại độ cao 350m giữa vách núi cheo leo rợp bóng cây cổ thụ, chùa được xây dựng từ thế kỷ XVIII thờ Linh Sơn Thánh Mẫu hiển linh phù hộ quốc thái dân an. Hằng năm vào dịp Hội xuân Núi Bà và Lễ vía Bà (tháng 5 âm lịch), hàng triệu lượt phật tử từ khắp miền đất nước tụ hội về đây dâng hương cầu an.",
            },
            en: {
                lang: "en",
                langLabel: "English",
                name: "Linh Son Tien Thach Pagoda (Ba Pagoda)",
                description:
                    "Linh Son Tien Thach Pagoda (commonly revered as Chua Ba or Dien Ba) is the central sacred pilgrimage destination of Mount Ba Den. Perched at 350 meters on the mountain slope amidst ancient trees and granite boulders, the temple dates back to the 18th century, consecrated to the Linh Son Holy Mother. Millions of pilgrims gather here during spring festivals and annual ceremonies to pray for peace, health, and prosperity.",
            },
            ja: {
                lang: "ja",
                langLabel: "日本語",
                name: "霊山仙石寺 (バーデン寺)",
                description:
                    "霊山仙石寺（リンソンティエンタック寺 / バーデン寺）は、標高350mの山腹に位置する創建300年以上の古刹です。南部最大の守護神である「霊山聖母」を祀り、年間数百万人の参拝者が訪れるベトナム南部屈指のパワースポットです。",
            },
            zh: {
                lang: "zh",
                langLabel: "中文",
                name: "灵山仙石寺 (黑婆寺)",
                description:
                    "灵山仙石寺（常称黑婆寺或婆庙）座落于黑婆山半山腰海拔350米处，建于18世纪，已有300余年历史。寺内供奉南部最崇高的信仰守护神——灵山圣母。古寺依山筑室，苍松奇石环抱，每年吸引数百万信众前来祈福朝圣。",
            },
        },
    },
    {
        id: "poi-03-chua-hang",
        name: "Chùa Hang",
        description:
            "Ngôi chùa độc đáo nép mình tĩnh lặng bên trong thạch động tự nhiên (Linh Sơn Long Châu Tự) trên sườn núi Bà Đen. Tương truyền được khai sơn từ thế kỷ XIX, là nơi các bậc cao tăng ẩn tu giữa thiên nhiên thanh tịnh rợp bóng cây cổ thụ và vách đá mát lạnh quanh năm.",
        category: "spiritual",
        categoryLabel: "Tâm linh & Thạch động",
        location: { lat: 11.3718, lng: 106.1648 },
        address: "Sườn Tây Núi Bà Đen, Xã Thạnh Tân, TP. Tây Ninh",
        images: ["/images/pois/chua-hang.jpeg"],
        geofenceRadius: 30,
        audioPriority: 3,
        audioStatus: "completed",
        isActive: true,
        activationRequested: false,
        rating: 4.8,
        reviewsCount: 3120,
        listenCount: 18900,
        openingHours: "06:00 - 18:30 (Mở cửa hàng ngày)",
        localizations: {
            vi: {
                lang: "vi",
                langLabel: "Tiếng Việt",
                name: "Chùa Hang (Linh Sơn Long Châu Tự)",
                description:
                    "Chùa Hang có tên chữ là Linh Sơn Long Châu Tự, tọa lạc tại một hang đá tự nhiên trên triền núi Bà Đen. Chùa gắn liền với truyền thuyết về các vị thiền sư đắc đạo từng chọn các hốc đá kỳ vĩ làm nơi nhập thất tu thiền. Không gian Chùa Hang mát rượi, u tịch và thanh tịnh, mang đến cho người viếng cảnh cảm giác bình yên tuyệt đối giữa chốn thiền môn hoang sơ.",
            },
            en: {
                lang: "en",
                langLabel: "English",
                name: "Chua Hang (Linh Son Long Chau Pagoda)",
                description:
                    "Chua Hang (Linh Son Long Chau Pagoda) is a mystical cavern sanctuary nestled inside natural granite caves on the slopes of Mount Ba Den. Established in the 19th century as a meditative hermitage for zen masters, the cave temple offers cool breezes from the stone chambers and a rare atmosphere of profound tranquility.",
            },
            ja: {
                lang: "ja",
                langLabel: "日本語",
                name: "洞窟寺 (チュアカイン)",
                description:
                    "洞窟寺（チュアカイン / 霊山竜珠寺）は、バーデン山の天然の花崗岩洞窟内に建立された静寂な寺院です。19世紀以来、多くの高僧が瞑想の地として選んだ聖地で、自然の洞穴がもたらす清涼な空気と神秘的な静けさに包まれています。",
            },
            zh: {
                lang: "zh",
                langLabel: "中文",
                name: "洞穴寺 (灵山龙珠寺)",
                description:
                    "洞穴寺（灵山龙珠寺）坐落于黑婆山天然的花岗岩洞穴之中，始建于19世纪。相传曾有多位高僧在此闭关修行。洞内夏凉冬暖，钟磐梵呗悠扬，是一处远离尘嚣、洗涤心灵的清幽秘境。",
            },
        },
    },
    {
        id: "poi-04-chua-trung",
        name: "Chùa Linh Sơn Phước Trung Tự",
        description:
            "Ngôi chùa tọa lạc ngay dưới chân núi Bà Đen (còn gọi là Chùa Trung), là điểm dừng chân đầu tiên nghênh đón du khách thập phương. Chùa nổi bật với cổng Tam quan cổ kính uy nghi, khuôn viên rợp bóng đại thụ thanh mát cùng kiến trúc đình chùa truyền thống Nam Bộ.",
        category: "spiritual",
        categoryLabel: "Tâm linh & Cổng Núi",
        location: { lat: 11.354, lng: 106.156 },
        address: "Chân Núi Bà Đen, Xã Thạnh Tân, TP. Tây Ninh",
        images: ["/images/pois/chua-linh-son-phuoc-trung.jpg"],
        geofenceRadius: 35,
        audioPriority: 4,
        audioStatus: "completed",
        isActive: true,
        activationRequested: false,
        rating: 4.7,
        reviewsCount: 2850,
        listenCount: 14100,
        openingHours: "05:30 - 20:00 (Mở cửa hàng ngày)",
        localizations: {
            vi: {
                lang: "vi",
                langLabel: "Tiếng Việt",
                name: "Chùa Linh Sơn Phước Trung Tự (Chùa Trung)",
                description:
                    "Chùa Linh Sơn Phước Trung Tự (thường gọi là Chùa Trung) ngự tại chân núi Bà Đen, giữ vai trò như cửa ngõ đón chào lữ khách hành hương về non thánh. Ngôi chùa sở hữu khoảng sân rộng rợp bóng cây bồ đề và cây dầu cổ thụ, chính điện thờ Phật Thích Ca và các chư vị Bồ Tát. Nơi đây mang phong thái bình dị, an yên, là chốn dừng chân dâng nén tâm hương đầu tiên trước khi du khách lên núi.",
            },
            en: {
                lang: "en",
                langLabel: "English",
                name: "Linh Son Phuoc Trung Pagoda (Chua Trung)",
                description:
                    "Linh Son Phuoc Trung Pagoda (widely known as Chua Trung) is located right at the foot of Mount Ba Den, serving as the serene entryway greeting pilgrims before their ascent. Featuring shady Bodhi trees, a tranquil main hall, and traditional Southern pagoda architecture, it is the ideal first station to pray and prepare one's mind for the sacred pilgrimage.",
            },
            ja: {
                lang: "ja",
                langLabel: "日本語",
                name: "霊山福中寺 (チュアートゥン)",
                description:
                    "霊山福中寺（チュアートゥン / 中寺）は、バーデン山の麓に位置する玄関口の寺院です。荘厳な三門、菩提樹の木陰が広がる境内、南ベトナム伝統様式の本堂があり、山に登る前の最初の参拝の場として親しまれています。",
            },
            zh: {
                lang: "zh",
                langLabel: "中文",
                name: "灵山福中寺 (中寺)",
                description:
                    "灵山福中寺（俗称中寺）位于黑婆山山脚入口处，是四方信众朝山参拜的第一站。寺院三门庄严，菩提古树掩映，大殿佛光普照，为即将踏上灵山圣途的朝圣者提供了一处凝神静气的清净福地。",
            },
        },
    },
    {
        id: "poi-05-dai-hong-chung",
        name: "Đại hồng chung",
        description:
            "Bảo vật chuông đồng thiêng liêng ngự trên đỉnh Núi Bà Đen ở độ cao gần 1.000m. Quả chuông được đúc thủ công tinh xảo bằng hợp kim đồng đỏ nguyên khối, khắc chạm kinh văn và hoa sen trang nghiêm. Âm vang chuông đồng thanh thoát ngân vang giữa biển mây, mang lại cảm giác giác ngộ và an lạc cho lữ khách.",
        category: "spiritual",
        categoryLabel: "Pháp bảo Đỉnh Núi",
        location: { lat: 11.3765, lng: 106.1702 },
        address: "Quần thể tâm linh Đỉnh Núi Bà Đen (986m), TP. Tây Ninh",
        images: ["/images/pois/dai-hong-chung.jpg"],
        geofenceRadius: 30,
        audioPriority: 5,
        audioStatus: "completed",
        isActive: true,
        activationRequested: false,
        rating: 4.9,
        reviewsCount: 4100,
        listenCount: 21800,
        openingHours: "06:00 - 21:00 (Mở cửa hàng ngày)",
        localizations: {
            vi: {
                lang: "vi",
                langLabel: "Tiếng Việt",
                name: "Đại hồng chung",
                description:
                    "Đại hồng chung trên đỉnh Núi Bà Đen là bảo vật tâm linh đặc biệt tọa lạc trong khuôn viên quần thể tượng Phật Bà Tây Bổ Đà Sơn. Được đúc từ hợp kim đồng đỏ nguyên khối với trọng lượng lớn và âm độ trầm bổng thiêng liêng, trên thân chuông khắc tinh xảo bài chú Đại Bi và hoa văn Phật giáo truyền thống. Mỗi khi tiếng đại hồng chung ngân lên giữa ngàn mây gió đỉnh núi 986m, thanh âm trầm hùng vang vọng khắp vùng đồng bằng Tây Ninh, đánh thức tâm thức thiện lương và mang đến niềm an lạc sâu lắng.",
            },
            en: {
                lang: "en",
                langLabel: "English",
                name: "Great Bronze Bell (Dai Hong Chung)",
                description:
                    "The Great Bronze Bell (Dai Hong Chung) at the peak of Mount Ba Den is a supreme spiritual treasure located within the Tay Bo Da Son Bodhisattva realm. Masterfully cast from solid red bronze with intricate Great Compassion Dharani inscriptions and sacred lotus engravings, its powerful and solemn bell tone reverberates across the 986m cloud-shrouded peak, delivering awakening, peace, and spiritual tranquility.",
            },
            ja: {
                lang: "ja",
                langLabel: "日本語",
                name: "大洪鐘 (バーデン山頂の梵鐘)",
                description:
                    "バーデン山頂の「大洪鐘（ダイホンチュン）」は、標高986mの山頂仏教聖域に佇む巨大な青銅の梵鐘です。純度の高い赤銅で鋳造され、大悲心陀羅尼や蓮華文様が細やかに刻まれています。雲海を越えて響き渡る荘厳な鐘の音は、人々の心を清め、深い安らぎを与えます。",
            },
            zh: {
                lang: "zh",
                langLabel: "中文",
                name: "黑婆山大洪钟",
                description:
                    "黑婆山顶大洪钟是坐落在986米山顶观音圣境之中的佛教法宝。巨钟由高纯度红铜整体铸造，钟身镌刻大悲咒经文与吉祥莲花图腾。每当晨钟暮鼓在云海飘渺的山巅敲响，深沉悠扬的钟声响彻四方，涤荡尘虑，带来无尽吉祥与安宁。",
            },
        },
    },
];
