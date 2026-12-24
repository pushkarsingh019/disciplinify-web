import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.bubble.css";

const formats = [
  "bold", "italic", "underline", "strike", "link", "blockquote",
  "header", "list", "indent", "code", "code-block",
];

export default function JournalEditor({ value, onChange }) {
  // Avoid Quill's semantic HTML export until GHSA-v3m3-f69x-jf25 is fixed.
  return (
    <ReactQuill
      className="editor"
      theme="bubble"
      formats={formats}
      useSemanticHTML={false}
      value={value}
      onChange={onChange}
    />
  );
}
