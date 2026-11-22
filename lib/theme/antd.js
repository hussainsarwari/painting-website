export const antdTheme = {
  token: {
    colorPrimary: "#C45C26",
    colorInfo: "#0C2340",
    colorText: "#0C2340",
    colorTextSecondary: "rgba(12, 35, 64, 0.65)",
    colorBgBase: "#ffffff",
    colorBgContainer: "#ffffff",
    colorBorder: "rgba(12, 35, 64, 0.15)",
    colorBorderSecondary: "rgba(12, 35, 64, 0.12)",
    borderRadius: 2,
    fontFamily: "var(--font-sans), system-ui, sans-serif",
    controlHeight: 44,
  },
  components: {
    Button: {
      primaryColor: "#ffffff",
      defaultBorderColor: "#0C2340",
      defaultColor: "#0C2340",
      borderRadius: 2,
      fontWeight: 500,
    },
    Input: {
      activeBorderColor: "#C45C26",
      hoverBorderColor: "#0C2340",
    },
    Select: {
      optionSelectedBg: "rgba(196, 92, 38, 0.12)",
    },
    Collapse: {
      headerBg: "transparent",
      contentBg: "transparent",
    },
    Drawer: {
      colorBgElevated: "#ffffff",
    },
    Message: {
      contentBg: "#ffffff",
    },
  },
};
