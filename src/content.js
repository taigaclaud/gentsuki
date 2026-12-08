/* 原付 学科テスト練習 — インプット教材（単元カード・数字まとめ・漫画風コマ）
   文章は警察庁「交通の教則」をもとにした自作。英語・インドネシア語訳も自作で、公式訳ではありません。
   キャラクター絵を画像に差し替えるとき：下の ART に画像ファイルのパスを入れる（例 gen: "img/gen.png"）。
   ムードごとに変えたいときは "img/gen-{m}.png" のように {m} を入れると normal / happy / oops / think / stop / ok に置き換わる。 */
const ART = { gen: "", sen: "" };
const T = (jp, en, id) => ({ jp, en, id });
const M = (w, m, jp, en, id) => ({ w, m, jp, en, id });

const CHARS = {
  gen: T("ゲン", "Gen", "Gen"),
  sen: T("ミチ先生", "Ms. Michi", "Bu Michi")
};

const UNITS = [
{ n: 1, ic: "原", col: "#1453b0",
  t: T("原付のきまり", "Moped basics", "Aturan dasar gentsuki"),
  lead: T("原付は一番小さいバイクです。だれが乗れるか、どこを走れないかを先に覚えます。",
    "A moped is the smallest kind of motorbike. First learn who may ride one and where it may not go.",
    "Gentsuki adalah sepeda motor paling kecil. Pertama, pelajari siapa yang boleh mengendarai dan di mana tidak boleh lewat."),
  figs: ["basic"],
  pts: [
    T("原付は50cc以下（電動は定格出力0.6kW以下）の二輪車。2025年4月から、125cc以下で最高出力を4.0kW以下に抑えた「新基準原付」も原付です。",
      "A moped is a two-wheeler of 50 cc or less (0.6 kW rated output or less if electric). Since April 2025, 'new-standard mopeds' of 125 cc or less limited to 4.0 kW are mopeds too.",
      "Gentsuki adalah kendaraan roda dua 50 cc ke bawah (listrik 0,6 kW ke bawah). Sejak April 2025, 'gentsuki standar baru' 125 cc ke bawah dengan tenaga maksimal 4,0 kW juga termasuk gentsuki."),
    T("原付免許は16歳から。普通自動車免許があれば原付にも乗れます。原付免許で乗れるのは原付だけです。",
      "You can get a moped licence from age 16. A regular car licence also lets you ride a moped. A moped licence lets you ride mopeds only.",
      "SIM gentsuki bisa didapat mulai usia 16 tahun. SIM mobil biasa juga boleh untuk gentsuki. SIM gentsuki hanya untuk gentsuki."),
    T("乗れるのは運転者1人だけ。二人乗りはできません（新基準原付も同じ）。",
      "Only the rider may be on it. No passengers, including on new-standard mopeds.",
      "Hanya pengendara saja. Tidak boleh berboncengan, termasuk gentsuki standar baru."),
    T("自賠責保険に必ず入り、証明書を車に備え付けます。自賠責は相手の人のけがのため。車や物の損害は任意保険です。",
      "Compulsory insurance (jibaiseki) is required and its certificate must be kept on the moped. It covers injury to people only, not damage to cars or things.",
      "Asuransi wajib (jibaiseki) harus ada dan sertifikatnya disimpan di gentsuki. Asuransi ini hanya untuk cedera orang, bukan kerusakan mobil atau barang."),
    T("高速道路は走れません。ナンバープレートは市区町村が出します。違反をすれば点数がつき、免許の停止や取消しもあります。",
      "Mopeds may not use expressways. Number plates come from the city office. Violations bring penalty points and can lead to suspension.",
      "Gentsuki tidak boleh masuk jalan tol. Pelat nomor dari kantor kota. Pelanggaran mendapat poin dan bisa sampai SIM dibekukan."),
    T("エンジンを止めて押して歩くと「歩行者」になります。歩道を通れて、通行止めの道も押してなら通れます。",
      "When you turn off the engine and push it, you count as a pedestrian. You may then use the sidewalk.",
      "Jika mesin dimatikan dan didorong sambil berjalan, Anda dianggap pejalan kaki dan boleh lewat trotoar."),
    T("電動キックボードなどの特定小型原付は免許がいりません（16歳以上）。仮免許の練習では、指導者がいても仮免許証を持ちます。",
      "Special small mopeds such as e-kick scooters need no licence (16 or older). A learner practising with a provisional licence must carry it, even with an instructor.",
      "Gentsuki kecil khusus seperti skuter listrik tidak perlu SIM (usia 16+). Saat latihan dengan SIM sementara, kartunya harus dibawa walau ada pendamping.")
  ],
  trap: [
    T("×「任意保険があれば自賠責は切れてもよい」→ ○ 自賠責はいつも必要。",
      "✗ 'With voluntary insurance, jibaiseki may lapse' → ✓ Jibaiseki is always required.",
      "✗ 'Kalau ada asuransi sukarela, jibaiseki boleh habis' → ✓ Jibaiseki selalu wajib."),
    T("×「原付免許で普通の125ccにも乗れる」→ ○ 出力を抑えた新基準原付だけ。",
      "✗ 'A moped licence covers any 125 cc bike' → ✓ Only output-limited new-standard mopeds.",
      "✗ 'SIM gentsuki untuk semua motor 125 cc' → ✓ Hanya gentsuki standar baru yang tenaganya dibatasi.")
  ],
  manga: [
    M("gen", "happy", "友だちを後ろに乗せて行こう！", "I'll give my friend a ride on the back!", "Aku mau bonceng temanku!"),
    M("sen", "stop", "ストップ！原付は1人乗りです。", "Stop! A moped is for one person only.", "Stop! Gentsuki hanya untuk satu orang."),
    M("gen", "oops", "新しい125ccの原付でもだめ？", "Even the new 125 cc moped?", "Gentsuki 125 cc yang baru juga tidak boleh?"),
    M("sen", "ok", "はい。新基準原付も二人乗りはできません。", "Right. New-standard mopeds can't carry a passenger either.", "Benar. Gentsuki standar baru juga tidak boleh berboncengan.")
  ]
},
{ n: 2, ic: "点", col: "#24935a",
  t: T("乗る前の準備と心がまえ", "Before you ride", "Persiapan sebelum berkendara"),
  lead: T("点検、ヘルメット、服装、そして運転中のスマホや眠気。事故の多くは乗る前に防げます。",
    "Inspection, helmet, clothes, and no phone or sleepiness while riding. Many accidents are prevented before you start.",
    "Pemeriksaan, helm, pakaian, serta jangan pakai HP atau mengantuk saat berkendara. Banyak kecelakaan bisa dicegah sebelum berangkat."),
  figs: ["inspect"],
  pts: [
    T("乗るたびに点検します：タイヤ（空気圧・ひび・くぎ）、ブレーキ（遊び・効き）、チェーン（たるみ）、ライト・ウインカー・ホーン、ハンドル。",
      "Check every time: tyres (pressure, cracks, nails), brakes (play, how well they work), chain (slack), lights, indicators, horn, handlebar.",
      "Periksa setiap kali: ban (tekanan, retak, paku), rem (main bebas, daya pengereman), rantai (kendur), lampu, sein, klakson, setang."),
    T("エンジンから変な音がしたら、走れても乗らずに整備します。タイヤの空気は低くしない。決められた空気圧にします。",
      "If the engine makes a strange noise, get it repaired before riding. Keep tyres at the set pressure, not lower.",
      "Jika mesin berbunyi aneh, perbaiki dulu sebelum dipakai. Tekanan ban harus sesuai ketentuan, jangan lebih rendah."),
    T("ヘルメットは乗車用（PS(c)マークかJISマーク）。あごひもを必ず締めます。工事用の安全帽はだめです。",
      "Wear a riding helmet (PS(c) or JIS mark) with the chin strap fastened. A construction hard hat is not allowed.",
      "Pakai helm berkendara (tanda PS(c) atau JIS) dan kencangkan talinya. Helm proyek tidak boleh."),
    T("長そで・長ズボン・運転しやすい靴。サンダルは×。乗り方は、土踏まずをステップに乗せ、ひざでタンクをはさみ、ひじは軽く曲げます。",
      "Long sleeves, long trousers and proper shoes, not sandals. Put the arches of your feet on the steps, grip the tank with your knees, keep elbows slightly bent.",
      "Lengan panjang, celana panjang, sepatu yang nyaman, bukan sandal. Lengkung telapak kaki di pijakan, jepit tangki dengan lutut, siku sedikit ditekuk."),
    T("夜は前照灯と尾灯をつけます（明るい町でも）。前の車のすぐ後ろでは前照灯を下向きに。",
      "At night turn on the headlight and tail light, even in bright streets. Use low beam right behind another vehicle.",
      "Malam hari nyalakan lampu depan dan belakang, walau jalan terang. Pakai lampu dekat jika tepat di belakang kendaraan lain."),
    T("スマホを手に持つ、カーナビを見つめる、傘を差す、眠いのに乗る：どれもだめ。目はいつも動かして、前・左右・ミラーを見ます。",
      "Never hold a phone, stare at a navigation screen, hold an umbrella, or ride while sleepy. Keep your eyes moving: ahead, left, right, mirrors.",
      "Jangan memegang HP, menatap layar navigasi, memakai payung, atau berkendara saat mengantuk. Mata terus bergerak: depan, kiri, kanan, kaca spion."),
    T("試験には自動車の問題も出ます：シートとミラーは走る前に合わせる、AT車は足の位置を確かめる、腰ベルトは腰骨の低い位置。",
      "The test also asks about cars: adjust the seat and mirrors before driving, check your foot position in an automatic, wear the lap belt low on the hips.",
      "Ujian juga ada soal mobil: atur kursi dan spion sebelum jalan, cek posisi kaki di mobil matik, sabuk pinggang di bagian pinggul bawah.")
  ],
  trap: [
    T("×「ライトの点検は夜に乗るときだけ」→ ○ 毎回点検する。",
      "✗ 'Check the lights only before riding at night' → ✓ Check them every time.",
      "✗ 'Lampu diperiksa hanya jika berkendara malam' → ✓ Periksa setiap kali."),
    T("×「原付も初心者マークをつける」→ ○ 初心者マークは普通自動車などで、原付にはない。",
      "✗ 'Mopeds need a beginner mark' → ✓ The beginner mark is for cars, not mopeds.",
      "✗ 'Gentsuki wajib tanda pemula' → ✓ Tanda pemula untuk mobil, bukan gentsuki.")
  ],
  manga: [
    M("gen", "happy", "暑いから、サンダルと半ズボンで行こう！", "It's hot, so sandals and shorts today!", "Panas, pakai sandal dan celana pendek saja!"),
    M("sen", "stop", "転んだら足を守れません。長ズボンと靴で。", "If you fall, nothing protects your legs. Wear trousers and shoes.", "Kalau jatuh, kaki tidak terlindungi. Pakai celana panjang dan sepatu."),
    M("gen", "think", "ヘルメットのあごひも、きついなあ。", "This chin strap feels tight.", "Tali helm ini terasa ketat."),
    M("sen", "ok", "締めないと、ぶつかったときに脱げてしまいます。", "If it isn't fastened, the helmet comes off in a crash.", "Kalau tidak dikencangkan, helm bisa lepas saat tabrakan.")
  ]
},
{ n: 3, ic: "荷", col: "#b26a00",
  t: T("荷物の積み方", "Carrying loads", "Membawa muatan"),
  lead: T("荷物は「重さ・長さ・幅・高さ」の4つの数字で覚えます。",
    "Learn loads by four numbers: weight, length, width and height.",
    "Pelajari muatan dengan empat angka: berat, panjang, lebar, dan tinggi."),
  figs: ["load"],
  pts: [
    T("重さ：積載装置に30kgまで。リヤカーを引くときは、リヤカーに120kgまで。",
      "Weight: up to 30 kg on the carrier. When towing a rear cart, up to 120 kg on the cart.",
      "Berat: maksimal 30 kg di tempat muatan. Jika menarik gerobak, gerobak maksimal 120 kg."),
    T("長さ：積載装置の長さ＋0.3mまで。前と後ろにそれぞれ0.3mまではみ出せます。",
      "Length: carrier length + 0.3 m. It may stick out up to 0.3 m at the front and at the back.",
      "Panjang: panjang tempat muatan + 0,3 m. Boleh menonjol 0,3 m ke depan dan 0,3 m ke belakang."),
    T("幅：積載装置の幅＋0.3mまで。左右はそれぞれ0.15mまでです。",
      "Width: carrier width + 0.3 m, which is 0.15 m on each side.",
      "Lebar: lebar tempat muatan + 0,3 m, yaitu 0,15 m di tiap sisi."),
    T("高さ：地面から2mまで。荷台の高さが0.8mなら、荷台の上から1.2mまで。",
      "Height: up to 2 m from the ground. If the carrier is 0.8 m high, the load may be 1.2 m above it.",
      "Tinggi: maksimal 2 m dari tanah. Jika rak setinggi 0,8 m, muatan maksimal 1,2 m dari atas rak."),
    T("荷物は積載装置だけに積みます。ハンドルにかけない。ナンバープレートや尾灯をかくさない。",
      "Load only the carrier. Don't hang things on the handlebar or cover the number plate or tail light.",
      "Muatan hanya di tempat muatan. Jangan digantung di setang dan jangan menutupi pelat nomor atau lampu belakang."),
    T("落ちないように固定します。落としたら、すぐ止まって片付けます（交通のじゃまでなくても）。",
      "Tie it down so it can't fall. If something falls, stop and remove it at once, even if it isn't blocking traffic.",
      "Ikat agar tidak jatuh. Jika jatuh, segera berhenti dan singkirkan, walau tidak menghalangi lalu lintas.")
  ],
  trap: [
    T("×「左右にそれぞれ0.3mまで」→ ○ 左右はそれぞれ0.15m。",
      "✗ '0.3 m on each side' → ✓ 0.15 m on each side.",
      "✗ '0,3 m tiap sisi' → ✓ 0,15 m tiap sisi."),
    T("×「原付に60kgまで」→ ○ 30kg。120kgはリヤカー。",
      "✗ '60 kg on a moped' → ✓ 30 kg. 120 kg is for a rear cart.",
      "✗ '60 kg di gentsuki' → ✓ 30 kg. 120 kg untuk gerobak.")
  ],
  manga: [
    M("gen", "happy", "大きい段ボール、ハンドルにかければ運べるね。", "I can carry this big box if I hang it on the handlebar.", "Kardus besar ini bisa dibawa kalau digantung di setang."),
    M("sen", "stop", "ハンドルに荷物はだめ。うまく操作できなくなります。", "No loads on the handlebar. You lose control of the steering.", "Tidak boleh di setang. Setang jadi sulit dikendalikan."),
    M("gen", "think", "じゃあ荷台に、60kgのお米は？", "Then what about 60 kg of rice on the carrier?", "Kalau beras 60 kg di rak?"),
    M("sen", "ok", "原付は30kgまで。2回に分けて運びましょう。", "The limit is 30 kg. Carry it in two trips.", "Batasnya 30 kg. Bawa dalam dua kali.")
  ]
},
{ n: 4, ic: "信", col: "#d23c3c",
  t: T("信号と合図", "Signals and indicators", "Lampu lalu lintas dan isyarat"),
  lead: T("信号の色の意味と、自分が出す合図（ウインカーと手）のタイミングを覚えます。",
    "Learn what each light means, and when to give your own signals with indicators or your arm.",
    "Pelajari arti tiap warna lampu dan kapan memberi isyarat sendiri dengan sein atau tangan."),
  figs: ["signal", "hands"],
  pts: [
    T("青：進めます。ただし二段階右折が必要な交差点では、原付は右折できません（まっすぐ進んで向きを変える）。",
      "Green: you may go. But where a two-stage right turn is required, a moped may not turn right directly.",
      "Hijau: boleh jalan. Tetapi di persimpangan yang wajib belok kanan dua tahap, gentsuki tidak boleh langsung belok kanan."),
    T("黄：停止位置で止まります。近すぎて安全に止まれないときだけ、そのまま進めます。",
      "Yellow: stop at the stop line. Go on only if you are too close to stop safely.",
      "Kuning: berhenti di garis berhenti. Boleh terus hanya jika terlalu dekat untuk berhenti dengan aman."),
    T("赤：止まります。青の矢印が出ていれば、その方向に進めます（二段階右折の原付は右向き矢印で進めない）。",
      "Red: stop. With a green arrow you may go that way, except a moped that must make a two-stage right turn.",
      "Merah: berhenti. Jika ada panah hijau, boleh ke arah panah, kecuali gentsuki yang wajib belok kanan dua tahap."),
    T("黄の点滅：ほかの交通に注意して進めます。赤の点滅：停止位置で一時停止してから進みます。",
      "Flashing yellow: go with care. Flashing red: stop at the line, then go.",
      "Kuning berkedip: jalan dengan hati-hati. Merah berkedip: berhenti dulu di garis, lalu jalan."),
    T("「左折可」の白い板：信号が赤や黄でも、歩行者などに注意して左折できます。歩行者用信号は見ないで、車の信号に従います。",
      "A white 'left turn OK' board: you may turn left even on red or yellow, watching for pedestrians. Follow vehicle lights, not pedestrian lights.",
      "Papan putih 'boleh belok kiri': boleh belok kiri walau merah atau kuning, perhatikan pejalan kaki. Ikuti lampu kendaraan, bukan lampu pejalan kaki."),
    T("合図のタイミング：右左折・転回は30m手前、進路変更は約3秒前。終わったらやめます。環状交差点では出るときだけ合図。",
      "When to signal: 30 m before turning or making a U-turn, about 3 seconds before changing course. Stop signalling when done. In a roundabout, signal only when leaving.",
      "Waktu isyarat: 30 m sebelum belok atau putar balik, sekitar 3 detik sebelum pindah jalur. Matikan setelah selesai. Di bundaran, isyarat hanya saat keluar."),
    T("警音器（ホーン）は「警笛鳴らせ」の標識の所と、危険を避けるためだけ。見通しの悪い交差点で鳴らすのではなく徐行します。",
      "Use the horn only where a 'sound horn' sign says so, or to avoid danger. At a blind junction, slow down instead.",
      "Klakson hanya di tempat dengan rambu 'bunyikan klakson' atau untuk menghindari bahaya. Di persimpangan yang tak terlihat, pelankan saja.")
  ],
  trap: [
    T("×「左折の手の合図は左腕のひじを上に曲げる」→ ○ 左腕は水平。ひじを上に曲げるのは右腕（左折）か左腕（右折）。",
      "✗ 'Left turn: bend the left elbow up' → ✓ Left arm straight out. Bending an elbow up means: right arm = left turn, left arm = right turn.",
      "✗ 'Belok kiri: siku kiri ditekuk ke atas' → ✓ Lengan kiri lurus ke samping. Siku ditekuk ke atas: lengan kanan = belok kiri, lengan kiri = belok kanan."),
    T("×「二段階右折はまっすぐ進むので合図しない」→ ○ 右折の合図を出す。",
      "✗ 'No signal for a two-stage right turn' → ✓ Give the right-turn signal.",
      "✗ 'Belok kanan dua tahap tanpa isyarat' → ✓ Beri isyarat belok kanan.")
  ],
  manga: [
    M("gen", "happy", "黄色だ！急げば行ける！", "Yellow! I can make it if I hurry!", "Kuning! Kalau ngebut masih sempat!"),
    M("sen", "stop", "黄色は止まれ。止まると危ないときだけ進めます。", "Yellow means stop. Go on only if stopping would be dangerous.", "Kuning artinya berhenti. Terus hanya jika berhenti malah berbahaya."),
    M("gen", "oops", "左に曲がるとき、左手のひじを上に曲げたよ。", "I bent my left elbow up to turn left.", "Aku menekuk siku kiri ke atas untuk belok kiri."),
    M("sen", "ok", "それは右折の合図。左折は左腕をまっすぐ横に出します。", "That's the right-turn signal. For left, hold your left arm straight out.", "Itu isyarat belok kanan. Untuk kiri, lengan kiri lurus ke samping.")
  ]
},
{ n: 5, ic: "道", col: "#0f3f88",
  t: T("通る場所", "Where to ride", "Tempat berkendara"),
  lead: T("原付は「車道の左側」が基本です。通れない場所もいっしょに覚えます。",
    "A moped rides on the left side of the roadway. Learn the places it may not use, too.",
    "Gentsuki berjalan di sisi kiri jalan raya. Pelajari juga tempat yang tidak boleh dilewati."),
  figs: ["lanes"],
  pts: [
    T("車道の左に寄って通ります。車両通行帯があれば、一番左の通行帯（3車線以上でも）。",
      "Keep to the left of the roadway. If there are lanes, use the leftmost lane, even on roads with three or more.",
      "Menepi di kiri jalan raya. Jika ada lajur, pakai lajur paling kiri, walau ada tiga lajur atau lebih."),
    T("歩道・路側帯・自転車道は通れません。店に入るため歩道を横切るときは、歩行者がいなくても一時停止。",
      "Sidewalks, roadside strips and cycle tracks are off limits. When crossing a sidewalk to enter a shop, stop first even if nobody is there.",
      "Trotoar, jalur tepi jalan, dan jalur sepeda tidak boleh dilewati. Saat memotong trotoar ke toko, berhenti dulu walau tidak ada orang."),
    T("路線バスの「専用通行帯」は原付も通れます。",
      "Mopeds may use lanes marked 'exclusive' for route buses.",
      "Gentsuki boleh lewat lajur khusus bus."),
    T("一方通行の「自転車を除く」と「並進可」は自転車だけの話です。原付は逆向きに入れず、並んで走れません。",
      "'Except bicycles' on one-way signs and 'side by side OK' apply to bicycles only. A moped may not go the wrong way or ride two abreast.",
      "'Kecuali sepeda' di jalan satu arah dan 'boleh berjajar' hanya untuk sepeda. Gentsuki tidak boleh melawan arah atau berjajar."),
    T("止まっている車の間をぬって進む、通行帯をまたいで走る、はだめです。右側にはみ出すときは、はみ出しを少なく。",
      "Don't weave between stopped cars or ride across lane lines. If you must go over to the right, keep it to a minimum.",
      "Jangan menyelip di antara mobil yang berhenti atau berkendara di atas garis lajur. Jika harus ke kanan, sesedikit mungkin."),
    T("「二輪の自動車・原動機付自転車通行止め」の道は通れません。エンジンを止めて押せば歩行者なので通れます。",
      "Roads with a 'no motorcycles or mopeds' sign are closed to you, but you may push the moped through with the engine off.",
      "Jalan dengan rambu 'dilarang sepeda motor dan gentsuki' tidak boleh dilewati, tetapi boleh didorong dengan mesin mati."),
    T("路側帯＝歩道のない道で、白線で区切った歩行者のための部分。歩道＝縁石やさくで区切った部分。",
      "A roadside strip is the part for pedestrians marked by a white line on roads without a sidewalk. A sidewalk is separated by a curb or fence.",
      "Jalur tepi jalan adalah bagian untuk pejalan kaki yang dibatasi garis putih di jalan tanpa trotoar. Trotoar dibatasi tepian atau pagar.")
  ],
  trap: [
    T("×「歩行者がいなければ歩道を徐行してよい」→ ○ 歩道は通れない。",
      "✗ 'You may ride slowly on an empty sidewalk' → ✓ Sidewalks are off limits.",
      "✗ 'Boleh pelan-pelan di trotoar yang kosong' → ✓ Trotoar tidak boleh dilewati."),
    T("×「3車線なら速さに合わせて真ん中も」→ ○ 原付は一番左。選べるのは自動車。",
      "✗ 'On three lanes, choose by speed' → ✓ Mopeds use the leftmost. Choosing by speed is for cars.",
      "✗ 'Tiga lajur, pilih sesuai kecepatan' → ✓ Gentsuki di paling kiri. Memilih lajur itu untuk mobil.")
  ],
  manga: [
    M("gen", "happy", "車がたくさん止まっている。車の間をすり抜けよう！", "Traffic jam. I'll squeeze between the cars!", "Macet. Aku menyelip di antara mobil saja!"),
    M("sen", "stop", "止まっている車の間をぬって進むのは危険です。", "Weaving between stopped cars is dangerous and not allowed.", "Menyelip di antara mobil yang berhenti itu berbahaya dan dilarang."),
    M("gen", "think", "バス専用レーンがすいてるけど…", "The bus lane is empty, though…", "Lajur khusus bus kosong…"),
    M("sen", "ok", "原付は専用通行帯を通れます。", "Mopeds may use the exclusive lane.", "Gentsuki boleh lewat lajur khusus.")
  ]
},
{ n: 6, ic: "速", col: "#7a3cc2",
  t: T("速度とブレーキ", "Speed and braking", "Kecepatan dan pengereman"),
  lead: T("原付の最高速度は時速30km。速くなるほど、止まるまでの距離は大きくのびます。",
    "A moped's top speed is 30 km/h. The faster you go, the longer it takes to stop, and it grows quickly.",
    "Kecepatan maksimal gentsuki 30 km/jam. Makin cepat, jarak berhenti makin panjang dengan cepat."),
  figs: ["brake"],
  pts: [
    T("標識がない一般道路で原付は30km/hまで（新基準原付も）。下り坂でも、流れに合わせるときもこえません。50の標識でも原付は30。20の標識なら20。",
      "Without a sign, mopeds may go up to 30 km/h on ordinary roads, new-standard ones too, even downhill or to keep up. A '50' sign still means 30 for a moped; a '20' sign means 20.",
      "Tanpa rambu, gentsuki maksimal 30 km/jam, termasuk standar baru, walau turunan atau mengikuti arus. Rambu '50' tetap 30 untuk gentsuki; rambu '20' berarti 20."),
    T("自動車は一般道路で60km/h。2026年9月から、中央線や車両通行帯のない道路は30km/h。一般道路に最低速度はありません。",
      "Cars: 60 km/h on ordinary roads. Since September 2026, 30 km/h on roads with no centre line or lanes. Ordinary roads have no minimum speed.",
      "Mobil: 60 km/jam di jalan biasa. Sejak September 2026, 30 km/jam di jalan tanpa garis tengah atau lajur. Jalan biasa tidak punya kecepatan minimum."),
    T("停止距離＝空走距離（危ないと思ってからブレーキが効くまで）＋制動距離（効いてから止まるまで）。疲れや眠気で空走距離がのび、雨やすり減ったタイヤで制動距離がのびます。",
      "Stopping distance = thinking distance (until the brakes start working) + braking distance. Tiredness lengthens the first; rain and worn tyres lengthen the second.",
      "Jarak henti = jarak reaksi (sampai rem mulai bekerja) + jarak pengereman. Lelah memperpanjang yang pertama; hujan dan ban aus memperpanjang yang kedua."),
    T("速度が2倍 → 制動距離・遠心力・ぶつかったときの力は約4倍。遠心力は重いほど、カーブが急なほど大きくなります。",
      "Double the speed → braking distance, centrifugal force and impact force become about 4 times. Centrifugal force is also bigger for heavier vehicles and sharper curves.",
      "Kecepatan dua kali → jarak pengereman, gaya sentrifugal, dan gaya benturan sekitar 4 kali. Gaya sentrifugal juga lebih besar pada kendaraan berat dan tikungan tajam."),
    T("ブレーキは前後いっしょに、数回に分けて。乾いた道は前輪をやや強く、すべりやすい道は後輪をやや強く。急ブレーキはやむを得ないときだけ。",
      "Use front and rear brakes together, in several steps. On dry roads a little more front, on slippery roads a little more rear. Brake hard only when unavoidable.",
      "Rem depan dan belakang bersamaan, beberapa kali. Jalan kering: depan sedikit lebih kuat; jalan licin: belakang sedikit lebih kuat. Rem mendadak hanya jika terpaksa."),
    T("カーブは手前で速度を落とし、カーブの中は車体と体をいっしょに傾けます。カーブの中でブレーキをかけない。",
      "Slow down before a curve and lean with the moped inside it. Don't brake in the middle of a curve.",
      "Pelankan sebelum tikungan dan condongkan badan bersama motor di tikungan. Jangan mengerem di tengah tikungan."),
    T("雨の日は速度を落として車間距離を長く。水たまりのあとはブレーキを軽くかけて乾かします。速すぎるとタイヤが水に浮きます。",
      "In rain, slow down and keep a longer gap. After a puddle, brake lightly to dry the brakes. Too fast, and tyres float on water.",
      "Saat hujan, pelankan dan jaga jarak lebih jauh. Setelah genangan, rem pelan untuk mengeringkan. Terlalu cepat, ban bisa mengambang di air.")
  ],
  trap: [
    T("×「速度が2倍で制動距離も2倍」→ ○ 約4倍。",
      "✗ 'Double speed, double braking distance' → ✓ About 4 times.",
      "✗ 'Kecepatan dua kali, jarak rem dua kali' → ✓ Sekitar 4 kali."),
    T("×「止まる直前までブレーキを強く踏み続ける」→ ○ 数回に分けてかける。",
      "✗ 'Keep braking hard until you stop' → ✓ Brake in several steps.",
      "✗ 'Terus rem keras sampai berhenti' → ✓ Rem beberapa kali.")
  ],
  manga: [
    M("gen", "happy", "下り坂だから35km/hでもいいよね。", "It's downhill, so 35 km/h is fine, right?", "Turunan, jadi 35 km/jam boleh, kan?"),
    M("sen", "stop", "原付は30km/hまで。下り坂でも同じです。", "Mopeds max 30 km/h, downhill too.", "Gentsuki maksimal 30 km/jam, turunan juga."),
    M("gen", "oops", "急ブレーキでタイヤがすべっちゃった…", "I braked hard and the tyre skidded…", "Aku rem mendadak dan bannya tergelincir…"),
    M("sen", "ok", "前と後ろのブレーキをいっしょに、何回かに分けてかけます。", "Use both brakes together, in a few steps.", "Pakai rem depan dan belakang bersamaan, beberapa kali.")
  ]
},
{ n: 7, ic: "徐", col: "#c25a00",
  t: T("徐行・一時停止・踏切", "Slow down, stop, railway crossings", "Jalan pelan, berhenti, perlintasan kereta"),
  lead: T("「徐行」と「一時停止」はちがう言葉です。どこでするかを覚えます。",
    "'Slow down' and 'stop' are different words. Learn where each is required.",
    "'Jalan pelan' dan 'berhenti sementara' itu berbeda. Pelajari di mana masing-masing wajib."),
  figs: ["rail"],
  pts: [
    T("徐行＝すぐに止まれる速さ（だいたい10km/h以下）。一時停止＝タイヤを完全に止めること。",
      "Slow down = a speed at which you can stop at once (about 10 km/h or less). Stop = the wheels come to a complete stop.",
      "Jalan pelan = kecepatan yang bisa langsung berhenti (sekitar 10 km/jam ke bawah). Berhenti sementara = roda benar-benar berhenti."),
    T("徐行する場所：「徐行」の標識、左右の見通しがきかない交差点（信号がある所・優先道路を走るときは除く）、道路のまがりかど付近、上り坂の頂上付近、急な下り坂。",
      "Slow down at: 'slow' signs, blind junctions (unless there is a signal or you are on a priority road), near road bends, near the top of an uphill, on steep downhills.",
      "Jalan pelan di: rambu 'pelan', persimpangan yang kiri-kanannya tak terlihat (kecuali ada lampu atau Anda di jalan prioritas), dekat tikungan, dekat puncak tanjakan, turunan curam."),
    T("まがりかどは優先道路でも徐行します。交差点で右折・左折するときは、青信号でも徐行します。",
      "At bends you slow down even on a priority road. When turning at a junction, slow down even on green.",
      "Di tikungan tetap pelan walau di jalan prioritas. Saat belok di persimpangan, pelan walau lampu hijau."),
    T("踏切：直前で一時停止して、左右を見て音を聞きます。信号機があって青なら、止まらずに通れます。",
      "Railway crossing: stop just before it, look both ways and listen. If a signal shows green, you may cross without stopping.",
      "Perlintasan: berhenti tepat sebelumnya, lihat kiri-kanan dan dengarkan. Jika ada lampu dan hijau, boleh lewat tanpa berhenti."),
    T("踏切の向こうが混んでいたら入りません。渡っている途中で警報機が鳴ったら、あわてずにすぐ外へ出ます。",
      "Don't enter if the far side is jammed. If the alarm starts while you are crossing, keep calm and get out at once.",
      "Jangan masuk jika sisi seberang macet. Jika alarm berbunyi saat menyeberang, tenang dan segera keluar."),
    T("線路の外側に落ちないよう、踏切ではやや中央寄りを通ります。",
      "On the crossing, ride a little toward the middle so you don't drop off the edge.",
      "Di perlintasan, lewat sedikit ke tengah agar roda tidak terperosok di pinggir.")
  ],
  trap: [
    T("×「一時停止＝10km/h以下で進む」→ ○ 完全に止まる。",
      "✗ 'Stop = go at 10 km/h or less' → ✓ A complete stop.",
      "✗ 'Berhenti sementara = jalan 10 km/jam' → ✓ Benar-benar berhenti."),
    T("×「急な上り坂は徐行」→ ○ 上り坂は頂上付近。急なのは下り坂。",
      "✗ 'Slow down on steep uphills' → ✓ Near the top of uphills, and on steep downhills.",
      "✗ 'Pelan di tanjakan curam' → ✓ Dekat puncak tanjakan, dan di turunan curam.")
  ],
  manga: [
    M("gen", "happy", "青信号だから、右折もこのままの速さで！", "It's green, so I'll turn right at full speed!", "Hijau, jadi belok kanan dengan kecepatan ini saja!"),
    M("sen", "stop", "交差点で曲がるときは、青でも徐行です。", "When turning at a junction, slow down even on green.", "Saat belok di persimpangan, pelan walau hijau."),
    M("gen", "think", "踏切に信号があって青なら？", "What if the railway crossing has a green signal?", "Kalau perlintasan ada lampu hijau?"),
    M("sen", "ok", "そのときは一時停止しないで通れます。", "Then you may cross without stopping.", "Kalau begitu boleh lewat tanpa berhenti.")
  ]
},
{ n: 8, ic: "歩", col: "#0e8a8a",
  t: T("歩行者と自転車を守る", "Protecting pedestrians and cyclists", "Melindungi pejalan kaki dan pesepeda"),
  lead: T("横断歩道では歩行者がいちばん先。子ども、高齢の人、自転車にも気をつけます。",
    "At a crosswalk, pedestrians come first. Watch for children, older people and cyclists too.",
    "Di zebra cross, pejalan kaki didahulukan. Perhatikan juga anak-anak, lansia, dan pesepeda."),
  figs: ["cross"],
  pts: [
    T("横断歩道に人がいる・渡ろうとしている：手前で一時停止して、先に渡らせます。",
      "If someone is crossing or about to cross, stop before the crosswalk and let them go first.",
      "Jika ada orang menyeberang atau akan menyeberang, berhenti sebelum zebra cross dan biarkan mereka lewat dulu."),
    T("人がいるか分からないときは、止まれる速さで近づきます。いないことがはっきりしていれば、そのまま進めます。",
      "If you can't tell, approach at a speed you can stop from. If it's clearly empty, you may go on.",
      "Jika tidak jelas, dekati dengan kecepatan yang bisa berhenti. Jika jelas kosong, boleh terus."),
    T("横断歩道の手前に止まっている車があれば、その横を通って前に出る前に一時停止します。",
      "If a vehicle is stopped before the crosswalk, stop before passing it and moving in front of it.",
      "Jika ada kendaraan berhenti sebelum zebra cross, berhenti dulu sebelum melewati sampingnya."),
    T("横断歩道を渡る自転車もじゃましません。自転車の右側を通るとき、間がせまければ速度を落とします。",
      "Don't block cyclists on the crosswalk. When passing a cyclist on its right without enough space, slow down.",
      "Jangan menghalangi sepeda di zebra cross. Saat melewati sepeda di sisi kanannya tanpa ruang cukup, pelankan."),
    T("路面電車が止まって人が乗り降りしている：安全地帯がなければ後ろで止まって待つ。安全地帯があるとき、または乗り降りする人がいなくて1.5m以上あけられるときは徐行で進めます。",
      "A tram stopped for passengers: without a safety zone, stop behind and wait. With a safety zone, or with no passengers and 1.5 m of space, pass slowly.",
      "Trem berhenti untuk penumpang: tanpa zona aman, berhenti di belakang dan tunggu. Ada zona aman, atau tidak ada penumpang dan jarak 1,5 m, boleh lewat pelan."),
    T("歩行者用道路は許可を受けた車だけ、徐行で。水や泥をはねない。夜は黒っぽい服の人が見えにくい。",
      "Pedestrian-only roads: permitted vehicles only, slowly. Don't splash people. At night, people in dark clothes are hard to see.",
      "Jalan khusus pejalan kaki: hanya kendaraan berizin, pelan. Jangan menciprati orang. Malam hari, orang berbaju gelap sulit terlihat."),
    T("児童＝6歳以上13歳未満。幼児＝6歳未満。",
      "A 'child' is 6 to 12 years old; an 'infant' is under 6.",
      "'Anak' berusia 6 sampai 12 tahun; 'balita' di bawah 6 tahun.")
  ],
  trap: [
    T("×「先に通れそうなら進んでよい」→ ○ 一時停止して先に渡らせる。",
      "✗ 'Go if you can get there first' → ✓ Stop and let them cross.",
      "✗ 'Boleh jalan kalau bisa lewat duluan' → ✓ Berhenti dan biarkan menyeberang."),
    T("×「幼児は7歳未満」→ ○ 6歳未満。",
      "✗ 'Infants are under 7' → ✓ Under 6.",
      "✗ 'Balita di bawah 7 tahun' → ✓ Di bawah 6 tahun.")
  ],
  manga: [
    M("gen", "happy", "あの人より先に通れそう！", "I can get past before that person!", "Aku bisa lewat sebelum orang itu!"),
    M("sen", "stop", "渡ろうとしている人がいたら、一時停止です。", "If someone is about to cross, you stop.", "Jika ada yang akan menyeberang, berhenti."),
    M("gen", "think", "前の車が止まってる。横から抜けちゃう？", "The car ahead has stopped. Shall I pass it?", "Mobil depan berhenti. Aku lewati saja?"),
    M("sen", "ok", "前に出る前に一時停止。かげから人が出てきます。", "Stop before going past it. Someone may step out from behind.", "Berhenti dulu sebelum lewat. Bisa ada orang muncul dari baliknya.")
  ]
},
{ n: 9, ic: "交", col: "#1453b0",
  t: T("交差点と二段階右折", "Intersections and two-stage right turns", "Persimpangan dan belok kanan dua tahap"),
  lead: T("原付の右折は2種類。どちらかは「信号があって片側3車線以上か」と標識で決まります。",
    "A moped turns right in one of two ways. Which one depends on whether there is a signal with three or more lanes each way, and on signs.",
    "Gentsuki belok kanan dengan dua cara. Mana yang dipakai tergantung ada lampu dan tiga lajur atau lebih per arah, serta rambu."),
  figs: ["turn"],
  pts: [
    T("左折：前もって道路の左端に寄り、交差点の左の角に沿って徐行。左後ろの自転車を巻き込まないように。",
      "Left turn: move to the left edge in advance and turn slowly along the corner. Don't cut off cyclists on your left.",
      "Belok kiri: menepi ke kiri lebih dulu dan belok pelan menyusuri sudut. Jangan menyerempet sepeda di kiri belakang."),
    T("小回り右折：前もって道路の中央に寄り（一方通行は右端）、交差点の中心のすぐ内側を徐行します。",
      "Small right turn: move to the centre of the road in advance (right edge on one-way roads) and turn slowly just inside the centre of the junction.",
      "Belok kanan kecil: ke tengah jalan lebih dulu (tepi kanan di jalan satu arah), lalu belok pelan tepat di dalam titik tengah persimpangan."),
    T("二段階右折をする所：信号などで交通整理された、片側3車線以上の交差点。「二段階」の標識がある交差点。「小回り」の標識や信号のない交差点は小回り。",
      "Two-stage right turn: at junctions with signals and three or more lanes each way, or with a 'two-stage' sign. With a 'small turn' sign, or no signal, turn the small way.",
      "Dua tahap: di persimpangan berlampu dengan tiga lajur atau lebih per arah, atau ada rambu 'dua tahap'. Jika ada rambu 'belok kecil' atau tanpa lampu, belok kecil."),
    T("手順：30m手前で右の合図→左端に寄る→青でまっすぐ向こう側へ→そこで止まって右に向きを変え、合図をやめる→前の信号が青になったら進む。",
      "Steps: signal right 30 m before → keep left → on green go straight across → stop there, face right, stop signalling → go when the light in front turns green.",
      "Langkah: isyarat kanan 30 m sebelumnya → menepi kiri → saat hijau lurus ke seberang → berhenti, hadap kanan, matikan isyarat → jalan saat lampu di depan hijau."),
    T("右折する車は、直進・左折する車をじゃましません（先に交差点に入っていても）。",
      "A vehicle turning right must not block vehicles going straight or turning left, even if it entered first.",
      "Kendaraan belok kanan tidak boleh menghalangi yang lurus atau belok kiri, walau masuk lebih dulu."),
    T("信号のない交差点：優先道路や広い道路の車が先。幅が同じなら左から来る車が先。路面電車はいつも先。",
      "No signal: vehicles on a priority road or wider road go first. If equal, the one from the left goes first. Trams always go first.",
      "Tanpa lampu: kendaraan di jalan prioritas atau jalan lebih lebar duluan. Jika sama lebar, yang dari kiri duluan. Trem selalu duluan."),
    T("環状交差点：入る前に徐行。中を走る車が先。右回りで、左端に寄って通ります。",
      "Roundabout: slow down before entering; vehicles inside go first. Go round clockwise, keeping to the left.",
      "Bundaran: pelan sebelum masuk; kendaraan di dalam didahulukan. Berputar searah jarum jam dan tetap di kiri."),
    T("信号待ちで大型車の左にぴったり並ばない。運転席から見えず、左折で巻き込まれます。",
      "Don't wait right beside a large vehicle's left side. The driver can't see you and may hit you when turning left.",
      "Jangan menunggu tepat di sisi kiri kendaraan besar. Sopir tidak melihat Anda dan bisa menyerempet saat belok kiri.")
  ],
  trap: [
    T("×「向こう側に着いたらすぐ右へ」→ ○ 前の信号が青になってから。",
      "✗ 'Turn as soon as you reach the far side' → ✓ Wait until the light in front is green.",
      "✗ 'Langsung belok begitu sampai seberang' → ✓ Tunggu lampu di depan hijau."),
    T("×「信号がなくても3車線なら二段階」→ ○ 二段階は交通整理された交差点（または標識）。",
      "✗ 'Three lanes means two-stage even without a signal' → ✓ Only at controlled junctions, or where a sign says so.",
      "✗ 'Tiga lajur tanpa lampu juga dua tahap' → ✓ Hanya di persimpangan berlampu, atau jika ada rambu.")
  ],
  manga: [
    M("gen", "happy", "3車線の交差点。右の車線から右折しよう。", "Three lanes here. I'll turn right from the right lane.", "Tiga lajur. Aku belok kanan dari lajur kanan."),
    M("sen", "stop", "信号のある片側3車線以上の交差点は、二段階右折です。", "With a signal and three or more lanes, it's a two-stage turn.", "Persimpangan berlampu dengan tiga lajur atau lebih: dua tahap."),
    M("gen", "think", "向こう側に着いた！すぐ右へ…", "I'm across! Now straight to the right…", "Sudah di seberang! Langsung ke kanan…"),
    M("sen", "ok", "止まって向きを変えて、前の信号が青になるのを待ちます。", "Stop, turn to face right, and wait for the light in front to go green.", "Berhenti, hadap kanan, dan tunggu lampu di depan hijau.")
  ]
},
{ n: 10, ic: "追", col: "#5b6b86",
  t: T("追越し・行き違い・緊急自動車", "Overtaking, oncoming traffic, emergency vehicles", "Menyalip, berpapasan, kendaraan darurat"),
  lead: T("追い越しは右側からが基本。してはいけない場所を覚えます。",
    "Overtake on the right. Learn the places where overtaking is banned.",
    "Menyalip dari kanan. Pelajari tempat yang dilarang menyalip."),
  figs: ["pass"],
  pts: [
    T("前の車の右側を通って追い越します（前の車が右折のため中央に寄っているときは左側）。",
      "Overtake on the right of the vehicle ahead (on the left if it has moved to the centre to turn right).",
      "Menyalip di kanan kendaraan depan (di kiri jika kendaraan itu sudah ke tengah untuk belok kanan)."),
    T("追越し禁止：標識の所、道路のまがりかど付近、上り坂の頂上付近、急な下り坂、車両通行帯のないトンネル、交差点・踏切・横断歩道・自転車横断帯とその手前30m（優先道路の交差点は除く）。",
      "No overtaking: where signed, near bends, near the top of an uphill, on steep downhills, in tunnels without lanes, and at junctions, railway crossings, crosswalks and bicycle crossings plus 30 m before them (except junctions on a priority road).",
      "Dilarang menyalip: ada rambu, dekat tikungan, dekat puncak tanjakan, turunan curam, terowongan tanpa lajur, serta persimpangan, perlintasan, zebra cross, penyeberangan sepeda dan 30 m sebelumnya (kecuali persimpangan di jalan prioritas)."),
    T("前の車が自動車を追い越そうとしているときに追い越すのは二重追越しで禁止。前の車が原付を追い越すときは二重追越しではありません。",
      "Overtaking a vehicle that is itself overtaking a car is 'double overtaking' and banned. If it is overtaking a moped, that is not double overtaking.",
      "Menyalip kendaraan yang sedang menyalip mobil adalah 'menyalip ganda' dan dilarang. Jika ia menyalip gentsuki, itu bukan menyalip ganda."),
    T("止まっている車や徐行している車の前に割り込まない。追越し禁止の場所でも、自転車や電動キックボードは追い越せます。",
      "Don't cut in front of stopped or slow vehicles. Even where overtaking is banned, you may pass bicycles and e-kick scooters.",
      "Jangan memotong di depan kendaraan yang berhenti atau pelan. Di tempat dilarang menyalip pun, sepeda dan skuter listrik boleh disalip."),
    T("行き違い：障害物がある側が止まるか減速してゆずります。坂道は上りが優先（近くに待避所があれば上りの車でもそこでゆずる）。",
      "Meeting oncoming traffic: the side with the obstacle stops or slows to give way. On slopes, uphill has priority (but use a nearby passing place even when going up).",
      "Berpapasan: sisi yang ada rintangan berhenti atau pelan memberi jalan. Di jalan miring, yang naik didahulukan (tapi gunakan tempat menepi terdekat walau naik)."),
    T("緊急自動車：交差点やその近くでは、交差点を避けて左に寄り一時停止。それ以外の所では左に寄って道をゆずります。",
      "Emergency vehicles: at or near a junction, clear the junction, keep left and stop. Elsewhere, keep left and give way.",
      "Kendaraan darurat: di atau dekat persimpangan, keluar dari persimpangan, menepi kiri dan berhenti. Di tempat lain, menepi kiri dan beri jalan.")
  ],
  trap: [
    T("×「急な上り坂は追越し禁止」→ ○ 上り坂の頂上付近と急な下り坂。",
      "✗ 'No overtaking on steep uphills' → ✓ Near the top of uphills, and steep downhills.",
      "✗ 'Dilarang menyalip di tanjakan curam' → ✓ Dekat puncak tanjakan, dan turunan curam."),
    T("×「踏切の前後30m」→ ○ 手前30mだけ。",
      "✗ '30 m before and after a railway crossing' → ✓ Only 30 m before it.",
      "✗ '30 m sebelum dan sesudah perlintasan' → ✓ Hanya 30 m sebelumnya.")
  ],
  manga: [
    M("gen", "happy", "まがりかどだけど、先がよく見えるから追い越そう。", "It's a bend, but I can see well, so I'll overtake.", "Ini tikungan, tapi terlihat jelas, aku menyalip saja."),
    M("sen", "stop", "まがりかどの近くは、先がよく見えても追い越してはいけません。", "Near a bend, overtaking is banned even if you can see well.", "Dekat tikungan dilarang menyalip walau terlihat jelas."),
    M("gen", "oops", "後ろからサイレンが！", "A siren behind me!", "Ada sirene di belakang!"),
    M("sen", "ok", "交差点の近くなら、交差点を避けて左に寄って一時停止。", "Near a junction: clear it, keep left and stop.", "Dekat persimpangan: keluar dari persimpangan, menepi kiri, dan berhenti.")
  ]
},
{ n: 11, ic: "P", col: "#1d6fd8",
  t: T("駐車と停車", "Parking and stopping", "Parkir dan berhenti"),
  lead: T("「駐車」と「停車」のちがいと、止めてはいけない場所の距離を覚えます。",
    "Learn the difference between parking and stopping, and the distances where you may not do them.",
    "Pelajari beda parkir dan berhenti, serta jarak tempat yang dilarang."),
  figs: ["park"],
  pts: [
    T("駐車＝続けて止める、または運転する人がすぐ運転できない状態。停車＝駐車にあたらない短い停止（人の乗り降り、5分以内の荷物の積みおろし）。",
      "Parking = staying stopped, or the rider can't drive off at once. Stopping = a short stop that isn't parking (people getting on or off, loading for up to 5 minutes).",
      "Parkir = berhenti terus, atau pengendara tidak bisa langsung jalan. Berhenti = berhenti singkat yang bukan parkir (orang naik/turun, bongkar muat sampai 5 menit)."),
    T("駐車も停車もだめ（5m）：交差点、まがりかど、横断歩道・自転車横断帯の前後。",
      "No parking or stopping within 5 m: junctions, bends, before and after crosswalks and bicycle crossings.",
      "Dilarang parkir dan berhenti dalam 5 m: persimpangan, tikungan, sebelum dan sesudah zebra cross dan penyeberangan sepeda."),
    T("駐車も停車もだめ（10m）：踏切の前後、安全地帯の左側と前後、バス・路面電車の停留所の標示板から（運行時間中）。",
      "No parking or stopping within 10 m: before and after railway crossings, beside and around safety zones, from bus or tram stop signs (during service hours).",
      "Dilarang parkir dan berhenti dalam 10 m: sebelum dan sesudah perlintasan, di kiri dan sekitar zona aman, dari papan halte bus atau trem (jam operasi)."),
    T("ほかに駐停車禁止：坂の頂上付近・急な坂、トンネル、軌道敷内、標識のある所。",
      "Also no parking or stopping: near hilltops and on steep slopes, in tunnels, on tram tracks, where signed.",
      "Juga dilarang: dekat puncak dan di jalan curam, terowongan, di atas rel trem, ada rambu."),
    T("駐車だけだめ（停車はできる）：火災報知機から1m、車庫の出入口から3m、工事区域・消防の器具置場・消火栓などから5m。",
      "No parking (stopping OK): 1 m from fire alarms, 3 m from garage entrances, 5 m from roadworks, fire equipment stores and hydrants.",
      "Dilarang parkir (berhenti boleh): 1 m dari alarm kebakaran, 3 m dari pintu garasi, 5 m dari area konstruksi, gudang alat pemadam, dan hidran."),
    T("止めるときは道路の左端に沿います。駐車するときは右側に3.5m以上の余地を残します。",
      "Stop along the left edge. When parking, leave at least 3.5 m clear on your right.",
      "Berhenti di tepi kiri. Saat parkir, sisakan ruang 3,5 m atau lebih di kanan."),
    T("路側帯の幅が0.75mをこえるときは中に入り、左に0.75m以上あけます（白線2本の路側帯には入れない）。",
      "If the roadside strip is wider than 0.75 m, go into it and leave 0.75 m on your left (not into strips with two white lines).",
      "Jika jalur tepi jalan lebih dari 0,75 m, masuk ke dalamnya dan sisakan 0,75 m di kiri (tidak boleh masuk jalur bergaris dua).")
  ],
  trap: [
    T("×「消火栓から5mは駐停車禁止」→ ○ 駐車禁止（停車はできる）。",
      "✗ 'No stopping within 5 m of a hydrant' → ✓ No parking; stopping is OK.",
      "✗ 'Dilarang berhenti 5 m dari hidran' → ✓ Dilarang parkir; berhenti boleh."),
    T("×「横断歩道の前後10m」→ ○ 5m。10mは踏切・安全地帯・バス停。",
      "✗ '10 m around crosswalks' → ✓ 5 m. 10 m is for railway crossings, safety zones and bus stops.",
      "✗ '10 m di sekitar zebra cross' → ✓ 5 m. 10 m untuk perlintasan, zona aman, dan halte.")
  ],
  manga: [
    M("gen", "think", "交差点の中で、ちょっと荷物を下ろすだけ…", "I'll just unload something in the junction for a second…", "Aku cuma menurunkan barang sebentar di persimpangan…"),
    M("sen", "stop", "交差点の中は、短い時間でも止められません。", "You can't stop inside a junction, even briefly.", "Tidak boleh berhenti di persimpangan, walau sebentar."),
    M("gen", "think", "消火栓の前で、人を降ろすだけならいい？", "Can I just drop someone off by a hydrant?", "Boleh menurunkan orang di depan hidran?"),
    M("sen", "ok", "消火栓の5m以内は駐車禁止。停車ならできます。", "Within 5 m of a hydrant, no parking. A stop is OK.", "Dalam 5 m dari hidran dilarang parkir. Berhenti boleh.")
  ]
},
{ n: 12, ic: "!", col: "#e0901a",
  t: T("危険予測", "Hazard prediction", "Prediksi bahaya"),
  lead: T("問47・48の危険予測は「〜かもしれない」で考えます。3つ全部正しく答えて2点です。",
    "For hazard questions 47 and 48, think 'something might happen'. All three answers must be right for 2 points.",
    "Untuk soal prediksi bahaya 47 dan 48, pikirkan 'mungkin terjadi'. Ketiga jawaban harus benar untuk 2 poin."),
  figs: ["hazard"],
  pts: [
    T("「だろう運転」ではなく「かもしれない運転」。相手が止まるだろう、気づいているだろう、と考えません。",
      "Don't assume others will stop or have seen you. Think about what might happen.",
      "Jangan menganggap orang lain pasti berhenti atau melihat Anda. Pikirkan apa yang mungkin terjadi."),
    T("駐車車両のかげ：人が出てくるかもしれない → 速度を落とし、間をあけて通る。",
      "Behind a parked car: someone might step out → slow down and leave a wide gap.",
      "Di balik mobil parkir: orang mungkin muncul → pelankan dan beri jarak lebar."),
    T("右折で対向のトラックのかげ：二輪車が来るかもしれない → 通過したあとも確かめる。",
      "Turning right behind an oncoming truck: a motorbike might follow it → check again after it passes.",
      "Belok kanan di balik truk dari depan: motor mungkin menyusul → periksa lagi setelah truk lewat."),
    T("左折：左後ろから自転車が来るかもしれない → ミラーと目で確かめる。曲がった先の横断歩道にも人がいるかもしれない。",
      "Turning left: a cyclist might come from behind on the left → check with mirror and eyes. Someone may be on the crosswalk after the turn.",
      "Belok kiri: sepeda mungkin datang dari kiri belakang → cek spion dan lihat langsung. Mungkin ada orang di zebra cross setelah belokan."),
    T("見通しの悪いわき道：車や自転車が出てくるかもしれない → 手前で速度を落とす。",
      "A blind side road: a car or bike might come out → slow down before it.",
      "Jalan samping yang tak terlihat: mobil atau sepeda mungkin keluar → pelankan sebelumnya."),
    T("原付は小さいので見落とされやすく、遠く・遅く見られます。「加速してすばやく通り抜ける」答えはほとんど×です。",
      "Mopeds are small, so others miss them or misjudge distance and speed. Answers that say 'speed up and get past quickly' are almost always wrong.",
      "Gentsuki kecil sehingga mudah tak terlihat atau disangka jauh dan lambat. Jawaban 'percepat dan lewat cepat' hampir selalu salah.")
  ],
  trap: [
    T("×「自転車は気づいて止まるはず」→ ○ 気づいていないかもしれない。",
      "✗ 'The cyclist will notice and stop' → ✓ They might not have noticed.",
      "✗ 'Pesepeda pasti sadar dan berhenti' → ✓ Mungkin belum sadar.")
  ],
  manga: [
    M("gen", "happy", "対向車が来る前に、駐車車両の横を急いで抜けよう。", "I'll zip past the parked car before the oncoming one arrives.", "Aku lewati mobil parkir cepat-cepat sebelum mobil dari depan datang."),
    M("sen", "stop", "車のかげから人が出てくるかもしれません。", "Someone might step out from behind that car.", "Bisa ada orang muncul dari balik mobil itu."),
    M("gen", "think", "じゃあ、どうすればいい？", "Then what should I do?", "Lalu harus bagaimana?"),
    M("sen", "ok", "速度を落として、間をあけて通ります。", "Slow down and leave a wide gap.", "Pelankan dan beri jarak lebar.")
  ]
}
];

/* 数字まとめ：[数字, 意味, 単元] */
const NUMS = [
  { h: T("速さ", "Speed", "Kecepatan"), rows: [
    ["30km/h", T("原付の最高速度（標識がないとき）。新基準原付も同じ", "Moped top speed without a sign; same for new-standard mopeds", "Kecepatan maksimal gentsuki tanpa rambu; sama untuk standar baru"), 6],
    ["60km/h", T("自動車の一般道路の法定速度", "Car speed limit on ordinary roads", "Batas kecepatan mobil di jalan biasa"), 6],
    ["30km/h", T("自動車：中央線や車両通行帯のない一般道路（2026年9月から）", "Cars on roads with no centre line or lanes (from Sept 2026)", "Mobil di jalan tanpa garis tengah atau lajur (sejak Sept 2026)"), 6],
    ["10km/h", T("徐行のめやす（すぐ止まれる速さ）", "Rough speed for 'slow down'", "Perkiraan kecepatan 'jalan pelan'"), 7],
    ["×4", T("速度2倍で制動距離・遠心力・衝撃力は約4倍", "Double speed: about 4× braking distance, centrifugal force, impact", "Kecepatan 2×: jarak rem, gaya sentrifugal, benturan sekitar 4×"), 6]
  ]},
  { h: T("荷物", "Loads", "Muatan"), rows: [
    ["30kg", T("積載装置に積める重さ", "Weight on the carrier", "Berat di tempat muatan"), 3],
    ["120kg", T("リヤカーを引くとき、リヤカーに積める重さ", "Weight on a towed rear cart", "Berat di gerobak yang ditarik"), 3],
    ["+0.3m", T("長さ：前後それぞれ0.3mまではみ出せる", "Length: up to 0.3 m out front and back", "Panjang: menonjol 0,3 m depan dan belakang"), 3],
    ["0.15m", T("幅：左右それぞれのはみ出し", "Width: overhang on each side", "Lebar: tonjolan tiap sisi"), 3],
    ["2m", T("高さ：地面から", "Height from the ground", "Tinggi dari tanah"), 3]
  ]},
  { h: T("合図", "Signals", "Isyarat"), rows: [
    ["30m", T("右左折・転回の合図はその手前から", "Signal before a turn or U-turn", "Isyarat sebelum belok atau putar balik"), 4],
    ["3秒", T("進路変更の合図は約3秒前", "Signal about 3 seconds before changing course", "Isyarat sekitar 3 detik sebelum pindah jalur"), 4]
  ]},
  { h: T("駐車・停車", "Parking and stopping", "Parkir dan berhenti"), rows: [
    ["5m", T("駐停車禁止：交差点・まがりかど・横断歩道・自転車横断帯", "No parking or stopping: junctions, bends, crosswalks, bicycle crossings", "Dilarang parkir/berhenti: persimpangan, tikungan, zebra cross, penyeberangan sepeda"), 11],
    ["10m", T("駐停車禁止：踏切・安全地帯・バスや路面電車の停留所", "No parking or stopping: railway crossings, safety zones, bus and tram stops", "Dilarang parkir/berhenti: perlintasan, zona aman, halte bus dan trem"), 11],
    ["1m", T("駐車禁止：火災報知機", "No parking: fire alarm", "Dilarang parkir: alarm kebakaran"), 11],
    ["3m", T("駐車禁止：駐車場・車庫の出入口", "No parking: garage and car park entrances", "Dilarang parkir: pintu garasi dan tempat parkir"), 11],
    ["5m", T("駐車禁止：消火栓・消防の器具置場・道路工事", "No parking: hydrants, fire equipment stores, roadworks", "Dilarang parkir: hidran, gudang alat pemadam, konstruksi jalan"), 11],
    ["3.5m", T("駐車するとき右側に残す余地", "Space to leave on your right when parking", "Ruang di kanan saat parkir"), 11],
    ["0.75m", T("路側帯がこれより広ければ中に入り、左にこれだけあける", "Roadside strip wider than this: go in and leave this much on the left", "Jalur tepi lebih lebar dari ini: masuk dan sisakan sebanyak ini di kiri"), 11]
  ]},
  { h: T("追越し・路面電車", "Overtaking and trams", "Menyalip dan trem"), rows: [
    ["30m", T("交差点・踏切・横断歩道・自転車横断帯の手前は追越し禁止", "No overtaking within 30 m before junctions, railway crossings, crosswalks, bicycle crossings", "Dilarang menyalip 30 m sebelum persimpangan, perlintasan, zebra cross, penyeberangan sepeda"), 10],
    ["1.5m", T("路面電車との間をこれだけあけられ、乗り降りする人がいなければ徐行で進める", "Pass a stopped tram slowly if you have this gap and nobody is getting on or off", "Lewati trem dengan pelan jika jaraknya sebesar ini dan tidak ada penumpang"), 8]
  ]},
  { h: T("人と乗り物", "People and vehicles", "Orang dan kendaraan"), rows: [
    ["16歳", T("原付免許をとれる年齢", "Age for a moped licence", "Usia untuk SIM gentsuki"), 1],
    ["50cc", T("原付の排気量（電動は0.6kW）", "Moped engine size (0.6 kW if electric)", "Ukuran mesin gentsuki (listrik 0,6 kW)"), 1],
    ["125cc", T("新基準原付（出力4.0kW以下）", "New-standard moped (4.0 kW or less)", "Gentsuki standar baru (4,0 kW ke bawah)"), 1],
    ["3車線", T("信号のある片側3車線以上の交差点は二段階右折", "Two-stage right turn at signalled junctions with 3+ lanes each way", "Belok kanan dua tahap di persimpangan berlampu dengan 3+ lajur per arah"), 9],
    ["6歳", T("6歳未満は幼児、6歳以上13歳未満は児童", "Under 6: infant; 6 to 12: child", "Di bawah 6: balita; 6 sampai 12: anak"), 8]
  ]}
];
