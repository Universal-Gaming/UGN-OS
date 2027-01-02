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
      <a href="https://brain.universalgaming.us/" target="_blank" rel="noopener noreferrer" style={{ position: "fixed", top: 44, right: 8, zIndex: 3, padding: "6px 10px", borderRadius: 6, background: "#10162a", color: "#e6edff", fontSize: 12, textDecoration: "underline" }}>UGN Brain ↗</a>
      <AppsLoader />
    </Desktop>
  );
};

export default Index;
