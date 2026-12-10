/**
 * Hub mark from the Castlewise ecosystem orbit — pin + crown + wordmark + tagline.
 * Assets match the official logo pieces from the ecosystem HTML.
 */
export function EcosystemHub() {
  return (
    <div className="eco-orbit__hub">
      <div className="eco-orbit__hub-inner">
        <div className="eco-orbit__mark" role="img" aria-label="Castlewise">
          <img
            className="eco-orbit__pin-img"
            src="/ecosystem/logo-pin.png"
            alt=""
            draggable={false}
          />
          <span className="eco-orbit__shine" aria-hidden="true" />
          <img
            className="eco-orbit__crown-img"
            src="/ecosystem/logo-crown.png"
            alt=""
            draggable={false}
          />
          <svg
            className="eco-orbit__sparks"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <g className="eco-orbit__spark">
              <path
                d="M92 14l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z"
                fill="#f2a20c"
              />
            </g>
            <g className="eco-orbit__spark" style={{ animationDelay: "1.2s" }}>
              <path
                d="M6 44l1.8 4.5 4.5 1.8-4.5 1.8L6 57l-1.8-4.9-4.5-1.8 4.5-1.8z"
                fill="#22b8e8"
              />
            </g>
          </svg>
        </div>

        <img
          className="eco-orbit__wordmark"
          src="/ecosystem/logo-wordmark.png"
          alt="Castlewise"
          draggable={false}
        />
        <img
          className="eco-orbit__tagline"
          src="/ecosystem/logo-tagline.png"
          alt="It's a deal!"
          draggable={false}
        />
      </div>
    </div>
  );
}
