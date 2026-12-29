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
            <img alt="Total page visits, including repeat visits" height={20} id="ugn-visit-badge" referrerPolicy="no-referrer" hidden />
          </span>
          <script defer src="./ugn-visits.js" />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default Document;
