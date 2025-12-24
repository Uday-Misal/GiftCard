export default function Envelope({ onOpen }) {
  return (
    <div className="envelope-wrapper" onClick={onOpen}>
      <div className="envelope fancy">
        <div className="env-back"></div>
        <div className="env-front"></div>
        <div className="env-flap"></div>
      </div>
      <p className="env-hint">Open</p>
    </div>
  );
}
