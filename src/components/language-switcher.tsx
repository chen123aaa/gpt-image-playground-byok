'use client';

import { Button } from '@/components/ui/button';
import * as React from 'react';

type Language = 'zh' | 'en';

const TEXT_ZH: Record<string, string> = {
    'GPT Image Playground': 'GPT 图片生成工作台',
    'Generate Image': '生成图片',
    'Create a new image from a text prompt.': '根据文字提示词创建新图片。',
    'Edit Image': '编辑图片',
    'Modify an existing image with a text prompt.': '使用文字提示词修改已有图片。',
    'Modify existing images using a prompt and optional mask.': '使用提示词和可选蒙版编辑已有图片。',
    Generate: '生成',
    Generating: '生成中',
    'Generating...': '生成中...',
    Edit: '编辑',
    Editing: '编辑中',
    'Editing...': '编辑中...',
    Create: '创建',
    Copy: '复制',
    'Copied!': '已复制！',
    Delete: '删除',
    Clear: '清除',
    Close: '关闭',
    Cancel: '取消',
    'Confirm Deletion': '确认删除',
    "Don't ask me again": '不再询问',
    'Delete history item': '删除历史项',
    Model: '模型',
    'Select model': '选择模型',
    Prompt: '提示词',
    'Number of Images:': '图片数量：',
    'Number of Images': '图片数量',
    Size: '尺寸',
    Auto: '自动',
    Custom: '自定义',
    Square: '正方形',
    Landscape: '横向',
    Portrait: '纵向',
    Quality: '质量',
    Low: '低',
    Medium: '中',
    High: '高',
    'Output Format': '输出格式',
    'Output Compression:': '输出压缩：',
    'Compression:': '压缩率：',
    'Width (px)': '宽度（px）',
    'Height (px)': '高度（px）',
    Background: '背景',
    BG: '背景',
    Transparent: '透明',
    Opaque: '不透明',
    Moderation: '内容审核',
    'Moderation Level': '内容审核级别',
    Mod: '审核',
    'Enable Streaming': '启用流式预览',
    'Preview Images': '预览图数量',
    'Input Images': '输入图片',
    'Upload Images': '上传图片',
    'Upload Image': '上传图片',
    'Browse...': '浏览...',
    'Source Image(s) [Max: 10]': '源图片（最多 10 张）',
    'Source Image': '源图片',
    Mask: '蒙版',
    'Mask Image': '蒙版图片',
    'Create Mask': '创建蒙版',
    'Close Mask Editor': '关闭蒙版编辑器',
    'Edit Saved Mask': '编辑已保存蒙版',
    'Save Mask': '保存蒙版',
    'Clear Mask': '清除蒙版',
    'Upload Mask': '上传蒙版',
    'Brush Size:': '画笔大小：',
    '(Saved)': '（已保存）',
    'Mask saved successfully!': '蒙版保存成功！',
    'No file selected.': '未选择文件。',
    'Generated mask preview': '生成的蒙版预览',
    'Generated Mask Preview:': '生成的蒙版预览：',
    'Generating mask preview...': '正在生成蒙版预览...',
    'Image preview for masking': '用于蒙版的图片预览',
    'Draw on the image below to mark areas for editing (drawn areas become transparent in the mask).':
        '在下方图片上涂抹需要编辑的区域（涂抹区域会在蒙版中变为透明）。',
    "gpt-image-2 always processes reference images at high fidelity. This improves edit quality but uses more input image tokens per request than gpt-image-1.5's default fidelity.":
        'gpt-image-2 始终以高保真处理参考图，编辑质量更好，但每次请求会比 gpt-image-1.5 的默认保真度消耗更多图片输入 token。',
    'Please select at least one image to edit.': '请至少选择一张要编辑的图片。',
    'Please save the mask you have drawn before submitting.': '提交前请先保存你绘制的蒙版。',
    'Invalid file type. Please upload a PNG file for the mask.': '文件类型无效。请上传 PNG 蒙版文件。',
    'Enable streaming': '启用流式预览',
    'Streaming preview': '流式预览',
    'Streaming...': '流式生成中...',
    'Editing image...': '正在编辑图片...',
    'Generating image...': '正在生成图片...',
    'Large image requests may take several minutes.': '大图请求可能需要几分钟，请耐心等待。',
    'Error displaying image.': '图片显示出错。',
    'Your generated image will appear here.': '生成的图片会显示在这里。',
    'Generated images will appear here.': '生成历史会显示在这里。',
    'Streaming is only supported when generating a single image (n=1).': '流式预览仅支持生成单张图片（n=1）。',
    'Shows partial preview images as they are generated, providing a more interactive experience.':
        '生成过程中显示阶段性预览图，交互体验更直观。',
    'Each preview image adds ~$0.003 to the cost (100 additional output tokens).':
        '每张预览图约增加 $0.003 成本（额外 100 个输出 token）。',
    'Generated image output': '生成图片输出',
    'Base image for editing': '编辑基础图',
    'Show grid view': '显示网格视图',
    'Send to Edit': '发送到编辑',
    'Download': '下载',
    History: '历史记录',
    'Image History': '图片历史',
    'No history yet.': '暂无历史记录。',
    'Clear History': '清空历史',
    'Total Cost Summary': '总成本汇总',
    'A summary of the total estimated cost for all generated images in the history.': '历史记录中所有生成图片的预估总成本摘要。',
    'Display Price Per Image:': '展示单价/张：',
    'Display price': '展示价格',
    'Total Images Generated:': '生成图片总数：',
    'Average Cost Per Image:': '单张平均成本：',
    'Total Display Price:': '展示总价：',
    'Total Estimated Cost:': '预估总成本：',
    'Cost Breakdown': '成本明细',
    'Estimated cost breakdown for this image generation.': '本次图片生成的预估成本明细。',
    'Text Input:': '文本输入：',
    'Image Input:': '图片输入：',
    'Image Output:': '图片输出：',
    'Text Input Tokens:': '文本输入 Tokens：',
    'Image Input Tokens:': '图片输入 Tokens：',
    'Image Output Tokens:': '图片输出 Tokens：',
    Time: '耗时',
    'Time:': '耗时：',
    'Model:': '模型：',
    'Quality:': '质量：',
    'BG:': '背景：',
    'Mod:': '审核：',
    'Show Prompt': '查看提示词',
    'The full prompt used to generate this image batch.': '用于生成这批图片的完整提示词。',
    'Show cost breakdown': '显示成本明细',
    'Show total cost summary': '显示总成本汇总',
    'No prompt recorded.': '没有记录提示词。',
    'Total Cost': '总成本',
    Duration: '耗时',
    Mode: '模式',
    Images: '图片',
    Storage: '存储',
    Format: '格式',
    'API Settings': 'API 设置',
    'API Key': 'API Key',
    'Get API Key': '获取 API Key',
    'API Base URL': 'API Base URL',
    'Save Settings': '保存设置',
    'Configure API Key and Base URL in the browser. These values are stored only in this browser.':
        '在浏览器里配置 API Key 和 Base URL。这些值只保存在当前浏览器。',
    'Leave blank to use the server environment or the official OpenAI default.':
        '留空则使用服务器环境变量或 OpenAI 官方默认地址。',
    'Default: https://rotree.cloud/v1': '默认：https://rotree.cloud/v1',
    'API key not configured. Please set it in API Settings or server environment.':
        'API Key 未配置。请在 API 设置中填写，或配置服务器环境变量。',
    'Password Required': '需要访问密码',
    'Enter your password': '输入密码',
    Enter: '确认',
    'Set a password to use for API requests.': '设置用于 API 请求的访问密码。',
    'The server requires a password, or the previous one was incorrect. Please enter it to continue.':
        '服务器需要访问密码，或之前的密码不正确。请输入密码后继续。',
    'Configure Password': '配置访问密码',
    Error: '错误',
    'Password cannot be empty.': '密码不能为空。',
    'Password is required. Please configure the password by clicking the lock icon.':
        '需要访问密码。请点击锁图标配置密码。',
    'Failed to save password due to a hashing error.': '密码保存失败：哈希计算出错。',
    'Unauthorized: Invalid or missing password. Please try again.': '未授权：密码无效或缺失，请重试。',
    'An unexpected error occurred.': '发生未知错误。',
    'Failed to send image to edit form.': '发送图片到编辑表单失败。',
    'Some images from this history entry could not be loaded (they might have been cleared or are missing).':
        '此历史记录中的部分图片无法加载（可能已被清理或丢失）。',
    'API response did not contain valid image data or filenames.': 'API 响应未包含有效的图片数据或文件名。',
    'Are you sure you want to clear the entire image history? This cannot be undone.':
        '确定要清空全部图片历史吗？此操作不可撤销。',
    'Are you sure you want to clear the entire image history? In IndexedDB mode, this will also permanently delete all stored images. This cannot be undone.':
        '确定要清空全部图片历史吗？在 IndexedDB 模式下，这也会永久删除所有已存图片。此操作不可撤销。',
    'e.g., A photorealistic cat astronaut floating in space': '例如：一只写实风格的猫宇航员漂浮在太空中',
    'e.g., Add a party hat to the main subject': '例如：给主体添加一顶派对帽',
    'Enter a prompt...': '输入提示词...',
    'Choose File': '选择文件',
    'No file chosen': '未选择文件',
    'file': '文件',
    'db': '数据库',
    'auto': '自动',
    'low': '低',
    'medium': '中',
    'high': '高',
    'transparent': '透明',
    'opaque': '不透明',
    'English': 'English',
    '中文': '中文'
};

const ATTRIBUTES = ['placeholder', 'aria-label', 'title', 'alt'] as const;
const textOriginals = new WeakMap<Text, string>();
const attrOriginals = new WeakMap<Element, Map<string, string>>();

function translateDynamic(text: string): string | null {
    const numberOfImages = text.match(/^Number of Images:\s*(\d+)$/);
    if (numberOfImages) return `图片数量：${numberOfImages[1]}`;

    const outputCompression = text.match(/^Output Compression:\s*(.+)$/);
    if (outputCompression) return `输出压缩：${outputCompression[1]}`;

    const compression = text.match(/^Compression:\s*(.+)$/);
    if (compression) return `压缩率：${compression[1]}`;

    const brushSize = text.match(/^Brush Size:\s*(.+)$/);
    if (brushSize) return `画笔大小：${brushSize[1]}`;

    const totalCost = text.match(/^Total Cost:\s*(.+)$/);
    if (totalCost) return `总成本：${totalCost[1]}`;

    const totalPrice = text.match(/^Total Price:\s*(.+)$/);
    if (totalPrice) return `总价：${totalPrice[1]}`;

    const elapsed = text.match(/^Elapsed:\s*(.+)$/);
    if (elapsed) return `已等待：${elapsed[1]}`;

    const pricingFor = text.match(/^Pricing for (.+):$/);
    if (pricingFor) return `${pricingFor[1]} 价格：`;

    const tokenRate = text.match(/^(Text Input|Image Input|Image Output):\s*(.+)$/);
    if (tokenRate) {
        const labelMap: Record<string, string> = {
            'Text Input': '文本输入',
            'Image Input': '图片输入',
            'Image Output': '图片输出'
        };
        return `${labelMap[tokenRate[1]]}：${tokenRate[2]}`;
    }

    const generatedOn = text.match(/^Generated on:\s*(.+)$/);
    if (generatedOn) return `生成时间：${generatedOn[1]}`;

    const maskApplied = text.match(/^Mask applied:\s*(.+)$/);
    if (maskApplied) return `已应用蒙版：${maskApplied[1]}`;

    const selectImage = text.match(/^Select image\s+(\d+)$/i);
    if (selectImage) return `选择图片 ${selectImage[1]}`;

    const thumbnail = text.match(/^Thumbnail\s+(\d+)$/i);
    if (thumbnail) return `缩略图 ${thumbnail[1]}`;

    const generatedImage = text.match(/^Generated image\s+(\d+)$/i);
    if (generatedImage) return `生成图片 ${generatedImage[1]}`;

    const previewBatch = text.match(/^Preview for batch generated at\s+(.+)$/i);
    if (previewBatch) return `批次预览，生成于 ${previewBatch[1]}`;

    const deletion = text.match(/^Are you sure you want to delete this history entry\? This will remove (\d+) image\(s\)\. This action cannot be undone\.$/);
    if (deletion) return `确定要删除这条历史记录吗？这会移除 ${deletion[1]} 张图片。此操作不可撤销。`;

    const filesSelected = text.match(/^(\d+)\s+files selected$/i);
    if (filesSelected) return `已选择 ${filesSelected[1]} 个文件`;

    const removeImage = text.match(/^Remove image\s+(\d+)$/i);
    if (removeImage) return `移除图片 ${removeImage[1]}`;

    const pixelInfo = text.match(/^([\d,]+)\s+pixels\s+\((.+)% of max\)\s+.+\s+(.+) ratio$/);
    if (pixelInfo) return `${pixelInfo[1]} 像素（最大值的 ${pixelInfo[2]}%）· ${pixelInfo[3]} 比例`;

    const maxImagesAlert = text.match(/^You can only select up to (\d+) images\.$/);
    if (maxImagesAlert) return `最多只能选择 ${maxImagesAlert[1]} 张图片。`;

    const maskDimensions = text.match(/^Mask dimensions \((.+)\) must match the source image dimensions \((.+)\)\.$/);
    if (maskDimensions) return `蒙版尺寸（${maskDimensions[1]}）必须与源图片尺寸（${maskDimensions[2]}）一致。`;

    const imageCount = text.match(/^(\d+)\s+image(?:s)?$/i);
    if (imageCount) return `${imageCount[1]} 张图片`;

    const seconds = text.match(/^(.+)\s+seconds?$/i);
    if (seconds) return `${seconds[1]} 秒`;

    return null;
}

function withPreservedWhitespace(original: string, translated: string) {
    const leading = original.match(/^\s*/)?.[0] ?? '';
    const trailing = original.match(/\s*$/)?.[0] ?? '';
    return `${leading}${translated}${trailing}`;
}

function zh(original: string) {
    const trimmed = original.trim();
    if (!trimmed) return original;
    const translated = TEXT_ZH[trimmed] ?? translateDynamic(trimmed);
    return translated ? withPreservedWhitespace(original, translated) : original;
}

function shouldSkipText(node: Node) {
    const parent = node instanceof Element ? node : node.parentElement;
    return !!parent?.closest('script, style, svg, code, pre, textarea, input, [data-i18n-skip]');
}

function shouldSkipElementAttributes(element: Element) {
    return !!element.closest('script, style, svg, code, pre, [data-i18n-skip]');
}

function applyLanguage(root: ParentNode, language: Language) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            if (shouldSkipText(node)) return NodeFilter.FILTER_REJECT;
            if (!node.textContent?.trim()) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });

    const textNodes: Text[] = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode as Text);

    for (const node of textNodes) {
        const current = node.textContent ?? '';
        if (!textOriginals.has(node)) {
            textOriginals.set(node, current);
        } else if (language === 'zh') {
            const stored = textOriginals.get(node) ?? '';
            if (current !== stored && current !== zh(stored)) {
                textOriginals.set(node, current);
            }
        }
        const original = textOriginals.get(node) ?? '';
        const next = language === 'zh' ? zh(original) : original;
        if (node.textContent !== next) node.textContent = next;
    }

    const elements = root instanceof Element ? [root, ...Array.from(root.querySelectorAll('*'))] : Array.from(root.querySelectorAll('*'));
    for (const element of elements) {
        if (shouldSkipElementAttributes(element)) continue;
        let originals = attrOriginals.get(element);
        for (const attr of ATTRIBUTES) {
            const value = element.getAttribute(attr);
            if (!value) continue;
            if (!originals) {
                originals = new Map<string, string>();
                attrOriginals.set(element, originals);
            }
            if (!originals.has(attr)) originals.set(attr, value);
            const original = originals.get(attr) ?? value;
            const next = language === 'zh' ? zh(original) : original;
            if (value !== next) element.setAttribute(attr, next);
        }
    }
}

export function LanguageSwitcher() {
    const [language, setLanguage] = React.useState<Language>('zh');

    React.useEffect(() => {
        const stored = window.localStorage.getItem('gptImagePlaygroundLanguage');
        if (stored === 'en' || stored === 'zh') {
            setLanguage(stored);
        }
    }, []);

    React.useEffect(() => {
        document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
        window.localStorage.setItem('gptImagePlaygroundLanguage', language);
        applyLanguage(document.body, language);

        const observer = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                if (mutation.type === 'characterData' && mutation.target.parentNode) {
                    applyLanguage(mutation.target.parentNode, language);
                    continue;
                }
                for (const node of Array.from(mutation.addedNodes)) {
                    if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
                        applyLanguage(node.parentNode ?? document.body, language);
                    }
                }
            }
        });

        observer.observe(document.body, {
            childList: true,
            characterData: true,
            subtree: true
        });

        return () => observer.disconnect();
    }, [language]);

    return (
        <div
            data-i18n-skip
            className='fixed top-4 right-4 z-50 flex items-center gap-1 rounded-full border border-white/15 bg-black/80 p-1 shadow-lg backdrop-blur'>
            <Button
                type='button'
                size='sm'
                variant={language === 'zh' ? 'secondary' : 'ghost'}
                className={language === 'zh' ? 'h-8 rounded-full px-3 text-xs' : 'h-8 rounded-full px-3 text-xs text-white/70 hover:text-white'}
                onClick={() => setLanguage('zh')}>
                中文
            </Button>
            <Button
                type='button'
                size='sm'
                variant={language === 'en' ? 'secondary' : 'ghost'}
                className={language === 'en' ? 'h-8 rounded-full px-3 text-xs' : 'h-8 rounded-full px-3 text-xs text-white/70 hover:text-white'}
                onClick={() => setLanguage('en')}>
                English
            </Button>
        </div>
    );
}
