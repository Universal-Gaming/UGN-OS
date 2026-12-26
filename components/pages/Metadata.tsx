import Head from "next/head";
import { useCursor } from "components/pages/hooks/useCursor";
import { useFaviconAndTitle } from "components/pages/hooks/useFaviconAndTitle";
import desktopIcons from "public/.index/desktopIcons.json";
import { HIGH_PRIORITY_ELEMENT, PACKAGE_DATA } from "utils/constants";
import {
  getExtension,
  getMimeType,
  imageSrcs,
  isDynamicIcon,
} from "utils/functions";

const { alias, author } = PACKAGE_DATA;

const PreloadIcons: FC = () => (
  <>
    {desktopIcons.map((icon) => {
      const isSubIcon = icon.includes("/16x16/");
      const dynamicIcon = !isSubIcon && isDynamicIcon(icon);
      const extension = getExtension(icon);

      return (
        <link
          key={icon}
          as="image"
          href={dynamicIcon || isSubIcon ? undefined : icon}
          imageSrcSet={
            dynamicIcon
              ? imageSrcs(icon, 48, extension)
              : isSubIcon
                ? imageSrcs(icon.replace("16x16/", ""), 16, extension)
                : undefined
          }
          rel="preload"
          type={getMimeType(extension)}
          {...HIGH_PRIORITY_ELEMENT}
        />
      );
    })}
  </>
);

const Metadata: FC = () => {
  const { Favicon, title } = useFaviconAndTitle();

  return (
    <Head>
      <title>{title}</title>
      {Favicon}
      <meta
        content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, interactive-widget=resizes-content"
        name="viewport"
      />
      <meta content="Explore UGN OS, a desktop-inspired browser environment with interactive apps and tools from Universal Gaming Network." name="description" />
      <link href="https://os.universalgaming.us/" rel="canonical" />
      <meta content="index, follow, max-image-preview:large" name="robots" />
      <meta content="UGN OS — Browser Desktop Environment" property="og:title" />
      <meta content="website" property="og:type" />
      <meta content="https://os.universalgaming.us/" property="og:url" />
      <meta content="https://projects.universalgaming.us/social-preview-v3.png" property="og:image" />
      <meta content="summary_large_image" name="twitter:card" />
      <meta content="UGN OS — Browser Desktop Environment" name="twitter:title" />
      <meta content="Explore UGN OS, a desktop-inspired browser environment with interactive apps and tools from Universal Gaming Network." name="twitter:description" />
      <meta content="https://projects.universalgaming.us/social-preview-v3.png" name="twitter:image" />
      <meta content="Explore UGN OS, a desktop-inspired browser environment with interactive apps and tools from Universal Gaming Network." property="og:description" />
      <link
        href={`${author.url}/rss.xml`}
        rel="alternate"
        title={`RSS Feed for ${alias}`}
        type="application/rss+xml"
      />
      <PreloadIcons />
      {useCursor()}
    </Head>
  );
};

export default Metadata;
