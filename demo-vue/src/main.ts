import Aura from '@primeuix/themes/aura';
import 'primeicons/primeicons.css';
import {
  Button,
  Chip,
  Divider,
  IconField,
  InputIcon,
  InputText,
  Toolbar,
  Checkbox,
  Select,
  Message,
  Avatar,
  OverlayBadge,
  InputNumber,
  RadioButton,
  VirtualScroller,
  FileUpload,
} from 'primevue';
import DialogService from 'primevue/dialogservice';
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import PrimeVue from 'primevue/config';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { router } from './router';
import { definePreset } from '@primeuix/themes';
import Dialog from 'primevue/dialog';

const app = createApp(App);
const pinia = createPinia();

const themePreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{sky.50}',
      100: '{sky.100}',
      200: '{sky.200}',
      300: '{sky.300}',
      400: '{sky.400}',
      500: '{sky.500}',
      600: '{sky.600}',
      700: '{sky.700}',
      800: '{sky.800}',
      900: '{sky.900}',
      950: '{sky.950}',
    },
  },
});

app
  .component('Button', Button)
  .component('Toolbar', Toolbar)
  .component('Chip', Chip)
  .component('InputText', InputText)
  .component('IconField', IconField)
  .component('InputIcon', InputIcon)
  .component('Divider', Divider)
  .component('Checkbox', Checkbox)
  .component('Dialog', Dialog)
  .component('Select', Select)
  .component('Message', Message)
  .component('Avatar', Avatar)
  .component('OverlayBadge', OverlayBadge)
  .component('InputNumber', InputNumber)
  .component('RadioButton', RadioButton)
  .component('VirtualScroller', VirtualScroller)
  .component('FileUpload', FileUpload)
  .use(PrimeVue, {
    // Default theme configuration
    theme: {
      preset: themePreset,
      options: {
        prefix: 'p',
        darkModeSelector: 'system',
        cssLayer: false,
      },
    },
  })
  .use(ToastService)
  .use(DialogService)
  .use(ConfirmationService)
  .use(pinia)
  .use(router)
  .mount('#app');
