// 邮付管家 H5 原型 - 通用组件库
// 包含：状态栏、导航栏、Toast提示、模态弹窗

// ==================== 手机状态栏 ====================
function createStatusBar() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    const statusBarHTML = `
        <div class="status-bar">
            <div class="status-left">
                <span class="status-time">${hours}:${minutes}</span>
            </div>
            <div class="status-right">
                <svg class="status-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
                </svg>
                <svg class="status-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4zM13 18h-2v-2h2v2zm0-4h-2V9h2v5z"/>
                </svg>
                <div class="status-battery">
                    <div class="battery-level"></div>
                    <div class="battery-tip"></div>
                </div>
            </div>
        </div>
    `;

    return statusBarHTML;
}

// ==================== 微信小程序导航栏 ====================
function createNavBar(title, options = {}) {
    const {
        showBack = true,
        showMenu = true,
        onBack = null,
        backgroundColor = '#ffffff'
    } = options;

    const navBarHTML = `
        <div class="nav-bar" style="background-color: ${backgroundColor}">
            <div class="nav-left">
                ${showBack ? `
                    <button class="nav-back-btn" onclick="${onBack ? onBack : 'history.back()'}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                        </svg>
                    </button>
                ` : ''}
            </div>
            <div class="nav-center">
                <h1 class="nav-title">${title}</h1>
            </div>
            <div class="nav-right">
                ${showMenu ? `
                    <button class="nav-menu-btn" onclick="showNavMenu()">
                        <span class="nav-dot"></span>
                        <span class="nav-dot"></span>
                        <span class="nav-dot"></span>
                    </button>
                ` : ''}
            </div>
        </div>
    `;

    return navBarHTML;
}

// 导航栏菜单
function showNavMenu() {
    showToast('更多功能开发中', 'info');
}

// ==================== Toast 提示组件 ====================
let toastTimeout = null;

function showToast(message, type = 'success', duration = 2000) {
    // 移除已存在的toast
    const existingToast = document.querySelector('.custom-toast');
    if (existingToast) {
        existingToast.remove();
    }

    clearTimeout(toastTimeout);

    const icons = {
        success: `<svg class="toast-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
        </svg>`,
        error: `<svg class="toast-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
        </svg>`,
        info: `<svg class="toast-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
        </svg>`,
        warning: `<svg class="toast-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
        </svg>`
    };

    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type}`;
    toast.innerHTML = `
        ${icons[type] || icons.info}
        <span class="toast-message">${message}</span>
    `;

    document.body.appendChild(toast);

    // 触发动画
    setTimeout(() => toast.classList.add('show'), 10);

    // 自动隐藏
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ==================== 模态弹窗组件 ====================
function showModal(options = {}) {
    const {
        title = '提示',
        content = '',
        confirmText = '确定',
        cancelText = '取消',
        showCancel = true,
        onConfirm = null,
        onCancel = null
    } = options;

    // 移除已存在的modal
    const existingModal = document.querySelector('.custom-modal');
    if (existingModal) {
        existingModal.remove();
    }

    const modal = document.createElement('div');
    modal.className = 'custom-modal';
    modal.innerHTML = `
        <div class="modal-mask"></div>
        <div class="modal-dialog">
            <div class="modal-header">
                <h3 class="modal-title">${title}</h3>
            </div>
            <div class="modal-body">
                <p class="modal-content">${content}</p>
            </div>
            <div class="modal-footer">
                ${showCancel ? `
                    <button class="modal-btn modal-cancel" onclick="closeModal(${onCancel ? `(${onCancel})()` : ''})">
                        ${cancelText}
                    </button>
                ` : ''}
                <button class="modal-btn modal-confirm" onclick="closeModal(${onConfirm ? `(${onConfirm})()` : ''})">
                    ${confirmText}
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);

    return modal;
}

function closeModal(callback) {
    const modal = document.querySelector('.custom-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
            if (typeof callback === 'function') {
                callback();
            }
        }, 300);
    }
}

// ==================== 页面初始化 ====================
function initPage(title, options = {}) {
    const pageWrapper = document.querySelector('.page-wrapper');
    if (!pageWrapper) {
        console.warn('未找到 .page-wrapper 元素');
        return;
    }

    // 插入状态栏和导航栏
    const header = document.createElement('div');
    header.className = 'page-header';
    header.innerHTML = createStatusBar() + createNavBar(title, options);

    pageWrapper.insertBefore(header, pageWrapper.firstChild);

    // 更新时间（每分钟）
    setInterval(() => {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const timeEl = document.querySelector('.status-time');
        if (timeEl) {
            timeEl.textContent = `${hours}:${minutes}`;
        }
    }, 60000);
}

// ==================== 工具函数 ====================

// 安全的返回上一页（不提示保存）
function safeGoBack() {
    window.history.back();
}

// 保存草稿
function saveDraft() {
    showToast('草稿已保存', 'success');
}
