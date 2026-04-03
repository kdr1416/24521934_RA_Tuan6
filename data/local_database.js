import * as SQLite from 'expo-sqlite';
const databaseName = 'Appdata.db';
export const getDBConnection = async () => {
    return await SQLite.openDatabaseAsync(databaseName);
};  

//Tao bang
export const createTables = async (db) => {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      image TEXT
    );
    CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    FOREIGN KEY (post_id) REFERENCES posts (id)
    );
  `);
};
//Cac ham
export const registerUser = async (db, name, email , password) => {
    if(!name.trim() || !email.trim() || !password.trim()){
        throw new Error("Vui lòng không để trống thông tin!");
    }
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
        throw new Error("Email không đúng định dạng!");
    }
    try {
        return await db.runAsync(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, password]
    );
    } catch (error) {
        throw error;
  }
};

export const loginUser = async (db, email, password) => {
    return await db.getFirstAsync(
    'SELECT * FROM users WHERE email = ? AND password = ?',
    [email, password]
  );
};

export const getAllPosts = async (db) => {
  return await db.getAllAsync('SELECT * FROM posts ORDER BY id DESC');
};

export const savePost = async (db, post) => {
  return await db.runAsync(
    'INSERT INTO posts (title, content, image) VALUES (?, ?, ?)',
    [post.title, post.content, post.image]
  );
};

export const getCommentsByPost = async (db, postId) => {
  return await db.getAllAsync('SELECT * FROM comments WHERE post_id = ?', [postId]);
};

export const saveComment = async (db, postId, content) => {
  return await db.runAsync(
    'INSERT INTO comments (post_id, content) VALUES (?, ?)',
    [postId, content]
  );
};