export function UnsupportedBrowser({ reason }: { reason: string }) {
  return (
    <div className="error-screen" role="alert">
      <div className="panel">
        <p className="eyebrow">The hall cannot be drawn</p>
        <h1>WebGL2 required</h1>
        <p className="lede">{reason}</p>
        <p className="lede">
          Use a current version of Chrome, Edge, Firefox, or Safari, and turn on hardware acceleration.
        </p>
      </div>
    </div>
  )
}
