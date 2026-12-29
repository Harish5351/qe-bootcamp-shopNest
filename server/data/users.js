export const users = [
  { id: 1, username: "testuser", password: "Test@123" },
  { id: 2, username: "demo", password: "Demo@123" }
];

export function findUser(username, password) {
  return users.find((u) => u.username === username && u.password === password);
}

export function findUserByUsername(username) {
  return users.find((u) => u.username === username);
}

export function usernameExists(username) {
  return users.some((u) => u.username === username);
}

export function findUserById(id) {
  return users.find((u) => u.id === id);
}
