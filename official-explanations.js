window.OFFICIAL_EXPLANATIONS = (() => {
  const parse = (text) => Object.fromEntries(text.split(',').map((part) => {
    const [n, a] = part.trim().split(':');
    return [n, a];
  }));
  const image = (page) => `test1_reading_explanations/page_${String(page).padStart(2, "0")}.png`;
  const buildMap = () => {
    const map = {};
    const single = (start, end, page) => { for (let n = start; n <= end; n += 1) map[n] = { end: n, images: [image(page)] }; };
    const group = (start, end, pages) => {
      const images = [].concat(pages).map(image);
      for (let n = start; n <= end; n += 1) map[n] = { end, images: n === end ? images : [] };
    };
    single(101,103,1); single(104,122,2); single(123,130,3);
[[131,134,3],[135,138,4],[139,142,4],[143,146,5],[147,148,5],[149,150,5],[151,152,6],[153,155,6],[156,157,6],[158,160,7],[161,164,7],[165,168,8],[169,171,8],[172,175,8],[176,180,9],[181,185,9],[186,190,10],[191,195,10],[196,200,10]].forEach(([s,e,p]) => group(s,e,p));
    return map;
  };
  const map = buildMap();
  const entries = (answers) => Object.fromEntries(Object.entries(answers).map(([number, answer]) => {
    const n = Number(number);
    const detail = map[n] || {};
    const waiting = detail.end && detail.end !== n && !detail.images?.length;
    return [number, {
      answer,
      explanation: waiting ? `本題組的翻譯、解析與辭彙會顯示在第 ${detail.end} 題。` : "詳解、翻譯與辭彙請看下方截圖。",
      ...(detail.images?.length === 1 ? { explanationImage: detail.images[0] } : {}),
      ...(detail.images?.length > 1 ? { explanationImages: detail.images } : {})
    }];
  }));
  const answers = parse('101:C,102:C,103:B,104:A,105:A,106:C,107:C,108:C,109:D,110:C,111:B,112:B,113:C,114:A,115:C,116:A,117:D,118:A,119:A,120:D,121:C,122:D,123:C,124:B,125:B,126:B,127:B,128:C,129:B,130:D,131:D,132:C,133:D,134:B,135:C,136:B,137:D,138:A,139:B,140:A,141:C,142:D,143:D,144:B,145:A,146:D,147:D,148:C,149:B,150:C,151:C,152:D,153:B,154:A,155:C,156:A,157:D,158:B,159:C,160:B,161:B,162:A,163:C,164:D,165:C,166:B,167:A,168:B,169:A,170:D,171:B,172:D,173:A,174:D,175:C,176:B,177:D,178:A,179:C,180:A,181:C,182:B,183:D,184:B,185:A,186:D,187:A,188:B,189:B,190:D,191:A,192:B,193:C,194:D,195:D,196:C,197:C,198:C,199:D,200:D');
  return entries(answers);
})();

