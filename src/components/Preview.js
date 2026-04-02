import React from 'react';
import ReactMarkdown from 'react-markdown';
import styled from 'styled-components';

const PreviewWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: ${props => props.theme?.bg || '#fff'};
  position: relative;
  overflow: hidden;
`;

const FloatingToolbar = styled.div`
  position: absolute;
  top: 15px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 15px;
  background: ${props => props.theme?.panelBg || 'rgba(255,255,255,0.9)'};
  padding: 6px 20px;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  z-index: 100;
  backdrop-filter: blur(8px);
  border: 1px solid ${props => props.theme?.border || '#eee'};
  transition: all 0.3s ease;
  
  &:hover {
    opacity: 1;
  }
`;

const ToolbarButton = styled.button`
  background: transparent;
  border: none;
  color: ${props => props.theme?.text || '#666'};
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 4px;
  white-space: nowrap;
  
  &:hover {
    background: rgba(0,0,0,0.05);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const ScrollContainer = styled.div`
  flex: 1;
  padding: 60px 40px;
  overflow-y: auto;
  box-sizing: border-box;
`;

const PreviewContent = styled.div`
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
`;

const Preview = React.forwardRef(({ markdown, images, t, handleCopy, handleSaveAsImage, theme }, ref) => {
  return (
    <PreviewWrapper theme={theme}>
      <FloatingToolbar theme={theme}>
        <ToolbarButton theme={theme} onClick={handleSaveAsImage}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
          {t.saveAsImage}
        </ToolbarButton>
        <ToolbarButton theme={theme} onClick={handleCopy}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
          {t.copyAll}
        </ToolbarButton>
      </FloatingToolbar>
      <ScrollContainer ref={ref}>
        <PreviewContent className="preview-content">
          <ReactMarkdown
            components={{
              p: ({ node, ...props }) => {
                const text = props.children[0];
                if (typeof text === 'string' && text.includes('\n')) {
                  return (
                    <p style={{ backgroundColor: 'transparent' }}>
                      {text.split('\n').map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          {i < text.split('\n').length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                  );
                }
                return <p {...props} />;
              },
              img: ({ node, ...props }) => {
                const src = props.src || '';
                const image = images.find(img => img.id === src);
                return (
                  <img
                    src={image ? image.url : src}
                    alt={props.alt || ''}
                    style={{ display: 'block', margin: '20px auto', maxWidth: '100%' }}
                  />
                );
              }
            }}
          >
            {markdown}
          </ReactMarkdown>
        </PreviewContent>
      </ScrollContainer>
    </PreviewWrapper>
  );
});

export default Preview;
