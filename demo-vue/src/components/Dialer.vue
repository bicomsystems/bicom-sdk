<template>
  <div>
    <div class="content-wrapper">
      <InputText v-model="number" type="text" placeholder="Number to dial" @keyup.enter="call" />
      <Button :disabled="!number.length" label="Call" icon="pi pi-phone" @click="call" />
      <div class="use-callback-wrapper">
        <Checkbox v-model="useCallback" inputId="use-callback" value="Use callback" binary />
        <label for="use-callback"> Use callback </label>
        <Select
          v-show="useCallback"
          v-model="selectedNumber"
          :options="mobilePhonesWithLabel"
          optionLabel="label"
          placeholder="Select number"
          class="callback-number-dropdown"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useSdkStore } from '../stores/connection';
import { MobilePhone } from '@bicomsystems/bicom-sdk';
import { showErrorToast } from '../helpers/ErrorMessageHelpers';
import { useToast } from 'primevue';

type MobilePhoneWithLabel = {
  mobilePhone: MobilePhone;
  label: string;
};

const emit = defineEmits(['call']);
const store = useSdkStore();
const toast = useToast();
const number = ref('');
const useCallback = ref(false);
const selectedNumber = ref<MobilePhoneWithLabel>();
const mobilePhones = computed<MobilePhone[]>(() => {
  return store.getMobilePhones;
});

const mobilePhonesWithLabel = ref<MobilePhoneWithLabel[]>();

watch(
  mobilePhones,
  (phones) => {
    const phonesWithLabel = phones.map((phone) => {
      return {
        mobilePhone: phone,
        label: phone.number + ' ' + phone.name,
      };
    });
    mobilePhonesWithLabel.value = phonesWithLabel;
  },
  { immediate: true },
);

function call() {
  if (useCallback.value && selectedNumber.value) {
    store.getSdkInstance.makeCallWithCallback(selectedNumber.value.mobilePhone.number, number.value).catch((err) => {
      showErrorToast(toast, err.message);
    });
    return;
  }

  emit('call', number.value);
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  gap: 15px;
  align-items: center;
}
div.use-callback-wrapper {
  display: flex;
  gap: 10px;
  align-items: center;
}

div.callback-number-dropdown {
  width: 250px;
}
</style>
