#!/usr/bin/env python3
"""Generate src/content.ts for Bahasa Jepang XI.
Sources: tools/live-chapters.json (bab 15/16/18 from live site)
         + authored bab 13/14 from PPTX extracts (tools/Bab13.txt, Bab14.txt)
"""
import json, os, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLS = ROOT / 'tools'

live = json.loads((TOOLS / 'live-chapters.json').read_text())

def T(r, j, m, image=None):
    d = {'r': r, 'j': j, 'm': m}
    if image: d['image'] = image
    return d

# ─── BAB 13: Tempat tinggal (dari Bab13.pptx) ───────────────────────────
bab13 = {
  'id': 13,
  'name': 'Tempat tinggal',
  'roman': 'Doko ni sunde imasu ka.',
  'japanese': 'どこに すんでいますか。',
  'meaning': 'Di mana kamu tinggal?',
  'icon': 'house',
  'overview': 'Menyebut tempat tinggal, letak kota di Indonesia, arah mata angin, serta memperkenalkan kota asal.',
  'sections': [
    {
      'id': 'kota',
      'title': 'Nama kota di Indonesia',
      'intro': 'Pelajari nama kota Indonesia dalam huruf katakana dan romaji untuk memperkenalkan tempat tinggalmu.',
      'kind': 'vocabulary',
      'blocks': [
        {'type': 'words', 'items': [
          T('Jakarta', 'ジャカルタ', 'Jakarta'),
          T('Medan', 'メダン', 'Medan'),
          T('Padang', 'パダン', 'Padang'),
          T('Bandung', 'バンドン', 'Bandung'),
          T('Semarang', 'スマラン', 'Semarang'),
          T('Surabaya', 'スラバヤ', 'Surabaya'),
          T('Yogyakarta', 'ジョグジャカルタ', 'Yogyakarta'),
          T('Denpasar', 'デンパサール', 'Denpasar'),
          T('Makassar', 'マカッサル', 'Makassar'),
          T('Balikpapan', 'バリックパパン', 'Balikpapan'),
          T('Manado', 'マナド', 'Manado'),
          T('Jayapura', 'ジャヤプラ', 'Jayapura'),
        ]},
        {'type': 'paragraphs', 'items': [
          'Ketika bertemu seseorang di tempat wisata, kamu dapat menyebutkan kota tempat tinggalmu dan di mana letaknya.',
          'Setiap nama kota ditulis dengan katakana, disertai romaji dan arti Indonesia agar mudah diingat.',
        ]},
      ],
    },
    {
      'id': 'arah',
      'title': 'Arah mata angin',
      'intro': 'Gunakan arah mata angin untuk menyebut letak kota atau pulau terhadap wilayah lain.',
      'kind': 'vocabulary',
      'blocks': [
        {'type': 'words', 'items': [
          T('kita', 'きた', 'utara'),
          T('minami', 'みなみ', 'selatan'),
          T('higashi', 'ひがし', 'timur'),
          T('nishi', 'にし', 'barat'),
        ]},
        {'type': 'paragraphs', 'items': [
          'Kombinasikan arah dengan nama wilayah, misalnya kita-Sumatera (utara Sumatera) atau nishi-Jawa (barat Jawa).',
          'Pola yang sama dipakai untuk menyebut bagian pulau: chuubu-Jawa (tengah Jawa), higashi-Kalimantan (timur Kalimantan).',
        ]},
        {'type': 'examples', 'items': [
          T('Kita-Sumatera ni arimasu.', 'きたスマトラに あります。', 'Di bagian utara Sumatera.'),
          T('Nishi-Jawa ni arimasu.', 'にしジャワに あります。', 'Di bagian barat Jawa.'),
          T('Minami-Sulawesi ni arimasu.', 'みなみスラウェシに あります。', 'Di bagian selatan Sulawesi.'),
        ]},
      ],
    },
    {
      'id': 'sunde',
      'title': 'Menyebut tempat tinggal',
      'intro': 'Pola sunde imasu digunakan untuk menyatakan di mana seseorang tinggal.',
      'kind': 'explanation',
      'blocks': [
        {'type': 'pattern', 'label': 'Nama tempat + ni + sunde imasu',
         'parts': [T('Jakarta', 'ジャカルタ', 'Jakarta'), T('ni', 'に', 'di'), T('sunde imasu', 'すんでいます', 'tinggal')],
         'example': T('Jakarta ni sunde imasu.', 'ジャカルタに すんでいます。', 'Saya tinggal di Jakarta.')},
        {'type': 'pattern', 'label': 'Pertanyaan: doko ni sunde imasu ka',
         'parts': [T('doko', 'どこ', 'di mana'), T('ni', 'に', 'di'), T('sunde imasu ka', 'すんでいますか', 'tinggal?')],
         'example': T('Doko ni sunde imasu ka?', 'どこに すんでいますか。', 'Di mana kamu tinggal?')},
        {'type': 'examples', 'items': [
          T('Medan ni sunde imasu.', 'メダンに すんでいます。', 'Saya tinggal di Medan.'),
          T('Padang ni sunde imasu.', 'パダンに すんでいます。', 'Saya tinggal di Padang.'),
          T('Watashi wa Bandang ni sunde imasu.', 'わたしは バンドンに すんでいます。', 'Saya tinggal di Bandung.'),
        ]},
        {'type': 'note', 'title': 'Jawaban singkat',
         'text': 'Untuk pertanyaan doko ni sunde imasu ka, jawab dengan menyebut kota + ni sunde imasu, atau pendeknya: Jakarta ni (di Jakarta).'},
      ],
    },
    {
      'id': 'letak',
      'title': 'Letak kota',
      'intro': 'Menyampaikan letak kota atau pulau dengan partikel ni + arimasu.',
      'kind': 'explanation',
      'blocks': [
        {'type': 'pattern', 'label': 'Nama kota + wa + wilayah + ni + arimasu',
         'parts': [T('Padang', 'パダン', 'Padang'), T('wa', 'は', 'topik'), T('nishi-Sumatera', 'にしスマトラ', 'barat Sumatera'), T('ni arimasu', 'に あります', 'berada')],
         'example': T('Padang wa nishi-Sumatera ni arimasu.', 'パダンは にしスマトラに あります。', 'Padang berada di barat Sumatera.')},
        {'type': 'examples', 'items': [
          T('Manado wa kita-Sulawesi ni arimasu.', 'マナドは きたスラウェシに あります。', 'Manado berada di utara Sulawesi.'),
          T('Denpasar wa Bali ni arimasu.', 'デンパサールは バリに あります。', 'Denpasar berada di Bali.'),
          T('Manado wa doko ni arimasu ka?', 'マナドは どこに ありますか。', 'Di mana letak Manado?'),
        ]},
        {'type': 'paragraphs', 'items': [
          'Arimasu dipakai untuk benda mati atau tempat (kota, pulau, bangunan). Imasu untuk makhluk hidup.',
          'Untuk bertanya letak: nama kota + wa doko ni arimasu ka.',
        ]},
      ],
    },
    {
      'id': 'perkenalan',
      'title': 'Memperkenalkan kota',
      'intro': 'Perkenalkan kota asal beserta makanan atau tempat terkenal dengan pola … ga oishii / yuumei desu.',
      'kind': 'explanation',
      'blocks': [
        {'type': 'pattern', 'label': 'Kota + wa + topik + ga + sifat + desu',
         'parts': [T('Yogyakarta', 'ジョグジャカルタ', 'Yogyakarta'), T('gudeg', 'グドゥ', 'gudeg'), T('ga oishii desu', 'が おいしいです', 'lezat')],
         'example': T('Yogyakarta wa gudeg ga oishii desu.', 'ジョグジャカルタは グドゥが おいしいです。', 'Gudeg Yogyakarta lezat.')},
        {'type': 'examples', 'items': [
          T('Bukittinggi wa Jam Gadang ga yuumei desu.', 'ブキティンギは ジャム・ガダンが ゆうめいです。', 'Jam Gadang Bukittinggi terkenal.'),
          T('Jakarta wa monumen ga yuumei desu.', 'ジャカルタは モヌメンが ゆうめいです。', 'Monumen Jakarta terkenal.'),
        ]},
        {'type': 'note', 'title': 'Kosakata pendukung',
         'text': 'yuumei (ゆうめい) = terkenal; oishii (おいしい) = lezat; kirei (きれい) = indah/bersih; aru / arimasu = ada (benda); iru / imasu = ada (makhluk hidup).'},
      ],
    },
    {
      'id': 'pembanding',
      'title': 'Indonesia dan Jepang',
      'intro': 'Bandingkan data wilayah dan penduduk Indonesia dengan Jepang menggunakan angka sederhana.',
      'kind': 'explanation',
      'blocks': [
        {'type': 'table', 'headers': ['Data', 'Indonesia', 'Jepang'],
         'rows': [
           ['Jumlah penduduk', '± 247.000.000 (2012)', '± 126.910.000 (2014)'],
           ['Jumlah pulau', '13.466 (2013)', '6.852 (2009)'],
           ['Luas wilayah', '1.919.440 km² (urutan 15)', '377.873 km² (urutan 61)'],
           ['Panjang timur–barat', '± 5.110 km', '± 3.143 km'],
           ['Panjang utara–selatan', '± 1.888 km', '± 3.020 km'],
         ]},
        {'type': 'paragraphs', 'items': [
          'Indonesia membentang dari barat ke timur sejauh ± 5.110 km, sedangkan Jepang membentang dari utara ke selatan sejauh ± 3.020 km.',
          'Wilayah daratan yang luas memengaruhi kehidupan manusia: keragaman bahasa daerah, iklim, dan sumber daya di Indonesia; musim yang berbeda antara utara dan selatan di Jepang.',
        ]},
      ],
    },
    {
      'id': 'percakapan',
      'title': 'Percakapan tempat tinggal',
      'intro': 'Contoh percakapan saat bertemu teman baru dan membicarakan kota asal.',
      'kind': 'conversation',
      'blocks': [
        {'type': 'dialogue', 'title': 'Bertemu di tempat wisata',
         'turns': [
           {'speaker': 'A', 'r': 'Doko ni sunde imasu ka.', 'j': 'どこに すんでいますか。', 'm': 'Di mana kamu tinggal?'},
           {'speaker': 'B', 'r': 'Yogyakarta ni sunde imasu.', 'j': 'ジョグジャカルタに すんでいます。', 'm': 'Saya tinggal di Yogyakarta.'},
           {'speaker': 'A', 'r': 'Sou desu ka. Yogyakarta wa doko ni arimasu ka.', 'j': 'そうですか。ジョグジャカルタは どこに ありますか。', 'm': 'Begitu. Di mana letak Yogyakarta?'},
           {'speaker': 'B', 'r': 'Nishi-Jawa ni arimasu.', 'j': 'にしジャワに あります。', 'm': 'Di barat Jawa.'},
         ],
         'alternatives': [
           T('Watashi wa Padang ni sunde imasu.', 'わたしは パダンに すんでいます。', 'Saya tinggal di Padang.'),
         ]},
        {'type': 'dialogue', 'title': 'Memperkenalkan tempat terkenal',
         'turns': [
           {'speaker': 'A', 'r': 'Kono machi wa nan ga yuumei desu ka.', 'j': 'このまちは なにが ゆうめいですか。', 'm': 'Apa yang terkenal di kota ini?'},
           {'speaker': 'B', 'r': 'Gudeg ga yuumei desu.', 'j': 'グドゥが ゆうめいです。', 'm': 'Gudeg yang terkenal.'},
           {'speaker': 'A', 'r': 'Sou desu ka. Ii desu ne.', 'j': 'そうですか。いいですね。', 'm': 'Begitu. Bagus ya.'},
         ],
         'alternatives': []},
      ],
    },
    {
      'id': 'budaya',
      'title': 'Kota di Jepang',
      'intro': 'Kenali beberapa kota besar Jepang dan ciri khasnya sebagai bahan perbandingan.',
      'kind': 'culture',
      'blocks': [
        {'type': 'words', 'items': [
          T('Toukyou', 'とうきょう', 'Tokyo — ibu kota Jepang'),
          T('Oosaka', 'おおさか', 'Osaka — pusat kuliner dan bisnis'),
          T('Kyouto', 'きょうと', 'Kyoto — bekas ibu kota, kuil tradisional'),
          T('Sapporo', 'さっぽろ', 'Sapporo — kota besar di Hokkaido'),
          T('Nagoya', 'なごや', 'Nagoya — kota industri di Chubu'),
        ]},
        {'type': 'paragraphs', 'items': [
          'Jepang memiliki 47 prefektur. Tokyo adalah pusat pemerintahan dan ekonomi, sedangkan Kyoto menyimpan banyak warisan budaya seperti kuil dan rumah tradisional.',
          'Sama seperti Indonesia yang memiliki kota-kota besar di setiap pulau, Jepang memiliki kota besar yang tersebar dari Hokkaido di utara hingga Okinawa di selatan.',
        ]},
        {'type': 'note', 'title': 'Contoh perbandingan',
         'text': 'Jakarta wa Toukyou ni arimasu. (Jakarta seperti Tokyo.) — keduanya merupakan pusat pemerintahan dan ekonomi negara masing-masing.'},
      ],
    },
    {
      'id': 'ringkasan',
      'title': 'Ringkasan pola Bab 13',
      'intro': 'Pola-pola berikut dipakai untuk menyebut tempat tinggal dan letak wilayah.',
      'kind': 'explanation',
      'blocks': [
        {'type': 'table', 'headers': ['Pola', 'Fungsi', 'Contoh'],
         'rows': [
           [{'r': '… ni sunde imasu', 'j': '…に すんでいます', 'm': 'tinggal di'}, {'r': 'menyatakan tempat tinggal', 'j': '', 'm': ''}, {'r': 'Jakarta ni sunde imasu.', 'j': 'ジャカルタに すんでいます。', 'm': 'Tinggal di Jakarta.'}],
           [{'r': '… wa … ni arimasu', 'j': '…は …に あります', 'm': 'berada di'}, {'r': 'menyampaikan letak kota/wilayah', 'j': '', 'm': ''}, {'r': 'Padang wa nishi-Sumatera ni arimasu.', 'j': 'パダンは にしスマトラに あります。', 'm': 'Padang di barat Sumatera.'}],
           [{'r': '… ga oishii / yuumei desu', 'j': '…が おいしい／ゆうめいです', 'm': 'lezat / terkenal'}, {'r': 'memperkenalkan ciri khas kota', 'j': '', 'm': ''}, {'r': 'Yogyakarta wa gudeg ga oishii desu.', 'j': 'ジョグジャカルタは グドゥが おいしいです。', 'm': 'Gudeg Yogyakarta lezat.'}],
           [{'r': 'doko ni sunde imasu ka', 'j': 'どこに すんでいますか', 'm': 'di mana tinggal?'}, {'r': 'menanyakan tempat tinggal', 'j': '', 'm': ''}, {'r': 'Doko ni sunde imasu ka?', 'j': 'どこに すんでいますか。', 'm': 'Di mana kamu tinggal?'}],
         ]},
      ],
    },
  ],
}

# ─── BAB 14: Pekerjaan rumah (dari Bab14.pptx) ──────────────────────────
bab14 = {
  'id': 14,
  'name': 'Pekerjaan rumah',
  'roman': 'Yoku souji o shimasu.',
  'japanese': 'よく そうじを します。',
  'meaning': 'Saya sering membersihkan rumah.',
  'icon': 'house',
  'overview': 'Kosakata pekerjaan rumah, frekuensi kegiatan, serta siapa yang melakukan tugas dalam keluarga.',
  'sections': [
    {
      'id': 'pekerjaan',
      'title': 'Nama pekerjaan rumah',
      'intro': 'Kosakata pekerjaan rumah tangga sehari-hari dalam bahasa Jepang.',
      'kind': 'vocabulary',
      'blocks': [
        {'type': 'words', 'items': [
          T('souji o shimasu', 'そうじを します', 'membersihkan rumah'),
          T('sentaku o shimasu', 'せんたくを します', 'mencuci baju'),
          T('ryouri o shimasu', 'りょうりを します', 'memasak'),
          T('sara o araimasu', 'さらを あらいます', 'mencuci piring'),
          T('airon o kakemasu', 'アイロンを かけます', 'menyetrika'),
          T('kaimono o shimasu', 'かいものを します', 'berbelanja'),
          T('hana ni mizu o yarimasu', 'はなに みずを やります', 'menyiram tanaman'),
          T('otetsudai o shimasu', 'おてつだいを します', 'membantu pekerjaan rumah'),
        ]},
        {'type': 'paragraphs', 'items': [
          'Semua pekerjaan rumah memakai pola benda + o + kata kerja. O (を) menandai objek yang dikerjakan.',
          'Kata kerja bentuk -masu menunjukkan kegiatan yang dilakukan secara rutin.',
        ]},
      ],
    },
    {
      'id': 'frekuensi',
      'title': 'Frekuensi kegiatan',
      'intro': 'Kata keterangan frekuensi menunjukkan seberapa sering suatu kegiatan dilakukan.',
      'kind': 'explanation',
      'blocks': [
        {'type': 'words', 'items': [
          T('yoku', 'よく', 'sering'),
          T('tokidoki', 'ときどき', 'kadang-kadang'),
          T('amari', 'あまり', 'jarang (dengan negatif)'),
          T('zenzen', 'ぜんぜん', 'sama sekali (dengan negatif)'),
        ]},
        {'type': 'table', 'headers': ['Frekuensi', 'Bentuk positif', 'Bentuk negatif'],
         'rows': [
           [{'r': 'yoku', 'j': 'よく', 'm': 'sering'}, {'r': 'yoku shimasu', 'j': 'よく します', 'm': 'sering melakukan'}, {'r': '—', 'j': '—', 'm': '—'}],
           [{'r': 'tokidoki', 'j': 'ときどき', 'm': 'kadang-kadang'}, {'r': 'tokidoki shimasu', 'j': 'ときどき します', 'm': 'kadang-kadang melakukan'}, {'r': '—', 'j': '—', 'm': '—'}],
           [{'r': 'amari', 'j': 'あまり', 'm': 'jarang'}, {'r': '—', 'j': '—', 'm': '—'}, {'r': 'amari shimasen', 'j': 'あまり しません', 'm': 'jarang melakukan'}],
           [{'r': 'zenzen', 'j': 'ぜんぜん', 'm': 'sama sekali'}, {'r': '—', 'j': '—', 'm': '—'}, {'r': 'zenzen shimasen', 'j': 'ぜんぜん しません', 'm': 'tidak pernah melakukan'}],
         ]},
        {'type': 'note', 'title': 'Aturan penting',
         'text': 'Amari dan zenzen selalu diikuti bentuk negatif (shimasen). Yoku dan tokidoki dipakai dengan bentuk positif (shimasu).'},
      ],
    },
    {
      'id': 'tanya-frekuensi',
      'title': 'Menanyakan frekuensi',
      'intro': 'Pola pertanyaan dan jawaban singkat tentang seberapa sering membantu pekerjaan rumah.',
      'kind': 'explanation',
      'blocks': [
        {'type': 'pattern', 'label': 'Yoku … o shimasu ka',
         'parts': [T('yoku', 'よく', 'sering'), T('otetsudai', 'おてつだい', 'membantu'), T('o shimasu ka', 'を しますか', 'apakah dilakukan?')],
         'example': T('Yoku otetsudai o shimasu ka?', 'よく おてつだいを しますか。', 'Apakah kamu sering membantu pekerjaan rumah?')},
        {'type': 'examples', 'items': [
          T('Yoku shimasu.', 'よく します。', 'Sering.'),
          T('Tokidoki shimasu.', 'ときどき します。', 'Kadang-kadang.'),
          T('Amari shimasen.', 'あまり しません。', 'Jarang.'),
          T('Zenzen shimasen.', 'ぜんぜん しません。', 'Tidak pernah.'),
        ]},
        {'type': 'pattern', 'label': 'Donna otetsudai o shimasu ka',
         'parts': [T('donna', 'どんな', 'jenis apa'), T('otetsudai', 'おてつだい', 'bantuan'), T('o shimasu ka', 'を しますか', 'apakah dilakukan?')],
         'example': T('Donna otetsudai o shimasu ka?', 'どんな おてつだいを しますか。', 'Pekerjaan rumah apa yang kamu lakukan?')},
      ],
    },
    {
      'id': 'siapa',
      'title': 'Siapa yang melakukan',
      'intro': 'Gunakan partikel ga untuk menyebut pelaku pekerjaan dalam keluarga.',
      'kind': 'explanation',
      'blocks': [
        {'type': 'pattern', 'label': 'Pelaku + ga + kegiatan',
         'parts': [T('chichi', 'ちち', 'ayah'), T('ga', 'が', 'pelaku'), T('souji o shimasu', 'そうじを します', 'membersihkan')],
         'example': T('Chichi ga souji o shimasu.', 'ちちが そうじを します。', 'Ayah membersihkan rumah.')},
        {'type': 'words', 'items': [
          T('watashi', 'わたし', 'saya'),
          T('chichi', 'ちち', 'ayah'),
          T('haha', 'はは', 'ibu'),
          T('ani', 'あに', 'kakak laki-laki'),
          T('ane', 'あね', 'kakak perempuan'),
          T('otouto', 'おとうと', 'adik laki-laki'),
          T('imouto', 'いもうと', 'adik perempuan'),
          T('sofu', 'そふ', 'kakek'),
          T('sobo', 'そぼ', 'nenek'),
        ]},
        {'type': 'examples', 'items': [
          T('Dare ga ryouri o shimasu ka.', 'だれが りょうりを しますか。', 'Siapa yang memasak?'),
          T('Haha ga shimasu. / Haha desu.', 'ははが します。／ ははです。', 'Ibu. / Ibu yang melakukan.'),
          T('Watashi wa yoku ryouri o shimasu.', 'わたしは よく りょうりを します。', 'Saya sering memasak.'),
          T('Imouto wa amari sentaku o shimasen.', 'いもうとは あまり せんたくを しません。', 'Adik perempuan jarang mencuci baju.'),
        ]},
      ],
    },
    {
      'id': 'percakapan',
      'title': 'Percakapan pekerjaan rumah',
      'intro': 'Contoh dialog tentang pembagian tugas dalam keluarga.',
      'kind': 'conversation',
      'blocks': [
        {'type': 'dialogue', 'title': 'Tanya jawab frekuensi',
         'turns': [
           {'speaker': 'A', 'r': 'Yoku otetsudai o shimasu ka.', 'j': 'よく おてつだいを しますか。', 'm': 'Apakah kamu sering membantu?'},
           {'speaker': 'B', 'r': 'Yoku shimasu.', 'j': 'よく します。', 'm': 'Sering.'},
           {'speaker': 'A', 'r': 'Donna otetsudai o shimasu ka.', 'j': 'どんな おてつだいを しますか。', 'm': 'Pekerjaan apa?'},
           {'speaker': 'B', 'r': 'Sara o araimasu.', 'j': 'さらを あらいます。', 'm': 'Mencuci piring.'},
           {'speaker': 'A', 'r': 'Sou desu ka.', 'j': 'そうですか。', 'm': 'Begitu.'},
         ],
         'alternatives': [
           T('Tokidoki shimasu.', 'ときどき します。', 'Kadang-kadang.'),
           T('Amari shimasen.', 'あまり しません。', 'Jarang.'),
         ]},
        {'type': 'dialogue', 'title': 'Siapa yang memasak',
         'turns': [
           {'speaker': 'A', 'r': 'Rina-san no uchi de, dare ga ryouri o shimasu ka.', 'j': 'リナさんの うちで、だれが りょうりを しますか。', 'm': 'Di rumah Rina, siapa yang memasak?'},
           {'speaker': 'B', 'r': 'Haha ga shimasu.', 'j': 'ははが します。', 'm': 'Ibu yang memasak.'},
           {'speaker': 'A', 'r': 'Sou desu ka.', 'j': 'そうですか。', 'm': 'Begitu.'},
         ],
         'alternatives': [
           T('Ani ga shimasu.', 'あにが します。', 'Kakak laki-laki.'),
         ]},
      ],
    },
    {
      'id': 'budaya',
      'title': 'Pembagian tugas di Jepang',
      'intro': 'Budaya Jepang dalam pembagian pekerjaan rumah tangga dan gotong royong.',
      'kind': 'culture',
      'blocks': [
        {'type': 'paragraphs', 'items': [
          'Di Jepang, anak-anak diajarkan membantu pekerjaan rumah sejak kecil melalui kegiatan seperti menyapu, melipat baju, dan menyiapkan makanan. Sekolah juga memiliki piket kelas (seiji) yang membersihkan ruangan bersama.',
          'Pembagian tugas dalam keluarga Jepang berbeda antar generasi. Saat ini, banyak keluarga yang membagi pekerjaan rumah secara merata antara ayah dan ibu.',
        ]},
        {'type': 'words', 'items': [
          T('seiji', 'せいじ', 'piket membersihkan kelas/sekolah'),
          T('kaji', 'かじ', 'pekerjaan rumah tangga'),
          T('otetsudai', 'おてつだい', 'bantuan / membantu'),
        ]},
        {'type': 'note', 'title': 'Refleksi',
         'text': 'Pekerjaan rumah tangga sebaiknya dibagi secara adil agar setiap anggota keluarga bertanggung jawab atas lingkungan bersama.'},
      ],
    },
    {
      'id': 'ringkasan',
      'title': 'Ringkasan pola Bab 14',
      'intro': 'Pola untuk menyatakan pekerjaan rumah, frekuensi, dan pelakunya.',
      'kind': 'explanation',
      'blocks': [
        {'type': 'table', 'headers': ['Pola', 'Fungsi', 'Contoh'],
         'rows': [
           [{'r': '… o shimasu', 'j': '…を します', 'm': 'melakukan …'}, {'r': 'menyatakan kegiatan', 'j': '', 'm': ''}, {'r': 'Souji o shimasu.', 'j': 'そうじを します。', 'm': 'Membersihkan rumah.'}],
           [{'r': 'yoku / tokidoki … shimasu', 'j': 'よく／ときどき … します', 'm': 'sering / kadang-kadang'}, {'r': 'frekuensi positif', 'j': '', 'm': ''}, {'r': 'Yoku sentaku o shimasu.', 'j': 'よく せんたくを します。', 'm': 'Sering mencuci baju.'}],
           [{'r': 'amari / zenzen … shimasen', 'j': 'あまり／ぜんぜん … しません', 'm': 'jarang / sama sekali tidak'}, {'r': 'frekuensi negatif', 'j': '', 'm': ''}, {'r': 'Zenzen souji o shimasen.', 'j': 'ぜんぜん そうじを しません。', 'm': 'Tidak pernah membersihkan.'}],
           [{'r': 'dare ga … shimasu ka', 'j': 'だれが … しますか', 'm': 'siapa yang …?'}, {'r': 'menanyakan pelaku', 'j': '', 'm': ''}, {'r': 'Haha ga ryouri o shimasu.', 'j': 'ははが りょうりを します。', 'm': 'Ibu yang memasak.'}],
         ]},
      ],
    },
  ],
}

# ─── BAB 15: perkuat dari PPTX (tambah kosakata ruangan dari slide) ─────
bab15 = None
for c in live:
    if c['id'] == 15:
        bab15 = c
        break

# Tambah section kosakata tambahan dari PPTX jika perlu — sudah lengkap dari live
# Tambah culture tambahan: proyek merancang rumah (dari PPTX slide 21-25)
if bab15:
    # tambah contoh presentasi ke presentasi section
    for s in bab15['sections']:
        if s['id'] == 'presentasi':
            s['blocks'].append({
                'type': 'reading',
                'title': 'Contoh presentasi · Watashitachi no uchi',
                'items': [
                    T('Watashitachi no uchi o shoukai shimasu.', 'わたしたちの うちを しょうかいします。', 'Kami akan memperkenalkan rumah kami.'),
                    T('Koko wa ima desu. Eakon ya terebi ya sofa ga arimasu.', 'ここは いまです。エアコンや テレビや ソファが あります。', 'Di sini ruang keluarga. Ada AC, televisi, sofa, dan lainnya.'),
                    T('Akarui desu. Kazoku to hanashimasu.', 'あかるいです。かぞくと はなします。', 'Terang. Saya berbicara dengan keluarga.'),
                    T('Koko wa kodomo no heya desu.', 'ここは こどもの へやです。', 'Ini kamar anak.'),
                    T('Douzo yoroshiku onegaishimasu.', 'どうぞ よろしく おねがいします。', 'Salam kenal ya.'),
                ],
            })

# ─── BAB 16 & 18 dari live ──────────────────────────────────────────────
bab16 = next((c for c in live if c['id'] == 16), None)
bab18 = next((c for c in live if c['id'] == 18), None)

# ─── QUESTIONS ──────────────────────────────────────────────────────────
def q(ch, n, prompt, kind, options, correct, explanation, ref=''):
    return {
        'id': f'q{ch}-{n}', 'chapter': ch, 'number': n,
        'prompt': prompt, 'kind': kind,
        'options': [{'id': f'{ch}-{n}-{chr(65+i)}', 'text': t} for i, t in enumerate(options)] if kind != 'essay' else [],
        'correct': f'{ch}-{n}-{correct}' if kind != 'essay' else '',
        'explanation': explanation, 'reference': ref,
    }

questions = []

# BAB 13 — 10 soal
q13 = [
    ('mcq', '「どこに すんでいますか。」 artinya …', ['Di mana kamu tinggal?', 'Apa yang kamu lakukan?', 'Siapa namamu?', 'Dari mana kamu datang?'], 'A',
     'Doko berarti "di mana", ni menunjukkan tempat, sunde imasu berarti "tinggal", ka menandai pertanyaan.'),
    ('mcq', '「ジャカルタに すんでいます。」 — Jawaban yang tepat untuk pertanyaan di atas adalah …', ['Saya tinggal di Jakarta.', 'Saya pergi ke Jakarta.', 'Jakarta indah sekali.', 'Jakarta jauh dari sini.'], 'A',
     'Polanya: nama tempat + ni + sunde imasu = tinggal di …'),
    ('mcq', '「パダンは にしスマトラに あります。」 — "にし" berarti …', ['utara', 'selatan', 'barat', 'timur'], 'C',
     'Nishi (にし) = barat; kita = utara; minami = selatan; higashi = timur.'),
    ('mcq', 'Kata benda mati (kota, bangunan) memakai kata kerja …', ['imasu', 'arimasu', 'shimasu', 'desu'], 'B',
     'Arimasu (あります) untuk benda mati/tempat; imasu (います) untuk makhluk hidup.'),
    ('mcq', '「グドゥが おいしいです。」 — pola yang tepat adalah …', ['Kota + wa + topik + ga + sifat', 'Kota + ni + arimasu', 'Kata + o + kerja', 'Pelaku + ga + kerja'], 'A',
     '… wa … ga oishii/desu menyatakan ciri khas suatu tempat.'),
    ('tf', '「きょうと」 adalah katakana untuk Kyoto.', ['Benar', 'Salah'], 'A',
     'Kyoto ditulis きょうと (Kyouto) dalam hiragana/katakana.'),
    ('tf', '「みに」 berarti selatan.', ['Benar', 'Salah'], 'B',
     'Minami (みなみ) = selatan. "みに" bukan kata arah yang benar.'),
    ('mcq', '「Manado wa kita-Sulawesi ni arimasu.」 artinya …', ['Manado berada di utara Sulawesi.', 'Manado berada di selatan Sulawesi.', 'Manado pindah ke Sulawesi.', 'Siapa di utara Sulawesi?'], 'A',
     'Kita (きた) = utara; arimasu = berada/ada.'),
    ('mcq', 'Manakah yang merupakan nama kota dalam katakana yang benar?', ['メダン', 'メダンナ', 'ダンメ', 'ダン'], 'A',
     'Medan = メダン (Medan).'),
    ('mcq', '「わたしは バンドンに すんでいます。」 — bagian "わたしは" berfungsi sebagai …', ['topik', 'pelaku', 'objek', 'waktu'], 'A',
     'Watashi wa (わたしは) menandai topik "saya".'),
]
for i, (kind, p, opts, c, e) in enumerate(q13, 1):
    questions.append(q(13, i, p, kind, opts, c, e, 'Bab 13 · Tempat tinggal'))

# BAB 14 — 10 soal
q14 = [
    ('mcq', '「そうじを します」 artinya …', ['Membersihkan rumah', 'Mencuci baju', 'Memasak', 'Berbelanja'], 'A',
     'Souji = membersihkan; o shimasu = melakukan.'),
    ('mcq', '「せんたくを します」 artinya …', ['Mencuci baju', 'Menyetrika', 'Mencuci piring', 'Menyiram tanaman'], 'A',
     'Sentaku = mencuci baju; airon = menyetrika; sara o araimasu = mencuci piring.'),
    ('mcq', 'Kata frekuensi untuk "sering" adalah …', ['よく', 'ときどき', 'あまり', 'ぜんぜん'], 'A',
     'Yoku (よく) = sering.'),
    ('mcq', '「あまり しません」 menggunakan bentuk …', ['positif', 'negatif', 'lampau', 'perintah'], 'B',
     'Amari selalu diikuti bentuk negatif (shimasen).'),
    ('mcq', '「ぜんぜん しません」 artinya …', ['Sesekali tidak', 'Jarang tidak', 'Sama sekali tidak', 'Selalu tidak'], 'C',
     'Zenzen + negatif = sama sekali tidak.'),
    ('mcq', '「だれが りょうりを しますか。」 — partikel "が" menandai …', ['pelaku', 'objek', 'tempat', 'waktu'], 'A',
     'Ga (が) menandai pelaku dalam kalimat ini (siapa yang memasak).'),
    ('tf', '「よく」 bisa dipasangkan dengan bentuk negatif shimasen.', ['Benar', 'Salah'], 'B',
     'Yoku dipakai dengan bentuk positif. Amari/zenzen dengan negatif.'),
    ('mcq', '「ははが そうじを します」 — "はは" berarti …', ['Ayah', 'Ibu', 'Kakak', 'Nenek'], 'B',
     'Haha (はは) = ibu; chichi = ayah; ani = kakak laki-laki; sobo = nenek.'),
    ('mcq', 'Manakah yang benar untuk menyatakan "kadang-kadang membantu"?', ['よく おてつだいを します', 'ときどき おてつだいを します', 'ぜんぜん おてつだいを します', 'あまり おてつだいを します'], 'B',
     'Tokidoki (ときどき) = kadang-kadang, dipakai dengan bentuk positif.'),
    ('mcq', '「アイロンを かけます」 artinya …', ['Menyetrika', 'Memasak', 'Berbelanja', 'Menyiram'], 'A',
     'Airon o kakemasu = menyetrika.'),
]
for i, (kind, p, opts, c, e) in enumerate(q14, 1):
    questions.append(q(14, i, p, kind, opts, c, e, 'Bab 14 · Pekerjaan rumah'))

# BAB 15 — 10 soal (dari materi live + PPTX)
q15 = [
    ('mcq', '「いまで しゅくだいを します。」 — "いまで" menunjukkan …', ['tempat kegiatan', 'waktu sekarang', 'pelaku', 'objek'], 'A',
     'Partikel de (で) menunjukkan tempat dilakukannya kegiatan.'),
    ('mcq', '「だいどころ」 berarti …', ['dapur', 'kamar mandi', 'halaman', 'ruang tamu'], 'A',
     'Daidokoro = dapur; basuruumu = kamar mandi; niwa = halaman; kyakuma = ruang tamu.'),
    ('mcq', 'Bentuk negatif dari 「あかるい」 adalah …', ['あかるくない', 'あかるいじゃない', 'あかるくありません', 'あかりない'], 'A',
     'Kata sifat-i: akarui → akarukunai (tidak terang).'),
    ('mcq', '「しずかじゃないです」 termasuk bentuk negatif kata sifat …', ['-i', '-na', 'khusus', 'kata kerja'], 'B',
     'Shizuka adalah kata sifat-na; negatifnya dengan janai desu.'),
    ('mcq', '「ソファや テレビが あります。」 — "や" menunjukkan …', ['daftar tidak lengkap', 'daftar lengkap', 'perbandingan', 'pengecualian'], 'A',
     'Ya (や) = menyebut beberapa contoh, daftar tidak lengkap. To (と) = daftar lengkap.'),
    ('mcq', '「あかるいですから。」 — "から" berarti …', ['karena', 'untuk', 'kepada', 'dari'], 'A',
     'Kara (から) = karena, menunjukkan alasan.'),
    ('mcq', '「いまに テレビが あります。」 — "に" di sini menunjukkan …', ['lokasi keberadaan benda', 'tempat kegiatan', 'waktu', 'pelaku'], 'A',
     'Ni (に) = lokasi keberadaan benda; de (で) = tempat kegiatan.'),
    ('tf', '「わたしの へや」 berarti "kamar saya".', ['Benar', 'Salah'], 'A',
     'Watashi = saya; no = milik; heya = kamar.'),
    ('mcq', '「わたしの へやは しずかじゃないです。」 artinya …', ['Kamar saya tidak tenang.', 'Kamar saya tenang.', 'Kamar saya luas.', 'Di kamar saya ada.'], 'A',
     'Shizuka janai desu = tidak tenang.'),
    ('mcq', 'Bahan lantai rumah tradisional Jepang adalah …', ['tatami', 'marmer', 'keramik', 'karpet'], 'A',
     'Tatami (たたみ) adalah tikar anyaman rumput untuk lantai rumah tradisional Jepang.'),
]
for i, (kind, p, opts, c, e) in enumerate(q15, 1):
    questions.append(q(15, i, p, kind, opts, c, e, 'Bab 15 · Rumah & kegiatan'))

# BAB 16 — 8 soal
q16 = [
    ('mcq', '「ねこ」 berarti …', ['kucing', 'anjing', 'burung', 'ikan'], 'A',
     'Neko (ねこ) = kucing.'),
    ('mcq', '「いぬ」 berarti …', ['kucing', 'anjing', 'kelinci', 'kuda'], 'B',
     'Inu (いぬ) = anjing.'),
    ('mcq', 'Bentuk negatif dari「かわいい」adalah …', ['かわいくない', 'かわいいじゃない', 'かわいくありません', 'かわない'], 'A',
     'Kata sifat-i kawaii → kawaikunai.'),
    ('mcq', '「くろい ねこ」 — "くろい" berarti …', ['putih', 'hitam', 'cokelat', 'abu-abu'], 'B',
     'Kuroi (くろい) = hitam; shiroi = putih.'),
    ('tf', '「かいたいです」 berarti "ingin memelihara".', ['Benar', 'Salah'], 'A',
     'Kaitai desu = ingin memelihara (dari kau + tai).'),
    ('mcq', 'Untuk menyatakan "tidak ingin memelihara" …', ['かいたくないです', 'かいたくない', 'かいたいじゃない', 'かいません'], 'A',
     'Bentuk negatif keinginan: tai → takunai.'),
    ('mcq', 'Suara kucing dalam bahasa Jepang adalah …', ['にゃーにゃー', 'わんわん', 'ケーけー', 'ガーガー'], 'A',
     'Nyaanyaa (にゃーにゃー) = suara kucing; wanwan = anjing.'),
    ('mcq', '「いぬが かわいいです」 — "が" menandai …', ['pelaku', 'topik', 'objek', 'tempat'], 'A',
     'Dalam konteks sifat, ga menandai subjek yang memiliki sifat tersebut.'),
]
for i, (kind, p, opts, c, e) in enumerate(q16, 1):
    questions.append(q(16, i, p, kind, opts, c, e, 'Bab 16 · Hewan peliharaan'))

# BAB 18 — 8 soal
q18 = [
    ('mcq', '「あさごはん」 artinya …', ['sarapan', 'makan siang', 'makan malam', 'camilan'], 'A',
     'Asagohan = sarapan (asa = pagi, gohan = nasi/makanan).'),
    ('mcq', '「たべます」 dan「のみます」artinya …', ['makan dan minum', 'masak dan belanja', 'tidur dan bangun', 'baca dan tulis'], 'A',
     'Tabemasu = makan; nomimasu = minum.'),
    ('mcq', '「すき」 berarti …', ['suka', 'tidak suka', 'ingin', 'bisa'], 'A',
     'Suki = suka; kiranai/suki janai = tidak suka.'),
    ('mcq', 'Bentuk negatif dari「すき」adalah …', ['すきじゃない', 'すきくない', 'すきません', 'すきない'], 'A',
     'Suki adalah kata sifat-na: suki janai (desu).'),
    ('mcq', '「とも」 dalam「みずとも ちゃが あります」berfungsi …', ['menyambung "dan"', 'menanyakan', 'menolak', 'menambah'], 'A',
     'To (と) = dan, menyambung dua benda dalam daftar lengkap.'),
    ('tf', '「むぎちゃ」 adalah teh hijau.', ['Benar', 'Salah'], 'A',
     'Mugicha = teh barley (biji jelai), minuman populer di Jepang.'),
    ('mcq', '「よく あさごはんを たべますか。」 — jawaban negatif yang tepat …', ['はい、よくたべます', 'いいえ、あまりたべません', 'そうですか', 'どですか'], 'B',
     'Amari + negatif untuk frekuensi rendah.'),
    ('mcq', '「モモ」 dalam bahasa Jepang berarti …', ['persik', 'apel', 'anggur', 'pisang'], 'A',
     'Momo = persik; ringo = apel; budou = anggur.'),
]
for i, (kind, p, opts, c, e) in enumerate(q18, 1):
    questions.append(q(18, i, p, kind, opts, c, e, 'Bab 18 · Sarapan & kesukaan'))

# Assemble chapters with questions
def attach(ch, qs):
    ch = dict(ch)
    ch['questions'] = [x['id'] for x in qs if x['chapter'] == ch['id']]
    # ensure questions list on chapter
    return ch

chapters = []
for ch, qs in [(bab13, q13), (bab14, q14), (bab15, q15), (bab16, q16), (bab18, q18)]:
    if not ch: continue
    c = dict(ch)
    c['questions'] = [f'q{c["id"]}-{i+1}' for i in range(len(qs) if c['id'] in (13,14) else (10 if c['id']==15 else 8))]
    chapters.append(c)

# fix question id lists properly
for c in chapters:
    ids = [x['id'] for x in questions if x['chapter'] == c['id']]
    c['questions'] = ids

course = {
    'chapters': chapters,
    'questions': questions,
    'summary': f'{len(chapters)} bab · {sum(len(c["sections"]) for c in chapters)} topik · {len(questions)} soal',
    'counts': {
        'chapters': len(chapters),
        'sections': sum(len(c['sections']) for c in chapters),
        'questions': len(questions),
    },
}

out = ROOT / 'src' / 'content.ts'
body = '// Auto-generated by tools/gen_content.py — do not edit by hand.\n'
body += '// Sumber: live site bundle + PPTX Bab13/14/15 (Google Drive).\n'
body += 'import type { Course } from \'./types\';\n\n'
body += 'export const COURSE: Course = ' + json.dumps(course, ensure_ascii=False, indent=2) + ';\n'
out.write_text(body, encoding='utf-8')
print(f'Wrote {out} ({out.stat().st_size} bytes)')
print(f'chapters={len(chapters)} sections={course["counts"]["sections"]} questions={len(questions)}')
for c in chapters:
    print(f'  bab {c["id"]}: {c["name"]} — {len(c["sections"])} sections, {len(c["questions"])} questions')
