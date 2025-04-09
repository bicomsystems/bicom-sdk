import { createRouter, createWebHistory } from 'vue-router';
import Login from '../components/Login.vue';
import CallsView from '../components/CallsView.vue';
import { useSdkStore } from '../stores/connection';
import { PwpConnectionState } from '@bicomsystems/bicom-sdk';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: CallsView,
    },
    {
      path: '/login',
      name: 'Login',
      component: Login,
    },
  ],
});

router.beforeEach((to) => {
  const store = useSdkStore();
  if (to.name !== 'Login' && store.pwpConnectionState.state !== PwpConnectionState.CONNECTED) {
    return { name: 'Login' };
  }
});

export { router };
