import React from "react";

export default function PageLoader({ visible = true }) {
  if (!visible) return null;

  return (
    <div className="PageLoader">
      <span className="whirly-loader" />
    </div>
  );
}
