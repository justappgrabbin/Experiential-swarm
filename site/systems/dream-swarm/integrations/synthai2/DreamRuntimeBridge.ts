/**
 * SynthAi2 bridge target. This is intentionally small: SynthAi2 stays the host;
 * the verified Dream runtime stays the cognition/swarm service until the same
 * modules are vendored into the app build.
 */
export type DreamState = Record<string, any>;
export class DreamRuntimeBridge {
  constructor(public baseUrl = 'http://127.0.0.1:8787', public userId = 'local') {}
  async state(): Promise<DreamState> { const r = await fetch(`${this.baseUrl}/api/state?user=${encodeURIComponent(this.userId)}`); if(!r.ok) throw new Error(`Dream state ${r.status}`); return r.json(); }
  async chat(text: string, modality = 'language') { const r = await fetch(`${this.baseUrl}/api/chat`, {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({userId:this.userId,text,contact:{modality}})}); if(!r.ok) throw new Error(`Dream chat ${r.status}`); return r.json(); }
  async addTask(text: string, goalId?: string) { const r=await fetch(`${this.baseUrl}/api/tasks`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({userId:this.userId,text,goalId})});if(!r.ok)throw new Error(`Dream task ${r.status}`);return r.json(); }
  async completeTask(taskId: string, sentence?: string) { const r=await fetch(`${this.baseUrl}/api/tasks/${encodeURIComponent(taskId)}/complete`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({userId:this.userId,sentence})});if(!r.ok)throw new Error(`Dream complete ${r.status}`);return r.json(); }
}
