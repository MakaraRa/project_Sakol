
import { createRouter, createWebHistory } from 'vue-router'

import UniversitiesView from '../views/UniversitiesView.vue'
import UniversityDetailView from '../views/UniversityDetailView.vue'
import MajorsView from '../views/MajorsView.vue'
import MajorDetailView from '../views/MajorDetailView.vue'
import ScholarshipsView from '../views/SchorlarshipsView.vue'
import FindMyMajorView from '../views/FindMyMajorView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import RegisterView from '../views/RegisterView.vue'
import LoginView from '../views/LoginView.vue'
import ProfileView from '../views/ProfileView.vue'
import SavedView from '../views/SavedView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      redirect: '/universities',
    },
    {
      path: '/universities',
      name: 'universities',
      component: UniversitiesView,
    },
    {
      path: '/universities/:id',
      name: 'university-details',
      component: UniversityDetailView,
    },
    {
      path: '/majors',
      name: 'majors',
      component: MajorsView,
    },
    {
      path: '/majors/:id',
      name: 'major-details',
      component: MajorDetailView,
    },
    {
      path: '/scholarships',
      name: 'scholarships',
      component: ScholarshipsView,
    },
    {
      path: '/find-my-major',
      name: 'find-my-major',
      component: FindMyMajorView,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/profile',
      name: 'profile',
      component: ProfileView,
    },
    {
      path: '/saved',
      name: 'saved',
      component: SavedView,
    },
  ],
})

export default router
