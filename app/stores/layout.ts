import { defineStore } from 'pinia'
import type { NavigationMenuItem, DropdownMenuItem } from '@nuxt/ui'
// import { useAuthStore } from './auth'

export const useLayoutStore = defineStore('layoutStore', () => {
  // --- STATE ---
  const websiteTitle = ref('Website Title')
  const navMenu = ref<NavigationMenuItem[]>([
    { icon: ICONS.nav.home, label: 'Home', to: URLS.home, exactHash: true },
    { icon: ICONS.nav.benefits, label: 'Benefits', to: URLS.benefits, exactHash: true },
    { icon: ICONS.nav.pricing, label: 'Pricing', to: URLS.pricing, exactHash: true },
    { icon: ICONS.nav.getStarted, label: 'Get Started', to: URLS.getStarted, exactHash: true }
    // {
    //   icon: 'i-lucide-cog',
    //   label: 'Products',
    //   children: [
    //     { icon: 'i-lucide-folder-open', label: 'Product1', to: URLS.dummy },
    //     { icon: 'i-lucide-folder-open', label: 'Product2', to: URLS.dummy }
    //   ]
    // }
  ])

  const dashboardMenu = ref<NavigationMenuItem[][]>([
    [{
      icon: ICONS.dashboard.home,
      label: 'Dashboard',
      to: URLS.dashboard.home
    }, {
      icon: ICONS.dashboard.settings,
      label: 'Dummy',
      to: URLS.dashboard.dummy
    }],
    [{
      icon: ICONS.nav.user,
      label: 'username',
      children: [{
        icon: ICONS.nav.logout,
        label: 'Logout'
        // onClick: () => useAuthStore().logout()
      }]
    }]
  ])

  const profileMenu = ref<DropdownMenuItem[]>([
    {
      slot: 'profile' as const
    }, {
      type: 'separator'
    }, {
      slot: 'utils' as const
    }, {
      type: 'separator'
    }, {
      icon: ICONS.nav.user,
      label: 'Profile'
    }, {
      icon: ICONS.nav.logout,
      label: 'Logout',
      color: 'error'
      // onClick: () => useAuthStore().logout()
    }
  ])

  // --- GETTERS ---

  // --- EXPOSE ---
  return {
    websiteTitle,
    navMenu,
    dashboardMenu,
    profileMenu
  }
})
