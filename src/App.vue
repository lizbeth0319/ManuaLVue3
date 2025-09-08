<template>
  <q-layout view="hHh lpR fFf">

    <q-header bordered class="bg-blue-3 text-white">
      <q-toolbar>
        <q-toolbar-title>
          <q-avatar>
            <img src="https://cdn.quasar.dev/logo-v2/svg/logo-mono-white.svg">
          </q-avatar>
          Manual vue
        </q-toolbar-title>

        <q-btn dense flat round icon="menu" @click="toggleRightDrawer" />
      </q-toolbar>
    </q-header>

    <q-drawer show-if-above v-model="rightDrawerOpen" side="right" bordered class="q-pa-md">
      <div class="row justify-center">
        <q-btn label="Introduccion" no-caps unelevated class="full-width my-btn" to="/" />
      </div>

      <div class="row justify-center q-mb-md">
        <q-btn-dropdown label="Instalacion" no-caps unelevated class="full-width my-btn-dropdown">
          <q-list>
            <q-item clickable v-ripple v-close-popup to="/requisitos" class="my-list-item">
              <q-item-section>
                <q-item-label>Requisitos</q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable v-ripple v-close-popup to="/crearproyecto" class="my-list-item">
              <q-item-section>
                <q-item-label>Crear</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>

      <div class="row justify-center">
        <q-btn-dropdown label="Sintaxis de Template " no-caps unelevated class="full-width my-btn-dropdown">
          <q-list>
            <q-item clickable v-ripple v-close-popup to="/interpolacion" class="my-list-item">
              <q-item-section>
                <q-item-label>Interpolacion</q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable v-ripple v-close-popup to="/directivasVue" class="my-list-item">
              <q-item-section>
                <q-item-label>Directivas de vue</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>

      <div class="row justify-center">
        <q-btn-dropdown label="API Preference" no-caps unelevated class="full-width my-btn-dropdown">
          <q-list>
            <q-item clickable v-ripple v-close-popup to="/optionsApi" class="my-list-item">
              <q-item-section>
                <q-item-label>Options API</q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable v-ripple v-close-popup to="/compositionApi" class="my-list-item">
              <q-item-section>
                <q-item-label>Composition API</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>

      <div class="row justify-center">
        <q-btn label="Ciclo de vida de vue" no-caps unelevated class="full-width my-btn" to="/Ciclodevida" />
      </div>

      <div class="row justify-center">
        <q-btn-dropdown label="Componentes" no-caps unelevated class="full-width my-btn-dropdown">
          <q-list>
            <q-item clickable v-ripple v-close-popup to="/definicioncomponentes" class="my-list-item">
              <q-item-section>
                <q-item-label>Definición de un componente  </q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable v-ripple v-close-popup to="componenteimport" class="my-list-item">
              <q-item-section>
                <q-item-label>Componentes importación</q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable v-ripple v-close-popup to="/Componentizacionpropt" class="my-list-item">
              <q-item-section>
                <q-item-label>Componetizacion Props</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>

      <div class="row justify-center">
        <q-btn-dropdown label="Quasar" no-caps unelevated class="full-width my-btn-dropdown">
          <q-list>
            <q-item clickable v-ripple v-close-popup to="/crearproyectoquasar" class="my-list-item">
              <q-item-section>
                <q-item-label>Creación de un proyecto template </q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable v-ripple v-close-popup to="/instalarquasar" class="my-list-item">
              <q-item-section>
                <q-item-label>Instalar Quasar en un proyecto ya creado</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>

      <div class="row justify-center">
        <q-btn label="Vue router" no-caps unelevated class="full-width my-btn" to="/vuerouer" />
      </div>

        <div class="row justify-center">
        <q-btn-dropdown label="Pinia" no-caps unelevated class="full-width my-btn-dropdown">
          <q-list>
            <q-item clickable v-ripple v-close-popup to="/instalarpinia" class="my-list-item">
              <q-item-section>
                <q-item-label>Instalacion Pinia</q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable v-ripple v-close-popup to="/piniapuginpresis" class="my-list-item">
              <q-item-section>
                <q-item-label>Pinia-plugin-presistedstate</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>
    </q-drawer>  

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

const rightDrawerOpen = ref(false)

const toggleRightDrawer = () => {
  rightDrawerOpen.value = !rightDrawerOpen.value
}
</script>

---

<style scoped>
.my-btn:hover,
.my-btn-dropdown:hover,
.q-btn-dropdown--focused,
/* Estilo para el hover del dropdown */
.my-list-item:hover {
  background-color: #64b5f6;
  color: white;
}
</style>