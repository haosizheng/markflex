import React from 'react';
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

const BasicEditorContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
  height: 100%;
  overflow-y: auto;
`;

const TemplateSelector = styled.div`
  margin-bottom: 20px;
  padding: 15px;
  background: #f9f9f9;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
`;

const TemplateSelect = styled.select`
  width: 100%;
  padding: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
  color: #333;
  &:focus { outline: none; border-color: #1890ff; box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.1); }
`;

const StyleSection = styled.div`
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  padding: 15px;
  background: #f9f9f9;
`;

const StyleTitle = styled.h3` margin: 0 0 15px 0; font-size: 16px; color: #333; `;
const StyleLabel = styled.label` min-width: 100px; font-size: 14px; flex-shrink: 0; `;
const StyleRow = styled.div` display: flex; align-items: center; margin-bottom: 10px; gap: 10px; flex-wrap: wrap; `;
const UnitLabel = styled.span` color: #999; margin-left: 5px; `;

const Select = styled.select` padding: 8px; border: 1px solid #e0e0e0; border-radius: 4px; flex: 1; `;
const Input = styled.input` padding: 8px; border: 1px solid #e0e0e0; border-radius: 4px; width: 100%; max-width: 120px; box-sizing: border-box; `;

const ColorPickerInput = styled.div`
  position: relative;
  width: 100%;
  input[type="text"] { width: 100%; padding: 8px; padding-left: 36px; border: 1px solid #e0e0e0; border-radius: 4px; font-size: 14px; }
  input[type="color"] { position: absolute; left: 0; top: 0; width: 30px; height: 100%; border: none; background: none; cursor: pointer; padding: 0; }
`;

const SettingsPanel = ({ 
  t, 
  styleTemplates, 
  currentTemplate, 
  handleTemplateChange, 
  styleConfig, 
  handleStyleChange,
  isValidNumberInput
}) => {
  return (
    <EditorContainer>
      <SectionTitle>{t.formatEditor}</SectionTitle>
      <BasicEditorContainer>
        <TemplateSelector>
          <StyleTitle>{t.styleTemplate}</StyleTitle>
          <TemplateSelect value={currentTemplate} onChange={(e) => handleTemplateChange(e.target.value)}>
            {Object.entries(styleTemplates).map(([key, template]) => (
              <option key={key} value={key}>{t[template.nameKey]}</option>
            ))}
          </TemplateSelect>
        </TemplateSelector>

        {/* Global Settings */}
        <StyleSection>
          <StyleTitle>{t.globalSettings}</StyleTitle>
          <StyleRow>
            <StyleLabel>{t.fontFamily}</StyleLabel>
            <Select value={styleConfig.global.fontFamily} onChange={(e) => handleStyleChange('global', 'fontFamily', e.target.value)}>
              <optgroup label={t.wechatSupported}>
                <option value="'PingFang SC', -apple-system, sans-serif">{t.pingfangSC}</option>
                <option value="'Microsoft YaHei', -apple-system, sans-serif">{t.microsoftYahei}</option>
                <option value="sans-serif">{t.sansSerif}</option>
                <option value="serif">{t.serif}</option>
              </optgroup>
              <optgroup label={t.otherFonts}>
                <option value="'Noto Sans SC', sans-serif">{t.notoSansSC}</option>
                <option value="'Noto Serif SC', serif">{t.notoSerifSC}</option>
                <option value="'Open Sans', sans-serif">{t.openSans}</option>
              </optgroup>
            </Select>
          </StyleRow>
          <StyleRow>
            <StyleLabel>{t.letterSpacing}</StyleLabel>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input type="text" value={styleConfig.global.letterSpacing.replace('px', '')} 
                onChange={(e) => isValidNumberInput(e.target.value) && handleStyleChange('global', 'letterSpacing', e.target.value)} />
              <UnitLabel>px</UnitLabel>
            </div>
          </StyleRow>
          <StyleRow>
            <StyleLabel>{t.lineHeight}</StyleLabel>
            <Input type="text" value={styleConfig.global.lineHeight} 
              onChange={(e) => isValidNumberInput(e.target.value) && handleStyleChange('global', 'lineHeight', e.target.value)} />
          </StyleRow>
          <StyleRow>
            <StyleLabel>{t.paragraphSpacing}</StyleLabel>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input type="text" value={styleConfig.global.paragraphSpacing.replace('px', '')} 
                onChange={(e) => isValidNumberInput(e.target.value) && handleStyleChange('global', 'paragraphSpacing', e.target.value)} />
              <UnitLabel>px</UnitLabel>
            </div>
          </StyleRow>
        </StyleSection>

        {/* Headings */}
        <StyleSection>
          <StyleTitle>{t.headings}</StyleTitle>
          <StyleRow>
            <StyleLabel>{t.color}</StyleLabel>
            <ColorPickerInput>
              <input type="color" value={styleConfig.global.headingColor} onChange={(e) => handleStyleChange('global', 'headingColor', e.target.value)} />
              <input type="text" value={styleConfig.global.headingColor} onChange={(e) => handleStyleChange('global', 'headingColor', e.target.value)} />
            </ColorPickerInput>
          </StyleRow>
          <StyleRow>
            <StyleLabel>{t.size}</StyleLabel>
            <Select value={styleConfig.global.headingSize} onChange={(e) => handleStyleChange('global', 'headingSize', e.target.value)}>
              <option value="large">{t.large}</option>
              <option value="medium">{t.medium}</option>
              <option value="small">{t.small}</option>
            </Select>
          </StyleRow>
        </StyleSection>

        {/* Paragraph */}
        <StyleSection>
          <StyleTitle>{t.paragraph}</StyleTitle>
          <StyleRow>
            <StyleLabel>{t.color}</StyleLabel>
            <ColorPickerInput>
              <input type="color" value={styleConfig.paragraph.color} onChange={(e) => handleStyleChange('paragraph', 'color', e.target.value)} />
              <input type="text" value={styleConfig.paragraph.color} onChange={(e) => handleStyleChange('paragraph', 'color', e.target.value)} />
            </ColorPickerInput>
          </StyleRow>
          <StyleRow>
            <StyleLabel>{t.fontSize}</StyleLabel>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Input type="text" value={styleConfig.paragraph.fontSize.replace('px', '')} 
                onChange={(e) => isValidNumberInput(e.target.value) && handleStyleChange('paragraph', 'fontSize', e.target.value)} />
              <UnitLabel>px</UnitLabel>
            </div>
          </StyleRow>
        </StyleSection>

        {/* Bold Text */}
        <StyleSection>
          <StyleTitle>{t.boldText}</StyleTitle>
          <StyleRow>
            <StyleLabel>{t.color}</StyleLabel>
            <ColorPickerInput>
              <input type="color" value={styleConfig.bold.color} onChange={(e) => handleStyleChange('bold', 'color', e.target.value)} />
              <input type="text" value={styleConfig.bold.color} onChange={(e) => handleStyleChange('bold', 'color', e.target.value)} />
            </ColorPickerInput>
          </StyleRow>
        </StyleSection>

        {/* Blockquote */}
        <StyleSection>
          <StyleTitle>{t.blockquote}</StyleTitle>
          <StyleRow>
            <StyleLabel>{t.borderColor}</StyleLabel>
            <ColorPickerInput>
              <input type="color" value={styleConfig.blockquote.borderColor} onChange={(e) => handleStyleChange('blockquote', 'borderColor', e.target.value)} />
              <input type="text" value={styleConfig.blockquote.borderColor} onChange={(e) => handleStyleChange('blockquote', 'borderColor', e.target.value)} />
            </ColorPickerInput>
          </StyleRow>
          <StyleRow>
            <StyleLabel>{t.backgroundColor}</StyleLabel>
            <ColorPickerInput>
              <input type="color" value={styleConfig.blockquote.backgroundColor} onChange={(e) => handleStyleChange('blockquote', 'backgroundColor', e.target.value)} />
              <input type="text" value={styleConfig.blockquote.backgroundColor} onChange={(e) => handleStyleChange('blockquote', 'backgroundColor', e.target.value)} />
            </ColorPickerInput>
          </StyleRow>
        </StyleSection>
      </BasicEditorContainer>
    </EditorContainer>
  );
};

export default SettingsPanel;
