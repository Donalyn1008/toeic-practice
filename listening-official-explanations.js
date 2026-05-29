window.LISTENING_OFFICIAL_EXPLANATIONS = (() => {
  const parse = (text) => Object.fromEntries(text.split(',').map((part) => {
    const [n, a] = part.trim().split(':');
    return [n, a];
  }));
  const image = (page) => `test1_listening_explanations/page_${String(page).padStart(2, "0")}.png`;
  const buildMap = () => {
    const map = {};
    const single = (start, end, page) => { for (let n = start; n <= end; n += 1) map[n] = { end: n, images: [image(page)] }; };
    const group = (start, end, pages) => {
      const images = [].concat(pages).map(image);
      for (let n = start; n <= end; n += 1) map[n] = { end, images: n === end ? images : [] };
    };
    single(1,9,1); single(10,20,2); single(21,31,3);
[[32,34,4],[35,37,4],[38,40,4],[41,43,4],[44,46,5],[47,49,5],[50,52,5],[53,55,6],[56,58,6],[59,61,6],[62,64,7],[65,67,7],[68,70,7],[71,73,8],[74,76,8],[77,79,8],[80,82,8],[83,85,9],[86,88,9],[89,91,9],[92,94,10],[95,97,10],[98,100,10]].forEach(([s,e,p]) => group(s,e,p));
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
  const answers = parse('1:C,2:A,3:D,4:D,5:B,6:C,7:A,8:B,9:C,10:B,11:C,12:A,13:B,14:B,15:B,16:C,17:C,18:B,19:A,20:B,21:A,22:C,23:A,24:B,25:A,26:A,27:C,28:B,29:A,30:C,31:C,32:A,33:B,34:B,35:C,36:B,37:A,38:D,39:B,40:A,41:A,42:B,43:D,44:C,45:A,46:A,47:D,48:D,49:B,50:C,51:D,52:B,53:B,54:C,55:C,56:A,57:D,58:A,59:D,60:C,61:B,62:C,63:A,64:D,65:D,66:B,67:A,68:B,69:A,70:D,71:C,72:B,73:C,74:D,75:B,76:B,77:C,78:A,79:A,80:B,81:D,82:C,83:C,84:A,85:B,86:A,87:A,88:D,89:C,90:B,91:A,92:A,93:D,94:D,95:B,96:D,97:D,98:B,99:C,100:B');
  return entries(answers);
})();

