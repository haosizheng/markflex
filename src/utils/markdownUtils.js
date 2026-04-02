/**
 * Extract key points (headings, paragraphs, etc.) from Markdown text.
 * @param {string} markdown - The markdown content.
 * @returns {Array} - Array of objects describing each block element and its line index.
 */
export const getMarkdownKeyPoints = (markdown) => {
  const keyPoints = [];
  const lines = markdown.split('\n');
  let inCodeBlock = false;
  let codeBlockContent = [];
  let codeBlockStartIndex = -1;
  let currentParagraph = [];
  let paragraphStartIndex = -1;
  
  const addParagraph = () => {
    if (currentParagraph.length > 0) {
      keyPoints.push({
        type: 'paragraph',
        lineIndex: paragraphStartIndex,
        content: currentParagraph.join('\n').trim()
      });
      currentParagraph = [];
      paragraphStartIndex = -1;
    }
  };
  
  lines.forEach((line, index) => {
    // Handle Code Blocks
    if (line.match(/^```/)) {
      if (!inCodeBlock) {
        addParagraph();
        inCodeBlock = true;
        codeBlockStartIndex = index;
        codeBlockContent = [line];
      } else {
        inCodeBlock = false;
        codeBlockContent.push(line);
        keyPoints.push({
          type: 'codeblock',
          lineIndex: codeBlockStartIndex,
          content: codeBlockContent.join('\n'),
          endIndex: index
        });
        codeBlockContent = [];
      }
      return;
    }
    
    if (inCodeBlock) {
      codeBlockContent.push(line);
      return;
    }
    
    // Headings
    if (line.match(/^#{1,6}\s/)) {
      addParagraph();
      keyPoints.push({
        type: 'heading',
        lineIndex: index,
        content: line.trim(),
        level: line.match(/^(#{1,6})\s/)[1].length
      });
    }
    // Lists
    else if (line.match(/^(\*|-|\+|\d+\.)\s/)) {
      addParagraph();
      keyPoints.push({
        type: 'list',
        lineIndex: index,
        content: line.trim()
      });
    }
    // Blockquotes
    else if (line.match(/^>/)) {
      addParagraph();
      keyPoints.push({
        type: 'blockquote',
        lineIndex: index,
        content: line.trim()
      });
    }
    // Horizontal Rule
    else if (line.match(/^(---|\*\*\*|___)$/)) {
      addParagraph();
      keyPoints.push({
        type: 'hr',
        lineIndex: index,
        content: line.trim()
      });
    }
    // Paragraphs
    else {
      const trimmedLine = line.trim();
      if (trimmedLine === '') {
        addParagraph();
      } else {
        if (paragraphStartIndex === -1) {
          paragraphStartIndex = index;
        }
        currentParagraph.push(trimmedLine);
      }
    }
  });
  
  addParagraph();
  return keyPoints;
};

/**
 * Clean Markdown syntax from a line for matching.
 */
export const cleanMarkdownText = (text) => {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')    // Links
    .replace(/`([^`]+)`/g, '$1')                 // Inline code
    .replace(/~~([^~]+)~~/g, '$1')              // Strikethrough
    .replace(/[*_]/g, '')                        // Bold/Italic
    .replace(/\s+/g, ' ')                        // Unify whitespace
    .trim();
};

/**
 * Calculate match score for text strings.
 */
export const calculateMatchScore = (text1, text2) => {
  text1 = text1.toLowerCase();
  text2 = text2.toLowerCase();
  
  if (text1 === text2) return 1;
  if (text1.includes(text2)) return 0.9;
  if (text2.includes(text1)) return 0.9;
  
  const words1 = text1.split(/\s+/);
  const words2 = text2.split(/\s+/);
  
  const commonWords = words1.filter(word => 
    words2.some(w2 => w2.includes(word) || word.includes(w2))
  );
  
  return commonWords.length / Math.max(words1.length, words2.length);
};

/**
 * Specialized code block match score calculator.
 */
export const calculateCodeBlockMatchScore = (text1, text2) => {
  const normalizeCodeText = (text) => {
    return text.split('\n').map(line => line.trim()).filter(line => line !== '').join(' ');
  };
  
  text1 = normalizeCodeText(text1);
  text2 = normalizeCodeText(text2);
  
  if (text1 === text2) return 1;
  
  const words1 = text1.split(/\s+/);
  const words2 = text2.split(/\s+/);
  
  const matchedWords = words1.filter(w1 => words2.includes(w1));
  return matchedWords.length / Math.max(words1.length, words2.length);
};

/**
 * Finds matching elements in the preview container.
 */
export const findPreviewElements = (keyPoints, previewRef) => {
  const previewElement = previewRef.current;
  if (!previewElement) return [];
  
  const previewContent = previewElement.querySelector('.preview-content');
  if (!previewContent) return [];
  
  return keyPoints.map(keyPoint => {
    let selector;
    switch (keyPoint.type) {
      case 'heading': selector = `h${keyPoint.level}`; break;
      case 'paragraph': selector = 'p'; break;
      case 'list': selector = keyPoint.content.match(/^\d+\./) ? 'ol > li' : 'ul > li'; break;
      case 'codeblock': selector = 'pre code, pre'; break;
      case 'blockquote': selector = 'blockquote'; break;
      case 'hr': selector = 'hr'; break;
      default: return null;
    }
    
    const elements = Array.from(previewContent.querySelectorAll(selector));
    
    if (keyPoint.type === 'paragraph') {
      const cleanedContent = cleanMarkdownText(keyPoint.content);
      const matchedElements = elements.map(el => {
        const elementText = el.textContent.trim();
        const score = calculateMatchScore(elementText, cleanedContent);
        return { element: el, score };
      });
      matchedElements.sort((a, b) => b.score - a.score);
      if (matchedElements[0]?.score > 0.7) {
        return { keyPoint, element: matchedElements[0].element };
      }
      return null;
    }
    
    const matchedElement = elements.find(el => {
      const elementText = el.textContent.trim();
      const kpContent = keyPoint.content.replace(/^[#>*\-+\d.`\s]+/, '').trim();
      return elementText.includes(kpContent) || kpContent.includes(elementText);
    });
    
    return matchedElement ? { keyPoint, element: matchedElement } : null;
  }).filter(item => item !== null);
};
