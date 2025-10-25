export const changeUrlFromId = (url) => {
  return url.split("/").filter(Boolean).pop();
};
