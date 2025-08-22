// 主题管理工具
export type Theme = "system" | "light" | "dark";

class ThemeManager {
  private currentTheme: Theme = "system";
  private autoTheme: boolean = false;
  private enableAnimations: boolean = true;

  constructor() {
    this.loadThemeSettings();
    this.applyTheme();
  }

  // 加载主题设置
  private loadThemeSettings() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme && this.isValidTheme(savedTheme)) {
      this.currentTheme = savedTheme as Theme;
    }

    const savedAutoTheme = localStorage.getItem("autoTheme");
    if (savedAutoTheme) {
      this.autoTheme = savedAutoTheme === "true";
    }

    const savedAnimations = localStorage.getItem("enableAnimations");
    if (savedAnimations) {
      this.enableAnimations = savedAnimations === "true";
    }
  }

  // 验证主题是否有效
  private isValidTheme(theme: string): theme is Theme {
    return ["system", "light", "dark"].includes(theme);
  }

  // 获取当前主题
  getCurrentTheme(): Theme {
    return this.currentTheme;
  }

  // 获取自动主题状态
  getAutoTheme(): boolean {
    return this.autoTheme;
  }

  // 获取动画状态
  getAnimationsEnabled(): boolean {
    return this.enableAnimations;
  }

  // 设置主题
  setTheme(theme: Theme) {
    this.currentTheme = theme;
    localStorage.setItem("theme", theme);
    this.applyTheme();
  }

  // 设置自动主题
  setAutoTheme(enabled: boolean) {
    this.autoTheme = enabled;
    localStorage.setItem("autoTheme", enabled.toString());
    if (enabled) {
      this.applyTheme();
    }
  }

  // 设置动画
  setAnimationsEnabled(enabled: boolean) {
    this.enableAnimations = enabled;
    localStorage.setItem("enableAnimations", enabled.toString());
  }

  // 应用主题到文档
  applyTheme() {
    const html = document.documentElement;

    let effectiveTheme: "light" | "dark" = "light";

    if (this.currentTheme === "light") {
      effectiveTheme = "light";
    } else if (this.currentTheme === "dark") {
      effectiveTheme = "dark";
    } else if (this.currentTheme === "system") {
      // 系统默认：根据系统偏好设置
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        effectiveTheme = "dark";
      } else {
        effectiveTheme = "light";
      }
    }

    // 使用 Tailwind v4 data-theme 机制
    html.setAttribute("data-theme", effectiveTheme);

    // 设置动画类
    if (this.enableAnimations) {
      html.classList.add("animations-enabled");
    } else {
      html.classList.remove("animations-enabled");
    }

    console.log("应用主题:", effectiveTheme);
  }

  // 监听系统主题变化
  watchSystemTheme() {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (e: MediaQueryListEvent) => {
      if (this.currentTheme === "system") {
        this.applyTheme();
      }
    };

    // 添加监听器
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      // 兼容旧版浏览器
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }
}

// 创建单例实例
export const themeManager = new ThemeManager();

// 主题切换组合函数
export const useTheme = () => {
  return {
    currentTheme: themeManager.getCurrentTheme(),
    autoTheme: themeManager.getAutoTheme(),
    animationsEnabled: themeManager.getAnimationsEnabled(),
    setTheme: themeManager.setTheme.bind(themeManager),
    setAutoTheme: themeManager.setAutoTheme.bind(themeManager),
    setAnimationsEnabled: themeManager.setAnimationsEnabled.bind(themeManager),
    applyTheme: themeManager.applyTheme.bind(themeManager),
  };
};
