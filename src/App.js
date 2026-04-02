import { defaultContent } from './config/defaultContent';

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
...
const App = () => {
  const [language, setLanguage] = useState('zh');
  const [markdown, setMarkdown] = useState(defaultContent.zh);
  const prevLang = useRef(language);
...
  useEffect(() => {
    updateStyle(config);
  }, [config, language]);

  useEffect(() => {
    // If the user hasn't edited the default content, switch it when language changes
    if (markdown === defaultContent[prevLang.current]) {
      setMarkdown(defaultContent[language]);
    }
    prevLang.current = language;
  }, [language, markdown]);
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

  const { handleCopy, handleSaveAsImage } = useRichTextExport(previewRef, exportStyleConfig, images, t, showToast);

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