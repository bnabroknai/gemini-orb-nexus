export const geminiService = {
  async determineApps(task: string, availableAppsList: string): Promise<string[]> {
    try {
      const response = await fetch('/api/determine-apps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task, availableAppsList })
      });
      if (!response.ok) throw new Error('Proxy error');
      return await response.json();
    } catch (e) {
      console.error("Failed to fetch from proxy", e);
      return ['multi-model-search', 'chat-with-docs', 'info-genius', 'research-viz'];
    }
  },

  async generateSpeech(text: string): Promise<string | null> {
    try {
      const response = await fetch('/api/generate-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      if (!response.ok) throw new Error('Proxy error');
      const data = await response.json();
      return data.audio;
    } catch (e) {
      console.error("TTS failed", e);
      return null;
    }
  }
};
