import AppsLoader from "components/system/Apps/AppsLoader";
import Desktop from "components/system/Desktop";
import Taskbar from "components/system/Taskbar";
import useGlobalErrorHandler from "hooks/useGlobalErrorHandler";
import useGlobalKeyboardShortcuts from "hooks/useGlobalKeyboardShortcuts";
import useIFrameFocuser from "hooks/useIFrameFocuser";
import useUrlLoader from "hooks/useUrlLoader";
import { keepCanvasesReadable } from "utils/readableCanvas";

// Before any app creates a canvas context
if (typeof window !== "undefined") keepCanvasesReadable(window);

const Index: FC = () => {
  useIFrameFocuser();
  useUrlLoader();
  useGlobalKeyboardShortcuts();
  useGlobalErrorHandler();

  return (
    <Desktop>
      <Taskbar />
      <style>{"a.ugn-brain-button.ugn-discovery-link::before{content:\"\";display:inline-block;width:17px;height:17px;flex:0 0 17px;background:center/contain no-repeat url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAABmklEQVR4nO2aMXIDIQxF5UxyAJ8iVdKkSZMD+DZpcgo3vk0O4CaNm3Q+i5sUzHiYXRAgfSNw9Cp7lpH0DMsC6812+0Iz82BdgBYXsMYFrHEBa1zAmkfrApbsz6f469fzG99+wy8lWsMpWaSrScoNoXW4ZAIUueB80qyALJwYPixzNS0gDtef6WchF7BmDgFmJk0LFOd77H3MRxM+B7o5aKonwZMY+2zWRysI1GSVJV7HkQWRCOjTo34C0sxCi5T1twSwetL0QLKauJSfw2986f3zlW8vQytAqV/04/sp1/i4u1w/QxbnAIHAVYOpPhAcUFsLmAAR7c+nYvWBMJwgIJcSt96vJUEKLO5aSMsicyzmGFzAGheIqJ8cB51GTU4rYAKh+nilkOO4uwBV//1aaO7VqKwarMP0O7J73xPPfSpRnOwg04jSISvQp/qaXJKTuZ7VF6MJ39B0RuwwikCRnMM0AjnuVIAfkSanDzma3w8MVT3xQ2hd602rl3U78mQOQuu/DYa7iVu7fbgeaGW4HmjFBaxxAWtcwJo/TlnDvSUbd/AAAAAASUVORK5CYII=\");animation:ugnDiscoveryPulse 3s ease-in-out infinite}a.ugn-brain-button.ugn-discovery-galaxy::before{background-image:url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9InMiIGN4PSIuNCIgY3k9Ii4zNSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZmYmU2Ii8+PHN0b3Agb2Zmc2V0PSIuNDUiIHN0b3AtY29sb3I9IiNmZmMyNDciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlNDU0MWMiLz48L3JhZGlhbEdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD0iaCI+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iI2ZmOWEzZCIgc3RvcC1vcGFjaXR5PSIuNyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOWEzZCIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InIiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzdkZjNmZiIvPjxzdG9wIG9mZnNldD0iLjUiIHN0b3AtY29sb3I9IiNjNzliZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZjhhZDgiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIGZpbGw9IiMwNzA0MWEiLz48Y2lyY2xlIGN4PSIyNTYiIGN5PSIyNTYiIHI9IjE5MCIgZmlsbD0idXJsKCNoKSIvPgo8ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMjIgMjU2IDI1NikiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNyKSIgc3Ryb2tlLXdpZHRoPSIyMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cGF0aCBkPSJNNDYgMjU2QTIxMCA3OCAwIDAgMSA0NjYgMjU2Ii8+PC9nPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iMTA4IiBmaWxsPSJ1cmwoI3MpIi8+CjxnIHRyYW5zZm9ybT0icm90YXRlKC0yMiAyNTYgMjU2KSI+PHBhdGggZD0iTTQ2NiAyNTZBMjEwIDc4IDAgMCAxIDQ2IDI1NiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI3IpIiBzdHJva2Utd2lkdGg9IjIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48Y2lyY2xlIGN4PSIzODEiIGN5PSIzMTkiIHI9IjMwIiBmaWxsPSIjN2RmM2ZmIi8+PC9nPjwvc3ZnPg==\");animation-delay:-1.5s}@keyframes ugnDiscoveryPulse{0%,100%{transform:scale(1);filter:drop-shadow(0 0 2px #a790fa)}50%{transform:scale(1.12) rotate(5deg);filter:drop-shadow(0 0 5px #5df3ff)}}@media(prefers-reduced-motion:reduce){a.ugn-brain-button.ugn-discovery-link::before{animation:none!important}}"}</style>
      <div aria-label="Explore UGN Studios" role="group" style={{display:"flex",flexWrap:"wrap",gap:4,maxWidth:"calc(100% - 16px)",position:"fixed",right:8,top:44,zIndex:3}}>
        {[
          {kind:"brain",name:"Brain",url:"https://brain.universalgaming.us/"},
          {kind:"galaxy",name:"Galaxy",url:"https://galaxy.universalgaming.us/"},
        ].map(({kind,name,url}) => (
          <a key={kind} aria-label={`UGN Studios ${name}`} className={`ugn-brain-button ugn-discovery-link ugn-discovery-${kind}`} href={url} rel="noopener noreferrer"
            style={{alignItems:"center",background:"linear-gradient(125deg,#111e3d,#2a1650)",border:"1px solid #67dfff99",borderRadius:9,boxSizing:"border-box",color:"#e7faff",display:"inline-flex",fontSize:12,fontWeight:700,gap:4,minHeight:36,padding:"6px 8px",textDecoration:"none"}} target="_blank">
            {name}
          </a>
        ))}
      </div>
      <AppsLoader />
    </Desktop>
  );
};

export default Index;
