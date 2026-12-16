import { FileText } from "lucide-react";
import ProfileEmpty from "../ProfileEmpty/ProfileEmpty.jsx";

// Resumes can't be previewed yet; offer the file itself when there is one
function PDFViewer({ pdfUrl, isOwn, name, onEdit }) {
  if (!pdfUrl) {
    return isOwn ? (
      <ProfileEmpty
        icon={FileText}
        title="No resume yet"
        message="Add your resume so people hiring can read it."
        actionLabel="Add resume"
        onAction={onEdit}
      />
    ) : (
      <ProfileEmpty icon={FileText} title="No resume yet" message={`${name || "They"} hasn't added a resume.`} />
    );
  }

  return (
    <ProfileEmpty
      icon={FileText}
      title="Resume"
      message="Previews aren't available yet. Open the file to read it."
      actionLabel="Open resume"
      onAction={() => window.open(pdfUrl, "_blank", "noopener,noreferrer")}
    />
  );
}

export default PDFViewer;
