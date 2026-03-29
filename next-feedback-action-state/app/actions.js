"use server";

function sanitize(value) {
  return value.trim();
}

export async function submitFeedback(previousState, formData) {
  const payload = {
    name: sanitize(formData.get("name") || ""),
    email: sanitize(formData.get("email") || ""),
    productArea: sanitize(formData.get("productArea") || "Dashboard"),
    sentiment: sanitize(formData.get("sentiment") || "Loved it"),
    message: sanitize(formData.get("message") || ""),
  };

  const errors = {};

  if (!payload.name) errors.name = "Name is required.";
  if (!payload.email) {
    errors.email = "Email is required.";
  } else if (!/\S+@\S+\.\S+/.test(payload.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!payload.message) {
    errors.message = "Feedback message is required.";
  } else if (payload.message.length < 20) {
    errors.message = "Use at least 20 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Fix the highlighted fields and submit again.",
      errors,
      values: payload,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 900));

  return {
    status: "success",
    message: `Feedback captured for ${payload.productArea}.`,
    errors: {},
    values: {
      name: "",
      email: "",
      productArea: "Dashboard",
      sentiment: "Loved it",
      message: "",
    },
    receipt: payload,
  };
}
