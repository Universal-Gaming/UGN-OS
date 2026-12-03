const colors = {
  background: "#080d22",
  fileEntry: {
    background: "hsla(190, 30%, 72%, 25%)",
    backgroundFocused: "hsla(190, 60%, 72%, 35%)",
    backgroundFocusedHover: "hsla(190, 90%, 72%, 30%)",
    border: "hsla(190, 30%, 72%, 30%)",
    borderFocused: "hsla(190, 60%, 72%, 35%)",
    borderFocusedHover: "hsla(190, 90%, 72%, 40%)",
    text: "#FFF",
    textShadow: `
      0 0 1px rgba(0, 0, 0, 75%),
      0 0 2px rgba(0, 0, 0, 50%),

      0 1px 1px rgba(0, 0, 0, 75%),
      0 1px 2px rgba(0, 0, 0, 50%),

      0 2px 1px rgba(0, 0, 0, 75%),
      0 2px 2px rgba(0, 0, 0, 50%)`,
  },
  highlight: "hsla(190, 100%, 72%, 90%)",
  progress: "hsla(113, 78%, 56%, 90%)",
  progressBackground: "hsla(104, 22%, 45%, 70%)",
  progressBarRgb: "rgb(6, 176, 37)",
  selectionHighlight: "hsla(190, 100%, 45%, 90%)",
  selectionHighlightBackground: "hsla(190, 100%, 45%, 30%)",
  taskbar: {
    active: "hsla(265, 65%, 35%, 85%)",
    activeForeground: "hsla(0, 0%, 40%, 70%)",
    ai: {
      balanced: ["rgb(112, 203, 255)", "rgb(40, 112, 234)", "rgb(0, 95, 184)"],
      creative: [
        "rgb(215, 167, 187)",
        "rgb(145, 72, 135)",
        "rgb(139, 37, 126)",
      ],
      precise: ["rgb(167, 224, 235)", "rgb(0, 104, 128)", "rgb(0, 83, 102)"],
    },
    background: "hsla(235, 55%, 12%, 92%)",
    button: {
      color: "#FFF",
    },
    foreground: "hsla(0, 0%, 35%, 70%)",
    foregroundHover: "hsla(0, 0%, 45%, 70%)",
    foregroundProgress: "hsla(104, 22%, 45%, 30%)",
    hover: "hsla(0, 0%, 25%, 70%)",
    peekBorder: "hsla(0, 0%, 50%, 50%)",
  },
  text: "rgba(255, 255, 255, 90%)",
  titleBar: {
    background: "rgb(24, 19, 54)",
    backgroundHover: "rgb(53, 35, 94)",
    backgroundInactive: "rgb(26, 29, 52)",
    buttonInactive: "rgb(128, 128, 128)",
    closeHover: "rgb(232, 17, 35)",
    text: "rgb(255, 255, 255)",
    textInactive: "rgb(170, 170, 170)",
  },
  window: {
    background: "#808080",
    outline: "hsla(190, 90%, 55%, 65%)",
    outlineInactive: "hsla(260, 35%, 35%, 100%)",
    shadow: "0 0 14px 0 rgba(0, 0, 0, 50%)",
    shadowInactive: "0 0 10px 0 rgba(0, 0, 0, 45%)",
  },
};

export default colors;
