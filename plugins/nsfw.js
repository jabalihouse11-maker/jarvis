const { System } = require("../lib/");
const { extractUrlsFromText, getJson, isUrl } = require('./client/');


System({
	pattern: '(xnxx|xvd)',
	fromMe: true,
	nsfw: true,
	type: "download",
	desc: "xnxx downloader",
}, async (message, match) => {
  match = match || message.reply_message.text;
  if(!match) return await message.reply("_*need a query*_");
  if(isUrl(match)) {
    let url = (await extractUrlsFromText(match))[0];
    await message.sendFromUrl(api + `download/xnxx?url=${encodeURIComponent(url)}`, { caption: "👅💦" });
  } else {
    let { result } = await getJson(api + `search/xnxx?q=${encodeURIComponent(match)}`);
    result = (result || []).filter(v => !/teen|school|young|child|kid|loli/i.test(v.title));
    if(!result.length) return await message.reply("_*No results found*_");
    let values = result.sort(() => Math.random() - 0.5).slice(0, 5).map((v, i) => ({ displayText: `${i + 1}. ${v.title.slice(0, 90)}`, id: `xnxx ${v.link}` }));
    await message.send(`Results for: ${match}`, { values, onlyOnce: true, withPrefix: true, participates: [message.sender] }, "poll");
  };
});
