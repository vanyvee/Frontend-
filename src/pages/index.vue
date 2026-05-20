<template>

<!-- <h1>you</h1> -->

<!-- <button class="bg-primary text-white">Primary</button>
<div class="text-secondary">Secondary</div>



<div class="flex gap-2">
  <button v-for="t in theme.themes" :key="t.id" @click="theme.apply(t.id)" class="px-4 py-2
  rounded bg-primary text-white">

{{ t.name }}</button> 
</div>  -->
      <MainCarousel2 :mobileDisplay=1   :carouselId="'love'" :slides="slides" > 

        <!-- <template #header>  <Ribbon/> </template> -->
       </MainCarousel2> 


</template>







<script setup>
//import SmallCarousel from "~/components/SmallCarousel.vue";
import { useThemeStore } from "@/stores/theme";
import Dashboard from "@/components/Dashboard.vue";
import Cbt from "@/components/Cbt.vue";
import Staff from "@/components/Staff.vue";
import Grade from "@/components/Grade.vue";
import MyClass from "@/components/MyClass.vue";
import rough from "../components/rough.vue";
//const myClasses = useFlex({ direction: 'col', gap: 'md' })
const theme = useThemeStore();

const slides = [
  { component: Dashboard, name: "Dashboard" },
  { component: MyClass, name: "My Class" },
  { component: Staff, name: "Staff" },
  { component: Grade, name: "Grade"},
  { component: Cbt, name: "CBT"},
];



</script>

<!-- <MyCard title="Nuxt + Pinia" msg="This is a simple demo" /> 
 { component: Result, props:{ title:"vanyvee", msg: "we did it"} , name: "SETTING"}-->




<!-- 
<template>
 <div class="container">
       <Navbar />
    <h1>
     <button class="btn btn-primary">
          THIS EDUKITTA HOME
        </button></h1>
    <NuxtLink to="/about">Go to About</NuxtLink>
    <br />
    <NuxtLink to="/contact">Go to Contact</NuxtLink>


<MyCard title="Nuxt + Pinia" msg="This is a simple demo" />

    <p>{{ greeting }}</p>

    <button @click="increment">Increment</button>
    <p>Count: {{ count }}</p>

<CustomizedCarouselLIite1 :slides="slides" :pc-display="1" :mobileDisplay="1" :showIndicators="true" 
:showControls="yes" :autoplay="false">

<template #header>
<h4 class="mb-2"> featured section</h4>
</template>


</CustomizedCarouselLIite1>


  </div>
   
</template>


<script setup>
  import AboutSlide from "@/components/AboutSlide.vue";
    import CustomizedCarouselLIite1 from "@/components/CustomizedCarouselLite1.vue";
import ContactSlide from "@/components/ContactSlide.vue";
const slides = [
  { component: AboutSlide,  },
  { component: ContactSlide,  },
];



//import MyCard from '~/components/MyCard.vue'
//import { useGreeting } from '~/composables/useGreeting'
//import { useCounterStore } from '~/stores/counterStore'

const { greeting } = useGreeting()
 const counter = useCounterStore()

const count = computed(() => counter.count)
 const increment = () => counter.increment() 
</script>
-->

<style >
 /* .no-bs-spacing{ margin: 0 !important; box-sizing: border-box;} */

</style>