<template>
  <div class="content-wrapper">
    <Dialog v-model:visible="visible" modal header="Add phone number">
      <div class="set-phone-number-dialog">
        <InputText v-model="name" class="input-box" autocomplete="off" placeholder="Enter name" />
        <InputText v-model="number" class="input-box" autocomplete="off" placeholder="Enter number" />
        <Button label="Save" severity="success" @click="setMobilePhone"></Button>
      </div>
    </Dialog>
    <div class="add-phone-number-wrapper">
      <Button label="Add new phone number" icon="pi pi-plus" @click="addMobilePhone"></Button>
    </div>
    <Divider />
    <div v-for="(mobilePhone, index) in mobilePhones" :key="index">
      <MobilePhoneComponent :mobile-phone="mobilePhone" @edit="editMobilePhone" @delete="deleteMobilePhone"></MobilePhoneComponent>
      <Divider />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSdkStore } from '../../stores/connection';
import MobilePhoneComponent from './MobilePhoneComponent.vue';
import { MobilePhone, NotConnectedError } from '@bicomsystems/bicom-sdk';
import { checkIsValidError, checkIfErrorHasMessage, showErrorToast } from '../../helpers/ErrorMessageHelpers';
import { useToast } from 'primevue';

const store = useSdkStore();
const toast = useToast();
const mobilePhones = computed(() => {
  return store.getMobilePhones;
});
const visible = ref(false);
const name = ref('');
const number = ref('');
let selectedMobilePhone: MobilePhone | undefined;

function addMobilePhone() {
  selectedMobilePhone = undefined;
  name.value = '';
  number.value = '';
  visible.value = true;
}

function editMobilePhone(mobilePhone: MobilePhone) {
  selectedMobilePhone = mobilePhone;
  name.value = mobilePhone.name;
  number.value = mobilePhone.number;
  visible.value = true;
}

function deleteMobilePhone(mobilePhone: MobilePhone) {
  const phones = mobilePhones.value.filter((phone) => {
    if (phone.name === mobilePhone.name && phone.number === mobilePhone.number) {
      return;
    }
    return phone;
  });
  store.getSdkInstance.setMobilePhones(phones).catch((err) => {
    showErrorToast(toast, err.message);
  });
}

function setMobilePhone() {
  visible.value = false;
  let phones: MobilePhone[];
  if (selectedMobilePhone) {
    phones = mobilePhones.value.map((phone: MobilePhone) => {
      if (phone.number === selectedMobilePhone?.number && phone.name === selectedMobilePhone.name) {
        return {
          name: name.value,
          number: number.value,
        };
      }
      return phone;
    });
  } else {
    phones = mobilePhones.value;
    phones.push({
      name: name.value,
      number: number.value,
    });
  }
  store.getSdkInstance.setMobilePhones(phones).catch((err) => {
    showErrorToast(toast, err.message);
  });
}
</script>

<style lang="scss" scoped>
div.content-wrapper {
  display: flex;
  gap: 15px;
  flex-direction: column;
}
div.add-phone-number-wrapper {
  display: flex;
  width: 100%;
  direction: row;
  justify-content: flex-end;
  align-content: center;
}
div.set-phone-number-dialog {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
</style>
