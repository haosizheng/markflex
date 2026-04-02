import React from 'react';
import styled from 'styled-components';
import ButtonGroup from './ButtonGroup';
import { fontFamilies, fontSizeLevels, themeColors } from '../config/styleConfig';

const PanelWrapper = styled.div`
  width: 100%;
  height: 100%;
  padding: 30px;
  background-color: ${props => props.$theme?.panelBg || '#f8f9fa'};
  color: ${props => props.$theme?.text || '#333'};
  border-left: 1px solid ${props => props.$theme?.border || '#eee'};
  box-sizing: border-box;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const SectionTitle = styled.h3`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${props => props.$theme?.text || '#333'};
  opacity: 0.8;
`;

const ColorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  margin-top: 8px;
`;

const ColorDot = styled.button`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid ${props => props.$active ? props.$color : 'transparent'};
  background-color: ${props => props.$color};
  cursor: pointer;
  padding: 0;
  transition: transform 0.2s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: relative;

  &:hover {
    transform: scale(1.2);
  }

  ${props => props.$active && `
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 6px;
      height: 6px;
      background: white;
      border-radius: 50%;
    }
  `}
`;

const CustomColorContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
`;

const ColorInputWrapper = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid ${props => props.$theme?.border || '#ccc'};
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
`;

const ColorInput = styled.input`
  position: absolute;
  width: 150%;
  height: 150%;
  cursor: pointer;
  border: none;
  background: none;
  padding: 0;
  -webkit-appearance: none;
  
  &::-webkit-color-swatch-wrapper {
    padding: 0;
  }
  &::-webkit-color-swatch {
    border: none;
  }
`;

const SwitchRow = styled.label`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
`;

const SwitchBase = styled.div`
  width: 44px;
  height: 24px;
  background: ${props => props.$active ? (props.$accent || '#333') : '#ddd'};
  border-radius: 12px;
  position: relative;
  transition: background 0.3s;

  &::after {
    content: '';
    position: absolute;
    top: 2px;
    left: ${props => props.$active ? '22px' : '2px'};
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    transition: left 0.2s;
    box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  }
`;

const SettingsPanel = ({ t, config, setConfig, theme }) => {
  const updateConfig = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const themeOptions = [
    { id: 'classic', nameKey: 'themeClassic' },
    { id: 'elegant', nameKey: 'themeElegant' },
    { id: 'modern', nameKey: 'themeModern' }
  ];

  return (
    <PanelWrapper $theme={theme}>
      {/* Theme Selection */}
      <Section $theme={theme}>
        <SectionTitle $theme={theme}>{t.theme}</SectionTitle>
        <ButtonGroup 
          options={themeOptions} 
          value={config.theme} 
          onChange={v => updateConfig('theme', v)} 
          t={t}
          accent={config.accentColor}
        />
      </Section>

      {/* Font Selection */}
      <Section $theme={theme}>
        <SectionTitle $theme={theme}>{t.font}</SectionTitle>
        <ButtonGroup 
          options={fontFamilies} 
          value={config.fontId} 
          onChange={v => updateConfig('fontId', v)} 
          t={t}
          accent={config.accentColor}
        />
      </Section>

      {/* Font Size Selection */}
      <Section $theme={theme}>
        <SectionTitle $theme={theme}>{t.fontSize}</SectionTitle>
        <ButtonGroup 
          options={fontSizeLevels} 
          value={config.sizeId} 
          onChange={v => updateConfig('sizeId', v)} 
          t={t}
          accent={config.accentColor}
          noWrap
        />
      </Section>

      {/* Theme Color Selection */}
      <Section $theme={theme}>
        <SectionTitle $theme={theme}>{t.color}</SectionTitle>
        <ColorGrid>
          {themeColors.map(c => (
            <ColorDot 
              key={c.id} 
              $color={c.color} 
              $active={config.accentColor === c.color}
              onClick={() => updateConfig('accentColor', c.color)}
            />
          ))}
        </ColorGrid>
        <CustomColorContainer>
          <SectionTitle $theme={theme} style={{ fontSize: '12px', opacity: 0.6 }}>{t.customColor}</SectionTitle>
          <ColorInputWrapper $theme={theme}>
            <ColorInput 
              type="color" 
              value={config.accentColor} 
              onChange={e => updateConfig('accentColor', e.target.value)}
            />
          </ColorInputWrapper>
        </CustomColorContainer>
      </Section>

      {/* Toggles */}
      <Section $theme={theme} style={{ gap: '20px', marginTop: '10px' }}>
        <SwitchRow onClick={() => updateConfig('isJustified', !config.isJustified)}>
          {t.justify}
          <SwitchBase $active={config.isJustified} $accent={config.accentColor} />
        </SwitchRow>
        <SwitchRow onClick={() => updateConfig('appMode', config.appMode === 'light' ? 'dark' : 'light')}>
          {t.appDarkMode}
          <SwitchBase $active={config.appMode === 'dark'} $accent={config.accentColor} />
        </SwitchRow>
      </Section>
    </PanelWrapper>
  );
};

export default SettingsPanel;
