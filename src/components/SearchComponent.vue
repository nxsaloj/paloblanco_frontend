<script setup lang="ts">
import { usePropertiesStore } from '@/stores/properties.store'
import { useSearchStore } from '@/stores/search.store'
import { onMounted, ref, watch } from 'vue'

const propertiesStore = usePropertiesStore()
const searchStore = useSearchStore()

const searchTerm = ref("")
const selectedItem = ref("")
const debounceTimeout = ref<number | null>(10);

onMounted(() => {
})  

function search(query: string) {
  searchStore.fetchHistory(query);
}

function searchProperties(query: string){
    propertiesStore.fetchProperties(query);
}

watch(searchTerm, (val) => {
  if (debounceTimeout.value) {
    clearTimeout(debounceTimeout.value);
  }

  debounceTimeout.value = window.setTimeout(() => {
    search(val);
  }, 500);
});

const onEnter = () => {
  const value = selectedItem.value || searchTerm.value
  searchProperties(value)
}

const onBlur = () => {
  const value = selectedItem.value || searchTerm.value
  searchProperties(value)
}
</script>
<template>
  <div>
    <h1>Búsqueda de propiedades</h1>
    <v-combobox
  v-model="selectedItem"
  v-model:search="searchTerm"
  :items="searchStore.history.items"
  class="mx-auto"
  density="comfortable"
  menu-icon=""
  placeholder="Buscar propiedades..."
  prepend-inner-icon="mdi-magnify"
  style="max-width: 350px;"
  theme="light"
  variant="solo"
  rounded
  @keydown.enter.stop.prevent="onEnter"
  @blur="onBlur"
/>

<div v-if="propertiesStore.properties.status === 'loading'">
    Cargando resultados...
  </div>
  <div v-else-if="propertiesStore.properties.status === 'error'">
    Error al cargar los resultados.
  </div>
  <div v-else-if="propertiesStore.properties.status === 'success' && propertiesStore.properties?.items?.length > 0">
    <h2>Resultados de la búsqueda:</h2>
    <v-row>
      <v-col cols="3"
      v-for="property in propertiesStore.properties.items"
        :key="property.item_id">
        <v-card
  class="mb-4 elevation-1"
  rounded="xl"
  variant="outlined"
>
  <!-- Header: title + price -->
  <v-card-item>
    <div class="d-flex justify-space-between align-start ga-4">
      <!-- Left side: title, type, location -->
      <div class="flex-1">
        <!-- Operation / type (optional) -->
        <div
          v-if="property.operation || property.type"
          class="text-subtitle-2 text-grey-darken-1 mb-1 text-uppercase"
        >
          {{ property.operation || 'Propiedad' }}
          <span v-if="property.type"> · {{ property.type }}</span>
        </div>

        <!-- Title -->
        <div class="text-body-1 font-weight-medium">
          {{ property.title || 'Propiedad sin título' }}
        </div>

        <!-- Location -->
        <div
          v-if="property.location"
          class="d-flex align-center text-caption text-grey-darken-1 mt-1"
        >
          <v-icon size="16" class="me-1">mdi-map-marker-outline</v-icon>
          <span>{{ property.location }}</span>
        </div>

        <div
          v-if="property.item_id"
          class="text-caption text-grey-darken-1 mt-1"
        >
          ID ref: {{ property.item_id }}
        </div>
      </div>

      <div class="text-right">
        <div class="text-h6 font-weight-bold text-primary">
          {{ property.price }}
        </div>
        <div
          v-if="property.currency || property.price_unit"
          class="text-caption text-grey-darken-1"
        >
          {{ property.currency }} {{ property.price_unit }}
        </div>
      </div>
    </div>
  </v-card-item>

  <v-divider
    v-if="property.bedrooms || property.bathrooms || property.area_m2"
  ></v-divider>

  <v-card-text
    v-if="property.bedrooms || property.bathrooms || property.area_m2"
    class="pt-3"
  >
    <div class="d-flex flex-wrap ga-4 text-caption">
      <div class="d-flex align-center" v-if="property.bedrooms">
        <v-icon size="18" class="me-1">mdi-bed-outline</v-icon>
        <span>{{ property.bedrooms }} hab.</span>
      </div>

      <div class="d-flex align-center" v-if="property.bathrooms">
        <v-icon size="18" class="me-1">mdi-shower</v-icon>
        <span>{{ property.bathrooms }} baños</span>
      </div>

      <div class="d-flex align-center" v-if="property.area_m2">
        <v-icon size="18" class="me-1">mdi-ruler-square</v-icon>
        <span>{{ property.area_m2 }} m²</span>
      </div>
    </div>
  </v-card-text>

  <v-card-actions class="justify-space-between">
    <div
      v-if="property.created_at"
      class="text-caption text-grey-darken-1"
    >
      Publicado: {{ property.created_at }}
    </div>
  </v-card-actions>
</v-card>

      </v-col>
      
    </v-row>
    
</div>
<div v-else>
    No hay resultados para mostrar.
</div>
  </div>
</template>
