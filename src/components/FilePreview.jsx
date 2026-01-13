function FilePreview({ file, previewFile }) {
  if (!file) return null;

  return (
    <div className="preview">
      {previewFile ? (
        <img src={previewFile} className="chat-img" />
      ) : (
        <p>📄 {file.name}</p>
      )}
    </div>
  );
}

export default FilePreview;
