# 邮付管家 - 商户进件H5原型

## 📋 项目说明

这是一个完整的商户进件H5页面原型，使用纯HTML + Tailwind CSS + Vanilla JavaScript实现。所有页面均为独立的HTML文件，可直接在浏览器中打开访问。

## 🎨 设计特点

- **现代专业金融风格**：采用清晰的白色卡片设计，避免过度的玻璃态效果
- **邮政主题色**：主色调为邮政绿 (#00A86B)，搭配渐变效果 (#00A86B → #00D4AA)
- **移动优先**：所有页面针对移动端优化，支持响应式设计
- **流畅动画**：使用200-300ms的过渡动画，提供流畅的用户体验
- **高可访问性**：遵循48×48px最小触摸目标，4.5:1文本对比度

## 📱 页面列表

### 0. index.html - 渠道引导页 ⭐⭐入口页（推荐）
**功能**：
- 展示3个渠道选项卡片：机构渠道、MGM渠道、自主进件
- 每个渠道显示特点和适用场景
- 渠道对比表格
- 流程说明
- 点击后跳转到对应渠道的policy.html

**特色**：
- 🎨 原型演示提示条
- 卡片悬停动画效果
- 渐入动画（渐次延迟）
- 支持键盘快捷键（按1/2/3选择渠道）
- 支持清空数据重新开始（?clear=true）

**访问方式**：
```
index.html              （普通模式）
index.html?clear=true   （清空历史数据重新开始）
```

---

### 1. policy.html - 政策展示页
**功能**：
- 展示进件政策和服务协议
- 标签云选择商户类型标签
- 协议同意确认
- 跳转到类型选择页

**访问方式**：
```
policy.html?source=institution  （机构渠道）
policy.html?source=mgm          （MGM渠道）
policy.html?source=self         （自主渠道）
```

---

### 2. type-select.html - 商户类型选择
**功能**：
- 选择有/无营业执照
- 有照商户选择执照类型（企业/个体/事业单位）
- 选择结算类型（对公/对私/对非法人）
- 自动保存到LocalStorage

**路由逻辑**：
- 无照商户 → 直接跳转到 module-nav.html（机构）或 basic-info.html（MGM/自主）
- 有照商户 → 需完成所有选择后跳转

---

### 3. module-nav.html - 模块导航（仅机构渠道）
**功能**：
- 显示6个填写模块的完成状态
- 圆形进度指示器
- 模块点击跳转到对应页面
- 全部完成后可提交审核

**模块列表**：
1. 📝 基础信息
2. 📸 店面资料
3. 📋 证照信息（有照商户）
4. 💳 结算信息
5. 📞 补充信息
6. 📄 非法人授权（条件显示）

---

### 4. basic-info.html - 基础信息
**功能**：
- 商户简称（显示在支付凭证上）
- 省市级联选择
- 详细地址
- 所属行业选择
- 负责人信息
- 身份证上传 + OCR识别

**OCR模拟**：
- 上传身份证人像面后，自动填充身份证号：420106199001011234

---

### 5. shop-photos.html - 店面资料
**功能**：
- 三张必传照片：门头照、店内环境照、收银台照
- 图片预览
- 示例指引按钮
- 文件大小限制5MB
- 上传完3张后启用"下一步"按钮

**验证规则**：
- 必须上传全部3张照片才能进入下一步

---

### 6. license-info.html - 证照信息（有照商户）
**功能**：
- 营业执照上传 + OCR识别
- 自动识别：统一社会信用代码、企业名称、法人姓名
- 营业期限选择（支持长期有效）
- 法人身份证正反面上传
- 法人手机号

**OCR模拟**：
- 营业执照 → 91420100MA4KU8XX9X、武汉邮付科技有限公司、张三
- 法人身份证 → 420106199001011234

---

### 7. settlement.html - 结算信息
**功能**：
- 显示已选择的结算类型
- 银行卡上传 + OCR识别卡号和开户行
- 开户名自动填充（对公→公司名，对私→法人名）
- 银行预留手机号
- 条件显示：对非法人结算授权书上传区

**OCR模拟**：
- 银行卡 → 6217 0001 8004 1234 567、中国建设银行

**特殊逻辑**：
```javascript
if (结算类型 === '对公') {
    开户名 = 公司名称（锁定不可改）
} else if (结算类型 === '对私') {
    开户名 = 法人姓名（锁定不可改）
} else if (结算类型 === '对非法人') {
    开户名 = 手动输入被授权人姓名
    显示授权书上传区域
}
```

---

### 8. supplement.html - 补充信息
**功能**：
- 客服电话（选填）
- 客服邮箱（选填）
- 备注说明（选填，最多200字）
- 推荐人信息（仅MGM渠道，必填）
- 提交前须知

**渠道差异**：
- **机构渠道**：所有字段选填，"提交审核"按钮
- **MGM渠道**：推荐人编号必填，输入后自动显示推荐人姓名

---

### 9. success.html - 提交成功页
**功能**：
- 动画成功图标（对勾绘制动画）
- 自动生成申请编号：MER + YYYYMMDD + 8位随机数
- 显示预计审核时间：1-3个工作日
- 手机号脱敏显示（138****5678）
- 复制申请编号功能（支持降级方案）
- 下一步操作指引
- 查看进度和返回首页按钮

**特色**：
- 多个元素的渐入动画，依次延迟显示
- 申请编号一键复制（兼容不同浏览器）

---

### 10. index.html - （可选的引导页）→ 已改造为渠道引导页 ✅
现在是推荐的主入口页面，用于模拟不同渠道来源。

---

## 🔄 完整流程图

### 推荐流程（从引导页开始）：
```
index.html (选择渠道：机构/MGM/自主)
    ↓
policy.html (选标签 + 同意协议)
    ↓
type-select.html (选择商户类型)
    ↓
[根据渠道和商户类型，进入不同流程]
```

### 机构渠道流程：
```
index.html → policy.html (选标签 + 同意协议)
    ↓
type-select.html (选择商户类型)
    ↓
module-nav.html (模块导航中心) ← 可以随时回来
    ↓
basic-info.html → shop-photos.html → license-info.html* → settlement.html → supplement.html
    ↓
success.html (提交成功)
```
*license-info.html 仅有照商户需要

### MGM/自主渠道流程：
```
index.html → policy.html
    ↓
type-select.html
    ↓
basic-info.html → shop-photos.html → license-info.html* → settlement.html → supplement.html
    ↓
success.html
```

---

## 💾 数据存储

所有表单数据使用 **LocalStorage** 存储：

### 存储键名：
- `merchant_form_data` - 主表单数据对象
- `merchant_type` - 商户类型：licensed / unlicensed
- `license_type` - 执照类型：enterprise / individual / government
- `settlement_type` - 结算类型：public / private / nonlegal
- `merchant_source` - 来源渠道：institution / mgm / self

### 数据示例：
```javascript
{
    // 基础信息
    "merchantName": "武汉邮付科技",
    "province": "湖北省",
    "city": "武汉市",
    "detailAddress": "洪山区光谷大道...",
    "industry": "餐饮",
    "contactName": "张三",
    "contactPhone": "13812345678",
    "idCardNo": "420106199001011234",
    "idCardFront": "data:image/jpeg;base64...",
    "idCardBack": "data:image/jpeg;base64...",

    // 店面资料
    "doorPhoto": "data:image/jpeg;base64...",
    "insidePhoto": "data:image/jpeg;base64...",
    "cashierPhoto": "data:image/jpeg;base64...",

    // 证照信息
    "licensePhoto": "data:image/jpeg;base64...",
    "creditCode": "91420100MA4KU8XX9X",
    "companyName": "武汉邮付科技有限公司",
    "legalName": "张三",
    "validFrom": "2020-01-15",
    "validTo": "长期",
    "legalIdCardFront": "data:image/jpeg;base64...",
    "legalIdCardBack": "data:image/jpeg;base64...",
    "legalIdCardNo": "420106199001011234",
    "legalPhone": "13812345678",

    // 结算信息
    "bankCardPhoto": "data:image/jpeg;base64...",
    "bankAccount": "6217 0001 8004 1234 567",
    "bankName": "中国建设银行",
    "bankPhone": "13812345678",

    // 补充信息
    "servicePhone": "027-12345678",
    "serviceEmail": "service@example.com",
    "remarks": "营业时间：9:00-22:00",
    "referrerCode": "REF12345",  // MGM渠道
    "referrerName": "张三（推荐人示例）",

    // 提交信息
    "applicationNo": "MER20260120123456",
    "submitTime": "2026-01-20T10:30:00.000Z",
    "status": "pending"
}
```

---

## 🎯 核心功能

### 1. OCR模拟
所有证件上传后，使用 `setTimeout` 模拟1秒延迟，然后自动填充识别结果：

```javascript
setTimeout(() => {
    document.getElementById('idCardNo').value = '420106199001011234';
    alert('身份证识别成功！');
}, 1000);
```

### 2. 表单验证
使用HTML5原生验证 + 自定义JavaScript验证：

```javascript
const form = document.getElementById('basic-form');
if (!form.checkValidity()) {
    form.reportValidity();  // 显示浏览器原生错误提示
    return;
}
```

### 3. 草稿保存
每个表单页面都有"保存草稿"按钮：

```javascript
function saveDraft() {
    const formData = JSON.parse(localStorage.getItem('merchant_form_data') || '{}');
    formData.merchantName = document.getElementById('merchantName').value;
    // ... 保存其他字段
    localStorage.setItem('merchant_form_data', JSON.stringify(formData));
    alert('草稿已保存');
}
```

### 4. 条件路由
根据商户类型和渠道来源，动态决定下一步跳转：

```javascript
function nextStep() {
    const source = new URLSearchParams(window.location.search).get('source') || 'institution';
    const merchantType = localStorage.getItem('merchant_type');

    if (source === 'institution') {
        if (merchantType === 'licensed') {
            window.location.href = `license-info.html?source=${source}`;
        } else {
            window.location.href = `settlement.html?source=${source}`;
        }
    } else {
        window.location.href = `settlement.html?source=${source}`;
    }
}
```

### 5. 进度追踪
module-nav.html 动态计算各模块完成状态：

```javascript
function updateModuleStatus() {
    const formData = JSON.parse(localStorage.getItem('merchant_form_data') || '{}');
    let completedCount = 0;

    // 检查基础信息
    if (formData.merchantName && formData.contactPhone && formData.province) {
        completedCount++;
    }

    // 更新圆形进度条
    const progress = (completedCount / 6) * 283;  // SVG circle circumference
    document.getElementById('progress-circle').style.strokeDashoffset = 283 - progress;

    // 启用/禁用提交按钮
    document.getElementById('submit-btn').disabled = completedCount < 5;
}
```

---

## 🚀 使用方法

### 方式1：直接双击打开（推荐）⭐
```
1. 双击 index.html （渠道引导页）
2. 选择渠道：机构/MGM/自主
3. 按照流程填写即可
```

**或者直接从policy.html开始**：
```
双击 policy.html，手动添加URL参数：
policy.html?source=institution  # 机构渠道
```

### 方式2：本地Web服务器
```bash
# 使用Python
python -m http.server 8000

# 或使用Node.js
npx http-server

# 然后访问
http://localhost:8000/index.html
# 或
http://localhost:8000/policy.html?source=institution
```

### 方式3：VS Code Live Server
```
1. 安装 Live Server 扩展
2. 右键 index.html → "Open with Live Server"
```

---

## 🌐 URL参数说明

所有页面支持 `source` 参数来区分渠道：

| 参数 | 值 | 说明 |
|------|-----|------|
| source | institution | 机构渠道（默认），显示模块导航 |
| source | mgm | MGM渠道，线性流程 + 推荐人信息 |
| source | self | 自主渠道，线性流程 |

**示例**：
```
policy.html?source=mgm
type-select.html?source=institution
basic-info.html?source=self&from=nav
```

特殊参数 `from=nav` 表示从模块导航页跳转过来，返回时会回到导航页。

---

## 📏 设计规范

### 颜色
```css
--primary-500: #00A86B  /* 邮政绿 */
--primary-600: #008856
--primary-700: #006641

--gradient-bg: linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 50%, #E6F7F0 100%)
--gradient-btn: linear-gradient(135deg, #00A86B 0%, #00D4AA 100%)

--text-primary: #0F172A   /* slate-900 */
--text-secondary: #475569 /* slate-600 */
--text-muted: #64748B     /* slate-500 */
```

### 字体
```css
font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;

/* 标题 */
font-size: 20px (text-xl)
font-weight: 700 (font-bold)

/* 正文 */
font-size: 14px (text-sm)
line-height: 1.5

/* 小字 */
font-size: 12px (text-xs)
```

### 间距
```css
/* 卡片内边距 */
padding: 20px (p-5)

/* 表单字段间距 */
gap: 16px (space-y-4)

/* 最小触摸目标 */
min-height: 48px
min-width: 48px
```

### 圆角
```css
--radius-button: 8px (rounded-lg)
--radius-card: 12px (rounded-xl)
--radius-large: 16px (rounded-2xl)
```

### 阴影
```css
/* 卡片阴影 */
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)

/* 按钮悬停阴影 */
box-shadow: 0 8px 20px rgba(0, 168, 107, 0.3)

/* 底部固定栏阴影 */
box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1)
```

### 动画
```css
/* 过渡时长 */
transition: all 0.2s ease

/* 页面进入动画 */
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

/* 按钮交互 */
hover: translateY(-2px)
active: scale(0.98)
```

---

## ✅ 可访问性

- ✅ 最小48×48px触摸目标
- ✅ 4.5:1文本对比度
- ✅ 表单label正确关联
- ✅ 输入框focus状态明显（绿色光晕）
- ✅ 错误提示清晰（红色边框 + 文字说明）
- ✅ 所有交互元素支持键盘访问

---

## 🐛 已知限制

1. **OCR功能**：仅为演示，使用setTimeout模拟，返回固定结果
2. **文件上传**：使用FileReader读取为base64存储在LocalStorage，生产环境应上传到服务器
3. **表单提交**：点击"提交审核"后仅跳转到成功页，无实际API调用
4. **进度查询**：success.html中的"查看进度"按钮仅显示alert提示
5. **推荐人验证**：MGM渠道的推荐人编号验证仅为模拟
6. **数据持久化**：依赖LocalStorage，清除浏览器数据会丢失

---

## 📦 文件清单

```
prototype/
├── README.md                  # 本文档
├── index.html                 # ⭐⭐渠道引导页（推荐入口）
├── policy.html               # 政策展示页
├── type-select.html          # 商户类型选择
├── module-nav.html           # 模块导航（机构渠道）
├── basic-info.html           # 基础信息
├── shop-photos.html          # 店面资料
├── license-info.html         # 证照信息
├── settlement.html           # 结算信息
├── supplement.html           # 补充信息
└── success.html              # 提交成功
```

**总计**：11个文件（10个HTML页面 + 1个README），每个HTML都是完全独立的，包含所有CSS和JavaScript代码。

---

## 🎨 截图示例

### 流程示意
0. **渠道引导** → 选择进件渠道（机构/MGM/自主）
1. **政策展示** → 选择标签，同意协议
2. **类型选择** → 选择有/无照，执照类型，结算类型
3. **模块导航**（机构）→ 看到6个模块的完成进度
4. **表单填写** → 逐步填写信息，支持草稿保存
5. **提交成功** → 获得申请编号，等待审核

---

## 💡 技术亮点

1. **纯前端实现**：无需后端，所有逻辑在浏览器中完成
2. **渠道引导页**：美观的卡片式设计，清晰展示三种渠道的区别
3. **状态持久化**：使用LocalStorage实现跨页面数据共享
4. **智能路由**：根据商户类型和渠道自动调整流程
5. **OCR模拟**：提前演示证件识别功能的用户体验
6. **渐进增强**：核心功能在所有现代浏览器中可用
7. **Tailwind CDN**：无需构建步骤，直接使用工具类
8. **响应式设计**：自适应手机、平板、桌面端
9. **优雅降级**：复制功能支持不同浏览器API
10. **键盘快捷键**：引导页支持按1/2/3快速选择渠道

---

## 📞 技术支持

如有问题，请联系开发团队或参考以下文档：
- Tailwind CSS: https://tailwindcss.com/docs
- LocalStorage API: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- FileReader API: https://developer.mozilla.org/en-US/docs/Web/API/FileReader

---

**版本**：v1.0
**创建时间**：2026-01-20
**技术栈**：HTML5 + Tailwind CSS 3.x + Vanilla JavaScript
**兼容性**：Chrome 90+, Safari 14+, Firefox 88+, Edge 90+
