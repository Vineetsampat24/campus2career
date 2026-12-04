import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Loader2, MessageCircle } from 'lucide-react';
import { sendChatMessage } from '../services/api';

const STARTER_PROMPTS = [
  'How can I improve my ATS score?',
  'What is my roadmap progress?',
  'Skills needed for AI / ML Engineer?',
  'Tips for HR & soft-skill interviews',
];

function formatCleanLines(text) {
  return String(text || '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/\*/g, '');
}

export default function ChatbotWidget({ userName }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Hi ${userName ? userName.split(' ')[0] : 'there'}! 👋 Welcome to Campus2Career Studio. Ask me about your live ATS score, roadmap streak, or any tech role.`,
    },
  ]);

  const scrollRef = useRef(null);
  const streamTimerRef = useRef(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingText, isOpen]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, []);

  const streamReplyRealTime = (fullText) => {
    const clean = formatCleanLines(fullText);
    const words = clean.split(/(\s+)/);
    let idx = 0;
    setStreamingText('');

    if (streamTimerRef.current) clearInterval(streamTimerRef.current);

    streamTimerRef.current = setInterval(() => {
      idx += 3;
      if (idx >= words.length) {
        clearInterval(streamTimerRef.current);
        streamTimerRef.current = null;
        setStreamingText('');
        setMessages((prev) => [...prev, { role: 'assistant', text: clean }]);
      } else {
        setStreamingText(words.slice(0, idx).join(''));
      }
    }, 28);
  };

  const handleSend = async (customText) => {
    const text = (customText ?? input).trim();
    if (!text || sending || streamingText) return;

    if (!customText) setInput('');
    const nextMessages = [...messages, { role: 'user', text }];
    setMessages(nextMessages);
    setSending(true);

    try {
      const res = await sendChatMessage({
        message: text,
        history: nextMessages.slice(-6),
      });
      setSending(false);
      streamReplyRealTime(res.reply || 'Here is what I found based on your profile.');
    } catch {
      setSending(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Could not reach the career assistant right now. Please try again in a moment.',
        },
      ]);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-[340px] sm:w-[390px] h-[500px] studio-card rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold leading-none">AI Career Assistant</h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
              aria-label="Close chatbot"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-zinc-50/70 dark:bg-[#0b0b0f]"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-sm'
                      : 'bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 rounded-bl-sm shadow-sm'
                  }`}
                >
                  {formatCleanLines(m.text)}
                </div>
              </div>
            ))}

            {streamingText && (
              <div className="flex justify-start">
                <div className="max-w-[86%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                  {streamingText}
                  <span className="inline-block w-1.5 h-3.5 bg-indigo-500 ml-0.5 animate-pulse align-middle" />
                </div>
              </div>
            )}

            {sending && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 flex items-center space-x-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-500" />
                  <span>Checking your live career data...</span>
                </div>
              </div>
            )}

            {messages.length <= 2 && !sending && !streamingText && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                  Quick questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="text-left px-2.5 py-1.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111115] flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your score, roadmap, or roles..."
              className="flex-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || sending || Boolean(streamingText)}
              className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="group flex items-center space-x-2.5 pl-4 pr-3 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-xl shadow-indigo-600/30 transition-all hover:scale-[1.03]"
      >
        <Sparkles className="w-4 h-4 text-amber-300" />
        <span className="text-xs font-semibold hidden sm:inline">
          {isOpen ? 'Close Assistant' : 'AI Career Chat'}
        </span>
        <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
          <MessageCircle className="w-4 h-4" />
        </span>
      </button>
    </div>
  );
}
