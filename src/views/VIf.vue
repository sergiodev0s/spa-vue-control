<template>
  <div>
    <h2>Ejemplo de v-if</h2>
    <p>Esta página muestra cómo usar <strong>v-if</strong> para renderizar condicionalmente un elemento.</p>

    <pre><code>&lt;p v-if="isVisible"&gt;Hola mundo&lt;/p&gt;</code></pre>

    <!-- Ejemplo funcional -->
    <p v-if="isVisible">Hola mundo (renderizado con v-if)</p>

    <nav>
      <router-link to="/v-show">v-show</router-link> |
      <router-link to="/v-for">v-for</router-link> |
      <router-link to="/v-bind-key">v-bind:key</router-link>
    </nav>
  </div>
</template>

<script setup>
const isVisible = true
</script>
