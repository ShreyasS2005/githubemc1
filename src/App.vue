<template>
  <div>
    <InviteCard :direction="currentDirection" />
    <div style="margin-top: 20px;">
      <el-button @click="toggleDirection">Switch LTR/RTL</el-button>
      <el-button @click="toggleLanguage">Switch Language</el-button>
    </div>
  </div>
</template>

<script>
import InviteCard from './components/InviteCard.vue';

export default {
  name: 'App',
  components: { InviteCard },
  data() {
    return {
      currentDirection: 'ltr',
      locale:'en'
    };
  },
  methods: {
    toggleDirection() {
      this.currentDirection = this.currentDirection === 'ltr' ? 'rtl' : 'ltr';
    },
    toggleLanguage() {
      this.$i18n.locale = this.$i18n.locale === 'en' ? 'ta' : 'en';
    }
  }
}
</script>
