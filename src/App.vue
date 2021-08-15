<template>
  <img alt="Vue logo" src="./assets/logo.png" />
  <HelloWorld msg="Hello Vue 3 + Vite" />
</template>

<script setup>
import HelloWorld from "./components/HelloWorld.vue";
import io from "socket.io-client";

// This starter template is using Vue 3 experimental <script setup> SFCs
// Check out https://github.com/vuejs/rfcs/blob/script-setup-2/active-rfcs/0000-script-setup.md

const socket = io("http://localhost:7001/");
console.log(111);
socket.on("connect", () => {
  console.log("connect!");

  socket.emit("chat", "hello world!");
});

//接收消息通知
socket.on("res", (msg) => {
  console.log("res from server: %s!", msg);
});

// 接收上线通知
socket.on("online", (msg) => {
  console.log("online from server: %s!", msg);
});

socket.on("disconnect", () => {
  console.log("disconnect,,,");
});
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
