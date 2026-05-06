document.addEventListener('DOMContentLoaded', function () {
    // DOM 元素获取
    const roomSelect = document.getElementById('room-select');
    const seatSelect = document.getElementById('seat-select');
    const generateBtn = document.getElementById('generate-btn');
    const qrcodeContainer = document.getElementById('qrcode-container');
    const qrcodeDiv = document.getElementById('qrcode');
    const qrcodeText = document.getElementById('qrcode-text');
    const downloadBtn = document.getElementById('download-btn');
    const historyList = document.getElementById('history-list');
    const clearHistoryBtn = document.getElementById('clear-history-btn');
    const welcomeModal = document.getElementById('welcome-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const qrModal = document.getElementById('qr-modal');
    const qrModalContent = document.getElementById('qr-modal-content');
    const confirmClearModal = document.getElementById('confirm-clear-modal');
    const confirmClearBtn = document.getElementById('confirm-clear-btn');
    const cancelClearBtn = document.getElementById('cancel-clear-btn');
    const footer = document.getElementById('footer');

    // 座位数据
    const seatData = {
        '1': { prefix: '1', count: 172 },
        '2': { prefix: '2', count: 288 },
        '3': { prefix: '3', count: 48 },
        '4': { prefix: '4', count: 48 },
        '5': { prefix: '5', count: 202 },
        'Y': { prefix: 'Y', count: 100 }
    };

    let qrcodeInstance = null; // 用于存储 QRCode 实例
    let history = JSON.parse(localStorage.getItem('qrHistory')) || [];

    // --- 初始化 ---

    // 检查是否首次访问，以显示欢迎弹窗
    if (!localStorage.getItem('hasVisited')) {
        welcomeModal.classList.remove('hidden');
    } else {
        welcomeModal.classList.add('hidden');
    }
    
    // 初始化时加载历史记录
    renderHistory();

    // 初始化座位选择器样式
    updateSeatSelectColor();

    // --- 事件监听 ---

    // 关闭欢迎弹窗
    closeModalBtn.addEventListener('click', () => {
        welcomeModal.classList.replace('animate__fadeIn', 'animate__fadeOut');
        welcomeModal.addEventListener('animationend', () => {
            welcomeModal.classList.add('hidden');
        }, { once: true });
        localStorage.setItem('hasVisited', 'true');
    });

    // 点击二维码容器放大
    qrcodeDiv.addEventListener('click', () => {
        const canvas = qrcodeDiv.querySelector('canvas');
        if (canvas) {
            qrModalContent.src = canvas.toDataURL('image/png');
            qrModal.classList.remove('hidden');
            qrModal.classList.add('flex');
        }
    });

    // 点击模态框本身或内容关闭
    qrModal.addEventListener('click', () => {
        qrModal.classList.replace('animate__fadeIn', 'animate__fadeOut');
        qrModal.addEventListener('animationend', () => {
            qrModal.classList.add('hidden');
            qrModal.classList.remove('flex', 'animate__fadeOut');
            qrModal.classList.add('animate__fadeIn'); // 为下次打开重置动画
        }, { once: true });
    });

    // 当自习室选择变化时
    roomSelect.addEventListener('change', () => {
        const selectedRoom = roomSelect.value;
        seatSelect.innerHTML = '<option value="" disabled selected>正在加载座位...</option>';
        seatSelect.disabled = true;
        generateBtn.disabled = true;
        updateSeatSelectColor(); // 更新颜色

        if (selectedRoom && seatData[selectedRoom]) {
            const { count } = seatData[selectedRoom];
            let options = '<option value="" disabled selected>请选择座位号...</option>';
            for (let i = 1; i <= count; i++) {
                // 格式化座位号，例如 1 -> 001
                const seatNumber = String(i).padStart(3, '0');
                options += `<option value="${seatNumber}">${seatNumber}</option>`;
            }
            seatSelect.innerHTML = options;
            seatSelect.disabled = false;
        }
    });
    
    // 当座位号选择变化时
    seatSelect.addEventListener('change', () => {
        updateSeatSelectColor(); // 更新颜色
        if (roomSelect.value && seatSelect.value) {
            generateBtn.disabled = false;
        } else {
            generateBtn.disabled = true;
        }
    });

    // 点击生成二维码按钮
    generateBtn.addEventListener('click', generateQRCode);

    // 点击下载按钮
    downloadBtn.addEventListener('click', () => {
        const qrCodeValue = qrcodeText.innerText;
        const canvas = qrcodeDiv.querySelector('canvas');
        if (canvas) {
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = `${qrCodeValue}.png`;
            link.href = dataUrl;
            link.click();
        }
    });
    
    // 点击清空历史记录按钮，显示确认模态框
    clearHistoryBtn.addEventListener('click', () => {
        confirmClearModal.classList.remove('hidden');
        confirmClearModal.classList.add('flex');
    });

    // 确认清空
    confirmClearBtn.addEventListener('click', () => {
        history = [];
        saveHistory();
        renderHistory();
        closeConfirmModal();
    });

    // 取消清空
    cancelClearBtn.addEventListener('click', () => {
        closeConfirmModal();
    });

    // --- 函数定义 ---

    // 关闭确认模态框
    function closeConfirmModal() {
        confirmClearModal.classList.replace('animate__fadeIn', 'animate__fadeOut');
        confirmClearModal.addEventListener('animationend', () => {
            confirmClearModal.classList.add('hidden');
            confirmClearModal.classList.remove('flex', 'animate__fadeOut');
            confirmClearModal.classList.add('animate__fadeIn'); // 为下次打开重置动画
        }, { once: true });
    }

    // 更新座位选择器颜色
    function updateSeatSelectColor() {
        if (seatSelect.value) {
            seatSelect.classList.remove('seat-unselected');
            seatSelect.classList.add('seat-selected');
        } else {
            seatSelect.classList.remove('seat-selected');
            seatSelect.classList.add('seat-unselected');
        }
    }

    // 生成二维码
    function generateQRCode() {
        const roomPrefix = seatData[roomSelect.value].prefix;
        const seatNumber = seatSelect.value;
        
        if (!roomPrefix || !seatNumber) {
            alert('请先选择自习室和座位号！');
            return;
        }

        const qrCodeValue = `${roomPrefix}-${seatNumber}`;
        qrcodeText.textContent = qrCodeValue;

        // 清空旧的二维码
        qrcodeDiv.innerHTML = '';
        
        // 创建新的二维码
        qrcodeInstance = new QRCode(qrcodeDiv, {
            text: qrCodeValue,
            width: 240,
            height: 240,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

        // 显示二维码区域并添加动画
        qrcodeContainer.classList.remove('hidden', 'animate__fadeOutDown');
        qrcodeContainer.classList.add('animate__fadeInUp');

        // 显示页脚
        footer.classList.remove('hidden');

        // 添加到历史记录
        addToHistory(qrCodeValue);
    }

    // 添加到历史记录
    function addToHistory(value) {
        // 避免重复添加
        history = history.filter(item => item !== value);
        // 添加到最前面
        history.unshift(value);
        // 最多保留 10 条记录
        if (history.length > 10) {
            history.pop();
        }
        saveHistory();
        renderHistory();
    }
    
    // 保存历史记录到 LocalStorage
    function saveHistory() {
        localStorage.setItem('qrHistory', JSON.stringify(history));
    }

    // 渲染历史记录列表
    function renderHistory() {
        historyList.innerHTML = '';
        if (history.length === 0) {
            historyList.innerHTML = '<p class="text-gray-400 text-center">还没有生成记录哦~</p>';
            clearHistoryBtn.classList.add('hidden');
            footer.classList.add('hidden'); // 清空历史记录时隐藏页脚
        } else {
            history.forEach(item => {
                const li = document.createElement('div');
                li.className = 'history-item p-2 rounded-lg bg-gray-50';
                li.innerHTML = `
                    <span class="font-medium text-gray-700">${item}</span>
                    <i class="fas fa-redo-alt text-purple-400"></i>
                `;
                li.addEventListener('click', () => {
                    const [prefix, num] = item.split('-');
                    const roomKey = Object.keys(seatData).find(key => seatData[key].prefix === prefix);
                    if (roomKey) {
                        roomSelect.value = roomKey;
                        // 触发 change 事件来加载座位
                        roomSelect.dispatchEvent(new Event('change'));
                        // 等待座位加载完成再选择
                        setTimeout(() => {
                            seatSelect.value = num;
                            seatSelect.dispatchEvent(new Event('change'));
                            generateQRCode();
                            // 滚动到页面顶部
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }, 100);
                    }
                });
                historyList.appendChild(li);
            });
            clearHistoryBtn.classList.remove('hidden');
        }
    }
});