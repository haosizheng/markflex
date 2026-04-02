import React from 'react';
import styled from 'styled-components';

const GroupContainer = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 8px;
`;

const OptionButton = styled.button`
  flex: 1;
  min-width: 60px;
  padding: 8px 4px;
  background: ${props => props.active ? props.accent || '#333' : 'transparent'};
  color: ${props => props.active ? '#fff' : '#666'};
  border: 1px solid ${props => props.active ? props.accent || '#333' : '#ddd'};
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;

  &:hover {
    border-color: ${props => props.accent || '#333'};
    color: ${props => props.active ? '#fff' : '#333'};
  }
`;

const ButtonGroup = ({ options, value, onChange, t, accent }) => {
  return (
    <GroupContainer>
      {options.map(opt => (
        <OptionButton
          key={opt.id}
          active={value === opt.id}
          onClick={() => onChange(opt.id)}
          accent={accent}
        >
          {t[opt.nameKey] || opt.label || opt.id}
        </OptionButton>
      ))}
    </GroupContainer>
  );
};

export default ButtonGroup;
