'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { X, Send, Loader2, Bot, User, ChevronDown, Sprout } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIAssistantContext {
  page?: string;
  tool?: string;
  state?: string;
}

// Detect context from pathname (e.g. /en/tool/wheat-yield → tool context)
function detectContext(pathname: string): AIAssistantContext {
  const ctx: AIAssistantContext = {};
  const segments = pathname.split('/').filter(Boolean);
  // segments[0] = lang, segments[1] = section, segments[2] = slug
  if (segments[1] === 'tool' && segments[2]) {
    ctx.tool = segments[2].replace(/-/g, ' ');
    ctx.page = 'tool';
  } else if (segments[1] === 'state' && segments[2]) {
    ctx.state = segments[2].replace(/-/g, ' ');
    ctx.page = 'state';
  } else if (segments[1] === 'blog') {
    ctx.page = 'blog';
  }
  return ctx;
}

// Extract lang from pathname
function detectLang(pathname: string): string {
  const seg = pathname.split('/').filter(Boolean)[0];
  const validLangs = ['en', 'hi', 'ur', 'bn', 'mr', 'gu', 'pa', 'ta', 'te'];
  return validLangs.includes(seg) ? seg : 'en';
}

const PLACEHOLDERS: Record<string, string> = {
  en: 'Ask me about crops, fertilizers, schemes...',
  hi: 'फसल, खाद, सरकारी योजना के बारे में पूछें...',
  ur: 'فصل، کھاد، سرکاری اسکیم کے بارے میں پوچھیں...',
  bn: 'ফসল, সার, সরকারি প্রকল্প সম্পর্কে জিজ্ঞেস করুন...',
  mr: 'पीक, खते, सरकारी योजनांबद्दल विचारा...',
  gu: 'પાક, ખાતર, સરકારી યોજના વિશે પૂછો...',
  pa: 'ਫਸਲ, ਖਾਦ, ਸਰਕਾਰੀ ਯੋਜਨਾ ਬਾਰੇ ਪੁੱਛੋ...',
  ta: 'பயிர், உரம், அரசு திட்டம் பற்றி கேளுங்கள்...',
  te: 'పంటలు, ఎరువులు, ప్రభుత్వ పథకాల గురించి అడగండి...',
};

const WELCOME: Record<string, string> = {
  en: "🌾 Hello! I'm AgriBot. Ask me anything about farming — crops, fertilizers, irrigation, government schemes, or MSP prices.",
  hi: '🌾 नमस्ते! मैं AgriBot हूं। खेती से जुड़ा कोई भी सवाल पूछें — फसल, खाद, सिंचाई, सरकारी योजना या MSP।',
  ur: '🌾 السلام علیکم! میں AgriBot ہوں۔ کھیتی کے بارے میں کوئی بھی سوال پوچھیں۔',
  bn: '🌾 নমস্কার! আমি AgriBot। কৃষি বিষয়ক যেকোনো প্রশ্ন করুন।',
  mr: '🌾 नमस्कार! मी AgriBot आहे। शेतीविषयी कोणताही प्रश्न विचारा।',
  gu: '🌾 નમસ્તે! હું AgriBot છું। ખેતી વિશે ગમે તે પ્રશ્ન પૂછો।',
  pa: '🌾 ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ AgriBot ਹਾਂ। ਖੇਤੀ ਬਾਰੇ ਕੋਈ ਵੀ ਸਵਾਲ ਪੁੱਛੋ।',
  ta: '🌾 வணக்கம்! நான் AgriBot. விவசாயம் பற்றி எதுவும் கேளுங்கள்.',
  te: '🌾 నమస్కారం! నేను AgriBot. వ్యవసాయం గురించి ఏదైనా అడగండి.',
};

interface Props {
  lang?: string;
}

export function AiAssistantWidget({ lang: langProp }: Props = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const pathname = usePathname();

  const lang = langProp ?? detectLang(pathname);
  const context = detectContext(pathname);

  // Initialise welcome message on mount
  useEffect(() => {
    setMessages([{ role: 'assistant', content: WELCOME[lang] ?? WELCOME.en }]);
  }, [lang]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, isMinimized]);

  const sendMessage = useCallback(async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || isLoading) return;

    if (!overrideText) setInput('');

    const userMsg: Message = { role: 'user', content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsLoading(true);

    // Placeholder for streaming response
    const assistantPlaceholder: Message = { role: 'assistant', content: '' };
    setMessages([...newMessages, assistantPlaceholder]);

    try {
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          context,
          lang,
        }),
      });

      if (!res.ok || !res.body) throw new Error('API error');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6).trim();
          if (data === '[DONE]') break;

          try {
            const parsed = JSON.parse(data);
            // Handle both OpenAI streaming format and our fallback format
            const delta =
              parsed.choices?.[0]?.delta?.content ??
              parsed.content ??
              '';
            if (delta) {
              accumulated += delta;
              setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: 'assistant', content: accumulated };
                return updated;
              });
            }
          } catch {
            // malformed chunk, skip
          }
        }
      }
    } catch (err) {
      console.error('[AIAssistantWidget]', err);
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: 'assistant',
          content: '⚠️ Sorry, I could not connect right now. Please try again or call IFFCO Kisan helpline: 1800-103-1967 (free).',
        };
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages, context, lang]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setHasUnread(false);
  };

  return (
    <>
      {/* Floating trigger button */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          aria-label="Open AI Agricultural Assistant"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark transition-all flex items-center justify-center group"
        >
          <Bot size={26} />
          {hasUnread && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-white" />
          )}
          <span className="absolute right-16 bg-foreground text-background text-xs font-medium px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Ask AgriBot
          </span>
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div
          className={`fixed bottom-6 right-6 z-50 w-[22rem] md:w-96 rounded-2xl shadow-2xl border border-border bg-background flex flex-col transition-all duration-200 ${
            isMinimized ? 'h-14' : 'h-[520px] md:h-[560px]'
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-primary rounded-t-2xl text-white shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Sprout size={16} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-sm leading-none">AgriBot</p>
                <p className="text-xs text-green-100 mt-0.5">AI Agriculture Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(v => !v)}
                className="w-7 h-7 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
              >
                <ChevronDown size={16} className={`transition-transform ${isMinimized ? 'rotate-180' : ''}`} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Context chip */}
              {(context.tool || context.state) && (
                <div className="px-3 py-1.5 bg-primary-light border-b border-border shrink-0">
                  <p className="text-xs text-primary font-medium">
                    {context.tool && `📐 Viewing: ${context.tool} calculator`}
                    {context.state && `📍 Viewing: ${context.state} state page`}
                  </p>
                </div>
              )}

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 min-h-0">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        msg.role === 'assistant' ? 'bg-primary-light' : 'bg-accent/20'
                      }`}
                    >
                      {msg.role === 'assistant' ? (
                        <Bot size={14} className="text-primary" />
                      ) : (
                        <User size={14} className="text-accent" />
                      )}
                    </div>
                    <div
                      className={`max-w-[78%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-primary text-white rounded-tr-sm'
                          : 'bg-surface border border-border text-foreground rounded-tl-sm'
                      }`}
                    >
                      {msg.content || (
                        <span className="flex items-center gap-1 text-muted">
                          <Loader2 size={12} className="animate-spin" /> Thinking...
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick prompts — shown only at start */}
              {messages.length <= 1 && (
                <div className="px-3 pb-2 shrink-0">
                  <p className="text-xs text-muted mb-1.5">Quick questions:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['Best wheat varieties', 'PM Kisan scheme', 'How to reduce fertilizer cost'].map(q => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="text-xs bg-primary-light text-primary border border-primary/20 rounded-full px-2.5 py-1 hover:bg-primary hover:text-white transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="flex items-end gap-2 px-3 pb-3 pt-2 border-t border-border shrink-0">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={PLACEHOLDERS[lang] ?? PLACEHOLDERS.en}
                  rows={1}
                  className="flex-1 min-w-0 resize-none rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 max-h-24 overflow-y-auto"
                  style={{ minHeight: '38px' }}
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading}
                  className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                  aria-label="Send message"
                >
                  {isLoading ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <Send size={15} />
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
