/**
 * Nano Banana Pro API Client
 * 封装图片生成API的调用
 */

class NanoBananaClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.kie.ai/api/v1/jobs';
  }

  /**
   * 创建生成任务
   * @param {string} prompt - 图片生成提示词
   * @param {Object} options - 可选参数
   * @returns {Promise<string>} taskId
   */
  async createTask(prompt, options = {}) {
    const {
      aspectRatio = '3:4',  // 竖版A4比例
      resolution = '2K',
      outputFormat = 'png',
      imageInput = []
    } = options;

    const requestBody = {
      model: 'nano-banana-pro',
      input: {
        prompt: prompt,
        image_input: imageInput,
        aspect_ratio: aspectRatio,
        resolution: resolution,
        output_format: outputFormat
      }
    };

    try {
      const response = await fetch(`${this.baseUrl}/createTask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(requestBody)
      });

      const result = await response.json();

      if (result.code === 200) {
        return result.data.taskId;
      } else {
        throw new Error(result.msg || '创建任务失败');
      }
    } catch (error) {
      if (error.name === 'SyntaxError') {
        throw new Error('网络请求失败，请检查网络连接');
      }
      throw error;
    }
  }

  /**
   * 查询任务状态
   * @param {string} taskId - 任务ID
   * @returns {Promise<Object>} 任务状态信息
   */
  async getTaskStatus(taskId) {
    try {
      const response = await fetch(`${this.baseUrl}/recordInfo?taskId=${taskId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      });

      const result = await response.json();

      if (result.code === 200) {
        return {
          state: result.data.state,           // waiting, success, fail
          resultJson: result.data.resultJson, // JSON字符串
          failCode: result.data.failCode,
          failMsg: result.data.failMsg,
          createTime: result.data.createTime,
          completeTime: result.data.completeTime
        };
      } else {
        throw new Error(result.msg || '查询任务状态失败');
      }
    } catch (error) {
      if (error.name === 'SyntaxError') {
        throw new Error('网络请求失败，请检查网络连接');
      }
      throw error;
    }
  }

  /**
   * 轮询等待任务完成
   * @param {string} taskId - 任务ID
   * @param {Object} options - 可选参数
   * @param {number} options.interval - 轮询间隔(毫秒)，默认2000
   * @param {number} options.timeout - 超时时间(毫秒)，默认300000(5分钟)
   * @param {Function} options.onProgress - 进度回调函数
   * @returns {Promise<string>} 图片URL
   */
  async waitForResult(taskId, options = {}) {
    const {
      interval = 2000,
      timeout = 300000,
      onProgress = null
    } = options;

    const startTime = Date.now();

    return new Promise((resolve, reject) => {
      const poll = async () => {
        // 检查超时
        if (Date.now() - startTime > timeout) {
          reject(new Error('任务超时，请稍后重试'));
          return;
        }

        try {
          const status = await this.getTaskStatus(taskId);

          if (onProgress) {
            onProgress(status);
          }

          if (status.state === 'success') {
            const resultObj = JSON.parse(status.resultJson);
            const imageUrl = resultObj.resultUrls?.[0];
            if (imageUrl) {
              resolve(imageUrl);
            } else {
              reject(new Error('未能获取生成的图片'));
            }
          } else if (status.state === 'fail') {
            reject(new Error(status.failMsg || '生成失败'));
          } else {
            // 继续轮询
            setTimeout(poll, interval);
          }
        } catch (error) {
          reject(error);
        }
      };

      poll();
    });
  }

  /**
   * 下载图片
   * @param {string} imageUrl - 图片URL
   * @param {string} filename - 保存的文件名
   */
  async downloadImage(imageUrl, filename = '识字小报.png') {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      throw new Error('下载图片失败: ' + error.message);
    }
  }
}

// 导出供使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = NanoBananaClient;
}
