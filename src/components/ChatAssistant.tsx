import { MessageCircle, Send, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

interface ChatAssistantProps {
  open: boolean;
  onToggle: (next: boolean) => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-welcome',
    sender: 'bot',
    text: 'Hey there! Ask me about events, bookings, M-Pesa payments, verification, or the admin demo.',
  },
];

const QUICK_QUESTIONS = [
  { label: 'How to book?', question: 'How do I book an event?' },
  { label: 'Payment', question: 'How do I pay?' },
  { label: 'Verification', question: 'How is my booking verified?' },
];

function getLocalReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes('book') || q.includes('spot') || q.includes('reserve')) {
    return 'Pick any event under Discover, click "Book your spot", enter your name and email, and submit. Your reservation appears immediately in Your Umoja Space.';
  }
  if (q.includes('pay') || q.includes('mpesa') || q.includes('m-pesa') || q.includes('bank') || q.includes('ref')) {
    return 'You can select M-Pesa, Bank transfer, or Pay at venue when booking. If you already paid, enter your reference (e.g. QAB12XYZ), or add it later inside Your Umoja Space.';
  }
  if (q.includes('verif') || q.includes('confirm') || q.includes('status') || q.includes('pending')) {
    return 'Every new booking starts as Pending verification. Once an administrator confirms your payment reference in the Admin Workspace, your status flips to Verified.';
  }
  if (q.includes('admin') || q.includes('demo') || q.includes('login')) {
    return 'To test the Admin Workspace, click Sign in and use "Fill demo admin" (admin@umoja.demo / admin123). You can also use amina@umoja.demo / umoja123 for a participant view.';
  }
  if (q.includes('free') || q.includes('price') || q.includes('cost') || q.includes('kes')) {
    return 'Event prices range from Free (Sunday Civic & Storytelling Salon) up to KES 2,400 (Kilimani Courtyard Supper Club). Each card displays the price and spots remaining.';
  }
  if (q.includes('cancel')) {
    return 'You can cancel any booking that is still Pending verification directly from Your Umoja Space.';
  }
  return 'I can help with booking steps, M-Pesa or bank payment references, verification timelines, and demo admin access. Try asking one of those topics!';
}

export function ChatAssistant({ open, onToggle }: ChatAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: getLocalReply(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <>
      {/* Floating compact trigger */}
      {!open && (
        <button
          type="button"
          onClick={() => onToggle(true)}
          aria-label="Open Umoja help assistant"
          className="fixed right-5 bottom-5 z-40 h-11 px-4 rounded-xl bg-[#141A17] text-white text-xs font-semibold shadow-md hover:bg-[#0D6B4F] transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Ask Umoja</span>
        </button>
      )}

      {/* Assistant drawer */}
      {open && (
        <aside
          aria-label="Umoja help assistant"
          className="fixed right-5 bottom-5 z-50 w-[min(360px,calc(100vw-2.5rem))] rounded-2xl bg-white border border-[#141A17]/15 shadow-xl overflow-hidden flex flex-col max-h-[75vh]"
        >
          <div className="px-4 py-3.5 bg-[#141A17] text-white flex items-center justify-between gap-3">
            <div>
              <p className="font-display font-bold text-sm">Umoja assistant</p>
              <p className="text-[11px] text-white/75">Quick answers for events &amp; bookings</p>
            </div>
            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label="Close Umoja assistant"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-[#F7F7F4]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'ml-auto bg-[#0D6B4F] text-white'
                    : 'bg-white border border-[#141A17]/10 text-[#141A17]'
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="px-3 py-2 bg-white border-t border-[#141A17]/10 flex flex-wrap gap-1.5">
            {QUICK_QUESTIONS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => sendQuestion(item.question)}
                className="px-2.5 py-1 rounded-md border border-[#141A17]/15 bg-[#F7F7F4] text-[11px] font-medium text-[#141A17] hover:bg-[#ECECE7] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#141A17]/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Ask Umoja a question"
              className="flex-1 h-9 px-3 rounded-lg border border-[#141A17]/15 text-xs text-[#141A17] placeholder:text-[#727C77]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-lg bg-[#0D6B4F] text-white flex items-center justify-center hover:bg-[#0A563F] transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
