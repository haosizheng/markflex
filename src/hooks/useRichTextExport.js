import html2canvas from 'html2canvas';

/**
 * Custom hook for rich text export and image saving logic.
 * @param {Object} previewRef - Ref to the preview element.
 * @param {Object} styleConfig - Current style configuration.
 * @param {Array} images - List of pasted images.
 * @param {Object} t - Translation dictionary.
 * @param {Function} showToast - Toast notification function.
 */
export const useRichTextExport = (previewRef, styleConfig, images, t, showToast, theme) => {

  const handleCopy = async () => {
    const previewContent = document.querySelector('.preview-content');
    if (!previewContent) return;

    try {
      const tempDiv = document.createElement('div');
      tempDiv.contentEditable = true;
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      
      const clonedContent = previewContent.cloneNode(true);
      
      // Inline styles for headings
      clonedContent.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((header) => {
        const getFontSize = (tagName) => {
          switch(tagName) {
            case 'H1': return '28px';
            case 'H2': return '24px';
            case 'H3': return '20px';
            case 'H4': return '18px';
            default: return '16px';
          }
        };

        const strong = document.createElement('strong');
        strong.textContent = header.textContent;
        strong.style.color = styleConfig.global.headingColor;
        strong.style.fontSize = getFontSize(header.tagName);
        strong.style.letterSpacing = styleConfig.global.letterSpacing;
        strong.style.display = 'block';
        strong.style.textAlign = styleConfig.global.headingAlign;
        strong.style.fontFamily = styleConfig.global.fontFamily;
        
        const wrapper = document.createElement('div');
        wrapper.style.textAlign = styleConfig.global.headingAlign;
        wrapper.style.fontFamily = styleConfig.global.fontFamily;
        wrapper.style.margin = `${styleConfig.global.paragraphSpacing} 0`;
        wrapper.appendChild(strong);
        
        header.parentNode.replaceChild(wrapper, header);
      });
      
      // Inline styles for paragraphs
      clonedContent.querySelectorAll('p').forEach(p => {
        p.style.lineHeight = styleConfig.global.lineHeight;
        p.style.letterSpacing = styleConfig.global.letterSpacing;
        p.style.marginBottom = styleConfig.global.paragraphSpacing;
        p.style.color = styleConfig.paragraph.color;
        p.style.fontSize = styleConfig.paragraph.fontSize;
      });
      
      clonedContent.querySelectorAll('strong').forEach(strong => {
        strong.style.color = styleConfig.bold.color;
      });
      
      clonedContent.querySelectorAll('blockquote').forEach(quote => {
        quote.style.color = styleConfig.blockquote.color;
        quote.style.fontSize = styleConfig.blockquote.fontSize;
        quote.style.borderLeft = `4px solid ${styleConfig.blockquote.borderColor}`;
        quote.style.backgroundColor = styleConfig.blockquote.backgroundColor;
        quote.style.padding = '1em';
        quote.style.margin = `${styleConfig.global.paragraphSpacing} 0`;
        quote.querySelectorAll('p').forEach(p => {
          p.style.margin = '0';
          p.style.lineHeight = styleConfig.global.lineHeight;
        });
      });
      
      clonedContent.querySelectorAll('img').forEach(img => {
        if (img.alt && img.alt.startsWith('img-')) {
          const image = images.find(i => i.id === img.alt);
          if (image) {
            img.src = image.url;
            img.style.maxWidth = '100%';
            img.style.height = 'auto';
          }
        }
      });
      
      tempDiv.style.lineHeight = styleConfig.global.lineHeight;
      tempDiv.style.letterSpacing = styleConfig.global.letterSpacing;
      tempDiv.style.fontFamily = styleConfig.global.fontFamily;
      
      tempDiv.appendChild(clonedContent);
      document.body.appendChild(tempDiv);
      
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(tempDiv);
      selection.removeAllRanges();
      selection.addRange(range);
      
      document.execCommand('copy');
      document.body.removeChild(tempDiv);
      selection.removeAllRanges();
      
      showToast(t.copySuccess, 'success');
    } catch (err) {
      console.error('Copy error:', err);
      showToast(t.copyError, 'error');
    }
  };

  const handleSaveAsImage = async () => {
    const previewContent = previewRef.current.querySelector('.preview-content');
    if (!previewContent) return;

    try {
      const tempWrapper = document.createElement('div');
      tempWrapper.style.padding = '20px';
      tempWrapper.style.backgroundColor = theme.bg || '#ffffff';
      tempWrapper.style.position = 'absolute';
      tempWrapper.style.left = '-9999px';
      tempWrapper.style.width = '375px';
      tempWrapper.style.boxSizing = 'border-box';
      document.body.appendChild(tempWrapper);
      
      const contentClone = previewContent.cloneNode(true);
      contentClone.style.width = '100%';
      contentClone.style.maxWidth = '100%';
      contentClone.style.margin = '0 auto';
      contentClone.style.wordWrap = 'break-word';
      
      contentClone.querySelectorAll('img').forEach(img => {
        img.style.maxWidth = '100%';
        img.style.height = 'auto';
        img.style.margin = '10px auto';
      });
      
      contentClone.style.webkitFontSmoothing = 'antialiased';
      contentClone.style.mozOsxFontSmoothing = 'grayscale';
      contentClone.style.textRendering = 'optimizeLegibility';
      
      tempWrapper.appendChild(contentClone);
      
      const canvas = await html2canvas(tempWrapper, {
        backgroundColor: theme.bg || '#ffffff',
        scale: 4,
        useCORS: true,
        logging: false,
        width: 375,
        scrollX: 0,
        scrollY: -window.scrollY,
      });

      document.body.removeChild(tempWrapper);
      const link = document.createElement('a');
      link.download = 'markdown-preview.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      
      showToast(t.imageSaved, 'success');
    } catch (error) {
      console.error('Error saving image:', error);
      showToast(t.imageSaveError, 'error');
    }
  };

  return { handleCopy, handleSaveAsImage };
};
