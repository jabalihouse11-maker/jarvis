const { System, isPrivate } = require("../lib/");
const { extractUrlsFromText, getJson, isUrl } = require('./client/');


System({
	pattern: '(xnxx|xvd)',
	fromMe: isPrivate,
  nsfw: true,
	type: "download",
  desc: "xnxx downloader",
}, async (message, match) => {
  match = match || message.reply_message.text;
  if(!match) return await message.reply("_*need a query*_");
  if(isUrl(match)) {
    let url = (await extractUrlsFromText(match))[0];
    const result = await getJson(api + `download/xnxx?url=${url}`);
    await message.sendFromUrl(result, { caption: "👅💦" });
  } else {
    let url = await getJson(api + `search/xnxx?q=${match}`); 
    const { result } = await getJson(api + `download/xnxx?url=${url.result[0].link}`);
    await message.sendFromUrl(result.files.high, { caption: "👅💦" });
  };
});
