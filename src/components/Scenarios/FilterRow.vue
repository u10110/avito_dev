<template>
  <div class="filter-container">
    <v-row justify="left">
      <v-col cols="auto">
        <v-btn rounded="xl" size="x-large"  tonal block>Goods <span>4</span></v-btn>
      </v-col>
      <v-col cols="auto">
        <v-btn rounded="xl" size="x-large"  tonal block>Real Estate <span>4</span></v-btn>
      </v-col>
      <v-col cols="auto">
        <v-btn rounded="xl" size="x-large"  tonal block>Jobs   <span>4</span></v-btn>
      </v-col>
      <v-col cols="auto">
        <v-btn rounded="xl" size="x-large"  tonal block>Auto  <span>4</span> </v-btn>
      </v-col>
      <v-col cols="auto">
        <v-btn rounded="xl" size="x-large"  tonal block>Services  <span>4</span></v-btn>
      </v-col>

      <v-col cols="auto">
        <v-btn rounded="xl" size="x-large"  tonal block>MNZ/ADV/SX <span>4</span></v-btn>
      </v-col>
      <v-col cols="auto">
        <v-btn rounded="xl" size="x-large"  tonal block>Private Users  <span>4</span></v-btn>
      </v-col>
    </v-row>
  </div>
</template>



<script>
//import gql from 'graphql-tag'

export default {
  setup() {


    // expose to template and other options API hooks
    return {
    }
  },
  apollo: {
  }
}
</script>

<style>
.filter-container{
  padding: 85px  0 25px 35px;
}

.filter-container .v-btn__content {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 18px;
  line-height: 22px;
  text-transform:none;
  color: #FFFFFF;
  letter-spacing: -4%;
}
.filter-container .v-btn__content span{
  margin-left: 5px;
  opacity: 0.4;
}


.filter-container .v-btn {
  padding: 20px;
  background-color: #292929;
  height: 64px;
  border-radius: 32px !important;
}

</style>