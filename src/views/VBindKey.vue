<template>
  <div>
    <h2>Ejemplo de v-bind:key</h2>
    <p>Esta página muestra cómo usar <strong>v-bind:key</strong> para mejorar el rendimiento al renderizar listas.</p>

    <pre><code>&lt;li v-for="item in items" :key="item.id"&gt;{{ item.name }}&lt;/li&gt;</code></pre>

    <!-- Ejemplo funcional -->
    <ul>
      <li v-for="item in items" :key="item.id">{{ item.name }}</li>
    </ul>

    <nav>
      <router-link to="/v-if">v-if</router-link> |
      <router-link to="/v-show">v-show</router-link> |
      <router-link to="/v-for">v-for</router-link>
    </nav>
  </div>
</template>

<script setup>
const items = [
  { id: 1, name: 'Elemento A' },
  { id: 2, name: 'Elemento B' },
  { id: 3, name: 'Elemento C' }
]
</script>
