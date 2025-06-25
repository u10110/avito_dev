<template>
  <div class="issue-card">
    <v-row  justify="left" >
      <v-col>
          <div class="issue-title">Неточность или отсутствие фильтров по нужным параметрам</div>
          <div class="issue-jira-link">Тикет в Jira:
            <img  height="14" src="@/assets/link-variant.svg"> <a href="" >AL-3708</a></div>
      </v-col>
      <v-col>
        <div class="issue-text">
          Сложно отфильтровать предложения: нельзя выбрать «доставка и сборка включены»,
          «индивидуальный проект», «по готовым размерам» или «под ключ».

          Приходится вручную просматривать множество неподходящих объявлений.
        </div>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <div class="issue-title-arrow-steps">
          <div class="first-arrow">
            <div class="fletching">
              <img src="@/assets/arrow-steps/arrow-fletching-blue.svg" />
            </div>
            <div class="shaft blue">В работе</div>
            <div class="arrowhead">
              <img src="@/assets/arrow-steps/arrowhead-blue.svg" />
            </div>
          </div>
          <div class="second-arrow">
            <div class="fletching">
              <img src="@/assets/arrow-steps/arrow-fletching.svg" />
            </div>
            <div class="shaft">MAV</div>
            <div class="steps-slash">
              <img src="@/assets/arrow-steps/step-slash-w-nxt.svg" />
            </div>
            <div class="shaft">7</div>
            <div class="steps-slash">
              <img src="@/assets/arrow-steps/step-slash-w-nxt.svg" />
            </div>
            <div class="shaft">10</div>
            <div class="end-fletching">
              <img src="@/assets/arrow-steps/arrow-fletching.svg" />
            </div>
          </div>
          <div class="clear"></div>
        </div>
      </v-col>
      <v-col>
        <div class="issue-images">
          <a :href="require('@/assets/f6014173a1bdaf1a6073a70c35935be6f06f2bb4.png')" target="_blank" >
            <img src="@/assets/f6014173a1bdaf1a6073a70c35935be6f06f2bb4.png" width="44" height="44">
          </a>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script>


export default {
  components: {
  },
  setup() {


    // expose to template and other options API hooks
    return {
    }
  },
  methods: {

  },
  apollo: {
  },
}
</script>

<style>
.issue-card {
   border-radius: 24px;
  padding: 32px 32px 20px 32px;
  background-color: #292929;
}
.issue-title {
  font-family: Aeroport;
  font-weight: 700;
  font-size: 18px;
  leading-trim: Cap height;
  line-height: 100%;
  letter-spacing: -2%;
}
.issue-text {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 12px;
  leading-trim: Cap height;
  line-height: 138%;
  letter-spacing: 0%;
}

.issue-images {
  padding-top: 10px;
}


.issue-images img{
  border-radius: 8px;
}

.issue-jira-link {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 12px;
  leading-trim: Cap height;
  line-height: 14px;
  letter-spacing: 0%;
  padding: 20px 0;
  opacity: 0.5;
}

.issue-jira-link img {
  color: #FFFFFF;
}

.issue-jira-link a {
  color: #FFFFFF;
  font-family: 'Manrope-Bold';;
}

.issue-title-arrow-steps{
  padding-top: 24px;
}

.issue-title-arrow-steps div {
  float: left;
}

.issue-title-arrow-steps .first-arrow .fletching img {
  width:11px;
  height: 21px;
}

.issue-title-arrow-steps  .shaft {
  height: 21px;
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 11px;
  line-height: 21px;
  letter-spacing: 0%;
  background-color:rgba(255,255,255, 0.2);
}

.issue-title-arrow-steps  .steps-slash {
  height: 24px;

}

.issue-title-arrow-steps  .end-fletching{
  width:11px;
}

.issue-title-arrow-steps  .end-fletching img{
  -webkit-transform: scale(-1, -1);
  -moz-transform: scale(-1, -1);
  -o-transform: scale(-1, -1);
  transform: scale(-1, -1);
}

.issue-title-arrow-steps  .blue {
  background-color: #00AAFF;
}

.issue-title-arrow-steps  .green {
  background-color: #00A34C;
}

.issue-title-arrow-steps  .purple {
  background-color: #965EEB;
}

.clear {
  clear: both;
}

</style>