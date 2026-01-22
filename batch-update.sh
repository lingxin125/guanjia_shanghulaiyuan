#!/bin/bash
# 批量更新HTML文件应用微信小程序组件

FILES=(
  "module-nav.html"
  "basic-info.html"
  "shop-photos.html"
  "license-info.html"
  "settlement.html"
  "supplement.html"
  "success.html"
)

BASE_DIR="E:/working/2.邮付管家相关方案/商户进件来源拓展优化/prototype"

for file in "${FILES[@]}"; do
  filepath="$BASE_DIR/$file"
  echo "处理 $file ..."

  # 1. 在</head>之前添加common.css引用（如果还没有）
  if ! grep -q "common.css" "$filepath"; then
    sed -i 's|</head>|    <link rel="stylesheet" href="common.css">\n</head>|' "$filepath"
  fi

  # 2. 替换gradient-bg为page-wrapper
  sed -i 's/class="gradient-bg/class="page-wrapper/g' "$filepath"

  # 3. 在</body>之前添加common.js引用（如果还没有）
  if ! grep -q "common.js" "$filepath"; then
    sed -i 's|</body>|    <script src="common.js"></script>\n</body>|' "$filepath"
  fi

  echo "$file 处理完成"
done

echo "所有文件处理完成！"
