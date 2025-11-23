import { NextResponse } from 'next/server';
import { pipeline } from '@huggingface/transformers';

let embedder: any = null;

async function getEmbedder() {
    if (!embedder) {
        embedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
    }
    return embedder;
}

function cosineSimilarity(vecA: number[], vecB: number[]): number {
    if (!vecA || !vecB || vecA.length !== vecB.length) {
        return 0;
    }

    const dotProduct = vecA.reduce((sum, a, i) => {
        const bValue = vecB[i];
        if (typeof bValue !== 'undefined') {
            return sum + a * bValue;
        }
        return sum;
    }, 0);

    const normA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
    const normB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));

    if (normA === 0 || normB === 0) return 0;

    return dotProduct / (normA * normB);
}

function meanPool(data: Float32Array, dims: [number, number, number]): number[] {
    const [batch, tokens, emb] = dims;
    const pooled = new Array(emb).fill(0);
    for (let i = 0; i < tokens; i++) {
        for (let j = 0; j < emb; j++) {
            pooled[j] += data[i * emb + j];
        }
    }
    for (let j = 0; j < emb; j++) {
        pooled[j] /= tokens;
    }
    return pooled;
}


export async function POST(request: Request) {
    try {
        const { text } = await request.json();

        const embedder = await getEmbedder();
        const words = text.toLowerCase()
            .replace(/[^\w\s]/g, ' ')
            .split(/\s+/)
            .filter((word: string) => word.length > 2)
            .slice(0, 50);

        const textEmbedding = await embedder(text);
        const keywordScores = [];

        function isNumberArray(arr: any): arr is number[] {
            return Array.isArray(arr) && arr.every((v) => typeof v === 'number');
        }

        for (const word of words) {

            const wordEmbedding = await embedder(word);
            const textData = meanPool(textEmbedding.data, textEmbedding.dims);
            const wordData = meanPool(wordEmbedding.data, wordEmbedding.dims);
            if (
                typeof textData !== 'undefined' &&
                typeof wordData !== 'undefined' &&
                isNumberArray(textData) &&
                isNumberArray(wordData)
            ) {
                const similarity = cosineSimilarity(textData, wordData);
                keywordScores.push({ keyword: word, score: similarity });
            }
        }

        const topKeywords = keywordScores
            .sort((a, b) => b.score - a.score)
            .slice(0, 6);

        const bestKeyword = topKeywords[0]?.keyword || '';
        const hashtag = bestKeyword ? `#${bestKeyword.replace(/\s+/g, '')}` : '';

        return NextResponse.json({ keywords: topKeywords, hashtag });
    } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
    }
}
