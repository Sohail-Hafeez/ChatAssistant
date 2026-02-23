import { useState, useRef, useEffect, useCallback } from "react";

// ── Icons (inline SVG components) ──────────────────────────────────────────
const SendIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
);
const PlusIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
);
const TrashIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
    </svg>
);
const EditIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
);
const CopyIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
        <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
);
const ThumbUpIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" />
        <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
    </svg>
);
const ThumbDownIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
        <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z" />
        <path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" />
    </svg>
);
const RegenerateIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
        <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.51" />
    </svg>
);
const MenuIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
);
const CloseIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);
const SearchIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);
const SettingsIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
);
const AttachIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
);
const MicIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" />
    </svg>
);
const GlobeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
);
const ChevronDownIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <polyline points="6 9 12 15 18 9" />
    </svg>
);
const BookIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
);
const BotIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <rect x="3" y="11" width="18" height="10" rx="2" /><circle cx="12" cy="5" r="2" />
        <line x1="12" y1="7" x2="12" y2="11" /><line x1="8" y1="15" x2="8" y2="17" /><line x1="16" y1="15" x2="16" y2="17" />
    </svg>
);
const StarIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
);
const UserIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
);
const StopIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <rect x="4" y="4" width="16" height="16" rx="2" />
    </svg>
);
const ImageIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
        <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
    </svg>
);

// ── Constants ──────────────────────────────────────────────────────────────
const MODES = ["General", "Education"];

const WELCOME_SUGGESTIONS = {
    General: [
        "What can you help me with today?",
        "Explain quantum computing simply",
        "Help me write a professional email",
        "What are the latest trends in AI?"
    ],
    Education: [
        "Explain the Pythagorean theorem",
        "Teach me about photosynthesis",
        "Help me understand World War II causes",
        "Quiz me on basic algebra"
    ]
};

// ── Utility ────────────────────────────────────────────────────────────────
function generateId() {
    return Math.random().toString(36).slice(2, 11);
}

function formatTime(date) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ── Message Bubble ─────────────────────────────────────────────────────────
function MessageBubble({ message, onRegenerate, onEdit }) {
    const [copied, setCopied] = useState(false);
    const [liked, setLiked] = useState(null);

    const copyText = () => {
        navigator.clipboard.writeText(message.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const isUser = message.role === "user";

    return (
        <div className={`group flex gap-3 px-4 py-5 ${isUser ? "flex-row-reverse" : ""}`}>
            {/* Avatar */}
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shadow-sm
        ${isUser ? "bg-gradient-to-br from-violet-500 to-purple-600 text-white" : "bg-gradient-to-br from-teal-400 to-emerald-500 text-white"}`}>
                {isUser ? <UserIcon /> : <BotIcon />}
            </div>

            <div className={`flex flex-col max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
                <div className={`text-xs font-medium mb-1 px-1 ${isUser ? "text-violet-400" : "text-teal-400"}`}>
                    {isUser ? "You" : "Assistant"} · {formatTime(message.timestamp)}
                </div>

                <div className={`relative px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm
          ${isUser
                        ? "bg-gradient-to-br from-violet-600 to-purple-700 text-white rounded-tr-sm"
                        : "bg-[#252b3d] text-gray-100 border border-white/10 rounded-tl-sm shadow-xl"
                    } ${message.isStreaming ? "animate-pulse" : ""}`}>
                    <div className="whitespace-pre-wrap">{message.content}</div>
                    {message.isStreaming && (
                        <span className="inline-flex gap-0.5 ml-1 items-center">
                            <span className="w-1 h-1 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                            <span className="w-1 h-1 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                            <span className="w-1 h-1 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                        </span>
                    )}
                </div>

                {/* Actions */}
                {!message.isStreaming && (
                    <div className={`flex items-center gap-1 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity ${isUser ? "flex-row-reverse" : ""}`}>
                        <button onClick={copyText} className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors" title="Copy">
                            <CopyIcon />
                        </button>
                        {!isUser && (
                            <>
                                <button onClick={() => setLiked(true)} className={`p-1.5 rounded-lg hover:bg-white/5 transition-colors ${liked === true ? "text-green-400" : "text-gray-400 hover:text-gray-200"}`} title="Good response">
                                    <ThumbUpIcon />
                                </button>
                                <button onClick={() => setLiked(false)} className={`p-1.5 rounded-lg hover:bg-white/5 transition-colors ${liked === false ? "text-red-400" : "text-gray-400 hover:text-gray-200"}`} title="Bad response">
                                    <ThumbDownIcon />
                                </button>
                                <button onClick={onRegenerate} className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors" title="Regenerate">
                                    <RegenerateIcon />
                                </button>
                            </>
                        )}
                        {isUser && (
                            <button onClick={() => onEdit(message)} className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-gray-200 transition-colors" title="Edit">
                                <EditIcon />
                            </button>
                        )}
                        {copied && <span className="text-xs text-teal-400 px-1">Copied!</span>}
                    </div>
                )}
            </div>
        </div>
    );
}

// ── Settings Modal ─────────────────────────────────────────────────────────
function SettingsModal({ onClose, settings, setSettings }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[#1a1f2e] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-white">Settings</h2>
                    <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"><CloseIcon /></button>
                </div>

                <div className="space-y-5">
                    {[
                        { label: "Theme", key: "theme", options: ["Dark", "Light", "System"] },
                        { label: "Language", key: "language", options: ["English", "Urdu", "Arabic", "French", "Spanish"] },
                        { label: "Response Length", key: "responseLength", options: ["Concise", "Balanced", "Detailed"] },
                        { label: "Font Size", key: "fontSize", options: ["Small", "Medium", "Large"] },
                    ].map(({ label, key, options }) => (
                        <div key={key}>
                            <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>
                            <select
                                value={settings[key]}
                                onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))}
                                className="w-full bg-[#0f1117] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-500 transition-colors"
                            >
                                {options.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                    ))}

                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-400">Stream responses</span>
                        <button
                            onClick={() => setSettings(s => ({ ...s, streaming: !s.streaming }))}
                            className={`relative w-11 h-6 rounded-full transition-colors ${settings.streaming ? "bg-teal-500" : "bg-gray-700"}`}
                        >
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.streaming ? "translate-x-5" : ""}`} />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-400">Web search</span>
                        <button
                            onClick={() => setSettings(s => ({ ...s, webSearch: !s.webSearch }))}
                            className={`relative w-11 h-6 rounded-full transition-colors ${settings.webSearch ? "bg-teal-500" : "bg-gray-700"}`}
                        >
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.webSearch ? "translate-x-5" : ""}`} />
                        </button>
                    </div>
                </div>

                <button onClick={onClose} className="mt-6 w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity">
                    Save Settings
                </button>
            </div>
        </div>
    );
}

// ── Sidebar ────────────────────────────────────────────────────────────────
function Sidebar({ conversations, activeId, onSelect, onNew, onDelete, onRename, mode, setMode, open, onClose, onSettings }) {
    const [search, setSearch] = useState("");
    const [renamingId, setRenamingId] = useState(null);
    const [renameVal, setRenameVal] = useState("");

    const filtered = conversations.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

    const grouped = {
        Today: filtered.filter(c => {
            const d = new Date(c.createdAt);
            const now = new Date();
            return d.toDateString() === now.toDateString();
        }),
        "Previous 7 Days": filtered.filter(c => {
            const d = new Date(c.createdAt);
            const now = new Date();
            const diff = (now - d) / 86400000;
            return diff > 0 && diff <= 7 && d.toDateString() !== now.toDateString();
        }),
        Older: filtered.filter(c => {
            const d = new Date(c.createdAt);
            const now = new Date();
            return (now - d) / 86400000 > 7;
        })
    };

    return (
        <>
            {/* Overlay on mobile */}
            {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={onClose} />}

            <aside className={`fixed lg:relative top-0 left-0 z-40 h-full w-72 bg-[#0a0d14] flex flex-col border-r border-white/10 transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
                {/* Header */}
                <div className="p-3 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center">
                            <BotIcon />
                        </div>
                        <span className="text-white font-semibold text-sm tracking-tight text-teal-400">EduChat AI</span>
                    </div>
                    <button onClick={onClose} className="lg:hidden p-1 rounded-lg hover:bg-white/5 text-gray-400"><CloseIcon /></button>
                </div>

                {/* Mode selector */}
                <div className="p-3 border-b border-white/10">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 px-1 font-medium">Mode</p>
                    <div className="flex rounded-xl bg-[#1a1f2e] p-1 gap-1">
                        {MODES.map(m => (
                            <button key={m} onClick={() => setMode(m)}
                                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all
                  ${mode === m ? "bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-sm" : "text-gray-400 hover:text-white"}`}>
                                {m === "Education" ? <BookIcon /> : <GlobeIcon />}
                                {m}
                            </button>
                        ))}
                    </div>
                </div>

                {/* New chat */}
                <div className="p-3 border-b border-white/10">
                    <button onClick={onNew}
                        className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-white/20 text-gray-400 hover:text-white hover:border-teal-500/50 hover:bg-teal-500/5 text-sm transition-all group">
                        <PlusIcon />
                        <span>New conversation</span>
                    </button>
                </div>

                {/* Search */}
                <div className="px-3 py-2">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1a1f2e] border border-white/10">
                        <SearchIcon />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search chats..."
                            className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none" />
                    </div>
                </div>

                {/* Conversations */}
                <div className="flex-1 overflow-y-auto px-2 pb-2">
                    {Object.entries(grouped).map(([group, chats]) => chats.length > 0 && (
                        <div key={group} className="mb-3">
                            <p className="text-xs text-gray-500 uppercase tracking-widest px-2 py-1.5 font-medium">{group}</p>
                            {chats.map(c => (
                                <div key={c.id} className={`group flex items-center gap-2 px-2 py-2 rounded-xl cursor-pointer mb-0.5 transition-all
                  ${c.id === activeId ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-gray-200"}`}
                                    onClick={() => { onSelect(c.id); onClose(); }}>
                                    {renamingId === c.id ? (
                                        <input autoFocus value={renameVal}
                                            onChange={e => setRenameVal(e.target.value)}
                                            onBlur={() => { onRename(c.id, renameVal); setRenamingId(null); }}
                                            onKeyDown={e => { if (e.key === "Enter") { onRename(c.id, renameVal); setRenamingId(null); } }}
                                            className="flex-1 bg-transparent text-sm border-b border-teal-500 focus:outline-none text-white"
                                            onClick={e => e.stopPropagation()} />
                                    ) : (
                                        <span className="flex-1 text-sm truncate">{c.title}</span>
                                    )}
                                    <div className="hidden group-hover:flex items-center gap-0.5">
                                        <button onClick={e => { e.stopPropagation(); setRenamingId(c.id); setRenameVal(c.title); }}
                                            className="p-1 rounded hover:bg-white/10 text-gray-500 hover:text-white"><EditIcon /></button>
                                        <button onClick={e => { e.stopPropagation(); onDelete(c.id); }}
                                            className="p-1 rounded hover:bg-white/10 text-gray-500 hover:text-red-400"><TrashIcon /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                    {filtered.length === 0 && (
                        <div className="text-center text-gray-600 text-sm py-8">No conversations found</div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-3 border-t border-white/10 flex flex-col gap-1">
                    <button onClick={onSettings} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white text-sm transition-colors">
                        <SettingsIcon /> Settings
                    </button>
                    <div className="flex items-center gap-3 px-3 py-2 rounded-xl">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                            <UserIcon />
                        </div>
                        <div>
                            <p className="text-xs text-white font-medium">User</p>
                            <p className="text-xs text-gray-500">Free Plan</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}

// ── Welcome Screen ─────────────────────────────────────────────────────────
function WelcomeScreen({ mode, onSuggestion }) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center mb-6 shadow-lg shadow-teal-500/20">
                {mode === "Education" ? <BookIcon /> : <BotIcon />}
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
                {mode === "Education" ? "Your AI Learning Companion" : "How can I help you?"}
            </h1>
            <p className="text-gray-400 max-w-md mb-10 text-sm leading-relaxed">
                {mode === "Education"
                    ? "Ask me anything about any subject. I'll explain concepts, quiz you, provide examples, and make learning engaging and fun."
                    : "I'm a general-purpose AI assistant ready to help with writing, analysis, coding, brainstorming, and much more."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
                {WELCOME_SUGGESTIONS[mode].map((s, i) => (
                    <button key={i} onClick={() => onSuggestion(s)}
                        className="text-left px-4 py-3 rounded-xl border border-white/10 bg-white/3 hover:bg-white/5 hover:border-teal-500/30 text-gray-300 text-sm transition-all group">
                        <span className="text-teal-400 mr-2 group-hover:translate-x-0.5 transition-transform inline-block">→</span>
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
}

// ── Main App ───────────────────────────────────────────────────────────────
export default function ChatApp() {
    const [mode, setMode] = useState("General");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [settings, setSettings] = useState({
        theme: "Dark", language: "English", responseLength: "Balanced",
        fontSize: "Medium", streaming: true, webSearch: false,
    });

    const [conversations, setConversations] = useState([
        { id: "init", title: "Welcome chat", createdAt: new Date(), mode: "General" }
    ]);
    const [activeId, setActiveId] = useState("init");
    const [messages, setMessages] = useState({ init: [] });
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [editingMsg, setEditingMsg] = useState(null);
    const [modelDropdown, setModelDropdown] = useState(false);
    const [selectedModel, setSelectedModel] = useState("Gemini 1.5 Flash");

    const textareaRef = useRef(null);
    const bottomRef = useRef(null);
    const streamTimerRef = useRef(null);

    const MODELS = ["Gemini 1.5 Flash", "EduChat Pro", "EduChat Mini"];

    const activeMessages = messages[activeId] || [];

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [activeMessages]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + "px";
        }
    }, [input]);

    const newConversation = useCallback(() => {
        const id = generateId();
        const conv = { id, title: "New conversation", createdAt: new Date(), mode };
        setConversations(prev => [conv, ...prev]);
        setMessages(prev => ({ ...prev, [id]: [] }));
        setActiveId(id);
        setSidebarOpen(false);
    }, [mode]);

    const deleteConversation = useCallback((id) => {
        setConversations(prev => {
            const next = prev.filter(c => c.id !== id);
            if (id === activeId && next.length > 0) setActiveId(next[0].id);
            else if (next.length === 0) {
                const newId = generateId();
                const conv = { id: newId, title: "New conversation", createdAt: new Date(), mode };
                setMessages(prev2 => ({ ...prev2, [newId]: [] }));
                setActiveId(newId);
                return [conv];
            }
            return next;
        });
        setMessages(prev => { const n = { ...prev }; delete n[id]; return n; });
    }, [activeId, mode]);

    const renameConversation = useCallback((id, title) => {
        setConversations(prev => prev.map(c => c.id === id ? { ...c, title: title || "Untitled" } : c));
    }, []);

    const simulateStream = useCallback((convId, responseText) => {
        let i = 0;
        const msgId = generateId();
        setMessages(prev => ({
            ...prev,
            [convId]: [...(prev[convId] || []), { id: msgId, role: "assistant", content: "", timestamp: new Date(), isStreaming: true }]
        }));

        const tick = () => {
            i += Math.floor(Math.random() * 4) + 2;
            const chunk = responseText.slice(0, i);
            const done = i >= responseText.length;
            setMessages(prev => ({
                ...prev,
                [convId]: (prev[convId] || []).map(m => m.id === msgId ? { ...m, content: done ? responseText : chunk, isStreaming: !done } : m)
            }));
            if (!done) streamTimerRef.current = setTimeout(tick, 30 + Math.random() * 20);
            else setIsTyping(false);
        };
        streamTimerRef.current = setTimeout(tick, 200);
    }, []);

    const sendMessage = useCallback(async (text) => {
        const content = (text || input).trim();
        if (!content || isTyping) return;
        if (streamTimerRef.current) clearTimeout(streamTimerRef.current);

        const convId = activeId;
        const userMsg = { id: generateId(), role: "user", content, timestamp: new Date() };

        // Update title if first message
        setConversations(prev => prev.map(c =>
            c.id === convId && (messages[convId] || []).length === 0
                ? { ...c, title: content.slice(0, 40) + (content.length > 40 ? "…" : "") }
                : c
        ));

        setMessages(prev => ({ ...prev, [convId]: [...(prev[convId] || []), userMsg] }));
        setInput("");
        setEditingMsg(null);
        setIsTyping(true);

        try {
            const response = await fetch('http://localhost:3001/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: content, mode })
            });
            const data = await response.json();
            const botResponse = data.response;

            if (settings.streaming) {
                simulateStream(convId, botResponse);
            } else {
                setMessages(prev => ({
                    ...prev,
                    [convId]: [...(prev[convId] || []), { id: generateId(), role: "assistant", content: botResponse, timestamp: new Date() }]
                }));
                setIsTyping(false);
            }
        } catch (error) {
            console.error('Error:', error);
            setMessages(prev => ({
                ...prev,
                [convId]: [...(prev[convId] || []), { id: generateId(), role: "assistant", content: "Sorry, I'm having trouble connecting to the server.", timestamp: new Date() }]
            }));
            setIsTyping(false);
        }
    }, [input, isTyping, activeId, mode, settings.streaming, messages, simulateStream]);

    const stopGeneration = () => {
        if (streamTimerRef.current) clearTimeout(streamTimerRef.current);
        setMessages(prev => ({
            ...prev,
            [activeId]: (prev[activeId] || []).map(m => m.isStreaming ? { ...m, isStreaming: false } : m)
        }));
        setIsTyping(false);
    };

    const regenerate = useCallback(() => {
        const msgs = messages[activeId] || [];
        const lastAssistant = [...msgs].reverse().find(m => m.role === "assistant");
        if (!lastAssistant || isTyping) return;
        setMessages(prev => ({
            ...prev,
            [activeId]: (prev[activeId] || []).filter(m => m.id !== lastAssistant.id)
        }));
        setIsTyping(true);

        // For regenerate, we just use the last user message
        const lastUser = [...msgs].reverse().find(m => m.role === "user");
        if (lastUser) {
            sendMessage(lastUser.content);
        }
    }, [messages, activeId, isTyping, sendMessage]);

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const clearChat = () => {
        setMessages(prev => ({ ...prev, [activeId]: [] }));
    };

    return (
        <div className="flex h-screen bg-[#0f1117] text-white font-['DM_Sans',sans-serif] overflow-hidden">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2a3040; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #3a4050; }
      `}</style>

            {/* Sidebar */}
            <Sidebar
                conversations={conversations}
                activeId={activeId}
                onSelect={setActiveId}
                onNew={newConversation}
                onDelete={deleteConversation}
                onRename={renameConversation}
                mode={mode}
                setMode={setMode}
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                onSettings={() => setShowSettings(true)}
            />

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="flex items-center gap-3 px-4 py-3 border-b border-white/5 bg-[#0f1117]/80 backdrop-blur-sm">
                    <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
                        <MenuIcon />
                    </button>

                    {/* Model selector */}
                    <div className="relative">
                        <button onClick={() => setModelDropdown(v => !v)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white transition-colors">
                            <StarIcon />
                            <span>{selectedModel}</span>
                            <ChevronDownIcon />
                        </button>
                        {modelDropdown && (
                            <div className="absolute top-full left-0 mt-1 w-48 bg-[#1a1f2e] border border-white/10 rounded-xl shadow-xl z-20 overflow-hidden">
                                {MODELS.map(m => (
                                    <button key={m} onClick={() => { setSelectedModel(m); setModelDropdown(false); }}
                                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-white/5 transition-colors ${m === selectedModel ? "text-teal-400" : "text-gray-300"}`}>
                                        {m}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium
            ${mode === "Education" ? "bg-violet-500/10 text-violet-400 border border-violet-500/20" : "bg-teal-500/10 text-teal-400 border border-teal-500/20"}`}>
                        {mode === "Education" ? <BookIcon /> : <GlobeIcon />}
                        {mode}
                    </div>

                    <div className="flex-1" />

                    {activeMessages.length > 0 && (
                        <button onClick={clearChat} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors">
                            <TrashIcon /> Clear
                        </button>
                    )}
                    <button onClick={() => setShowSettings(true)} className="p-1.5 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
                        <SettingsIcon />
                    </button>
                </header>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto">
                    {activeMessages.length === 0 ? (
                        <WelcomeScreen mode={mode} onSuggestion={t => sendMessage(t)} />
                    ) : (
                        <div className="max-w-3xl mx-auto py-4">
                            {activeMessages.map((msg, i) => (
                                <MessageBubble
                                    key={msg.id}
                                    message={msg}
                                    onRegenerate={regenerate}
                                    onEdit={m => { setEditingMsg(m); setInput(m.content); textareaRef.current?.focus(); }}
                                />
                            ))}
                            {isTyping && activeMessages[activeMessages.length - 1]?.role === "user" && (
                                <div className="flex gap-3 px-4 py-4">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center flex-shrink-0"><BotIcon /></div>
                                    <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-tl-sm bg-[#1e2433] border border-white/5">
                                        {[0, 150, 300].map(delay => (
                                            <span key={delay} className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: `${delay}ms` }} />
                                        ))}
                                    </div>
                                </div>
                            )}
                            <div ref={bottomRef} />
                        </div>
                    )}
                </div>

                {/* Input */}
                <div className="border-t border-white/5 p-4 bg-[#0f1117]">
                    <div className="max-w-3xl mx-auto">
                        {editingMsg && (
                            <div className="mb-2 flex items-center gap-2 text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 rounded-lg px-3 py-1.5">
                                <EditIcon /> Editing message
                                <button onClick={() => { setEditingMsg(null); setInput(""); }} className="ml-auto hover:text-amber-300"><CloseIcon /></button>
                            </div>
                        )}

                        {/* Toolbar above input */}
                        <div className="flex items-center gap-2 mb-2">
                            {settings.webSearch && (
                                <div className="flex items-center gap-1 text-xs text-teal-400 bg-teal-400/10 border border-teal-400/20 rounded-full px-2.5 py-1">
                                    <GlobeIcon /> Web search on
                                </div>
                            )}
                        </div>

                        <div className="relative rounded-2xl border border-white/20 bg-[#1a1f2e] focus-within:border-teal-500/50 transition-colors shadow-lg">
                            <textarea
                                ref={textareaRef}
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={mode === "Education" ? "Ask a learning question..." : "Message EduChat AI..."}
                                rows={1}
                                className="w-full bg-transparent text-white placeholder-gray-500 resize-none px-4 py-3.5 pr-36 text-sm focus:outline-none leading-relaxed"
                                style={{ maxHeight: "200px" }}
                            />

                            {/* Input actions */}
                            <div className="absolute right-2 bottom-2 flex items-center gap-1">
                                <button className="p-2 rounded-xl text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors" title="Attach file">
                                    <AttachIcon />
                                </button>
                                <button className="p-2 rounded-xl text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors" title="Image">
                                    <ImageIcon />
                                </button>
                                <button className="p-2 rounded-xl text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors" title="Voice">
                                    <MicIcon />
                                </button>
                                {isTyping ? (
                                    <button onClick={stopGeneration}
                                        className="p-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors" title="Stop">
                                        <StopIcon />
                                    </button>
                                ) : (
                                    <button onClick={() => sendMessage()}
                                        disabled={!input.trim()}
                                        className={`p-2 rounded-xl transition-all ${input.trim()
                                            ? "bg-gradient-to-br from-teal-500 to-emerald-500 text-white hover:opacity-90 shadow-sm shadow-teal-500/30"
                                            : "text-gray-600 cursor-not-allowed"}`}
                                        title="Send">
                                        <SendIcon />
                                    </button>
                                )}
                            </div>
                        </div>

                        <p className="text-center text-xs text-gray-600 mt-2">
                            Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 text-gray-500 font-mono text-xs">Enter</kbd> to send · <kbd className="px-1.5 py-0.5 rounded bg-white/5 text-gray-500 font-mono text-xs">Shift+Enter</kbd> for new line
                        </p>
                    </div>
                </div>
            </div>

            {/* Settings modal */}
            {showSettings && <SettingsModal onClose={() => setShowSettings(false)} settings={settings} setSettings={setSettings} />}

            {/* Model dropdown backdrop */}
            {modelDropdown && <div className="fixed inset-0 z-10" onClick={() => setModelDropdown(false)} />}
        </div>
    );
}
