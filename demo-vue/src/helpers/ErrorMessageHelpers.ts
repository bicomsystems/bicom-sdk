import { NotConnectedError, AlreadyDisconnectedError } from '@bicomsystems/bicom-sdk';
import { ToastServiceMethods } from 'primevue';

export function checkIfErrorHasMessage(err: unknown) {
  return err && typeof err === 'object' && 'message' in err && typeof err.message === 'string';
}

export function checkIsValidError(value: unknown): value is NotConnectedError | AlreadyDisconnectedError {
  return typeof value === 'object' && value !== null && 'message' in value;
}

export function showErrorToast(toastService: ToastServiceMethods, message?: string) {
  toastService.add({
    severity: 'error',
    summary: 'Error',
    detail: message || 'Unknown error!',
    life: 2000,
  });
}
