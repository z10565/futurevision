import { useState, useCallback, useRef } from 'react';

export function useClaudeStream() {
  const [streamedText, setStreamedText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  const startStream = useCallback(async (messages, onChunk, systemPrompt) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    setStreamedText('');
    setIsStreaming(true);
    setError(null);

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    if (!apiKey) {
      setError('API key not configured. Please set VITE_ANTHROPIC_API_KEY in your .env file.');
      setIsStreaming(false);
      return '';
    }

    try {
      const body = {
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        stream: true,
        messages,
      };
      if (systemPrompt) body.system = systemPrompt;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify(body),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim();
            if (data === '[DONE]') continue;
            try {
              const parsed = JSON.parse(data);
              if (parsed.type === 'content_block_delta' && parsed.delta?.type === 'text_delta') {
                const text = parsed.delta.text;
                fullText += text;
                setStreamedText(fullText);
                if (onChunk) onChunk(text, fullText);
              }
            } catch {
              // skip malformed SSE lines
            }
          }
        }
      }

      setIsStreaming(false);
      return fullText;
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message);
      }
      setIsStreaming(false);
      return '';
    }
  }, []);

  const stopStream = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsStreaming(false);
  }, []);

  return { streamedText, isStreaming, error, startStream, stopStream };
}
