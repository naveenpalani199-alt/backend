const key = "learning-hub.day12.students.v1";
const sample = [{ _id: "sample", name: "Demo Student", email: "demo@example.com", age: 20, course: "React" }];
let save;
function restore(value) {
  try {
    const data = JSON.parse(value);
    if (Array.isArray(data)) return data;
  } catch { /* Start with the example if the saved value is invalid. */ }
  return sample;
}

// The sandbox has an opaque origin. The Hub supplies a private storage channel.
const ready = new Promise(resolve => {
  if (window === parent) {
    save = value => {
      try { localStorage.setItem(key, value); } catch { /* Memory only. */ }
    };
    try { resolve(restore(localStorage.getItem(key))); } catch { resolve(sample); }
    return;
  }
  document.getElementById("notice").hidden = true;
  function initialize(event) {
    if (event.source !== parent || event.data?.type !== "day12-init" || !event.ports.length) return;
    window.removeEventListener("message", initialize);
    save = value => event.ports[0].postMessage(value);
    resolve(restore(event.data.records));
  }
  window.addEventListener("message", initialize);
});

export function confirmDelete() {
  const dialog = document.querySelector("dialog");
  return new Promise(resolve => {
    dialog.returnValue = "cancel";
    dialog.addEventListener("close", () => resolve(dialog.returnValue === "yes"), { once: true });
    dialog.showModal();
  });
}

export async function demoFetch(url, { method = "GET", body } = {}) {
  const rows = await ready;
  if (method === "GET") return Response.json(rows);
  if (method === "POST") {
    rows.push({ ...JSON.parse(body), _id: crypto.randomUUID() });
  } else {
    const index = rows.findIndex(row => row._id === url.split("/").pop());
    if (index < 0) return new Response(null, { status: 404 });
    if (method === "DELETE") rows.splice(index, 1);
    else if (method === "PUT") Object.assign(rows[index], JSON.parse(body));
    else return new Response(null, { status: 405 });
  }
  save(JSON.stringify(rows));
  return new Response(null, { status: 200 });
}
