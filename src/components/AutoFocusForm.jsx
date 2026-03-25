import { useEffect, useRef } from "react";

function AutoFocusForm() {
  const firstInputRef = useRef(null);

  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  return (
    <form className="focus-form">
      <input ref={firstInputRef} type="text" placeholder="First name" />
      <input type="email" placeholder="Email address" />
    </form>
  );
}

export default AutoFocusForm;
