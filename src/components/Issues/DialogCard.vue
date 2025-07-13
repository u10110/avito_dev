<template>
  <div class="issue-card">
    <div class="issue-title">{{ issue.label }}</div>
    <div class="issue-text">
      {{ issue.description  }}
    </div>
    <div class="issue-jira-link" v-if="issue.jira">
      {{ t('jira-link') }}:
      <img  height="14" src="@/assets/link-variant.svg">
      <a href="" >
        {{ issue.jira}}
      </a>
    </div>
    <div class="issue-images" v-if="issue.link">
      {{ t('boardmix-link') }}:
      <img  height="14" src="@/assets/link-variant.svg">
      <a href="{{ issue.link}}" >
        Boardmix
      </a>
    </div>
    <div class="issue-title-arrow-steps">
      <div class="first-arrow">
        <div v-if="issue.status.indexOf('В работе') > -1">
          <div class="fletching">
            <img src="@/assets/arrow-steps/arrow-fletching-purple.svg" />
          </div>
          <div class="shaft purple">{{issue.status}}</div>
          <div class="arrowhead">
            <img src="@/assets/arrow-steps/arrowhead-purple.svg" />
          </div>
        </div>
        <div  v-else-if="issue.status.indexOf('Исправлено') > -1" >
          <div class="fletching">
            <img src="@/assets/arrow-steps/arrow-fletching-green.svg" />
          </div>
          <div class="shaft green">{{issue.status}}</div>
          <div class="arrowhead">
            <img src="@/assets/arrow-steps/arrowhead-green.svg" />
          </div>
        </div>
        <div  v-else >
          <div class="fletching">
            <img src="@/assets/arrow-steps/arrow-fletching-blue.svg" />
          </div>
          <div class="shaft blue">{{issue.status}}</div>
          <div class="arrowhead">
            <img src="@/assets/arrow-steps/arrowhead-blue.svg" />
          </div>
        </div>
      </div>
      <div class="second-arrow" v-if="issue?.platforms?.length > 0">
        <div class="fletching">
          <img src="@/assets/arrow-steps/arrow-fletching.svg" />
        </div>
        <div class="shaft">{{ issue.platforms[0] }}</div>
        <div v-if="issue.platforms.length > 1" class="steps-slash" >
          <img src="@/assets/arrow-steps/step-slash-w-nxt.svg" />
        </div>
        <div v-else >
          <img src="@/assets/arrow-steps/step-slash.svg" />
        </div>
        <template v-for="(platform, index) in issue.platforms" :key="index">
          <template v-if="index > 0">
            <div class="shaft" >{{ platform}}</div>
            <div v-if="index < issue.platforms.length - 1 " class="steps-slash">
              <img src="@/assets/arrow-steps/step-slash-w-nxt.svg" />
            </div>
            <div v-else  >
              <img src="@/assets/arrow-steps/arrow-end-fletching.svg" />
            </div>
          </template>

        </template>
      </div>
      <div class="clear"></div>
    </div>
    <div class="clear"></div>
  </div>
</template>

<script>
import { useI18n } from 'vue-i18n';

export default {
  props:[
      'issue'
  ],
  setup() {
    const { t } = useI18n();
    return { t };
  }
}
</script>

<style>

.issue-card {
  display: flex;
  flex-direction: row;
  gap: 16px;
  flex-wrap:  wrap ;
}

.issue-title {

  font-family: Aeroport;
  font-weight: 700;
  font-size: 18px;
  leading-trim: Cap height;
  line-height: 100%;
  letter-spacing: -2%;
}

@media screen and (width >= 700px) {
  .issue-card {
    padding: 32px 32px 20px 32px;
  }
  .issue-title {
    max-width: 300px;
    flex: 0 0 50%;
  }
}

@media screen and (width < 700px) {
  .issue-card {
    padding: 28px 20px 28px 20px;
  }
  .issue-title {
    flex: 0 0 100%;
  }
}

.issue-card {
  border-radius: 24px;
  background-color: #292929;
}

.issue-text {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 12px;
  leading-trim: Cap height;
  line-height: 138%;
  letter-spacing: 0%;
  max-width: 300px;
  flex: 1 0 50%;
}

.issue-images {
  padding-top: 10px;
  max-width: 300px;
  flex: 0 0 50%;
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
  max-width: 300px;
  flex: 1 0 50%;
}

.issue-images {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 12px;
  leading-trim: Cap height;
  line-height: 14px;
  letter-spacing: 0%;
  padding: 20px 0;
  opacity: 0.5;
}


.issue-jira-link img, .issue-images img{
  color: #FFFFFF;
}

.issue-jira-link a, .issue-images a {
  color: #FFFFFF;
  font-family: 'Manrope-Bold';
}

.issue-title-arrow-steps{
  padding-top: 24px;
  max-width: 300px;
  flex: 0 0 50%;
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