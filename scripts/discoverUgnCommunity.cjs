// Public metadata only; no tokens, cookies or private API keys.
const { writeFileSync } = require("node:fs");
const data = { videos: [], guild: "" };
const get = async (url, options = {}) => {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response;
};
(async () => {
  await Promise.allSettled([
    (async () => {
      const html = await (await get("https://www.youtube.com/@_UniversalGaming")).text();
      const channel = html.match(/"externalId":"(UC[A-Za-z0-9_-]{22})"/)?.[1] ||
        html.match(/"channelId":"(UC[A-Za-z0-9_-]{22})"/)?.[1];
      if (!channel) throw new Error("Channel ID unavailable");
      const feed = await (await get("https://www.youtube.com/feeds/videos.xml?channel_id=" + channel)).text();
      data.videos = [...new Set([...feed.matchAll(/<yt:videoId>([A-Za-z0-9_-]{11})<\/yt:videoId>/g)].map(match => match[1]))].slice(0, 15);
    })().catch(error => console.warn("YouTube discovery:", error.message)),
    (async () => {
      let url = new URL("https://discord.universalgaming.us");
      for (let i = 0; i < 5; i++) {
        if (url.protocol !== "https:") throw new Error("Invalid invite scheme");
        const code = url.hostname === "discord.gg" ? url.pathname.split("/")[1] :
          url.hostname === "discord.com" ? url.pathname.match(/^\/invite\/([\w-]+)\/?$/)?.[1] : "";
        if (code && /^[\w-]+$/.test(code)) {
          const invite = await (await get("https://discord.com/api/v10/invites/" + encodeURIComponent(code))).json();
          if (/^\d{17,20}$/.test(invite.guild?.id || "")) data.guild = invite.guild.id;
          return;
        }
        if (url.hostname !== "discord.universalgaming.us") throw new Error("Unrecognized invite redirect");
        const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(12000) });
        const next = response.headers.get("location");
        if (!next) throw new Error("Invite redirect unavailable");
        url = new URL(next, url);
      }
    })().catch(error => console.warn("Discord discovery:", error.message))
  ]);
  writeFileSync("public/ugn-community.json", JSON.stringify(data));
  console.log("Community discovery:", data.videos.length, "videos; Discord:", Boolean(data.guild));
})().catch(error => { console.error(error); process.exitCode = 1; });
