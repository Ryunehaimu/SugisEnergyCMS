'use client';

// The CMS editor edits free-form JSON whose shape is defined by the Zod
// schemas in src/lib/validations.ts on the server side.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react';
import { Save, Image as ImageIcon, Video, Loader2, LogOut, Plus, Trash2, LayoutDashboard, Home, FileText, Settings, ChevronDown, ChevronRight, FolderOpen, X } from 'lucide-react';
import { signOut } from 'next-auth/react';

// Friendly labels for the CMS section tabs shown in the sidebar.
const SECTION_LABELS: Record<string, string> = {
  dashboard: 'Dashboard Overview',
  hero: 'Hero Section',
  mission: 'Mission Statement',
  about: 'About Preview',
  aboutPage: 'About Page',
  exploration: 'Asset Portfolio',
  assetsPage: 'Assets Page',
  strategy: 'Vision & History',
  board: 'Board Preview',
  boardPage: 'Board Page',
  foreword: 'Foreword Preview',
  forewordPage: 'Foreword Page',
  footer: 'Footer & Contact',
};

const MENU_GROUPS = [
  {
    title: 'Home Page',
    icon: Home,
    items: ['hero', 'mission', 'about', 'exploration', 'strategy', 'board', 'foreword'],
  },
  {
    title: 'Sub Pages',
    icon: FileText,
    items: ['aboutPage', 'assetsPage', 'boardPage', 'forewordPage'],
  },
  {
    title: 'Global Settings',
    icon: Settings,
    items: ['footer'],
  }
];

// Default shape for newly added items in known list fields.
const ARRAY_ITEM_TEMPLATES: Record<string, Record<string, string>> = {
  cards: { id: '', title: '', description: '', icon: 'chart' },
  stats: { id: '', label: '', value: '', description: '' },
  blocks: { id: '', number: '', name: '', status: '', description: '', details: '' },
  members: { id: '', name: '', title: '', description: '', image: '' },
  directors: { id: '', name: '', title: '', description: '', image: '' },
  commissioners: { id: '', name: '', title: '', description: '', image: '' },
  participation: { name: '', percentage: '' },
  links: { id: '', label: '', href: '/' },
};

type FieldPath = (string | number)[];

type FieldContext = {
  updateField: (path: FieldPath, value: any) => void;
  handleUpload: (e: React.ChangeEvent<HTMLInputElement>, path: FieldPath) => void;
  addListItem: (path: FieldPath) => void;
  removeListItem: (path: FieldPath) => void;
  openMediaSelector?: (path: FieldPath, isVideo: boolean) => void;
};

const prettyLabel = (key: string) =>
  key
    .replace(/([A-Z])/g, ' $1')
    .replace(/(\d+)/g, ' $1')
    .replace(/^./, (c) => c.toUpperCase())
    .trim();

const getAtPath = (root: any, path: FieldPath): any =>
  path.reduce((acc, key) => acc?.[key], root);

const setAtPath = (root: any, path: FieldPath, value: any): any => {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(root)) {
    const index = Number(head);
    const copy = [...root];
    copy[index] = setAtPath(root[index], rest, value);
    return copy;
  }
  return { ...root, [head]: setAtPath(root?.[head], rest, value) };
};

const makeId = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 10000)}`;

// Builds an empty item shaped like an existing list entry.
const createTemplateFrom = (sample: any): any => {
  if (sample === null || sample === undefined) return '';
  if (typeof sample === 'string') return '';
  if (typeof sample === 'boolean') return sample;
  if (Array.isArray(sample)) return [];
  if (typeof sample === 'object') {
    const out: any = {};
    Object.entries(sample).forEach(([k, v]) => {
      out[k] = k === 'id' ? '' : createTemplateFrom(v);
    });
    return out;
  }
  return sample;
};

// Short recognizable title for a list item header (name, title, year…).
const getItemTitle = (item: any): string => {
  if (typeof item === 'string') return item.length > 40 ? `${item.slice(0, 40)}…` : item;
  const label = item?.name || item?.title || item?.label || item?.year || item?.date || item?.href;
  if (typeof label === 'string' && label) return label.length > 40 ? `${label.slice(0, 40)}…` : label;
  return '';
};

export default function AdminDashboard() {
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [message, setMessage] = useState('');
  
  // Media selector state
  const [mediaSelectorState, setMediaSelectorState] = useState<{ isOpen: boolean; path: FieldPath | null; isVideo: boolean }>({ isOpen: false, path: null, isVideo: false });
  const [mediaFiles, setMediaFiles] = useState<{ name: string; url: string; type: string; createdAt: number }[]>([]);
  const [loadingMedia, setLoadingMedia] = useState(false);

  const fetchMedia = async () => {
    setLoadingMedia(true);
    try {
      const res = await fetch('/api/upload');
      const json = await res.json();
      setMediaFiles(json.files || []);
    } catch (e) {
      console.error(e);
    }
    setLoadingMedia(false);
  };

  const openMediaSelector = (path: FieldPath, isVideo: boolean) => {
    setMediaSelectorState({ isOpen: true, path, isVideo });
    fetchMedia();
  };

  const selectMedia = (url: string) => {
    if (mediaSelectorState.path) {
      updateField(mediaSelectorState.path, url);
    }
    setMediaSelectorState({ isOpen: false, path: null, isVideo: false });
  };
  
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    'Home Page': true,
    'Sub Pages': true,
    'Global Settings': true,
  });

  const toggleGroup = (title: string) => {
    setOpenGroups(prev => ({ ...prev, [title]: !prev[title] }));
  };

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setMessage('Changes saved successfully!');
      } else {
        setMessage('Failed to save changes.');
      }
    } catch (err) {
      setMessage('Error saving changes.');
    }
    setSaving(false);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, path: FieldPath) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const json = await res.json();
      if (json.success) {
        // Update data state with new URL
        setData(prev => setAtPath(prev, path, json.url));
      }
    } catch (err) {
      console.error('Upload failed', err);
    }
  };

  const updateField = (path: FieldPath, value: any) => {
    setData(prev => setAtPath(prev, path, value));
  };

  const addListItem = (path: FieldPath) => {
    setData(prev => {
      const parent = getAtPath(prev, path);
      if (!Array.isArray(parent)) return prev;

      const key = String(path[path.length - 1]);
      let template: any;

      if (key === 'milestones') {
        if (path.includes('strategy')) {
          template = { id: makeId(key), year: '', subtitle: '', title: '', description: '' };
        } else {
          template = { id: makeId(key), date: '', text: '' };
        }
      } else if (ARRAY_ITEM_TEMPLATES[key]) {
        template = { ...ARRAY_ITEM_TEMPLATES[key] };
        if ('id' in template) template.id = makeId(key);
      } else if (parent.length > 0) {
        // Copy the shape of the last item with blanked-out values.
        template = createTemplateFrom(parent[parent.length - 1]);
        if (template && typeof template === 'object' && !Array.isArray(template) && 'id' in template) {
          template.id = makeId(key);
        }
      } else {
        // Unknown empty list — default to a plain text entry (paragraphs, highlights…).
        template = '';
      }

      return setAtPath(prev, path, [...parent, template]);
    });
  };

  const removeListItem = (path: FieldPath) => {
    if (!window.confirm('Remove this item? Click "Save Changes" to persist the removal.')) return;
    setData(prev => {
      const parentPath = path.slice(0, -1);
      const index = Number(path[path.length - 1]);
      const parent = getAtPath(prev, parentPath);
      if (!Array.isArray(parent)) return prev;
      return setAtPath(prev, parentPath, parent.filter((_: any, i: number) => i !== index));
    });
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-900"><Loader2 className="animate-spin w-8 h-8 text-primary" /></div>;
  }

  const ctx: FieldContext = { updateField, handleUpload, addListItem, removeListItem, openMediaSelector };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-white border-r border-gray-200 p-4 flex flex-col gap-2 overflow-y-auto">
        <h1 className="font-bold text-xl mb-6 px-2 text-primary">CMS Dashboard</h1>
        
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex items-center gap-3 text-left px-3 py-2.5 rounded-lg font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-primary text-white' : 'hover:bg-primary/5 text-gray-700'}`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard Overview
        </button>

        <div className="h-px bg-gray-200 my-2"></div>

        {MENU_GROUPS.map((group) => {
          const Icon = group.icon;
          const isOpen = openGroups[group.title];
          return (
            <div key={group.title} className="flex flex-col">
              <button
                onClick={() => toggleGroup(group.title)}
                className="flex items-center justify-between w-full px-3 py-2 text-sm font-bold text-gray-400 hover:text-gray-700 transition-colors uppercase tracking-wider"
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  {group.title}
                </div>
                {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
              
              {isOpen && (
                <div className="flex flex-col gap-1 mt-1 mb-3">
                  {group.items.map((tab) => (
                    // Only render tabs that exist in data, just in case
                    data?.[tab] !== undefined ? (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`text-left pl-9 pr-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab ? 'bg-primary/10 text-primary' : 'hover:bg-gray-50 text-gray-600'}`}
                      >
                        {SECTION_LABELS[tab] || prettyLabel(tab)}
                      </button>
                    ) : null
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* 🔒 SECURITY: Explicit sign-out to invalidate session */}
        <div className="mt-auto pt-4 border-t border-gray-200">
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            className="w-full flex items-center gap-2 text-left px-4 py-2 rounded-lg font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 h-screen overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">{SECTION_LABELS[activeTab] || prettyLabel(activeTab)}</h2>
            <div className="flex items-center gap-4">
              {message && <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">{message}</span>}
              {activeTab !== 'dashboard' && (
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save Changes
                </button>
              )}
            </div>
          </div>

          {activeTab === 'dashboard' ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <LayoutDashboard className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Welcome to Sugih Energy CMS</h3>
              <p className="text-gray-500 max-w-md">
                Select a section from the sidebar to start editing the website content. Your changes will be saved to the database.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">
              {renderFields(data?.[activeTab], [activeTab], ctx)}
            </div>
          )}
        </div>
      </div>

      {/* Media Selector Modal */}
      {mediaSelectorState.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold">Select Media</h3>
              <button 
                onClick={() => setMediaSelectorState({ isOpen: false, path: null, isVideo: false })}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
              {loadingMedia ? (
                <div className="flex justify-center items-center h-40">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : mediaFiles.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <FolderOpen className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p>No media files found.</p>
                  <p className="text-sm mt-2">Upload a new one using the form.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {mediaFiles.map(file => (
                    <button
                      key={file.name}
                      onClick={() => selectMedia(file.url)}
                      className="group relative aspect-video bg-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:ring-2 hover:ring-primary transition-all focus:outline-none focus:ring-2 focus:ring-primary text-left"
                    >
                      {file.type === 'video' ? (
                        <video src={file.url} className="w-full h-full object-cover" />
                      ) : (
                        <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
                      )}
                      <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-white text-xs truncate" title={file.name}>{file.name}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-gray-100 bg-white text-right">
              <button 
                onClick={() => setMediaSelectorState({ isOpen: false, path: null, isVideo: false })}
                className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function renderFields(obj: any, path: FieldPath, ctx: FieldContext) {
  if (!obj) return null;

  return Object.keys(obj).map(key => {
    const value = obj[key];
    const currentPath: FieldPath = [...path, key];

    // Ignore internal ids for lists
    if (key === 'id') return null;

    if (Array.isArray(value)) {
      return (
        <div key={key} className="border-t border-gray-100 pt-6 mt-6 first:border-0 first:pt-0 first:mt-0">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">{prettyLabel(key)} ({value.length})</h3>
            <button
              type="button"
              onClick={() => ctx.addListItem(currentPath)}
              className="flex items-center gap-1.5 text-sm font-medium text-primary hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </button>
          </div>
          <div className="space-y-6 pl-4 border-l-2 border-gray-100">
            {value.map((item, index) => {
              const itemPath: FieldPath = [...currentPath, index];
              const title = getItemTitle(item);
              return (
                <div key={index} className="bg-gray-50 p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-4 gap-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider truncate">
                      Item {index + 1}{title ? ` — ${title}` : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => ctx.removeListItem(itemPath)}
                      className="text-red-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors shrink-0"
                      title="Remove this item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {typeof item === 'object' && item !== null
                    ? renderFields(item, itemPath, ctx)
                    : (
                      <input
                        type="text"
                        value={item ?? ''}
                        onChange={(e) => ctx.updateField(itemPath, e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm"
                      />
                    )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (typeof value === 'object' && value !== null) {
      return (
        <div key={key} className="pl-4 border-l-2 border-gray-100">
          <h3 className="font-bold text-md mb-4">{prettyLabel(key)}</h3>
          {renderFields(value, currentPath, ctx)}
        </div>
      );
    }

    // Media fields
    if (key.toLowerCase().includes('image') || key.toLowerCase().includes('video')) {
      const isVideo = key.toLowerCase().includes('video');
      return (
        <div key={key} className="mb-6">
          <label className="block text-sm font-bold text-gray-700 mb-2">{prettyLabel(key)}</label>
          <div className="flex items-end gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={value ?? ''}
                onChange={(e) => ctx.updateField(currentPath, e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm mb-3"
                placeholder="/uploads/..."
              />
              <div className="flex gap-2">
                <div className="relative">
                  <input
                    type="file"
                    accept={isVideo ? "video/*" : "image/*"}
                    onChange={(e) => ctx.handleUpload(e, currentPath)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <button type="button" className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium text-sm transition-colors">
                    {isVideo ? <Video className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                    Upload New
                  </button>
                </div>
                <button 
                  type="button" 
                  onClick={() => ctx.openMediaSelector?.(currentPath, isVideo)}
                  className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-lg font-medium text-sm transition-colors"
                >
                  <FolderOpen className="w-4 h-4" />
                  Select Existing
                </button>
              </div>
            </div>
            {value && !isVideo && (
              <div className="w-24 h-24 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
                <img src={value} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
            {value && isVideo && (
              <div className="w-32 h-24 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
                <video src={value} className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
      );
    }

    // Boolean fields
    if (typeof value === 'boolean') {
      return (
        <div key={key} className="mb-6 flex items-center gap-2">
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => ctx.updateField(currentPath, e.target.checked)}
            className="w-4 h-4 text-primary rounded focus:ring-primary"
          />
          <label className="text-sm font-bold text-gray-700">
            {prettyLabel(key)}
          </label>
        </div>
      );
    }

    // Text fields
    const strValue = typeof value === 'string' ? value : String(value ?? '');
    const isMultiline = strValue.length > 100 || key.includes('description') || key.includes('text');

    return (
      <div key={key} className="mb-6">
        <label className="block text-sm font-bold text-gray-700 mb-2">
          {prettyLabel(key)}
        </label>
        {isMultiline ? (
          <textarea
            value={strValue}
            onChange={(e) => ctx.updateField(currentPath, e.target.value)}
            rows={4}
            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-y transition-all shadow-sm"
          />
        ) : (
          <input
            type="text"
            value={strValue}
            onChange={(e) => ctx.updateField(currentPath, e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm"
          />
        )}
      </div>
    );
  });
}
