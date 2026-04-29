const BASE_URL = "https://dummyjson.com/todos";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }

  return response.json();
}

export function getTodos() {
  return request(BASE_URL, {
    method: "GET",
  });
}

export function createTodo(todo) {
  return request(`${BASE_URL}/add`, {
    method: "POST",
    body: JSON.stringify(todo),
  });
}

export function updateTodo(id, data) {
  return request(`${BASE_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteTodo(id) {
  return request(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
}
