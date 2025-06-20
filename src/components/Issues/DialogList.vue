<template>
 <div class="dialog-list">
   <DialogCard/>
 </div>
</template>

<script>
//import gql from 'graphql-tag'
import DialogCard from '@/components/Issues/DialogCard';

export default {
  components: {
    DialogCard
  },
  setup() {


    // expose to template and other options API hooks
    return {
    }
  },
  methods: {

  },
  apollo: {
  }
}
</script>

<style>
.dialog-list {
  padding: 12px  48px;
}
</style>