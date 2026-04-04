import React, { useState, useRef, useEffect, useCallback } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { translations } from './translations';
import LanguageSwitch from './components/LanguageSwitch';
import { defaultRedesignValues, fontFamilies, fontSizeLevels, themeColors, getHeadingSizes, appThemes } from './config/styleConfig';
import { defaultContent } from './config/defaultContent';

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
  grid-template-columns: 1fr 1fr 400px;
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
  background-color: ${props => props.$type === 'success' ? '#27ae60' : '#e74c3c'};
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-size: 14px;
`;

const App = () => {
  const [language, setLanguage] = useState('zh');
  const [config, setConfig] = useState(defaultRedesignValues);
  const [markdown, setMarkdown] = useState(defaultContent.zh);
  const prevLang = useRef(language);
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

  // Sync content with language if user hasn't edited the default
  useEffect(() => {
    if (markdown === defaultContent[prevLang.current]) {
      setMarkdown(defaultContent[language]);
    }
    prevLang.current = language;
  }, [language, markdown]);

  // Simplified style configuration for rich text export
  const exportStyleConfig = {
    global: {
      fontFamily: fontFamilies.find(f => f.id === config.fontId)?.stack || '',
      lineHeight: config.theme === 'elegant' ? '1.85' : '1.6',
      letterSpacing: config.theme === 'elegant' ? '0.08em' : '0.02em',
      paragraphSpacing: config.theme === 'elegant' ? '2em' : '1.4em',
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

  const { handleCopy, handleSaveAsImage } = useRichTextExport(previewRef, exportStyleConfig, images, t, showToast, currentTheme);

  const generateCSS = (currentConfig) => {
    const font = fontFamilies.find(f => f.id === currentConfig.fontId)?.stack;
    const baseSize = fontSizeLevels.find(s => s.id === currentConfig.sizeId)?.value || '16px';
    const heads = getHeadingSizes(baseSize);
    const isElegant = currentConfig.theme === 'elegant';
    const isModern = currentConfig.theme === 'modern';

    return `
      .preview-content {
        font-family: ${font};
        line-height: ${isElegant ? '1.9' : '1.7'};
        letter-spacing: ${isElegant ? '0.06em' : '0.02em'};
        color: ${currentTheme.text};
        text-align: ${currentConfig.isJustified ? 'justify' : 'left'};
        padding: ${isElegant ? '0 40px' : '0'};
      }
      .preview-content h1, .preview-content h2, .preview-content h3, .preview-content h4 {
        color: ${currentConfig.accentColor};
        text-align: ${isModern ? 'center' : 'left'};
        margin: ${isElegant ? '2.5em 0 1.5em 0' : '1.5em 0 1em 0'};
        border-bottom: ${isElegant ? `1px solid ${currentConfig.accentColor}33` : 'none'};
        padding-bottom: ${isElegant ? '0.3em' : '0'};
        font-weight: ${isElegant ? '400' : '600'};
      }
      .preview-content h1 { font-size: ${heads.h1}; }
      .preview-content h2 { font-size: ${heads.h2}; }
      .preview-content h3 { font-size: ${heads.h3}; }
      .preview-content h4 { font-size: ${heads.h4}; }
      
      .preview-content p {
        font-size: ${baseSize};
        margin-bottom: ${isElegant ? '2em' : '1.5em'};
        line-height: inherit;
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
      .preview-content ul, .preview-content ol {
        padding-left: 0;
        margin-bottom: ${isElegant ? '2em' : '1.5em'};
        list-style: none;
      }
      .preview-content ol {
        counter-reset: list-counter;
      }
      .preview-content li {
        position: relative;
        padding-left: ${isElegant ? '1.8em' : '1.5em'};
        margin-bottom: 0.5em;
        line-height: inherit;
      }
      .preview-content ol > li {
        counter-increment: list-counter;
      }
      .preview-content ol > li::before {
        content: counter(list-counter) ".";
        position: absolute;
        left: 0;
        color: ${currentConfig.accentColor};
        font-weight: ${isElegant ? '400' : '600'};
        width: 1.2em;
      }
      .preview-content ul > li::before {
        content: "•";
        position: absolute;
        left: 0;
        color: ${currentConfig.accentColor};
        font-weight: bold;
        width: 1.2em;
      }
      .preview-content li::marker {
        display: none;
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
          <Toast $type={toast.type}>{toast.message}</Toast>
        </ToastContainer>
      )}
    </>
  );
};

export default App;