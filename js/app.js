/**
 * 儿童识字小报生成器 - 主应用
 */

class App {
  constructor() {
    this.generator = new PromptGenerator();
    this.apiClient = null;
    this.state = {
      apiKey: localStorage.getItem('nano_banana_api_key') || '',
      isGenerating: false,
      currentTaskId: null
    };

    this.init();
  }

  init() {
    this.bindEvents();
    this.loadApiKey();
    this.populateThemeOptions();
  }

  bindEvents() {
    // API Key 保存
    document.getElementById('saveApiKeyBtn')?.addEventListener('click', () => this.saveApiKey());

    // 生成按钮
    document.getElementById('generateBtn')?.addEventListener('click', () => this.generate());

    // 下载按钮
    document.getElementById('downloadBtn')?.addEventListener('click', () => this.downloadImage());

    // 重新生成
    document.getElementById('regenerateBtn')?.addEventListener('click', () => {
      document.getElementById('resultSection').classList.add('hidden');
      document.getElementById('promptSection').classList.remove('hidden');
    });
  }

  loadApiKey() {
    const apiKeyInput = document.getElementById('apiKeyInput');
    if (apiKeyInput && this.state.apiKey) {
      apiKeyInput.value = this.state.apiKey;
      this.apiClient = new NanoBananaClient(this.state.apiKey);
    }
  }

  saveApiKey() {
    const apiKeyInput = document.getElementById('apiKeyInput');
    const apiKey = apiKeyInput?.value.trim();

    if (!apiKey) {
      this.showError('请输入API Key');
      return;
    }

    this.state.apiKey = apiKey;
    localStorage.setItem('nano_banana_api_key', apiKey);
    this.apiClient = new NanoBananaClient(apiKey);
    this.showSuccess('API Key 已保存');
  }

  populateThemeOptions() {
    const themeSelect = document.getElementById('themeSelect');
    if (!themeSelect) return;

    const themes = this.generator.getSupportedThemes();
    themes.forEach(theme => {
      const option = document.createElement('option');
      option.value = theme;
      option.textContent = theme;
      themeSelect.appendChild(option);
    });
  }

  async generate() {
    // 验证 API Key
    if (!this.state.apiKey) {
      this.showError('请先输入API Key');
      return;
    }

    // 获取输入
    const theme = document.getElementById('themeSelect')?.value;
    const customTheme = document.getElementById('customTheme')?.value.trim();
    const title = document.getElementById('titleInput')?.value.trim();

    const finalTheme = customTheme || theme;

    if (!finalTheme) {
      this.showError('请选择或输入主题/场景');
      return;
    }

    if (!title) {
      this.showError('请输入小报标题');
      return;
    }

    // 生成提示词
    const prompt = this.generator.generatePrompt(finalTheme, title);
    document.getElementById('promptOutput').value = prompt;

    // 禁用生成按钮
    this.setGeneratingState(true);

    try {
      // 创建任务
      this.updateStatus('正在创建生成任务...');
      const taskId = await this.apiClient.createTask(prompt, {
        aspectRatio: '3:4',
        resolution: '2K',
        outputFormat: 'png'
      });

      this.state.currentTaskId = taskId;

      // 轮询等待结果
      this.updateStatus('正在生成图片，请稍候...');
      const imageUrl = await this.apiClient.waitForResult(taskId, {
        interval: 2000,
        timeout: 300000,
        onProgress: (status) => this.onProgress(status)
      });

      // 显示结果
      this.showResult(imageUrl);
      this.showSuccess('生成成功！');

    } catch (error) {
      this.showError('生成失败: ' + error.message);
    } finally {
      this.setGeneratingState(false);
    }
  }

  onProgress(status) {
    const statusMessages = {
      'waiting': '正在生成中...',
      'processing': '正在处理中...'
    };

    const message = statusMessages[status.state] || '正在生成中...';
    this.updateStatus(message);
  }

  showResult(imageUrl) {
    const resultSection = document.getElementById('resultSection');
    const resultImage = document.getElementById('resultImage');
    const promptSection = document.getElementById('promptSection');

    if (resultImage) {
      resultImage.src = imageUrl;
      resultImage.dataset.url = imageUrl;
    }

    if (resultSection) {
      resultSection.classList.remove('hidden');
    }

    if (promptSection) {
      promptSection.classList.add('hidden');
    }

    // 滚动到结果区域
    resultSection?.scrollIntoView({ behavior: 'smooth' });
  }

  async downloadImage() {
    const resultImage = document.getElementById('resultImage');
    const title = document.getElementById('titleInput')?.value.trim() || '识字小报';
    const imageUrl = resultImage?.dataset.url;

    if (!imageUrl) {
      this.showError('没有可下载的图片');
      return;
    }

    try {
      await this.apiClient.downloadImage(imageUrl, `${title}.png`);
      this.showSuccess('下载已开始');
    } catch (error) {
      this.showError('下载失败: ' + error.message);
    }
  }

  setGeneratingState(isGenerating) {
    this.state.isGenerating = isGenerating;

    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
      generateBtn.disabled = isGenerating;
      generateBtn.textContent = isGenerating ? '生成中...' : '生成小报';
    }

    const inputs = document.querySelectorAll('#themeInput, #titleInput, #apiKeyInput');
    inputs.forEach(input => {
      if (input) input.disabled = isGenerating;
    });
  }

  updateStatus(message) {
    const statusElement = document.getElementById('statusMessage');
    if (statusElement) {
      statusElement.textContent = message;
      statusElement.classList.remove('hidden');
    }
  }

  showError(message) {
    const errorElement = document.getElementById('errorMessage');
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.classList.remove('hidden');
      setTimeout(() => {
        errorElement.classList.add('hidden');
      }, 5000);
    }
  }

  showSuccess(message) {
    const successElement = document.getElementById('successMessage');
    if (successElement) {
      successElement.textContent = message;
      successElement.classList.remove('hidden');
      setTimeout(() => {
        successElement.classList.add('hidden');
      }, 3000);
    }
  }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
  new App();
});
