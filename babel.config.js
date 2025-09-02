module.exports = {
  presets: ['babel-preset-expo'],
  plugins: [
    ['react-native-web', { commonjs: true }]
  ],
  env: {
    web: {
      presets: [
        '@babel/preset-env',
        '@babel/preset-react',
        '@babel/preset-typescript'
      ]
    }
  }
};
