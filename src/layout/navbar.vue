
<template>
        <link rel="icon" type="image/png+xml" href="../assets/logo.svg" />

  <nav class="flex flex-col md:flex-row items-center justify-between px-4 md:px-8 py-5 text-[#1A1A1A] gap-5">

    <h1 class="text-5xl font-bold text-[#54BD95]">Biccas</h1>
    <h6 class="text-sm text-gray-800">Shiine & Fahad</h6>
    <div class="flex flex-wrap items-center justify-center text-gray-400 text-xl gap-4 md:gap-8 lg:gap-12 md:mr-15">

      <router-link to="/" class="text-black">Home</router-link>

      <a href="#features">Product</a>
      <a href="#Benifit">FAQ</a>
      <a href="#saying">About Us</a>

      <router-link to="/login">Login</router-link>

      <router-link to="/">
        <BaseButton
          text="Sign In"
          color="bg-green-500 text-white hover:bg-green-600"
          size="px-5 py-2 text-sm"
        />
        <a href=""></a>
      </router-link>

    </div>
  </nav>
</template>

<script>
import BaseButton from '../components/BaseButton.vue'

export default {
  name: 'Topbar',
  components: {
    BaseButton,
  },
}
</script>
