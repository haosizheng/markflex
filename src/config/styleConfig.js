// 标题大小预设
export const headingSizePresets = {
  large: {
    h1: '32px',
    h2: '28px',
    h3: '24px'
  },
  medium: {
    h1: '28px',
    h2: '24px',
    h3: '20px'
  },
  small: {
    h1: '24px',
    h2: '20px',
    h3: '16px'
  }
};

// 默认值配置
export const defaultValues = {
  global: {
    fontFamily: "SimSun, serif",
    letterSpacing: '0px',
    lineHeight: '1.6',
    paragraphSpacing: '16px',
    headingAlign: 'left',
    headingColor: '#000000',
    headingSize: 'medium'
  },
  paragraph: {
    color: '#000000',
    fontSize: '16px',
  },
  bold: {
    color: '#000000',
  },
  blockquote: {
    color: '#666666',
    fontSize: '16px',
    borderColor: '#cccccc',
    backgroundColor: '#f9f9f9'
  },
  code: {
    color: '#333333',
    fontSize: '14px',
    backgroundColor: '#f5f5f5',
    fontFamily: "'Monaco', monospace"
  }
};

// 样式模板配置
export const styleTemplates = {

  cleanMinimal: {
    nameKey: "templateCleanMinimal",
    styles: {
      global: {
        fontFamily: "'Microsoft YaHei', -apple-system, sans-serif",
        letterSpacing: "0.5px",
        lineHeight: "1.75",
        paragraphSpacing: "24px",
        headingAlign: "center",
        headingColor: "#000000",
        headingSize: "medium"
      },
      paragraph: { color: '#333333', fontSize: '15px' },
      bold: { color: '#000000' },
      blockquote: {
        color: '#555555',
        fontSize: '15px',
        borderColor: '#cccccc',
        backgroundColor: '#f9f9f9'
      },
      code: {
        color: '#333333',
        fontSize: '14px',
        backgroundColor: '#f5f5f5',
        fontFamily: "'Microsoft YaHei', monospace"
      }
    }
  },

  default: {
    nameKey: "templateDefault",
    styles: {
      global: {
        fontFamily: "'Microsoft YaHei', -apple-system, sans-serif",
        letterSpacing: "0.5px",
        lineHeight: "1.75",
        paragraphSpacing: "16px",
        headingAlign: "left",
        headingColor: "#2c3e50",
        headingSize: "medium"
      },
      paragraph: { color: '#333333', fontSize: '15px' },
      bold: { color: '#2c3e50' },
      blockquote: {
        color: '#666666',
        fontSize: '15px',
        borderColor: '#dcdcdc',
        backgroundColor: '#eef1f5'
      },
      code: {
        color: '#333333',
        fontSize: '14px',
        backgroundColor: '#eef1f5',
        fontFamily: "'Microsoft YaHei', monospace"
      }
    }
  },

  techPro: {
    nameKey: "templateTechPro",
    styles: {
      global: {
        fontFamily: "'Microsoft YaHei', -apple-system, sans-serif",
        letterSpacing: "0.2px",
        lineHeight: "1.6",
        paragraphSpacing: "20px",
        headingAlign: "left",
        headingColor: "#0066cc",
        headingSize: "medium"
      },
      paragraph: { color: '#333333', fontSize: '15px' },
      bold: { color: '#0066cc' },
      blockquote: {
        color: '#555555',
        fontSize: '14px',
        borderColor: '#0066cc',
        backgroundColor: '#e6f0fa'
      },
      code: {
        color: '#0066cc',
        fontSize: '14px',
        backgroundColor: '#e6f0fa',
        fontFamily: "'Microsoft YaHei', monospace"
      }
    }
  },


  modernBusiness: {
    nameKey: "templateModernBusiness",
    styles: {
      global: {
        fontFamily: "'PingFang SC', -apple-system, sans-serif",
        letterSpacing: "0.2px",
        lineHeight: "1.7",
        paragraphSpacing: "20px",
        headingAlign: "left",
        headingColor: "#1a365d",
        headingSize: "medium"
      },
      paragraph: { color: '#2d3748', fontSize: '15px' },
      bold: { color: '#1a365d' },
      blockquote: {
        color: '#4a5568',
        fontSize: '15px',
        borderColor: '#1a365d',
        backgroundColor: '#e2eaf2'
      },
      code: {
        color: '#1a365d',
        fontSize: '14px',
        backgroundColor: '#e2eaf2',
        fontFamily: "'PingFang SC', monospace"
      }
    }
  },


  minimalDark: {
    nameKey: "templateMinimalDark",
    styles: {
      global: {
        fontFamily: "'PingFang SC', -apple-system, sans-serif",
        letterSpacing: "0.2px",
        lineHeight: "1.6",
        paragraphSpacing: "20px",
        headingAlign: "left",
        headingColor: "#e2e8f0",
        headingSize: "medium",
        backgroundColor: "#1a202c"
      },
      paragraph: { color: '#cbd5e0', fontSize: '15px' },
      bold: { color: '#e2e8f0' },
      blockquote: {
        color: '#a0aec0',
        fontSize: '15px',
        borderColor: '#2d3748',
        backgroundColor: '#3a4556'
      },
      code: {
        color: '#e2e8f0',
        fontSize: '14px',
        backgroundColor: '#3a4556',
        fontFamily: "'PingFang SC', monospace"
      }
    }
  },

  chineseStyle: {
    nameKey: "templateChineseStyle",
    styles: {
      global: {
        fontFamily: "serif",
        letterSpacing: "1px",
        lineHeight: "2",
        paragraphSpacing: "24px",
        headingAlign: "center",
        headingColor: "#8b4513",
        headingSize: "large"
      },
      paragraph: { color: '#333333', fontSize: '16px' },
      bold: { color: '#8b4513' },
      blockquote: {
        color: '#8b4513',
        fontSize: '16px',
        borderColor: '#d2691e',
        backgroundColor: '#f5e8d7'
      },
      code: {
        color: '#8b4513',
        fontSize: '15px',
        backgroundColor: '#f5e8d7',
        fontFamily: "'Microsoft YaHei', monospace"
      }
    }
  },




};