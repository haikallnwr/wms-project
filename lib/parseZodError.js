export default function parsedError(errorMsg) {
  try {
    const errObj = JSON.parse(errorMsg);
    const zodErrors = JSON.parse(errObj.message);
    return zodErrors[0]?.message;
  } catch {
    return errorMsg;
  }
}
