<template>
    <div v-show="!mounted" class="min-h-screen bg-gray-100"></div>
   <div v-show="mounted">
   <RouterView />
   </div> 
</template>

<script setup>
import { useThemeStore } from '@/stores/theme';
import { onMounted } from 'vue';
const theme = useThemeStore()
const mounted = ref(false)
onMounted(()=>{
    theme.init()
    mounted.value = true
})
</script>

<style>
 :root {
  --primary: 59 130 246;
  --secondary: 107 114 128;
}

[data-theme="theme1"] {
  --primary: 16 185 129;
  --secondary: 234 179 8;
}

[data-theme="theme2"] {
  --primary: 244 68 94;
  --secondary: 139 92 246;
} 
[data-theme="theme3"] {
  --primary: 14 165 233;
  --secondary: 34 197 94;
}  
</style>
