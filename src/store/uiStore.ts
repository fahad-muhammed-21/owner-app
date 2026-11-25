import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemeMode = 'system' | 'light' | 'dark';

interface UIState {
  theme: ThemeMode;
  hideAmountsOnBackground: boolean;
  isAppHidden: boolean;
  installBannerDismissed: boolean;
  dateSheetOpen: boolean;

  setTheme: (theme: ThemeMode) => void;
  setHideAmountsOnBackground: (value: boolean) => void;
  setAppHidden: (hidden: boolean) => void;
  dismissInstallBanner: () => void;
  setDateSheetOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'system',
      hideAmountsOnBackground: true,
      isAppHidden: false,
      installBannerDismissed: false,
      dateSheetOpen: false,

      setTheme: (theme) => set({ theme }),
      setHideAmountsOnBackground: (value) => set({ hideAmountsOnBackground: value }),
      setAppHidden: (hidden) => set({ isAppHidden: hidden }),
      dismissInstallBanner: () => set({ installBannerDismissed: true }),
      setDateSheetOpen: (open) => set({ dateSheetOpen: open }),
    }),
    {
      name: 'olive_ui_settings',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        hideAmountsOnBackground: state.hideAmountsOnBackground,
        installBannerDismissed: state.installBannerDismissed,
      }),
    }
  )
);
