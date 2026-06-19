<template>

  <nav>
    <router-link to="/">Home</router-link>

    <router-link to="/about">About</router-link>

    <router-link to="/project">Projects</router-link>
  </nav>

  <router-view />

</template>

<style>

nav{
    display:flex;
    gap:20px;
    position: sticky;
    top: 0;
    z-index: 0;
}

a{
    text-decoration:none;
}

.router-link-active{
    color:red;
    font-weight:bold;
}

</style>