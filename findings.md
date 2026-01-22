# Emoji使用情况调查

## 扫描时间
2026-01-20

## 扫描方法
使用Grep工具搜索emoji字符模式

## 发现总结

### Emoji使用统计
- **总计待扫描**：10个HTML文件
- **已扫描**：0个
- **发现emoji**：待统计

## 各页面详细记录

### 1. index.html - 渠道引导页
**扫描状态**：待扫描

**预期emoji位置**：
- 🎨 原型演示提示
- 🏢 机构渠道标题
- 👥 MGM渠道标题
- 🚀 自主进件标题

---

### 2. policy.html - 政策展示页
**扫描状态**：待扫描

---

### 3. type-select.html - 类型选择页
**扫描状态**：待扫描

**预期emoji位置**：
- 📄 有营业执照标题
- 👤 无营业执照标题
- ⚠️ 风险提示

---

### 4. module-nav.html - 模块导航页
**扫描状态**：待扫描

**预期emoji位置**：
- 📝 基础信息
- 📸 店面资料
- 📋 证照信息
- 💳 结算信息
- 📞 补充信息
- 📄 非法人授权

---

### 5. basic-info.html - 基础信息页
**扫描状态**：待扫描

**预期emoji位置**：
- 💡 支持OCR提示

---

### 6. shop-photos.html - 店面资料页
**扫描状态**：待扫描

---

### 7. license-info.html - 证照信息页
**扫描状态**：待扫描

**预期emoji位置**：
- 💡 支持OCR提示

---

### 8. settlement.html - 结算信息页
**扫描状态**：待扫描

**预期emoji位置**：
- ⚠️ 风险提示
- ✓ 标记

---

### 9. supplement.html - 补充信息页
**扫描状态**：待扫描

**预期emoji位置**：
- 💡 温馨提示
- 📄 推荐人信息图标
- ⚠️ 提交前确认

---

### 10. success.html - 提交成功页
**扫描状态**：待扫描

---

## 图标替换方案

### 设计原则
1. **统一容器**：所有图标使用48×48px或56×56px圆角容器
2. **颜色系统**：根据功能模块使用对应主题色背景
3. **图标尺寸**：容器内SVG图标为24×24px (w-6 h-6)
4. **圆角规格**：容器使用12px圆角 (rounded-xl)

### 标准图标容器代码
```html
<!-- 基础容器模板 -->
<div class="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
    <svg class="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <!-- Heroicon路径 -->
    </svg>
</div>
```

## Heroicons图标清单

### 常用图标SVG代码

#### 机构/建筑 (Building)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
</svg>
```

#### 用户组 (User Group)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
</svg>
```

#### 用户 (User)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
</svg>
```

#### 文档/表单 (Document Text)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
</svg>
```

#### 照片/相机 (Camera)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
</svg>
```

#### 图片 (Photo)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
</svg>
```

#### 剪贴板/证照 (Clipboard Document List)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
</svg>
```

#### 信用卡/银行卡 (Credit Card)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
</svg>
```

#### 信封/邮件 (Envelope)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
</svg>
```

#### 电话 (Phone)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
</svg>
```

#### 灯泡/提示 (Light Bulb)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
</svg>
```

#### 信息/提示 (Information Circle)
```html
<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
</svg>
```

#### 感叹号三角/警告 (Exclamation Triangle)
```html
<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
    <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
</svg>
```

#### 勾选/成功 (Check Circle)
```html
<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
</svg>
```

#### 火箭/快速 (Rocket Launch) - 需要使用Outline版本或替代
```html
<!-- 使用Sparkles替代 -->
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
</svg>
```

#### 画笔/设计 (Paint Brush)
```html
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
</svg>
```

## 下一步行动
1. 使用Grep扫描每个文件中的emoji
2. 记录具体位置和上下文
3. 为每个emoji选择对应的Heroicon
4. 开始逐页替换优化
