<template>
  <div>
    <h2>Ejemplo de v-show</h2>
    <p>Esta página muestra cómo usar <strong>v-show</strong> para mostrar u ocultar un elemento sin eliminarlo del DOM.</p>

    <pre><code>&lt;p v-show="isVisible"&gt;Hola mundo&lt;/p&gt;</code></pre>

    <!-- Ejemplo funcional -->
    <p v-show="isVisible">Hola mundo (visible con v-show)</p>

    <nav>
      <router-link to="/v-if">v-if</router-link> |
      <router-link to="/v-for">v-for</router-link> |
      <router-link to="/v-bind-key">v-bind:key</router-link>
    </nav>
  </div>
</template>

<script setup>
const isVisible = true
</script>
