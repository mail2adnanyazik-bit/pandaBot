const axios = require("axios");
import requests

require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
});

app.command("/panda-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});

app.command("/panda-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/panda-weather", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get(
      "https://api.open-meteo.com/v1/forecast?latitude=52.5244&longitude=13.4105&current=temperature_2m,rain,is_day",
    );
    await respond({
      text: `Current Temperature:\n${response.data.current.temperature_2m} °C \nLikeliness of Rain : \n${response.data.current.rain}`,
    });
  } catch (err) {
    await respond({ text: "Failed to fetch weather in Berlin." });
  }
});

app.command("/panda-help", async ({ ack, respond }) => {
  await ack();

  await respond({
    text: `pandaBot currently has these commands : \n /panda-ping       : Returns delay from pinging pandaBot \n /panda-catfact   : Returns fun cat fact \n /panda-weather : Returns Temperature and Likeliness of Rain in Berlin \n /panda-hello       : Returns a greeting from pandaBot`,
  });
});

app.command("/panda-hello", async ({ ack, respond }) => {
  await ack();

  await respond({
    text: `Heya !`,
  });
});



(async () => {
  await app.start();
  console.log("bot is running!");
})();
