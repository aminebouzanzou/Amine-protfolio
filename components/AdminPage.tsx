
import React, { useState, useCallback } from 'react';
import { Content, LinkItem, ThemeSettings } from '../types';

const PREVIEW_PASSWORD = 'amine-preview';
const AUTH_TOKEN_KEY = 'amine_admin_auth';

// Helper for file to base64 conversion
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

// --- Sub-components for AdminPage ---

const AdminLogin: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === PREVIEW_PASSWORD) {
            localStorage.setItem(AUTH_TOKEN_KEY, 'true');
            onLogin();
        } else {
            setError('Incorrect password. The default is "amine-preview".');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-[var(--panel)] p-8 rounded-lg shadow-2xl w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-4 text-center">Admin Access</h2>
                <p className="text-sm text-[var(--text-sub)] mb-6 text-center">This is for preview mode only. See README for production setup.</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter admin password"
                        className="w-full bg-black/30 border border-white/10 rounded-md px-4 py-2 mb-4 text-white focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                    />
                    {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                    <button type="submit" className="w-full bg-[var(--accent)] text-black font-bold py-2 rounded-md hover:opacity-90 transition-opacity">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

interface EditorProps {
    content: Content;
    saveContent: (newContent: Content) => void;
    onLogout: () => void;
}

const AdminEditor: React.FC<EditorProps> = ({ content, saveContent, onLogout }) => {
    const [localContent, setLocalContent] = useState<Content>(content);
    const [editingLink, setEditingLink] = useState<LinkItem | null>(null);

    const handleThemeChange = (field: keyof ThemeSettings, value: string | boolean) => {
        setLocalContent(prev => ({
            ...prev,
            theme: { ...prev.theme, [field]: value }
        }));
    };
    
    const handleLinkChange = (id: string, field: keyof LinkItem, value: any) => {
        setLocalContent(prev => ({
            ...prev,
            links: prev.links.map(link => link.id === id ? { ...link, [field]: value } : link)
        }));
    };

    const handleAddLink = () => {
        const newLink: LinkItem = {
            id: new Date().toISOString(),
            title: "New Link",
            subtitle: "Description",
            url: "https://example.com",
            slug: "new-link",
            section: "Misc",
            order: localContent.links.length + 1,
            visible: true,
            logo: "https://picsum.photos/seed/new/64/64",
            open_in_new_tab: true
        };
        setLocalContent(prev => ({...prev, links: [...prev.links, newLink]}));
    };

    const handleDeleteLink = (id: string) => {
        if(window.confirm("Are you sure you want to delete this link?")) {
            setLocalContent(prev => ({
                ...prev,
                links: prev.links.filter(link => link.id !== id)
            }));
        }
    };
    
    const handleSave = () => {
        saveContent(localContent);
        alert("Content saved!");
    };
    
    const handleJsonExport = () => {
        const jsonString = JSON.stringify(localContent, null, 2);
        const blob = new Blob([jsonString], {type: "application/json"});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'amine-void-content.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleJsonImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedContent = JSON.parse(e.target?.result as string);
                    setLocalContent(importedContent);
                    alert("Content imported successfully! Don't forget to save.");
                } catch (error) {
                    alert("Error parsing JSON file.");
                }
            };
            reader.readAsText(file);
        }
    };
    
    const handleImageUpload = async (id: string, file: File) => {
      if(file && file.type.startsWith('image/')){
        const base64 = await fileToBase64(file);
        handleLinkChange(id, 'logo', base64);
      } else {
        alert("Please upload a valid image file.");
      }
    };

    return (
        <div className="bg-[var(--bg-top)] min-h-screen p-4 md:p-8 text-white">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Admin Panel</h1>
                    <div>
                        <a href="/#" className="text-[var(--accent)] mr-4 hover:underline">View Site</a>
                        <button onClick={onLogout} className="text-sm bg-red-600/50 px-3 py-1 rounded">Logout</button>
                    </div>
                </div>

                {/* --- Toolbar --- */}
                <div className="bg-[var(--panel)] p-4 rounded-lg mb-8 flex flex-wrap gap-4 items-center justify-between">
                    <h2 className="text-xl font-semibold">Actions</h2>
                    <div className="flex flex-wrap gap-4">
                        <button onClick={handleJsonExport} className="bg-blue-600/50 px-4 py-2 rounded-md hover:bg-blue-600/80 transition">Download JSON</button>
                        <label className="bg-purple-600/50 px-4 py-2 rounded-md hover:bg-purple-600/80 transition cursor-pointer">
                            Import JSON
                            <input type="file" accept=".json" className="hidden" onChange={handleJsonImport}/>
                        </label>
                        <button onClick={handleSave} className="bg-green-600 px-6 py-2 rounded-md font-bold hover:bg-green-500 transition">Save Changes</button>
                    </div>
                </div>

                {/* --- Theme Editor --- */}
                <div className="bg-[var(--panel)] p-6 rounded-lg mb-8">
                    <h2 className="text-2xl font-bold mb-4">Theme Settings</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {Object.entries(localContent.theme).map(([key, value]) => (
                            <div key={key}>
                                <label className="capitalize block text-sm text-[var(--text-sub)] mb-1">{key.replace(/([A-Z])/g, ' $1')}</label>
                                {typeof value === 'boolean' ? (
                                    <input type="checkbox" checked={value} onChange={e => handleThemeChange(key as keyof ThemeSettings, e.target.checked)} className="h-6 w-6 rounded accent-[var(--accent)]"/>
                                ) : key === 'accentColor' ? (
                                    <input type="color" value={value as string} onChange={e => handleThemeChange(key as keyof ThemeSettings, e.target.value)} className="w-full h-10 bg-black/30 border-white/10 rounded-md"/>
                                ) : (
                                    <input type="text" value={value as string} onChange={e => handleThemeChange(key as keyof ThemeSettings, e.target.value)} className="w-full bg-black/30 border border-white/10 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"/>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- Links Editor --- */}
                <div className="bg-[var(--panel)] p-6 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold">Links</h2>
                        <button onClick={handleAddLink} className="bg-indigo-600/50 px-4 py-2 rounded-md hover:bg-indigo-600/80 transition">Add New Link</button>
                    </div>
                    <div className="space-y-4">
                        {localContent.links.map(link => (
                            <div key={link.id} className="bg-black/20 p-4 rounded-lg flex flex-wrap gap-4 items-start">
                                <img src={link.logo} alt="" className="w-16 h-16 rounded-md object-cover"/>
                                <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <input type="text" value={link.title} onChange={e => handleLinkChange(link.id, 'title', e.target.value)} placeholder="Title" className="bg-black/30 border border-white/10 rounded px-2 py-1"/>
                                    <input type="text" value={link.subtitle} onChange={e => handleLinkChange(link.id, 'subtitle', e.target.value)} placeholder="Subtitle" className="bg-black/30 border border-white/10 rounded px-2 py-1"/>
                                    <input type="text" value={link.url} onChange={e => handleLinkChange(link.id, 'url', e.target.value)} placeholder="URL" className="bg-black/30 border border-white/10 rounded px-2 py-1"/>
                                    <input type="text" value={link.slug} onChange={e => handleLinkChange(link.id, 'slug', e.target.value)} placeholder="Slug" className="bg-black/30 border border-white/10 rounded px-2 py-1"/>
                                    <input type="text" value={link.section} onChange={e => handleLinkChange(link.id, 'section', e.target.value)} placeholder="Section" className="bg-black/30 border border-white/10 rounded px-2 py-1"/>
                                    <input type="number" value={link.order} onChange={e => handleLinkChange(link.id, 'order', parseInt(e.target.value) || 0)} placeholder="Order" className="bg-black/30 border border-white/10 rounded px-2 py-1"/>
                                    <div className="flex items-center gap-x-4">
                                      <label className="flex items-center gap-2"><input type="checkbox" checked={link.visible} onChange={e => handleLinkChange(link.id, 'visible', e.target.checked)}/> Visible</label>
                                      <label className="flex items-center gap-2"><input type="checkbox" checked={link.open_in_new_tab} onChange={e => handleLinkChange(link.id, 'open_in_new_tab', e.target.checked)}/> New Tab</label>
                                      <label className="flex items-center gap-2"><input type="checkbox" checked={!!link.isFeatured} onChange={e => handleLinkChange(link.id, 'isFeatured', e.target.checked)}/> Featured</label>
                                    </div>
                                    <input type="file" accept="image/*" onChange={e => e.target.files && handleImageUpload(link.id, e.target.files[0])} className="text-sm file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--accent)] file:text-black hover:file:bg-opacity-80"/>
                                </div>
                                <button onClick={() => handleDeleteLink(link.id)} className="bg-red-600/50 p-2 rounded-md hover:bg-red-500 transition self-center">
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- Main AdminPage Component ---

interface AdminPageProps {
    content: Content;
    saveContent: (newContent: Content) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ content, saveContent }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem(AUTH_TOKEN_KEY));

    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        setIsAuthenticated(false);
    };

    if (!isAuthenticated) {
        return <AdminLogin onLogin={handleLogin} />;
    }

    return <AdminEditor content={content} saveContent={saveContent} onLogout={handleLogout} />;
};

export default AdminPage;
