import React, { useState } from 'react';
import { Bot, Send, Sparkles, KeyRound } from 'lucide-react';
import { RTW_PRESETS } from '../data/destinations.js';

export default function AgentChatPanel({
  messages,
  onPromptSubmit,
  onSelectPreset,
  geminiKey,
  onSaveGeminiKey,
  isThinking
}) {
  const [input, setInput] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [keyDraft, setKeyDraft] = useState(geminiKey);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;
    onPromptSubmit(input.trim());
    setInput('');
  };

  return (
    <div className="glass rounded-2xl p-4 sm:p-5 flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">AtlasAgent Concierge</h2>
            <p className="text-[11px] text-slate-400">
              {geminiKey ? 'Gemini AI + Route Engine' : 'Smart Offline Route Engine'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowKeyInput((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition"
          title="Optional Gemini API Key"
        >
          <KeyRound className="w-3 h-3 text-amber-400" />
          <span>{geminiKey ? 'Key Set' : 'AI Key'}</span>
        </button>
      </div>

      {showKeyInput && (
        <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <p className="text-[11px] text-slate-400">
            Optional: Add your Gemini API key (saved locally in browser) for custom concierge Q&A.
          </p>
          <div className="flex gap-2">
            <input
              type="password"
              value={keyDraft}
              onChange={(e) => setKeyDraft(e.target.value)}
              placeholder="AIza..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500"
            />
            <button
              type="button"
              onClick={() => {
                onSaveGeminiKey(keyDraft.trim());
                setShowKeyInput(false);
              }}
              className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-medium text-white"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {/* Quick Presets */}
      <div className="mt-3">
        <p className="text-[11px] font-medium text-slate-400 mb-1.5 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-sky-400" />
          <span>Around-the-World Quick Templates</span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {RTW_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              className="text-left p-2 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800/90 hover:border-sky-500/40 transition"
            >
              <div className="text-xs font-semibold text-slate-100 truncate">{preset.name}</div>
              <div className="text-[10px] text-slate-400 truncate">{preset.tagline}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 mt-3 space-y-2.5 overflow-y-auto max-h-64 pr-1">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-xl text-xs leading-relaxed ${
              msg.role === 'user'
                ? 'bg-sky-500/15 border border-sky-500/30 text-sky-100 ml-6'
                : 'bg-slate-950 border border-slate-800 text-slate-200 mr-4'
            }`}
          >
            <div className="text-[10px] uppercase tracking-wider font-semibold mb-1 text-slate-400">
              {msg.role === 'user' ? 'You' : 'AtlasAgent'}
            </div>
            <div className="whitespace-pre-line">{msg.text}</div>
          </div>
        ))}
        {isThinking && (
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 animate-pulse">
            Calculating optimal circumnavigation route & schedule...
          </div>
        )}
      </div>

      {/* Prompt Input */}
      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. 21 days from Mumbai under $5000 visiting Tokyo, Paris, NYC, Rio..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
        />
        <button
          type="submit"
          disabled={isThinking || !input.trim()}
          className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Plan</span>
        </button>
      </form>
    </div>
  );
}
