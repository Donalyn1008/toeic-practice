window.TEST3_OFFICIAL_EXPLANATIONS = (() => {
  const parse = (text) => Object.fromEntries(text.split(',').map((part) => {
    const [n, a] = part.trim().split(':');
    return [n, a];
  }));
  const image = (page) => `test3_explanations/page_${String(page).padStart(2, "0")}.png`;
  const buildMap = () => {
    const map = {};
    const single = (start, end, page) => { for (let n = start; n <= end; n += 1) map[n] = { end: n, images: [image(page)] }; };
    const group = (start, end, pages) => {
      const images = [].concat(pages).map(image);
      for (let n = start; n <= end; n += 1) map[n] = { end, images: n === end ? images : [] };
    };
    single(1,4,1); single(5,15,2); single(16,27,3); single(28,31,4);
[[32,34,4],[35,37,4],[38,40,5],[41,43,5],[44,46,5],[47,49,5],[50,52,6],[53,55,6],[56,58,7],[59,61,7],[62,64,7],[65,67,7],[68,70,8],[71,73,8],[74,76,8],[77,79,9],[80,82,9],[83,85,9],[86,88,9],[89,91,10],[92,94,10],[95,97,11],[98,100,11]].forEach(([s,e,p]) => group(s,e,p));
single(101,110,11); single(111,130,12);
[[131,134,13],[135,138,13],[139,142,13],[143,146,14],[147,148,14],[149,150,14],[151,152,14],[153,154,15],[155,157,15],[158,160,15],[161,163,16],[164,167,16],[168,171,17],[172,175,17],[176,180,18],[181,185,18],[186,190,19],[191,195,19],[196,200,[20,21]]].forEach(([s,e,p]) => group(s,e,p));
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
  const listening = parse('1:B,2:A,3:B,4:A,5:D,6:C,7:B,8:A,9:B,10:B,11:A,12:B,13:A,14:C,15:B,16:B,17:C,18:C,19:A,20:C,21:C,22:B,23:C,24:A,25:C,26:A,27:C,28:A,29:B,30:A,31:B,32:B,33:A,34:D,35:B,36:C,37:C,38:D,39:B,40:C,41:D,42:B,43:B,44:C,45:D,46:A,47:B,48:A,49:C,50:D,51:C,52:D,53:A,54:D,55:A,56:C,57:A,58:A,59:B,60:C,61:A,62:B,63:D,64:C,65:D,66:B,67:A,68:B,69:D,70:C,71:A,72:C,73:B,74:A,75:D,76:C,77:B,78:A,79:C,80:D,81:A,82:D,83:C,84:B,85:A,86:D,87:C,88:B,89:C,90:A,91:D,92:D,93:C,94:B,95:D,96:B,97:B,98:A,99:D,100:B');
  const reading = parse('101:B,102:D,103:B,104:A,105:B,106:C,107:B,108:C,109:B,110:C,111:D,112:C,113:C,114:C,115:C,116:B,117:B,118:C,119:B,120:C,121:C,122:B,123:A,124:C,125:D,126:C,127:C,128:B,129:D,130:B,131:B,132:D,133:D,134:A,135:C,136:D,137:D,138:A,139:A,140:C,141:B,142:A,143:A,144:C,145:D,146:A,147:C,148:D,149:C,150:C,151:C,152:D,153:B,154:C,155:D,156:A,157:B,158:D,159:C,160:B,161:B,162:A,163:B,164:B,165:C,166:A,167:B,168:C,169:B,170:B,171:B,172:B,173:C,174:C,175:C,176:D,177:B,178:C,179:A,180:B,181:D,182:C,183:A,184:C,185:D,186:C,187:D,188:B,189:B,190:D,191:D,192:D,193:D,194:D,195:B,196:C,197:C,198:A,199:C,200:B');
  return { listening: entries(listening), reading: entries(reading) };
})();
window.TEST_OFFICIAL_EXPLANATIONS = window.TEST3_OFFICIAL_EXPLANATIONS;
