/** @type {import("prettier").Config} */
export default {
  printWidth: 80, // Forces wrapping onto new lines
  tabWidth: 2, // Standard 2-space indent
  useTabs: false,
  trailingComma: "es5",
  bracketSpacing: true,
  semi: false,
  singleQuote: false,
  plugins: ["prettier-plugin-astro"],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
};
