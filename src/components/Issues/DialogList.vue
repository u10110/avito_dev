<template>
 <div class="dialog-list">
   <div v-for="issue in issues" :key="issue.id">
     <DialogCard :issue="issue"/>
   </div>
 </div>
</template>

<script>
//import gql from 'graphql-tag'
import DialogCard from '@/components/Issues/DialogCard';

export default {
  props: [
      'issues'
  ],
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
}
</script>

<style>
.dialog-list {
  padding: 12px  48px;
}

.dialog-list > div {
   margin-top: 24px;
}
</style>