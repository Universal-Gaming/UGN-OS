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
      <a
        href="https://brain.universalgaming.us/"
        rel="noopener noreferrer"
        style={{
          background: "#10162a",
          borderRadius: 6,
          color: "#e6edff",
          fontSize: 12,
          padding: "6px 10px",
          position: "fixed",
          right: 8,
          textDecoration: "underline",
          top: 44,
          zIndex: 3,
        }}
        target="_blank"
      >
        UGN Brain ↗
      </a>
      <AppsLoader />
    </Desktop>
  );
};

export default Index;
