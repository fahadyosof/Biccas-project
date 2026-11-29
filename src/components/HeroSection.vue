
<template> 
  <section class="grid min-h-[#550px] items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-12">

    <!-- Left Side: Text Content -->
    <div>
      <h1 class="mb-6 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
        We help you grow your business
      </h1>

      <p class="mb-8 max-w-lg text-lg text-slate-600">
        We provide the best tools and solutions to help your business
        grow faster and achieve more.
      </p>

      <!-- TODO: Later connect buttons to their sections -->

      <div class="flex flex-wrap items-center gap-4">
        <BaseButton text="Get Started" />

<img src="../assets/play.png" alt="" class="h-6 w-6 ml-3"/>  
<BaseButton

  text="View Demo"
  color="bg-white text-black "
/>  
      </div>
    </div>

    <!-- Right Side: Image -->

        <div class="text-lg font-semibold text-green-700"> 
          <img src="../assets/Group 138.png" alt="" class=" rounded-lg mt-2.5">
        </div>

         
     
       <div class=" text-center">
     <h2 class="text-4xl ml-30 text-center font-bold leading-tight text-slate-900 md:text-2xl" >More than 25,000 teams use Collabs</h2>
 
<div class="flex  ml-50 justify-center items-center gap-30 mt-6"> 
    <!-- icon 1--> 
    <div class="flex items-center gap-2">
      <img src="../assets/Group 140.png" alt="" class="h-8 w-8  ">
      <p class="text-[#A6A6A6]">Unsplash</p>
    </div>

    <!--icon 2 -->
    <div class="flex items-center gap-2">
      <img src="../assets/N.png" alt="" class="h-8 w-8  ">
      <p class="text-[#A6A6A6]">Notion</p>
    </div>

    <!--icon 3 -->
    <div class="flex items-center gap-2">
      <img src="../assets/Rectangle 71.png" alt="" class="h-8 w-8  ">
      <p class="text-[#A6A6A6]">INTERCOM</p>
    </div>

    <!--icon 4 -->
    <div class="flex items-center gap-2">
      <img src="../assets/Union.png" alt="" class="h-8 w-8 ">
      <p class="text-[#A6A6A6]">descript</p>
    </div>
<!-- icon 5 -->
    <div class="flex items-center gap-2">
      <img src="../assets/Group 320.png" alt="" class="h-8 w-8 bg-[#A6A6A6]  ">
      <p class="text-[#A6A6A6]">grammarly</p>
    </div>
  </div>
  
</div>
    
 

  </section>
</template>

<script>
import BaseButton from './BaseButton.vue' 
export default {
  name: 'HeroSection',
  components: {
    BaseButton, 
 
  },
}
</script>
