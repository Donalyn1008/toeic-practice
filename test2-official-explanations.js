window.TEST2_OFFICIAL_EXPLANATIONS = (() => {
  const parse = (text) => Object.fromEntries(text.split(',').map((part) => {
    const [n, a] = part.trim().split(':');
    return [n, a];
  }));
  const image = (page) => `test2_explanations/page_${String(page).padStart(2, "0")}.png`;
  const buildMap = () => {
    const map = {};
    const single = (start, end, page) => { for (let n = start; n <= end; n += 1) map[n] = { end: n, images: [image(page)] }; };
    const group = (start, end, pages) => {
      const images = [].concat(pages).map(image);
      for (let n = start; n <= end; n += 1) map[n] = { end, images: n === end ? images : [] };
    };
    single(1,10,1); single(11,21,2); single(22,31,3);
[[32,34,4],[35,37,4],[38,40,4],[41,43,4],[44,46,5],[47,49,5],[50,52,5],[53,55,6],[56,58,6],[59,61,6],[62,64,7],[65,67,7],[68,70,7],[71,73,8],[74,76,8],[77,79,8],[80,82,8],[83,85,9],[86,88,9],[89,91,9],[92,94,10],[95,97,10],[98,100,10]].forEach(([s,e,p]) => group(s,e,p));
single(101,120,11); single(121,130,12);
[[131,134,12],[135,138,13],[139,142,13],[143,146,13],[147,148,14],[149,150,14],[151,153,14],[154,157,14],[158,159,15],[160,162,15],[163,166,15],[167,168,16],[169,171,16],[172,175,16],[176,180,17],[181,185,17],[186,190,18],[191,195,19],[196,200,20]].forEach(([s,e,p]) => group(s,e,p));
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
  const listening = parse('1:D,2:C,3:B,4:D,5:A,6:B,7:A,8:B,9:C,10:B,11:A,12:C,13:A,14:C,15:B,16:C,17:B,18:A,19:C,20:A,21:C,22:B,23:C,24:B,25:A,26:B,27:B,28:A,29:C,30:C,31:A,32:D,33:B,34:C,35:A,36:A,37:C,38:C,39:D,40:C,41:D,42:C,43:B,44:C,45:B,46:D,47:A,48:D,49:C,50:B,51:A,52:C,53:A,54:A,55:C,56:A,57:B,58:A,59:D,60:A,61:D,62:D,63:C,64:B,65:D,66:B,67:B,68:C,69:C,70:B,71:A,72:C,73:D,74:B,75:A,76:B,77:C,78:D,79:C,80:D,81:A,82:D,83:D,84:B,85:A,86:A,87:B,88:C,89:C,90:D,91:B,92:A,93:D,94:B,95:D,96:C,97:A,98:B,99:C,100:D');
  const reading = parse('101:D,102:B,103:C,104:D,105:D,106:C,107:B,108:A,109:C,110:A,111:B,112:C,113:B,114:B,115:D,116:C,117:B,118:A,119:D,120:C,121:C,122:B,123:D,124:B,125:A,126:D,127:B,128:C,129:D,130:B,131:B,132:D,133:D,134:A,135:C,136:B,137:B,138:A,139:C,140:D,141:B,142:A,143:A,144:C,145:A,146:D,147:D,148:B,149:C,150:B,151:B,152:B,153:A,154:B,155:A,156:B,157:D,158:C,159:A,160:B,161:D,162:D,163:C,164:D,165:B,166:A,167:A,168:B,169:A,170:D,171:B,172:B,173:D,174:B,175:C,176:D,177:C,178:B,179:D,180:D,181:B,182:B,183:A,184:C,185:B,186:A,187:A,188:D,189:A,190:B,191:C,192:D,193:B,194:D,195:C,196:B,197:C,198:B,199:D,200:D');
  return { listening: entries(listening), reading: entries(reading) };
})();
window.TEST_OFFICIAL_EXPLANATIONS = window.TEST2_OFFICIAL_EXPLANATIONS;
