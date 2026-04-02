class StampGenerator {
    constructor() {
        this.canvas = document.getElementById('stampCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.config = {
            text: '软件部',
            shape: 'circle',
            color: '#E53333',
            fontSize: 20,
            spacing: 5,
            padding: 10,
            rotation: 0,
            layout: 'horizontal'
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.render();
    }
    
    bindEvents() {
        // 文字输入
        document.getElementById('text').addEventListener('input', (e) => {
            this.config.text = e.target.value;
            this.render();
        });
        
        // 形状选择
        document.querySelectorAll('.shape-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.config.shape = btn.dataset.shape;
                this.render();
            });
        });
        
        // 颜色选择
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.config.color = btn.dataset.color;
                this.render();
            });
        });
        
        // 排版方式
        document.querySelectorAll('.layout-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.layout-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.config.layout = btn.dataset.layout;
                this.render();
            });
        });
        
        // 滑块控制
        const sliders = [
            { id: 'fontSize', key: 'fontSize', display: 'fontSizeValue' },
            { id: 'spacing', key: 'spacing', display: 'spacingValue' },
            { id: 'padding', key: 'padding', display: 'paddingValue' },
            { id: 'rotation', key: 'rotation', display: 'rotationValue' }
        ];
        
        sliders.forEach(({ id, key, display }) => {
            const slider = document.getElementById(id);
            slider.addEventListener('input', (e) => {
                this.config[key] = parseInt(e.target.value);
                document.getElementById(display).textContent = e.target.value;
                this.render();
            });
        });
        
        // 按钮事件
        document.getElementById('generateBtn').addEventListener('click', () => this.render());
        document.getElementById('centerBtn').addEventListener('click', () => this.centerText());
        document.getElementById('downloadBtn').addEventListener('click', () => this.download());
    }
    
    render() {
        const { text, shape, color, fontSize, spacing, padding, rotation } = this.config;
        
        // 清空画布
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = Math.min(centerX, centerY) - padding - 10;
        
        // 绘制印章边框
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 4;
        
        if (shape === 'circle') {
            this.ctx.beginPath();
            this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            this.ctx.stroke();
            
            // 内圈
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(centerX, centerY, radius - 8, 0, Math.PI * 2);
            this.ctx.stroke();
        } else if (shape === 'square') {
            const size = radius * 1.6;
            this.ctx.strokeRect(centerX - size/2, centerY - size/2, size, size);
            
            // 内圈
            this.ctx.lineWidth = 2;
            const innerSize = size - 16;
            this.ctx.strokeRect(centerX - innerSize/2, centerY - innerSize/2, innerSize, innerSize);
        } else if (shape === 'ellipse') {
            this.ctx.beginPath();
            this.ctx.ellipse(centerX, centerY, radius * 1.5, radius, 0, 0, Math.PI * 2);
            this.ctx.stroke();
            
            // 内圈
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.ellipse(centerX, centerY, radius * 1.5 - 8, radius - 8, 0, 0, Math.PI * 2);
            this.ctx.stroke();
        }
        
        // 绘制文字
        if (text.trim()) {
            this.ctx.save();
            this.ctx.translate(centerX, centerY);
            this.ctx.rotate(rotation * Math.PI / 180);
            this.ctx.translate(-centerX, -centerY);
            
            this.ctx.fillStyle = color;
            this.ctx.font = `bold ${fontSize * 2}px SimHei, "Microsoft YaHei", sans-serif`;
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            
            if (this.config.layout === 'vertical') {
                this.drawVerticalText(text, centerX, centerY, fontSize * 2, spacing * 2);
            } else {
                this.ctx.fillText(text, centerX, centerY);
            }
            
            this.ctx.restore();
        }
    }
    
    drawVerticalText(text, x, y, fontSize, spacing) {
        const chars = text.split('');
        const totalHeight = (chars.length - 1) * (fontSize + spacing);
        let currentY = y - totalHeight / 2;
        
        chars.forEach(char => {
            this.ctx.fillText(char, x, currentY + fontSize / 2);
            currentY += fontSize + spacing;
        });
    }
    
    centerText() {
        this.config.padding = 10;
        this.config.fontSize = 20;
        this.config.spacing = 5;
        this.config.rotation = 0;
        
        document.getElementById('fontSize').value = 20;
        document.getElementById('spacing').value = 5;
        document.getElementById('padding').value = 10;
        document.getElementById('rotation').value = 0;
        
        document.getElementById('fontSizeValue').textContent = '20';
        document.getElementById('spacingValue').textContent = '5';
        document.getElementById('paddingValue').textContent = '10';
        document.getElementById('rotationValue').textContent = '0';
        
        this.render();
    }
    
    download() {
        const link = document.createElement('a');
        link.download = `印章_${this.config.text || '未命名'}_${Date.now()}.png`;
        link.href = this.canvas.toDataURL('image/png');
        link.click();
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    new StampGenerator();
});
