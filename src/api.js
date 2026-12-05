/*
  index.html loads the course API (courseraap/capstone/main/api.js), but GitHub
  serves it as text/plain, so browsers refuse to run it. This is a local copy of
  the same code, used whenever window.fetchAPI / window.submitAPI are missing.
*/

const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    return (s = (s * a) % m) / m;
  };
};

const localFetchAPI = function (date) {
  const result = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) result.push(i + ':00');
    if (random() < 0.5) result.push(i + ':30');
  }
  return result;
};

const localSubmitAPI = function (formData) {
  return true;
};

const globalApi = typeof window !== 'undefined' ? window : {};

export const fetchAPI = (date) =>
  typeof globalApi.fetchAPI === 'function' ? globalApi.fetchAPI(date) : localFetchAPI(date);

export const submitAPI = (formData) =>
  typeof globalApi.submitAPI === 'function' ? globalApi.submitAPI(formData) : localSubmitAPI(formData);
