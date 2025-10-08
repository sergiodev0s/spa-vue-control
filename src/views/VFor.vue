<template>
  <div>
    <h2>Ejemplo de v-for</h2>
    <p>Esta página muestra cómo usar <strong>v-for</strong> para iterar sobre una lista de elementos.</p>

    <pre><code>&lt;li v-for="item in items"&gt;{{ item }}&lt;/li&gt;</code></pre>

    <!-- Ejemplo funcional -->
    <ul>
      <li v-for="item in items" :key="item">{{ item }}</li>
    </ul>

    <nav>
      <router-link to="/v-if">v-if</router-link> |
      <router-link to="/v-show">v-show</router-link> |
      <router-link to="/v-bind-key">v-bind:key</router-link>
    </nav>
  </div>
</template>

<script setup>
const items = ['Uno', 'Dos', 'Tres']
</script>
