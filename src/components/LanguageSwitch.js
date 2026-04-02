import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const FloatingContainer = styled.div`
  position: fixed;
  top: 15px;
  right: 15px;
  z-index: 1000;
  display: flex;
  gap: 8px;
`;

const LangButton = styled.button`
  background: ${props => props.active ? '#333' : 'transparent'};
  color: ${props => props.active ? '#fff' : '#666'};
  border: 1px solid ${props => props.active ? '#333' : '#ddd'};
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
  backdrop-filter: blur(4px);

  &:hover {
    border-color: #333;
    color: #333;
  }
`;

const LanguageSwitch = ({ language, setLanguage }) => {
  return (
    <FloatingContainer>
      <LangButton 
        active={language === 'zh'} 
        onClick={() => setLanguage('zh')}
      >
        ZH
      </LangButton>
       <LangButton 
        active={language === 'en'} 
        onClick={() => setLanguage('en')}
      >
        EN
      </LangButton>
    </FloatingContainer>
  );
};

export default LanguageSwitch;