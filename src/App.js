import React, { useState, useRef, useEffect, useCallback } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { translations } from './translations';
import LanguageSwitch from './components/LanguageSwitch';
import { defaultValues, styleTemplates } from './config/styleConfig';

// Components
import Editor from './components/Editor';
import Preview from './components/Preview';
import SettingsPanel from './components/SettingsPanel';

// Hooks
import { useScrollSync } from './hooks/useScrollSync';
import { useRichTextExport } from './hooks/useRichTextExport';

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  }
`;

const Title = styled.h1`
  text-align: center;
  font-size: 36px;
  margin: 30px 0;
  font-family: 'Times New Roman', serif;
  color: #2c3e50;
  font-weight: 700;
`;

const AppContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px 40px;
`;

const EditingContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 20px;
`;

const ToastContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
`;

const Toast = styled.div`
  padding: 12px 24px;
  border-radius: 4px;
  background-color: ${props => props.type === 'success' ? '#52c41a' : '#ff4d4f'};
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  animation: slideIn 0.3s ease-out;

  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
`;

const App = () => {
  const [toast, setToast] = useState(null);
  const [images, setImages] = useState([]);
  const [language, setLanguage] = useState('zh');
  const [markdown, setMarkdown] = useState(`# 欢迎来到古希腊掌管排版的神

### 使用方法

1. 在左侧输入面板中：粘贴你的 Markdown 内容
2. 在中间预览面板中：查看**富文本格式化**结果
3. 在右侧格式编辑器中：选择模版或者自定义样式
4. 使用"复制"按钮一键复制富文本到支持富文本的编辑器中
5. 使用"保存为图片"按钮一键保存为图片
6. 图片目前仅支持逐个粘贴

> 尝试粘贴你的笔记到左侧输入面板，让古希腊掌管排版的神**一秒帮你完成排版！**

---

# Welcome to MarkFlex

### How to Use

1. Type Markdown in the left panel
2. See the **rich-text** formatted result in the preview panel
3. Customize styles in the **Format Editor**
4. Copy the result with the "Copy All" button

> Try pasting an image or formatting some text to see FlexMark in action!`);

  const [currentTemplate, setCurrentTemplate] = useState('cleanMinimal');
  const [styleConfig, setStyleConfig] = useState(styleTemplates.cleanMinimal.styles);

  const textareaRef = useRef(null);
  const previewRef = useRef(null);
  const t = translations[language];

  // Hooks
  useScrollSync(markdown, textareaRef, previewRef);
  
  const showToast = useCallback((message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const { handleCopy, handleSaveAsImage } = useRichTextExport(previewRef, styleConfig, images, t, showToast);

  const generateCSS = (config) => {
    const headingSizes = {
      large: { h1: '32px', h2: '28px', h3: '24px' },
      medium: { h1: '28px', h2: '24px', h3: '20px' },
      small: { h1: '24px', h2: '20px', h3: '16px' }
    };
    const sizes = headingSizes[config.global.headingSize] || headingSizes.medium;

    return `
      .preview-content {
        font-family: ${config.global.fontFamily};
        letter-spacing: ${config.global.letterSpacing};
        line-height: ${config.global.lineHeight} !important;
      }
      .preview-content p {
        color: ${config.paragraph.color};
        font-size: ${config.paragraph.fontSize};
        margin-bottom: ${config.global.paragraphSpacing};
      }
      .preview-content strong { color: ${config.bold.color}; }
      .preview-content h1 { font-size: ${sizes.h1}; color: ${config.global.headingColor}; text-align: ${config.global.headingAlign}; margin: ${config.global.paragraphSpacing} 0; }
      .preview-content h2 { font-size: ${sizes.h2}; color: ${config.global.headingColor}; text-align: ${config.global.headingAlign}; margin: ${config.global.paragraphSpacing} 0; }
      .preview-content h3 { font-size: ${sizes.h3}; color: ${config.global.headingColor}; text-align: ${config.global.headingAlign}; margin: ${config.global.paragraphSpacing} 0; }
      .preview-content blockquote {
        color: ${config.blockquote.color || '#666'};
        border-left: 4px solid ${config.blockquote.borderColor || '#ccc'};
        background-color: ${config.blockquote.backgroundColor || '#f9f9f9'};
        padding: 1em;
        margin: ${config.global.paragraphSpacing} 0;
      }
    `;
  };

  const updateStyle = (newConfig) => {
    const newCSS = generateCSS(newConfig);
    const styleElement = document.getElementById('dynamic-styles') || document.createElement('style');
    styleElement.id = 'dynamic-styles';
    styleElement.textContent = newCSS;
    if (!document.getElementById('dynamic-styles')) document.head.appendChild(styleElement);
  };

  const handleTemplateChange = (templateName) => {
    const template = styleTemplates[templateName];
    if (template) {
      setCurrentTemplate(templateName);
      setStyleConfig(template.styles);
      updateStyle(template.styles);
    }
  };

  const handleStyleChange = (section, property, value) => {
    const newConfig = JSON.parse(JSON.stringify(styleConfig));
    if (['fontSize', 'paragraphSpacing', 'letterSpacing'].includes(property)) {
      newConfig[section][property] = `${value.toString().replace(/px$/, '')}px`;
    } else {
      newConfig[section][property] = value;
    }
    setStyleConfig(newConfig);
    updateStyle(newConfig);
  };

  const isValidNumberInput = (value) => value === '' || /^-?\d*\.?\d*$/.test(value);

  const handlePaste = (e) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const blob = items[i].getAsFile();
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target.result;
          const imageId = `img-${Date.now()}`;
          setImages(prev => [...prev, { id: imageId, url: imageUrl }]);
          const cursorPosition = textareaRef.current.selectionStart;
          const imageMarkdown = `\n![${imageId}](${imageId})\n`;
          setMarkdown(prev => prev.substring(0, cursorPosition) + imageMarkdown + prev.substring(cursorPosition));
        };
        reader.readAsDataURL(blob);
        break;
      }
    }
  };

  useEffect(() => {
    handleTemplateChange('cleanMinimal');
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Lato&family=Ma+Shan+Zheng&family=Montserrat&family=Noto+Sans+SC&family=Noto+Serif+SC&family=Open+Sans&family=Playfair+Display&family=Roboto&family=ZCOOL+QingKe+HuangYou&family=ZCOOL+XiaoWei&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);

  return (
    <>
      <GlobalStyle />
      <Title>MarkDown To Rich Text Format</Title>
      <LanguageSwitch language={language} setLanguage={setLanguage} />
      <AppContainer>
        <EditingContainer>
          <Editor 
            ref={textareaRef} 
            value={markdown} 
            onChange={setMarkdown} 
            onPaste={handlePaste} 
            t={t} 
          />
          <Preview 
            ref={previewRef} 
            markdown={markdown} 
            images={images} 
            t={t} 
            handleCopy={handleCopy} 
            handleSaveAsImage={handleSaveAsImage} 
          />
          <SettingsPanel 
            t={t} 
            styleTemplates={styleTemplates} 
            currentTemplate={currentTemplate} 
            handleTemplateChange={handleTemplateChange} 
            styleConfig={styleConfig} 
            handleStyleChange={handleStyleChange}
            isValidNumberInput={isValidNumberInput}
          />
        </EditingContainer>
      </AppContainer>
      {toast && (
        <ToastContainer>
          <Toast type={toast.type}>{toast.message}</Toast>
        </ToastContainer>
      )}
    </>
  );
};

export default App;