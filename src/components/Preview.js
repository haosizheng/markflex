import React from 'react';
import ReactMarkdown from 'react-markdown';
import styled from 'styled-components';

const EditorContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(100vh - 200px);
  min-height: 600px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 20px;
  box-sizing: border-box;
  width: 100%;
  min-width: 400px;
  max-width: 500px;
`;

const SectionTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
`;

const PreviewContainer = styled.div`
  flex: 1;
  padding: 15px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  overflow-y: auto;
  overflow-x: hidden;
  background: #fff;
  color: #000;
  transition: all 0.3s ease;
  position: relative;
  min-width: 0;
  box-sizing: border-box;

  .preview-content {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }
`;

const HeaderCopyButton = styled.button`
  padding: 6px 12px;
  background-color: #1890ff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.1s ease;
  display: flex;
  align-items: center;
  gap: 5px;

  &:hover {
    background-color: #40a9ff;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(24, 144, 255, 0.3);
  }
`;

const HeaderButton = styled(HeaderCopyButton)`
  margin-left: 10px;
`;

const Preview = React.forwardRef(({ markdown, images, t, handleCopy, handleSaveAsImage }, ref) => {
  return (
    <EditorContainer>
      <SectionTitle>
        {t.preview}
        <div style={{ display: 'flex', gap: '10px' }}>
          <HeaderButton onClick={handleSaveAsImage}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            {t.saveAsImage}
          </HeaderButton>
          <HeaderButton onClick={handleCopy}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            {t.copyAll}
          </HeaderButton>
        </div>
      </SectionTitle>
      <PreviewContainer ref={ref} className="preview-content">
        <div className="preview-content">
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
                if (src.startsWith('img-')) {
                  const image = images.find(img => img.id === src);
                  if (image) {
                    return (
                      <img
                        src={image.url}
                        alt={props.alt || `Pasted image ${image.id}`}
                        style={{ display: 'block', margin: '20px auto', maxWidth: '100%' }}
                      />
                    );
                  }
                }
                return (
                  <img
                    {...props}
                    style={{ display: 'block', margin: '20px auto', maxWidth: '100%' }}
                  />
                );
              },
              del: ({ node, ...props }) => (
                <del style={{ textDecoration: 'line-through', opacity: '0.7' }} {...props} />
              )
            }}
          >
            {markdown}
          </ReactMarkdown>
        </div>
      </PreviewContainer>
    </EditorContainer>
  );
});

export default Preview;
