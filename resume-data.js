// resume-data.js - 多語言資料驅動的網站內容
const resumeData = {
  en: {
    nav: {
      about: "About",
      summary: "Summary",
      skills: "Skills",
      experience: "Experience",
      education: "Education",
      activities: "Activities",
      contact: "Contact"
    },
    about: {
      title: "About Me",
      content: "Hello, I am Huang Chih-Yu (Adam), a passionate developer focused on creating user-friendly web applications and continuously learning new technologies. Welcome to my personal homepage!"
    },
    summary: {
      title: "Professional Summary",
      content: "Staff Software Engineer with {total_years} years of experience in semiconductor manufacturing, specializing in algorithm-based production optimization and Generative AI adoption. Proven track record of delivering measurable results — including raising fab auto-dispatch ratio from 96.3% to 99.1%, winning the 2019 UMC i4.0 Smart Manufacturing Award, and serving as fab-wide Gen AI Promotion Coordinator overseeing POC projects targeting full deployment by end of 2026."
    },
    skills: {
      title: "Skills",
      categories: {
        "Programming Languages": [
          { name: "VB.Net", desc: "Programming Language" },
          { name: "DevExpress(Website)", desc: "UI Framework" },
          { name: "C++", desc: "Programming Language" }
        ],
        "Tools": [
          { name: "APF Activity manager & RTD", desc: "Activity Management & Real-time Data Tools" },
          { name: "SQL Server", desc: "Database Management" },
          { name: "Tableau", desc: "Data Visualization Tool" },
          { name: "CPlex Engine", desc: "Linear Programming & Optimization Engine" }
        ]
      }
    },
    experience: {
      title: "Work Experience",
      total: "Total Work Experience: ",
      jobs: [
        {
          title: "Staff Software Engineer — UMC Singapore",
          period: "2015 – Present",
          roles: [
            {
              role: "Gen AI Promotion Coordinator",
              period: "2023 – Present",
              details: [
                "Served as fab-wide Gen AI Promotion Coordinator, leading a cross-departmental committee",
                "Co-organized and hosted Gen AI workshops and training sessions with central team",
                "Managed 2 Gen AI POC projects:",
                "  * PEI Low Yield Analysis — AI-assisted low yield diagnosis system",
                "  * Fab EQ/PE AI Mentor — AI assistant for EQ/PE engineers; pilot completed, fanned out to 40 tool types, targeting full fab deployment by end of 2026"
              ]
            },
            {
              role: "Algorithm-based Systems",
              details: [
                "Loading Balance System (CPlex/LP): First algorithm-based program in UMC 12i fab; won 2019 UMC i4.0 Smart Manufacturing Award",
                "Dynamic Auto-Monitor System (MIPS): Improved equipment utilization while reducing NPW consumption",
                "Productive Bottleneck Diagnosis System (LP): Real-time constraint-based production planning for HMLV fab",
                "Draft Fab Layout Generator with Heat Map (0-1 IP): Expansion planning tool with interactive simulation"
              ]
            },
            {
              role: "Other Achievements",
              details: [
                "Raised fab auto-dispatch ratio from 96.3% to 99.1% across 600 tools, 40 equipment types",
                "Improved wet bench tool performance by 17%",
                "Reduced implanter setup time by 20%",
                "Cut monthly monitor wafer cost by ~SGD 6,000"
              ]
            }
          ]
        },
        {
          title: "Mobile Application Developer — USI Taiwan",
          period: "Jan 2015 – Oct 2015",
          details: [
            "Developed iOS and Android internal apps for Bluetooth device testing"
          ]
        }
      ]
    },
    education: {
      title: "Education",
      list: [
        "M.Sc. Computer Science & Engineering — National Chung Hsing University (2012–2014)",
        "B.Sc. Computer Science & Engineering — Tunghai University (2008–2012)"
      ]
    },
    activities: {
      title: "Activities & Certifications",
      list: [
        "Standard Chartered Marathon Singapore 42.2km (2016, 2017)",
        "Bintan Island Triathlon 51.5km (2017)",
        "Tri Factor Triathlon Singapore 51.5km (2017)",
        "WSET Level 2 Award in Wines"
      ]
    },
    contact: {
      title: "Contact",
      btn: "Contact Me",
      email: "jyhuang0502@gmail.com",
      linkedin: "Your LinkedIn",
      github: "Your GitHub",
      phone: "+65 9656 0698",
      location: "Singapore",
      labels: {
        email: "Email:",
        linkedin: "LinkedIn:",
        github: "GitHub:",
        phone: "Phone:",
        location: "Location:"
      }
    }
  },
  zh_tw: {
    nav: {
      about: "自我介紹",
      summary: "專業摘要",
      skills: "技能",
      experience: "工作經驗",
      education: "教育背景",
      activities: "活動與認證",
      contact: "聯絡方式"
    },
    about: {
      title: "自我介紹",
      content: "您好，我是 Huang Chih-Yu (Adam)，一位熱愛程式設計的開發者。我專注於創建用戶友好的網頁應用，並不斷學習新技術。歡迎來到我的個人首頁！"
    },
    summary: {
      title: "專業摘要",
      content: "具有 {total_years} 年的半導體製造行業經驗的資深軟體工程師，專門從事基於演算法的生產最佳化和生成式 AI 採用。擁有公認的成就紀錄，包括將晶圓廠自動派送比率從 96.3% 提高到 99.1%、榮獲 2019 年 UMC i4.0 智慧製造獎，以及擔任晶圓廠級生成式 AI 推廣協調員，監督多個 POC 專案，目標在 2026 年底前全面部署。"
    },
    skills: {
      title: "技能",
      categories: {
        "程式設計語言": [
          { name: "VB.Net", desc: "程式設計語言" },
          { name: "DevExpress(Website)", desc: "UI 框架" },
          { name: "C++", desc: "程式設計語言" }
        ],
        "工具": [
          { name: "APF Activity manager & RTD", desc: "活動管理與即時資料工具" },
          { name: "SQL Server", desc: "資料庫管理" },
          { name: "Tableau", desc: "資料視覺化工具" },
          { name: "CPlex Engine", desc: "線性規劃與優化引擎" }
        ]
      }
    },
    experience: {
      title: "工作經驗",
      total: "總工作經驗：",
      jobs: [
        {
          title: "資深軟體工程師 — UMC 新加坡",
          period: "2015 – Present",
          roles: [
            {
              role: "生成式 AI 推廣協調員",
              period: "2023 – Present",
              details: [
                "擔任晶圓廠級生成式 AI 推廣協調員，領導跨部門委員會",
                "與中央團隊共同組織並主持生成式 AI 工作坊和訓練課程",
                "管理 2 個生成式 AI POC 專案：",
                "  * PEI 低良率分析 — AI 輔助低良率診斷系統",
                "  * 晶圓廠 EQ/PE AI 導師 — 為 EQ/PE 工程師提供的 AI 助手；試點完成，已擴展到 40 種工具類型，目標在 2026 年底前全廠部署"
              ]
            },
            {
              role: "基於演算法的系統",
              details: [
                "負載平衡系統 (CPlex/LP)：UMC 12i 晶圓廠的第一個基於演算法的程式；榮獲 2019 年 UMC i4.0 智慧製造獎",
                "動態自動監控系統 (MIPS)：提高設備利用率同時降低 NPW 消耗",
                "生產瓶頸診斷系統 (LP)：HMLV 晶圓廠的即時制約式生產規劃",
                "草稿晶圓廠佈局生成器搭配熱力圖 (0-1 IP)：具備互動式模擬的擴展規劃工具"
              ]
            },
            {
              role: "其他成就",
              details: [
                "將晶圓廠自動派送比率從 96.3% 提高到 99.1%，涵蓋 600 台工具，40 種設備類型",
                "改善濕式蝕刻工具效能 17%",
                "縮短植入機設定時間 20%",
                "降低每月監控晶圓成本約新幣 6,000 元"
              ]
            }
          ]
        },
        {
          title: "行動應用程式開發人員 — USI 台灣",
          period: "2015 年 1 月 – 2015 年 10 月",
          details: [
            "開發 iOS 和 Android 內部應用程式用於藍牙設備測試"
          ]
        }
      ]
    },
    education: {
      title: "教育背景",
      list: [
        "電腦科學與工程碩士 — 國立中興大學 (2012–2014)",
        "電腦科學與工程學士 — 東海大學 (2008–2012)"
      ]
    },
    activities: {
      title: "活動與認證",
      list: [
        "渣打馬拉松新加坡 42.2 公里 (2016, 2017)",
        "民丹島三項鐵人賽 51.5 公里 (2017)",
        "Tri Factor 三項鐵人賽新加坡 51.5 公里 (2017)",
        "WSET 二級葡萄酒獎項認證"
      ]
    },
    contact: {
      title: "聯絡方式",
      btn: "聯絡我",
      email: "jyhuang0502@gmail.com",
      linkedin: "您的 LinkedIn",
      github: "您的 GitHub",
      phone: "+65 9656 0698",
      location: "Singapore",
      labels: {
        email: "電子郵件:",
        linkedin: "LinkedIn:",
        github: "GitHub:",
        phone: "電話:",
        location: "地點:"
      }
    }
  },
  zh_cn: {
    nav: {
      about: "自我介绍",
      summary: "专业摘要",
      skills: "技能",
      experience: "工作经验",
      education: "教育背景",
      activities: "活动与认证",
      contact: "联系方式"
    },
    about: {
      title: "自我介绍",
      content: "您好，我是 Huang Chih-Yu (Adam)，一位热爱编程的开发者。我专注于创建用户友好的网页应用，并不断学习新技术。欢迎来到我的个人主页！"
    },
    summary: {
      title: "专业摘要",
      content: "具有 {total_years} 年半导体制造行业经验的资深软件工程师，专门从事基于算法的生产优化和生成式 AI 采用。拥有公认的成就记录，包括将晶圆厂自动派送比率从 96.3% 提高到 99.1%、荣获 2019 年 UMC i4.0 智能制造奖，以及担任晶圆厂级生成式 AI 推广协调员，监督多个 POC 项目，目标在 2026 年底前全面部署。"
    },
    skills: {
      title: "技能",
      categories: {
        "编程语言": [
          { name: "VB.Net", desc: "编程语言" },
          { name: "DevExpress(Website)", desc: "UI 框架" },
          { name: "C++", desc: "编程语言" }
        ],
        "工具": [
          { name: "APF Activity manager & RTD", desc: "活动管理与实时数据工具" },
          { name: "SQL Server", desc: "数据库管理" },
          { name: "Tableau", desc: "数据可视化工具" },
          { name: "CPlex Engine", desc: "线性规划与优化引擎" }
        ]
      }
    },
    experience: {
      title: "工作经验",
      total: "总工作经验：",
      jobs: [
        {
          title: "资深软件工程师 — UMC 新加坡",
          period: "2015 – Present",
          roles: [
            {
              role: "生成式 AI 推广协调员",
              period: "2023 – Present",
              details: [
                "担任晶圆厂级生成式 AI 推广协调员，领导跨部门委员会",
                "与中央团队共同组织并主持生成式 AI 工作坊和培训课程",
                "管理 2 个生成式 AI POC 项目：",
                "  * PEI 低良率分析 — AI 辅助低良率诊断系统",
                "  * 晶圆厂 EQ/PE AI 导师 — 为 EQ/PE 工程师提供的 AI 助手；试点完成，已扩展到 40 种工具类型，目标在 2026 年底前全厂部署"
              ]
            },
            {
              role: "基于算法的系统",
              details: [
                "负载平衡系统 (CPlex/LP)：UMC 12i 晶圆厂的第一个基于算法的程序；荣获 2019 年 UMC i4.0 智能制造奖",
                "动态自动监控系统 (MIPS)：提高设备利用率同时降低 NPW 消耗",
                "生产瓶颈诊断系统 (LP)：HMLV 晶圆厂的实时约束生产规划",
                "草稿晶圆厂布局生成器搭配热力图 (0-1 IP)：具备交互式模拟的扩展规划工具"
              ]
            },
            {
              role: "其他成就",
              details: [
                "将晶圆厂自动派送比率从 96.3% 提高到 99.1%，涵盖 600 台工具，40 种设备类型",
                "改善湿式蚀刻工具性能 17%",
                "缩短注入机设定时间 20%",
                "降低每月监控晶圆成本约新币 6,000 元"
              ]
            }
          ]
        },
        {
          title: "移动应用开发人员 — USI 台湾",
          period: "2015 年 1 月 – 2015 年 10 月",
          details: [
            "开发 iOS 和 Android 内部应用程序用于蓝牙设备测试"
          ]
        }
      ]
    },
    education: {
      title: "教育背景",
      list: [
        "计算机科学与工程硕士 — 国立中兴大学 (2012–2014)",
        "计算机科学与工程学士 — 东海大学 (2008–2012)"
      ]
    },
    activities: {
      title: "活动与认证",
      list: [
        "渣打马拉松新加坡 42.2 公里 (2016, 2017)",
        "民丹岛三项铁人赛 51.5 公里 (2017)",
        "Tri Factor 三项铁人赛新加坡 51.5 公里 (2017)",
        "WSET 二级葡萄酒奖项认证"
      ]
    },
    contact: {
      title: "联系方式",
      btn: "联系我",
      email: "jyhuang0502@gmail.com",
      linkedin: "您的 LinkedIn",
      github: "您的 GitHub",
      phone: "+65 9656 0698",
      location: "Singapore",
      labels: {
        email: "电子邮件:",
        linkedin: "LinkedIn:",
        github: "GitHub:",
        phone: "电话:",
        location: "地点:"
      }
    }
  }
};
