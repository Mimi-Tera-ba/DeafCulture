// Deaf Culture 作品データベース
// 全82作品（ジャンル：novel=小説・エッセイ, manga=漫画, movie=映画, drama=ドラマ）
// 並び順：同一著者・監督・シリーズ作品は連続配置し、全体は公開年・出版年が新しい順（降順）

const worksData = [
  {
    "id": "deaflympics-stories",
    "title": "デフリンピック・ストーリーズ",
    "subtitle": "日本初開催「東京2025デフリンピック」——手話とアイコンタクトで世界に挑んだ日本代表の激闘の記録",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "デフリンピック",
      "ドキュメンタリー",
      "デフサッカー・ハンドボール",
      "手話とスポーツ"
    ],
    "recommendedFor": "音のないフィールドで視線と手話を武器に戦うデフアスリートたちの情熱や、東京2025デフリンピックの舞台裏を知りたい方へ",
    "leadText": "日本初開催となった「東京2025デフリンピック」を舞台に、悲願の世界一を目指す「デフサッカー女子日本代表」と、ゼロから立ち上がり初勝利を目指して奮闘する「デフハンドボール男子日本代表」の2チームを中心に追った渾身のドキュメンタリー映画。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 ドキュメンタリー映画",
        "thumbUrl": "images/deaflympics-stories-movie.jpg",
        "creatorLabel": "監督・配給",
        "creator": "監督：中村 和彦（『アイ・コンタクト』） ／ 製作・配給：らくだスタジオ",
        "release": "2026年11月14日公開（ポレポレ東中野ほか全国順次公開）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "すべての回で日本語字幕付き上映＆UDCast音声ガイドに対応。競技の迫力だけでなく、手話という独自の言語文化への誇りや、選手たちの仕事・家族との日常まで多角的に映し出しています。",
        "links": [
          {
            "name": "映画公式サイト",
            "url": "https://deaflympicsstories2026.com/",
            "type": "official"
          },
          {
            "name": "映画.com 作品ページ",
            "url": "https://eiga.com/movie/106883/",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "eye-contact",
    "title": "アイ・コンタクト もう1つのなでしこジャパン ろう者女子サッカー",
    "subtitle": "笛の音も仲間の声も聞こえないピッチで、アイコンタクトと手話で世界へ挑んだ少女たちの青春記録",
    "categories": [
      "movie",
      "novel"
    ],
    "themeTags": [
      "デフリンピック",
      "ろう者女子サッカー",
      "ドキュメンタリー",
      "ろう教育の歴史"
    ],
    "recommendedFor": "『デフリンピック・ストーリーズ』の原点となる、デフサッカー女子日本代表の草創期の挑戦と成長を知りたい方へ",
    "leadText": "2009年夏、台湾・台北で開催された第21回夏季デフリンピックに日本で初めて出場した「ろう者サッカー女子日本代表チーム」に密着。年齢も職業も異なる等身大の選手たちが、職場や学校での葛藤を抱えながらも世界の舞台へ駆け上がる姿を描く。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 ドキュメンタリー映画",
        "thumbUrl": "images/eye-contact-movie.jpg",
        "creatorLabel": "監督",
        "creator": "監督：中村 和彦（文部科学省特別選定・第27回山路ふみ子映画福祉賞受賞）",
        "release": "2010年9月公開",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『デフリンピック・ストーリーズ』の中村和彦監督が自ら手話を学びながら取材した代表作。サッカーの熱戦とともに、かつてろう学校で手話が禁じられていた歴史や日本のろう教育の変遷にも深く切り込んでいます。",
        "links": [
          {
            "name": "映画公式サイト",
            "url": "http://www.eyecontact-movie.info/",
            "type": "official"
          },
          {
            "name": "U-NEXTで配信を見る",
            "url": "https://video.unext.jp/",
            "type": "vod"
          }
        ]
      },
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 関連書籍（ノンフィクション）",
        "thumbUrl": "images/eye-contact-book.jpg",
        "creatorLabel": "著者",
        "creator": "中村 和彦（岩波書店）",
        "release": "2011年10月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "映画では描ききれなかった選手一人ひとりの生い立ちや、聴覚障害者スポーツを取り巻く環境、台北デフリンピック後の物語までを監督自身が丁寧に書き下ろしたノンフィクション書籍です。",
        "links": [
          {
            "name": "岩波書店 公式書籍ページ",
            "url": "https://www.iwanami.co.jp/book/b262135.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4000220683",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "4out",
    "title": "4アウト ──もう一度、プレイボール──",
    "subtitle": "「人生は、3アウトでは終わらない」——聴覚障害をはじめ多様なハンディキャップを持つ選手たちが集う実在の障害者野球チームの奇跡",
    "categories": [
      "movie",
      "novel"
    ],
    "themeTags": [
      "障害者野球・実話",
      "難聴・聴覚障害の仲間",
      "再起と挑戦",
      "チームワーク"
    ],
    "recommendedFor": "「障害があるから無理だ」という周囲の壁を、仲間の工夫と情熱で打ち破っていく実話ヒューマンドラマに触れたい方へ",
    "leadText": "社会人野球で戦力外通告を受けた主人公・矢上雄一（相葉雅紀）は、再就職先の障害者スポーツセンターで聴覚障害を持つ泉邦衛（松本利夫）らと出会う。さまざまな身体のハンディキャップを持つ仲間たちと共に、東京初の身体障害者野球チームを結成し日本一へ挑む感動作。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/4out-movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：稲垣 壮洋 ／ 主演：相葉 雅紀、黒島 結菜、松本 利夫、斉藤 由貴、佐々木 蔵之介",
        "release": "2026年11月6日公開（配給：S・D・P）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "東京で初めて結成された身体障害者野球チーム「東京ブルーサンダース」の実話を映画化。聴覚障害を持つ泉邦衛がチーム創設のきっかけを作る重要な役どころとして描かれ、それぞれの特性を補い合う独自のルールや工夫が胸を熱くさせます。",
        "links": [
          {
            "name": "映画公式サイト",
            "url": "https://4out-movie.com/",
            "type": "official"
          },
          {
            "name": "映画.com 作品ページ",
            "url": "https://eiga.com/movie/106315/",
            "type": "vod"
          }
        ]
      },
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 原作ノンフィクション",
        "thumbUrl": "images/4out-book.jpg",
        "creatorLabel": "著者",
        "creator": "平山 讓『4アウト ある障害者野球チームの挑戦』（中公文庫）",
        "release": "2023年8月単行本 ／ 2026年9月文庫化（中央公論新社）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『ありがとう、トニ・クロース』などで知られるノンフィクション作家・平山讓氏が、実在の障害者野球チームの創設メンバーたちの葛藤と絆を綿密な取材で描き出した感動の原作です。",
        "links": [
          {
            "name": "中央公論新社 公式書籍ページ",
            "url": "https://www.chuko.co.jp/bunko/2026/09/207839.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4122078393",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "hataraku-rousha-wo-tazunete",
    "title": "働くろう者を訪ねて 21世紀を生きる 100人の肖像",
    "subtitle": "ろう者の写真家・齋藤陽道が全国各地を訪ね、多様な職場で輝くろう者たちの姿と対話を刻んだ記録",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "働くろう者",
      "フォト＆インタビュー",
      "多様なキャリア",
      "齋藤陽道"
    ],
    "recommendedFor": "ろう者がどのような職場で、どのように工夫し誇りを持って働いているのか、豊かなロールモデルに出会いたい方へ",
    "leadText": "ライフガード、職人、研究者、起業家、アーティスト——全国各地で働くろう者たちを写真家・齋藤陽道と執筆者・もりやままなみが訪ね歩き、まなざしと手話の対話から「働くこと、生きること」を編み上げた珠玉のポートレート＆インタビュー集。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 写真・インタビュー集",
        "thumbUrl": "images/hataraku-rousha-book.jpg",
        "creatorLabel": "著者",
        "creator": "企画・撮影：齋藤 陽道 ／ インタビュー・執筆：もりやま まなみ（せかいはことば）",
        "release": "Webマガジン「こここ」連載 / 2026年11月書籍化（第1巻・50の肖像）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "100人の肖像をめざす長期プロジェクト。一人ひとりの仕事場での凛としたカラーポートレートと、これまでの歩みを語る言葉から、生き方の可能性が大きく広がります。",
        "links": [
          {
            "name": "公式ショップ（せかいはことば）",
            "url": "https://harumichi.base.ec/items/157553643",
            "type": "official"
          },
          {
            "name": "Web連載（こここ）を読む",
            "url": "https://co-coco.jp/series/work_deaf/",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "meitantei-no-kimi-e",
    "title": "名探偵の君へ",
    "subtitle": "名探偵の遺児であり聴覚障害を持つ少女と、作家志望の青年が孤島の連続殺人に挑む本格ミステリー",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "聴覚障害の名探偵",
      "本格ミステリー",
      "新潮ミステリー大賞優秀賞",
      "孤島の館"
    ],
    "recommendedFor": "エラリー・クイーン『Xの悲劇』のドルリー・レーンへのオマージュが光る、王道の謎解きミステリーを楽しみたい方へ",
    "leadText": "伝説の名探偵・斑猫雪羽の遺児であり、聴覚障害を抱える少女・斑猫キリカ。ミステリ作家志望の青年・岩崎理人は彼女のパートナーとして孤島の館へと赴き、そこで発生する不可解な連続殺人事件の謎に挑む。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 小説",
        "thumbUrl": "images/meitantei-no-kimi-e-book.jpg",
        "creatorLabel": "著者",
        "creator": "九能式 尚（新潮社）",
        "release": "2026年9月刊行（第12回新潮ミステリー大賞 優秀賞受賞作）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「音が聞こえない探偵」ならではの鋭い観察眼と論理的推理、そして彼女を支えるワトソン役の青年とのコンビネーションが鮮やかな新世代の本格ミステリーです。",
        "links": [
          {
            "name": "新潮社 公式書籍ページ",
            "url": "https://www.shinchosha.co.jp/book/357161/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4103571616",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "deaf-voice",
    "title": "デフ・ヴォイス 法廷の手話通訳士",
    "subtitle": "【シリーズ第1作】きこえる世界ときこえない世界の狭間で真相を追う社会派ミステリー",
    "categories": [
      "novel",
      "drama"
    ],
    "themeTags": [
      "デフ・ヴォイス第1作",
      "コーダ (CODA)",
      "手話通訳士",
      "法廷・司法"
    ],
    "recommendedFor": "手話通訳士の専門性や、ろう者が直面する社会・司法の課題を物語として深く知りたい方へ",
    "leadText": "耳のきこえない両親に育てられたコーダ（CODA）の元警察官・荒井尚人。人生に行き詰まり手話通訳士となった彼が、あるろう者の法廷通訳を引き受けたことから過去の事件の真相へと迫っていく名作。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 原作小説",
        "thumbUrl": "images/deaf_voice_book.jpg",
        "creatorLabel": "著者",
        "creator": "丸山 正樹（文春文庫 / 創元推理文庫）",
        "release": "2011年刊行（単行本） / 2015年（文庫版）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "ミステリーとしての面白さはもちろん、日本手話と日本語対応手話の違いや、コーダ特有の孤独と葛藤がリアルに描かれた大人気シリーズの第一作。",
        "links": [
          {
            "name": "文藝春秋 公式書籍",
            "url": "https://books.bunshun.jp/ud/book/num/9784167904203",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4167904209",
            "type": "amazon"
          }
        ]
      },
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 NHKドラマ",
        "thumbUrl": "images/deaf_voice_drama.jpg",
        "creatorLabel": "出演・脚本",
        "creator": "主演：草彅 剛 ／ 脚本：高橋 美幸（ろう者俳優が多数出演）",
        "release": "2023年放送（NHK総合・BS4K）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "主演の草彅剛さんが猛特訓で身につけた繊細な手話表現と、オーディションで選ばれたろう者・難聴者の俳優陣による迫真の法廷・日常シーンが大きな反響を呼びました。",
        "links": [
          {
            "name": "NHK 公式番組サイト",
            "url": "https://www.nhk.jp/p/ts/D6P3JWP8J7/",
            "type": "official"
          },
          {
            "name": "Blu-ray（Amazon）",
            "url": "https://www.amazon.co.jp/s?k=デフ・ヴォイス+草彅剛",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "ryu-no-mimi-wo-kimi-ni",
    "title": "龍の耳を君に デフ・ヴォイス新章",
    "subtitle": "【シリーズ第2作】「聾（ろう）」という漢字に秘められた意味と、荒井尚人が向き合う新たな家族の物語",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "デフ・ヴォイス第2作",
      "手話通訳士",
      "コーダ (CODA)",
      "場面緘黙症"
    ],
    "recommendedFor": "一作目『デフ・ヴォイス』に続き、ろう者の親子や場面緘黙症の少年をめぐる連作ミステリーを味わいたい方へ",
    "leadText": "ろう者の両親を持つコーダの少女との出会いや、声を出せない場面緘黙症の少年の証言、手話通訳の現場で起きる新たな事件を通じて、主人公・尚人が自らの過去と家族の絆を見つめ直すシリーズ第2作。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 小説",
        "thumbUrl": "images/ryu-no-mimi-book.jpg",
        "creatorLabel": "著者",
        "creator": "丸山 正樹（創元推理文庫）",
        "release": "2018年2月刊行（単行本） / 2020年6月（文庫版）",
        "highlightsSource": "公式あらすじ＆編集部レビュー",
        "highlights": "タイトルの「龍の耳」は、「聾（耳が聞こえない）」という字が「龍＋耳」から成り立っていることに由来します。エンタメとしての面白さと当事者社会のリアルが見事に融合した一冊です。",
        "links": [
          {
            "name": "東京創元社 公式ページ",
            "url": "https://www.tsogen.co.jp/np/isbn/9784488422215",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4488422217",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "doukoku-wa-kikoenai",
    "title": "慟哭は聴こえない デフ・ヴォイス",
    "subtitle": "【シリーズ第3作】人工内耳や盲ろうの当事者を取り巻く現実に迫る、シリーズ屈指の感動作",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "デフ・ヴォイス第3作",
      "手話通訳士",
      "人工内耳",
      "盲ろう (視聴覚重複障害)"
    ],
    "recommendedFor": "人工内耳をめぐるろう者の家族の葛藤や、光と音の両方を失った盲ろう者の世界を深く知りたい方へ",
    "leadText": "手話通訳士・荒井尚人が新たに向き合う事件。ろうの妊婦からの産婦人科での通訳依頼や、難聴児への「人工内耳」手術をめぐる親子の葛藤、そして「盲ろう者」の孤独な闘いを描き出すシリーズ第3作。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 小説",
        "thumbUrl": "images/doukoku_novel.jpg",
        "creatorLabel": "著者",
        "creator": "丸山 正樹（創元推理文庫）",
        "release": "2019年刊行（単行本） / 2021年12月（文庫版）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "「指点字」や「触手話」など盲ろう者のコミュニケーション手段や、ろう文化と医療技術の狭間で揺れる家族の想いが深い敬意とともに描かれています。",
        "links": [
          {
            "name": "東京創元社 公式ページ",
            "url": "https://www.tsogen.co.jp/np/isbn/9784488422226",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4488422225",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "watashi-no-inai-table-de",
    "title": "わたしのいないテーブルで デフ・ヴォイス",
    "subtitle": "【シリーズ第4作】コロナ禍で深まる孤立と「家庭内の壁」に迫る、緊迫の長編ミステリー",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "デフ・ヴォイス第4作",
      "手話通訳士",
      "ディナーテーブル症候群",
      "コロナ禍の孤立"
    ],
    "recommendedFor": "聴者の家族の中でろう者だけが会話から取り残される「ディナーテーブル症候群」などの現実に触れたい方へ",
    "leadText": "マスク着用や遠隔化でろう者の孤立が深まるコロナ禍。聴者の母親を刺したとして逮捕されたろう者の女性の通訳・サポートに挑む荒井尚人は、家族の食卓に潜んでいた深い孤独の真相へと辿り着く。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 小説",
        "thumbUrl": "images/watashi-no-inai-table-book.jpg",
        "creatorLabel": "著者",
        "creator": "丸山 正樹（東京創元社 / 創元推理文庫）",
        "release": "2021年8月刊行（単行本） / 2025年5月（文庫版）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "聴者の家族が楽しく談笑する食卓（テーブル）で、ひとりだけ会話に入れず孤立してしまう「ディナーテーブル症候群」という切実なテーマを真正面から描いた渾身の長編です。",
        "links": [
          {
            "name": "東京創元社 公式ページ",
            "url": "https://www.tsogen.co.jp/np/isbn/9784488422257",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/448842225X",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "yumemiru-kotoba",
    "title": "夢見る言葉 デフ・ヴォイス",
    "subtitle": "【シリーズ第5作・完結編】「言葉とは何か、伝えるとは何か」——荒井尚人の物語、堂々の完結",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "デフ・ヴォイス完結編",
      "手話通訳士",
      "特別支援学校と手話",
      "盲ろう通訳"
    ],
    "recommendedFor": "15年にわたり愛されてきた〈デフ・ヴォイス〉シリーズの集大成と、手話で学ぶ権利をめぐる物語を見届けたい方へ",
    "leadText": "盲ろう者の通訳現場での苦悩や、ろう学校（特別支援学校）における「手話で授業を受ける権利」をめぐる前代未聞の裁判。手話通訳士・荒井尚人が最後に辿り着いた「言葉」の希望とは——。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 小説",
        "thumbUrl": "images/yumemiru-kotoba-book.jpg",
        "creatorLabel": "著者",
        "creator": "丸山 正樹（東京創元社）",
        "release": "2026年6月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "ろう教育における日本手話のあり方や、家族・パートナーとの未来を見据え、手話通訳士・荒井尚人の歩みを温かくも力強く締めくくるシリーズ完結作です。",
        "links": [
          {
            "name": "東京創元社 公式ページ",
            "url": "https://www.tsogen.co.jp/np/isbn/9784488029500",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4488029507",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "nancho-to-tomoni-hataraku",
    "title": "難聴とともに働く 職業選択・合理的配慮・コミュニケーション",
    "subtitle": "職場での「聞き返しづらさ」や孤独をどう乗り越えるか——難聴当事者たちが語るリアルなキャリアと合理的配慮",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "当事者体験記",
      "難聴と仕事",
      "合理的配慮",
      "キャリア選択"
    ],
    "recommendedFor": "難聴を抱えながら働く当事者の方や、職場で難聴の同僚・部下とより良い環境を作りたい人事・周囲の方へ",
    "leadText": "さまざまな分野で働く難聴の当事者たちが、自身の生い立ちや進学、就職活動、職場でのコミュニケーションの壁と工夫を率直に語った〈体験編〉と、音声中心主義（オーディズム）や合理的配慮の課題を紐解く〈解説編〉からなる一冊。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 当事者体験記・エッセイ",
        "thumbUrl": "images/nancho-to-tomoni-hataraku-book.jpg",
        "creatorLabel": "著者",
        "creator": "勝谷 紀子、熊埜御堂 浩、柴田 留理、正木 遥香、栗田 季佳（かもがわ出版）",
        "release": "2026年4月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "軽度・中等度難聴から重度難聴まで、外からは見えにくい「働く現場でのリアルな困りごと」と具体的な対処法が当事者の言葉で語られており、仕事に悩む方に大きなヒントをくれます。",
        "links": [
          {
            "name": "かもがわ出版 公式書籍ページ",
            "url": "https://www.kamogawa.co.jp/kensaku/syoseki/na/1429.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4780314290",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "boku-ga-ikiteru-futatsu-no-sekai",
    "title": "ぼくが生きてる、ふたつの世界",
    "subtitle": "きこえる世界ときこえない世界をつなぐ、ひとつの家族の物語",
    "categories": [
      "novel",
      "movie"
    ],
    "themeTags": [
      "コーダ (CODA)",
      "家族の絆",
      "葛藤と自立",
      "手話"
    ],
    "recommendedFor": "きこえない親を持つ子ども（コーダ）の心情や、家族のすれ違いと愛を深く知りたい方へ",
    "leadText": "宮城県の小さな港町で、耳のきこえない両親のもとで育った少年。やがて反抗期を迎え、母の“声”に苛立ちを覚えながらも、ふたつの世界の間で自分らしさを見つけていく感動作。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 原作エッセイ",
        "thumbUrl": "images/boku_book.jpg",
        "creatorLabel": "著者",
        "creator": "五十嵐 大",
        "release": "2021年刊行（幻冬舎文庫）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "著者自身の実体験に基づく自伝的エッセイ。思春期の葛藤や、手話と日本語の狭間で揺れるリアルな心情が飾らない筆致で綴られています。",
        "links": [
          {
            "name": "幻冬舎 公式書籍",
            "url": "https://www.gentosha.co.jp/book/detail/9784344433779/",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/434443377X",
            "type": "amazon"
          }
        ]
      },
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/boku_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：呉 美保 ／ 主演：吉沢 亮、忍足 亜希子（ろう者の母役）",
        "release": "2024年劇場公開（配給：ギャガ）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "実在のろう俳優・忍足亜希子さんの繊細で温かな手話表現と、きこえる息子役・吉沢亮さんの魂のこもった演技が話題に。音のない瞬間とある瞬間の音響演出も見事。",
        "links": [
          {
            "name": "映画公式サイト",
            "url": "https://gaga.ne.jp/FutatsunoSekai/",
            "type": "official"
          },
          {
            "name": "公式予告編を見る",
            "url": "https://gaga.ne.jp/FutatsunoSekai/#trailer",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "sono-te-wa-ashita-wo-tsumugu-tameni",
    "title": "その手は明日を紡ぐために",
    "subtitle": "「親のために生きるべきか、自分のために生きるべきか」——コーダの青年ライターが向き合う半自伝的小説",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "コーダ (CODA)",
      "お仕事小説",
      "ヤングケアラー",
      "自立と葛藤"
    ],
    "recommendedFor": "家族を地元に残して自分の人生を歩むことへの罪悪感や、働くことを通じて自分を見つめ直す物語に触れたい方へ",
    "leadText": "耳の聴こえない両親を地元に残し、東京でフリーライターとして暮らすコーダの青年・伊賀紡（つむぐ）。「親を見捨てて逃げてきたのではないか」という罪悪感に苛まれながらも、取材先で出会う多様な人々の生き方に触れ、自らの人生と向き合っていく。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 小説",
        "thumbUrl": "images/sono-te-wa-ashita-book.jpg",
        "creatorLabel": "著者",
        "creator": "五十嵐 大（KADOKAWA）",
        "release": "2026年3月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『ぼくが生きてる、ふたつの世界』の五十嵐大氏が、自身の現在地である「ライター」という仕事を舞台に、コーダとしての葛藤や親友との絆を投影して描き上げた渾身の小説です。",
        "links": [
          {
            "name": "KADOKAWA 公式書籍ページ",
            "url": "https://www.kadokawa.co.jp/product/322510001279/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4041170206",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "rou-no-ryoshin-30",
    "title": "ろうの両親から生まれたぼくが聴こえる世界と聴こえない世界を行き来して考えた30のこと",
    "subtitle": "ふたつの世界の境界線で揺れ動きながら見つけた、優しさと対話のヒント",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "コーダ (CODA)",
      "ふたつの世界",
      "当事者家族エッセイ",
      "30の気づき"
    ],
    "recommendedFor": "『ぼくが生きてる、ふたつの世界』の著者・五十嵐大さんが、日常の中で感じた30のリアルな気づきを知りたい方へ",
    "leadText": "耳のきこえない両親のもとで育った著者が、幼少期に通訳を担った経験や、社会の無意識な偏見への戸惑い、そして大人になって気づいた家族への愛情を30のテーマで綴ったエッセイ。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ",
        "thumbUrl": "images/rou-no-ryoshin-30-book.jpg",
        "creatorLabel": "著者",
        "creator": "五十嵐 大（幻冬舎）",
        "release": "2021年2月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「かわいそうな子」でも「立派な子」でもなく、ひとりの人間として揺れ動いてきたコーダの本音が丁寧な言葉で紡がれ、他者を想像することの大切さを教えてくれます。",
        "links": [
          {
            "name": "幻冬舎 公式書籍ページ",
            "url": "https://www.gentosha.co.jp/book/detail/9784344037380/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4344037383",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "minna-oshaberi",
    "title": "みんな、おしゃべり！",
    "subtitle": "日本手話を話すろう者家族×クルド語を話すクルド人一家！コーダ監督が「ことばの壁と誤訳」を笑いと風刺で描く前代未聞の多言語コメディ",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "日本手話と多言語",
      "コーダ (CODA)",
      "群像コメディ",
      "ろう者俳優出演"
    ],
    "recommendedFor": "手話や言語の違いから生まれるすれ違いを、説教くささゼロのユーモアと笑いで楽しめる新しい映画に出会いたい方へ",
    "leadText": "日本手話で暮らすろう者の一家・古賀家と、近所に引っ越してきたクルド人一家が些細なきっかけから対立！ふたつの家族の通訳を任されたのは、ろうの両親を持つコーダの少女・夏海（長澤樹）と、日本語が話せるクルド人青年・ヒワ。ふたりの「小さな誤訳」がやがて町全体を巻き込む大騒動へと発展していく。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/minna-oshaberi-movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督・脚本：河合 健（コーダ） ／ 出演：長澤 樹、毛塚 和義、ユードゥルム・フラット、那須 英彰、小野 花梨",
        "release": "2025年11月29日公開（配給：GUM ／ 第37回東京国際映画祭出品）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "自身もコーダである河合健監督が、実際のろう者やクルド人キャストと共に作り上げた意欲作。「同じ言語を話せば分かり合えるのか？」「通訳とは何か？」という深いテーマを、誰もが笑えるエンターテインメントへと昇華しています（UDCast対応）。",
        "links": [
          {
            "name": "映画公式サイト",
            "url": "https://minna-oshaberi.com/",
            "type": "official"
          },
          {
            "name": "映画.com 作品ページ",
            "url": "https://eiga.com/movie/102658/",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "kimi-no-te-ga-kataru-koto",
    "title": "君の手が語ること",
    "subtitle": "「声を使わず、手話だけで旅をしよう」——沈黙の中の言葉と指先が紡ぎ出す、大人の恋愛小説",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "日本手話",
      "手話通訳者",
      "中途失聴の傷",
      "デフリンピック"
    ],
    "recommendedFor": "手話という「視覚の言葉」が持つ詩的な美しさや、人生の後半に出会う深い恋愛小説を味わいたい方へ",
    "leadText": "日本で国文学を教えながら地域の手話通訳者として活動する「僕」は、オンライン手話講座で岐阜の救命救急看護師・梓と出会う。「手話だけで会話しよう」という約束のもと旅に出た二人は強く惹かれ合うが、梓には海外での事故による失聴の過去と秘密があった。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 小説",
        "thumbUrl": "images/kimi-no-te-ga-kataru-koto-book.jpg",
        "creatorLabel": "著者",
        "creator": "デビット・ゾペティ（田畑書店）",
        "release": "2025年10月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『いちげんさん』ですばる文学賞を受賞した著者が、自身も手話通訳を目指して学ぶ中で紡ぎ上げた渾身作。東京デフリンピックをクライマックスに、指の軌跡とアイコンタクトで心を通わせる描写が胸を打ちます。",
        "links": [
          {
            "name": "版元ドットコム 書籍情報",
            "url": "https://www.hanmoto.com/bd/isbn/9784803804775",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/480380477X",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "nancho-wo-ikiru",
    "title": "難聴を生きる",
    "subtitle": "【半世紀ぶりの続編】『音から隔てられて』の志を継ぎ、現代の難聴者のリアルと合理的配慮を問う",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "難聴・中途失聴",
      "聴覚補償と合理的配慮",
      "当事者の手記",
      "岩波新書"
    ],
    "recommendedFor": "現代の職場や学校における難聴者の生きづらさと、今求められている情報保障・支援のあり方を知りたい方へ",
    "leadText": "名著『音から隔てられて』から50年。補聴器や人工内耳、要約筆記や音声認識アプリが進歩した現代においてもなお残る「見えない壁」を、多様な当事者の手記と専門家の知見から浮き彫りにする。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 新書・ノンフィクション",
        "thumbUrl": "images/nancho-wo-ikiru-book.jpg",
        "creatorLabel": "編者",
        "creator": "宿谷 辰夫、宇田川 芳江 編（岩波新書 新赤版）",
        "release": "2025年9月刊行（副題：音から隔てられて）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "個人の努力や我慢に押し付けられがちな「聞こえの困難」を社会全体の課題として捉え直し、当事者団体との出会いや聴覚補償の重要性を温かく力強く伝えています。",
        "links": [
          {
            "name": "岩波書店 公式書籍ページ",
            "url": "https://www.iwanami.co.jp/book/b10144158.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4004320828",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "oto-kara-hedaterarete",
    "title": "音から隔てられて ―難聴者の声―",
    "subtitle": "【1975年刊行の名著】外見からは見えない「難聴・中途失聴」の孤独と現実を初めて社会に問うた原点",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "難聴・中途失聴",
      "当事者の手記",
      "見えない障害",
      "岩波新書の名著"
    ],
    "recommendedFor": "日本の難聴者福祉や当事者運動の原点となった、切実かつ歴史的な記録に触れたい方へ",
    "leadText": "「話せるから聞こえていると思われてしまう」「家族や職場の輪から静かに取り残される」——福祉の谷間に置かれてきた難聴者・中途失聴者たちの生々しい手記と提言を集め、大きな社会的反響を呼んだ一冊。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 新書・ノンフィクション",
        "thumbUrl": "images/oto-kara-hedaterarete-book.jpg",
        "creatorLabel": "編者",
        "creator": "入谷 仙介、林 瓢介 編（岩波新書 青版）",
        "release": "1975年刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "50年前に書かれたにもかかわらず、そこに綴られた「聞き返しづらさ」「中途失聴の喪失感」は現代の読者が読んでも驚くほど共感できる、時代を超えた金字塔です。",
        "links": [
          {
            "name": "岩波書店 公式書籍ページ",
            "url": "https://www.iwanami.co.jp/book/b267486.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4004150183",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "kimi-no-koe-wo-kikasete",
    "title": "君の声を聴かせて",
    "subtitle": "手話で生き生きと語り合う姉妹と、恋に落ちた青年のまぶしすぎる初恋ストーリー",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "手話での恋",
      "姉妹の絆",
      "デフリンピック水泳",
      "韓国映画"
    ],
    "recommendedFor": "『silent』や『ゆびさきと恋々』のような、透明感あふれるピュアな手話ラブストーリーにときめきたい方へ",
    "leadText": "大学卒業後、やりたいことが見つからない青年ヨンジュンは、弁当配達のアルバイト先で手話を使って明るく話す女性ヨルムに一目惚れする。彼女は聴覚障害を持つ水泳選手の妹ガウルを懸命に支えていた。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/kimi-no-koe-movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：チョ・ソンホ ／ 出演：ホン・ギョン、ノ・ユンソ、キム・ミンジュ",
        "release": "2024年韓国公開 / 2025年9月日本公開",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "台湾の大ヒット映画『聴説』を韓国でリメイクし、韓国公開時に初登場No.1を記録した話題作。手話だからこそ伝わる視線の温かさや、家族を想う姉妹の心の葛藤が瑞々しく描かれています。",
        "links": [
          {
            "name": "日本版 公式サイト",
            "url": "https://kiminokoe.jp/",
            "type": "official"
          },
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/106078/",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "kikitori-ga-nigatesugiru-danshi",
    "title": "聞き取りが苦手すぎる男子の日常",
    "subtitle": "「耳は聞こえているのに、言葉が聞き取れない」——LiD / APD（聞き取り困難症）を明るく描く話題作",
    "categories": [
      "manga"
    ],
    "themeTags": [
      "聞き取り困難症 (LiD)",
      "APD (聴覚情報処理障害)",
      "職場のサポート",
      "コミックエッセイ"
    ],
    "recommendedFor": "騒がしい場所での会話や電話が聞き取りづらい悩みを持つ方や、見えない聞こえの困りごとを理解したい方へ",
    "leadText": "聴力検査では「異常なし」と言われるのに、雑音の中や電話だと相手の言葉が暗号のように聞こえてしまう「聞き取り困難症（LiD）／APD」の青年・結友（ゆう）が、周囲の理解と工夫で自分らしく歩み出す物語。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 コミック",
        "thumbUrl": "images/kikitori-ga-nigatesugiru-manga.jpg",
        "creatorLabel": "著者",
        "creator": "雨桜 あまおう ／ 監修：阪本 浩一（KADOKAWA）",
        "release": "2024年9月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "近年注目を集める「LiD / APD（聞き取り困難症・聴覚情報処理障害）」をテーマにした初の本格コミック。専門医のコラムも収録されており、当事者の「あるある」と具体的な対策が楽しく学べます。",
        "links": [
          {
            "name": "KADOKAWA 公式書籍ページ",
            "url": "https://www.kadokawa.co.jp/product/322405000991/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4046839767",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "mimi-ga-kikoenakutatte",
    "title": "耳が聞こえなくたって 聴力0の世界で見つけた私らしい生き方",
    "subtitle": "「聞こえないからできない」ではなく「どうすればできるか」で人生を切り拓くパワフル・エッセイ",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "聴力0・重度難聴",
      "読唇術と発話",
      "キャリアと起業",
      "難聴児支援・デフサポ"
    ],
    "recommendedFor": "難聴を持つお子さんの親御さんや、ハンデを言い訳にせず自分らしくキャリアや夢を叶えたい方へ",
    "leadText": "生まれつき「聴力0」の重度難聴でありながら、読唇術と発話で一般校から神戸大学・ソニー入社を果たし、出産を機に難聴児支援の「デフサポ」を起業、さらに家族でアメリカ移住へと挑戦した著者の半生記。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ",
        "thumbUrl": "images/mimi-ga-kikoenakutatte-book.jpg",
        "creatorLabel": "著者",
        "creator": "牧野 友香子（KADOKAWA）",
        "release": "2024年7月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「耳が聞こえないことを言い訳にしない」という母の教えを胸に、自らの意思で人生の選択肢を広げてきた著者のポジティブな行動力と、自己肯定感を育むヒントが詰まっています。",
        "links": [
          {
            "name": "KADOKAWA 公式書籍ページ",
            "url": "https://www.kadokawa.co.jp/product/322302001387/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4046062819",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "hidamari-ga-kikoeru",
    "title": "ひだまりが聴こえる",
    "subtitle": "ノートテイク（要約筆記）でつながる、難聴の大学生と仲間のまぶしい絆",
    "categories": [
      "manga",
      "movie",
      "drama"
    ],
    "themeTags": [
      "突発性難聴",
      "ノートテイク (要約筆記)",
      "大学生活",
      "誤解と歩み寄り"
    ],
    "recommendedFor": "「少しは聞こえるけれど聞き取れない」難聴者の孤独や、大学でのノートテイク支援のリアルを知りたい方へ",
    "leadText": "難聴になって以来、周囲との誤解を避けて人と距離を置くようになった大学生の航平。ある日、底抜けに明るい同級生・太一と出会い、講義のノートテイク（文字通訳）を引き受けてもらうことになる。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 コミック",
        "thumbUrl": "images/hidamari_book.jpg",
        "creatorLabel": "著者",
        "creator": "文乃 ゆき（プランタン出版 Canna Comics）",
        "release": "2014年〜連載中",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "「中途半端に聞こえるからこそ、健聴者にもろう者にもなじめない」という難聴特有の悩みや、友人・家族との葛藤が驚くほど繊細に描かれた傑作コミック。",
        "links": [
          {
            "name": "原作特設サイト",
            "url": "https://www.printemps-shuppan.co.jp/canna/hidamari/",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4829685611",
            "type": "amazon"
          }
        ]
      },
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 ドラマ",
        "thumbUrl": "images/hidamari_drama.jpg",
        "creatorLabel": "出演・脚本",
        "creator": "主演：中沢 元紀、小林 虎之介 ／ 脚本：川﨑 いづみ",
        "release": "2024年放送（テレビ東京系列）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "主演ふたりの瑞々しく真っ直ぐな演技がSNSでも大きな反響を呼び、難聴の当事者からも「自分の気持ちそのもの」と多くの共感を集めた話題作。",
        "links": [
          {
            "name": "テレビ東京 公式サイト",
            "url": "https://www.tv-tokyo.co.jp/hidamari/",
            "type": "official"
          },
          {
            "name": "U-NEXT / Amazonで探す",
            "url": "https://www.amazon.co.jp/s?k=ひだまりが聴こえる+ドラマ",
            "type": "vod"
          }
        ]
      },
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/hidamari_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：上條 大輔 ／ 出演：多和田 秀弥、小野寺 晃良",
        "release": "2017年劇場公開",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "木漏れ日のような温かい映像の中で、ノートテイクを通じて少しずつ心を開いていくふたりの距離感が丁寧に描かれた実写映画版。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/85873/",
            "type": "official"
          },
          {
            "name": "Prime Video等で探す",
            "url": "https://www.amazon.co.jp/s?k=ひだまりが聴こえる+映画",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "watashitachi-no-hanashikata",
    "title": "私たちの話し方",
    "subtitle": "人工内耳と口話か、手話の誇りか——3人の若者が「自分のことば」とアイデンティティを見つける青春群像劇",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "手話と口話",
      "人工内耳",
      "アイデンティティ",
      "香港映画の名作"
    ],
    "recommendedFor": "ろう・難聴の若者が抱える「どの言葉で生きるか」というリアルな葛藤と、爽やかな友情・成長を見届けたい方へ",
    "leadText": "人工内耳を装用し口話で聴者社会に馴染もうと奮闘する青年ウルフ、香港手話を母語として誇り高く生きる親友アラン、そして人工内耳アンバサダーを務めながら自らの居場所に迷うソフィ。20代の3人がそれぞれの「話し方（生き方）」を模索していく。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/watashitachi-no-hanashikata-movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：アダム・ウォン（黄修平） ／ 出演：ジョン・シュッイン、ネオ・ヤウ、マルコ・ン",
        "release": "2024年香港公開 / 日本公開（配給：ミモザフィルムズ）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「手話か、口話（人工内耳）か」という二項対立を超え、それぞれが互いの選択を尊重しながら自分らしいコミュニケーションを見出していく姿が、香港の眩しい光とともに瑞々しく描かれています。",
        "links": [
          {
            "name": "日本版 公式サイト",
            "url": "https://mimosafilms.com/thewaywetalk/",
            "type": "official"
          },
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/104995/",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "yubisaki-to-renren",
    "title": "ゆびさきと恋々",
    "subtitle": "指先から広がる、あたたかくピュアな世界のラブストーリー",
    "categories": [
      "manga",
      "drama"
    ],
    "themeTags": [
      "生まれつきの聴覚障害",
      "大学生の日常",
      "手話・口話・筆談",
      "恋愛"
    ],
    "recommendedFor": "聴覚障害のある若者の等身大のキャンパスライフや、手話を学び合う優しい関係性に触れたい方へ",
    "leadText": "生まれつき聴覚障害のある女子大生・糸瀬雪と、世界を旅する大学の先輩・波岐逸臣。電車内で困っていた雪を逸臣が自然体で助けたことから、ふたりの世界が鮮やかに広がり始める。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 コミック",
        "thumbUrl": "images/yubisaki_book.jpg",
        "creatorLabel": "作者",
        "creator": "森下 suu（講談社「デザート」連載）",
        "release": "2019年〜連載中",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "補聴器をつけていても音がどう届いているか、口元の動き（口話）やスマホでの筆談、手話をどう使い分けているかなど、当事者の日常が驚くほど細やかかつ可愛らしく描かれています。",
        "links": [
          {
            "name": "講談社デザート公式",
            "url": "https://go-dessert.jp/c/renren.html",
            "type": "official"
          },
          {
            "name": "Amazon（コミック）",
            "url": "https://www.amazon.co.jp/dp/4065180627",
            "type": "amazon"
          }
        ]
      },
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 TVアニメ",
        "thumbUrl": "images/yubisaki_drama.jpg",
        "creatorLabel": "制作・監督",
        "creator": "監督：村野 佑太 ／ アニメーション制作：亜細亜堂",
        "release": "2024年放送",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "アニメーションならではの滑らかな指先の動きと表情で手話の美しさを再現し、音のない世界の静けさと心のきらめきを繊細に表現しています。",
        "links": [
          {
            "name": "TVアニメ公式サイト",
            "url": "https://yubisaki-pr.com/",
            "type": "official"
          },
          {
            "name": "Prime Video等で探す",
            "url": "https://www.amazon.co.jp/s?k=ゆびさきと恋々+アニメ",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "yocchibocchi",
    "title": "よっちぼっち 家族四人の四つの人生",
    "subtitle": "ろう者の夫婦と聞こえる子どもたち——手話とまなざしで心を通わせる家族4人の日々",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "当事者エッセイ",
      "デフファミリー",
      "コーダ (CODA)",
      "手話と子育て"
    ],
    "recommendedFor": "ろう者の両親と聞こえる子どもたちが、互いの「違い」を尊重しながら暮らす温かい日常に触れたい方へ",
    "leadText": "雑誌『暮しの手帖』での人気連載を書籍化。「四人のひとりぼっち」を語源とする造語「よっちぼっち」をタイトルに、ろう者の写真家である著者と妻、そして聞こえる2人の子どもたちが織りなすかけがえのない日々を写真とともに綴る。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ",
        "thumbUrl": "images/yocchibocchi-book.jpg",
        "creatorLabel": "著者",
        "creator": "齋藤 陽道（暮しの手帖社）",
        "release": "2023年11月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『異なり記念日』から5年、4人になった家族の賑やかな日常。「人間は決してひとつになれない。そのことを悲しいことではなく、うつくしいこととして書いている」と作家・西加奈子氏も絶賛した一冊です。",
        "links": [
          {
            "name": "暮しの手帖社 公式ページ",
            "url": "https://www.kurashi-no-techo.co.jp/books/b_1185.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4766002377",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "kotonari-kinenbi",
    "title": "異なり記念日",
    "subtitle": "「聞こえる家族」に生まれたろう者の僕と、「ろう家族」の妻、そして聞こえる子ども——手と目で「看る」家族の物語",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "当事者エッセイ",
      "ろう文化",
      "子育て・家族",
      "毎日出版文化賞"
    ],
    "recommendedFor": "ろう者の親と聞こえる子どもの間に生まれる、言葉を超えた深い愛情と「異なること」の豊かさを知りたい方へ",
    "leadText": "聞こえる親のもとで育ったろう者の著者と、ろう者の家庭で育ったろう者の妻。ふたりの間に誕生したのは「聞こえる子ども（コーダ）」だった。母語も身体感覚も異なる3人が、家族になっていく奇跡のような日々を綴った名作エッセイ。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ",
        "thumbUrl": "images/kotonari-kinenbi-book.jpg",
        "creatorLabel": "著者",
        "creator": "齋藤 陽道（医学書院「シリーズ ケアをひらく」）",
        "release": "2018年7月刊行（第73回毎日出版文化賞受賞）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "泣き声が聞こえない中で赤ちゃんの息づかいや視線を全身で「看る」育児のリアルと、異なる者同士が共に生きることの喜びが瑞々しい言葉と写真で描かれています。",
        "links": [
          {
            "name": "医学書院 公式書籍ページ",
            "url": "https://www.igaku-shoin.co.jp/book/detail/106651",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4260036297",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "koemeguri",
    "title": "声めぐり",
    "subtitle": "手話は声だ。まなざしも写真も声だ——ろう者の写真家が「声と世界」を取り戻すまでの珠玉のエッセイ",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "当事者エッセイ",
      "手話との出会い",
      "アイデンティティ",
      "写真家のまなざし"
    ],
    "recommendedFor": "「聞こえないこと」への葛藤から、手話という自分の言葉に出会い世界が広がっていく瞬間に触れたい方へ",
    "leadText": "幼少期から聞こえる世界のペースに馴染めず苦しんでいた著者が、20歳で補聴器を捨て、ろう学校で手話と出会う。プロレスや旅、写真との出会いを通じて、耳で聞く音声だけではない本当の「声」を見出していく自伝的エッセイ。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ",
        "thumbUrl": "images/koemeguri-book.jpg",
        "creatorLabel": "著者",
        "creator": "齋藤 陽道（晶文社）",
        "release": "2018年7月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『異なり記念日』と同時刊行された初の本格エッセイ集。静けさの中にある豊かな「声」の存在に気づかせてくれる、詩のように美しい文章が胸に響きます。",
        "links": [
          {
            "name": "晶文社 公式書籍ページ",
            "url": "https://www.shobunsha.co.jp/?p=4751",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4794970307",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "twinkling-watermelon",
    "title": "輝くウォーターメロン ～僕らをつなぐ恋うた～",
    "subtitle": "CODAの高校生が1995年へタイムスリップ！耳の聞こえない若き日の父とバンドを組む青春ファンタジー大作",
    "categories": [
      "drama"
    ],
    "themeTags": [
      "コーダ (CODA)",
      "手話とバンド音楽",
      "タイムスリップ",
      "韓国ドラマの名作"
    ],
    "recommendedFor": "家族の絆、青春バンド、手話、そして涙と笑いが詰まった最高峰のエンターテインメントドラマを観たい方へ",
    "leadText": "耳の聞こえない両親と兄のもと、家族で唯一耳が聞こえるCODAとして育った高校生ウンギョル。家族の通訳を優先し音楽の夢を隠していた彼は、ある夜1995年にタイムスリップし、高校時代の父イチャンやろう者の母チョンアと出会う。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 韓国ドラマ",
        "thumbUrl": "images/twinkling-watermelon-drama.jpg",
        "creatorLabel": "演出・脚本・出演",
        "creator": "脚本：チン・スワン ／ 出演：リョウン、チェ・ヒョヌク、ソル・イナ、シン・ウンス",
        "release": "2023年放送（韓国tvN / 日本配信・BS放送）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "孤立していた若き日の母に手話という「言葉」と居場所を届けるため、未来から来た息子が必死に奔走する姿に涙が止まりません。コーダの葛藤と親子の愛をこれ以上なく爽やかに描いた傑作です。",
        "links": [
          {
            "name": "BS12 公式番組ページ",
            "url": "https://www.twellv.co.jp/program/korea/watermelon/",
            "type": "official"
          },
          {
            "name": "Lemino / Amazonで探す",
            "url": "https://www.amazon.co.jp/s?k=輝くウォーターメロン",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "boku-wa-mimi-ga-kikoenai",
    "title": "ぼくは耳が聞こえない それでも妻と一緒に住んだら人生幸せになった話",
    "subtitle": "ろう者の夫・トトさんと聞こえる妻・ゆっこさん——人気YouTube発、笑いと工夫にあふれたデフファミリーの日常",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "当事者エッセイ",
      "デフファミリー・夫婦",
      "職場のリアル",
      "YouTube発"
    ],
    "recommendedFor": "ろう者と聴者のカップル・夫婦がどんなふうに会話し、日常のすれ違いを乗り越えて楽しく暮らしているか知りたい方へ",
    "leadText": "登録者17万人超のYouTube「みゆみゆチャンネル」初の著書。生まれつき耳が聞こえない夫・トトさんが、ろう学校を卒業して一般企業で働いた際のリアルな苦労や、聴者の妻・ゆっこさんとの出会い、結婚・子育ての幸せな毎日を綴る。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ（描き下ろし漫画収録）",
        "thumbUrl": "images/boku-wa-mimi-ga-kikoenai-book.jpg",
        "creatorLabel": "著者",
        "creator": "みゆみゆチャンネル ／ 漫画：ミカヅキユミ（KADOKAWA）",
        "release": "2023年7月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "夫・トトさんの視点と妻・ゆっこさんの視点の両方から書かれており、さらにろう者の漫画家・ミカヅキユミさんによる描き下ろしコミックも収録された、親しみやすく温かい一冊です。",
        "links": [
          {
            "name": "KADOKAWA 公式書籍ページ",
            "url": "https://www.kadokawa.co.jp/product/322303001925/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4046063440",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "oto-no-nai-sekai-de-komyuryoku",
    "title": "音のない世界でコミュ力を磨く",
    "subtitle": "自分の人生の主役は自分！SNS総フォロワー50万人超の「難聴うさぎ」が伝える一歩踏み出す勇気",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "先天性難聴",
      "補聴器と読唇術",
      "世界一周・起業",
      "コミュニケーション術"
    ],
    "recommendedFor": "補聴器や聞こえにくさに悩む若い世代や、日常生活での難聴者とのコミュニケーション方法を知りたい方へ",
    "leadText": "生まれつきの感音性難聴を持ち、かつては補聴器を隠したかった著者が、世界一周旅行や起業、YouTube発信など枠にとらわれない挑戦を通して見つけた「音のない世界でのコミュニケーション術」と生き方を綴る。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ",
        "thumbUrl": "images/oto-no-nai-komyuryoku-book.jpg",
        "creatorLabel": "著者",
        "creator": "難聴うさぎ（KADOKAWA）",
        "release": "2023年4月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "著者自身のアクティブな挑戦記に加え、「ろうと難聴の違い」や「買い物・災害時などシーン別のサポート方法」など、周囲の人が今日から実践できる知識もわかりやすく解説されています。",
        "links": [
          {
            "name": "KADOKAWA 公式書籍ページ",
            "url": "https://www.kadokawa.co.jp/product/322301000491/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/404606322X",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "hoshifuru-yoru-ni",
    "title": "星降る夜に",
    "subtitle": "音のない世界で自由に生きる青年と、命の始まりを見つめる医師の恋",
    "categories": [
      "drama"
    ],
    "themeTags": [
      "生まれつきの聴覚障害",
      "手話コミュニケーション",
      "大人の恋愛",
      "ヒューマンドラマ"
    ],
    "recommendedFor": "ろう者の青年が持つ豊かでユーモラスな手話表現や、明るくフラットな人間関係を楽しみたい方へ",
    "leadText": "感情を忘れて孤独に生きる産婦人科医・雪宮鈴と、生まれつき聴覚を持たず、音のない世界で自由に生きる10歳下の遺品整理士・柊一星。星降る夜のキャンプ場で出会ったふたりのラブストーリー。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/hoshifuru_drama.jpg",
        "creatorLabel": "脚本・出演",
        "creator": "脚本：大石 静 ／ 出演：吉高 由里子、北村 匠海",
        "release": "2023年放送（テレビ朝日系列）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "聴覚障害を「かわいそうなもの」として描かず、手話で冗談を言い合い、人生を謳歌する主人公の生き生きとした姿が新鮮で魅力的です。",
        "links": [
          {
            "name": "テレビ朝日 公式サイト",
            "url": "https://www.tv-asahi.co.jp/hoshifuru_yoruni/",
            "type": "official"
          },
          {
            "name": "TELASA / Amazonで探す",
            "url": "https://www.amazon.co.jp/s?k=星降る夜に+ドラマ",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "keiko-me-wo-sumasete",
    "title": "ケイコ 目を澄ませて",
    "subtitle": "ゴングの音もセコンドの声も届かないリングで闘う、実在のボクサーの物語",
    "categories": [
      "novel",
      "movie"
    ],
    "themeTags": [
      "生まれつきの聴覚障害",
      "プロボクサー",
      "実話ベース",
      "静寂の日常"
    ],
    "recommendedFor": "派手なドラマチック演出ではなく、聴覚障害のある女性の静かで誠実な日常と葛藤に寄り添いたい方へ",
    "leadText": "生まれつき両耳がきこえないプロボクサー・ケイコ。再開発が進む東京の下町にある小さなジムで、古い会長と二人三脚で鍛錬を重ねる日々の中、言葉にできない不安と向き合っていく。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/keiko_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：三宅 唱 ／ 主演：岸井 ゆきの、三浦 友和",
        "release": "2022年公開（配給：ハピネットファントム・スタジオ）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "16ミリフィルムで撮影された温かみのある映像と、劇伴音楽を一切使わず街の環境音や息遣いだけで紡がれる演出が国内外で絶賛され、数々の映画賞を席巻しました。",
        "links": [
          {
            "name": "映画公式サイト",
            "url": "https://happinet-phantom.com/keiko-movie/",
            "type": "official"
          },
          {
            "name": "Prime Videoで見る",
            "url": "https://www.amazon.co.jp/s?k=ケイコ+目を澄ませて",
            "type": "vod"
          }
        ]
      },
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 原案自伝",
        "thumbUrl": "images/keiko_book.jpg",
        "creatorLabel": "著者",
        "creator": "小笠原 恵子『負けないで！―聴覚障害のボクサー小笠原恵子物語』",
        "release": "2011年刊行（創出版）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "日本初の聴覚障害を持つ女子プロボクサーとなった著者本人が、幼少期のいじめや孤独、ボクシングとの出会いを率直に綴った原案ノンフィクション。",
        "links": [
          {
            "name": "創出版 公式書籍情報",
            "url": "https://www.tsukuru.co.jp/shoseki/makenai.html",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4904795113",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "silent",
    "title": "silent",
    "subtitle": "音のない世界で、再び巡り会ったふたりの物語",
    "categories": [
      "drama"
    ],
    "themeTags": [
      "中途失聴",
      "青春・恋愛",
      "手話学習",
      "心のバリアフリー"
    ],
    "recommendedFor": "中途で耳がきこえなくなった青年の戸惑いや、周囲の支え・寄り添い方を考えたい方へ",
    "leadText": "高校時代に付き合っていた恋人が、若年発症型両側性感音難聴により聴力を失っていた。8年ぶりの再会から、手話を通じて再び心を通わせていく社会現象となったヒューマンドラマ。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/silent_drama.jpg",
        "creatorLabel": "脚本・出演",
        "creator": "脚本：生方 美久 ／ 出演：川口 春奈、目黒 蓮（Snow Man）",
        "release": "2022年放送（フジテレビ系列）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "手話指導・監修を丁寧に重ね、音のない世界を静寂と視線の演技で表現。手話を学び始めるきっかけとしても多くの人に影響を与えました。",
        "links": [
          {
            "name": "フジテレビ 公式サイト",
            "url": "https://www.fujitv.co.jp/silent/",
            "type": "official"
          },
          {
            "name": "公式本（Amazon）",
            "url": "https://www.amazon.co.jp/dp/459409385X",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "katamimi-nancho-qa",
    "title": "片耳難聴Q&A 聞こえ方は、いろいろ",
    "subtitle": "「片耳が聞こえるから大丈夫」じゃない！当事者でもある言語聴覚士がやさしく紐解く、日本初の片耳難聴ブック",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "片耳難聴",
      "当事者エッセイ＆ガイド",
      "周囲への伝え方",
      "聞こえの多様性"
    ],
    "recommendedFor": "片耳難聴（一側性難聴）の当事者・ご家族や、「片方聞こえるなら困らないでしょう？」という誤解に悩んだことがある方へ",
    "leadText": "片方の耳が聞こえない・聞こえにくい「片耳難聴」は、外見から分かりにくく、騒がしい場所での聞き取りや音の方向感覚など独特の困りごとがある。自身も当事者である言語聴覚士が、日常・学校・仕事での工夫や伝え方を温かく解説。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 当事者エッセイ＆Q&A",
        "thumbUrl": "images/katamimi-nancho-qa-book.jpg",
        "creatorLabel": "著者",
        "creator": "岡野 由実（学苑社）",
        "release": "2022年9月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "片耳難聴コミュニティ「きこいろ」代表でもある著者が、当事者たちのリアルな声やエッセイコラムを交えながら、「ひとりで悩まなくていいんだよ」と背中を押してくれる優しい一冊です。",
        "links": [
          {
            "name": "学苑社 公式書籍ページ",
            "url": "https://www.gakuensha.co.jp/book/b610574.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4761408421",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "hige-no-kocho",
    "title": "ヒゲの校長",
    "subtitle": "手話が禁じられた昭和初期、子どもたちの「手話で話す自由」を守り抜いた校長の感動物語",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "ろう学校の歴史",
      "手話と口話教育",
      "実話映画",
      "大阪市立聾唖学校"
    ],
    "recommendedFor": "かつて日本の学校でなぜ手話が禁止されていたのか、その歴史と「手話の父」の信念を知りたい方へ",
    "leadText": "昭和初期、全国のろう学校で手話が禁じられ、発声訓練（口話法）への統一が強められていく中、大阪市立聾唖学校の高橋潔校長は「子どもたち一人ひとりに合った教育と手話」を命がけで守り抜く。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/higenokocho_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：谷 進一 ／ 主演：尾中 友哉（Silent Voice代表・コーダ）、次山 重大",
        "release": "2022年公開",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "多数のろう者俳優とコーダの主演俳優が参加し、当事者の視点から「手話はいのちの言葉である」という歴史的真実を丁寧に甦らせた力作です。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/99310/",
            "type": "official"
          },
          {
            "name": "映画ナタリー特集記事",
            "url": "https://natalie.mu/eiga/news/462719",
            "type": "official"
          }
        ]
      }
    }
  },
  {
    "id": "mimi-ga-kikoenai-mama",
    "title": "耳がきこえないママときこえるムスメのおはなし。",
    "subtitle": "ろう者の母とコーダの娘の、くすっと笑えて心あたたまる日常コミックエッセイ",
    "categories": [
      "manga"
    ],
    "themeTags": [
      "コミックエッセイ",
      "ろう者の親",
      "コーダ (CODA)",
      "家庭の手話"
    ],
    "recommendedFor": "難しい話ではなく、ろう者の家庭の楽しくてリアルな「あるある」をマンガで気軽に読みたい方へ",
    "leadText": "生まれつき耳がきこえないママと、耳がきこえるムスメ＆息子。手話と声と笑顔が飛び交う家庭での子育てや、街中でのちょっとしたハプニングを明るくユーモラスに描いたエッセイ漫画。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 コミックエッセイ",
        "thumbUrl": "images/usasa_book.jpg",
        "creatorLabel": "著者",
        "creator": "うささ",
        "release": "2022年刊行（白泉社）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "SNSで大きな話題を呼んだ作品。ろう者の親がどうやって子どもの声に気づくのか、コーダの子どもがどう手話を覚えていくのかが、優しさとユーモアたっぷりに描かれています。",
        "links": [
          {
            "name": "白泉社 公式書籍ページ",
            "url": "https://www.hakusensha.co.jp/books/9784592733157",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4592733150",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "shizuka-chan-to-papa",
    "title": "しずかちゃんとパパ",
    "subtitle": "父と娘の、笑って泣けるあたたかな日常",
    "categories": [
      "drama"
    ],
    "themeTags": [
      "ろう者の親",
      "コーダ (CODA)",
      "ホームドラマ",
      "日常の手話"
    ],
    "recommendedFor": "重いテーマではなく、明るく温かい家族の日常コメディとして楽しみたい方へ",
    "leadText": "下町の写真館を営む耳のきこえない父・純介と、彼の“目”となり“耳”となってきた娘・静。ふたりの軽妙な手話会話と街の人々との温かな交流を描いたNHK名作ドラマ。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/shizuka_drama.jpg",
        "creatorLabel": "出演・脚本",
        "creator": "吉岡 里帆、笑福亭 鶴瓶 ／ 脚本：蛭田 直美",
        "release": "2022年放送（NHK BSプレミアム / 総合）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "笑福亭鶴瓶さんの自然で人間味あふれる手話演技と、コーダの娘役・吉岡里帆さんのリズミカルな掛け合いが心温まります。",
        "links": [
          {
            "name": "NHK 公式番組サイト",
            "url": "https://www.nhk.jp/p/ts/KVZJ1V7MY5/",
            "type": "official"
          },
          {
            "name": "NHKオンデマンド",
            "url": "https://www.nhk-ondemand.jp/",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "fight-song",
    "title": "ファイトソング",
    "subtitle": "夢を絶たれ、やがて耳が聞こえなくなる運命と向き合うヒロインの、明るくも切ない恋の応援歌",
    "categories": [
      "drama"
    ],
    "themeTags": [
      "中途失聴への葛藤",
      "音声認識アプリ活用",
      "音楽と振動",
      "ヒューマンラブコメディ"
    ],
    "recommendedFor": "突然の難聴・失聴という現実に直面しながらも、前を向いて恋と人生を切り拓く姿に勇気をもらいたい方へ",
    "leadText": "空手の日本代表をめざしていた木皿花枝は、不慮の事故で夢を絶たれたうえ、両耳に聴神経腫瘍が見つかり「手術を受ければ聴力を失う可能性が高い」と宣告される。耳が聞こえるうちに思い出を作ろうと、一発屋の変人ミュージシャン・芦田と期間限定の恋を始めるが……。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/fight-song-drama.jpg",
        "creatorLabel": "脚本・出演",
        "creator": "脚本：岡田 惠和 ／ 出演：清原 果耶、間宮 祥太朗、菊池 風磨",
        "release": "2022年放送（TBS系「火曜ドラマ」）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "物語後半、手術を経て聴力を失った花枝が、音声認識アプリ（UDトーク）やスピーカーの振動を通じて仲間や音楽と再び繋がっていく過程が、岡田惠和脚本ならではの優しさで描かれています。",
        "links": [
          {
            "name": "TBS 公式サイト",
            "url": "https://www.tbs.co.jp/fight_song_tbs2022/",
            "type": "official"
          },
          {
            "name": "U-NEXT / Amazonで探す",
            "url": "https://www.amazon.co.jp/s?k=ファイトソング+清原果耶",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "ousama-ranking",
    "title": "王様ランキング",
    "subtitle": "耳がきこえず言葉も話せない非力な王子が、世界一の王様を目指す愛と勇気の物語",
    "categories": [
      "manga",
      "drama"
    ],
    "themeTags": [
      "生まれつきの聴覚障害",
      "手話と読唇術",
      "ファンタジー",
      "偏見を超える勇気"
    ],
    "recommendedFor": "子どもから大人まで楽しめる物語を通じて、偏見を乗り越える強さや手話での対話の温かさに触れたい方へ",
    "leadText": "巨人族の王様を父に持ちながら、小さく非力で、生まれつき耳がきこえず言葉も話せない第一王子・ボッジ。周囲から侮られても笑顔を絶やさない彼は、初めての親友・カゲとの出会いから大きな冒険へ旅立つ。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 原作コミック",
        "thumbUrl": "images/ousama_book.jpg",
        "creatorLabel": "作者",
        "creator": "十日 草輔（KADOKAWA ビームコミックス）",
        "release": "2017年〜連載中",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "主人公ボッジの気持ちを唯一理解するカゲや、ボッジのために手話を習得した剣の師匠・デスパーなど、心と心で向き合う対話の尊さに涙が止まらない名作です。",
        "links": [
          {
            "name": "KADOKAWA 公式書籍",
            "url": "https://www.kadokawa.co.jp/product/321810000129/",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4047355178",
            "type": "amazon"
          }
        ]
      },
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 TVアニメ",
        "thumbUrl": "images/ousama_drama.jpg",
        "creatorLabel": "制作・監督",
        "creator": "監督：八田 洋介 ／ アニメーション制作：WIT STUDIO",
        "release": "2021年放送（フジテレビ「ノイタミナ」ほか）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "絵本がそのまま動き出したような温かなアニメーションと、登場人物たちの丁寧な手話アニメーション表現が世代を超えて絶賛されました。",
        "links": [
          {
            "name": "TVアニメ公式サイト",
            "url": "https://osama-ranking.com/",
            "type": "official"
          },
          {
            "name": "Prime Video等で探す",
            "url": "https://www.amazon.co.jp/s?k=王様ランキング+アニメ",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "coda-ai-no-uta",
    "title": "コーダ あいのうた",
    "subtitle": "家族の中でひとりだけ“きこえる”少女の夢と決断",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "コーダ (CODA)",
      "アカデミー賞受賞",
      "家族の自立",
      "音楽"
    ],
    "recommendedFor": "ろう者家族のリアルなユーモアと愛情、そして子どもの自立の物語に感動したい方へ",
    "leadText": "漁師のろう者家族の中で、唯一耳がきこえる高校生のルビー。家族の通訳として生きる彼女が歌の才能を見出され、音楽大学への進学という夢と家族への責任の間で揺れるアカデミー作品賞受賞作。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/coda_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：シアン・ヘダー ／ 出演：エミリア・ジョーンズ、トロイ・コッツァー",
        "release": "2021年公開（配給：ギャガ）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "主要なろう者キャラクターをすべて実際のろう者俳優が演じ、アメリカ手話（ASL）の豊かな表情や生活感が生き生きと描かれています。",
        "links": [
          {
            "name": "映画公式サイト",
            "url": "https://gaga.ne.jp/coda/",
            "type": "official"
          },
          {
            "name": "Prime Videoで見る",
            "url": "https://www.amazon.co.jp/dp/B0B6577DCP",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "wagaya-wa-kyou-mo-nigiyaka-desu",
    "title": "我が家は今日もにぎやかです",
    "subtitle": "ろう者の俳優・忍足亜希子と聴者の俳優・三浦剛——手話と声と笑顔が飛び交う3人家族のほっこりエッセイ",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "当事者夫婦エッセイ",
      "デフファミリー",
      "子育て",
      "手話のある暮らし"
    ],
    "recommendedFor": "映画『アイ・ラヴ・ユー』や『ぼくが生きてる、ふたつの世界』の忍足亜希子さんの実際の家族エピソードに触れたい方へ",
    "leadText": "生まれつき耳が聞こえない俳優・忍足亜希子さんと、手話をまったく知らなかった聴者の俳優・三浦剛さん。ふたりの出会いから結婚、そして聞こえる娘（コーダ）との賑やかで笑いの絶えない毎日を、夫婦それぞれの視点から綴ったエッセイ。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 夫婦共著エッセイ",
        "thumbUrl": "images/wagaya-wa-kyou-mo-book.jpg",
        "creatorLabel": "著者",
        "creator": "三浦 剛、忍足 亜希子（アプリスタイル）",
        "release": "2021年4月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "ろう文化と聴者文化の違いによる夫婦のほほえましい勘違いや、娘さんが自然に手話と声を使い分けながら成長していく姿が温かく描かれ、読むだけで心がほっこり温まります。",
        "links": [
          {
            "name": "紀伊國屋書店 書籍詳細",
            "url": "https://www.kinokuniya.co.jp/f/dsg-01-9784908050947",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4908050945",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "mimi-ga-kikoenai-watashi-ga-shakaijin",
    "title": "耳がきこえない私が社会人になりました。",
    "subtitle": "障害者がひとりもいない会社へ就職！？聞こえない新入社員のリアルな戸惑いと奮闘記",
    "categories": [
      "manga"
    ],
    "themeTags": [
      "重度難聴",
      "就職・お仕事",
      "職場のコミュニケーション",
      "実録コミックエッセイ"
    ],
    "recommendedFor": "職場で難聴の同僚と働く方や、聞こえにくさを抱えながら働く日常のリアルと工夫を知りたい方へ",
    "leadText": "生まれつき重度感音性難聴を持つうさささんが、新卒で一般企業に就職！ところが配属先は聴者ばかりの職場だった。入社式や電話対応、雑談の輪の中で悩みながらも一歩ずつ前に進むお仕事エッセイ漫画。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 コミックエッセイ",
        "thumbUrl": "images/mimi-ga-kikoenai-shakaijin-manga.jpg",
        "creatorLabel": "著者",
        "creator": "うささ（白泉社「kodomoe web」連載 / note）",
        "release": "Web連載作品",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『耳がきこえないママときこえるムスメのおはなし。』の著者による社会人デビュー編。「周りが笑っているのに自分だけ内容がわからずキョトンとしてしまう」など、当事者の繊細な心情が優しく描かれています。",
        "links": [
          {
            "name": "kodomoe web 公式連載ページ",
            "url": "https://kodomoe.net/serial/kikoenai_shakaijin/",
            "type": "official"
          },
          {
            "name": "著者note（まとめ・裏話）",
            "url": "https://note.com/usasa21",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "sound-of-metal",
    "title": "サウンド・オブ・メタル ～聞こえるということ～",
    "subtitle": "突如聴力を失ったドラマーが、ろう者のコミュニティで見つけた静寂の境地",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "中途失聴",
      "人工内耳",
      "ろう文化 (Deaf Culture)",
      "アカデミー賞受賞"
    ],
    "recommendedFor": "「きこえなくなる体験」の音響表現や、障害を「治すべき欠損」と捉えないろう文化の価値観に触れたい方へ",
    "leadText": "ロックバンドのドラマーであるルーベンは、ツアー中に突如としてほとんどの聴力を失う。絶望の中でろう者の自助コミュニティに身を寄せた彼は、手話と静寂の世界を学び始めるが……。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/sound_of_metal_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：ダリウス・マーダー ／ 主演：リズ・アーメッド、ポール・レイシー",
        "release": "2020年公開（Amazon Studios / 第93回アカデミー賞音響賞・編集賞）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "主人公に聞こえる「くぐもった音」や「人工内耳を通したデジタルな音」を観客自身が追体験できるよう設計された驚異のサウンドデザインが圧巻です。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/94246/",
            "type": "official"
          },
          {
            "name": "Prime Videoで見る",
            "url": "https://www.amazon.co.jp/dp/B08P5SS14C",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "emu-movie",
    "title": "咲む（えむ）",
    "subtitle": "看護師試験に合格したろう者の女性が、小さな村で手話と笑顔の種をまく",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "ろう者の看護師",
      "全日本ろうあ連盟70周年",
      "ろう者監督・主演",
      "地域医療"
    ],
    "recommendedFor": "ろう者が医療職などの夢に挑戦する際の壁や、当事者自身が作った温かい映画を観たい方へ",
    "leadText": "看護師国家試験に合格したろう者の女性・瑞月。しかし聴覚障害ゆえに病院への就職は難航する。そんな中、ある限界集落の村の診療所で雇われることになり、村人たちとの交流が始まる。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/emu_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督・脚本：早瀨 憲太郎（ろう者監督） ／ 主演：藤田 菜々子（ろう者俳優）",
        "release": "2020年公開（全日本ろうあ連盟創立70周年記念映画）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "タイトルの「咲む（えむ）」は古語で「微笑む、花が咲く」の意味。ろう者自身が監督・主演を務め、前向きに未来を切り拓く姿が爽やかに描かれています。",
        "links": [
          {
            "name": "映画『咲む』公式サイト",
            "url": "https://emu-movie.jp/",
            "type": "official"
          },
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/91933/",
            "type": "official"
          }
        ]
      }
    }
  },
  {
    "id": "a-quiet-place",
    "title": "クワイエット・プレイス",
    "subtitle": "「音を立てたら、即死。」極限の沈黙世界で、ろう者の娘の手話と補聴器が希望となる",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "サバイバルスリラー",
      "家族の手話",
      "補聴器・人工内耳",
      "実在のろう俳優"
    ],
    "recommendedFor": "エンターテインメント映画として楽しみながら、家族全員が手話で会話する頼もしさを体感したい方へ",
    "leadText": "音に反応して人間を襲う謎の生命体によって滅亡寸前となった世界。聴覚障害を持つ長女リーガンとその家族は、日常的に使っていた「手話」を武器に、一切の音を出さずに生き延びていたが……。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/quietplace_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：ジョン・クラシンスキー ／ 出演：エミリー・ブラント、ミリセント・シモンズ",
        "release": "2018年公開",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "実際のろう者俳優ミリセント・シモンズが長女役を熱演。劇中で彼女が映るシーンでは劇場の音も完全に消え、彼女の視点と補聴器が物語最大の鍵を握ります。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/88476/",
            "type": "official"
          },
          {
            "name": "Prime Video等で探す",
            "url": "https://www.amazon.co.jp/s?k=クワイエット・プレイス",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "hanbun-aoi",
    "title": "半分、青い。",
    "subtitle": "左耳の聴力を失ったヒロインが、持ち前の明るさと発想力で駆け抜ける半生記",
    "categories": [
      "novel",
      "drama"
    ],
    "themeTags": [
      "片耳難聴 (一側性難聴)",
      "朝ドラ",
      "家族と幼なじみ",
      "前向きな生き方"
    ],
    "recommendedFor": "これまであまり描かれなかった「片耳難聴」の聞こえ方の特性や、明るく生きる姿に元気をもらいたい方へ",
    "leadText": "小学生の時におたふく風邪による急性難聴で左耳の聴力を失った楡野鈴愛（すずめ）。「雨が左半分だけ降っていないみたい」と笑い飛ばす母や幼なじみの律に支えられ、漫画家や発明に挑んでいく。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 NHK朝ドラ",
        "thumbUrl": "images/hanbun_aoi_drama.jpg",
        "creatorLabel": "脚本・出演",
        "creator": "脚本：北川 悦吏子 ／ 主演：永野 芽郁、佐藤 健",
        "release": "2018年放送（NHK連続テレビ小説）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "脚本家自身の片耳難聴の体験をもとに、「音の方向が分からない」「左側から話しかけられると気づけない」といった片耳難聴のリアルな日常が全国に広く知られるきっかけとなりました。",
        "links": [
          {
            "name": "NHKアーカイブス",
            "url": "https://www2.nhk.or.jp/archives/movies/?id=D0009050922_00000",
            "type": "official"
          },
          {
            "name": "NHKオンデマンド等で探す",
            "url": "https://www.amazon.co.jp/s?k=半分、青い。+ドラマ",
            "type": "vod"
          }
        ]
      },
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 ノベライズ小説",
        "thumbUrl": "images/hanbun_aoi_book.jpg",
        "creatorLabel": "著者",
        "creator": "北川 悦吏子（文春文庫 上・下）",
        "release": "2018年刊行（文藝春秋）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "脚本家本人の書き下ろしによる小説版。幼少期に片耳が聞こえなくなった時の戸惑いや、親子の温かな言葉が文章でじっくり味わえます。",
        "links": [
          {
            "name": "文藝春秋 公式書籍",
            "url": "https://books.bunshun.jp/ud/book/num/9784167910648",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4167910640",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "rousha-no-inori",
    "title": "ろう者の祈り 心の声に気づいてほしい",
    "subtitle": "「その目はじっと見ている。音のない世界で、ぼくらは十分わかりあえる」——朝日新聞の名連載から生まれたルポルタージュ",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "ルポルタージュ",
      "ろう者と共生社会",
      "日本語と手話の壁",
      "当事者の声"
    ],
    "recommendedFor": "聴者中心の社会の中でろう者が直面する生きづらさや、手話通訳士・支援者と共に歩むリアルな現場を知りたい方へ",
    "leadText": "朝日新聞経済面で大きな反響を呼んだ連載「ろう者の祈り」を大幅加筆して書籍化。新潟のNPO法人「にいまーる」の活動や、日本語の壁・就労の壁に向き合うろう者たちの人生、そして彼らと共に歩む手話通訳士や教師たちの姿を温かな眼差しで描く。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 ノンフィクション・ルポ",
        "thumbUrl": "images/rousha-no-inori-book.jpg",
        "creatorLabel": "著者",
        "creator": "中島 隆（朝日新聞出版）",
        "release": "2017年12月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「聞こえない孤独」の背景にある社会の無理解や教育の歴史を丁寧に紐解きながら、ろう者と聴者が本当にわかりあうためのヒントを提示してくれます（巻末にイラスト付き手話講座も収録）。",
        "links": [
          {
            "name": "朝日新聞出版 公式書籍ページ",
            "url": "https://publications.asahi.com/product/19645.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4022515074",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "wonderstruck",
    "title": "ワンダーストラック",
    "subtitle": "1927年のろう少女と1977年の中途失聴の少年が、博物館で時を超えて交差する物語",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "生まれつきのろう",
      "中途失聴",
      "筆談と手紙",
      "ニューヨーク"
    ],
    "recommendedFor": "無声映画の時代と70年代のニューヨークを舞台にした、絵本のように美しい映像詩を味わいたい方へ",
    "leadText": "1927年、生まれつき耳のきこえない少女ローズは憧れの女優を訪ねてひとりニューヨークへ。1977年、母を亡くし落雷事故で聴力を失った少年ベンもまた父の手がかりを追ってニューヨークへと向かう。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/wonderstruck_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：トッド・ヘインズ ／ 出演：ミリセント・シモンズ、ジュリアン・ムーア",
        "release": "2017年公開",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "1927年のパートは全編モノクロ・無声映画スタイルで描かれ、実際に聴覚障害を持つ若手女優ミリセント・シモンズのみずみずしい表情が観る者の心を奪います。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/86620/",
            "type": "official"
          },
          {
            "name": "Prime Video等で探す",
            "url": "https://www.amazon.co.jp/s?k=ワンダーストラック+映画",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "sabishii-no-wa-anta-dake-janai",
    "title": "淋しいのはアンタだけじゃない",
    "subtitle": "「聞こえない・聞こえにくい」を生きる人々のリアルを徹底取材した傑作ルポ漫画",
    "categories": [
      "manga"
    ],
    "themeTags": [
      "中途失聴",
      "人工内耳",
      "ろう学校",
      "ドキュメンタリー漫画"
    ],
    "recommendedFor": "難聴や聴覚障害の多様なグラデーション（症状や生き方の違い）を、深い取材漫画で一気に理解したい方へ",
    "leadText": "ドラマ『ラブレター』の監修などを務めた聴覚障害者・森本行雄氏を案内役に、佐村河内事件の余波から人工内耳、ろう学校の歴史、ボクサーや舞台女優まで「きこえ」の現場を巡る渾身のルポルタージュ。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 漫画（全3巻）",
        "thumbUrl": "images/sabishii_manga.jpg",
        "creatorLabel": "著者",
        "creator": "吉本 浩二（小学館 ビッグコミックス）",
        "release": "2016年〜2017年刊行",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "「聴覚障害」と一口に言っても一人ひとり聞こえ方や考え方がまったく違うという事実を、圧倒的な取材力と人間味あふれるドラマとして描き切った名作です。",
        "links": [
          {
            "name": "小学館 公式書籍ページ",
            "url": "https://www.shogakukan.co.jp/books/09187609",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4091876099",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "william-hoy",
    "title": "耳の聞こえないメジャーリーガー ウィリアム・ホイ",
    "subtitle": "野球の「ストライク」「アウト」のハンドサインは彼から生まれた！大リーグの歴史を変えた実在のろう選手の伝記絵本",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "伝記絵本",
      "実在のメジャーリーガー",
      "野球のサインの起源",
      "親子で読める"
    ],
    "recommendedFor": "子どもと一緒に楽しく読める絵本を探している方や、ろう者がスポーツの歴史を大きく変えた実話を知りたい方へ",
    "leadText": "19世紀末のアメリカで、耳が聞こえないハンディを乗り越えてメジャーリーグの大スターとなったウィリアム・ホイ。審判のコールが聞こえずに不利な判定を受けていた彼が、審判に「手を使った合図」を提案し、現在の野球のジェスチャーが誕生するまでを描く。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 伝記絵本",
        "thumbUrl": "images/william-hoy-book.jpg",
        "creatorLabel": "著者・訳者",
        "creator": "文：ナンシー・チャーニン ／ 絵：ジェズ・ツヤ ／ 訳：斉藤 洋（光村教育図書）",
        "release": "2016年11月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "いま私たちが当たり前のように目にしている野球審判のポーズやチームメイトの手話サインが、「聞こえないひとりの選手の工夫」から広まったという事実に、大人も子どももワクワクし勇気づけられる一冊です。",
        "links": [
          {
            "name": "光村教育図書 公式ページ",
            "url": "https://www.mitsumura-kyouiku.co.jp/books/detail/9784895728997",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4895728994",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "koe-no-katachi",
    "title": "聲の形",
    "subtitle": "伝えたい「こえ」がある。聞きたい「こえ」がある。",
    "categories": [
      "manga",
      "movie"
    ],
    "themeTags": [
      "生まれつきの難聴",
      "学校・いじめと贖罪",
      "コミュニケーション",
      "青春"
    ],
    "recommendedFor": "小中学校での難聴児の受け入れや、すれ違いからの対話の尊さを深く考えたい方へ",
    "leadText": "耳のきこえない転校生の少女・西宮硝子と、彼女をいじめて孤立してしまった少年・石田将也。高校生になった二人が再び出会い、不器用ながらも心を伝え合おうとする名作。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 コミック（全7巻）",
        "thumbUrl": "images/koe_book.jpg",
        "creatorLabel": "作者",
        "creator": "大今 良時（講談社 週刊少年マガジンKC）",
        "release": "2013年〜2014年連載",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "全日本ろうあ連盟の協力・監修のもと、小学校の教室でのリアルな摩擦や心情が緻密に描かれ、手話描写も正確に再現されています。",
        "links": [
          {
            "name": "マガジン公式情報",
            "url": "https://pocket.shonenmagazine.com/episode/13932016480029113063",
            "type": "official"
          },
          {
            "name": "Amazon（コミック）",
            "url": "https://www.amazon.co.jp/dp/4063949737",
            "type": "amazon"
          }
        ]
      },
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 劇場アニメ映画",
        "thumbUrl": "images/koe_movie.jpg",
        "creatorLabel": "制作・監督",
        "creator": "京都アニメーション ／ 監督：山田 尚子",
        "release": "2016年公開",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "京都アニメーションによる息を呑むような美しい映像美と、聴覚の遮断や環境音の繊細な音響設計で高い評価を獲得。",
        "links": [
          {
            "name": "映画公式サイト",
            "url": "https://koenokatachi-movie.com/",
            "type": "official"
          },
          {
            "name": "京アニ作品情報",
            "url": "https://www.kyotoanimation.co.jp/works/koe/",
            "type": "official"
          }
        ]
      }
    }
  },
  {
    "id": "shuwa-wo-ikiru",
    "title": "手話を生きる ――少数言語が多数派日本語と出会うところで",
    "subtitle": "日本手話を母語として学ぶ子どもたちと教師たちの実践から、「ことばとは何か」を問い直す名著",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "ノンフィクション",
      "日本手話とバイリンガル教育",
      "明晴学園",
      "言語と文化"
    ],
    "recommendedFor": "『もうひとつの手話』の著者・斉藤道雄氏が、その後のろう教育の革新と「手話で生きる子どもたち」を追った続編的ルポを読みたい方へ",
    "leadText": "日本手話を第一言語（母語）とし、手話と日本語のバイリンガル教育を行う日本初の私立ろう学校「明晴学園」。そこでいきいきと学び、自らのことばで思考し議論する子どもたちの姿を通して、少数言語としての手話の豊かさと多数派社会との出会いを描く。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 ノンフィクション",
        "thumbUrl": "images/shuwa-wo-ikiru-book.jpg",
        "creatorLabel": "著者",
        "creator": "斉藤 道雄（みすず書房）",
        "release": "2016年2月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "名著『もうひとつの手話』から17年を経て、著者が教育現場のリアルな対話と葛藤を丁寧に記録。「手話は障害の補助手段ではなく、独立した豊かな言語である」ことが腑に落ちる一冊です。",
        "links": [
          {
            "name": "みすず書房 公式書籍ページ",
            "url": "https://www.msz.co.jp/book/detail/07974/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4622079747",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "mou-hitotsu-no-shuwa",
    "title": "もうひとつの手話――ろう者の豊かな世界",
    "subtitle": "手話は「不完全な日本語」ではない。独自の文法と文化を持つ豊かな世界に迫る名著",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "ろう文化",
      "日本手話",
      "ろう教育の歴史",
      "ノンフィクション"
    ],
    "recommendedFor": "物語とあわせて、手話という言語の奥深さやろう者の歴史・文化をやさしい文章で知りたい方へ",
    "leadText": "ニュースキャスター・ジャーナリストの著者が、ろう者の友人やろう学校の子どもたちとの出会いを通じて、「音のない世界」がいかにユーモアと表現力に満ちた豊かな文化であるかを解き明かすエッセイ。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 ノンフィクション・エッセイ",
        "thumbUrl": "images/mouhitotsu_novel.jpg",
        "creatorLabel": "著者",
        "creator": "斉藤 道雄",
        "release": "1999年刊行（晶文社）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "堅苦しい専門書ではなく、ひとりひとりのろう者との心温まるエピソードを通じて「ろう文化（デフ・カルチャー）」の本質がすっと胸に入ってくる入門の決定版です。",
        "links": [
          {
            "name": "晶文社 公式情報",
            "url": "https://www.shobunsha.co.jp/?p=1119",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4794963955",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "raintree-no-kuni",
    "title": "レインツリーの国",
    "subtitle": "「外見からは分かりにくい難聴」を抱える女性と、メールから始まる恋",
    "categories": [
      "novel",
      "movie"
    ],
    "themeTags": [
      "感音性難聴",
      "補聴器",
      "見えない障害",
      "恋愛"
    ],
    "recommendedFor": "補聴器を使う難聴者の「きこえにくさのリアル」や、周囲に打ち明けづらい心情を理解したい方へ",
    "leadText": "忘れられない本の感想サイトを通じてメール交換を始めた伸行とひとみ。しかし、実際に会おうとすると彼女は頑なに拒む。彼女には感音性難聴という、外見からは分かりにくい障害があった。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 原作小説",
        "thumbUrl": "images/raintree_book.jpg",
        "creatorLabel": "著者",
        "creator": "有川 浩（有川 ひろ）",
        "release": "2009年 新潮文庫 ／ 2015年 角川文庫",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "「エレベーターのブザーがきこえない」「騒がしい場所での会話が難しい」など、中途・感音性難聴の当事者が日常で感じる見えない壁と心の揺れが驚くほど丁寧に描かれています。",
        "links": [
          {
            "name": "KADOKAWA 公式書籍",
            "url": "https://www.kadokawa.co.jp/product/321503000293/",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4041034329",
            "type": "amazon"
          }
        ]
      },
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/raintree_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：三宅 喜重 ／ 出演：玉森 裕太、西内 まりや",
        "release": "2015年公開",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "難聴のことを隠して殻に閉じこもっていたヒロインが、ぶつかり合いながらも少しずつ心を開いていく過程が優しく温かいトーンで映像化されています。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/81278/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/s?k=レインツリーの国+映画",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "gangsta",
    "title": "GANGSTA.",
    "subtitle": "聴覚障害を持ち、手話と読唇術と日本刀でマフィア街を生き抜く便利屋の絆",
    "categories": [
      "manga",
      "drama"
    ],
    "themeTags": [
      "重度難聴・ろう",
      "手話と読唇術",
      "アクション",
      "バディもの"
    ],
    "recommendedFor": "クールなアクションやバディ物語の中で、主人公が日常的に手話や読唇術を使って戦う姿を見たい方へ",
    "leadText": "マフィアが支配する街エルガストルムで「便利屋」を営むウォリックとニコラス。重度の聴覚障害を持つニコラスは、相棒との軽妙な手話の掛け合いと圧倒的な剣技で裏社会の依頼をこなしていく。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 原作コミック",
        "thumbUrl": "images/gangsta_manga.jpg",
        "creatorLabel": "作者",
        "creator": "コースケ（新潮社 バンチコミックス）",
        "release": "2011年〜連載",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "ハードボイルドな世界観の中で、主人公ニコラスの荒っぽくも人間味あふれる手話表現や、聴覚障害による発声のリアルさがクールかつ繊細に描かれています。",
        "links": [
          {
            "name": "新潮社 公式書籍ページ",
            "url": "https://www.shinchosha.co.jp/book/771625/",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4107716252",
            "type": "amazon"
          }
        ]
      },
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 TVアニメ",
        "thumbUrl": "images/gangsta_drama.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：村瀬 修功 ／ 声の出演：諏訪部 順一、津田 健次郎",
        "release": "2015年放送",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "声優・津田健次郎さんによる聴覚障害者特有の発声演技と、アニメーションで緻密に描かれる手話表現が大きな話題を呼びました。",
        "links": [
          {
            "name": "TVアニメ公式サイト",
            "url": "https://gangsta-project.com/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/s?k=GANGSTA.+アニメ",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "the-tribe",
    "title": "ザ・トライブ",
    "subtitle": "セリフなし、音楽なし、字幕すらなし。全編「手話のみ」で世界の映画祭を震撼させた衝撃作",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "全編手話・字幕なし",
      "ろう者俳優のみ出演",
      "寄宿学校",
      "カンヌ批評家週間グランプリ"
    ],
    "recommendedFor": "綺麗事の一切ない圧倒的なリアリズムと、映画表現の常識を覆す体験を求める方へ（※R18+指定）",
    "leadText": "ろう者の寄宿学校に転入してきた青年セルゲイは、校内で絶対的なヒエラルキーを持つ不良グループ（トライブ）の洗礼を受ける。やがて組織の一員となった彼は、リーダーの愛人である少女アンナに激しい恋心を抱くが……。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画（R18+）",
        "thumbUrl": "images/the-tribe-movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：ミロスラヴ・スラボシュピツキー ／ 出演：グリゴリー・フェセンコ、ヤナ・ノヴィコヴァ",
        "release": "2014年製作（ウクライナ映画 / 2015年日本公開）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "出演者は全員実際のろう者であり、手話に対する字幕や音声解説を一切つけないことで、観客自身が「言葉がわからない異文化の目撃者」になるという前代未聞の映画体験を生み出しました。",
        "links": [
          {
            "name": "ミモザフィルムズ 公式作品紹介",
            "url": "https://www.mimosafilms.com/lineup/%E3%82%B6%EF%BD%A5%E3%83%88%E3%83%A9%E3%82%A4%E3%83%96/",
            "type": "official"
          },
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/80397/",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "la-famille-belier",
    "title": "エール！",
    "subtitle": "『コーダ あいのうた』の原点となった、笑いと涙あふれるフランス発の家族賛歌",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "コーダ (CODA)",
      "フランス映画",
      "家族の絆",
      "音楽とユーモア"
    ],
    "recommendedFor": "『コーダ あいのうた』が好きな方や、フランスの明るくユーモラスな家族ドラマを楽しみたい方へ",
    "leadText": "フランスの田舎町で酪農を営むベリエ家は、高校生の長女ポーラ以外、父も母も弟も全員がろう者。ある日、音楽教師からパリ音楽院への受験を勧められたポーラは、家族への想いと夢の間で揺れ動く。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/belier_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：エリック・ラルティゴ ／ 主演：ルアンヌ・エメラ、フランソワ・ダミアン",
        "release": "2014年公開（フランスで動員750万人超の大ヒット）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "後にアカデミー作品賞を受賞する『コーダ あいのうた』のオリジナル版。発表会での「無音の歌唱演出」や手話で歌い上げるクライマックスは涙なしには観られません。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/82203/",
            "type": "official"
          },
          {
            "name": "Prime Video等で探す",
            "url": "https://www.amazon.co.jp/s?k=エール！+映画+ベリエ家",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "oto-no-nai-sekai-to-oto-no-aru-sekai",
    "title": "音のない世界と音のある世界をつなぐ",
    "subtitle": "10代で聴力を失った著者が、ユニバーサルデザインで二つの世界の架け橋をつくるまで",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "中途失聴",
      "ユニバーサルデザイン",
      "情報保障",
      "エッセイ"
    ],
    "recommendedFor": "聞こえる人と聞こえない人が共に心地よく暮らせる社会のヒントや、前向きな生き方に触れたい方へ",
    "leadText": "小学校高学年から徐々に耳が聞こえなくなり、高校時代に失聴した著者が、絶望や孤独を乗り越えて手話と出会い、空港や公共施設のユニバーサルデザイン（UD）を手がけるようになるまでの歩みを綴る。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ・新書",
        "thumbUrl": "images/oto-no-nai-sekai-ud-book.jpg",
        "creatorLabel": "著者",
        "creator": "松森 果林（岩波ジュニア新書）",
        "release": "2014年5月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「聞こえる世界」と「聞こえない世界」の両方を知る著者だからこそ語れる、目からウロコの気づきとユーモアに満ちた一冊。中高生から大人まで幅広く愛読されています。",
        "links": [
          {
            "name": "岩波書店 公式ページ",
            "url": "https://www.iwanami.co.jp/book/b223953.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4005007767",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "hoshi-no-oto-ga-kikoemasuka",
    "title": "星の音が聴こえますか",
    "subtitle": "10代で徐々に音を失った少女が、絶望の淵から「手話」と「新しい世界」に出会うまでの瑞々しい体験エッセイ",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "中途失聴・難聴",
      "当事者エッセイ",
      "手話との出会い",
      "ユニバーサルデザイン"
    ],
    "recommendedFor": "思春期に聴力が低下していく不安や葛藤、そして障害を受け入れて自分らしく歩き出すまでの心の軌跡を知りたい方へ",
    "leadText": "小学4年生から高校時代にかけて原因不明の進行性難聴により聴力を失った著者。「昨日まで聞こえていた音楽や友人の声が遠ざかっていく」恐怖と孤独を乗り越え、手話や仲間との出会い、そして聞こえない母としての子育てへと歩み出す。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ",
        "thumbUrl": "images/hoshi-no-oto-book.jpg",
        "creatorLabel": "著者",
        "creator": "松森 果林（筑摩書房）",
        "release": "2003年10月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『音のない世界と音のある世界をつなぐ』の著者・松森果林氏の原点となるエッセイ。「聴力を失ったことは、新しい世界への扉が開いたことだった」という気づきが多くの読者に希望を与えています。",
        "links": [
          {
            "name": "筑摩書房 公式書籍ページ",
            "url": "https://www.chikumashobo.co.jp/product/9784480816283/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4480816281",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "can-you-hear-my-heart",
    "title": "私の心が聞こえる？",
    "subtitle": "聴力を失いながらも「聞こえるふり」をして生きる青年と、彼の心を溶かすヒロインの純愛",
    "categories": [
      "drama"
    ],
    "themeTags": [
      "中途失聴",
      "読唇術",
      "家族の絆",
      "韓国ヒューマンドラマ"
    ],
    "recommendedFor": "聞こえないことを隠して生きる孤独と、ありのままを受け入れてくれる人との出会いに心温まりたい方へ",
    "leadText": "幼少期の事故で聴覚を失った財閥の御曹司チャ・ドンジュは、野心家の義父に障害を悟られないよう徹底的に読唇術と発声を訓練し、「耳が聞こえるふり」をして生きていた。15年ぶりに帰国した彼は、かつて自分にピアノを教えてくれた少女ウリと再会する。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 韓国ドラマ",
        "thumbUrl": "images/can-you-hear-my-heart-drama.jpg",
        "creatorLabel": "出演・脚本",
        "creator": "出演：キム・ジェウォン、ファン・ジョンウム、ナムグン・ミン ／ 脚本：ムン・ヒジョン",
        "release": "2011年放送（韓国MBC・全30話）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「音が聞こえなくても、相手の目を見れば心が聞こえる」というメッセージが全編を貫く感動作。韓国で同時間帯視聴率1位を独走し、今なお「人生最高のヒューマンドラマ」に挙げるファンが多い名作です。",
        "links": [
          {
            "name": "TBSチャンネル 公式番組紹介",
            "url": "https://www.tbs.co.jp/tbs-ch/item/d2431/",
            "type": "official"
          },
          {
            "name": "Amazon（配信・DVD）で探す",
            "url": "https://www.amazon.co.jp/s?k=私の心が聞こえる+ドラマ",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "hitsudan-hostess",
    "title": "筆談ホステス",
    "subtitle": "1歳で聴力を失った「青森一の不良娘」が、メモ帳とペンだけを武器に銀座No.1ホステスへ駆け上がった実話",
    "categories": [
      "novel",
      "drama"
    ],
    "themeTags": [
      "当事者自叙伝",
      "筆談コミュニケーション",
      "母と娘の絆",
      "実話ドラマ化"
    ],
    "recommendedFor": "「筆談」というシンプルな手段で人の心を動かすコミュニケーションの力や、母娘の葛藤と和解に涙したい方へ",
    "leadText": "1歳10ヶ月で髄膜炎により聴力を失い、厳しい母との確執や孤独から不良少女となった斉藤里恵。やがて水商売の世界と出会い、1冊のメモ帳とペンによる「心からの筆談」で多くの客を癒やし、銀座のNo.1ホステスへと登りつめていく。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 原作エッセイ",
        "thumbUrl": "images/hitsudan-hostess-book.jpg",
        "creatorLabel": "著者",
        "creator": "斉藤 里恵（光文社）",
        "release": "2009年5月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「悲しい過去を笑い飛ばせる人は強い」など、音のない世界で相手の表情や心の奥を誰よりも見つめてきた著者ならではの温かい筆談エピソードが満載のベストセラー自叙伝です。",
        "links": [
          {
            "name": "光文社 公式書籍案内",
            "url": "https://www.kobunsha.com/shelf/book/isbn/9784334975654",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4334975658",
            "type": "amazon"
          }
        ]
      },
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/hitsudan-hostess-drama.jpg",
        "creatorLabel": "脚本・出演",
        "creator": "脚本：加藤 綾子 ／ 主演：北川 景子、田中 好子、福士 誠治（MBS・TBS系）",
        "release": "2010年1月放送（毎日放送・TBS系列スペシャルドラマ）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "主人公・里恵を北川景子さんが熱演し、厳しくも深い愛で娘を見守る母役・田中好子さんとの迫真のやり取りが大きな反響を呼んだ感動作です。",
        "links": [
          {
            "name": "TBS番組公式ページ",
            "url": "https://www.tbs.co.jp/program/hitsudan-hostess.html",
            "type": "official"
          },
          {
            "name": "AmazonでDVDを探す",
            "url": "https://www.amazon.co.jp/dp/B0037W5TXG",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "rousha-no-torisetsu",
    "title": "ろう者のトリセツ 聴者のトリセツ ――ろう者と聴者の言葉のズレ",
    "subtitle": "「なぜ話が噛み合わないの？」——ろう者と聴者の間にある文化・言語のズレを楽しく解き明かす相互理解の決定版！",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "相互理解ガイド・エッセイ",
      "ろう文化と聴者文化",
      "言葉のズレ",
      "手話学習者必読"
    ],
    "recommendedFor": "手話を学んでいる方や、職場・友人関係でろう者と聴者の「感覚や表現の違い」を楽しく理解したい方へ",
    "leadText": "同じ日本語の単語を使っていても、日本手話を母語とするろう者と、音声日本語を母語とする聴者では、言葉のニュアンスやストレートな表現の受け止め方に思わぬ「ズレ」が生まれる。日常のリアルなすれ違い事例をもとに、お互いの「トリセツ（取扱説明書）」をユーモアたっぷりに解説。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ＆相互理解ガイド",
        "thumbUrl": "images/rousha-no-torisetsu-book.jpg",
        "creatorLabel": "編著・監修",
        "creator": "編著：関西手話カレッジ ／ 監修：野崎 栄美子（星湖舎）",
        "release": "2009年11月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「ろう者から見た聴者の不思議」と「聴者から見たろう者の不思議」の両方が対等に書かれており、「そういうことだったのか！」と目からウロコが落ちる実践的な一冊です。",
        "links": [
          {
            "name": "版元ドットコム 書籍情報",
            "url": "https://www.hanmoto.com/bd/isbn/9784863720084",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4863720084",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "coda-no-sekai",
    "title": "コーダの世界 手話の文化と声の文化",
    "subtitle": "日本に「CODA（コーダ）」という言葉と概念を広めた、温かくも深いノンフィクションの名著",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "コーダ (CODA)",
      "手話の文化と声の文化",
      "インタビュー集",
      "ケアをひらく"
    ],
    "recommendedFor": "映画『コーダ あいのうた』や『ぼくが生きてる、ふたつの世界』を観て、実際のコーダたちの生の声を知りたくなった方へ",
    "leadText": "聞こえない親のもとで育った聞こえる子どもたち（CODA）。幼い頃から親の「通訳」を担い、手話の文化と声の文化の境界線を生き抜いてきた人々の葛藤と誇りを丁寧に紐解く。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 ノンフィクション",
        "thumbUrl": "images/coda-no-sekai-book.jpg",
        "creatorLabel": "著者",
        "creator": "澁谷 智子（医学書院「シリーズ ケアをひらく」）",
        "release": "2009年9月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「親を助けたい気持ち」と「ひとりの子どもとして甘えたい気持ち」の間で揺れるコーダたちの語りが胸に迫ります。専門書でありながら小説のように読みやすい決定版です。",
        "links": [
          {
            "name": "医学書院 公式書籍ページ",
            "url": "https://www.igaku-shoin.co.jp/book/detail/67838",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4260009532",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "yuzuriha",
    "title": "ゆずり葉-君もまた次のきみへ-",
    "subtitle": "かつて法制度の壁に涙した先輩ろう者から、夢を追う若き世代へ手渡されるバトン",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "全日本ろうあ連盟60周年",
      "ろう者の歴史",
      "映画監督の夢",
      "世代継承"
    ],
    "recommendedFor": "今のバリアフリーや権利が、かつての先輩ろう者たちのどんな闘いの上に築かれたのかを知りたい方へ",
    "leadText": "映画監督を目指すろう者の青年・優は、ろうあ連盟の先輩である敬一と出会う。敬一にはかつて、ろう者への法的な制限（民法11条の準禁治産者規定など）によって結婚や夢を断たれた過去があった。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/yuzuriha_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督・脚本：早瀨 憲太郎 ／ 出演：庄﨑 隆志、今井 絵理子、貴田 みどり",
        "release": "2009年公開（全日本ろうあ連盟創立60周年記念映画）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "新しい葉が育つまで古い葉が落ちずに見守る「ゆずり葉」のように、ろう者の歴史と誇りを次世代へつなぐメッセージが深く胸に響きます。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/54124/",
            "type": "official"
          },
          {
            "name": "Amazon（DVD/書籍）",
            "url": "https://www.amazon.co.jp/s?k=ゆずり葉+君もまた次のきみへ",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "love-letter-tbs",
    "title": "ラブレター",
    "subtitle": "瀬戸内・小豆島の美しい自然の中で育まれた、聴覚障害の少女の15年間の初恋と成長",
    "categories": [
      "drama"
    ],
    "themeTags": [
      "生まれつきの聴覚障害",
      "小豆島",
      "里親と家族",
      "15年間の初恋"
    ],
    "recommendedFor": "小学生から大人になるまでの15年間の成長と、周囲の温かい支えを描いた感動作を観たい方へ",
    "leadText": "児童養護施設で育った耳のきこえない少女・美波は、小豆島の里親のもとへ引き取られる。最初は心を閉ざしていた美波だったが、少年・海司との出会いと「手話」を通じて島の家族と強い絆を結んでいく。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/loveletter_drama.jpg",
        "creatorLabel": "出演・脚本",
        "creator": "主演：鈴木 亜美、山下 リオ、松嶋 友貴奈 ／ 脚本：藤井 清美ほか",
        "release": "2008年〜2009年放送（TBS系「愛の劇場」40周年記念作品・全60話）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "昼ドラ枠でありながらその純粋で丁寧なストーリーが幅広い世代の涙を誘い、放送終了後も根強いファンに愛され続けている名作です。",
        "links": [
          {
            "name": "TBS 番組アーカイブ",
            "url": "https://www.tbs.co.jp/ainogekijyo/loveletter/",
            "type": "official"
          },
          {
            "name": "Amazon（DVD）で探す",
            "url": "https://www.amazon.co.jp/s?k=ラブレター+愛の劇場+DVD",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "mimi-no-kikoenai-ko-ga-watarimasu",
    "title": "耳の聞こえない子がわたります",
    "subtitle": "映画『愛は静けさの中に』のオスカー俳優マーリー・マトリンが、自身の少女時代をもとに描いた感動の児童文学",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "児童文学・物語",
      "当事者作家",
      "少女たちの友情",
      "手話と学校生活"
    ],
    "recommendedFor": "小学生から大人まで読める温かい友情物語を探している方や、マーリー・マトリン自身の原体験に触れたい方へ",
    "leadText": "家の前の道路に立てられた「耳の聞こえない子がわたります（DEAF CHILD AREA）」という黄色い標識。耳が聞こえないけれど明るく行動的な9歳の少女ミーガンと、近所に引っ越してきた内気な聴者の少女シンディが、手話や学校生活を通じてかけがえのない親友になっていく物語。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 児童書・小説",
        "thumbUrl": "images/mimi-no-kikoenai-ko-book.jpg",
        "creatorLabel": "著者・訳者",
        "creator": "作：マーリー・マトリン ／ 訳：日当 陽子 ／ 絵：矢島 眞澄（フレーベル館）",
        "release": "2007年8月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "アカデミー賞受賞俳優であり映画『コーダ あいのうた』にも出演したマーリー・マトリン氏による自伝的児童小説。特別扱いされることへの戸惑いや、友だちと対等に笑い合いたいという子どもの真っ直ぐな心が瑞々しく描かれています。",
        "links": [
          {
            "name": "絵本ナビ 作品紹介ページ",
            "url": "https://www.ehonnavi.net/ehon00.asp?no=21849",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/457703445X",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "nihon-shuwa-to-rou-bunka",
    "title": "日本手話とろう文化 ろう者はストレンジャー",
    "subtitle": "手話は「日本語の身振り版」じゃない！ろう者自身の視点から豊かな言語と文化を語り尽くす名著",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "日本手話",
      "ろう文化",
      "当事者エッセイ",
      "異文化理解"
    ],
    "recommendedFor": "「日本手話」と「日本語対応手話」の違いや、ろう者が共有する独自のカルチャーを楽しく深く知りたい方へ",
    "leadText": "NHK手話ニュースキャスターとしても長年活躍したろう者の著者が、ろう学校での体験や日常のエピソードを交えながら、日本語とは異なる独自の文法を持つ「日本手話」の魅力とろう文化を解き明かす。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ",
        "thumbUrl": "images/nihon-shuwa-to-rou-bunka-book.jpg",
        "creatorLabel": "著者",
        "creator": "木村 晴美（生活書院）",
        "release": "2007年6月刊行（増補新版あり）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「ろう者は聞こえる社会の中の異邦人（ストレンジャー）である」という視点から、福祉の対象としてではなく、ひとつの豊かな言語的・文化的マイノリティとしてのろう者の世界を鮮やかに描き出しています。",
        "links": [
          {
            "name": "生活書院 公式ページ",
            "url": "https://seikatsushoin.com/books/%E6%97%A5%E6%9C%AC%E6%89%8B%E8%A9%B1%E3%81%A8%E3%82%8D%E3%81%86%E6%96%87%E5%8C%96/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4903690075",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "babel",
    "title": "バベル",
    "subtitle": "言葉が通じない世界で人はどう心を通わせるのか。東京のろう女子高生の孤独と再生",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "ろう者の高校生",
      "コミュニケーション",
      "アカデミー賞ノミネート",
      "群像劇"
    ],
    "recommendedFor": "思春期のろう者が抱える孤独や疎外感を、世界的な巨匠監督の鋭い映像表現で体感したい方へ",
    "leadText": "モロッコ、アメリカ、メキシコ、そして東京。1発の銃弾から連鎖する4つの物語。東京では、母を亡くした聴覚障害の女子高生・チエコが、父との不和や周囲からの疎外感の中で愛を求めて彷徨う。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/babel_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：A・G・イニャリトゥ ／ 出演：ブラッド・ピット、菊地 凛子、役所 広司",
        "release": "2006年公開（カンヌ国際映画祭監督賞受賞）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "渋谷の雑踏や大音量のクラブの中で、チエコの視点に切り替わった瞬間に訪れる「完全な無音」の演出が鮮烈。菊地凛子さんは本作でアカデミー助演女優賞にノミネートされました。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/1781/",
            "type": "official"
          },
          {
            "name": "Prime Video等で探す",
            "url": "https://www.amazon.co.jp/s?k=バベル+映画",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "kokoro-no-mimi",
    "title": "こころの耳 伝えたい。だからあきらめない。",
    "subtitle": "「耳が聞こえない者は薬剤師になれない」——法律の壁を220万人の署名で動かした日本初のろう者薬剤師の手記",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "当事者エッセイ",
      "資格と欠格条項",
      "仕事・キャリア",
      "実話・挑戦"
    ],
    "recommendedFor": "障害を理由に夢を諦めかけた経験がある方や、社会のルールそのものを変えた当事者の行動力に触れたい方へ",
    "leadText": "先天性の聴覚障害を持ちながら薬科大学へ進学し、薬剤師国家試験に合格した著者。しかし当時の法律（欠格条項）により「耳が聞こえない者には免許を与えない」と拒まれてしまう。全国220万人超の署名とともに法改正を実現した感動の記録。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ・手記",
        "thumbUrl": "images/kokoro-no-mimi-book.jpg",
        "creatorLabel": "著者",
        "creator": "早瀬 久美（講談社）",
        "release": "2004年7月刊行",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "「前例がないなら自分が作る」という真っ直ぐな情熱と、彼女を支えた家族・仲間の絆が胸を打ちます。現在ろう者・難聴者が医療や専門職で活躍できる道を切り拓いた歴史的な一冊です。",
        "links": [
          {
            "name": "講談社BOOK倶楽部",
            "url": "https://www.kodansha.co.jp/book/products/0000182297",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4062125374",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "orange-days",
    "title": "オレンジデイズ",
    "subtitle": "音楽の夢と聴力を失った少女と、仲間たちの眩しい青春群像劇",
    "categories": [
      "drama"
    ],
    "themeTags": [
      "中途失聴",
      "大学生の青春",
      "手話ブームの原点",
      "友情と恋"
    ],
    "recommendedFor": "中途で夢を絶たれた喪失感と、仲間との関わりの中で心を取り戻していく青春ドラマを観たい方へ",
    "leadText": "大学4年生の結城櫂は、キャンパスでバイオリンを弾く少女・萩尾沙絵と出会う。彼女は将来を嘱望されたバイオリニストだったが、病気により4年前に聴力を失い、心を閉ざしていた。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/orangedays_drama.jpg",
        "creatorLabel": "脚本・出演",
        "creator": "脚本：北川 悦吏子 ／ 出演：妻夫木 聡、柴咲 コウ",
        "release": "2004年放送（TBS系列）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "放送当時、全国の若者の間に手話サークルや手話学習の大きなムーブメントを巻き起こした平成ドラマの金字塔。不器用でリアルな感情のぶつかり合いが胸を打ちます。",
        "links": [
          {
            "name": "TBS 公式番組情報",
            "url": "https://www.tbs.co.jp/tbs-ch/item/d1165/",
            "type": "official"
          },
          {
            "name": "U-NEXT / DVDで探す",
            "url": "https://www.amazon.co.jp/s?k=オレンジデイズ+DVD",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "mou-koe-nanka-iranai-to-omotta",
    "title": "もう声なんかいらないと思った",
    "subtitle": "厳しい口話教育と孤独を乗り越え、ニューヨークで表現者として輝くまでを描いた魂の青春エッセイ",
    "categories": [
      "novel"
    ],
    "themeTags": [
      "当事者エッセイ",
      "先天性難聴",
      "口話と手話",
      "俳優・表現者"
    ],
    "recommendedFor": "「聞こえるふり」に傷ついた思春期の葛藤や、自分らしい表現を見つけていく力強い生き方に勇気をもらいたい方へ",
    "leadText": "生まれつき耳が聞こえず、「手話を使わず口話で話しなさい」という厳しい教育の中で育った少女時代。周囲との溝に絶望し荒れていた著者が、単身ニューヨークへ渡り、俳優・ダンサーとして自らの身体表現に目覚めていく半生記。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 エッセイ",
        "thumbUrl": "images/mou-koe-nanka-book.jpg",
        "creatorLabel": "著者",
        "creator": "大橋 弘枝（出窓社）",
        "release": "2004年1月刊行（第52回日本エッセイスト・クラブ賞最終候補）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "舞台『小さき神のつくりし子ら』で読売演劇大賞優秀女優賞を受賞したろう俳優・大橋ひろえ氏の自伝（のちに講談社『BE・LOVE』でも漫画化）。痛々しいほどの本音と、そこから立ち上がるエネルギーに圧倒されます。",
        "links": [
          {
            "name": "出窓社 公式書籍案内",
            "url": "http://www.demadosha.co.jp/books_detail/4-931178-49-9.html",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4931178499",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "i-love-you-1999",
    "title": "アイ・ラヴ・ユー",
    "subtitle": "日本映画史上初めてろう者俳優が主演し、全国に感動を広げたデフ・シネマの原点",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "ろう者の劇団",
      "コーダ (CODA)",
      "家族の絆",
      "日本初のろう者主演映画"
    ],
    "recommendedFor": "日本のろう者映画の歴史を切り拓いた記念碑的作品や、忍足亜希子さんの原点を知りたい方へ",
    "leadText": "手話劇団のリーダーとして夢を追うろう者の女性・禎子と、同じくろう者の夫・寛、そしてふたりの間に生まれたきこえる息子。夢と生活、そして親子の絆の間で揺れ動く家族の姿を描く。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/iloveyou_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：大澤 豊、米内山 明宏（ろう者監督） ／ 主演：忍足 亜希子、田中 実",
        "release": "1999年公開（日本映画監督協会新人賞ほか受賞）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『ぼくが生きてる、ふたつの世界』でも母親役を演じたろう者女優・忍足亜希子さんの映画初主演作。ろう者自身が監督・主演を務め、全国100万人以上の観客を動員しました。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/42555/",
            "type": "official"
          },
          {
            "name": "Amazon（DVD）で探す",
            "url": "https://www.amazon.co.jp/s?k=アイ・ラヴ・ユー+忍足亜希子",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "kimi-no-te-ga-sasayaiteiru",
    "title": "君の手がささやいている",
    "subtitle": "聴覚障害を持つ女性の恋・結婚・子育てを温かく描いた不朽のヒューマンドラマ",
    "categories": [
      "manga",
      "drama"
    ],
    "themeTags": [
      "聴覚障害",
      "結婚と子育て",
      "職場の理解",
      "家族の成長"
    ],
    "recommendedFor": "聴覚障害のある女性が家庭を築き、健聴者の夫と共に子育てに向き合うライフステージの物語に触れたい方へ",
    "leadText": "聴覚障害を持つ美栄子と、彼女のひたむきさに惹かれて手話を学び始めた博文。周囲の反対や誤解を乗り越えて結婚したふたりが、やがて授かった娘・千鶴と共に家族として成長していく感動作。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 原作コミック",
        "thumbUrl": "images/kiminote_book.jpg",
        "creatorLabel": "作者",
        "creator": "軽部 潤子（講談社漫画文庫・全5巻 / KC全10巻）",
        "release": "1992年〜連載（第18回講談社漫画賞受賞）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "恋愛だけでなく、「赤ちゃんの夜泣きにどうやって気づくか」「きこえる子どもとのコミュニケーション」など、結婚・出産後の生活の工夫と喜びが温かく描かれています。",
        "links": [
          {
            "name": "講談社コミックプラス",
            "url": "https://kc.kodansha.co.jp/product?item=0000034252",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4062608243",
            "type": "amazon"
          }
        ]
      },
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/kiminote_drama.jpg",
        "creatorLabel": "出演・脚本",
        "creator": "主演：菅野 美穂、武田 真治 ／ 脚本：岡田 惠和",
        "release": "1997年〜2001年放送（テレビ朝日系列・全5章）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "5年間にわたり毎年スペシャルドラマとして放送され、ATP賞グランプリや橋田賞を受賞。菅野美穂さんと武田真治さんの心温まる夫婦像が今なお語り継がれています。",
        "links": [
          {
            "name": "TELASA / 番組詳細",
            "url": "https://www.telasa.jp/series/10252",
            "type": "official"
          },
          {
            "name": "Amazon（DVD）で探す",
            "url": "https://www.amazon.co.jp/s?k=君の手がささやいている+DVD",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "donguri-no-ie",
    "title": "どんぐりの家",
    "subtitle": "ろう学校の重複障害学級で学ぶ子どもたちと家族・教師の15年を描く感動巨編",
    "categories": [
      "manga",
      "movie"
    ],
    "themeTags": [
      "ろう学校",
      "重複障害",
      "家族と教育",
      "実話ベース"
    ],
    "recommendedFor": "聴覚障害と知的障害を併せ持つ子どもたちの成長と、支える親たちの熱い想いに触れたい方へ",
    "leadText": "聴覚障害に加えて知的障害や肢体不自由を併せ持つ少女・圭子。埼玉県立大宮ろう学校の重複障害学級をモデルに、子どもたちと両親、教師が力を合わせて成長していく姿を描く。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 原作漫画（全7巻）",
        "thumbUrl": "images/donguri_manga.jpg",
        "creatorLabel": "著者",
        "creator": "山本 おさむ（小学館 ビッグコミックス）",
        "release": "1993年〜1997年連載（日本漫画家協会賞優秀賞）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "「言葉を持たない子どもにどうやって世界を伝えるか」という途方もない挑戦と、子どもが見せる小さな成長の奇跡に涙が止まらない不朽の名作漫画。",
        "links": [
          {
            "name": "小学館文庫 関連情報",
            "url": "https://www.shogakukan.co.jp/",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4091837611",
            "type": "amazon"
          }
        ]
      },
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/donguri_movie.jpg",
        "creatorLabel": "監督・声の出演",
        "creator": "総監督：山本 おさむ ／ 出演：原 日出子、江守 徹",
        "release": "1997年公開（文部省選定・厚生省中央児童福祉審議会特別推薦）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "アニメーションと実写ドキュメントを融合させた独自のスタイルで制作され、全国で120万人以上を動員する社会現象となりました。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/38288/",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/s?k=どんぐりの家",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "aishiteiru-to-ittekure",
    "title": "愛していると言ってくれ",
    "subtitle": "言葉を超えた想いとすれ違いを描き、社会現象となった手話ラブストーリーの原点",
    "categories": [
      "drama"
    ],
    "themeTags": [
      "聴覚障害",
      "手話と対話",
      "90年代の名作",
      "恋愛"
    ],
    "recommendedFor": "日本のテレビドラマにおいて「手話」が広く認知されるきっかけとなった不朽の名作に触れたい方へ",
    "leadText": "幼い頃に聴力を失った新進気鋭の青年画家・榊晃次と、俳優を目指す明るくまっすぐな女性・水野紘子。公園でりんごを拾った偶然の出会いから、手話と筆談、そして視線で心を通わせていく。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/aishiteiru_drama.jpg",
        "creatorLabel": "脚本・出演",
        "creator": "脚本：北川 悦吏子 ／ 出演：豊川 悦司、常盤 貴子",
        "release": "1995年放送（TBS系列）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "最高視聴率28.1%を記録し、手話講座のテキストが売り切れるほどの社会現象に。音がきこえないことによる誤解や孤独、それでも伝えたい想いの強さが切なく描かれています。",
        "links": [
          {
            "name": "TBS 公式番組情報",
            "url": "https://www.tbs.co.jp/tbs-ch/item/d0001/",
            "type": "official"
          },
          {
            "name": "U-NEXT / Blu-rayで探す",
            "url": "https://www.amazon.co.jp/s?k=愛していると言ってくれ",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "hoshi-no-kinka",
    "title": "星の金貨",
    "subtitle": "耳がきこえず言葉も話せない看護師のヒロインが貫いた、激しくも純粋な愛の物語",
    "categories": [
      "novel",
      "drama"
    ],
    "themeTags": [
      "聴覚・発話障害",
      "手話ブーム",
      "90年代の名作",
      "純愛ドラマ"
    ],
    "recommendedFor": "90年代の手話ドラマブームを象徴する、ドラマチックで切ないラブストーリーを味わいたい方へ",
    "leadText": "北海道の小さな診療所で働く、耳がきこえず言葉も話せない女性・倉本彩。東京から赴任した医師・秀一と愛し合うようになるが、東京へ戻った秀一が事故で記憶を失い、過酷な運命が幕を開ける。",
    "medias": {
      "drama": {
        "type": "drama",
        "badgeLabel": "📺 テレビドラマ",
        "thumbUrl": "images/hoshinokinka_drama.jpg",
        "creatorLabel": "出演・脚本",
        "creator": "主演：酒井 法子、大沢 たかお、竹野内 豊 ／ 脚本：龍居 由佳里",
        "release": "1995年放送（日本テレビ系列）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "主演の酒井法子さんが主題歌『碧いうさぎ』を手話付きで歌ったことも大きな話題となり、最高視聴率23.9%を記録する大ヒットとなりました。",
        "links": [
          {
            "name": "Hulu / 日テレ関連情報",
            "url": "https://www.hulu.jp/",
            "type": "official"
          },
          {
            "name": "Amazon（DVD）で探す",
            "url": "https://www.amazon.co.jp/s?k=星の金貨+DVD",
            "type": "vod"
          }
        ]
      },
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 ノベライズ本",
        "thumbUrl": "images/hoshinokinka_novel.jpg",
        "creatorLabel": "著者",
        "creator": "原案：野島 伸司 ／ 著：山崎 淳也（日本テレビ放送網）",
        "release": "1995年〜1996年刊行",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "言葉を発せない彩の内面のモノローグや、秀一・拓巳それぞれの揺れ動く心情が小説ならではの描写で綴られています。",
        "links": [
          {
            "name": "Amazonで書籍を探す",
            "url": "https://www.amazon.co.jp/dp/4820396331",
            "type": "amazon"
          },
          {
            "name": "関連書籍一覧",
            "url": "https://www.amazon.co.jp/s?k=星の金貨+本",
            "type": "official"
          }
        ]
      }
    }
  },
  {
    "id": "oto-no-nai-sekai-de",
    "title": "音のない世界で",
    "subtitle": "パリのろう学校に通う子どもたちと大人たちの、表情豊かでユーモラスな日常を見つめた名作記録映画",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "ドキュメンタリー",
      "パリのろう学校",
      "豊かな手話表現",
      "ろう文化"
    ],
    "recommendedFor": "フィクションではなく、実際に手話で生きる子どもたちの輝く瞳や温かい日常に触れたい方へ",
    "leadText": "フランスの名匠ニコラ・フィリベール監督が、パリのろう学校で学ぶ幼い子どもたちや、自身もろう者である手話教師ジャン＝クロード、そしてろう者同士のカップルの日常をナレーションなしで温かく捉えたドキュメンタリー。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 ドキュメンタリー映画",
        "thumbUrl": "images/oto-no-nai-sekai-de-movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：ニコラ・フィリベール ／ 出演：ジャン＝クロード・プーランほか",
        "release": "1992年製作（フランス映画 / 1994年日本公開）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "『ぼくの好きな先生』で知られるフィリベール監督の出世作。「音のない世界」を決して欠落した世界としてではなく、視覚と手話に満ちた最高に豊かなひとつの文化圏として描き出しています。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/43084/",
            "type": "official"
          },
          {
            "name": "Amazon（DVD）で探す",
            "url": "https://www.amazon.co.jp/s?k=音のない世界で+ニコラ・フィリベール",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "waga-yubi-no-orchestra",
    "title": "わが指のオーケストラ",
    "subtitle": "手話が禁じられた時代、子どもたちの「ことば」と誇りを守り抜いた教師たちの熱き人間ドラマ",
    "categories": [
      "manga"
    ],
    "themeTags": [
      "日本のろう教育史",
      "手話と口話",
      "高橋潔モデル",
      "社会派マンガの傑作"
    ],
    "recommendedFor": "映画『ヒゲの校長』の原案にもなった、日本の手話の歴史と人間愛に涙したい方へ",
    "leadText": "大正から昭和初期、全国のろう学校が「口話法（発声と読唇）」へと一斉に転換し手話が排除されていく中、大阪市立聾唖学校の校長・高橋潔は、子どもたちが自然に心を通わせる「手話」を守り抜くため立ち上がる。",
    "medias": {
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 漫画（全4巻）",
        "thumbUrl": "images/waga-yubi-no-orchestra-manga.jpg",
        "creatorLabel": "著者",
        "creator": "山本 おさむ（秋田書店）",
        "release": "1991年〜1993年連載（全4巻 / 文庫版全3巻）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "『どんぐりの家』『遥かなる甲子園』の山本おさむ氏が徹底的な取材のもとに描き上げた手話漫画の最高峰。なぜ手話がろう者にとって命そのものなのか、魂を揺さぶられる名作です。",
        "links": [
          {
            "name": "秋田書店 公式コミックス情報",
            "url": "https://www.akitashoten.co.jp/comics/4253102565",
            "type": "official"
          },
          {
            "name": "Amazonで探す",
            "url": "https://www.amazon.co.jp/dp/4253102565",
            "type": "amazon"
          }
        ]
      }
    }
  },
  {
    "id": "ano-natsu-ichiban-shizukana-umi",
    "title": "あの夏、いちばん静かな海。",
    "subtitle": "セリフを極限まで削ぎ落とした静寂の海辺で、聴覚障害の青年と恋人が紡ぐ永遠の純愛",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "生まれつきの聴覚障害",
      "サーフィン",
      "北野武×久石譲",
      "日本映画の傑作"
    ],
    "recommendedFor": "言葉を超えた静かな映像美と、久石譲の胸を締めつける音楽に身を委ねたい方へ",
    "leadText": "ゴミ収集車の助手として働く聴覚障害の青年・茂は、ある日捨てられていた壊れたサーフボードを拾う。修理したボードを抱えて海へ向かった茂は、同じく耳の聞こえない恋人・貴子に見守られながらサーフィンに没頭していく。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/ano-natsu-movie.jpg",
        "creatorLabel": "監督・音楽・出演",
        "creator": "監督・脚本：北野 武 ／ 音楽：久石 譲 ／ 出演：真木 蔵人、大島 弘子",
        "release": "1991年公開（ブルーリボン賞作品賞ほか受賞）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "北野武監督と久石譲氏が初めてタッグを組んだ初期の代表作。登場人物を過度にドラマチックに描かず、ただひたむきに波に向かう茂と砂浜で微笑む貴子の姿を澄み切った「キタノブルー」の映像で捉えています。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/34570/",
            "type": "official"
          },
          {
            "name": "Amazon（Blu-ray/DVD）",
            "url": "https://www.amazon.co.jp/dp/B0741C57RZ",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "harukanaru-koshien",
    "title": "遥かなる甲子園",
    "subtitle": "打球音も歓声もきこえないグラウンドで、甲子園を夢見た沖縄のろう学校球児たちの実話",
    "categories": [
      "novel",
      "manga",
      "movie"
    ],
    "themeTags": [
      "ろう学校",
      "高校野球・スポーツ",
      "沖縄の実話",
      "青春と挑戦"
    ],
    "recommendedFor": "ろう学校の生徒たちが力を合わせて壁を打ち破っていく、熱い実話ノンフィクションに触れたい方へ",
    "leadText": "1964年、風疹の流行により沖縄で多くの難聴児が誕生した。やがて高校生になった彼らが北城ろう学校で野球部を結成し、高野連の規約の壁を乗り越えて公式戦出場を目指す奇跡の実話。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 原作ノンフィクション",
        "thumbUrl": "images/harukanaru_book.jpg",
        "creatorLabel": "著者",
        "creator": "戸部 良也（双葉社）",
        "release": "1988年刊行",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "声のかけ合いができない守備での連携をどう工夫したかなど、耳のきこえない球児たちと指導者の熱き挑戦が克明に記録されています。",
        "links": [
          {
            "name": "双葉社 関連ページ",
            "url": "https://www.futabasha.co.jp/",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4575280240",
            "type": "amazon"
          }
        ]
      },
      "manga": {
        "type": "manga",
        "badgeLabel": "💬 コミック版",
        "thumbUrl": "images/harukanaru_book.jpg",
        "creatorLabel": "著者",
        "creator": "原作：戸部 良也 ／ 作画：山本 おさむ",
        "release": "1989年刊行（アクションコミックス）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "『どんぐりの家』の山本おさむ氏による漫画版。球児たちの躍動感あるプレーと手話での作戦会議が熱く描かれています。",
        "links": [
          {
            "name": "双葉社 関連ページ",
            "url": "https://www.futabasha.co.jp/",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4575932051",
            "type": "amazon"
          }
        ]
      },
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/harukanaru_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：大澤 豊 ／ 出演：斉藤 由貴、高嶋 政伸",
        "release": "1990年公開",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "実際のろう学校の生徒や聴覚障害のある若者たちも出演し、ひたむきに白球を追う姿が日本中に深い感動を広げた青春映画の名作。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/106300/",
            "type": "official"
          },
          {
            "name": "Amazon（DVD）で探す",
            "url": "https://www.amazon.co.jp/s?k=遥かなる甲子園+DVD",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "ai-wa-shizukesa-no-naka-ni",
    "title": "愛は静けさの中に",
    "subtitle": "「声」を強いられる世界に抗い、手話で生きる誇りと愛を貫いた映画史の金字塔",
    "categories": [
      "movie"
    ],
    "themeTags": [
      "ろう学校",
      "手話の誇り",
      "アカデミー賞受賞",
      "ろう文化"
    ],
    "recommendedFor": "なぜろう者が手話を大切にするのか、その誇りとアイデンティティの核心に触れたい方へ",
    "leadText": "海辺のろう学校に赴任してきた熱血教師ジェームズは、卒業後も学校で清掃員として働くろう者の女性サラと出会う。口話（発声）を頑なに拒み、手話だけで生きる彼女と激しい対立の末に愛し合うようになるが……。",
    "medias": {
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/children_lesser_god_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：ランダ・ヘインズ ／ 出演：ウィリアム・ハート、マーリー・マトリン",
        "release": "1986年公開（第59回アカデミー主演女優賞受賞）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "ヒロインを演じた実在のろう者俳優マーリー・マトリン（後の『コーダ あいのうた』の母親役）が、史上最年少かつろう者として史上初のアカデミー主演女優賞に輝いた不朽の傑作です。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/41839/",
            "type": "official"
          },
          {
            "name": "Prime Video等で探す",
            "url": "https://www.amazon.co.jp/s?k=愛は静けさの中に",
            "type": "vod"
          }
        ]
      }
    }
  },
  {
    "id": "kiseki-no-hito",
    "title": "奇跡の人",
    "subtitle": "光も音もない暗闇の中で、少女ヘレン・ケラーが「言葉（W-A-T-E-R）」に出会う瞬間",
    "categories": [
      "novel",
      "movie"
    ],
    "themeTags": [
      "ヘレン・ケラー",
      "指文字",
      "視聴覚重複障害",
      "不朽の名作"
    ],
    "recommendedFor": "手のひらに綴る「指文字」が人間の魂と知性を解き放つ、歴史的な感動の原点に触れたい方へ",
    "leadText": "生後19ヶ月で視覚と聴覚を失い、言葉を知らないまま野生児のように育った少女ヘレン・ケラー。そこへやってきた若き家庭教師アニー・サリバンは、手のひらに指文字を綴り続け、奇跡の瞬間を迎える。",
    "medias": {
      "novel": {
        "type": "novel",
        "badgeLabel": "📕 自伝・書籍",
        "thumbUrl": "images/kiseki_novel.jpg",
        "creatorLabel": "著者",
        "creator": "ヘレン・ケラー 著 ／ 小倉 慶郎 訳『奇跡の人 ヘレン・ケラー自伝』",
        "release": "2014年新訳刊行（新潮文庫）",
        "highlightsSource": "編集部のおすすめ着眼点",
        "highlights": "井戸の水に触れながら手のひらに「w-a-t-e-r」と綴られた瞬間、世界のすべてのものに名前があることを知った本人の瑞々しい言葉が胸を打ちます。",
        "links": [
          {
            "name": "新潮社 公式書籍ページ",
            "url": "https://www.shinchosha.co.jp/book/214821/",
            "type": "official"
          },
          {
            "name": "Amazonで見る",
            "url": "https://www.amazon.co.jp/dp/4102148213",
            "type": "amazon"
          }
        ]
      },
      "movie": {
        "type": "movie",
        "badgeLabel": "🎬 映画",
        "thumbUrl": "images/kiseki_movie.jpg",
        "creatorLabel": "監督・出演",
        "creator": "監督：アーサー・ペン ／ 出演：アン・バンクロフト、パティ・デューク",
        "release": "1962年公開（アカデミー賞主演女優賞・助演女優賞W受賞）",
        "highlightsSource": "公式解説＆編集部レビュー",
        "highlights": "同情や甘やかしを排し、ひとりの人間としてヘレンに「言葉」を教え抜こうとするサリバン先生の壮絶で愛に満ちた体当たりの演技は映画史の伝説です。",
        "links": [
          {
            "name": "映画情報（映画.com）",
            "url": "https://eiga.com/movie/43606/",
            "type": "official"
          },
          {
            "name": "Amazon（DVD）で探す",
            "url": "https://www.amazon.co.jp/s?k=奇跡の人+アーサー・ペン",
            "type": "vod"
          }
        ]
      }
    }
  }
];
