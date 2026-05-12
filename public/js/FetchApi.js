let id = 1;
const names = ["Mongus", "Amongus", "Tongus", "Nongus", "Rongus", "Angus"];
const surnames = ["Bongus", "Xongus", "Zongus", "Songus", "Fongus", "Engus"];

export async function fetchComments(
  createPreloader,
  removePreloader,
  readStored,
  writeStored,
  renderComments,
  showToast
) {
  createPreloader();
  const controller = new AbortController();
  const timeOutId = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/comments?id_gte=${id}&_limit=3`,
      { signal: controller.signal }
    );

    if (!response.ok) {
      throw new Error("Комментарии не получены");
    }

    const data = await response.json();
    clearTimeout(timeOutId);

    if (data.length === 0) {
      throw new Error("Пустой json");
    }

    const stored = readStored();

    data.forEach((comment) => {
      stored.push({
        name: names[Math.floor(Math.random() * names.length)],
        surname: surnames[Math.floor(Math.random() * surnames.length)],
        email: comment.email,
        commentText: comment.body,
      });
    });

    writeStored(stored);
    renderComments();
    id += 4;
  } catch (err) {
    showToast("Что то пошло не так", "error");
  } finally {
    removePreloader();
  }
}
