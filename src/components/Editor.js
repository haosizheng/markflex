import React from 'react';
import styled from 'styled-components';

const EditorWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: ${props => props.theme?.bg || '#fff'};
`;

const StyledTextarea = styled.textarea`
  flex: 1;
  width: 100%;
  padding: 40px;
  border: none;
  resize: none;
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 15px;
  line-height: 1.6;
  background: transparent;
  color: ${props => props.theme?.text || '#333'};
  box-sizing: border-box;
  overflow: auto;
  
  &:focus {
    outline: none;
  }

  &::placeholder {
    color: #999;
    opacity: 0.5;
  }
`;

const Editor = React.forwardRef(({ value, onChange, onPaste, t, theme }, ref) => {
  return (
    <EditorWrapper theme={theme}>
      <StyledTextarea
        ref={ref}
        theme={theme}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onPaste={onPaste}
        placeholder={t.inputPlaceholder}
      />
    </EditorWrapper>
  );
});

export default Editor;
