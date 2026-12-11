import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FlowersView from '../views/FlowersView.vue'
import FlowerDetailsView from '../views/FlowerDetailsView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/flowers', name: 'flowers', component: FlowersView },
    { path: '/flowers/:id', name: 'flower-details', component: FlowerDetailsView }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})