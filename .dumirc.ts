import { defineConfig } from 'dumi';
const repo ='react-test-com'
export default defineConfig({
  mode: 'site',
  base: process.env.NODE_ENV === 'production' ? `/${repo}/` : '/',
  publicPath: process.env.NODE_ENV === 'production' ? `/${repo}/` : '/',
  themeConfig: {
    name: 'gdReactCom',
       nav: [ // 配置导航
      { title: '指南', link: '/guide' },
      // { title: '组件', link: '/components/button' }, // 假设你有一个Button组件
    ],
  },
});
