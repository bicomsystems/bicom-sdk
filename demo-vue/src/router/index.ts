import { createRouter, createWebHistory } from 'vue-router';
import Login from '../components/Login.vue';
import CallsView from '../components/CallsView.vue';
import { useSipStore } from '../stores/connection';
import { ConnectionState } from 'bicom-sdk';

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
  const store = useSipStore();
  if (to.name !== 'Login' && store.getConnectionState !== ConnectionState.CONNECTED) {
    return { name: 'Login' };
  }
});

export { router };
