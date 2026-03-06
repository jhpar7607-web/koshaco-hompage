module.exports = ({ env }) => {
  const plugins = [
    require('tailwindcss'),
    require('autoprefixer'),
  ];

  if (env === 'production') {
    plugins.push(require('cssnano')({ preset: 'default' }));
  }

  return { plugins };
};
