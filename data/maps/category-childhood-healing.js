import { makeMaps } from "./category-healing.js";

// Titles follow the MAP numbers printed on the covers.
const titles = [
  "Đứa trẻ bên trong bạn đã sống trong môi trường cảm xúc như thế nào?",
  "Điều bạn thiếu nhất trong tuổi thơ là gì?",
  "Điều khiến bạn cảm thấy không đủ an toàn khi còn nhỏ",
  "Điều bạn luôn muốn được cha mẹ thấu hiểu",
  "Khi nhỏ bạn đã học cách sống để thích nghi như thế nào?",
  "Điều khiến bạn cảm thấy mình phải trưởng thành quá sớm",
  "Cảm xúc nào bạn từng phải kìm nén nhiều nhất?",
  "Điều khiến bạn luôn cố gắng để được công nhận",
  "Khi nhỏ bạn đã sợ điều gì nhất?",
  "Điều bạn luôn muốn nói nhưng chưa từng dám nói ra",
  "Điều khiến bạn cảm thấy cô đơn trong chính gia đình mình",
  "Kiểu áp lực tuổi nhỏ ảnh hưởng mạnh nhất đến bạn",
  "Điều khiến bạn luôn cảm thấy mình chưa đủ tốt",
  "Điều tuổi thơ đã lấy đi khỏi con người thật của bạn",
  "Phiên bản thật của bạn đã bắt đầu bị che giấu từ khi nào?",
  "Khi tổn thương bạn thường phản ứng như thế nào?",
  "Vì sao bạn dễ im lặng hoặc thu mình?",
  "Vì sao bạn luôn muốn kiểm soát mọi thứ?",
  "Điều khiến bạn khó tin tưởng người khác",
  "Vì sao bạn luôn phải cố mạnh mẽ?",
  "Điều khiến bạn dễ cảm thấy bị bỏ rơi",
  "Vì sao bạn khó mở lòng thật sự?",
  "Điều khiến bạn luôn suy nghĩ quá nhiều",
  "Vì sao bạn luôn sợ làm người khác thất vọng?",
  "Điều khiến bạn khó nghỉ ngơi thật sự",
  "Khi áp lực bạn trở thành phiên bản nào?",
  "Điều khiến bạn dễ phòng thủ cảm xúc",
  "Vì sao bạn khó nói ra nhu cầu thật của mình?",
  "Điều khiến bạn luôn cố chịu đựng một mình",
  "Kiểu cảm xúc bạn đã quen chôn giấu từ nhỏ",
  "Vì sao bạn dễ thu hút những mối quan hệ gây tổn thương?",
  "Điều tuổi thơ đang ảnh hưởng đến tình yêu hiện tại",
  "Điều tuổi thơ đang ảnh hưởng đến hôn nhân hiện tại",
  "Điều tuổi thơ đang ảnh hưởng đến cách bạn nuôi dạy con",
  "Vì sao bạn luôn cảm thấy thiếu điều gì đó bên trong?",
  "Điều khiến bạn dễ đánh mất bản thân trong các mối quan hệ",
  "Vì sao bạn luôn cố chứng minh giá trị của mình?",
  "Điều khiến bạn khó cảm thấy hạnh phúc thật sự",
  "Kiểu tổn thương bạn cứ lặp lại trong cuộc đời",
  "Điều khiến bạn khó buông bỏ quá khứ",
  "Vì sao bạn luôn sống theo kỳ vọng người khác?",
  "Điều khiến bạn dễ cạn năng lượng cảm xúc",
  "Điều bạn đang vô thức tự làm đau chính mình",
  "Vì sao bạn khó yêu bản thân thật sự?",
  "Điều khiến bạn luôn cảm thấy mình phải cố nhiều hơn người khác",
  "Điều đứa trẻ bên trong bạn đang cần nhất lúc này",
  "Điều bạn cần học để yêu bản thân hơn",
  "Điều bạn cần buông bỏ để nhẹ lòng hơn",
  "Điều bạn cần tha thứ cho chính mình",
  "Điều bạn cần ngừng cố gắng để được yêu thương",
  "Điều giúp bạn cảm thấy an toàn từ bên trong",
  "Khi nào bạn bắt đầu chữa lành thật sự?",
  "Điều giúp bạn không còn sống quá gồng",
  "Điều giúp bạn mở lòng với cuộc sống trở lại",
  "Điều giúp bạn thoát khỏi mô thức cũ",
  "Điều giúp bạn xây lại giá trị bản thân",
  "Điều giúp bạn ngừng tự làm tổn thương mình",
  "Phiên bản thật của bạn đang muốn sống như thế nào?",
  "Hành trình trưởng thành thật sự của bạn là gì?",
  "Phiên bản chữa lành nhất của bạn sẽ trở thành ai?",
];

// Match the original source editions by printed number and title.
const previewModules = {
  1: "category-childhood-healing-map-74",
  2: "category-childhood-healing-map-72",
  3: "category-childhood-healing-map-73",
  4: "category-family-child-map-336",
  5: "category-childhood-healing-map-69",
  6: "category-childhood-healing-map-70",
  7: "category-childhood-healing-map-71",
  8: "category-childhood-healing-map-66",
  9: "category-childhood-healing-map-67",
  10: "category-childhood-healing-map-68",
  11: "category-family-child-map-335",
  12: "category-childhood-healing-map-65",
  13: "category-self-love-map-64",
  14: "category-childhood-healing-map-64",
  15: "category-self-love-map-65",
  16: "category-childhood-healing-map-63",
  17: "category-self-love-map-63",
  18: "category-childhood-healing-map-124",
  19: "category-self-love-map-62",
  20: "category-childhood-healing-map-62",
  21: "category-family-child-map-333",
  22: "category-self-love-map-61",
  23: "category-childhood-healing-map-61",
  24: "category-family-child-map-332",
  25: "category-family-child-map-331",
  26: "category-childhood-healing-map-129",
  27: "category-self-love-map-92",
  28: "category-self-love-map-95",
  29: "category-self-love-map-94",
  30: "category-self-love-map-93",
  31: "category-childhood-healing-map-103",
  32: "category-childhood-healing-map-102",
  33: "category-self-love-map-33",
  34: "category-childhood-healing-map-104",
  35: "category-childhood-healing-map-106",
  36: "category-childhood-healing-map-105",
  37: "category-childhood-healing-map-109",
  38: "category-childhood-healing-map-108",
  39: "category-childhood-healing-map-107",
  40: "category-childhood-healing-map-111",
  41: "category-childhood-healing-map-110",
  42: "category-childhood-healing-map-113",
  43: "category-childhood-healing-map-112",
  44: "category-childhood-healing-map-115",
  45: "category-childhood-healing-map-114",
  46: "category-childhood-healing-map-118",
  47: "category-childhood-healing-map-117",
  48: "category-childhood-healing-map-116",
  49: "category-self-love-map-97",
  50: "category-self-love-map-96",
  51: "category-childhood-healing-map-119",
  52: "category-family-child-map-343",
  53: "category-self-love-map-98",
  54: "category-childhood-healing-map-120",
  55: "category-childhood-healing-map-121",
  56: "category-family-child-map-344",
  57: "category-self-love-map-99",
  58: "category-self-love-map-101",
  59: "category-self-love-map-100",
  60: "category-self-love-map-102",
};

const activeMaps = makeMaps("childhood-healing").map((map) => {
  const previewModule = previewModules[map.number];
  return {
    ...map,
    title: titles[map.number - 1],
    subtitle: previewModule ? "" : map.subtitle,
    hasPreview: Boolean(previewModule),
    previewModule: previewModule ?? map.previewModule
  };
});

// Keep the earlier archive IDs and source-number metadata for existing data consumers.
export const maps = [
  ...activeMaps,
  {
    "id": "childhood-healing-61",
    "categoryId": "childhood-healing",
    "number": 61,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N SUY NGH\u0128 QU\u00c1 NHI\u1ec0U",
    "subtitle": "Noi dung chuyen sau - MAP nguon 23.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-61",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-62",
    "categoryId": "childhood-healing",
    "number": 62,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N PH\u1ea2I C\u1ed0 M\u1ea0NH M\u1ebc?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 20.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-62",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-63",
    "categoryId": "childhood-healing",
    "number": 63,
    "title": "KHI T\u1ed4N TH\u01af\u01a0NG, B\u1ea0N TH\u01af\u1edcNG PH\u1ea2N \u1ee8NG NH\u01af TH\u1ebe N\u00c0O?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 16.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-63",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-64",
    "categoryId": "childhood-healing",
    "number": 64,
    "title": "\u0110I\u1ec0U TU\u1ed4I TH\u01a0 \u0110\u00c3 L\u1ea4Y \u0110I KH\u1eceI CON NG\u01af\u1edcI TH\u1eacT C\u1ee6A B\u1ea0N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 14.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-64",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-65",
    "categoryId": "childhood-healing",
    "number": 65,
    "title": "KI\u1ec2U \u00c1P L\u1ef0C TU\u1ed4I NH\u1ece \u1ea2NH H\u01af\u1edeNG M\u1ea0NH NH\u1ea4T \u0110\u1ebeN B\u1ea0N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 12.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-65",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-66",
    "categoryId": "childhood-healing",
    "number": 66,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N C\u1ed0 G\u1eaeNG \u0110\u1ec2 \u0110\u01af\u1ee2C C\u00d4NG NH\u1eacN",
    "subtitle": "Noi dung chuyen sau - MAP nguon 8.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-66",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-67",
    "categoryId": "childhood-healing",
    "number": 67,
    "title": "KHI NH\u1ece B\u1ea0N \u0110\u00c3 S\u1ee2 \u0110I\u1ec0U G\u00cc NH\u1ea4T?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 9.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-67",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-68",
    "categoryId": "childhood-healing",
    "number": 68,
    "title": "\u0110I\u1ec0U B\u1ea0N LU\u00d4N MU\u1ed0N N\u00d3I NH\u01afNG CH\u01afA T\u1eeaNG D\u00c1M N\u00d3I RA",
    "subtitle": "Noi dung chuyen sau - MAP nguon 10.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-68",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-69",
    "categoryId": "childhood-healing",
    "number": 69,
    "title": "KHI NH\u1ece B\u1ea0N \u0110\u00c3 H\u1eccC C\u00c1CH S\u1ed0NG \u0110\u1ec2 TH\u00cdCH NGHI NH\u01af TH\u1ebe N\u00c0O?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 5.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-69",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-70",
    "categoryId": "childhood-healing",
    "number": 70,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N C\u1ea2M TH\u1ea4Y M\u00ccNH PH\u1ea2I TR\u01af\u1edeNG TH\u00c0NH QU\u00c1 S\u1edaM",
    "subtitle": "Noi dung chuyen sau - MAP nguon 6.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-70",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-71",
    "categoryId": "childhood-healing",
    "number": 71,
    "title": "C\u1ea2M X\u00daC N\u00c0O B\u1ea0N T\u1eeaNG PH\u1ea2I K\u00ccM N\u00c9N NHI\u1ec0U NH\u1ea4T?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 7.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-71",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-72",
    "categoryId": "childhood-healing",
    "number": 72,
    "title": "\u0110I\u1ec0U B\u1ea0N THI\u1ebeU NH\u1ea4T TRONG TU\u1ed4I TH\u01a0 L\u00c0 G\u00cc?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 2.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-72",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-73",
    "categoryId": "childhood-healing",
    "number": 73,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N C\u1ea2M TH\u1ea4Y KH\u00d4NG \u0110\u1ee6 AN TO\u00c0N KHI C\u00d2N NH\u1ece",
    "subtitle": "Noi dung chuyen sau - MAP nguon 3.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-73",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-74",
    "categoryId": "childhood-healing",
    "number": 74,
    "title": "\u0110\u1ee8A TR\u1eba B\u00caN TRONG B\u1ea0N \u0110\u00c3 S\u1ed0NG TRONG M\u00d4I TR\u01af\u1edcNG C\u1ea2M X\u00daC NH\u01af TH\u1ebe N\u00c0O?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 1.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-74",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-75",
    "categoryId": "childhood-healing",
    "number": 75,
    "title": "PHI\u00caN B\u1ea2N CH\u1eeeA L\u00c0NH V\u00c0 B\u00ccNH Y\u00caN NH\u1ea4T C\u1ee6A B\u1ea0N S\u1ebc TR\u1ede TH\u00c0NH AI?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 60.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-75",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-76",
    "categoryId": "childhood-healing",
    "number": 76,
    "title": "\u0110I\u1ec0U B\u1ea0N C\u1ea6N NG\u1eeaNG C\u1ed0 G\u1eaeNG \u0110\u1ec2 \u0110\u01af\u1ee2C Y\u00caU TH\u01af\u01a0NG",
    "subtitle": "Noi dung chuyen sau - MAP nguon 49.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-76",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-77",
    "categoryId": "childhood-healing",
    "number": 77,
    "title": "V\u00cc SAO B\u1ea0N KH\u00d3 Y\u00caU B\u1ea2N TH\u00c2N TH\u1eacT S\u1ef0?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 44.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-77",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-78",
    "categoryId": "childhood-healing",
    "number": 78,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N C\u1ea2M TH\u1ea4Y M\u00ccNH PH\u1ea2I C\u1ed0 NHI\u1ec0U H\u01a0N NG\u01af\u1edcI KH\u00c1C",
    "subtitle": "Noi dung chuyen sau - MAP nguon 45.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-78",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-79",
    "categoryId": "childhood-healing",
    "number": 79,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N D\u1ec4 C\u1ea0N N\u0102NG L\u01af\u1ee2NG C\u1ea2M X\u00daC",
    "subtitle": "Noi dung chuyen sau - MAP nguon 42.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-79",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-80",
    "categoryId": "childhood-healing",
    "number": 80,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N S\u1ed0NG THEO K\u1ef2 V\u1eccNG NG\u01af\u1edcI KH\u00c1C?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 41.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-80",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-81",
    "categoryId": "childhood-healing",
    "number": 81,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N C\u1ed0 CH\u1ee8NG MINH GI\u00c1 TR\u1eca C\u1ee6A M\u00ccNH?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 37.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-81",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-82",
    "categoryId": "childhood-healing",
    "number": 82,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N KH\u00d3 C\u1ea2M TH\u1ea4Y H\u1ea0NH PH\u00daC TH\u1eacT S\u1ef0",
    "subtitle": "Noi dung chuyen sau - MAP nguon 38.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-82",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-83",
    "categoryId": "childhood-healing",
    "number": 83,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N C\u1ea2M TH\u1ea4Y THI\u1ebeU \u0110I\u1ec0U G\u00cc \u0110\u00d3 B\u00caN TRONG?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 35.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-83",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-84",
    "categoryId": "childhood-healing",
    "number": 84,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N D\u1ec4 \u0110\u00c1NH M\u1ea4T B\u1ea2N TH\u00c2N TRONG C\u00c1C M\u1ed0I QUAN H\u1ec6",
    "subtitle": "Noi dung chuyen sau - MAP nguon 36.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-84",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-85",
    "categoryId": "childhood-healing",
    "number": 85,
    "title": "\u0110I\u1ec0U TU\u1ed4I TH\u01a0 \u0110ANG \u1ea2NH H\u01af\u1edeNG \u0110\u1ebeN C\u00c1CH B\u1ea0N NU\u00d4I D\u1ea0Y CON",
    "subtitle": "Noi dung chuyen sau - MAP nguon 34.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-85",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-86",
    "categoryId": "childhood-healing",
    "number": 86,
    "title": "V\u00cc SAO B\u1ea0N D\u1ec4 THU H\u00daT NH\u1eeeNG M\u1ed0I QUAN H\u1ec6 G\u00c2Y T\u1ed4N TH\u01af\u01a0NG?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 31.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-86",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-87",
    "categoryId": "childhood-healing",
    "number": 87,
    "title": "\u0110I\u1ec0U TU\u1ed4I TH\u01a0 \u0110ANG \u1ea2NH H\u01af\u1edeNG \u0110\u1ebeN T\u00ccNH Y\u00caU HI\u1ec6N T\u1ea0I",
    "subtitle": "Noi dung chuyen sau - MAP nguon 32.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-87",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-88",
    "categoryId": "childhood-healing",
    "number": 88,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N C\u1ed0 CH\u1ecaU \u0110\u1ef0NG M\u1ed8T M\u00ccNH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 29.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-88",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-89",
    "categoryId": "childhood-healing",
    "number": 89,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N D\u1ec4 PH\u00d2NG TH\u1ee6 C\u1ea2M X\u00daC",
    "subtitle": "Noi dung chuyen sau - MAP nguon 27.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-89",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-90",
    "categoryId": "childhood-healing",
    "number": 90,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N SUY NGH\u0128 QU\u00c1 NHI\u1ec0U?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 23.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-90",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-91",
    "categoryId": "childhood-healing",
    "number": 91,
    "title": "V\u00cc SAO B\u1ea0N KH\u00d3 TIN T\u01af\u1edeNG NG\u01af\u1edcI KH\u00c1C HO\u00c0N TO\u00c0N?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 19.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-91",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-92",
    "categoryId": "childhood-healing",
    "number": 92,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N PH\u1ea2I C\u1ed0 M\u1ea0NH M\u1ebc",
    "subtitle": "Noi dung chuyen sau - MAP nguon 20.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-92",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-93",
    "categoryId": "childhood-healing",
    "number": 93,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N MU\u1ed0N KI\u1ec2M SO\u00c1T M\u1eccI TH\u1ee8",
    "subtitle": "Noi dung chuyen sau - MAP nguon 18.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-93",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-94",
    "categoryId": "childhood-healing",
    "number": 94,
    "title": "\u0110I\u1ec0U TU\u1ed4I TH\u01a0 \u0110\u00c3 L\u1ea4Y \u0110I KH\u1eceI CON NG\u01af\u1edcI TH\u1eacT C\u1ee6A B\u1ea0N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 14.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-94",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-95",
    "categoryId": "childhood-healing",
    "number": 95,
    "title": "KI\u1ec2U \u00c1P L\u1ef0C TU\u1ed4I NH\u1ece \u1ea2NH H\u01af\u1edeNG M\u1ea0NH NH\u1ea4T \u0110\u1ebeN B\u1ea0N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 12.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-95",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-96",
    "categoryId": "childhood-healing",
    "number": 96,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N PH\u1ea2I TR\u01af\u1edeNG TH\u00c0NH QU\u00c1 S\u1edaM",
    "subtitle": "Noi dung chuyen sau - MAP nguon 6.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-96",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-97",
    "categoryId": "childhood-healing",
    "number": 97,
    "title": "KHI NH\u1ece B\u1ea0N \u0110\u00c3 S\u1ee2 \u0110I\u1ec0U G\u00cc NH\u1ea4T?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 9.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-97",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-98",
    "categoryId": "childhood-healing",
    "number": 98,
    "title": "KHI NH\u1ece B\u1ea0N \u0110\u00c3 H\u1eccC C\u00c1CH S\u1ed0NG \u0110\u1ec2 TH\u00cdCH NGHI NH\u01af TH\u1ebe N\u00c0O?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 5.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-98",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-99",
    "categoryId": "childhood-healing",
    "number": 99,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N C\u1ea2M TH\u1ea4Y KH\u00d4NG \u0110\u1ee6 AN TO\u00c0N KHI C\u00d2N NH\u1ece",
    "subtitle": "Noi dung chuyen sau - MAP nguon 3.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-99",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-100",
    "categoryId": "childhood-healing",
    "number": 100,
    "title": "\u0110\u1ee8A TR\u1eba B\u00caN TRONG B\u1ea0N \u0110\u00c3 S\u1ed0NG TRONG M\u00d4I TR\u01af\u1edcNG C\u1ea2M X\u00daC NH\u01af TH\u1ebe N\u00c0O?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 1.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-100",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-101",
    "categoryId": "childhood-healing",
    "number": 101,
    "title": "\u0110I\u1ec0U B\u1ea0N THI\u1ebeU NH\u1ea4T TRONG TU\u1ed4I TH\u01a0 L\u00c0 G\u00cc?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 2.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-101",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-102",
    "categoryId": "childhood-healing",
    "number": 102,
    "title": "\u0110I\u1ec0U TU\u1ed4I TH\u01a0 \u0110ANG \u1ea2NH H\u01af\u1edeNG \u0110\u1ebeN T\u00ccNH Y\u00caU HI\u1ec6N T\u1ea0I",
    "subtitle": "Noi dung chuyen sau - MAP nguon 32.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-102",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-103",
    "categoryId": "childhood-healing",
    "number": 103,
    "title": "V\u00cc SAO B\u1ea0N D\u1ec4 THU H\u00daT NH\u1eeeNG M\u1ed0I QUAN H\u1ec6 G\u00c2Y T\u1ed4N TH\u01af\u01a0NG?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 31.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-103",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-104",
    "categoryId": "childhood-healing",
    "number": 104,
    "title": "\u0110I\u1ec0U TU\u1ed4I TH\u01a0 \u0110ANG \u1ea2NH H\u01af\u1edeNG \u0110\u1ebeN C\u00c1CH B\u1ea0N NU\u00d4I D\u1ea0Y CON",
    "subtitle": "Noi dung chuyen sau - MAP nguon 34.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-104",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-105",
    "categoryId": "childhood-healing",
    "number": 105,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N D\u1ec4 \u0110\u00c1NH M\u1ea4T B\u1ea2N TH\u00c2N TRONG C\u00c1C M\u1ed0I QUAN H\u1ec6",
    "subtitle": "Noi dung chuyen sau - MAP nguon 36.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-105",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-106",
    "categoryId": "childhood-healing",
    "number": 106,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N C\u1ea2M TH\u1ea4Y THI\u1ebeU \u0110I\u1ec0U G\u00cc \u0110\u00d3 B\u00caN TRONG?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 35.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-106",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-107",
    "categoryId": "childhood-healing",
    "number": 107,
    "title": "KI\u1ec2U T\u1ed4N TH\u01af\u01a0NG B\u1ea0N C\u1ee8 L\u1eb6P L\u1ea0I TRONG CU\u1ed8C \u0110\u1edcI",
    "subtitle": "Noi dung chuyen sau - MAP nguon 39.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-107",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-108",
    "categoryId": "childhood-healing",
    "number": 108,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N KH\u00d3 C\u1ea2M TH\u1ea4Y H\u1ea0NH PH\u00daC TH\u1eacT S\u1ef0",
    "subtitle": "Noi dung chuyen sau - MAP nguon 38.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-108",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-109",
    "categoryId": "childhood-healing",
    "number": 109,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N C\u1ed0 CH\u1ee8NG MINH GI\u00c1 TR\u1eca C\u1ee6A M\u00ccNH?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 37.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-109",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-110",
    "categoryId": "childhood-healing",
    "number": 110,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N S\u1ed0NG THEO K\u1ef2 V\u1eccNG NG\u01af\u1edcI KH\u00c1C?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 41.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-110",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-111",
    "categoryId": "childhood-healing",
    "number": 111,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N KH\u00d3 BU\u00d4NG B\u1ece QU\u00c1 KH\u1ee8",
    "subtitle": "Noi dung chuyen sau - MAP nguon 40.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-111",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-112",
    "categoryId": "childhood-healing",
    "number": 112,
    "title": "\u0110I\u1ec0U B\u1ea0N \u0110ANG V\u00d4 TH\u1ee8C T\u1ef0 L\u00c0M \u0110AU CH\u00cdNH M\u00ccNH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 43.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-112",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-113",
    "categoryId": "childhood-healing",
    "number": 113,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N D\u1ec4 C\u1ea0N N\u0102NG L\u01af\u1ee2NG C\u1ea2M X\u00daC",
    "subtitle": "Noi dung chuyen sau - MAP nguon 42.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-113",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-114",
    "categoryId": "childhood-healing",
    "number": 114,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N C\u1ea2M TH\u1ea4Y M\u00ccNH PH\u1ea2I C\u1ed0 NHI\u1ec0U H\u01a0N NG\u01af\u1edcI KH\u00c1C",
    "subtitle": "Noi dung chuyen sau - MAP nguon 45.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-114",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-115",
    "categoryId": "childhood-healing",
    "number": 115,
    "title": "V\u00cc SAO B\u1ea0N KH\u00d3 Y\u00caU B\u1ea2N TH\u00c2N TH\u1eacT S\u1ef0?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 44.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-115",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-116",
    "categoryId": "childhood-healing",
    "number": 116,
    "title": "\u0110I\u1ec0U B\u1ea0N C\u1ea6N BU\u00d4NG B\u1ece \u0110\u1ec2 NH\u1eb8 L\u00d2NG H\u01a0N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 48.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-116",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-117",
    "categoryId": "childhood-healing",
    "number": 117,
    "title": "\u0110I\u1ec0U B\u1ea0N C\u1ea6N H\u1eccC \u0110\u1ec2 Y\u00caU B\u1ea2N TH\u00c2N H\u01a0N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 47.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-117",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-118",
    "categoryId": "childhood-healing",
    "number": 118,
    "title": "\u0110I\u1ec0U \u0110\u1ee8A TR\u1eba B\u00caN TRONG B\u1ea0N \u0110ANG C\u1ea6N NH\u1ea4T L\u00daC N\u00c0Y",
    "subtitle": "Noi dung chuyen sau - MAP nguon 46.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-118",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-119",
    "categoryId": "childhood-healing",
    "number": 119,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N C\u1ea2M TH\u1ea4Y AN TO\u00c0N T\u1eea B\u00caN TRONG",
    "subtitle": "Noi dung chuyen sau - MAP nguon 51.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-119",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-120",
    "categoryId": "childhood-healing",
    "number": 120,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N M\u1ede L\u00d2NG V\u1edaI CU\u1ed8C S\u1ed0NG TR\u1ede L\u1ea0I",
    "subtitle": "Noi dung chuyen sau - MAP nguon 54.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-120",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-121",
    "categoryId": "childhood-healing",
    "number": 121,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N THO\u00c1T KH\u1eceI M\u00d4 TH\u1ee8C C\u0168",
    "subtitle": "Noi dung chuyen sau - MAP nguon 55.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-121",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-122",
    "categoryId": "childhood-healing",
    "number": 122,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N \u0110\u1eb6T NG\u01af\u1edcI KH\u00c1C L\u00caN TR\u01af\u1edaC B\u1ea2N TH\u00c2N?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 4.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-122",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-123",
    "categoryId": "childhood-healing",
    "number": 123,
    "title": "\u0110I\u1ec0U B\u1ea0N \u0110\u00c3 \u0110\u00c1NH M\u1ea4T \u0110\u1ec2 \u0110\u01af\u1ee2C CH\u1ea4P NH\u1eacN",
    "subtitle": "Noi dung chuyen sau - MAP nguon 8.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-123",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-124",
    "categoryId": "childhood-healing",
    "number": 124,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N MU\u1ed0N KI\u1ec2M SO\u00c1T M\u1eccI TH\u1ee8?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 18.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-124",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-125",
    "categoryId": "childhood-healing",
    "number": 125,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N S\u1ee2 M\u00ccNH KH\u00d4NG \u0110\u1ee6 T\u1ed0T?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 20.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-125",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-126",
    "categoryId": "childhood-healing",
    "number": 126,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N SUY NGH\u0128 QU\u00c1 NHI\u1ec0U",
    "subtitle": "Noi dung chuyen sau - MAP nguon 21.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-126",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-127",
    "categoryId": "childhood-healing",
    "number": 127,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N T\u1ef0 T\u1ea0O \u00c1P L\u1ef0C CHO CH\u00cdNH M\u00ccNH?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 24.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-127",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-128",
    "categoryId": "childhood-healing",
    "number": 128,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N D\u1ec4 T\u1ef0 TR\u00c1CH B\u1ea2N TH\u00c2N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 23.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-128",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-129",
    "categoryId": "childhood-healing",
    "number": 129,
    "title": "KHI \u00c1P L\u1ef0C B\u1ea0N TR\u1ede TH\u00c0NH PHI\u00caN B\u1ea2N N\u00c0O?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 26.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-129",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-130",
    "categoryId": "childhood-healing",
    "number": 130,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N KH\u00d3 S\u1ed0NG TH\u1eacT V\u1edaI C\u1ea2M X\u00daC",
    "subtitle": "Noi dung chuyen sau - MAP nguon 25.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-130",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-131",
    "categoryId": "childhood-healing",
    "number": 131,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N C\u1ea2M TH\u1ea4Y M\u00ccNH KH\u00d4NG X\u1ee8NG \u0110\u00c1NG?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 28.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-131",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-132",
    "categoryId": "childhood-healing",
    "number": 132,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N PH\u00d2NG TH\u1ee6 C\u1ea2M X\u00daC",
    "subtitle": "Noi dung chuyen sau - MAP nguon 27.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-132",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-133",
    "categoryId": "childhood-healing",
    "number": 133,
    "title": "KI\u1ec2U C\u1ea2M X\u00daC B\u1ea0N \u0110\u00c3 CH\u00d4N GI\u1ea4U QU\u00c1 L\u00c2U",
    "subtitle": "Noi dung chuyen sau - MAP nguon 30.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-133",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-134",
    "categoryId": "childhood-healing",
    "number": 134,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N LU\u00d4N S\u1ed0NG B\u1eb0NG TR\u00c1CH NHI\u1ec6M H\u01a0N LINH H\u1ed2N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 29.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-134",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-135",
    "categoryId": "childhood-healing",
    "number": 135,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N D\u1ea6N \u0110\u00c1NH M\u1ea4T CH\u00cdNH M\u00ccNH TRONG C\u00c1C M\u1ed0I QUAN H\u1ec6",
    "subtitle": "Noi dung chuyen sau - MAP nguon 32.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-135",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-136",
    "categoryId": "childhood-healing",
    "number": 136,
    "title": "VI\u1ec6C LU\u00d4N C\u1ed0 G\u1eaeNG \u0110\u1ec2 \u0110\u01af\u1ee2C Y\u00caU \u0110ANG L\u00c0M B\u1ea0N KI\u1ec6T S\u1ee8C \u0110I\u1ec0U G\u00cc?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 31.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-136",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-137",
    "categoryId": "childhood-healing",
    "number": 137,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N KH\u00d3 C\u1ea2M TH\u1ea4Y M\u00ccNH \u0110\u01af\u1ee2C Y\u00caU \u0110\u00daNG C\u00c1CH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 34.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-137",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-138",
    "categoryId": "childhood-healing",
    "number": 138,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N THU H\u00daT NH\u1eeeNG M\u1ed0I QUAN H\u1ec6 KHI\u1ebeN M\u00ccNH T\u1ed4N TH\u01af\u01a0NG?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 33.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-138",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-139",
    "categoryId": "childhood-healing",
    "number": 139,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N KH\u00d3 C\u1ea2M TH\u1ea4Y H\u1ea0NH PH\u00daC TH\u1eacT S\u1ef0",
    "subtitle": "Noi dung chuyen sau - MAP nguon 36.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-139",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-140",
    "categoryId": "childhood-healing",
    "number": 140,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N S\u1ed0NG B\u1eb0NG LO L\u1eaeNG H\u01a0N B\u00ccNH AN?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 35.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-140",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-141",
    "categoryId": "childhood-healing",
    "number": 141,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N C\u1ea2M TH\u1ea4Y M\u00ccNH PH\u1ea2I C\u1ed0 NHI\u1ec0U H\u01a0N NG\u01af\u1edcI KH\u00c1C?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 37.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-141",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-142",
    "categoryId": "childhood-healing",
    "number": 142,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N KH\u00d3 NGH\u1ec8 NG\u01a0I M\u00c0 KH\u00d4NG TH\u1ea4Y C\u00d3 L\u1ed6I",
    "subtitle": "Noi dung chuyen sau - MAP nguon 38.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-142",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-143",
    "categoryId": "childhood-healing",
    "number": 143,
    "title": "V\u00cc SAO B\u1ea0N LU\u00d4N \u0110\u1eb6T GI\u00c1 TR\u1eca B\u1ea2N TH\u00c2N PH\u1ee4 THU\u1ed8C V\u00c0O NG\u01af\u1edcI KH\u00c1C?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 39.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-143",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-144",
    "categoryId": "childhood-healing",
    "number": 144,
    "title": "\u0110I\u1ec0U KHI\u1ebeN B\u1ea0N D\u1ec4 C\u1ea0N N\u0102NG L\u01af\u1ee2NG C\u1ea2M X\u00daC",
    "subtitle": "Noi dung chuyen sau - MAP nguon 40.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-144",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-145",
    "categoryId": "childhood-healing",
    "number": 145,
    "title": "V\u00cc SAO B\u1ea0N KH\u00d3 TIN R\u1eb0NG M\u00ccNH X\u1ee8NG \u0110\u00c1NG \u0110\u01af\u1ee2C H\u1ea0NH PH\u00daC?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 41.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-145",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-146",
    "categoryId": "childhood-healing",
    "number": 146,
    "title": "\u0110I\u1ec0U B\u1ea0N TH\u1eacT S\u1ef0 C\u1ea6N HI\u1ec2U \u0110\u1ec2 B\u1eaeT \u0110\u1ea6U Y\u00caU L\u1ea0I B\u1ea2N TH\u00c2N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 45.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-146",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-147",
    "categoryId": "childhood-healing",
    "number": 147,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N D\u00c1M L\u00c0 CH\u00cdNH M\u00ccNH H\u01a0N",
    "subtitle": "Noi dung chuyen sau - MAP nguon 54.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-147",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-148",
    "categoryId": "childhood-healing",
    "number": 148,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N X\u00c2Y L\u1ea0I C\u1ea2M GI\u00c1C AN TO\u00c0N T\u1eea B\u00caN TRONG",
    "subtitle": "Noi dung chuyen sau - MAP nguon 51.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-148",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-149",
    "categoryId": "childhood-healing",
    "number": 149,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N KH\u00d4NG C\u00d2N S\u1ed0NG QU\u00c1 G\u1ed2NG",
    "subtitle": "Noi dung chuyen sau - MAP nguon 53.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-149",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-150",
    "categoryId": "childhood-healing",
    "number": 150,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N H\u1eccC C\u00c1CH NH\u1eacN Y\u00caU TH\u01af\u01a0NG L\u00c0NH M\u1ea0NH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 55.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-150",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-151",
    "categoryId": "childhood-healing",
    "number": 151,
    "title": "KHI N\u00c0O H\u00c0NH TR\u00ccNH Y\u00caU L\u1ea0I CH\u00cdNH M\u00ccNH TH\u1eacT S\u1ef0 B\u1eaeT \u0110\u1ea6U?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 52.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-151",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-152",
    "categoryId": "childhood-healing",
    "number": 152,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N THO\u00c1T KH\u1eceI PHI\u00caN B\u1ea2N S\u1ed0NG \u0110\u1ec2 \u0110\u01af\u1ee2C C\u00d4NG NH\u1eacN",
    "subtitle": "Noi dung chuyen sau - MAP nguon 57.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-152",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-153",
    "categoryId": "childhood-healing",
    "number": 153,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N X\u00c2Y L\u1ea0I GI\u00c1 TR\u1eca B\u1ea2N TH\u00c2N T\u1eea B\u00caN TRONG",
    "subtitle": "Noi dung chuyen sau - MAP nguon 56.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-153",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-154",
    "categoryId": "childhood-healing",
    "number": 154,
    "title": "H\u00c0NH TR\u00ccNH TR\u01af\u1edeNG TH\u00c0NH TH\u1eacT S\u1ef0 C\u1ee6A LINH H\u1ed2N B\u1ea0N L\u00c0 G\u00cc?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 59.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-154",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-155",
    "categoryId": "childhood-healing",
    "number": 155,
    "title": "PHI\u00caN B\u1ea2N B\u00ccNH Y\u00caN V\u00c0 Y\u00caU B\u1ea2N TH\u00c2N NH\u1ea4T C\u1ee6A B\u1ea0N S\u1ebc S\u1ed0NG RA SAO?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 58.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-155",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-156",
    "categoryId": "childhood-healing",
    "number": 156,
    "title": "PHI\u00caN B\u1ea2N T\u1ef0 DO, CH\u1eeeA L\u00c0NH V\u00c0 H\u1ea0NH PH\u00daC NH\u1ea4T C\u1ee6A B\u1ea0N S\u1ebc TR\u1ede TH\u00c0NH AI?",
    "subtitle": "Noi dung chuyen sau - MAP nguon 60.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-156",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-157",
    "categoryId": "childhood-healing",
    "number": 157,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N KH\u00d4NG C\u00d2N S\u1ed0NG QU\u00c1 G\u1ed2NG",
    "subtitle": "Noi dung chuyen sau - MAP nguon 53.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-157",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-158",
    "categoryId": "childhood-healing",
    "number": 158,
    "title": "\u0110I\u1ec0U GI\u00daP B\u1ea0N D\u00c1M S\u1ed0NG L\u00c0 CH\u00cdNH M\u00ccNH",
    "subtitle": "Noi dung chuyen sau - MAP nguon 54.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-158",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  },
  {
    "id": "childhood-healing-159",
    "categoryId": "childhood-healing",
    "number": 159,
    "title": "\u0110I\u1ec0U KHI\u1ebeN HAI NG\u01af\u1edcI T\u1eeaNG B\u1eca H\u00daT V\u1ec0 PH\u00cdA NHAU",
    "subtitle": "Noi dung chuyen sau - MAP nguon 2.",
    "hasPreview": true,
    "previewModule": "category-childhood-healing-map-159",
    "tags": [
      "Chua lanh tuoi tho",
      "Cam xuc"
    ]
  }
];
