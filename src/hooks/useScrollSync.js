import { useEffect, useRef } from 'react';
import { getMarkdownKeyPoints, findPreviewElements } from '../utils/markdownUtils';

/**
 * Custom hook to handle synchronized scrolling between markdown editor and preview.
 * @param {string} markdown - The markdown content.
 * @param {Object} textareaRef - Ref to the markdown textarea.
 * @param {Object} previewRef - Ref to the preview container.
 */
export const useScrollSync = (markdown, textareaRef, previewRef) => {
  const isScrollingRef = useRef(false);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const throttle = (func, limit) => {
      let inThrottle;
      return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
          func.apply(context, args);
          inThrottle = true;
          setTimeout(() => (inThrottle = false), limit);
        }
      };
    };

    const syncScroll = () => {
      if (isScrollingRef.current) return;

      try {
        isScrollingRef.current = true;
        const textareaElement = textareaRef.current;
        const previewElement = previewRef.current;
        if (!textareaElement || !previewElement) return;

        const cursorPosition = textareaElement.selectionStart;
        const text = textareaElement.value.substring(0, cursorPosition);
        const currentLine = text.split('\n').length - 1;

        const keyPoints = getMarkdownKeyPoints(markdown);
        let closestKeyPoint = null;
        for (let i = keyPoints.length - 1; i >= 0; i--) {
          if (keyPoints[i].lineIndex <= currentLine) {
            closestKeyPoint = keyPoints[i];
            break;
          }
        }

        if (closestKeyPoint) {
          const previewElements = findPreviewElements([closestKeyPoint], previewRef);
          if (previewElements.length > 0 && previewElements[0].element) {
            const element = previewElements[0].element;
            const elementTop = element.offsetTop;
            const scrollTop = Math.max(0, elementTop - 50);
            previewElement.scrollTo({ top: scrollTop, behavior: 'smooth' });
          }
        }
      } finally {
        setTimeout(() => {
          isScrollingRef.current = false;
        }, 100);
      }
    };

    const handleTextareaEvent = throttle(() => {
      syncScroll();
    }, 100);

    textarea.addEventListener('scroll', handleTextareaEvent);
    textarea.addEventListener('click', handleTextareaEvent);
    textarea.addEventListener('keyup', handleTextareaEvent);

    return () => {
      textarea.removeEventListener('scroll', handleTextareaEvent);
      textarea.removeEventListener('click', handleTextareaEvent);
      textarea.removeEventListener('keyup', handleTextareaEvent);
    };
  }, [markdown, textareaRef, previewRef]);

  return { isScrollingRef };
};
