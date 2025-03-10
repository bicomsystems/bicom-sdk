<template>
  <div class="login-wrapper">
    <ConnectionManager @connect="connect" />
  </div>
</template>
<script setup lang="ts">
import { NotConnectedError } from 'bicom-sdk';
import { useToast } from 'primevue/usetoast';
import { computed } from 'vue';
import { checkIfErrorHasMessage, checkIsValidError, showErrorToast } from '../helpers/ErrorMessageHelpers';
import { useSipStore } from '../stores/connection';
import ConnectionManager from './ConnectionManager.vue';

const store = useSipStore();
const toast = useToast();

const sdk = computed(() => {
  return store.getSdkInstance;
});

function connect(authData: { host: string; email: string; password: string }) {
  try {
    if (!sdk.value) {
      return;
    }
    sdk.value.connect(authData.email, authData.password, authData.host);
  } catch (err: unknown) {
    if (checkIsValidError(err)) {
      const error: NotConnectedError = err;
      if (checkIfErrorHasMessage(error)) {
        showErrorToast(toast, error.message);
      }
    }
  }
}
</script>

<style lang="scss" scoped>
div.login-wrapper {
  width: 100%;
  height: 80%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
