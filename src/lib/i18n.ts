export type Locale = 'zh' | 'ja' | 'en';

export const i18n = {
    defaultLocale: 'zh',
    locales: ['zh', 'ja', 'en'] as const,
} as const;

export const dictionaries = {
    zh: {
        nav: { about: "關於我們", products: "產品與方案", contact: "聯絡我們" },
        hero: {
            headline: "DREAM. REST. FLOAT.",
            subheadline: "漂浮般的輕盈、木質的溫度，帶來舒適的睡眠體驗。",
            cta: {
                primary: "View Products & Solutions",
                secondary: "Learn more about Toyo"
            }
        },
        products: {
            title: "產品與方案",
            subtitle: "提供從設計開發到量產出貨的一站式服務。"
        },
        about: {
            title: "關於 Toyo",
            brandStory: {
                title: "品牌理念",
                content: "漂浮般的舒適．木質的溫度．帶來更輕盈的睡眠體驗。"
            },
            intro: "Toyo 專注於日系家具 OEM／ODM 生產，擅長木製床架、收納家具與機能型床具。",
            paragraph1: "我們的團隊長期服務日本品牌，熟悉 JIS 規格、F☆☆☆☆ 等級、量產品質管理與長期供貨要求。從企劃討論、樣板開發，到量產追蹤與出口檢驗，都由同一組成員負責，讓客戶可以放心把「床與睡眠」交給我們。",
            specialtiesTitle: "我們擅長的領域：",
            specialties: [
                "木製床架與收納床的結構設計、耐久測試",
                "介護電動床與醫療機構用床板的客製開發",
                "床墊、泡棉與枕頭產品的 OEM／ODM",
                "以日本市場為基準的品質管理與文件支援（日文對應）"
            ],
            closing: "我們希望成為客戶的「後端工廠夥伴」，安靜而穩定地支撐品牌，在每一張床、每一件家具背後，維持同樣的安心感。"
        },
        contact: {
            title: "聯絡我們",
            subtitle: "歡迎與我們討論 OEM / ODM 合作、現有產品調整，或全新專案構想。",
            intro: "無論是家具、床架、床墊，還是醫療與照護用途產品，如果你正在尋找穩定可靠的製造夥伴，我們樂意先從一次簡單的對話開始。請透過下方表單或電子郵件留下需求，我們會在 2–3 個工作天內回覆。",
            contactInfo: {
                email: {
                    title: "電子郵件",
                    value: "masaohkjohn@gmail.com",
                    note: "歡迎以日文、中文或英文聯絡。"
                },
                hongKong: {
                    title: "香港辦公室",
                    phone: "+852 2676 3348",
                    address: "香港九龍元洲街 290–296 號\n西岸國際大廈"
                },
                foshan: {
                    title: "佛山工廠地址",
                    company: "佛山市日成家具有限公司",
                    address: "佛山市高明區明城鎮明二路 102 號"
                },
                mobile: {
                    title: "手機聯絡",
                    value: "+852 5305 1701",
                    note: "如需緊急確認交期或出貨安排，可先以 WhatsApp / 電話聯絡。"
                }
            },
            form: {
                title: "線上詢問表單",
                subtitle: "請盡量具體描述您的需求，方便我們提供合適的建議。",
                labels: {
                    name: "稱呼 / 姓名",
                    email: "電子郵件",
                    message: "需求內容說明"
                },
                placeholders: {
                    name: "例：黃先生、山田様",
                    email: "請輸入常用聯絡 Email",
                    message: "請說明目標客群、預算帶、尺寸或機能重點；若有參考品牌也可一併告知。"
                },
                submit: "送出表單"
            }
        }
    },
    ja: {
        nav: { about: "会社案内", products: "製品・ソリューション", contact: "お問い合わせ" },
        hero: {
            headline: "DREAM. REST. FLOAT.",
            subheadline: "雲のような軽さと木のぬくもりで、やさしい眠りを届けます。",
            cta: {
                primary: "View Products & Solutions",
                secondary: "Learn more about Toyo"
            }
        },
        products: {
            title: "製品・ソリューション",
            subtitle: "設計開発から量産・出荷まで一貫対応いたします。"
        },
        about: {
            title: "Toyo について",
            brandStory: {
                title: "ブランド理念",
                content: "浮かぶような心地よさ．木のぬくもりと．やさしい眠り。"
            },
            intro: "Toyo は、日本向け家具の OEM／ODM 生産を中心とした工場パートナーです。\n木製ベッドフレーム、収納家具、機能性ベッドを得意とし、日本のお客様と一緒に企画段階から量産・出荷まで伴走します。",
            paragraph1: "長年にわたり日本市場向けの案件を担当しており、JIS 規格や F☆☆☆☆ グレード、量産時の品質管理、長期的な安定供給体制を重視しています。試作、量産立ち上げ、検品・梱包、輸出スケジュールまで、一貫して同じチームが対応します。",
            specialtiesTitle: "主な対応分野：",
            specialties: [
                "木製ベッドフレーム／リフトアップ収納ベッドの設計・耐久テスト",
                "介護電動ベッド・医療施設向けベッドボードのカスタム開発",
                "マットレス、フォーム製品、枕の OEM／ODM",
                "日本市場基準での品質管理、試験・書類サポート（日文でのやり取り）"
            ],
            closing: "「静かに支える工場パートナー」として、ブランドの世界観を崩さず、その裏側で安定したものづくりを続けていくことを大切にしています。"
        },
        contact: {
            title: "お問い合わせ",
            subtitle: "OEM・ODM のご相談や既存商品の仕様変更、新規プロジェクトの検討など、まずはお気軽にお問い合わせください。",
            intro: "家具、ベッドフレーム、マットレス、医療・介護用製品など、安定した製造パートナーをお探しの際は、まずはお気軽にご連絡ください。下記フォームまたはメールでお問い合わせいただければ、2〜3営業日以内にご返信いたします。",
            contactInfo: {
                email: {
                    title: "メールアドレス",
                    value: "masaohkjohn@gmail.com",
                    note: "日本語・中国語・英語で対応可能です。"
                },
                hongKong: {
                    title: "香港オフィス",
                    phone: "+852 2676 3348",
                    address: "香港九龍元洲街 290–296 號\n西岸國際大廈"
                },
                foshan: {
                    title: "佛山工場住所",
                    company: "佛山市日成家具有限公司",
                    address: "佛山市高明區明城鎮明二路 102 號"
                },
                mobile: {
                    title: "携帯電話",
                    value: "+852 5305 1701",
                    note: "納期確認や出荷調整など、緊急のご連絡は WhatsApp / お電話でも承ります。"
                }
            },
            form: {
                title: "オンラインお問い合わせフォーム",
                subtitle: "製品カテゴリー、予定数量、対象市場など、具体的にご記入いただけますと幸いです。",
                labels: {
                    name: "お名前",
                    email: "メールアドレス",
                    message: "ご相談内容"
                },
                placeholders: {
                    name: "例：山田太郎",
                    email: "よく使うメールアドレス",
                    message: "ターゲット顧客層、予算帯、サイズや機能の重点など、参考ブランドがあれば併せてお知らせください。"
                },
                submit: "送信"
            }
        }
    },
    en: {
        nav: { about: "About", products: "Products & Solutions", contact: "Contact" },
        hero: {
            headline: "DREAM. REST. FLOAT.",
            subheadline: "Weightless comfort and the warmth of wood, crafted for better sleep.",
            cta: {
                primary: "View Products & Solutions",
                secondary: "Learn more about Toyo"
            }
        },
        products: {
            title: "Products & Solutions",
            subtitle: "End-to-end service from design and development to mass production and shipping."
        },
        about: {
            title: "About Toyo",
            brandStory: {
                title: "Brand Philosophy",
                content: "Light as air. Warm as wood. Made for better rest."
            },
            intro: "Toyo is an OEM / ODM manufacturing partner focused on Japanese-style furniture.\nWe specialize in wooden bed frames, storage beds, functional care beds, mattresses and foam products.",
            paragraph1: "With long experience serving Japanese brands, we understand JIS standards, F☆☆☆☆ requirements, mass-production quality control and the need for stable long-term supply. The same team follows each project from concept and sampling to production, inspection and export.",
            specialtiesTitle: "What we do best",
            specialties: [
                "Design and testing of wooden bed frames and lift-up storage beds",
                "Custom development of care electric beds and beds for medical facilities",
                "OEM / ODM for mattresses, foam products and pillows",
                "Japan-market-oriented quality management and documentation support"
            ],
            closing: "Our goal is to be the quiet, reliable factory behind your brand, keeping every bed and every piece of furniture consistent with the trust you have built."
        },
        contact: {
            title: "Contact Us",
            subtitle: "We welcome discussions about OEM / ODM partnerships, product modifications, or new project proposals.",
            intro: "Whether you're looking for furniture, bed frames, mattresses, or medical and care products, if you need a stable and reliable manufacturing partner, we're happy to start with a simple conversation. Please reach out via the form below or email, and we'll respond within 2–3 business days.",
            contactInfo: {
                email: {
                    title: "Email",
                    value: "masaohkjohn@gmail.com",
                    note: "We communicate in Japanese, Chinese, and English."
                },
                hongKong: {
                    title: "Hong Kong Office",
                    phone: "+852 2676 3348",
                    address: "290-296 Un Chau Street\nKowloon, Hong Kong\nWest Coast International Building"
                },
                foshan: {
                    title: "Foshan Factory Address",
                    company: "Foshan Richeng Furniture Co., Ltd.",
                    address: "No. 102, Ming Er Road, Mingcheng Town\nGaoming District, Foshan City"
                },
                mobile: {
                    title: "Mobile Contact",
                    value: "+852 5305 1701",
                    note: "For urgent delivery confirmations or shipping arrangements, please contact via WhatsApp / phone."
                }
            },
            form: {
                title: "Online Inquiry Form",
                subtitle: "Please describe your requirements as specifically as possible.",
                labels: {
                    name: "Name",
                    email: "Email",
                    message: "Message / Requirements"
                },
                placeholders: {
                    name: "Your name",
                    email: "Your email address",
                    message: "Please describe your target market, budget range, size or functional requirements, and any reference brands if applicable."
                },
                submit: "Submit"
            }
        }
    }
} as const;

export const getDictionary = (locale: Locale) => dictionaries[locale];
