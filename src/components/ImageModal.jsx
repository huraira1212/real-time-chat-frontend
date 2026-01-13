function ImageModal({ previewImage, setPreviewImage }) {
  if (!previewImage) return null;

  return (
    <div
      className="modal"
      onClick={() => setPreviewImage(null)} // click anywhere closes
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.75)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 100,
      }}
    >
      {/* Image container */}
      <div
        style={{
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()} // prevent modal click from closing
      >
        {/* Close button */}
        <button
          onClick={() => setPreviewImage(null)}
          style={{
            position: "absolute",
            top: "-10px",
            right: "-10px",
            background: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "30px",
            height: "30px",
            fontSize: "18px",
            cursor: "pointer",
            boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
          }}
        >
          ✕
        </button>

        {/* Image */}
        <img
          src={previewImage}
          alt="Preview"
          style={{
            maxWidth: "90vw",
            maxHeight: "90vh",
            borderRadius: "10px",
          }}
        />
      </div>
    </div>
  );
}

export default ImageModal;
