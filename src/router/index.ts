import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Profile from '../components/Profile.vue'
import AccountSettings from '../components/views/AccountSettings.vue'
import ThemeSettings from '../components/views/ThemeSettings.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile
  },
  {
    path: '/settings/account',
    name: 'AccountSettings',
    component: AccountSettings
  },
  {
    path: '/settings/theme',
    name: 'ThemeSettings',
    component: ThemeSettings
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router