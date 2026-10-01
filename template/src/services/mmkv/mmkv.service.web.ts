import { StorageKeys } from '@/constants';

class WebMMKVStorage {
  set(key: string, value: boolean | string | number | Uint8Array) {
    if (typeof window === 'undefined') return;
    try {
      if (typeof value === 'boolean') {
        localStorage.setItem(key, value ? 'true' : 'false');
      } else if (typeof value === 'number') {
        localStorage.setItem(key, value.toString());
      } else if (typeof value === 'string') {
        localStorage.setItem(key, value);
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (e) {
      console.warn('WebMMKVStorage set error:', e);
    }
  }

  getString(key: string): string | undefined {
    if (typeof window === 'undefined') return undefined;
    const value = localStorage.getItem(key);
    return value !== null ? value : undefined;
  }

  getNumber(key: string): number | undefined {
    if (typeof window === 'undefined') return undefined;
    const value = localStorage.getItem(key);
    if (value === null) return undefined;
    const num = Number(value);
    return isNaN(num) ? undefined : num;
  }

  getBoolean(key: string): boolean | undefined {
    if (typeof window === 'undefined') return undefined;
    const value = localStorage.getItem(key);
    if (value === null) return undefined;
    return value === 'true';
  }

  remove(key: string): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(key);
  }

  clearAll(): void {
    if (typeof window === 'undefined') return;
    localStorage.clear();
  }

  contains(key: string): boolean {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(key) !== null;
  }
}

export const mmkvStorage = new WebMMKVStorage();

class MMKVService {
  setData(key: StorageKeys, value: any) {
    try {
      if (typeof value === 'string' || typeof value === 'boolean' || typeof value === 'number') {
        mmkvStorage.set(key, value);
      } else {
        mmkvStorage.set(key, JSON.stringify(value));
      }
    } catch (error) {
      console.log('MMKV setData error', error);
    }
  }

  getString(key: StorageKeys) {
    return mmkvStorage.getString(key);
  }

  getNumber(key: StorageKeys) {
    return mmkvStorage.getNumber(key);
  }

  getBoolean(key: StorageKeys) {
    return mmkvStorage.getBoolean(key);
  }

  getObject(key: StorageKeys) {
    try {
      const data = mmkvStorage.getString(key);
      if (data) {
        return JSON.parse(data);
      }
    } catch (error) {
      return null;
    }
    return null;
  }

  remove(key: StorageKeys) {
    mmkvStorage.remove(key);
  }
}

export default new MMKVService();
