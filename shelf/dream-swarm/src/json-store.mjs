import fs from 'node:fs/promises';
import path from 'node:path';

const clone = (value) => value == null ? value : structuredClone(value);

export class JsonFileStore {
  constructor(file) {
    this.file = file;
    this.data = null;
  }
  async #load() {
    if (this.data) return;
    try { this.data = JSON.parse(await fs.readFile(this.file, 'utf8')); }
    catch { this.data = {}; }
  }
  async get(key) { await this.#load(); return clone(this.data[String(key)] ?? null); }
  async put(key, value) {
    await this.#load();
    this.data[String(key)] = clone(value);
    await fs.mkdir(path.dirname(this.file), { recursive: true });
    const temp = `${this.file}.tmp`;
    await fs.writeFile(temp, JSON.stringify(this.data, null, 2));
    await fs.rename(temp, this.file);
    return true;
  }
  async delete(key) {
    await this.#load();
    delete this.data[String(key)];
    await fs.writeFile(this.file, JSON.stringify(this.data, null, 2));
    return true;
  }
}
