class KeywordService {
    async extractKeywords(text: string) {
      const response = await fetch('/api/extract-keywords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      
      const data = await response.json();
      return data;
    }
    
    extractKeywordsSimple(text: string, count = 10) {
      const stopWords = new Set(['и', 'в', 'на', 'с', 'по', 'для', 'от', 'до', 'из', 'к']);
      const words = text.toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/)
        .filter(word => word.length > 2 && !stopWords.has(word));
      
      const wordCounts: Record<string, number> = {};
      words.forEach(word => {
        wordCounts[word] = (wordCounts[word] || 0) + 1;
      });
      
      return Object.entries(wordCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, count)
        .map(([keyword, count]) => ({ keyword, score: count }));
    }
  }
  
  export default new KeywordService();
  