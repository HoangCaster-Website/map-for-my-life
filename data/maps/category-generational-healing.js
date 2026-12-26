import { makeMaps } from "./category-healing.js";

// Titles follow the MAP numbers printed on the covers.
const titles = [
  "Tổn thương lớn nhất đang được truyền qua nhiều thế hệ là gì?",
  "Điều bạn đang vô thức gánh từ gia đình và dòng họ",
  "Kiểu áp lực đã tồn tại rất lâu trong gia đình",
  "Điều khiến nhiều thế hệ luôn phải mạnh mẽ và chịu đựng",
  "Kiểu cảm xúc bị kìm nén lâu đời trong gia đình",
  "Điều gia đình đã dạy bạn về giá trị bản thân",
  "Điều khiến nhiều người trong gia đình luôn cảm thấy chưa đủ tốt",
  "Kiểu niềm tin giới hạn đang được truyền qua các thế hệ",
  "Điều khiến nhiều người luôn sống vì trách nhiệm hơn bản thân",
  "Điều khiến các thế hệ khó mở lòng cảm xúc thật",
  "Kiểu tổn thương đang lặp lại trong tình yêu và hôn nhân",
  "Điều khiến nhiều người luôn cảm thấy cô đơn bên trong",
  "Kiểu hy sinh đang trở thành mô thức sống truyền đời",
  "Điều khiến nhiều người luôn phải chứng minh giá trị bản thân",
  "Vai trò vô thức bạn đang mang trong hệ gia đình",
  "Điều gì đang lặp lại liên tục qua nhiều thế hệ?",
  "Vì sao nhiều người trong gia đình luôn sống trong áp lực?",
  "Kiểu phụ nữ đang được tạo ra trong gia đình này",
  "Kiểu đàn ông đang được tạo ra trong gia đình này",
  "Mô thức tình yêu đang được truyền tiếp như thế nào?",
  "Mô thức hôn nhân đang lặp lại ra sao?",
  "Điều khiến các thế hệ khó kết nối cảm xúc thật",
  "Kiểu im lặng cảm xúc tồn tại lâu đời trong gia đình",
  "Điều khiến nhiều người luôn phải gồng để tồn tại",
  "Mô thức kiểm soát hoặc áp lực thành công đang vận hành thế nào?",
  "Điều khiến nhiều đứa trẻ phải sống để thích nghi",
  "Kiểu sợ hãi đang được truyền qua nhiều thế hệ",
  "Điều khiến nhiều người khó cảm thấy mình xứng đáng được yêu thương",
  "Kiểu tổn thương cảm xúc đang được tái tạo liên tục",
  "Điều gia đình đang vô thức tiếp tục truyền cho thế hệ sau",
  "Tổn thương truyền đời đang ảnh hưởng đến tình yêu hiện tại của bạn thế nào?",
  "Điều đang ảnh hưởng đến hôn nhân và các mối quan hệ hiện tại",
  "Điều đang ảnh hưởng đến cách bạn nuôi dạy con",
  "Vì sao bạn luôn sợ lặp lại cuộc đời của cha mẹ?",
  "Điều khiến bạn luôn cảm thấy mình phải cố nhiều hơn người khác",
  "Điều khiến bạn khó cảm thấy hạnh phúc thật sự",
  "Vì sao bạn luôn sống bằng trách nhiệm hơn cảm xúc?",
  "Điều khiến bạn khó nghỉ ngơi và thư giãn thật sự",
  "Vì sao bạn khó mở lòng và tin tưởng người khác?",
  "Điều khiến bạn dễ thu hút những mối quan hệ gây tổn thương",
  "Điều khiến bạn luôn sống theo kỳ vọng của gia đình",
  "Vì sao bạn luôn cảm thấy mình phải chứng minh giá trị bản thân?",
  "Điều khiến bạn dễ cạn năng lượng cảm xúc",
  "Điều bạn đang vô thức tự làm đau chính mình",
  "Điều khiến bạn khó sống đúng với con người thật",
  "Điều bạn cần chữa lành nhất từ tổn thương truyền đời",
  "Điều bạn cần học để ngừng lặp lại mô thức cũ",
  "Điều bạn cần buông bỏ để giải phóng chính mình",
  "Điều bạn cần tha thứ để không tiếp tục mang nỗi đau cũ",
  "Điều bạn cần ngừng cố gắng để được công nhận",
  "Điều giúp bạn xây lại cảm giác an toàn bên trong",
  "Khi nào hành trình chữa lành thật sự bắt đầu?",
  "Điều giúp bạn không còn sống quá gồng",
  "Điều giúp bạn dám sống là chính mình",
  "Điều giúp bạn không tiếp tục truyền tổn thương sang thế hệ sau",
  "Điều giúp bạn xây lại giá trị bản thân ngoài áp lực gia đình",
  "Điều giúp gia đình bắt đầu chữa lành từ chính bạn",
  "Gia đình chữa lành mà bạn muốn tạo ra sẽ như thế nào?",
  "Hành trình trưởng thành thật sự của linh hồn bạn là gì?",
  "Phiên bản chữa lành nhất của bạn sẽ trở thành ai?",
];

// Match the original source editions by printed number and title.
const previewModules = {
  1: "category-generational-healing-map-61",
  2: "category-generational-healing-map-63",
  3: "category-generational-healing-map-64",
  4: "category-generational-healing-map-62",
  5: "category-generational-healing-map-66",
  6: "category-generational-healing-map-65",
  7: "category-generational-healing-map-68",
  8: "category-generational-healing-map-69",
  9: "category-generational-healing-map-67",
  10: "category-generational-healing-map-70",
  11: "category-sustainable-marriage-map-122",
  12: "category-generational-healing-map-71",
  13: "category-sustainable-marriage-map-123",
  14: "category-generational-healing-map-72",
  15: "category-family-child-map-353",
  16: "category-sustainable-marriage-map-124",
  17: "category-generational-healing-map-73",
  18: "category-generational-healing-map-75",
  19: "category-generational-healing-map-74",
  20: "category-generational-healing-map-76",
  21: "category-sustainable-marriage-map-125",
  22: "category-generational-healing-map-77",
  23: "category-generational-healing-map-79",
  24: "category-generational-healing-map-78",
  25: "category-generational-healing-map-80",
  26: "category-family-child-map-354",
  27: "category-generational-healing-map-82",
  28: "category-generational-healing-map-81",
  29: "category-generational-healing-map-83",
  30: "category-generational-healing-map-84",
  31: "category-sustainable-marriage-map-126",
  32: "category-sustainable-marriage-map-127",
  33: "category-generational-healing-map-85",
  34: "category-sustainable-marriage-map-128",
  35: "category-self-love-map-120",
  36: "category-generational-healing-map-86",
  37: "category-self-love-map-122",
  38: "category-self-love-map-121",
  39: "category-generational-healing-map-87",
  40: "category-self-love-map-123",
  41: "category-sustainable-marriage-map-129",
  42: "category-self-love-map-124",
  43: "category-self-love-map-125",
  44: "category-self-love-map-126",
  45: "category-family-child-map-355",
  46: "category-generational-healing-map-88",
  47: "category-self-love-map-127",
  48: "category-generational-healing-map-89",
  49: "category-self-love-map-129",
  50: "category-self-love-map-128",
  51: "category-self-love-map-130",
  52: "category-self-love-map-131",
  53: "category-childhood-healing-map-157",
  54: "category-childhood-healing-map-158",
  55: "category-generational-healing-map-90",
  56: "category-generational-healing-map-91",
  57: "category-generational-healing-map-93",
  58: "category-generational-healing-map-92",
  59: "category-generational-healing-map-95",
  60: "category-generational-healing-map-94",
};

const activeMaps = makeMaps("generational-healing").map((map) => {
  const previewModule = previewModules[map.number];
  return {
    ...map,
    title: titles[map.number - 1],
    hasPreview: Boolean(previewModule),
    previewModule: previewModule ?? map.previewModule
  };
});

// Keep the earlier archive IDs and source-number metadata for existing data consumers.
export const maps = [
  ...activeMaps,
  {
    "id": "generational-healing-61",
    "categoryId": "generational-healing",
    "number": 61,
    "title": "T\u1ed4N TH\u01af\u01a0NG L\u1edaN NH\u1ea4T \u0110ANG \u0110\u01af\u1ee2C TRUY\u1ec0N QUA NHI\u1ec0U TH\u1ebe H\u1ec6 L\u00c0 G\u00cc?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 1.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-61",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-62",
    "categoryId": "generational-healing",
    "number": 62,
    "title": "\u0110I\u1ec0U KHI\u1ebeN NHI\u1ec0U TH\u1ebe H\u1ec6 LU\u00d4N PH\u1ea2I M\u1ea0NH M\u1ebc V\u00c0 CH\u1ecaU \u0110\u1ef0NG",
    "subtitle": "Noi dung chuyen sau - MAP nguon 4.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-62",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-63",
    "categoryId": "generational-healing",
    "number": 63,
    "title": "\u0110I\u1ec0U B\u1ea0N \u0110ANG V\u00d4 TH\u1ee8C G\u00c1NH T\u1eea GIA \u0110\u00ccNH V\u00c0 D\u00d2NG H\u1ecc",
    "subtitle": "Noi dung chuyen sau - MAP nguon 2.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-63",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-64",
    "categoryId": "generational-healing",
    "number": 64,
    "title": "KI\u1ec2U \u00c1P L\u1ef0C \u0110\u00c3 T\u1ed2N T\u1ea0I R\u1ea4T L\u00c2U TRONG GIA \u0110\u00ccNH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 3.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-64",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-65",
    "categoryId": "generational-healing",
    "number": 65,
    "title": "\u0110I\u1ec0U GIA \u0110\u00ccNH \u0110\u00c3 D\u1ea0Y B\u1ea0N V\u1ec0 GI\u00c1 TR\u1eca B\u1ea2N TH\u00c2N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 6.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-65",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-66",
    "categoryId": "generational-healing",
    "number": 66,
    "title": "KI\u1ec2U C\u1ea2M X\u00daC B\u1eca K\u00ccM N\u00c9N L\u00c2U \u0110\u1edcI TRONG GIA \u0110\u00ccNH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 5.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-66",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-67",
    "categoryId": "generational-healing",
    "number": 67,
    "title": "\u0110I\u1ec0U KHI\u1ebeN NHI\u1ec0U NG\u01af\u1edcI LU\u00d4N S\u1ed0NG V\u00cc TR\u00c1CH NHI\u1ec6M H\u01a0N B\u1ea2N TH\u00c2N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 9.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-67",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-68",
    "categoryId": "generational-healing",
    "number": 68,
    "title": "\u0110I\u1ec0U KHI\u1ebeN NHI\u1ec0U NG\u01af\u1edcI TRONG GIA \u0110\u00ccNH LU\u00d4N C\u1ea2M TH\u1ea4Y CH\u01afA \u0110\u1ee6 T\u1ed0T",
    "subtitle": "Noi dung chuyen sau - MAP nguon 7.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-68",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-69",
    "categoryId": "generational-healing",
    "number": 69,
    "title": "KI\u1ec2U NI\u1ec0M TIN GI\u1edaI H\u1ea0N \u0110ANG \u0110\u01af\u1ee2C TRUY\u1ec0N QUA C\u00c1C TH\u1ebe H\u1ec6",
    "subtitle": "Noi dung chuyen sau - MAP nguon 8.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-69",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-70",
    "categoryId": "generational-healing",
    "number": 70,
    "title": "\u0110I\u1ec0U KHI\u1ebeN C\u00c1C TH\u1ebe H\u1ec6 KH\u00d3 M\u1ede L\u00d2NG C\u1ea2M X\u00daC TH\u1eacT",
    "subtitle": "Noi dung chuyen sau - MAP nguon 10.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-70",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-71",
    "categoryId": "generational-healing",
    "number": 71,
    "title": "\u0110I\u1ec0U KHI\u1ebeN NHI\u1ec0U NG\u01af\u1edcI LU\u00d4N C\u1ea2M TH\u1ea4Y C\u00d4 \u0110\u01a0N B\u00caN TRONG",
    "subtitle": "Noi dung chuyen sau - MAP nguon 12.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-71",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-72",
    "categoryId": "generational-healing",
    "number": 72,
    "title": "\u0110I\u1ec0U KHI\u1ebeN NHI\u1ec0U NG\u01af\u1edcI LU\u00d4N PH\u1ea2I CH\u1ee8NG MINH GI\u00c1 TR\u1eca B\u1ea2N TH\u00c2N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 14.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-72",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-73",
    "categoryId": "generational-healing",
    "number": 73,
    "title": "V\u00cc SAO NHI\u1ec0U NG\u01af\u1edcI TRONG GIA \u0110\u00ccNH LU\u00d4N S\u1ed0NG TRONG \u00c1P L\u1ef0C?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 17.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-73",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-74",
    "categoryId": "generational-healing",
    "number": 74,
    "title": "KI\u1ec2U \u0110\u00c0N \u00d4NG \u0110ANG \u0110\u01af\u1ee2C T\u1ea0O RA TRONG GIA \u0110\u00ccNH N\u00c0Y",
    "subtitle": "Noi dung chuyen sau - MAP nguon 19.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-74",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-75",
    "categoryId": "generational-healing",
    "number": 75,
    "title": "KI\u1ec2U PH\u1ee4 N\u1eee \u0110ANG \u0110\u01af\u1ee2C T\u1ea0O RA TRONG GIA \u0110\u00ccNH N\u00c0Y",
    "subtitle": "Noi dung chuyen sau - MAP nguon 18.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-75",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-76",
    "categoryId": "generational-healing",
    "number": 76,
    "title": "M\u00d4 TH\u1ee8C T\u00ccNH Y\u00caU \u0110ANG \u0110\u01af\u1ee2C TRUY\u1ec0N TI\u1ebeP NH\u01af TH\u1ebe N\u00c0O?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 20.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-76",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-77",
    "categoryId": "generational-healing",
    "number": 77,
    "title": "\u0110I\u1ec0U KHI\u1ebeN C\u00c1C TH\u1ebe H\u1ec6 KH\u00d3 K\u1ebeT N\u1ed0I C\u1ea2M X\u00daC TH\u1eacT",
    "subtitle": "Noi dung chuyen sau - MAP nguon 22.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-77",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-78",
    "categoryId": "generational-healing",
    "number": 78,
    "title": "\u0110I\u1ec0U KHI\u1ebeN NHI\u1ec0U NG\u01af\u1edcI LU\u00d4N PH\u1ea2I G\u1ed2NG \u0110\u1ec2 T\u1ed2N T\u1ea0I",
    "subtitle": "Noi dung chuyen sau - MAP nguon 24.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-78",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-79",
    "categoryId": "generational-healing",
    "number": 79,
    "title": "KI\u1ec2U IM L\u1eb6NG C\u1ea2M X\u00daC T\u1ed2N T\u1ea0I L\u00c2U \u0110\u1edcI TRONG GIA \u0110\u00ccNH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 23.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-79",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-80",
    "categoryId": "generational-healing",
    "number": 80,
    "title": "M\u00d4 TH\u1ee8C KI\u1ec2M SO\u00c1T HO\u1eb6C \u00c1P L\u1ef0C TH\u00c0NH C\u00d4NG \u0110ANG V\u1eacN H\u00c0NH TH\u1ebe N\u00c0O?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 25.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-80",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-81",
    "categoryId": "generational-healing",
    "number": 81,
    "title": "\u0110I\u1ec0U KHI\u1ebeN NHI\u1ec0U NG\u01af\u1edcI KH\u00d3 C\u1ea2M TH\u1ea4Y M\u00ccNH X\u1ee8NG \u0110\u00c1NG \u0110\u01af\u1ee2C Y\u00caU TH\u01af\u01a0NG",
    "subtitle": "Noi dung chuyen sau - MAP nguon 28.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-81",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-82",
    "categoryId": "generational-healing",
    "number": 82,
    "title": "KI\u1ec2U S\u1ee2 H\u00c3I \u0110ANG \u0110\u01af\u1ee2C TRUY\u1ec0N QUA NHI\u1ec0U TH\u1ebe H\u1ec6",
    "subtitle": "Noi dung chuyen sau - MAP nguon 27.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-82",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-83",
    "categoryId": "generational-healing",
    "number": 83,
    "title": "KI\u1ec2U T\u1ed4N TH\u01af\u01a0NG C\u1ea2M X\u00daC \u0110ANG \u0110\u01af\u1ee2C T\u00c1I T\u1ea0O LI\u00caN T\u1ee4C",
    "subtitle": "Noi dung chuyen sau - MAP nguon 29.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-83",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-84",
    "categoryId": "generational-healing",
    "number": 84,
    "title": "\u0110I\u1ec0U GIA \u0110\u00ccNH \u0110ANG V\u00d4 TH\u1ee8C TI\u1ebeP T\u1ee4C TRUY\u1ec0N CHO TH\u1ebe H\u1ec6 SAU",
    "subtitle": "Noi dung chuyen sau - MAP nguon 30.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-84",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-85",
    "categoryId": "generational-healing",
    "number": 85,
    "title": "\u0110I\u1ec0U \u0110ANG \u1ea2NH H\u01af\u1edeNG \u0110\u1ebeN C\u00c1CH B\u1ea0N NU\u00d4I D\u1ea0Y CON",
    "subtitle": "Noi dung chuyen sau - MAP nguon 33.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-85",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-86",
    "categoryId": "generational-healing",
    "number": 86,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N KH\u00d3 C\u1ea2M TH\u1ea4Y H\u1ea0NH PH\u00daC TH\u1eacT S\u1ef0",
    "subtitle": "Noi dung chuyen sau - MAP nguon 36.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-86",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-87",
    "categoryId": "generational-healing",
    "number": 87,
    "title": "V\u00cc SAO B\u1ea0N KH\u00d3 M\u1ede L\u00d2NG V\u00c0 TIN T\u01af\u1edeNG NG\u01af\u1edcI KH\u00c1C?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 39.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-87",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-88",
    "categoryId": "generational-healing",
    "number": 88,
    "title": "\u0110I\u1ec0U B\u1ea0N C\u1ea6N CH\u1eeeA L\u00c0NH NH\u1ea4T T\u1eea T\u1ed4N TH\u01af\u01a0NG TRUY\u1ec0N \u0110\u1edcI",
    "subtitle": "Noi dung chuyen sau - MAP nguon 46.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-88",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-89",
    "categoryId": "generational-healing",
    "number": 89,
    "title": "\u0110I\u1ec0U B\u1ea0N C\u1ea6N BU\u00d4NG B\u1ece \u0110\u1ec2 GI\u1ea2I PH\u00d3NG CH\u00cdNH M\u00ccNH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 48.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-89",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-90",
    "categoryId": "generational-healing",
    "number": 90,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N KH\u00d4NG TI\u1ebeP T\u1ee4C TRUY\u1ec0N T\u1ed4N TH\u01af\u01a0NG SANG TH\u1ebe H\u1ec6 SAU",
    "subtitle": "Noi dung chuyen sau - MAP nguon 55.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-90",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-91",
    "categoryId": "generational-healing",
    "number": 91,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N X\u00c2Y L\u1ea0I GI\u00c1 TR\u1eca B\u1ea2N TH\u00c2N NGO\u00c0I \u00c1P L\u1ef0C GIA \u0110\u00ccNH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 56.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-91",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-92",
    "categoryId": "generational-healing",
    "number": 92,
    "title": "GIA \u0110\u00ccNH CH\u1eeeA L\u00c0NH M\u00c0 B\u1ea0N MU\u1ed0N T\u1ea0O RA S\u1ebc NH\u01af TH\u1ebe N\u00c0O?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 58.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-92",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-93",
    "categoryId": "generational-healing",
    "number": 93,
    "title": "\u0110I\u1ec0U GI\u00daP GIA \u0110\u00ccNH B\u1eaeT \u0110\u1ea6U CH\u1eeeA L\u00c0NH T\u1eea CH\u00cdNH B\u1ea0N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 57.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-93",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-94",
    "categoryId": "generational-healing",
    "number": 94,
    "title": "PHI\u00caN B\u1ea2N CH\u1eeeA L\u00c0NH NH\u1ea4T C\u1ee6A B\u1ea0N S\u1ebc TR\u1ede TH\u00c0NH AI?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 60.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-94",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  },
  {
    "id": "generational-healing-95",
    "categoryId": "generational-healing",
    "number": 95,
    "title": "H\u00c0NH TR\u00ccNH TR\u01af\u1edeNG TH\u00c0NH TH\u1eacT S\u1ef0 C\u1ee6A LINH H\u1ed2N B\u1ea0N L\u00c0 G\u00cc?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 59.",
    "hasPreview": true,
    "previewModule": "category-generational-healing-map-95",
    "tags": [
      "The he",
      "Chua lanh gia dinh"
    ]
  }
];
