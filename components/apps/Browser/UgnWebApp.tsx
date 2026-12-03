import { useEffect, useState } from "react";
import styled from "styled-components";
import { assetUrl } from "utils/functions";

const matches = (host: string, domain: string): boolean =>
  host === domain || host.endsWith(`.${domain}`);

export const isUgnWebApp = (url: URL): boolean =>
  url.protocol === "https:" &&
  ["youtube.com", "youtu.be", "discord.com", "discord.gg", "discord.universalgaming.us", "github.com", "microsoft.com", "microsoft365.com", "office.com", "live.com", "onenote.com"].some((domain) => matches(url.hostname, domain));

type Repository = {
  description: null | string;
  full_name: string;
  name: string;
};

const Panel = styled.section`
  background: #10142a;
  color: #e8f8ff;
  height: calc(100% - 79px);
  overflow: auto;
  padding: 24px;
  h2 { font-size: 22px; margin-bottom: 12px; }
  p { margin: 12px 0; }
  button, a { color: #e8f8ff; }
  button { background: #384a88; border-radius: 8px; padding: 12px 18px; margin: 8px 0; }
  input { background: #fff; color: #111; padding: 8px; width: 100%; }
  article { border-bottom: 1px solid #39445e; padding: 12px 0; }
  iframe { height: 280px; width: 100%; }
`;

const UgnWebApp: FC<{ url: string }> = ({ url }) => {
  const host = new URL(url).hostname;
  const github = matches(host, "github.com");
  const youtube = matches(host, "youtube.com") || matches(host, "youtu.be");
  const discord = matches(host, "discord.com") || matches(host, "discord.gg") || host === "discord.universalgaming.us";
  const [repos, setRepos] = useState<Repository[]>([]);
  const [status, setStatus] = useState("Loading public repositories…");
  const [page, setPage] = useState(1);
  const [video, setVideo] = useState("");
  const [videos, setVideos] = useState<string[]>([]);
  const [videoInput, setVideoInput] = useState("");
  const [guild, setGuild] = useState("");
  const [guildInput, setGuildInput] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    if (github) {
    fetch(`https://api.github.com/users/Universal-Gaming/repos?per_page=100&sort=updated&page=${page}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("GitHub request failed");
        const data = (await response.json()) as Repository[];
        setRepos(data);
        setStatus(data.length > 0 ? "" : "No more public repositories.");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("GitHub is unavailable. Open GitHub to continue.");
      });
    }
    return () => controller.abort();
  }, [github, page]);
  useEffect(() => {
    const controller = new AbortController();
    if (youtube || discord) {
      fetch(assetUrl("/ugn-community.json"), { signal: controller.signal })
        .then(async (response) => {
          if (!response.ok) throw new Error("Community metadata unavailable");
          const data = (await response.json()) as { guild: string; videos: string[] };
          if (youtube && Array.isArray(data.videos)) {
            setVideos(data.videos.filter((entry) => /^[\w-]{11}$/.test(entry)));
          }
          if (discord && /^\d{17,20}$/.test(data.guild)) setGuild(data.guild);
        })
        .catch(() => {
          // Manual controls remain available.
        });
    }
    return () => controller.abort();
  }, [discord, youtube]);
  return (
    <Panel aria-label="UGN web application">
      <h2>{github ? "UGN Repository Explorer" : youtube ? "UGN Video Viewer" : discord ? "Discord Community" : "Microsoft Web Application"}</h2>
      <p>{host}</p>
      <button onClick={() => window.open(url, "_blank", "noopener,noreferrer")} type="button">Open Application ↗</button>
      {github && (
        <>
          <p role="status">{status}</p>
          {repos.map((repo) => (
            <article key={repo.full_name}>
              <a href={`https://github.com/Universal-Gaming/${encodeURIComponent(repo.name)}`} rel="noopener noreferrer" target="_blank">{repo.name}</a>
              <p>{repo.description}</p>
            </article>
          ))}
          <button disabled={page === 1} onClick={() => setPage(page - 1)} type="button">Previous page</button>
          <button disabled={repos.length < 100} onClick={() => setPage(page + 1)} type="button">Next page</button>
        </>
      )}
      {youtube && (
        <>
          {videos.map((entry) => (
            <button key={entry} onClick={() => setVideo(entry)} type="button">
              <img alt="UGN video thumbnail" src={`https://i.ytimg.com/vi/${entry}/mqdefault.jpg`} width="160" />
            </button>
          ))}
          <p>Paste a YouTube video ID to watch an embeddable video inside UGN OS.</p>
          <input aria-label="YouTube video ID" onChange={({ target }) => setVideoInput(target.value)} value={videoInput} />
          <button disabled={!/^[\w-]{11}$/.test(videoInput)} onClick={() => setVideo(videoInput)} type="button">Play video</button>
          {video && <iframe allow="encrypted-media; fullscreen; picture-in-picture" src={`https://www.youtube-nocookie.com/embed/${video}`} title="YouTube video" />}
        </>
      )}
      {discord && (
        <>
          <p>Join the UGN community, or enter a server ID with its public widget enabled.</p>
          <input aria-label="Discord server ID" onChange={({ target }) => setGuildInput(target.value)} value={guildInput} />
          <button disabled={!/^\d{17,20}$/.test(guildInput)} onClick={() => setGuild(guildInput)} type="button">Show server widget</button>
          {guild && <iframe sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts" src={`https://discord.com/widget?id=${guild}&theme=dark`} title="Discord server widget" />}
        </>
      )}
      {!github && !youtube && !discord && <p>Sign in securely on the official Microsoft website. UGN OS does not collect your credentials.</p>}
    </Panel>
  );
};

export default UgnWebApp;
