import principal from "../view/principal.vue";

import requisitos from "../view/instalacion/requisitos.vue";
import crear from "../view/instalacion/crear.vue";

import Interpolacion from "../view/sintaxis-emplate/Interpolacion.vue";
import directivas from "../view/sintaxis-emplate/directivas.vue";

import optionsapi from "../view/api-preference/optionsapi.vue";
import compositionapi from "../view/api-preference/compositionapi.vue";

import ciclovida from "../view/ciclovida.vue";

import definicioncompo from "../view/componentes/definicioncompo.vue";
import compoimpor from "../view/componentes/compoimpor.vue";
import componetizacion from "../view/componentes/componetizacion.vue";

import creacionquasa from "../view/quasar/creacionquasa.vue";
import instalarquasar from "../view/quasar/instalarquasar.vue";

import vuerouter  from "../view/vuerouter.vue";

import instarlarpinia from "../view/pinia/instarlarpinia.vue";
import piniapuginpresis from "../view/pinia/piniapuginpresis.vue";

import {createRouter, createWebHashHistory} from "vue-router"


const routes = [
    { path: '/', component: principal },
    { path: '/requisitos' ,component:requisitos},
    { path: '/crearproyecto', component: crear},
    {path: '/interpolacion',component:Interpolacion},
    {path: '/directivasVue',component:directivas},
    {path: '/optionsApi', component:optionsapi},
    {path: '/compositionApi', component:compositionapi},
    {path: '/Ciclodevida',component:ciclovida},
    {path: '/definicioncomponentes',component:definicioncompo},
    {path: '/componenteimport',component:compoimpor},
    {path: '/Componentizacionpropt',component:componetizacion},
    {path: '/crearproyectoquasar',component:creacionquasa},
    {path: '/instalarquasar',component:instalarquasar},
    {path: '/vuerouer',component:vuerouter},
    {path: '/instalarpinia',component:instarlarpinia},
    {path: '/piniapuginpresis',component:piniapuginpresis },
];


export const router= createRouter({
    history:createWebHashHistory(),
    routes
})