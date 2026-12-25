import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Loader2, MessageCircle } from 'lucide-react';
import { sendChatMessage } from '../services/api';

const STARTER_PROMPTS = [
  'How can I improve my ATS score?',
  'What is my roadmap progress?',
  'Skills needed for AI / ML Engineer?',
  'Tips for HR & soft-skill interviews',
];

const OUT_OF_SCOPE_REPLY =
  "Sorry, I don't have access or right to answer this. I can only help with Campus2Career topics such as your ATS score, resume building, career roadmaps, DSA practice, courses, certifications, soft skills, and interview preparation.";

const IN_SCOPE_REGEX =
  /\b(ats|resume|cv|score|scan|checker|builder|pdf|skill|skills|gap|roadmap|streak|progress|milestone|role|job|career|placement|campus|interview|hr|soft|communication|leadership|teamwork|aptitude|quiz|test|assessment|course|courses|cert|certificate|certification|dsa|leetcode|algorithm|array|tree|graph|dp|dynamic programming|linked list|stack|queue|heap|trie|binary search|coding|programming|developer|engineer|fullstack|full-stack|frontend|backend|mern|python|django|fastapi|flask|java|spring|php|laravel|react|node|express|mongodb|sql|mysql|postgres|docker|kubernetes|aws|cloud|devops|cyber|ai|ml|data|analytics|hello|hi|hey|help|thanks|thank you|campus2career|summary|bullet|grammar|portfolio|github|linkedin|project|fresher|salary|internship|learn|study|improve|missing|today|plan|prepare)\b/i;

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

    // Instant client-side scope guard for out-of-topic queries
    if (!IN_SCOPE_REGEX.test(text)) {
      streamReplyRealTime(OUT_OF_SCOPE_REPLY);
      return;
    }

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
        <div className="mb-3 w-[340px] max-w-[calc(100vw-2.5rem)] sm:w-[392px] h-[510px] max-h-[calc(100vh-7rem)] rounded-3xl glass-elevated shadow-[0_32px_90px_-20px_rgba(0,0,0,0.55)] dark:shadow-[0_32px_90px_-20px_rgba(0,0,0,0.88)] border border-slate-900/10 dark:border-white/[0.12] flex flex-col overflow-hidden animate-modal-pop">
          {/* Header */}
          <div className="relative px-4 py-3.5 bg-gradient-to-r from-sky-600 via-blue-600 to-violet-600 text-white flex items-center justify-between overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-glass-sheen pointer-events-none" />
            <div className="relative z-10 flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/25 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold leading-none flex items-center space-x-1.5">
                  <span>AI Career Assistant</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="relative z-10 p-1.5 rounded-xl hover:bg-white/15 transition-colors"
              aria-label="Close chatbot"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f7f6f2]/80 dark:bg-[#070a13]/90"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-gradient-to-br from-sky-600 to-blue-600 text-white rounded-br-sm shadow-sm shadow-blue-600/20'
                      : 'bg-white/95 dark:bg-[#101625] text-slate-800 dark:text-slate-100 border border-slate-900/[0.08] dark:border-white/[0.09] rounded-bl-sm shadow-sm'
                  }`}
                >
                  {formatCleanLines(m.text)}
                </div>
              </div>
            ))}

            {streamingText && (
              <div className="flex justify-start">
                <div className="max-w-[86%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line bg-white/95 dark:bg-[#101625] text-slate-800 dark:text-slate-100 border border-slate-900/[0.08] dark:border-white/[0.09] shadow-sm">
                  {streamingText}
                  <span className="inline-block w-1.5 h-3.5 bg-sky-500 dark:bg-cyan-400 ml-0.5 animate-pulse align-middle" />
                </div>
              </div>
            )}

            {sending && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2.5 rounded-2xl bg-white/95 dark:bg-[#101625] border border-slate-900/[0.08] dark:border-white/[0.09] text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500 dark:text-cyan-400" />
                  <span>Checking your live career data...</span>
                </div>
              </div>
            )}

            {messages.length <= 2 && !sending && !streamingText && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Quick questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="text-left px-2.5 py-1.5 rounded-xl bg-white/90 dark:bg-white/[0.05] hover:bg-sky-50 dark:hover:bg-white/[0.1] border border-slate-900/[0.08] dark:border-white/[0.09] text-[11px] text-slate-700 dark:text-slate-200 transition-colors"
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
            className="p-3 border-t border-slate-900/[0.08] dark:border-white/[0.08] bg-white/90 dark:bg-[#0b101d]/95 backdrop-blur-xl flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your score, roadmap, or roles..."
              className="flex-1 input-premium rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || sending || Boolean(streamingText)}
              className="p-2 rounded-xl btn-primary-glow text-white disabled:opacity-50"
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
        className="group relative overflow-hidden flex items-center space-x-2.5 pl-4 pr-3 py-2.5 rounded-full btn-primary-glow text-white"
      >
        <Sparkles className="w-4 h-4 text-cyan-200" />
        <span className="text-xs font-semibold hidden sm:inline">
          {isOpen ? 'Close Assistant' : 'AI Career Chat'}
        </span>
        <span className="w-7 h-7 rounded-full bg-white/15 ring-1 ring-white/25 flex items-center justify-center">
          <MessageCircle className="w-4 h-4" />
        </span>
      </button>
    </div>
  );
}
