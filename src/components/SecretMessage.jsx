import { useState } from "react";

function SecretMessage() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className="secret-box">
      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(event) => setIsChecked(event.target.checked)}
        />
        Show secret message
      </label>
      {isChecked ? (
        <p className="secret-message">
          Consistent practice matters more than speed when learning React.
        </p>
      ) : null}
    </div>
  );
}

export default SecretMessage;
