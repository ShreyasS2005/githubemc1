import Vue from 'vue';
import App from './App.vue';
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import VueI18n from 'vue-i18n';

Vue.use(ElementUI);
Vue.use(VueI18n);

const messages = {
  en: {
    emailaddress: 'Email address',
    firstname: 'First name',
    lastname: 'Last name',
    country: 'Country',
    maybeLater: 'Maybe Later',
    requestAccess: 'Request access'
  },
  ta: {
    emailaddress: 'mail address kudunga',
    firstname: 'mudhal peyar',
    lastname: 'kadaisi peyar',
    country: 'naadu',
    maybeLater: 'apro',
    requestAccess: 'access kudunga'
  }
};

const i18n = new VueI18n({
  locale: 'en',
  messages
});

Vue.config.productionTip = false;

new Vue({
  i18n,  
  render: h => h(App),
}).$mount('#app');
