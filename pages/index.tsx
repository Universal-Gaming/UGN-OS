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
          background: "linear-gradient(125deg,#111e3d,#2a1650)",
          border: "1px solid #67dfff99",
          borderRadius: 9,
          color: "#e7faff",
          display: "inline-flex",
          alignItems: "center",
          boxSizing: "border-box",
          fontSize: 12,
          fontWeight: 700,
          minHeight: 36,
          padding: "6px 10px",
          position: "fixed",
          right: 8,
          textDecoration: "none",
          top: 44,
          zIndex: 3,
        }}
        target="_blank"
      >
        UGN Studios Brain ↗
      </a>
      <AppsLoader />
    </Desktop>
  );
};

export default Index;
