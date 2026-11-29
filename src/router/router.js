
import Layout from '../layout/index.vue'
import HomeView from '../views/Homeview.vue'
import loginvew from '../views/loginvew.vue'

export const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      { path: '', component: HomeView }
    ],
  },

  // Login wuxuu ka madax-bannaan yahay Layout
  {
    path: '/login',
    component: loginvew
  }
]
