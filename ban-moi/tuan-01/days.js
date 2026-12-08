// Nội dung 7 ngày – Unit 1 "How we live" (SB tr.10–13, WB tr.4–7)
window.WEEK = { id: 'tuan-01', num: 1, title: 'Thám tử nhà cửa', unit: 'Unit 1 – How we live' };
// Chỉ dùng kiến thức trong tài liệu tuần 01.
const W = (word, ipa, vi, ex, exVi, o) => Object.assign({ type: 'word', word, ipa, vi, ex, exVi }, o || {});
const Q = (title, items, o) => Object.assign({ type: 'quiz', title, items }, o || {});
const mc = (q, vi, choices, answer, o) => Object.assign({ kind: 'mc', q, vi, choices, answer }, o || {});
const fill = (q, vi, answer, o) => Object.assign({ kind: 'fill', q, vi, answer }, o || {});
const ord = (vi, answer, o) => Object.assign({ kind: 'order', vi, answer }, o || {});
const tf = (q, vi, yes, o) => Object.assign({ kind: 'mc', q, vi, choices: ['True ✔', 'False ✘'], answer: yes ? 'True ✔' : 'False ✘' }, o || {});
const T = (title, sub, emoji, say) => ({ type: 'title', title, sub, emoji, say });
const R = (o) => Object.assign({ type: 'rule' }, o);
const SPEAK = (promptEn, promptVi, model, modelVi, frame) => ({ type: 'speak', promptEn, promptVi, model, modelVi, frame });
const NOTE = (text, btn) => ({ type: 'note', text, btn });
const GAME = (title, pairs, o) => Object.assign({ type: 'game', title, pairs }, o || {});
const SUM = (points, homework, next, o) => Object.assign({ type: 'summary', points, homework, next }, o || {});
const PART_CHOICES = ['roof', 'chimney', 'balcony', 'fence', 'hedge', 'garage'];
const ALL12 = ['attic', 'balcony', 'basement', 'ceiling', 'chimney', 'dining room', 'fence', 'garage', 'hedge', 'living room', 'roof', 'study'];
const pick = (ans, pool, n) => { const o = pool.filter(x => x !== ans).sort(() => Math.random() - .5).slice(0, (n || 3) - 1); o.push(ans); return o.sort(() => Math.random() - .5); };
const partQ = (part, ans, pool) => mc('', 'Phần đang nhấp nháy tên là gì?', pick(ans, pool || ALL12, 3), ans, { part });

window.DAYS = [
/* ======================= NGÀY 1 ======================= */
{ day: 1, title: 'Ngôi nhà bí ẩn', emoji: '🏠', topic: '6 từ ngoài nhà · tiny homes · What can you see?',
  scenes: [
  T('Ngày 1: Ngôi nhà bí ẩn', 'Unit 1 – How we live', '🕵️', [
    { vi: 'Chào con! Tuần này con là thám tử nhà cửa.', mood: 'happy' },
    { vi: 'Mỗi ngày con tìm manh mối. Cuối tuần con sẽ nhận huy hiệu Master Detective!' },
    { vi: 'Hôm nay mình học tên các phần bên ngoài ngôi nhà, và làm quen với những ngôi nhà siêu nhỏ. Bắt đầu nào!' }]),
  { type: 'friends', title: "Hello! I'm Miss Anna!", say: [
    { en: "Hello! I'm Miss Anna. I'm your AI teacher.", sub: 'Chào con! Cô là Miss Anna, cô giáo AI của con.', mood: 'happy' },
    { vi: 'Cô là cô giáo nước ngoài. Cô sẽ nói tiếng Anh với con, và giải thích bằng tiếng Việt khi con cần.' },
    { vi: 'Mỗi ngày cô sẽ đọc bài, kể chuyện và cùng con chơi trò chơi tiếng Anh.' },
    { vi: 'Con làm đúng, cô sẽ khen. Con cần giúp, cô sẽ gợi ý. Con làm sai cũng không sao, mình cùng sửa nhé!', mood: 'happy' },
    { en: "Are you ready? Let's go!", sub: 'Con sẵn sàng chưa? Mình bắt đầu nào!', mood: 'happy' }] },
  SPEAK('', 'Khởi động: Con thích sống trong ngôi nhà <b>to thật to</b> 🏰 hay ngôi nhà <b>nhỏ xíu</b> 🏡? Vì sao? (con trả lời bằng tiếng Việt)', '', ''),
  T('Phần 1: Từ vựng', 'Các phần bên ngoài ngôi nhà', '🏡', [{ vi: 'Phần một: từ vựng. Con nhìn ngôi nhà, phần nào nhấp nháy là phần mình học nhé.' }]),
  W('roof', '"ruf"', 'mái nhà', 'I can see a roof.', 'Con nhìn thấy một mái nhà.', { part: 'roof', tip: 'Đưa hai tay làm hình mái nhà trên đầu!' }),
  W('chimney', '"chim-ni"', 'ống khói', 'Smoke is coming out of the chimney.', 'Khói đang bay ra từ ống khói.', { part: 'chimney', tip: 'Ống khói phì phò như tàu hỏa: chim-ni, chim-ni!' }),
  W('balcony', '"ban-cờ-ni"', 'ban công', 'I stepped out onto the balcony.', 'Con bước ra ban công.', { part: 'balcony', tip: 'Chỗ đứng hóng gió trên tầng.' }),
  Q('Kiểm tra nhanh', [
    partQ('roof', 'roof', PART_CHOICES.slice(0, 3)),
    partQ('balcony', 'balcony', PART_CHOICES.slice(0, 3)),
    mc('chimney', 'Từ "chimney" nghĩa là gì?', ['mái nhà', 'ống khói', 'ban công'], 'ống khói', { hint: 'Khói bay ra từ đâu nhỉ? 💨' })]),
  W('fence', '"phen-xờ"', 'hàng rào (gỗ / kim loại)', 'A ball flew over the fence.', 'Quả bóng bay qua hàng rào.', { part: 'fence', tip: 'Đan hai bàn tay vào nhau như hàng rào.' }),
  W('hedge', '"hét-giờ"', 'hàng rào cây xanh', "There's a rabbit under the hedge.", 'Có một con thỏ dưới hàng rào cây.', { part: 'hedge', tip: 'Fence làm bằng gỗ, hedge làm bằng cây xanh 🌳' }),
  W('garage', '"ga-ra-giơ"', 'nhà để xe', "There's no room to park the car in the garage.", 'Không còn chỗ đậu xe trong nhà để xe.', { part: 'garage', tip: 'Nhà của chiếc xe ô tô 🚗' }),
  Q('Kiểm tra nhanh', [
    partQ('hedge', 'hedge', PART_CHOICES), partQ('garage', 'garage', PART_CHOICES), partQ('fence', 'fence', PART_CHOICES),
    mc('', 'Hàng rào bằng <b>cây xanh</b> là từ nào?', ['fence', 'hedge'], 'hedge', { hint: 'Từ này bắt đầu bằng chữ h.' })]),
  T('Ngôi nhà siêu nhỏ', 'Tiny homes', '🚐', [{ vi: 'Bây giờ mình làm quen với những ngôi nhà siêu nhỏ. Có bạn Hannah sống trong một chiếc xe van đấy!' }]),
  W('tiny home', '"tai-ni hôm"', 'ngôi nhà siêu nhỏ', 'Tiny homes are very small living spaces.', 'Nhà siêu nhỏ là nơi ở rất nhỏ.', { emoji: '🏡', group: 'tiny home' }),
  W('van', '"ven"', 'xe van (xe chở hàng)', 'Hannah lives in a van.', 'Hannah sống trong một chiếc xe van.', { emoji: '🚐', group: 'tiny home' }),
  W('table', '"tê-bồ"', 'cái bàn', 'I can see a table.', 'Con nhìn thấy một cái bàn.', { emoji: '🪑', group: 'tiny home' }),
  W('shelf', '"seo-f"', 'cái kệ', 'I can see a plant shelf.', 'Con nhìn thấy một cái kệ để cây.', { emoji: '🪴', group: 'tiny home' }),
  W('cooker', '"cú-kờ"', 'cái bếp', 'I can see a cooker.', 'Con nhìn thấy một cái bếp.', { emoji: '🍳', group: 'tiny home' }),
  T('Phần 2: Mẫu câu', 'What can you see?', '👀', [{ vi: 'Phần hai: mẫu câu.' }]),
  R({ tag: 'Mẫu câu 1', title: 'Con nhìn thấy gì?', formula: 'What can you see? → I can see + a / an + từ.',
    examples: [{ en: 'What can you see?', vi: 'Con nhìn thấy gì?' }, { en: 'I can see a roof.', vi: 'Con nhìn thấy một mái nhà.' }, { en: 'I can see a table and a shelf.', vi: 'Con nhìn thấy một cái bàn và một cái kệ.' }],
    note: 'Dùng khi nhìn tranh và kể tên đồ vật.',
    say: [{ vi: 'Mẫu câu một. Khi muốn hỏi ai đó nhìn thấy gì, mình hỏi:' }, { en: 'What can you see?' }, { vi: 'Trả lời: I can see, rồi thêm tên đồ vật.' }, { en: 'I can see a roof.' }, { en: 'I can see a table and a shelf.' }] }),
  Q('Dừng lại luyện tập', [
    ord('Sắp xếp thành câu: "Con nhìn thấy một mái nhà."', 'I can see a roof.', { words: ['I', 'can', 'see', 'a', 'roof.'], answer: 'I can see a roof.' }),
    mc('What can you ___?', 'Chọn từ đúng điền vào chỗ trống.', ['see', 'sees', 'seeing'], 'see', { hint: 'Sau "can" là động từ nguyên thể, không thêm gì.' }),
    mc('', 'Nhìn hình: con trả lời thế nào?', ['I can see a cooker.', 'I can see a garage.', 'I can see a fence.'], 'I can see a cooker.', { emoji: '🍳', wide: true })]),
  R({ tag: 'Mẫu câu 2', title: 'Con có muốn…? Vì sao?', formula: 'Would you like to live in a tiny home? Why?',
    examples: [{ en: 'Yes, I would, because it is fun.', vi: 'Có ạ, vì nó vui.' }, { en: "No, I wouldn't, because it is very small.", vi: 'Không ạ, vì nó rất nhỏ.' }],
    note: '<b>because</b> = bởi vì → dùng để nói lý do.',
    say: [{ vi: 'Mẫu câu hai. Câu hỏi:' }, { en: 'Would you like to live in a tiny home? Why?' }, { vi: 'nghĩa là: con có muốn sống trong ngôi nhà siêu nhỏ không? Vì sao?' }, { vi: 'Nếu có, con nói:' }, { en: 'Yes, I would, because it is fun.' }, { vi: 'Nếu không, con nói:' }, { en: "No, I wouldn't, because it is very small." }, { vi: 'Because nghĩa là bởi vì.' }] }),
  Q('Dừng lại luyện tập', [
    mc('Yes, I would, ___ it is fun.', 'Chọn từ có nghĩa "bởi vì".', ['because', 'can', 'see'], 'because'),
    ord('Sắp xếp: "Có ạ, vì nó vui."', 'Yes, I would, because it is fun.', { words: ['Yes,', 'I', 'would,', 'because', 'it', 'is', 'fun.'] })]),
  SPEAK('Would you like to live in a tiny home? Why?', 'Con trả lời to bằng tiếng Anh nhé!', 'Yes, I would, because it is fun.', 'Có ạ, vì nó vui.', 'Yes, I would, because … / No, I wouldn\'t, because …'),
  T('Phần 3: Thực hành', 'Thám tử làm việc!', '🔎', [{ vi: 'Phần ba: thực hành.' }]),
  NOTE('Mở <b>SB trang 10</b>, bật <b>🎬 Video 1.01</b> (Hannah sống trong xe van) cho con xem.<br>Sau khi xem, hỏi con: <i>What can you see in Hannah\'s van?</i> – con nói 3–4 thứ.', 'Đã xem xong ▶'),
  Q('Về video của Hannah', [
    mc('Why does Hannah live in a van?', 'Vì sao Hannah sống trong xe van?', ['Cô là sinh viên, không muốn trả tiền thuê nhà đắt ở thành phố.', 'Cô không thích thành phố.', 'Cô thích lái xe.'], 'Cô là sinh viên, không muốn trả tiền thuê nhà đắt ở thành phố.', { wide: true, hint: 'Nhớ lại video: Hannah là sinh viên…', explain: "She's a student and she didn't want to pay expensive rent in the city." })]),
  Q('Điền từ còn thiếu', [
    fill('Smoke is coming out of the c______.', 'Gõ từ còn thiếu (chữ đầu là c).', 'chimney', { hint: 'Khói bay ra từ ống khói: "chim-ni".' }),
    fill("There's a rabbit under the h____.", 'Gõ từ còn thiếu (chữ đầu là h).', 'hedge', { hint: 'Hàng rào cây xanh: "hét-giờ".' }),
    fill("There's no room to park the car in the g_____.", 'Gõ từ còn thiếu (chữ đầu là g).', 'garage', { hint: 'Nhà để xe: "ga-ra-giơ".' })]),
  NOTE('<b>SB trang 10 bài 4</b>: cho con mở bài đọc "Small is beautiful!" (trang 11) và <b>đọc lướt trong 3 phút</b> ⏱️.<br>Con chưa cần hiểu từng từ, chỉ tìm xem bài nói về chủ đề gì.', 'Đã đọc lướt xong ▶'),
  Q('Bài đọc có nói về chủ đề này không?', [
    tf('saving money', '1. Tiết kiệm tiền', true), tf('the reasons why tiny homes became popular', '2. Vì sao nhà nhỏ trở nên nổi tiếng', true),
    tf('the environment', '3. Môi trường', true), tf('the advantages of tiny homes', '4. Ưu điểm của nhà nhỏ', true),
    tf('the disadvantages of tiny homes', '5. Nhược điểm của nhà nhỏ', false, { hint: 'Bài có nói nhà nhỏ có điểm XẤU không? Đọc lại đoạn cuối nhé.' }),
    tf('the type of people who live in tiny homes', '6. Kiểu người sống trong nhà nhỏ', false)], { intro: 'Con đọc lướt xong rồi! Bây giờ trả lời đúng hay sai nhé.' }),
  SPEAK('Which home would you like to live in? Why?', 'Nhìn 3 ảnh đầu trang 11 (SB bài 3). Con muốn sống trong ngôi nhà nào? Vì sao?', 'I would like to live in the van, because it is fun.', 'Con muốn sống trong chiếc xe van, vì nó vui.'),
  GAME('Trò chơi: Nối từ với nghĩa', [['roof', 'mái nhà'], ['chimney', 'ống khói'], ['balcony', 'ban công'], ['fence', 'hàng rào'], ['hedge', 'hàng rào cây xanh'], ['garage', 'nhà để xe']]),
  SUM(['roof · chimney · balcony · fence · hedge · garage', 'tiny home · van · table · shelf · cooker', '<b>What can you see?</b> → I can see …', '<b>Would you like to …? Why?</b> → Yes, I would, because …'],
    'Chỉ vào 3 phần của nhà mình và nói tên tiếng Anh (hoặc vẽ ngôi nhà và dán nhãn 6 từ).', 'Đọc bài "Small is beautiful!" và làm thám tử tìm "từ chỉ lại".')
]},

/* ======================= NGÀY 2 ======================= */
{ day: 2, title: 'Thám tử từ chỉ lại', emoji: '🔍', topic: 'Bài đọc Small is beautiful! · this / they / it',
  scenes: [
  T('Ngày 2: Thám tử từ chỉ lại', 'Reading – Small is beautiful!', '🔍', [{ vi: 'Chào thám tử! Hôm nay mình đọc bài Small is beautiful, nghĩa là: nhỏ thật là đẹp.' }, { vi: 'Trước tiên, ôn lại bài hôm qua nhé!' }]),
  Q('Ôn bài Ngày 1', [partQ('chimney', 'chimney', PART_CHOICES), partQ('hedge', 'hedge', PART_CHOICES), partQ('balcony', 'balcony', PART_CHOICES), partQ('garage', 'garage', PART_CHOICES)], { intro: 'Phần nào đang nhấp nháy? Con chọn tên đúng nhé.' }),
  T('Phần 1: Từ vựng', 'Từ trong bài đọc', '📖'),
  W('huts', '"hắt-s"', 'những căn nhà gỗ nhỏ, đơn giản', 'They come in different shapes and styles, including huts and cabins.', 'Chúng có nhiều hình dáng, kể cả nhà gỗ nhỏ và cabin.', { emoji: '🛖' }),
  W('cabins', '"ca-bin-zơ"', 'nhà gỗ nhỏ (cabin)', 'Tiny homes can be huts and cabins.', 'Nhà siêu nhỏ có thể là nhà gỗ nhỏ và cabin.', { emoji: '🏕️' }),
  W('vans', '"ven-zơ"', 'xe chở hàng (xe van)', 'Many people transform vans into tiny mobile homes.', 'Nhiều người biến xe van thành nhà di động nhỏ.', { emoji: '🚐', tip: 'Giống chiếc xe van của Hannah!' }),
  Q('Kiểm tra nhanh', [
    mc('huts', 'Nghĩa của "huts"?', ['những căn nhà gỗ nhỏ', 'xe chở hàng', 'cái bàn'], 'những căn nhà gỗ nhỏ'),
    mc('', 'Xe chở hàng mà Hannah sống trong đó là…', ['vans', 'huts', 'roof'], 'vans', { emoji: '🚐' })]),
  W('features', '"phi-chờ-zơ"', 'các đặc điểm, bộ phận', 'Many houses have green energy features, such as solar panels.', 'Nhiều nhà có bộ phận năng lượng xanh, như tấm pin mặt trời.', { emoji: '☀️' }),
  W('facilities', '"phờ-xi-li-tiz"', 'thiết bị và dịch vụ (tiện nghi)', 'Most of the homes have all the facilities you need.', 'Hầu hết các nhà có đủ tiện nghi con cần.', { emoji: '🚿', tip: 'Nước nóng, bếp, điện… đều là facilities.' }),
  W('took off', '"túc óf"', 'trở nên nổi tiếng rất nhanh', 'As a result, the idea took off.', 'Kết quả là ý tưởng trở nên nổi tiếng rất nhanh.', { emoji: '🛫', tip: 'Như máy bay cất cánh vút lên!' }),
  Q('Kiểm tra nhanh', [
    mc('The idea ___ .', 'Ý tưởng trở nên nổi tiếng rất nhanh.', ['took off', 'features', 'huts'], 'took off'),
    mc('', 'Nước nóng, bếp, điện, công nghệ thông minh là…', ['facilities', 'vans', 'cabins'], 'facilities', { emoji: '🚿' })]),
  T('Phần 2: Kỹ năng đọc', 'Từ "chỉ lại" (reference words)', '🕵️'),
  R({ tag: 'Kỹ năng thám tử', title: 'Từ "chỉ lại" – Reference words', formula: 'they · it · this · he · there · that · who · which',
    examples: [
      { en: 'Today, there are thousands of tiny homes in the United States. <b>They</b> are cheaper to buy.', vi: '"They" chỉ lại → tiny homes (những ngôi nhà nhỏ).' },
      { en: 'Everybody wanted to interview <b>him</b> about <b>it</b>.', vi: '"him" = Jay Shafer · "it" = ngôi nhà nhỏ của ông ấy.' }],
    note: 'Mẹo thám tử: gặp <b>they / it / this</b> → nhìn ngược lên câu trước, tìm "ai? cái gì?"',
    say: [{ vi: 'Kỹ năng thám tử: từ chỉ lại.' }, { vi: 'Những từ như they, it, this dùng để chỉ lại người hoặc vật đã nói ở câu trước.' }, { en: 'Today, there are thousands of tiny homes in the United States. They are cheaper to buy.' }, { vi: 'They ở đây là những ngôi nhà nhỏ.' }, { vi: 'Mẹo thám tử: gặp they, it, this thì nhìn ngược lên câu trước để tìm ai, cái gì.' }] }),
  Q('Dừng lại: Thám tử tìm manh mối', [
    mc('Today, there are thousands of tiny homes in the United States. <b>They</b> are cheaper to buy.', '"They" là ai / cái gì?', ['tiny homes', 'the United States', 'thousands'], 'tiny homes', { hint: 'Cái gì rẻ hơn khi mua? Nhìn câu trước nhé.' }),
    mc('An American man called Jay Shafer had an interesting idea. Everybody wanted to interview <b>him</b>.', '"him" là ai?', ['Jay Shafer', 'Everybody', 'the idea'], 'Jay Shafer'),
    mc('Hannah has a van. She lives in <b>it</b>.', '"it" là gì?', ['the van', 'Hannah', 'a tiny home'], 'the van')]),
  NOTE('Mở <b>SB trang 11</b>. Bài 5: con đọc 3 câu a, b, c. Bài 6: điền câu vào 5 chỗ trống – video sẽ giúp con từng chỗ một.', 'Đã mở sách ▶'),
  Q('SB bài 5: Chọn câu cho chỗ trống 1', [
    mc('Tiny homes are very small living spaces. (1) ___ Many people also transform vans into tiny mobile homes.', 'Câu nào điền vào chỗ trống 1?',
      ['a  This is what people like best about being in a small house.', 'b  They come in different shapes and styles, including huts and cabins.', 'c  There are several reasons why it is a popular way to live.'],
      'b  They come in different shapes and styles, including huts and cabins.', { wide: true, hint: '"They" chỉ lại cái gì? Câu trước nói về <b>tiny homes</b> – và câu sau nói về xe van (một kiểu nhà nữa).', explain: 'They = tiny homes. Nhà nhỏ có nhiều kiểu: huts, cabins… và cả xe van.' })]),
  Q('SB bài 6: Điền câu vào chỗ trống', [
    mc('Jay Shafer was thinking about building a new home when he had an interesting idea. (2) ___ When he first moved into his unusual new home in 1999, he began to receive a lot of attention.', 'Chỗ trống 2: chọn câu đúng.',
      ['D  To experience living more simply, he decided to build a tiny house on wheels.', 'B  Their lives changed as soon as they moved.', 'E  He realised living in a tiny home had many problems.'],
      'D  To experience living more simply, he decided to build a tiny house on wheels.', { wide: true, hint: 'Ý tưởng của ông ấy là gì? Câu sau nói ông "chuyển vào ngôi nhà mới lạ" → trước đó ông phải <b>xây</b> nó.' }),
    mc('Everybody wanted to interview him about it. (3) ___ As a result, the idea took off.', 'Chỗ trống 3: chọn câu đúng.',
      ['A  They saw living in a tiny home as a way to solve these problems.', 'G  These ideas became more and more popular in Europe.', 'B  Their lives changed as soon as they moved.'],
      'A  They saw living in a tiny home as a way to solve these problems.', { wide: true, hint: '"these problems" = những vấn đề ở đầu bài: khó tìm nhà, nhà rất đắt.' }),
    mc('With a mobile tiny home, you can even take your house with you on holiday! (4) ___ Many people enjoy this travelling lifestyle.', 'Chỗ trống 4: chọn câu đúng.',
      ["H  It's easy to move from place to place.", 'E  He realised living in a tiny home had many problems.', 'G  These ideas became more and more popular in Europe.'],
      "H  It's easy to move from place to place.", { wide: true, hint: 'Câu sau có "this travelling lifestyle" (lối sống đi lại này) → câu trống nói về việc <b>di chuyển</b>.' }),
    mc('Most of the homes have all the facilities you need, including hot water, kitchen equipment, electricity or gas and the latest smart technology. (5) ___ Tiny homes are fun and convenient places to live.', 'Chỗ trống 5: chọn câu đúng.',
      ['F  Many also have separate rooms and come in all kinds of interesting and stylish designs.', 'B  Their lives changed as soon as they moved.', 'E  He realised living in a tiny home had many problems.'],
      'F  Many also have separate rooms and come in all kinds of interesting and stylish designs.', { wide: true, hint: 'Câu trước kể các tiện nghi → câu trống kể <b>thêm</b> điều hay nữa ("Many also have…").' })],
    { intro: 'Giỏi lắm! Giờ làm tiếp chỗ trống 2 đến 5. Nhớ đọc câu trước và câu sau chỗ trống nhé.' }),
  NOTE('Bật <b>🎧 Track 1.01</b> cho con nghe cả bài, vừa nghe vừa nhìn sách để kiểm tra 5 chỗ trống.', 'Nghe xong ▶'),
  GAME('SB bài 7: Nối từ với nghĩa', [['huts', 'nhà gỗ nhỏ, đơn giản'], ['features', 'các đặc điểm, bộ phận'], ['vans', 'xe chở hàng'], ['took off', 'nổi tiếng rất nhanh'], ['facilities', 'thiết bị và dịch vụ']]),
  Q('Trò chơi: Đúng hay Sai?', [
    tf('Tiny homes are very small.', 'Nhà siêu nhỏ thì rất nhỏ.', true), tf('Huts are big buildings.', 'Huts là những tòa nhà to.', false, { hint: 'Huts là nhà gỗ <b>nhỏ</b>, đơn giản.' }),
    tf('"Took off" means the idea became popular very fast.', '', true), tf('Hot water and kitchen equipment are facilities.', '', true), tf('Vans are road vehicles.', 'Vans là xe chạy trên đường.', true)]),
  SPEAK('Imagine your tiny home on wheels. Where is it? What\'s inside?', 'Me: Con tưởng tượng ngôi nhà nhỏ có bánh xe của con. Nó ở đâu? Bên trong có gì? (nói khoảng 1 phút)', 'My tiny home is a van. I can see a table, a shelf and a cooker.', 'Nhà nhỏ của con là một chiếc xe van. Con thấy một cái bàn, một cái kệ và một cái bếp.'),
  SUM(['<b>they / it / this</b> chỉ lại người, vật ở câu trước', 'huts · cabins · vans · features · facilities · took off', 'Điền câu: đọc câu <b>trước</b> và câu <b>sau</b> chỗ trống'],
    'Chép 5 từ (huts, features, vans, took off, facilities) vào sổ, kèm nghĩa tiếng Việt và vẽ hình.', 'Chuyện "bị cắt ngang" – quá khứ đơn và quá khứ tiếp diễn ✂️')
]},

/* ======================= NGÀY 3 ======================= */
{ day: 3, title: 'Bị cắt ngang!', emoji: '✂️', topic: 'Quá khứ đơn & tiếp diễn · 6 từ trong nhà',
  scenes: [
  T('Ngày 3: Bị cắt ngang!', 'Past simple & past continuous', '✂️', [{ vi: 'Chào thám tử! Hôm nay mình học thêm 6 phòng trong nhà, và một bí mật ngữ pháp: sợi dây và cái kéo!' }]),
  Q('Ôn bài Ngày 2', [mc('The idea ___ .', 'Ý tưởng trở nên nổi tiếng rất nhanh.', ['took off', 'huts', 'vans'], 'took off'), mc('Many people transform ___ into tiny mobile homes.', '', ['vans', 'roofs', 'facilities'], 'vans')]),
  T('Phần 1: Từ vựng', 'Bên trong ngôi nhà', '🛋️'),
  W('attic', '"át-tíc"', 'gác mái (phòng ngay dưới mái)', 'She carried the old books up to the attic.', 'Cô ấy mang sách cũ lên gác mái.', { part: 'attic' }),
  W('ceiling', '"xi-linh"', 'trần nhà', "What's this? – It's the ceiling.", 'Đây là gì? – Là trần nhà.', { part: 'ceiling', tip: 'Ngước đầu nhìn lên!' }),
  W('basement', '"bây-sờ-mần-t"', 'tầng hầm', 'He ran down the stairs to the basement.', 'Cậu ấy chạy xuống cầu thang đến tầng hầm.', { part: 'basement', tip: 'Tầng thấp nhất, nằm dưới đất.' }),
  W('study', '"sờ-tắ-đi"', 'phòng học / phòng làm việc', 'In the study, we have a computer.', 'Trong phòng học, nhà mình có máy tính.', { part: 'study' }),
  W('living room', '"li-ving rum"', 'phòng khách', 'My favourite room is the living room.', 'Phòng con thích nhất là phòng khách.', { part: 'living', tip: 'Nơi cả nhà ngồi xem TV.' }),
  W('dining room', '"đai-ning rum"', 'phòng ăn', 'We eat in the dining room.', 'Chúng mình ăn ở phòng ăn.', { part: 'dining' }),
  Q('Đủ 12 từ! (SB tr.13 bài 1)', [partQ('attic', 'attic'), partQ('basement', 'basement'), partQ('ceiling', 'ceiling'), partQ('study', 'study'), partQ('dining', 'dining room'), partQ('living', 'living room'), partQ('roof', 'roof'), partQ('fence', 'fence')]),
  NOTE('Cho con dán nhãn 12 chỗ trong tranh <b>SB trang 13 bài 1</b>, rồi bật <b>🎧 Track 1.02</b> để con nghe và nhắc lại từng từ.', 'Xong ▶'),
  T('Phần 2: Ngữ pháp', 'Sợi dây 🧵 và cái kéo ✂️', '🧵'),
  R({ tag: 'Ngữ pháp 1', title: 'Quá khứ đơn – việc ĐÃ XONG', formula: 'V-ed  hoặc  động từ bất quy tắc',
    examples: [{ en: 'I <b>went</b> to the park last Saturday.', vi: 'Thứ Bảy tuần trước con đã đi công viên.' }, { en: 'Last week, I <b>visited</b> Sam\'s house.', vi: 'Tuần trước con đã đến thăm nhà Sam.' }],
    note: 'Động từ bất quy tắc trong bài: go → <b>went</b> · swim → <b>swam</b> · build → <b>built</b> · come → <b>came</b> · have → <b>had</b> · find → <b>found</b>',
    say: [{ vi: 'Ngữ pháp một: thì quá khứ đơn. Dùng cho việc đã xảy ra và đã xong.' }, { en: 'I went to the park last Saturday.' }, { vi: 'Thường thêm e d vào động từ: visit thành visited.' }, { vi: 'Nhưng có động từ đặc biệt: go thành went, swim thành swam, have thành had.' }] }),
  Q('Dừng lại luyện tập', [
    mc('go → ?', 'Quá khứ của "go" là gì?', ['went', 'goed', 'goes'], 'went'),
    mc('swim → ?', 'Quá khứ của "swim"?', ['swimmed', 'swam', 'swim'], 'swam'),
    mc('have → ?', 'Quá khứ của "have"?', ['haved', 'had', 'has'], 'had'),
    fill('Last week, I ______ (visit) Sam\'s house.', 'Gõ động từ ở quá khứ đơn.', 'visited', { hint: 'visit + ed' })]),
  R({ tag: 'Ngữ pháp 2', title: 'Quá khứ tiếp diễn – việc ĐANG diễn ra', formula: 'was / were + V-ing',
    examples: [{ en: 'The sun <b>was shining</b> and the birds <b>were singing</b>.', vi: 'Mặt trời đang chiếu sáng và chim đang hót.' }, { en: 'Before I met you, I <b>was living</b> in France.', vi: 'Trước khi gặp bạn, tôi đang sống ở Pháp.' }],
    note: '<b>I / he / she / it → was</b>  ·  <b>you / we / they → were</b>',
    say: [{ vi: 'Ngữ pháp hai: quá khứ tiếp diễn. Dùng cho việc đang diễn ra trong quá khứ, giống như một sợi dây dài.' }, { vi: 'Công thức: was hoặc were, cộng động từ thêm i n g.' }, { en: 'The sun was shining and the birds were singing.' }, { vi: 'I, he, she, it đi với was. You, we, they đi với were.' }] }),
  Q('Dừng lại luyện tập', [
    mc('They ___ playing a video game.', 'Chọn was hay were?', ['was', 'were'], 'were', { hint: 'They đi với were.' }),
    mc('She ___ putting up a poster.', 'Chọn was hay were?', ['was', 'were'], 'was'),
    mc('We ___ walking home.', 'Chọn was hay were?', ['was', 'were'], 'were'),
    fill('He was ______ (do) his homework.', 'Gõ động từ thêm -ing.', 'doing')]),
  R({ tag: 'Ngữ pháp 3', title: 'Đang làm… thì bị cắt ngang!', formula: 'was/were + V-ing  WHEN  + quá khứ đơn',
    rope: { long: 'I was watching TV …', short: '… when my friend phoned me.' },
    examples: [{ en: 'I <b>was watching</b> TV when my friend <b>phoned</b> me.', vi: 'Con đang xem TV thì bạn con gọi điện.' }, { en: 'She <b>was putting up</b> a poster when the phone <b>rang</b>.', vi: 'Cô ấy đang treo áp phích thì điện thoại reo.' }],
    note: 'Việc dài (sợi dây 🧵) → was/were + V-ing. Việc ngắn chen vào (cái kéo ✂️) → quá khứ đơn.',
    say: [{ vi: 'Ngữ pháp ba. Khi một việc đang diễn ra thì bị việc khác cắt ngang.' }, { vi: 'Việc dài là sợi dây, dùng was were cộng i n g. Việc ngắn là cái kéo, dùng quá khứ đơn.' }, { en: 'I was watching TV when my friend phoned me.' }, { vi: 'Con đang xem TV, thì bạn gọi. Cắt!' }] }),
  Q('Dừng lại luyện tập (SB tr.12)', [
    mc('Jay Shafer ___ about building a new home when he ___ an interesting idea.', 'Grammar in context: chọn đáp án đúng.', ['thought, has had', 'was thinking, was having', 'thought, was having', 'was thinking, had'], 'was thinking, had', { wide: true, hint: 'Việc "nghĩ" đang diễn ra (sợi dây) → bị "nảy ra ý tưởng" cắt ngang (cái kéo).' }),
    mc('Last week, I ___ Sam\'s house.', 'SB bài 1 câu 1', ['visited', 'was visiting'], 'visited', { hint: 'Việc đã xong, đơn giản.' }),
    mc('I ___ to school yesterday when I tripped and fell.', 'SB bài 1 câu 2', ['walked', 'was walking'], 'was walking', { hint: 'Đang đi (sợi dây) thì vấp ngã (cái kéo).' }),
    mc("As a child, I ___ eating vegetables.", 'SB bài 1 câu 3', ["didn't like", "wasn't liking"], "didn't like", { hint: '"like" là động từ chỉ cảm giác – không dùng -ing.' }),
    mc('Last year, we ___ the whole class to our birthday party.', 'SB bài 1 câu 4', ['invited', 'were inviting'], 'invited'),
    mc('While I was on holiday recently, I ___ in the sea every day.', 'SB bài 1 câu 5', ['was swimming', 'swam'], 'swam', { hint: 'Việc lặp lại mỗi ngày, đã xong → quá khứ đơn (swim → swam).' }),
    mc('It ___ when I left the house this morning.', 'SB bài 1 câu 6', ['was raining', 'rained'], 'was raining', { hint: 'Trời đang mưa (bối cảnh) lúc con ra khỏi nhà.' })]),
  R({ tag: 'Ngữ pháp 4', title: 'WHEN và WHILE', formula: 'when + việc ngắn  ·  while + việc đang diễn ra',
    examples: [{ en: 'I was reading <b>when</b> the lights went out.', vi: 'Con đang đọc sách thì đèn tắt.' }, { en: '<b>While</b> they were designing the building, they realised the people would need some privacy.', vi: 'Trong khi họ đang thiết kế tòa nhà, họ nhận ra mọi người cần sự riêng tư.' }],
    say: [{ vi: 'Ngữ pháp bốn. When đi với việc ngắn. While, nghĩa là trong khi, đi với việc đang diễn ra.' }, { en: 'I was reading when the lights went out.' }, { en: 'While they were designing the building, they realised...' }] }),
  Q('Dừng lại luyện tập (SB bài 3)', [
    ord('she / putting up a poster / the phone / ring', 'She was putting up a poster when the phone rang.'),
    ord('they / play a video game / the lights / suddenly / go off', 'They were playing a video game when the lights suddenly went off.'),
    ord('he / do / homework / the party upstairs / begin', 'He was doing his homework when the party upstairs began.'),
    ord('we / walk / home / it / start / to rain', 'We were walking home when it started to rain.'),
    mc('___ I was walking home, I saw my friend.', 'when hay while?', ['While', 'When'], 'While', { hint: '"I was walking" là việc đang diễn ra.' })]),
  SPEAK('What were you doing at 8 o\'clock last night?', 'SB bài 2: Con kể việc con đang làm lúc 8 giờ tối qua.', 'I was doing my homework.', 'Con đang làm bài tập về nhà.', 'I was … -ing …'),
  Q('Trò chơi: Cái kéo ✂️', [
    mc('I was reading when the lights ___ out.', 'Chọn nửa câu đúng', ['went', 'were going'], 'went'),
    mc('We were walking home when it ___ to rain.', '', ['started', 'was starting'], 'started'),
    mc('I was watching TV when my friend ___ me.', '', ['phoned', 'was phoning'], 'phoned')], { intro: 'Trò chơi cái kéo! Con chọn việc ngắn cắt ngang sợi dây nhé.' }),
  SUM(['attic · ceiling · basement · study · living room · dining room', '🧵 Sợi dây: <b>was/were + V-ing</b> (đang diễn ra)', '✂️ Cái kéo: <b>quá khứ đơn</b> (việc ngắn, đã xong)', '<b>when</b> + việc ngắn · <b>while</b> + việc đang diễn ra', 'have → <b>had</b> (không nói was having khi nói về sở hữu)'],
    'Viết 2 câu "I was … when …" về ngày hôm qua.', 'Truyện "A bad day for Charlie" và 8 phrasal verbs.')
]},

/* ======================= NGÀY 4 ======================= */
{ day: 4, title: 'Charlie & phrasal verbs', emoji: '☔', topic: '8 phrasal verbs · luyện quá khứ',
  scenes: [
  T('Ngày 4: Charlie và ngày xui xẻo', 'Phrasal verbs + luyện ngữ pháp', '☔', [{ vi: 'Chào thám tử! Hôm nay có 8 cụm động từ đặc biệt, và câu chuyện ngày xui xẻo của bạn Charlie.' }]),
  Q('Khởi động: sợi dây và cái kéo', [mc('I was walking home when I ___ my friend.', '', ['saw', 'was seeing'], 'saw'), mc('She ___ a poster when the phone rang.', '', ['was putting up', 'put up'], 'was putting up')]),
  R({ tag: 'Từ vựng', title: 'Phrasal verb là gì?', formula: 'động từ + up / in / out / down = nghĩa MỚI',
    examples: [{ en: 'move <b>in</b>', vi: 'chuyển vào ở' }, { en: 'move <b>out</b>', vi: 'chuyển ra khỏi nhà' }], note: 'Cùng một động từ "move", thêm từ nhỏ khác nhau → nghĩa khác nhau!',
    say: [{ vi: 'Phrasal verb là động từ cộng một từ nhỏ như up, in, out, down. Ghép lại có nghĩa mới.' }, { en: 'move in' }, { vi: 'là chuyển vào ở.' }, { en: 'move out' }, { vi: 'là chuyển ra khỏi nhà.' }] }),
  W('do up', '"đu ắp"', 'sửa sang lại (nhà)', 'They bought an old house and did it up.', 'Họ mua một ngôi nhà cũ và sửa sang lại nó.', { emoji: '🔨', tip: 'Làm cho ngôi nhà đẹp lên ✨' }),
  W('move in', '"mu-v in"', 'chuyển vào ở', 'We moved in in 2020.', 'Nhà mình chuyển vào ở năm 2020.', { emoji: '📦➡️🏠' }),
  W('move out', '"mu-v ao-t"', 'chuyển ra khỏi nhà', 'My brother moved out last year.', 'Anh con chuyển ra ở riêng năm ngoái.', { emoji: '🏠➡️📦' }),
  W('pull down', '"pun đao-n"', 'phá dỡ (tòa nhà)', 'They pulled down the house I was born in.', 'Họ phá dỡ ngôi nhà nơi con được sinh ra.', { emoji: '🏚️⬇️' }),
  Q('Kiểm tra nhanh', [
    mc('move in', 'Nghĩa là gì?', ['chuyển vào ở', 'chuyển ra khỏi nhà', 'phá dỡ'], 'chuyển vào ở'),
    mc('', 'Phá dỡ một tòa nhà là…', ['pull down', 'do up', 'move out'], 'pull down', { emoji: '🏚️' }),
    mc('They bought an old house and ___ it ___. Now it looks amazing!', '', ['did … up', 'pulled … down', 'moved … out'], 'did … up', { hint: '"Now it looks amazing!" – ngôi nhà đẹp lên.' })]),
  W('put up', '"put ắp"', 'cho (ai) ở nhờ', "My grandparents put me up in their spare room.", 'Ông bà cho con ở nhờ trong phòng trống.', { emoji: '🛏️', tip: 'Cho bạn "ngủ trọ" nhà mình.' }),
  W('rent out', '"ren-t ao-t"', 'cho thuê', 'My parents sometimes rent out our house.', 'Bố mẹ con thỉnh thoảng cho thuê nhà.', { emoji: '🔑💰' }),
  W('settle in', '"xe-tồ in"', 'quen với nơi ở mới', 'It took her a long time to settle in.', 'Cô ấy mất nhiều thời gian để quen nơi mới.', { emoji: '😊🏠' }),
  W('tidy up', '"tai-đi ắp"', 'dọn dẹp', 'He quickly tidied up the living room.', 'Cậu ấy nhanh chóng dọn dẹp phòng khách.', { emoji: '🧹' }),
  R({ tag: 'Ngữ pháp', title: 'Đại từ đứng GIỮA', formula: 'put + us + up  ·  do + it + up',
    examples: [{ en: 'They did <b>it</b> up.', vi: 'Họ sửa sang lại nó.' }, { en: "They're putting <b>me</b> up in the spare room.", vi: 'Họ cho tôi ở nhờ trong phòng trống.' }],
    note: 'it / me / us / him chen vào giữa hai phần, giống miếng nhân bánh mì kẹp 🥪',
    say: [{ vi: 'Lưu ý quan trọng: khi có it, me, us, him thì từ đó đứng ở giữa, giống nhân bánh mì kẹp.' }, { en: 'They did it up.' }, { en: "They're putting me up." }] }),
  Q('Dừng lại luyện tập', [
    mc('', 'Câu nào đúng?', ['They did it up.', 'They did up it.'], 'They did it up.', { hint: 'Nhớ bánh mì kẹp: "it" ở giữa 🥪' }),
    mc('', 'Câu nào đúng?', ['My friends put me up.', 'My friends put up me.'], 'My friends put me up.'),
    ord('Sắp xếp: "Họ cho chúng tôi ở nhờ."', 'They put us up.')]),
  Q('SB tr.13 bài 2: Điền phrasal verb', [
    mc('When my cousin moved to a new city, it took her a long time to make friends and ___ .', '', ['settle in', 'move out', 'pull down'], 'settle in'),
    mc('My brother ___ last year when he went to university. My parents miss him!', '', ['moved out', 'moved in', 'tidied up'], 'moved out'),
    mc('Tom ___ his room when he found his old schoolbooks.', '', ['was tidying up', 'was renting out', 'was settling in'], 'was tidying up', { hint: 'Đang dọn phòng (sợi dây) thì tìm thấy sách cũ (cái kéo).' }),
    mc("They didn't like the house when they first ___ , but now they love it.", '', ['moved in', 'moved out', 'pulled down'], 'moved in'),
    mc("I'm staying with friends in London. They're ___ me ___ in the spare room.", '', ['putting … up', 'doing … up', 'renting … out'], 'putting … up'),
    mc("My parents sometimes ___ our house to earn money while we're away on holiday.", '', ['rent out', 'tidy up', 'settle in'], 'rent out'),
    mc("They ___ the house I was born in. Now it's gone for ever!", '', ['pulled down', 'did up', 'moved in'], 'pulled down', { hint: '"gone for ever" = mất mãi mãi → nhà bị phá.' })]),
  NOTE('Bật <b>🎧 Track 1.03</b> để con nghe và kiểm tra SB bài 2.', 'Nghe xong ▶'),
  Q('SB bài 3: Bài đăng của ZigZagMilo', [
    mc('We finally ___ of our old house, so I\'ve got a new address.', '', ['moved out', 'moved in', 'tidied up'], 'moved out'),
    mc('My sister ___ to our new school quickly and has made some friends.', '', ['settled in', 'pulled down', 'rented out'], 'settled in'),
    mc('Our house is old, so my parents want to ___ it ___ with a new kitchen and bathroom.', '', ['do … up', 'put … up', 'pull … down'], 'do … up'),
    mc("We've got a spare room, so we can ___ you ___ if you fancy a holiday by the sea!", '', ['put … up', 'do … up', 'move … in'], 'put … up')]),
  T('Phần 2: Luyện ngữ pháp', 'The Transparent House 🏠 + A bad day for Charlie ☔', '📖', [{ vi: 'Bây giờ luyện ngữ pháp với hai câu chuyện. Nhớ hỏi: việc này đang diễn ra hay đã xong?' }]),
  Q('SB tr.12 bài 4: Ngôi nhà trong suốt', [
    mc('When one Japanese couple ___ (plan) their new home in Tokyo, …', '', ['were planning', 'planned'], 'were planning', { hint: 'Đang lên kế hoạch (sợi dây)…' }),
    mc('… they ___ (have) an incredible idea.', '', ['had', 'were having'], 'had', { hint: 'have (có) → had, không dùng were having.' }),
    mc("It sounds odd, but that's what Sou Fujimoto Architects ___ (build) for them.", '', ['built', 'were building'], 'built'),
    mc('The architects say that their inspiration ___ (come) from trees.', '', ['came', 'was coming'], 'came'),
    mc('They ___ (create) a building on many floors.', '', ['created', 'were creating'], 'created'),
    mc('While they ___ (design) the building, …', '', ['were designing', 'designed'], 'were designing', { hint: 'While + việc đang diễn ra.' }),
    mc('… they soon ___ (realise) that the people would need some privacy.', '', ['realised', 'were realising'], 'realised'),
    mc('No doubt the neighbours ___ (find) it a little strange.', '', ['found', 'were finding'], 'found')]),
  Q('WB tr.6 bài 1: A bad day for Charlie', [
    mc('The weather was awful! It ___ ,', '(1)', ['rained', 'was raining'], 'was raining', { hint: 'Bối cảnh câu chuyện → đang mưa.' }),
    mc('and Charlie ___ to get home.', '(2)', ['hurried', 'was hurrying'], 'was hurrying'),
    mc('He ___ his umbrella tightly …', '(3)', ['held', 'was holding'], 'was holding'),
    mc('… when the wind ___ it away.', '(4)', ['blew', 'was blowing'], 'blew', { hint: 'Gió thổi bay cái ô – việc ngắn cắt ngang ✂️' }),
    mc('Then he ___ into a puddle of water.', '(5)', ['stepped', 'was stepping'], 'stepped'),
    mc('He ___ his feet to get the water out of his shoes …', '(6)', ['shook', 'was shaking'], 'was shaking'),
    mc('… when a bus ___ past …', '(7)', ['drove', 'was driving'], 'drove', { hint: 'Xe buýt chạy qua – việc ngắn cắt ngang.' }),
    mc('… and ___ him from head to toe.', '(8)', ['splashed', 'was splashing'], 'splashed'),
    mc('Poor Charlie! He was wet and cold, and he ___ a headache.', '(9)', ['had', 'was having'], 'had'),
    mc('When he finally ___ at his home, …', '(10)', ['arrived', 'was arriving'], 'arrived'),
    mc('… a nasty surprise ___ for him – the front door was open.', '(11)', ['waited', 'was waiting'], 'was waiting'),
    mc('___ to close and lock it in the morning?', '(12)', ['Did he forget', 'Was he forgetting'], 'Did he forget'),
    mc('… but when he ___ into the living room, his TV, computer and tablet were gone!', '(13)', ['walked', 'was walking'], 'walked')],
    { intro: 'Câu chuyện của Charlie. Đọc từng phần và chọn đúng nhé!' }),
  GAME('Trò chơi: Nối phrasal verb', [['do up', 'sửa sang lại'], ['move in', 'chuyển vào ở'], ['move out', 'chuyển ra khỏi nhà'], ['pull down', 'phá dỡ'], ['put up', 'cho ở nhờ'], ['rent out', 'cho thuê'], ['settle in', 'quen nơi ở mới'], ['tidy up', 'dọn dẹp']]),
  SPEAK('', 'Con đặt 2 câu về nhà mình với phrasal verb.', 'We moved in in 2020. I tidy up my room.', 'Nhà mình chuyển vào ở năm 2020. Con dọn dẹp phòng của con.'),
  SUM(['do up · move in · move out · pull down', 'put up · rent out · settle in · tidy up', 'Đại từ đứng giữa: put <b>me</b> up, do <b>it</b> up 🥪', 'Truyện Charlie: sợi dây & cái kéo'],
    'Đặt 2 câu có phrasal verb về nhà của con.', 'Word patterns: keen on, worth, stop … from …')
]},

/* ======================= NGÀY 5 ======================= */
{ day: 5, title: 'Hỏi – Đáp – Vận dụng', emoji: '🎤', topic: '6 word patterns · hỏi đáp · sửa lỗi',
  scenes: [
  T('Ngày 5: Hỏi – Đáp – Vận dụng', 'Word patterns', '🎤', [{ vi: 'Chào thám tử! Hôm nay mình học 6 mẫu từ hay đi cùng nhau, rồi làm phóng viên nhí hỏi đáp nhé.' }]),
  GAME('Khởi động: Nhớ lại phrasal verbs', [['tidy up', 'dọn dẹp'], ['put up', 'cho ở nhờ'], ['move out', 'chuyển ra khỏi nhà'], ['settle in', 'quen nơi ở mới']]),
  R({ tag: 'Mẫu từ 1–2', title: 'keen ON · worth + V-ing', formula: 'keen on + V-ing  ·  worth + V-ing',
    examples: [{ en: 'How keen are you <b>on</b> decorating your bedroom?', vi: 'Con có hào hứng trang trí phòng ngủ không?' }, { en: 'Is it worth <b>moving</b> house if you don\'t like your neighbours?', vi: 'Có đáng chuyển nhà nếu con không thích hàng xóm không?' }],
    note: '<b>keen on</b> = thích, hào hứng với · <b>worth</b> = đáng để làm. Sau cả hai là <b>V-ing</b>.',
    say: [{ vi: 'Mẫu một: keen on, nghĩa là thích, hào hứng với.' }, { en: 'How keen are you on decorating your bedroom?' }, { vi: 'Mẫu hai: worth, nghĩa là đáng để làm. Sau worth là động từ thêm i n g.' }, { en: 'Is it worth moving house?' }] }),
  Q('Dừng lại luyện tập', [
    mc('How keen are you ___ the idea of decorating your bedroom?', 'SB bài 4 câu 1', ['for', 'on'], 'on'),
    mc("Is it worth ___ house if you don't like your neighbours?", 'SB bài 4 câu 2', ['moving', 'to move'], 'moving'),
    mc("It's really not worth ___ a car if you live in the city centre.", 'WB bài 3', ['own', 'to own', 'owning'], 'owning'),
    mc('Shayna is keen ___ designing homes.', 'WB bài 3', ['on', 'for', 'to'], 'on')]),
  R({ tag: 'Mẫu từ 3–4', title: 'stop … FROM · make + V', formula: 'stop sb from + V-ing  ·  make sb + V',
    examples: [{ en: 'How often do you stop yourself <b>from</b> saying what you think?', vi: 'Con có hay ngăn mình nói ra điều con nghĩ không?' }, { en: 'Does your teacher make you <b>do</b> homework every night?', vi: 'Cô giáo có bắt con làm bài tập mỗi tối không?' }],
    note: '<b>stop … from</b> = ngăn ai làm gì 🛑 · <b>make sb do</b> = bắt ai làm gì (KHÔNG có "to")',
    say: [{ vi: 'Mẫu ba: stop from, nghĩa là ngăn ai làm gì.' }, { en: 'How often do you stop yourself from saying what you think?' }, { vi: 'Mẫu bốn: make, nghĩa là bắt ai làm gì. Sau make là động từ nguyên thể, không có to.' }, { en: 'Does your teacher make you do homework every night?' }] }),
  Q('Dừng lại luyện tập', [
    mc('How often do you stop yourself ___ saying what you think?', 'SB bài 4 câu 3', ['from', 'with'], 'from'),
    mc('Does your teacher make you ___ homework every night?', 'SB bài 4 câu 4', ['do', 'to do'], 'do', { hint: 'make + động từ nguyên thể, không có "to".' }),
    mc('How can we stop the birds ___ eating the fruit on our trees?', 'WB bài 3', ['in', 'from', 'with'], 'from'),
    mc('My dad made me ___ my room white, but I wanted purple walls!', 'WB bài 3', ['paint', 'to paint', 'painting'], 'paint')]),
  R({ tag: 'Mẫu từ 5–6', title: 'depend ON · tell … TO', formula: 'depend on  ·  tell sb to + V',
    examples: [{ en: 'Do you agree that happiness depends <b>on</b> where you live?', vi: 'Con có đồng ý rằng hạnh phúc phụ thuộc vào nơi con sống không?' }, { en: 'How often does someone at home tell you <b>to tidy</b> your room?', vi: 'Bao lâu thì có người ở nhà bảo con dọn phòng?' }],
    note: '<b>depend on</b> = tùy thuộc vào · <b>tell sb to do</b> = bảo ai làm gì (CÓ "to")',
    say: [{ vi: 'Mẫu năm: depend on, nghĩa là tùy thuộc vào.' }, { en: 'Happiness depends on where you live.' }, { vi: 'Mẫu sáu: tell, nghĩa là bảo ai làm gì. Sau tell có to.' }, { en: 'How often does someone tell you to tidy your room?' }] }),
  Q('Dừng lại luyện tập', [
    mc('Do you agree that happiness depends ___ where you live?', 'SB bài 4 câu 5', ['from', 'on'], 'on'),
    mc('How often does someone at home tell you ___ your room?', 'SB bài 4 câu 6', ['tidying', 'to tidy'], 'to tidy'),
    mc('Where you choose to buy a house depends ___ a lot of things.', 'WB bài 3', ['by', 'from', 'on'], 'on'),
    mc('Zach told us ___ him from the party when we got there.', 'WB bài 3', ['call', 'to call', 'calling'], 'to call')]),
  NOTE('Bật <b>🎧 Track 1.04</b> để con nghe 6 câu hỏi SB trang 13 bài 4 và kiểm tra.', 'Nghe xong ▶'),
  SPEAK('Are you keen on tidying up your room?', 'Phóng viên hỏi con! Trả lời bằng cả câu nhé.', "Yes, I am. / No, I'm not keen on tidying up.", 'Có ạ. / Không, con không thích dọn dẹp.'),
  SPEAK('Who puts you up when you visit your grandparents?', 'Ai cho con ở nhờ khi con về thăm ông bà?', 'My grandparents put me up in their spare room.', 'Ông bà cho con ở trong phòng trống.'),
  SPEAK("What's your favourite room?", 'Phòng con thích nhất là phòng nào? Vì sao?', 'My favourite room is the living room because …', 'Phòng con thích nhất là phòng khách vì …'),
  SPEAK('What happened when you were walking home?', 'Chuyện gì đã xảy ra khi con đang đi bộ về nhà?', 'When I was walking home, I saw …', 'Khi con đang đi bộ về nhà, con nhìn thấy …'),
  T('Phần 2: Vận dụng', 'Thám tử sửa lỗi (WB tr.6)', '🔧', [{ vi: 'Phần vận dụng: con làm thám tử sửa lỗi. Câu nào đúng thì chọn đúng rồi. Câu nào sai thì chọn cách sửa.' }]),
  Q('WB bài 2: Đúng hay cần sửa?', [
    mc("'What <b>were you doing</b> when you heard the explosion?' 'I jumped out of my bed!'", 'Phần in đậm đúng hay sai?', ['0 (đúng rồi)', 'did you do'], '0 (đúng rồi)'),
    mc('While Miranda was watching TV, she <b>had</b> a brilliant idea.', '', ['0 (đúng rồi)', 'was having'], '0 (đúng rồi)'),
    mc('It was late when I called my friend Simon last night, but he <b>didn\'t sleep</b>.', '', ['0 (đúng rồi)', "wasn't sleeping"], "wasn't sleeping", { hint: 'Lúc con gọi, bạn ấy có <b>đang</b> ngủ không?' }),
    mc("Mario's teacher was impressed because his English <b>was improving</b> very quickly.", '', ['0 (đúng rồi)', 'improved'], '0 (đúng rồi)', { hint: 'Tiếng Anh đang tiến bộ dần – một tình huống đang thay đổi.' }),
    mc('What an awful day! The wind <b>blew</b> and the rain was coming down hard.', '', ['0 (đúng rồi)', 'was blowing'], 'was blowing', { hint: 'Đây là bối cảnh, cùng kiểu với "the rain was coming down".' }),
    mc("'Where <b>did you go</b> when I saw you yesterday?' 'To my grandmother's house.'", '', ['0 (đúng rồi)', 'were you going'], 'were you going', { hint: 'Lúc mình nhìn thấy bạn, bạn <b>đang</b> đi đâu?' })],
    { intro: 'WB bài 2. Phần in đậm đúng thì chọn số 0, sai thì chọn cách sửa.' }),
  Q('WB bài 3: Viết câu', [
    fill('______ (he / clean) the bathroom when he slipped and fell?', 'Gõ phần còn thiếu (câu hỏi, quá khứ tiếp diễn).', ['was he cleaning'], { hint: 'Câu hỏi: Was + he + V-ing?' }),
    fill('The washing machine ______ (work) and then it suddenly stopped.', '', ['was working'], { hint: 'Máy đang chạy (sợi dây)…' }),
    fill('When I was looking for information about ancient Rome, I ______ (learn) that poor people didn\'t have bathrooms.', 'Gõ động từ quá khứ.', ['learnt', 'learned']),
    fill('The children ______ (not watch) television when I arrived last night – they were already in bed.', '', ["weren't watching", 'were not watching']),
    fill('When I was younger, my family ______ (go) to Greece every year.', '', ['went']),
    fill('While Jack was shopping for furniture, his parents ______ (paint) the walls.', '', ['were painting'], { hint: 'While → hai việc cùng đang diễn ra.' })]),
  GAME('WB tr.7 bài 2: Nối nửa câu', [
    ['His friends in London put', 'him up whenever he visits the city.'], ['It took him a while to settle', 'in when his family moved to another town.'],
    ['The family had to move', 'out when a storm badly damaged the house.'], ['He bought paint to do', 'up the lovely old house he bought.'],
    ['He quickly tidied', 'up the living room before his visitors arrived.'], ['They decided to rent', 'out a room to students at the local university.'],
    ['It was wrong to pull', 'down the old library and build shops there.'], ['Our new neighbours moved', 'in to their house a few days ago.']], { help: 'Bấm nửa câu bên trái, rồi bấm nửa câu phù hợp bên phải.' }),
  SUM(['keen <b>on</b> · worth + <b>V-ing</b>', 'stop … <b>from</b> · make sb + <b>V</b>', 'depend <b>on</b> · tell sb <b>to</b> + V', 'Sửa lỗi quá khứ đơn / tiếp diễn'],
    'Trả lời 5 câu hỏi buổi tối của bố mẹ (What\'s your favourite room? …).', 'Thám tử giải án: bài đọc "Happy home, happy you!"')
]},

/* ======================= NGÀY 6 ======================= */
{ day: 6, title: 'Thám tử giải án', emoji: '🕯️', topic: 'Happy home, happy you! · ôn tổng hợp',
  scenes: [
  T('Ngày 6: Thám tử giải án', 'Happy home, happy you!', '🕯️', [{ vi: 'Chào thám tử! Hôm nay con đọc bài: Nhà hạnh phúc, con hạnh phúc. Rồi giải một vụ án lớn với tất cả kiến thức của tuần.' }]),
  T('Phần 1: Từ vựng', 'Từ trong bài đọc WB', '📖'),
  W('environment', '"in-vai-rần-mần-t"', 'môi trường xung quanh', 'My house is in a pleasant environment with lots of trees nearby.', 'Nhà con ở nơi dễ chịu, gần nhiều cây.', { emoji: '🌳🏠' }),
  W('smell', '"xờ-men"', 'mùi', 'A nice smell, like lavender, also helps to lift your mood.', 'Một mùi thơm, như hoa oải hương, cũng giúp con vui hơn.', { emoji: '👃🌸' }),
  W('benefits', '"ben-nờ-phít-s"', 'lợi ích, điều tốt', 'There are lots of health benefits from living in the country.', 'Sống ở nông thôn có nhiều lợi ích cho sức khỏe.', { emoji: '💪' }),
  W('according to', '"ờ-co-đing tu"', 'theo như (ai nói)', 'Finland is the happiest country in the world, according to this magazine.', 'Theo tạp chí này, Phần Lan là nước hạnh phúc nhất thế giới.', { emoji: '📰' }),
  Q('Kiểm tra nhanh', [mc('smell', '', ['mùi', 'lợi ích', 'ngọn lửa'], 'mùi', { emoji: '👃' }), mc('benefits', '', ['môi trường', 'lợi ích', 'theo như'], 'lợi ích')]),
  W('clearing out', '"cờ-li-ơ-ring ao-t"', 'dọn bỏ đồ không cần', "This weekend, I'm clearing out all the clothes I don't need any more.", 'Cuối tuần này, con dọn bỏ hết quần áo không cần nữa.', { emoji: '🗑️👕' }),
  W('make sure', '"mêik sua"', 'đảm bảo, nhớ làm', "It's important to make sure we have enough time for relaxing.", 'Điều quan trọng là đảm bảo mình có đủ thời gian nghỉ ngơi.', { emoji: '✅' }),
  W('flame', '"phờ-lêim"', 'ngọn lửa', 'Looking at the flame of a candle makes you calmer.', 'Nhìn ngọn lửa nến giúp con bình tĩnh hơn.', { emoji: '🕯️' }),
  W('proves', '"pru-vz"', 'chứng minh', 'Scientific research proves that natural sunlight makes us feel better.', 'Nghiên cứu khoa học chứng minh ánh nắng tự nhiên giúp ta thấy khỏe hơn.', { emoji: '🔬', tip: 'Thám tử luôn cần chứng cứ để chứng minh!' }),
  T('Phần 2: Hiểu bài', 'Đan Mạch · Thụy Điển · Na Uy', '🌍', [
    { vi: 'Bài đọc kể rằng: Đan Mạch, Thụy Điển và Na Uy là những nước rất hạnh phúc.' },
    { vi: 'Người Đan Mạch thích ngôi nhà ấm cúng, có nến. Họ gọi là hygge.' },
    { vi: 'Người Thụy Điển thích không quá nhiều, không quá ít đồ đạc. Họ gọi là lagom.' },
    { vi: 'Người Na Uy thích sống ngoài trời, đi bộ, leo núi. Họ gọi là friluftsliv.' },
    { vi: 'Con chỉ cần hiểu ý chính thôi nhé!' }]),
  NOTE('Mở <b>WB trang 4–5</b>, cho con <b>đọc lướt 3 phút</b> ⏱️ bài "Happy home, happy you!".', 'Đã đọc lướt ▶'),
  Q('WB bài 1: Bài có nói về chủ đề này không?', [
    tf('Being outside your home.', '1. Ở ngoài trời', true), tf('Eating at home with your family.', '2. Ăn cơm cùng gia đình', false),
    tf('Bringing light into your home.', '3. Mang ánh sáng vào nhà (nến 🕯️)', true), tf('Getting rid of things in your home.', '4. Bỏ bớt đồ trong nhà', true),
    tf('How to choose a new home.', '5. Cách chọn nhà mới', false)]),
  Q('WB bài 2: Thám tử điền câu', [
    mc('Do you ever think about making changes to your living room or your bedroom? (1) ___ Denmark, Sweden and Norway are all in the top seven happiest countries in the world.', 'Chỗ trống 1', ['D  Even small things may improve how you feel about your home.', 'E  Winter is a time when many people feel more depressed.', 'G  In other words, it means you can make as much noise as you want.'], 'D  Even small things may improve how you feel about your home.', { wide: true, hint: 'Câu trước nói về "thay đổi phòng" → câu trống nói những thay đổi nhỏ cũng giúp ích.' }),
    mc('Research shows that looking at the flame of a candle makes you calmer. (2) ___ That can be especially important when it\'s dark and cold outside.', 'Chỗ trống 2', ['F  A nice smell, like lavender, also helps to lift your mood.', 'C  What they don\'t understand is that we all need our own space.', 'A  This is about the joy of being outdoors.'], 'F  A nice smell, like lavender, also helps to lift your mood.', { wide: true, hint: 'Từ "also" (cũng) – thêm một điều nữa giúp mình vui, giống nến.' }),
    mc("'Lagom' translates as 'not too much and not too little'. (3) ___ Research shows that if we focus on fewer things, we can relax.", 'Chỗ trống 3', ["H  It's about clearing out unnecessary items and living more simply.", 'B  Research shows there are benefits from bringing plants into your home too.', 'E  Winter is a time when many people feel more depressed.'], "H  It's about clearing out unnecessary items and living more simply.", { wide: true, hint: '"It" chỉ lại "lagom". Không quá nhiều đồ → dọn bớt đồ.' }),
    mc("Let's look at the Norwegian idea of 'friluftsliv', meaning 'open-air living'. (4) ___ In Norway, it often means hiking in the mountains.", 'Chỗ trống 4', ['A  This is about the joy of being outdoors.', 'F  A nice smell, like lavender, also helps to lift your mood.', 'G  In other words, it means you can make as much noise as you want.'], 'A  This is about the joy of being outdoors.', { wide: true, hint: '"open-air living" = sống ngoài trời → outdoors.' }),
    mc('Scientific research proves that getting natural sunlight every day makes us feel better. (5) ___ For example, they improve air quality and can reduce tiredness.', 'Chỗ trống 5', ['B  Research shows there are benefits from bringing plants into your home too.', 'C  What they don\'t understand is that we all need our own space.', 'D  Even small things may improve how you feel about your home.'], 'B  Research shows there are benefits from bringing plants into your home too.', { wide: true, hint: 'Câu sau có "<b>they</b> improve air quality" – "they" là gì làm không khí sạch hơn? 🪴' })],
    { intro: 'Vụ án lớn! Con dùng kỹ năng từ chỉ lại để điền 5 câu nhé.' }),
  Q('WB bài 3: Điền từ', [
    mc('My house is in a pleasant ______ with lots of trees nearby.', '', ['environment', 'flame', 'smell'], 'environment'),
    mc('I thought the pink flowers, in particular, had a wonderful ______!', '', ['smell', 'benefits', 'flame'], 'smell'),
    mc('There are lots of health ______ from living in the country.', '', ['benefits', 'proves', 'smell'], 'benefits'),
    mc('Finland is the happiest country in the world, ______ this magazine.', '', ['according to', 'make sure', 'clearing out'], 'according to'),
    mc("This weekend, I'm ______ all the clothes I don't need any more.", '', ['clearing out', 'according to', 'make sure'], 'clearing out'),
    mc("It's important to ______ we have enough time for relaxing regularly.", '', ['make sure', 'clearing out', 'proves'], 'make sure'),
    mc('I could see an orange ______ lighting up a small part of the dark room.', '', ['flame', 'smell', 'environment'], 'flame'),
    mc("A recent report ______ that the scientist's theory is correct.", '', ['proves', 'benefits', 'flame'], 'proves')]),
  Q('WB tr.6 Vocab bài 1: 12 phần của ngôi nhà', [
    fill("Look! There's a rabbit under the h_____. I think it's stuck.", '', 'hedge'),
    fill("We don't use the d_____ r___ every day; we usually eat in the kitchen.", '', 'dining room'),
    fill('I opened the door and stepped out onto the b_______ for some fresh air.', '', 'balcony'),
    fill('Above the old cottage, I could see smoke; it was coming out of the c_______.', '', 'chimney'),
    fill("There are so many things in the g_____ that there's no room to park the car.", '', 'garage'),
    fill('She put the old books into boxes and carried them up to the a_____.', '', 'attic'),
    fill('He ran down the stairs to the b________, grabbed his tennis racket and left the house.', '', 'basement'),
    fill('In the s_____, we have a computer that we all use, a printer and lots of books.', '', 'study'),
    fill('We were sitting in the garden when a ball flew over the f_____ and hit James on the head!', '', 'fence')]),
  Q('Trò chơi: Ôn trộn', [
    mc('We were sitting in the garden when a ball ___ over the fence.', '', ['flew', 'was flying'], 'flew'),
    mc("I'm not keen ___ tidying up.", '', ['on', 'for'], 'on'),
    mc('My friends put ___ in their spare room.', '', ['me up', 'up me'], 'me up'),
    mc('While I ___ for information, I learnt something new.', '', ['was looking', 'looked'], 'was looking')], { intro: 'Trò chơi ôn trộn: từ vựng, ngữ pháp, tất cả cùng lúc!' }),
  SUM(['environment · smell · benefits · according to', 'clearing out · make sure · flame · proves', 'Đủ 12 phần của ngôi nhà', 'Điền câu bằng từ chỉ lại (they, it, this)'],
    'Ôn lại các câu sai (xem bảng cho phụ huynh bên dưới). Ngày mai có mini-test!', 'Ôn tập + mini-test + huy hiệu Master Detective 🏅')
]},

/* ======================= NGÀY 7 ======================= */
{ day: 7, title: 'Thám tử giỏi nhất', emoji: '🏅', topic: 'Ôn tập · mini-test 25 điểm · huy hiệu',
  scenes: [
  T('Ngày 7: Thám tử giỏi nhất', 'Ôn tập & kiểm tra', '🏅', [{ vi: 'Chào thám tử! Hôm nay là ngày cuối. Mình ôn lại cả tuần, rồi làm bài kiểm tra nhỏ. Được từ 20 điểm, con nhận huy hiệu Master Detective!' }]),
  GAME('Ôn nhanh: 12 phần của ngôi nhà', [['attic', 'gác mái'], ['ceiling', 'trần nhà'], ['basement', 'tầng hầm'], ['study', 'phòng học'], ['living room', 'phòng khách'], ['dining room', 'phòng ăn']]),
  GAME('Ôn nhanh: phrasal verbs', [['do up', 'sửa sang lại'], ['pull down', 'phá dỡ'], ['rent out', 'cho thuê'], ['settle in', 'quen nơi ở mới']]),
  R({ tag: 'Ôn ngữ pháp', title: 'Sợi dây 🧵 và cái kéo ✂️', formula: 'was/were + V-ing  WHEN  quá khứ đơn',
    rope: { long: 'I was reading …', short: '… when the lights went out.' },
    examples: [{ en: 'I was reading <b>when</b> the lights went out.', vi: 'Con đang đọc sách thì đèn tắt.' }, { en: '<b>While</b> I was walking home, I saw my friend.', vi: 'Trong khi đang đi bộ về nhà, con thấy bạn.' }],
    note: 'when + việc ngắn · while + việc đang diễn ra · have → had',
    say: [{ vi: 'Nhớ lại nhé: sợi dây là việc đang diễn ra, was were cộng i n g. Cái kéo là việc ngắn, quá khứ đơn.' }, { en: 'I was reading when the lights went out.' }] }),
  Q('Khởi động trước khi kiểm tra', [mc('They ___ playing a video game when the lights suddenly went off.', '', ['were', 'was'], 'were'), mc('Is it worth ___ house?', '', ['moving', 'to move'], 'moving')]),
  NOTE('<b>Mini-test – Phần A (nghe)</b>: Bật <b>🎧 Track 1.01</b>. Con <b>gấp sách lại</b>, nghe 2 lần, rồi gõ 6 từ còn thiếu. Mỗi câu chỉ được trả lời 1 lần.<br><small>Sai chính tả không được điểm.</small>', 'Sẵn sàng ▶'),
  Q('Mini-test A: Nghe và điền từ', [
    fill('… including huts and ______', '', 'cabins', { speakQ: false }), fill('There are a lot of ______ media sites about travelling in a tiny home.', '', 'social', { speakQ: false }),
    fill('Today, there are ______ of tiny homes in the United States.', '', 'thousands', { speakQ: false }), fill('… green energy features such as ______ panels', '', 'solar', { speakQ: false }),
    fill('… take your house with you on ______!', '', 'holiday', { speakQ: false }), fill('… and the latest smart ______.', '', 'technology', { speakQ: false })], { test: true, intro: 'Phần A. Con gõ từ con nghe được nhé.' }),
  Q('Mini-test B: Tên các phòng', [
    mc('', 'Phòng ngay dưới mái nhà', ['attic', 'basement', 'study'], 'attic'), mc('', 'Trần nhà', ['roof', 'ceiling', 'fence'], 'ceiling'),
    mc('', 'Tầng hầm', ['basement', 'garage', 'attic'], 'basement'), mc('', 'Phòng học / phòng làm việc', ['study', 'dining room', 'hedge'], 'study'),
    mc('', 'Phòng khách', ['living room', 'dining room', 'balcony'], 'living room'), mc('', 'Phòng ăn', ['dining room', 'living room', 'chimney'], 'dining room')], { test: true, intro: 'Phần B. Chọn tên đúng.' }),
  Q('Mini-test C: Phrasal verbs', [
    mc('', 'cho thuê', ['rent out', 'tidy up', 'move in'], 'rent out'), mc('', 'dọn dẹp', ['pull down', 'tidy up', 'settle in'], 'tidy up'),
    mc('', 'chuyển vào ở', ['move out', 'move in', 'put up'], 'move in'), mc('', 'cho ở nhờ', ['put up', 'do up', 'rent out'], 'put up')], { test: true, intro: 'Phần C.' }),
  Q('Mini-test D: Chia động từ', [
    fill('I ______ (walk) to school yesterday when I tripped and fell.', '', 'was walking'),
    fill('It ______ (rain) when I left the house this morning.', '', 'was raining'),
    fill("Last week, I ______ (visit) Sam's house.", '', 'visited'),
    fill('She was putting up a poster when the phone ______ (ring).', '', 'rang'),
    fill('They were playing a video game when the lights suddenly ______ (go) off.', '', 'went')], { test: true, intro: 'Phần D. Gõ động từ đúng thì.' }),
  Q('Mini-test E: Word patterns', [
    mc('How keen are you ___ the idea of decorating your bedroom?', '', ['on', 'for', 'to'], 'on'),
    mc('Is it worth ___ house?', '', ['moving', 'to move', 'move'], 'moving'),
    mc('How can we stop the birds ___ eating the fruit?', '', ['from', 'with', 'in'], 'from'),
    mc('Does your teacher make you ___ homework?', '', ['do', 'to do', 'doing'], 'do')], { test: true, intro: 'Phần E, phần cuối cùng!' }),
  SPEAK('Imagine your ideal tiny home. Where is it? What\'s inside?', 'Thử thách cuối: Con kể về ngôi nhà nhỏ mơ ước. Dùng càng nhiều từ của tuần càng tốt!', 'My tiny home has a roof, a balcony and a small garden with a hedge. Inside, I can see a table and a shelf.', 'Nhà nhỏ của con có mái, ban công và vườn nhỏ có hàng rào cây. Bên trong con thấy một cái bàn và một cái kệ.'),
  SUM(['12 phần của ngôi nhà', '8 phrasal verbs', '6 word patterns', 'Quá khứ đơn & tiếp diễn · when / while', 'Từ chỉ lại trong bài đọc'],
    'Phụ huynh: làm Phiếu cuối tuần (9 Part) và Progress Test trên web nếu muốn mở Tuần 2.', 'Tuần 2: used to và would', { test: true, pass: 20 })
]}
];
