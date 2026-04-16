import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, '../database');

// Ensure database directory and files exist
const initDB = () => {
  if (!fs.existsSync(DB_PATH)) fs.mkdirSync(DB_PATH, { recursive: true });

  const files = {
    'users.json': [],
    'workouts.json': [],
    'diet_plans.json': [],
    'sessions.json': [],
    'analytics.json': []
  };

  for (const [file, defaultData] of Object.entries(files)) {
    const filePath = path.join(DB_PATH, file);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
    }
  }
};

initDB();

const readDB = (collection) => {
  try {
    const data = fs.readFileSync(path.join(DB_PATH, `${collection}.json`), 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

const writeDB = (collection, data) => {
  fs.writeFileSync(path.join(DB_PATH, `${collection}.json`), JSON.stringify(data, null, 2));
};

export const db = {
  find: (collection, query = {}) => {
    const data = readDB(collection);
    return data.filter(item =>
      Object.entries(query).every(([k, v]) => item[k] === v)
    );
  },
  findOne: (collection, query = {}) => {
    const data = readDB(collection);
    return data.find(item =>
      Object.entries(query).every(([k, v]) => item[k] === v)
    ) || null;
  },
  insert: (collection, doc) => {
    const data = readDB(collection);
    const newDoc = { ...doc, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    data.push(newDoc);
    writeDB(collection, data);
    return newDoc;
  },
  update: (collection, query, updates) => {
    const data = readDB(collection);
    let updated = null;
    const newData = data.map(item => {
      if (Object.entries(query).every(([k, v]) => item[k] === v)) {
        updated = { ...item, ...updates, updatedAt: new Date().toISOString() };
        return updated;
      }
      return item;
    });
    writeDB(collection, newData);
    return updated;
  },
  delete: (collection, query) => {
    const data = readDB(collection);
    const newData = data.filter(item =>
      !Object.entries(query).every(([k, v]) => item[k] === v)
    );
    writeDB(collection, newData);
    return data.length - newData.length;
  },
  getAll: (collection) => readDB(collection)
};
