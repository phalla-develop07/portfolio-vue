// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import PageNotFound from "../views/PageNotFound.vue"
import Project from "../views/Project.vue"
import ProjectDetail from '@/views/ProjectDetail.vue'

const routes = [
    { path: '/', name: 'home', component: Home },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: PageNotFound },
    { path: '/about', name: 'about', component: About },
    { path: '/project', name: 'project', component: Project },
    { path: '/project/:id', name: 'project:id', component: ProjectDetail },
]

export default createRouter({
    history: createWebHistory(),
    routes,
})
