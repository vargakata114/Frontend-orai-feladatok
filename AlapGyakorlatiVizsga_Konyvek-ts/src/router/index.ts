import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ItemsView from '../views/ItemsView.vue'
import ItemDetailsView from '../views/ItemDetailsView.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/items', name: 'items', component: ItemsView },
  {
    path: '/items/:id',
    name: 'item-details',
    component: ItemDetailsView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
