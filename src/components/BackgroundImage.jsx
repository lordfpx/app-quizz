export default function BackgroundImage({ src, isSnippet }) {
  return (
    <div className="absolute inset-0">
      <img
        src={src}
        alt="Capture d'écran d'application"
        className={`h-full w-full object-contain transition-transform duration-500 ${
          isSnippet ? "snippet-view" : ""
        }`}
      />
    </div>
  );
}
