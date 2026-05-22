window.TEST2_DATA = (() => {
  const img = (n) => `test2_assets/page_${String(n).padStart(2, "0")}.png`;
  const makeQuestion = (number, part, page, optionCount = 4) => ({
    number,
    part,
    pageImage: img(page),
    prompt: `請看題本截圖作答：第 ${number} 題`,
    options: ["A", "B", "C", "D"].slice(0, optionCount),
    answer: null,
    explanation: ""
  });

  const range = (start, end, part, page, optionCount = 4) =>
    Array.from({ length: end - start + 1 }, (_, i) => makeQuestion(start + i, part, page, optionCount));

  const listening = [
    ...range(1, 2, "Part 1", 1),
    ...range(3, 6, "Part 1", 2),
    ...range(7, 31, "Part 2", 3, 3),
    ...range(32, 43, "Part 3", 3),
    ...range(44, 64, "Part 3", 4),
    ...range(65, 70, "Part 3", 5),
    ...range(71, 82, "Part 4", 5),
    ...range(83, 100, "Part 4", 6)
  ];

  const reading = [
    ...range(101, 120, "Part 5", 7),
    ...range(121, 130, "Part 5", 8),
    ...range(131, 134, "Part 6", 8),
    ...range(135, 138, "Part 6", 9),
    ...range(139, 142, "Part 6", 9),
    ...range(143, 146, "Part 6", 10),
    ...range(147, 148, "Part 7", 10),
    ...range(149, 150, "Part 7", 11),
    ...range(151, 153, "Part 7", 11),
    ...range(154, 157, "Part 7", 12),
    ...range(158, 159, "Part 7", 12),
    ...range(160, 162, "Part 7", 13),
    ...range(163, 166, "Part 7", 13),
    ...range(167, 168, "Part 7", 14),
    ...range(169, 171, "Part 7", 14),
    ...range(172, 175, "Part 7", 15),
    ...range(176, 180, "Part 7", 16),
    ...range(181, 185, "Part 7", 17),
    ...range(186, 190, "Part 7", 18),
    ...range(191, 195, "Part 7", 19),
    ...range(196, 200, "Part 7", 20)
  ];

  return {
    listening: {
      title: "Test 2 聽力練習",
      mode: "listening",
      audio: "test2_listening_audio.mp3",
      questions: listening
    },
    reading: {
      title: "Test 2 閱讀練習",
      mode: "reading",
      questions: reading
    }
  };
})();
