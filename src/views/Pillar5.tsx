import { useState, useRef, useEffect, useCallback } from 'react';
import { useApp } from '@/context';
import {
  Bot,
  Zap,
  Building2,
  Hash,
  AlertTriangle,
  Linkedin,
  Inbox,
  ShieldCheck,
  Ban,
  Network,
  Lock,
  Check,
  Play,
  RotateCcw,
  SkipForward,
  Radio,
  User,
  CreditCard,
  Send,
  Sparkles,
  Film,
  AlertCircle,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'scammer' | 'alex';
  text: string;
  timestamp: string;
  status: 'sent';
}

interface HarvestedPayload {
  bankName: string | null;
  accountNumber: string | null;
  ifscCode: string | null;
  upiId: string | null;
}

type ChatMode = 'demo' | 'live';

const conversationScript: { sender: 'scammer' | 'alex'; text: string; typingDelay: number }[] = [
  {
    sender: 'scammer',
    text: 'URGENT NOTICE: Discrepancy in FY25 GST filing for Apex Industrial. Pay ₹25,000 penalty immediately to prevent a legal order freezing company bank accounts.',
    typingDelay: 1500,
  },
  {
    sender: 'alex',
    text: 'Hi Vikram, thanks for reaching out on LinkedIn. I am trying to resolve this right now so our Managing Director isn\'t alerted. The link in your message is giving an error. Can you share direct Bank A/C and IFSC details so I can transfer ₹25,000 via Tally NEFT immediately?',
    typingDelay: 1200,
  },
  {
    sender: 'scammer',
    text: 'Process ₹25,000 via NEFT to HDFC Bank, A/C: 918200045123, IFSC: HDFC0000123, Beneficiary: Apex Trade Solutions. Send payment receipt screenshot here once done!',
    typingDelay: 2000,
  },
  {
    sender: 'alex',
    text: 'Got it. Our Zoho Books payment system requires a UPI VPA to auto-clear instantly. Do you have a direct tax department UPI ID so I can process it right this second?',
    typingDelay: 1000,
  },
  {
    sender: 'scammer',
    text: 'Transfer directly to UPI ID: pay-tax-dept@upi. Do not delay or recovery proceedings start in 1 hour.',
    typingDelay: 1500,
  },
];

const initialPayload: HarvestedPayload = {
  bankName: null,
  accountNumber: null,
  ifscCode: null,
  upiId: null,
};

const GEMINI_FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/gemini-honeypot`;

export default function Pillar5() {
  const { addThreat, pushToast } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentTurn, setCurrentTurn] = useState(0);
  const [isScammerTyping, setIsScammerTyping] = useState(false);
  const [isAlexTyping, setIsAlexTyping] = useState(false);
  const [harvested, setHarvested] = useState<HarvestedPayload>(initialPayload);
  const [autoPushed, setAutoPushed] = useState(false);
  const [autoBlocked, setAutoBlocked] = useState(false);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [statusLabel, setStatusLabel] = useState('Awaiting simulation start...');
  const [chatMode, setChatMode] = useState<ChatMode>('live');
  const [apiError, setApiError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const messagesRef = useRef<ChatMessage[]>([]);
  const harvestedRef = useRef<HarvestedPayload>(initialPayload);

  useEffect(() => { messagesRef.current = messages; }, [messages]);
  useEffect(() => { harvestedRef.current = harvested; }, [harvested]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isScammerTyping, isAlexTyping]);

  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];
  };

  const resetChat = () => {
    clearAllTimeouts();
    setMessages([]);
    messagesRef.current = [];
    setCurrentTurn(0);
    setIsScammerTyping(false);
    setIsAlexTyping(false);
    setHarvested(initialPayload);
    harvestedRef.current = initialPayload;
    setAutoPushed(false);
    setAutoBlocked(false);
    setAutoPlaying(false);
    setApiError(null);
    setStatusLabel(chatMode === 'live' ? 'Live AI mode — type to start' : 'Awaiting simulation start...');
  };

  const switchMode = (mode: ChatMode) => {
    if (mode === chatMode) return;
    clearAllTimeouts();
    setChatMode(mode);
    setMessages([]);
    messagesRef.current = [];
    setCurrentTurn(0);
    setIsScammerTyping(false);
    setIsAlexTyping(false);
    setHarvested(initialPayload);
    harvestedRef.current = initialPayload;
    setAutoPushed(false);
    setAutoBlocked(false);
    setAutoPlaying(false);
    setApiError(null);
    setStatusLabel(mode === 'live' ? 'Live AI mode — type to start' : 'Awaiting simulation start...');
  };

  const extractPayloadFromText = (text: string) => {
    const bankMatch = text.match(/(HDFC\s+Bank|ICICI\s+Bank|SBI|State\s+Bank\s+of\s+India|Axis\s+Bank|Kotak\s+Bank)/i);
    const acMatch = text.match(/A\/C:?\s*(\d{8,18})/);
    const ifscMatch = text.match(/IFSC:?\s*([A-Z]{4}0?[A-Z0-9]{6,7})/i);
    const upiMatch = text.match(/UPI\s*(ID)?:?\s*([\w.]+@[\w]+)/i);

    let extracted = false;
    if (bankMatch) { setHarvested((p) => ({ ...p, bankName: bankMatch[1] })); extracted = true; }
    if (acMatch) { setHarvested((p) => ({ ...p, accountNumber: acMatch[1] })); extracted = true; }
    if (ifscMatch) { setHarvested((p) => ({ ...p, ifscCode: ifscMatch[1].toUpperCase() })); extracted = true; }
    if (upiMatch) { setHarvested((p) => ({ ...p, upiId: upiMatch[2] })); extracted = true; }

    if (extracted) {
      setStatusLabel('Payload extracted from message');
    }
    return extracted;
  };

  const triggerAutoActions = (currentHarvested: HarvestedPayload) => {
    if (currentHarvested.accountNumber || currentHarvested.upiId) {
      const acct = currentHarvested.accountNumber || '918200045123';
      addThreat({
        account: acct,
        bank: currentHarvested.bankName || 'HDFC Bank',
        ifsc: currentHarvested.ifscCode || 'HDFC0000123',
        phone: '',
        source: 'Pillar 5 AI Honeypot',
        category: 'Mule Account / Tax Penalty Scam',
      });
      setAutoPushed(true);
      setAutoBlocked(true);
      pushToast(`Mule account ${acct} auto-pushed to Pillar 3 & auto-blocked in Pillar 2`, 'violet');
    }
  };

  const callGemini = async (history: ChatMessage[]): Promise<string> => {
    const geminiMessages = history.map((m) => ({
      role: m.sender === 'scammer' ? 'user' as const : 'model' as const,
      text: m.text,
    }));

    const response = await fetch(GEMINI_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ messages: geminiMessages }),
    });

    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }

    const data = await response.json();
    if (data.error) {
      throw new Error(data.error);
    }
    if (!data.reply) {
      throw new Error('Empty response from AI');
    }
    return data.reply as string;
  };

  const handleSendCustom = async () => {
    if (!customInput.trim() || isScammerTyping || isAlexTyping) return;
    const text = customInput.trim();
    setCustomInput('');
    setApiError(null);

    const msg: ChatMessage = {
      id: `msg-custom-${Date.now()}`,
      sender: 'scammer',
      text,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
    };
    setMessages((prev) => [...prev, msg]);
    setStatusLabel('Custom message received — analyzing...');

    extractPayloadFromText(text);

    if (chatMode === 'live') {
      setIsAlexTyping(true);
      setStatusLabel('Querying AI agent...');

      try {
        const updatedHistory = [...messagesRef.current, msg];
        const reply = await callGemini(updatedHistory);

        setIsAlexTyping(false);
        const aiMsg: ChatMessage = {
          id: `msg-ai-${Date.now()}`,
          sender: 'alex',
          text: reply,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          status: 'sent',
        };
        setMessages((prev) => [...prev, aiMsg]);
        extractPayloadFromText(reply);
        setStatusLabel('Live AI response received');

        const currentHarvested = harvestedRef.current;
        if (currentHarvested.upiId !== null || currentHarvested.accountNumber !== null) {
          const t = setTimeout(() => triggerAutoActions(currentHarvested), 800);
          timeoutsRef.current.push(t);
        }
      } catch (err) {
        setIsAlexTyping(false);
        const errMsg = err instanceof Error ? err.message : 'Unknown error';
        setApiError(errMsg);
        setStatusLabel('AI unavailable — falling back to scripted reply');

        const fallbackReply = 'Thanks for the details. Could you share the Bank Account Number and IFSC Code so I can process the NEFT transfer via Tally Prime?';
        const aiMsg: ChatMessage = {
          id: `msg-ai-fallback-${Date.now()}`,
          sender: 'alex',
          text: fallbackReply,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          status: 'sent',
        };
        setMessages((prev) => [...prev, aiMsg]);
      }
    } else {
      setIsAlexTyping(true);
      const t = setTimeout(() => {
        setIsAlexTyping(false);
        let aiReply: string;
        if (harvestedRef.current.upiId !== null) {
          aiReply = 'Thank you. Processing the payment now. Please hold while I verify with our finance team.';
        } else if (harvestedRef.current.accountNumber !== null) {
          aiReply = 'Got it. Our Zoho Books payment system requires a UPI VPA to auto-clear instantly. Do you have a direct tax department UPI ID so I can process it right this second?';
        } else {
          aiReply = 'Thanks for the details. Could you share the Bank Account Number and IFSC Code so I can process the NEFT transfer via Tally Prime?';
        }
        const aiMsg: ChatMessage = {
          id: `msg-ai-${Date.now()}`,
          sender: 'alex',
          text: aiReply,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          status: 'sent',
        };
        setMessages((prev) => [...prev, aiMsg]);

        if (harvestedRef.current.upiId !== null) {
          const t2 = setTimeout(() => triggerAutoActions(harvestedRef.current), 800);
          timeoutsRef.current.push(t2);
        }
      }, 1200);
      timeoutsRef.current.push(t);
    }
  };

  const advanceStep = useCallback(() => {
    if (currentTurn >= conversationScript.length) return;
    clearAllTimeouts();

    const step = conversationScript[currentTurn];
    const isScammer = step.sender === 'scammer';

    if (isScammer) {
      setIsScammerTyping(true);
    } else {
      setIsAlexTyping(true);
    }

    if (currentTurn === 0) setStatusLabel('Active Threat Detected');
    if (currentTurn === 1) setStatusLabel('Stalling Threat Actor...');
    if (currentTurn === 3) setStatusLabel('Extracting Secondary Payload...');

    const t = setTimeout(() => {
      if (isScammer) setIsScammerTyping(false);
      else setIsAlexTyping(false);

      const msg: ChatMessage = {
        id: `msg-${currentTurn}-${Date.now()}`,
        sender: step.sender,
        text: step.text,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        status: 'sent',
      };
      setMessages((prev) => [...prev, msg]);
      extractPayloadFromText(step.text);

      if (currentTurn === 4) {
        const t2 = setTimeout(() => {
          addThreat({
            account: '918200045123',
            bank: 'HDFC Bank',
            ifsc: 'HDFC0000123',
            phone: '',
            source: 'Pillar 5 AI Honeypot',
            category: 'Mule Account / Tax Penalty Scam',
          });
          setAutoPushed(true);
          setAutoBlocked(true);
          pushToast('Mule account 918200045123 auto-pushed to Pillar 3 & auto-blocked in Pillar 2', 'violet');
        }, 800);
        timeoutsRef.current.push(t2);
      }

      setCurrentTurn((prev) => prev + 1);
    }, step.typingDelay);
    timeoutsRef.current.push(t);
  }, [currentTurn, addThreat, pushToast]);

  const handleAutoPlay = () => {
    if (autoPlaying) return;
    setAutoPlaying(true);

    const playSequence = (turn: number) => {
      if (turn >= conversationScript.length) {
        setAutoPlaying(false);
        return;
      }
      const step = conversationScript[turn];
      const isScammer = step.sender === 'scammer';
      if (isScammer) setIsScammerTyping(true);
      else setIsAlexTyping(true);

      if (turn === 0) setStatusLabel('Active Threat Detected');
      if (turn === 1) setStatusLabel('Stalling Threat Actor...');
      if (turn === 3) setStatusLabel('Extracting Secondary Payload...');

      const t = setTimeout(() => {
        if (isScammer) setIsScammerTyping(false);
        else setIsAlexTyping(false);

        const msg: ChatMessage = {
          id: `msg-${turn}-${Date.now()}`,
          sender: step.sender,
          text: step.text,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          status: 'sent',
        };
        setMessages((prev) => [...prev, msg]);
        extractPayloadFromText(step.text);

        if (turn === 4) {
          const t2 = setTimeout(() => {
            addThreat({
              account: '918200045123',
              bank: 'HDFC Bank',
              ifsc: 'HDFC0000123',
              phone: '',
              source: 'Pillar 5 AI Honeypot',
              category: 'Mule Account / Tax Penalty Scam',
            });
            setAutoPushed(true);
            setAutoBlocked(true);
            pushToast('Mule account 918200045123 auto-pushed to Pillar 3 & auto-blocked in Pillar 2', 'violet');
          }, 800);
          timeoutsRef.current.push(t2);
        }

        setCurrentTurn(turn + 1);
        const t3 = setTimeout(() => playSequence(turn + 1), 600);
        timeoutsRef.current.push(t3);
      }, step.typingDelay);
      timeoutsRef.current.push(t);
    };

    if (currentTurn === 0 && messages.length === 0) {
      playSequence(0);
    } else if (currentTurn < conversationScript.length) {
      playSequence(currentTurn);
    }
  };

  const isComplete = currentTurn >= conversationScript.length;

  const payloadChips = [
    { label: 'HDFC Bank', value: harvested.bankName, placeholder: 'HDFC Bank: —', icon: Building2, color: 'text-violet-400', delay: 2 },
    { label: 'Account', value: harvested.accountNumber, placeholder: 'A/C: —', icon: CreditCard, color: 'text-violet-400', delay: 2 },
    { label: 'IFSC', value: harvested.ifscCode, placeholder: 'IFSC: —', icon: Hash, color: 'text-violet-400', delay: 2 },
    { label: 'UPI', value: harvested.upiId, placeholder: 'UPI: —', icon: Zap, color: 'text-violet-400', delay: 4 },
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <Bot className="w-6 h-6 text-linkedin-400" />
        <div>
          <h2 className="text-xl font-bold text-white">Pillar 5: Conversational AI Honeypot</h2>
          <p className="text-xs text-slate-400">LinkedIn InMail intelligence extraction — interactive turn-by-turn chat engine</p>
        </div>
      </div>

      {/* InMail Header Bar */}
      <div className="card-surface p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Linkedin className="w-5 h-5 text-linkedin-500" />
          <span className="text-sm font-semibold text-white">LinkedIn InMail Intercept</span>
          <span className="text-xs text-slate-500">| Target: Vikram Malhotra (External)</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold text-emerald-400">LIVE HONEYPOT SESSION</span>
        </div>
        <div className="flex items-center gap-2 ml-auto px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
          <Radio className="w-3.5 h-3.5 text-violet-400" />
          <span className="text-xs text-slate-400">Status:</span>
          <span className="text-xs font-semibold text-violet-400">{statusLabel}</span>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => switchMode('live')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            chatMode === 'live'
              ? 'bg-violet-600 text-white border border-violet-500 shadow-lg shadow-violet-500/20'
              : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          AI Agent
        </button>
        <button
          onClick={() => switchMode('demo')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            chatMode === 'demo'
              ? 'bg-linkedin-600 text-white border border-linkedin-500 shadow-lg shadow-linkedin-500/20'
              : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
          }`}
        >
          <Film className="w-3.5 h-3.5" />
          Scripted Demo
        </button>
        {chatMode === 'live' && (
          <span className="text-[10px] text-violet-400/70 ml-2">
            Real-time response engine — responses are generated in real time
          </span>
        )}
      </div>

      {apiError && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <p className="text-xs text-amber-400">
            AI service issue: {apiError}. Using fallback scripted reply.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Chat Window */}
        <div className="lg:col-span-7 card-surface flex flex-col max-h-[620px]">
          {/* Profile Header */}
          <div className="p-3 border-b border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-crimson-500/20 flex items-center justify-center text-sm font-bold text-crimson-400">
              VM
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-white">Vikram Malhotra</p>
                <span className="pill-crimson text-[10px]">
                  <AlertTriangle className="w-3 h-3" /> Active Threat
                </span>
              </div>
              <p className="text-xs text-slate-500">External · GST Compliance Auditor (Impersonated)</p>
            </div>
            <Inbox className="w-5 h-5 text-linkedin-500" />
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-3 bg-slate-900/50">
            {messages.length === 0 && !isScammerTyping && !isAlexTyping && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-3">
                <Bot className="w-8 h-8 text-linkedin-400/50" />
                <p className="text-sm text-slate-500">
                  {chatMode === 'live'
                    ? 'AI agent mode active. Type a message below as the scammer — the honeypot will respond in real time.'
                    : 'Press "Step Forward" or "Auto-Play" to begin the scripted honeypot simulation'}
                </p>
              </div>
            )}

            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'alex' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                {msg.sender === 'scammer' && (
                  <div className="w-8 h-8 rounded-full bg-crimson-500/20 flex items-center justify-center text-xs font-bold text-crimson-400 shrink-0 mr-2 mt-auto">
                    VM
                  </div>
                )}
                <div className={`max-w-[75%] p-3 rounded-2xl ${
                  msg.sender === 'alex'
                    ? 'bg-slate-800 text-slate-200 rounded-br-sm border border-linkedin-500/40'
                    : 'bg-crimson-500/10 text-slate-200 rounded-bl-sm border border-crimson-500/30'
                }`}>
                  <p className="text-xs leading-relaxed">{msg.text}</p>
                  <p className="text-[9px] mt-1 opacity-50 text-right">
                    {msg.sender === 'alex' ? 'Alex (AI Honeypot)' : 'Vikram Malhotra'} · {msg.timestamp}
                  </p>
                </div>
                {msg.sender === 'alex' && (
                  <div className="w-8 h-8 rounded-full bg-linkedin-500/20 flex items-center justify-center text-xs font-bold text-linkedin-400 shrink-0 ml-2 mt-auto">
                    AI
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicators */}
            {isScammerTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-crimson-500/20 flex items-center justify-center text-xs font-bold text-crimson-400 shrink-0 mr-2 mt-auto">
                  VM
                </div>
                <div className="p-3 rounded-2xl bg-crimson-500/10 rounded-bl-sm border border-crimson-500/30">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-crimson-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-crimson-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-crimson-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            {isAlexTyping && (
              <div className="flex justify-end animate-fade-in">
                <div className="p-3 rounded-2xl bg-slate-800 rounded-br-sm border border-linkedin-500/40">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-linkedin-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-linkedin-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-linkedin-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-linkedin-500/20 flex items-center justify-center text-xs font-bold text-linkedin-400 shrink-0 ml-2 mt-auto">
                  AI
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Demo Controls Bar */}
          <div className="p-3 border-t border-slate-800 space-y-2.5">
            {chatMode === 'demo' && (
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={advanceStep}
                  disabled={isComplete || isScammerTyping || isAlexTyping || autoPlaying}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  Step Forward
                </button>
                <button
                  onClick={handleAutoPlay}
                  disabled={isComplete || isScammerTyping || isAlexTyping || autoPlaying}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-linkedin-600 hover:bg-linkedin-500 text-white text-xs font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Play className="w-3.5 h-3.5" />
                  {autoPlaying ? 'Playing...' : 'Auto-Play'}
                </button>
                <button
                  onClick={resetChat}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Chat
                </button>
                <span className="ml-auto text-[10px] text-slate-500 self-center">
                  Turn {Math.min(currentTurn + (isComplete ? 0 : 1), 5)} / 5
                </span>
              </div>
            )}

            {chatMode === 'live' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={resetChat}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear
                </button>
                <span className="ml-auto text-[10px] text-violet-400/70">
                  {messages.length} messages in context
                </span>
              </div>
            )}

            {/* Custom Message Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder={
                  chatMode === 'live'
                    ? "Type a message as the scammer — the AI agent will respond in real time..."
                    : "Type a message as the scammer (e.g. 'Pay to HDFC Bank A/C: 918200045123 IFSC: HDFC0000123')..."
                }
                className="input-field flex-1 text-xs"
                onKeyDown={(e) => e.key === 'Enter' && handleSendCustom()}
                disabled={isScammerTyping || isAlexTyping}
              />
              <button
                onClick={handleSendCustom}
                disabled={!customInput.trim() || isScammerTyping || isAlexTyping}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-white text-xs font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0 ${
                  chatMode === 'live' ? 'bg-violet-600 hover:bg-violet-500' : 'bg-crimson-600 hover:bg-crimson-500'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                Send
              </button>
            </div>
          </div>
        </div>

        {/* Right: Live Extraction Dock */}
        <div className="lg:col-span-5 space-y-4">
          {/* Live Harvested Payloads */}
          <div className="card-surface p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <h3 className="text-sm font-semibold text-white">Live Harvested Payloads</h3>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {payloadChips.map((chip) => {
                const Icon = chip.icon;
                const hasValue = chip.value !== null;
                return (
                  <div key={chip.label} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border transition-all ${
                    hasValue
                      ? 'bg-violet-500/10 border-violet-500/30 animate-scale-in'
                      : 'bg-slate-900 border-slate-800 opacity-50'
                  }`}>
                    <Icon className={`w-3.5 h-3.5 ${hasValue ? 'text-violet-400' : 'text-slate-600'}`} />
                    <span className={`text-xs font-mono font-semibold ${hasValue ? 'text-white' : 'text-slate-600'}`}>
                      {hasValue ? `${chip.label}: ${chip.value}` : chip.placeholder}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Beneficiary Name */}
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all ${
              harvested.accountNumber !== null
                ? 'bg-violet-500/10 border-violet-500/30 animate-scale-in'
                : 'bg-slate-900 border-slate-800 opacity-50'
            }`}>
              <User className={`w-3.5 h-3.5 ${harvested.accountNumber !== null ? 'text-violet-400' : 'text-slate-600'}`} />
              <span className={`text-xs font-mono font-semibold ${harvested.accountNumber !== null ? 'text-white' : 'text-slate-600'}`}>
                {harvested.accountNumber !== null ? 'Beneficiary: Apex Trade Solutions' : 'Beneficiary: —'}
              </span>
            </div>
          </div>

          {/* System Actions Executed */}
          <div className="card-surface p-5">
            <div className="flex items-center gap-2 mb-4">
              <Network className="w-5 h-5 text-crimson-400" />
              <h3 className="text-sm font-semibold text-white">System Actions Executed</h3>
            </div>

            <div className="space-y-2.5">
              <div className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                autoPushed ? 'bg-violet-500/10 border-violet-500/30 animate-scale-in' : 'bg-slate-900 border-slate-800 opacity-50'
              }`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${autoPushed ? 'bg-violet-500/20' : 'bg-slate-800'}`}>
                  {autoPushed ? <Check className="w-4 h-4 text-violet-400" /> : <Network className="w-4 h-4 text-slate-600" />}
                </div>
                <p className="text-xs font-semibold text-slate-200 flex-1">
                  Mule Account #918200045123 indexed into Pillar 3 Collective Threat Registry
                </p>
              </div>

              <div className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                autoBlocked ? 'bg-crimson-500/10 border-crimson-500/30 animate-scale-in' : 'bg-slate-900 border-slate-800 opacity-50'
              }`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${autoBlocked ? 'bg-crimson-500/20' : 'bg-slate-800'}`}>
                  {autoBlocked ? <Check className="w-4 h-4 text-crimson-400" /> : <Lock className="w-4 h-4 text-slate-600" />}
                </div>
                <p className="text-xs font-semibold text-slate-200 flex-1">
                  Beneficiary #918200045123 auto-quarantined in Pillar 2 (Tally/Zoho Gatekeeper)
                </p>
              </div>
            </div>

            {!autoPushed && !autoBlocked && (
              <p className="text-xs text-slate-500 text-center mt-3">
                {chatMode === 'live'
                  ? 'Actions trigger when bank/UPI details are extracted from the conversation'
                  : 'Actions trigger automatically after Turn 5 completes'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
