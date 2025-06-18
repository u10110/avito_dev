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
  <hr />
  <div class="scenarios-container">
    <v-row justify="left">
      <v-col cols="6"><h3>📦 &nbsp;Goods  &nbsp; <span>4</span></h3></v-col>
      <v-col cols="6"><div class="scenarios-less-count">Осталось 12 проблем из 20</div></v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="4">
        <v-card
            subtitle="This is a card subtitle"
            text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, ratione debitis quis est labore voluptatibus!"
            title="This is a title"
        ></v-card>

        <div class="text-center text-caption">Using Props Only</div>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <template v-slot:title>
            This is a title
          </template>

          <template v-slot:subtitle>
            This is a card subtitle
          </template>

          <template v-slot:text>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, ratione debitis quis est labore voluptatibus!
          </template>
        </v-card>

        <div class="text-center text-caption">Using Slots Only</div>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <v-card-item>
            <v-card-title>This is a title</v-card-title>

            <v-card-subtitle>This is a card subtitle</v-card-subtitle>
          </v-card-item>

          <v-card-text>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, ratione debitis quis est labore voluptatibus!
          </v-card-text>
        </v-card>

        <div class="text-center text-caption">Using Markup Only</div>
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

hr {
  color: #292929;
}
.scenarios-container {
  padding: 35px;
}
.scenarios-container h3{
  font-family: Aeroport;
  font-weight: 500;
  font-size: 40px;
  leading-trim: Cap height;
  line-height: 90%;
  letter-spacing: -4%;
  color: #FFFFFF;
  text-align: left;
}

.scenarios-container h3 span{
  opacity: 0.4;
}

.scenarios-less-count {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 18px;
  line-height: 40px;
  text-align: right;
  color: #FFFFFF;
  opacity: 0.5;
}

</style>