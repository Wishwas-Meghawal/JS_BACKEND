const { Telegraf } = require('telegraf');
const axios = require('axios');

require('dotenv').config();
//console.log("TOKEN:", process.env.BOT_TOKEN);

const bot = new Telegraf(process.env.BOT_TOKEN);

const binarySearchString = `
  const binarySearch =  function search(arr, x){
    let lo = 0, hi = arr.length-1;

    while(lo<= hi){
      let mid = lo + Math.floor((hi - lo)/2);
      if(arr[mid]==x) return mid;
      else if(arr[mid] < x){
        lo = mid + 1; 
      } else {
        hi = mid - 1;
      }
    }
      return undefined;
  }
`;

try {
  bot.start((ctx) => ctx.reply('Welcome To Show ALgo Bot'))  // /start

bot.command('binarySearch',(ctx) => ctx.reply(binarySearchString)); // binarySearch

bot.on('sticker',(ctx) => ctx.reply('❤️'));

bot.command('binarytreejs', async(ctx) => {
  const response = await axios.get('https://gist.githubusercontent.com/drio/2286376/raw/f06b183c4a8952cda4468afae1cbd15814df72e7/bin.tree.js');
  ctx.reply(response.data);
})

bot.on('text',(ctx) => {
  console.log(ctx.update.message);
  if(ctx.update.message.text == 'I Love You'){
    ctx.reply('I Love You Too ❤️');
  } else{
    ctx.reply(`i don\'t understand you, try sending "I Love You"`);
  }
})

bot.launch();
} catch (error) {
  console.log('Unexpected Error');
}

