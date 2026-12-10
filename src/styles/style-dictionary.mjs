export default {
  source: ["src/styles/tokens-theme.mjs"],
  include: ["src/styles/tokens-primitives.mjs"],
  hooks: {
    transforms: {
      clamp: {
        type: "value",
        transitive: true,
        filter: (token) => !!token.value.min,
        transform: ({ value }) => {
          const max =
            typeof value.max === "string"
              ? Number.parseFloat(value.max)
              : value.max;
          return `clamp(${value.min}, ${((max / 1536) * 1000).toFixed(3)}vw, ${value.max})`;
        },
      },
    },
    filters: {
      exclude: (token) => !!token.isSource,
    },
  },
  platforms: {
    css: {
      transforms: ["clamp"],

      transformGroup: "css",
      buildPath: "src/styles/",
      files: [
        {
          destination: "variables.css",
          format: "css/variables",
          options: { showFileHeader: false },
          filter: "exclude",
        },
      ],
    },
  },
};
