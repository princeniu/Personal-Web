import { Home } from './home/home';
import { baseMeta } from '~/utils/meta';
import { json } from '@remix-run/cloudflare';
import { getHomeProjects } from '~/data/portfolio.server';

export const loader = () => json({ projects: getHomeProjects('zh') });

export const meta = () => {
  return baseMeta({
    prefix: '牛拙 Prince',
    title: '产品设计 · 人因工程 · AI 产品',
    description: `牛拙 Prince 的作品集。看看我怎样设计 AI 智能体的授权流程、测试电子墨水屏导览器，以及为车机设计语音反馈。`,
    path: '/zh',
    locale: 'zh',
  });
};

export default Home;
