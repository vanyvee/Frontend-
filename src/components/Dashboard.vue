<script setup>
import { provide, ref, } from 'vue'
import { useMainStore } from '../stores/mainStore';
import MobileProfilePanel from './MobileProfilePanel.vue';
import MainView from './MainView.vue';
import AuthDashboard from './AuthDashboard.vue';



const store =  useMainStore()

provide('accordionStore', store)
// Sample contacts

</script>

<template>
  <MainView
    :nav-items="[
      {key:'Dashboard', label:'Dashboard'},
      {key: 'Profile', label:'Profile'},
        {key: 'Settings', label:'Settings'},
    ]"
  >



    <template #Profile ="{ item }">      
       <Grade :item="item"  />  
    </template>

     <template #Dashboard="{ item, close }">
     <AuthDashboard :item="item" />
    </template>

    <template #Settings="{ item}">
   <MobileProfilePanel :item="item" />
    </template>

   
  </MainView>
  
</template>