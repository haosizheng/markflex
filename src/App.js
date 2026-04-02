import React, { useState, useRef, useEffect, useCallback } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { translations } from './translations';
import LanguageSwitch from './components/LanguageSwitch';
import { defaultRedesignValues, fontFamilies, fontSizeLevels, themeColors, getHeadingSizes, appThemes } from './config/styleConfig';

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
    color: ${props => props.theme.text};
    background-color: ${props => props.theme.bg};
    transition: background-color 0.3s ease, color 0.3s ease;
  }
  
  /* Resetting input focus */
  *:focus {
    outline: none;
  }
`;

const AppContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 340px;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: ${props => props.theme.bg};
`;

const Column = styled.div`
  height: 100%;
  overflow: hidden;
  border-right: 1px solid ${props => props.theme.border};
  display: flex;
  flex-direction: column;
  
  &:last-child {
    border-right: none;
  }
`;

const ToastContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
`;

const Toast = styled.div`
  padding: 10px 20px;
  border-radius: 6px;
  background-color: ${props => props.type === 'success' ? '#27ae60' : '#e74c3c'};
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-size: 14px;
`;

const App = () => {
  const [language, setLanguage] = useState('zh');
  const [config, setConfig] = useState(defaultRedesignValues);
  const [markdown, setMarkdown] = useState(`# MarkFlex 沉浸式排版

### 开始你的创作

1. **左侧写字**: 输入 Markdown。
2. **中间预览**: 所见即所得。
3. **右侧调色**: 极致简约的控制面板。

> 主题色会整体影响标题、加粗和列表。这就是 **Theme Driven** 的魔力。

---

# Minimalist Writing

This is a **simplified** writing experience. 
Choose a color, pick a font, and let the software handle the rest.
`);
  const [images, setImages] = useState([]);
  const [toast, setToast] = useState(null);

  const textareaRef = useRef(null);
  const previewRef = useRef(null);
  const t = translations[language];
  const currentTheme = appThemes[config.appMode] || appThemes.light;

  // Hooks
  useScrollSync(markdown, textareaRef, previewRef);
  
  const showToast = useCallback((message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Simplified style configuration for rich text export
  const exportStyleConfig = {
    global: {
      fontFamily: fontFamilies.find(f => f.id === config.fontId)?.stack || '',
      lineHeight: '1.7',
      letterSpacing: '0.05em',
      paragraphSpacing: '1.5em',
      headingColor: config.accentColor,
      headingAlign: config.theme === 'modern' ? 'center' : 'left'
    },
    paragraph: {
       color: '#333333',
       fontSize: fontSizeLevels.find(s => s.id === config.sizeId)?.value || '16px'
    },
    bold: { color: config.accentColor },
    blockquote: {
      borderColor: config.accentColor,
      backgroundColor: config.appMode === 'dark' ? '#2d2d2d' : '#f9f9f9',
      color: config.appMode === 'dark' ? '#cbd5e0' : '#666'
    }
  };

  const { handleCopy, handleSaveAsImage } = useRichTextExport(previewRef, exportStyleConfig, images, t, showToast);

  const generateCSS = (currentConfig) => {
    const font = fontFamilies.find(f => f.id === currentConfig.fontId)?.stack;
    const baseSize = fontSizeLevels.find(s => s.id === currentConfig.sizeId)?.value || '16px';
    const heads = getHeadingSizes(baseSize);
    
    return `
      .preview-content {
        font-family: ${font};
        line-height: 1.75;
        color: ${currentTheme.text};
        text-align: ${currentConfig.isJustified ? 'justify' : 'left'};
      }
      .preview-content h1, .preview-content h2, .preview-content h3, .preview-content h4 {
        color: ${currentConfig.accentColor};
        text-align: ${currentConfig.theme === 'modern' ? 'center' : 'left'};
        margin: 1.5em 0 1em 0;
      }
      .preview-content h1 { font-size: ${heads.h1}; }
      .preview-content h2 { font-size: ${heads.h2}; }
      .preview-content h3 { font-size: ${heads.h3}; }
      .preview-content h4 { font-size: ${heads.h4}; }
      
      .preview-content p {
        font-size: ${baseSize};
        margin-bottom: 1.5em;
        line-height: 1.75;
      }
      .preview-content strong {
        color: ${currentConfig.accentColor};
      }
      .preview-content blockquote {
        border-left: 4px solid ${currentConfig.accentColor};
        padding: 1em 1.5em;
        background: ${currentTheme.panelBg};
        margin: 1.5em 0;
        border-radius: 0 4px 4px 0;
      }
      .preview-content li::marker {
        color: ${currentConfig.accentColor};
      }
      .preview-content code {
        background: ${currentTheme.panelBg};
        padding: 2px 4px;
        border-radius: 3px;
        font-family: ${fontFamilies.find(f => f.id === 'mono')?.stack};
      }
    `;
  };

  const updateStyle = (newConfig) => {
    const css = generateCSS(newConfig);
    const styleId = 'markflex-dynamic-css';
    let styleTag = document.getElementById(styleId);
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = styleId;
      document.head.appendChild(styleTag);
    }
    styleTag.textContent = css;
  };

  useEffect(() => {
    updateStyle(config);
  }, [config, language]);

  const handlePaste = (e) => {
    const items = e.clipboardData.items;
    for (const item of items) {
      if (item.type.includes('image')) {
        const blob = item.getAsFile();
        const reader = new FileReader();
        reader.onload = (event) => {
          const id = `img-${Date.now()}`;
          setImages(prev => [...prev, { id, url: event.target.result }]);
          const cursor = textareaRef.current.selectionStart;
          setMarkdown(prev => prev.slice(0, cursor) + `\n![${id}](${id})\n` + prev.slice(cursor));
        };
        reader.readAsDataURL(blob);
      }
    }
  };

  return (
    <>
      <GlobalStyle theme={currentTheme} />
      <LanguageSwitch language={language} setLanguage={setLanguage} />
      <AppContainer theme={currentTheme}>
        <Column theme={currentTheme}>
          <Editor 
            ref={textareaRef} 
            value={markdown} 
            onChange={setMarkdown} 
            onPaste={handlePaste} 
            t={t}
            theme={currentTheme}
          />
        </Column>
        <Column theme={currentTheme}>
          <Preview 
            ref={previewRef} 
            markdown={markdown} 
            images={images} 
            t={t} 
            handleCopy={handleCopy} 
            handleSaveAsImage={handleSaveAsImage}
            theme={currentTheme}
          />
        </Column>
        <Column theme={currentTheme}>
          <SettingsPanel 
            t={t}
            config={config}
            setConfig={setConfig}
            theme={currentTheme}
          />
        </Column>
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