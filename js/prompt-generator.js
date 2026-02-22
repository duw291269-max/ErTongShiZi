/**
 * 儿童识字小报提示词生成器
 * 根据主题/场景自动生成详细的绘图提示词
 */

class PromptGenerator {
  constructor() {
    // 场景词汇库
    this.vocabLibrary = {
      "超市": {
        core: [
          { zh: "收银员", en: "cashier", phonetic: "/kæˈʃɪə(r)/" },
          { zh: "货架", en: "shelf", phonetic: "/ʃelf/" },
          { zh: "购物车", en: "shopping cart", phonetic: "/ˈʃɒpɪŋ kɑːt/" }
        ],
        items: [
          { zh: "苹果", en: "apple", phonetic: "/ˈæpl/" },
          { zh: "牛奶", en: "milk", phonetic: "/mɪlk/" },
          { zh: "面包", en: "bread", phonetic: "/bred/" },
          { zh: "鸡蛋", en: "egg", phonetic: "/eɡ/" },
          { zh: "香蕉", en: "banana", phonetic: "/bəˈnɑːnə/" },
          { zh: "蛋糕", en: "cake", phonetic: "/keɪk/" }
        ],
        env: [
          { zh: "出口", en: "exit", phonetic: "/ˈeksɪt/" },
          { zh: "灯", en: "light", phonetic: "/laɪt/" },
          { zh: "墙", en: "wall", phonetic: "/wɔːl/" },
          { zh: "地板", en: "floor", phonetic: "/flɔː(r)/" }
        ]
      },
      "医院": {
        core: [
          { zh: "医生", en: "doctor", phonetic: "/ˈdɒktə(r)/" },
          { zh: "护士", en: "nurse", phonetic: "/nɜːs/" },
          { zh: "听诊器", en: "stethoscope", phonetic: "/ˈsteθəskəʊp/" }
        ],
        items: [
          { zh: "药片", en: "pill", phonetic: "/pɪl/" },
          { zh: "体温计", en: "thermometer", phonetic: "/θəˈmɒmɪtə(r)/" },
          { zh: "针筒", en: "syringe", phonetic: "/sɪˈrɪndʒ/" },
          { zh: "绷带", en: "bandage", phonetic: "/ˈbændɪdʒ/" },
          { zh: "药瓶", en: "medicine bottle", phonetic: "/ˈmedsn bɒtl/" }
        ],
        env: [
          { zh: "病房", en: "ward", phonetic: "/wɔːd/" },
          { zh: "挂号", en: "registration", phonetic: "/ˌredʒɪˈstreɪʃn/" },
          { zh: "药房", en: "pharmacy", phonetic: "/ˈfɑːməsi/" },
          { zh: "床", en: "bed", phonetic: "/bed/" }
        ]
      },
      "公园": {
        core: [
          { zh: "小朋友", en: "child", phonetic: "/tʃaɪld/" },
          { zh: "滑梯", en: "slide", phonetic: "/slaɪd/" },
          { zh: "秋千", en: "swing", phonetic: "/swɪŋ/" }
        ],
        items: [
          { zh: "球", en: "ball", phonetic: "/bɔːl/" },
          { zh: "风筝", en: "kite", phonetic: "/kaɪt/" },
          { zh: "冰淇淋", en: "ice cream", phonetic: "/ˈaɪs kriːm/" },
          { zh: "玩具", en: "toy", phonetic: "/tɔɪ/" },
          { zh: "水壶", en: "water bottle", phonetic: "/ˈwɔːtə bɒtl/" }
        ],
        env: [
          { zh: "树", en: "tree", phonetic: "/triː/" },
          { zh: "花", en: "flower", phonetic: "/ˈflaʊə(r)/" },
          { zh: "草", en: "grass", phonetic: "/ɡrɑːs/" },
          { zh: "长椅", en: "bench", phonetic: "/bentʃ/" },
          { zh: "小路", en: "path", phonetic: "/pɑːθ/" }
        ]
      },
      "学校": {
        core: [
          { zh: "老师", en: "teacher", phonetic: "/ˈtiːtʃə(r)/" },
          { zh: "学生", en: "student", phonetic: "/ˈstjuːdnt/" },
          { zh: "黑板", en: "blackboard", phonetic: "/ˈblækbɔːd/" }
        ],
        items: [
          { zh: "书包", en: "schoolbag", phonetic: "/ˈskuːlbæɡ/" },
          { zh: "铅笔", en: "pencil", phonetic: "/ˈpensl/" },
          { zh: "书本", en: "book", phonetic: "/bʊk/" },
          { zh: "橡皮", en: "eraser", phonetic: "/ɪˈreɪzə(r)/" },
          { zh: "尺子", en: "ruler", phonetic: "/ˈruːlə(r)/" }
        ],
        env: [
          { zh: "教室", en: "classroom", phonetic: "/ˈklɑːsruːm/" },
          { zh: "桌子", en: "desk", phonetic: "/desk/" },
          { zh: "椅子", en: "chair", phonetic: "/tʃeə(r)/" },
          { zh: "窗户", en: "window", phonetic: "/ˈwɪndəʊ/" }
        ]
      },
      "动物园": {
        core: [
          { zh: "饲养员", en: "zookeeper", phonetic: "/ˈzuːkiːpə(r)/" },
          { zh: "游客", en: "visitor", phonetic: "/ˈvɪzɪtə(r)/" },
          { zh: "导游", en: "guide", phonetic: "/ɡaɪd/" }
        ],
        items: [
          { zh: "狮子", en: "lion", phonetic: "/ˈlaɪən/" },
          { zh: "大象", en: "elephant", phonetic: "/ˈelɪfənt/" },
          { zh: "猴子", en: "monkey", phonetic: "/ˈmʌŋki/" },
          { zh: "熊猫", en: "panda", phonetic: "/ˈpændə/" },
          { zh: "长颈鹿", en: "giraffe", phonetic: "/dʒəˈrɑːf/" }
        ],
        env: [
          { zh: "笼子", en: "cage", phonetic: "/keɪdʒ/" },
          { zh: "围栏", en: "fence", phonetic: "/fens/" },
          { zh: "牌子", en: "sign", phonetic: "/saɪn/" },
          { zh: "池塘", en: "pond", phonetic: "/pɒnd/" }
        ]
      },
      "图书馆": {
        core: [
          { zh: "图书管理员", en: "librarian", phonetic: "/laɪˈbreəriən/" },
          { zh: "读者", en: "reader", phonetic: "/ˈriːdə(r)/" },
          { zh: "书架", en: "bookshelf", phonetic: "/ˈbʊkʃelf/" }
        ],
        items: [
          { zh: "书", en: "book", phonetic: "/bʊk/" },
          { zh: "杂志", en: "magazine", phonetic: "/ˌmæɡəˈziːn/" },
          { zh: "报纸", en: "newspaper", phonetic: "/ˈnjuːzpeɪpə(r)/" },
          { zh: "书签", en: "bookmark", phonetic: "/ˈbʊkmɑːk/" }
        ],
        env: [
          { zh: "阅览室", en: "reading room", phonetic: "/ˈriːdɪŋ ruːm/" },
          { zh: "桌子", en: "desk", phonetic: "/desk/" },
          { zh: "椅子", en: "chair", phonetic: "/tʃeə(r)/" },
          { zh: "灯", en: "lamp", phonetic: "/læmp/" }
        ]
      },
      "交通": {
        core: [
          { zh: "司机", en: "driver", phonetic: "/ˈdraɪvə(r)/" },
          { zh: "交警", en: "traffic police", phonetic: "/ˈtræfɪk pəˈliːs/" },
          { zh: "行人", en: "pedestrian", phonetic: "/pəˈdestriən/" }
        ],
        items: [
          { zh: "汽车", en: "car", phonetic: "/kɑː(r)/" },
          { zh: "公交车", en: "bus", phonetic: "/bʌs/" },
          { zh: "自行车", en: "bicycle", phonetic: "/ˈbaɪsɪkl/" },
          { zh: "红绿灯", en: "traffic light", phonetic: "/ˈtræfɪk laɪt/" },
          { zh: "标志", en: "sign", phonetic: "/saɪn/" }
        ],
        env: [
          { zh: "马路", en: "road", phonetic: "/rəʊd/" },
          { zh: "人行道", en: "sidewalk", phonetic: "/ˈsaɪdwɔːk/" },
          { zh: "斑马线", en: "zebra crossing", phonetic: "/ˈzebrə krɒsɪŋ/" }
        ]
      },
      "餐厅": {
        core: [
          { zh: "服务员", en: "waiter", phonetic: "/ˈweɪtə(r)/" },
          { zh: "厨师", en: "chef", phonetic: "/ʃef/" },
          { zh: "顾客", en: "customer", phonetic: "/ˈkʌstəmə(r)/" }
        ],
        items: [
          { zh: "菜单", en: "menu", phonetic: "/ˈmenjuː/" },
          { zh: "盘子", en: "plate", phonetic: "/pleɪt/" },
          { zh: "碗", en: "bowl", phonetic: "/bəʊl/" },
          { zh: "筷子", en: "chopsticks", phonetic: "/ˈtʃ�pstɪks/" },
          { zh: "勺子", en: "spoon", phonetic: "/spuːn/" }
        ],
        env: [
          { zh: "桌子", en: "table", phonetic: "/ˈteɪbl/" },
          { zh: "椅子", en: "chair", phonetic: "/tʃeə(r)/" },
          { zh: "厨房", en: "kitchen", phonetic: "/ˈkɪtʃən/" },
          { zh: "门", en: "door", phonetic: "/dɔː(r)/" }
        ]
      },
      "家庭": {
        core: [
          { zh: "爸爸", en: "father", phonetic: "/ˈfɑːðə(r)/" },
          { zh: "妈妈", en: "mother", phonetic: "/ˈmʌðə(r)/" },
          { zh: "孩子", en: "child", phonetic: "/tʃaɪld/" }
        ],
        items: [
          { zh: "电视", en: "TV", phonetic: "/ˌtiːˈviː/" },
          { zh: "沙发", en: "sofa", phonetic: "/ˈsəʊfə/" },
          { zh: "床", en: "bed", phonetic: "/bed/" },
          { zh: "冰箱", en: "refrigerator", phonetic: "/rɪˈfrɪdʒəreɪtə(r)/" }
        ],
        env: [
          { zh: "客厅", en: "living room", phonetic: "/ˈlɪvɪŋ ruːm/" },
          { zh: "卧室", en: "bedroom", phonetic: "/ˈbedruːm/" },
          { zh: "厨房", en: "kitchen", phonetic: "/ˈkɪtʃən/" },
          { zh: "浴室", en: "bathroom", phonetic: "/ˈbɑːθruːm/" }
        ]
      },
      "农场": {
        core: [
          { zh: "农夫", en: "farmer", phonetic: "/ˈfɑːmə(r)/" },
          { zh: "拖拉机", en: "tractor", phonetic: "/ˈtræktə(r)/" },
          { zh: "谷仓", en: "barn", phonetic: "/bɑːn/" }
        ],
        items: [
          { zh: "牛", en: "cow", phonetic: "/kaʊ/" },
          { zh: "猪", en: "pig", phonetic: "/pɪɡ/" },
          { zh: "鸡", en: "chicken", phonetic: "/ˈtʃɪkɪn/" },
          { zh: "小麦", en: "wheat", phonetic: "/wiːt/" },
          { zh: "蔬菜", en: "vegetables", phonetic: "/ˈvedʒtəblz/" }
        ],
        env: [
          { zh: "田地", en: "field", phonetic: "/fiːld/" },
          { zh: "栅栏", en: "fence", phonetic: "/fens/" },
          { zh: "池塘", en: "pond", phonetic: "/pɒnd/" },
          { zh: "太阳", en: "sun", phonetic: "/sʌn/" }
        ]
      }
    };
  }

  /**
   * 根据主题生成提示词
   * @param {string} theme - 主题/场景
   * @param {string} title - 小报标题
   * @returns {string} 生成的提示词
   */
  generatePrompt(theme, title) {
    // 查找匹配的词汇库，如果找不到则使用通用词汇
    const vocab = this.vocabLibrary[theme] || this._getDefaultVocab(theme);

    // 格式化词汇列表
    const coreList = this._formatVocabList(vocab.core);
    const itemsList = this._formatVocabList(vocab.items);
    const envList = this._formatVocabList(vocab.env);

    // 填充模板
    return this._fillTemplate(theme, title, coreList, itemsList, envList);
  }

  /**
   * 获取支持的场景列表
   * @returns {Array<string>} 场景列表
   */
  getSupportedThemes() {
    return Object.keys(this.vocabLibrary);
  }

  /**
   * 格式化词汇列表为字符串
   * @private
   */
  _formatVocabList(vocabList) {
    return vocabList.map(v => `${v.zh} ${v.en} ${v.phonetic}`).join(', ');
  }

  /**
   * 填充提示词模板
   * @private
   */
  _fillTemplate(theme, title, coreList, itemsList, envList) {
    return `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${coreList}

**2. 常见物品/工具：**
${itemsList}

**3. 环境与装饰：**
${envList}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行中文，第二行英文（英标））。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
  }

  /**
   * 获取默认词汇（当主题不匹配时）
   * @private
   */
  _getDefaultVocab(theme) {
    return {
      core: [
        { zh: "人物", en: "person", phonetic: "/ˈpɜːsn/" },
        { zh: "物品", en: "item", phonetic: "/ˈaɪtəm/" },
        { zh: "工具", en: "tool", phonetic: "/tuːl/" }
      ],
      items: [
        { zh: "物体A", en: "object A", phonetic: "/ˈɒbdʒekt/" },
        { zh: "物体B", en: "object B", phonetic: "/ˈɒbdʒekt/" },
        { zh: "物体C", en: "object C", phonetic: "/ˈɒbdʒekt/" }
      ],
      env: [
        { zh: "背景", en: "background", phonetic: "/ˈbækɡraʊnd/" },
        { zh: "环境", en: "environment", phonetic: "/ɪnˈvaɪrənmənt/" }
      ]
    };
  }
}

// 导出供使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PromptGenerator;
}
