import NextDocument, {
  type DocumentContext,
  type DocumentInitialProps,
  Head,
  Html,
  Main,
  NextScript,
} from "next/document";
import { ServerStyleSheet } from "styled-components";
import { DEFAULT_LOCALE } from "utils/constants";

const withStyledComponents = async (
  ctx: DocumentContext
): Promise<DocumentInitialProps> => {
  const { renderPage } = ctx;
  const sheet = new ServerStyleSheet();

  try {
    ctx.renderPage = () =>
      renderPage({
        enhanceApp: (App) => (props) => sheet.collectStyles(<App {...props} />),
      });

    const { styles, ...initialProps } = await NextDocument.getInitialProps(ctx);

    return {
      ...initialProps,
      styles: [styles, sheet.getStyleElement()],
    };
  } finally {
    sheet.seal();
  }
};

// eslint-disable-next-line react/prefer-function-component
class Document extends NextDocument {
  public static override async getInitialProps(
    ctx: DocumentContext
  ): Promise<DocumentInitialProps> {
    return withStyledComponents(ctx);
  }

  public override render(): React.JSX.Element {
    return (
      <Html lang={DEFAULT_LOCALE}>
        <Head>
          <style>{"#ugn-visit-counter{display:inline-flex;align-items:center;vertical-align:middle;width:max-content;max-width:100%;padding:4px 7px;border:1px solid #514373;border-radius:6px;background:#10162a;color:#e6edff;font:600 11px/1.2 system-ui,sans-serif;letter-spacing:0;white-space:nowrap;pointer-events:none;box-sizing:border-box}#ugn-visit-counter img{display:block;height:20px;width:auto;max-width:100%;object-fit:contain}#ugn-visit-counter[hidden],#ugn-visit-counter [hidden]{display:none!important}#ugn-visit-counter{position:fixed;top:8px;right:8px;z-index:2}"}</style>
        </Head>
        <body>
          <Main />
          <span id="ugn-visit-counter" title="Total page visits, including repeat visits" hidden>
            <span id="ugn-visit-fallback" role="status">Visits: …</span>
            <img id="ugn-visit-badge" alt="Total page visits, including repeat visits" height={20} referrerPolicy="no-referrer" hidden />
          </span>
          <script dangerouslySetInnerHTML={{ __html: "/* UGN public page-visit counter; no requests on local previews. */\n(function(){\n const official=location.hostname===\"os.universalgaming.us\";\n const legacy=location.hostname==='universal-gaming.github.io'&&(location.pathname===\"/UGN-OS\"||location.pathname.startsWith(\"/UGN-OS/\"));\n if(location.protocol!=='https:'||(!official&&!legacy))return;\n const counter=document.getElementById('ugn-visit-counter'),fallback=document.getElementById('ugn-visit-fallback'),badge=document.getElementById('ugn-visit-badge');\n if(!counter||!fallback||!badge||badge.hasAttribute('src'))return;\n counter.hidden=false;\n const unavailable=()=>{badge.hidden=true;fallback.hidden=false;fallback.textContent='Visits: —';counter.title='Visit counter unavailable';};\n const timeout=setTimeout(unavailable,10000);\n badge.onload=()=>{clearTimeout(timeout);badge.hidden=false;fallback.hidden=true;counter.title='Total page visits, including repeat visits';};\n badge.onerror=()=>{clearTimeout(timeout);unavailable();};\n badge.src=\"https://hits.sh/universal-gaming.github.io/UGN-OS.svg?view=total&style=flat-square&label=Visits&color=4b367f&labelColor=10162a\";\n})();" }} />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default Document;
