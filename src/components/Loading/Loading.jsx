import "./Loading.css";

const Loading = () => {
  return (
    <div className="background" role="status" aria-live="polite">
      <span className="sr-only">Loading portfolio</span>
      <div className="atom" aria-hidden="true">
        <div className="circle-1">R</div>
        <div className="circle-2">K</div>
      </div>
    </div>
  );
};

export default Loading;
