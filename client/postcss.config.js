export default {
  plugins: {
    '@tailwindcss/postcss': {
      // 明確告訴 Tailwind 設定檔路徑（專案根目錄）
      config: './tailwind.config.js',
    },
  },
}

