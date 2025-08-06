<template>
  <div :class="['invite-card', direction]">
    <div class="header">
      <img class="logo" src="https://a.slack-edge.com/80588/marketing/img/icons/icon_slack_hash_colored.png" alt="Logo">
      <div class="text-content">
        <h2>Request an invite to community</h2>
        <p>Explore educational articles from our blog and knowledge-base that offer great ideas.</p>
      </div>
    </div>
    <div class="form">
      <div class="row">
        <div class="pair">
          <span class="label">{{ $t('emailaddress') }}</span>
          <span class="value"><b>shreyas@gmail.com</b></span>
        </div>
      </div>
      <div class="row">
        <div class="pair">
          <span class="label">{{ $t('firstname') }}</span>
          <span class="value"><b>Shreyas</b></span>
        </div>
      </div>
      <div class="row">
        <div class="pair">
          <span class="label">{{ $t('lastname') }}</span>
          <input type="text" placeholder="Enter your last name" class="input-like-text">
        </div>
      </div>
      <div class="row">
        <div class="pair">
          <span class="label">{{ $t('country') }}</span>
          <select class="input-like-text">
            <option disabled selected>Choose your country</option>
            <option>India</option>
            <option>USA</option>
          </select>
        </div>
      </div>
    </div>
    <div class="footer">
      <button class="maybe-later">{{ $t('maybeLater') }}</button>
      <button class="request-access">{{ $t('requestAccess') }}</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InviteCard',
  props: {
    direction: {
      type: String,
      default: 'ltr'
    }
  }
}
</script>

<style scoped>
.invite-card {
  width: 100%;
  max-width: 400px;
  margin: auto;
  background: white;
  border-radius: 8px;
  padding: 20px;
  font-family: Arial, sans-serif;
  box-sizing: border-box;
  border-color: 500px solid black;
}

.header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  border-bottom: 1px solid lightsteelblue;
  background-color: rgb(238, 236, 236);
  border-radius: 5px;
}

.logo {
  width: 50px;
  height: 40px;
  margin-right: 10px;
}

.text-content h2 {
  margin: 0;
  font-size: 16px;
  font-weight: bold;
}

.text-content p {
  margin: 5px 0 0;
  font-size: 12px;
  color: #666;
}

.form {
  margin-top: 10px;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  font-size: 14px;
  border-bottom: 1px solid lightsteelblue;
  height: 25px;
}

.row:last-child {
  border-bottom: none;
}

.pair {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.label {
  color: #333;
  font-size: 13px;
  min-width: 120px;
}

.value {
  color: #000;
  font-size: 14px;
  flex-grow: 1;
  text-align: right;
}

.input-like-text {
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: #999;
  width: 60%;
  padding: 0;
  text-align: right;
}

.input-like-text::placeholder {
  color: #ccc;
}

.input-like-text option {
  color: #333;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  border-top: 1px solid lightsteelblue;
  background-color: rgb(238, 236, 236);
  border-radius: 5px;
  height: 45px;
}

.maybe-later {
  background: transparent;
  border: none;
  color: #888;
  font-size: 14px;
  cursor: pointer;
}
.request-access {
  background: transparent;
  border: none;
  color: #ff6600;
  font-size: 14px;
  cursor: pointer;
}
.ltr .pair {
  flex-direction: row;
}
.rtl .pair {
  flex-direction: row-reverse;
}
.rtl .label {
  text-align: right;
}
.rtl .value {
  text-align: left;
}
.rtl .input-like-text {
  text-align: left;
}
</style>
