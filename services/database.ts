
import { Question, Difficulty } from '../types';

const DB_NAME = 'QuizeX_LocalDB';
const DB_VERSION = 1;
const STORE_NAME = 'cached_quizzes';

export interface CachedQuiz {
  id: string; // key: lang:topic:difficulty
  topic: string;
  language: string;
  difficulty: Difficulty;
  questions: Question[];
  timestamp: number;
}

class LocalQuizStore {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    if (this.db) return;

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };

      request.onsuccess = (event) => {
        this.db = (event.target as IDBOpenDBRequest).result;
        resolve();
      };

      request.onerror = () => reject('Failed to open IndexedDB');
    });
  }

  private generateKey(language: string, topic: string, difficulty: Difficulty): string {
    return `${language}:${topic.toLowerCase().trim()}:${difficulty}`;
  }

  async saveQuiz(language: string, topic: string, difficulty: Difficulty, questions: Question[]): Promise<void> {
    await this.init();
    if (!this.db) return;

    const id = this.generateKey(language, topic, difficulty);
    const entry: CachedQuiz = {
      id,
      topic,
      language,
      difficulty,
      questions,
      timestamp: Date.now()
    };

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(entry);

      request.onsuccess = () => resolve();
      request.onerror = () => reject('Failed to save quiz to local DB');
    });
  }

  async getQuiz(language: string, topic: string, difficulty: Difficulty): Promise<Question[] | null> {
    await this.init();
    if (!this.db) return null;

    const id = this.generateKey(language, topic, difficulty);

    return new Promise((resolve) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(id);

      request.onsuccess = () => {
        const result = request.result as CachedQuiz;
        resolve(result ? result.questions : null);
      };
      request.onerror = () => resolve(null);
    });
  }

  async getCacheStats(): Promise<{ count: number; topics: string[] }> {
    await this.init();
    if (!this.db) return { count: 0, topics: [] };

    return new Promise((resolve) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => {
        const results = request.result as CachedQuiz[];
        resolve({
          count: results.length,
          topics: Array.from(new Set(results.map(r => r.topic)))
        });
      };
      request.onerror = () => resolve({ count: 0, topics: [] });
    });
  }
}

export const localQuizStore = new LocalQuizStore();
