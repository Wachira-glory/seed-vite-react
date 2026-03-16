import { useUiStore } from '@/stores/uiStore'

export function useModal() {
  const openDialog = useUiStore((state) => state.openDialog)
  const closeDialog = useUiStore((state) => state.closeDialog)

  return {
    openModal: openDialog,
    closeModal: closeDialog
  }
}
