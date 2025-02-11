import Aura from '@primevue/themes/aura';
import 'primeicons/primeicons.css';
import { Button, Chip, Divider, IconField, InputIcon, InputText, Toolbar, Checkbox } from 'primevue';
import ToastService from 'primevue/toastservice';
import PrimeVue from 'primevue/config';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';

const app = createApp(App);
const pinia = createPinia();

app
  .component('Button', Button)
  .component('Toolbar', Toolbar)
  .component('Chip', Chip)
  .component('InputText', InputText)
  .component('IconField', IconField)
  .component('InputIcon', InputIcon)
  .component('Divider', Divider)
  .component('Checkbox', Checkbox)
  .use(PrimeVue, {
    // Default theme configuration
    theme: {
      preset: Aura,
      options: {
        prefix: 'p',
        darkModeSelector: 'system',
        cssLayer: false,
      },
    },
  })
  .use(ToastService)
  .use(pinia)
  .mount('#app');
