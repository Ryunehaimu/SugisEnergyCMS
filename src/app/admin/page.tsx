'use client';

import { useState, useEffect } from 'react';
import { Save, Image as ImageIcon, Video, Loader2, LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('hero');
  const [message, setMessage] = useState('');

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

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, path: string[]) => {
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
        const newData = { ...data };
        let current = newData;
        for (let i = 0; i < path.length - 1; i++) {
          current = current[path[i]];
        }
        current[path[path.length - 1]] = json.url;
        setData(newData);
      }
    } catch (err) {
      console.error('Upload failed', err);
    }
  };

  const updateField = (path: string[], value: string) => {
    const newData = { ...data };
    let current = newData;
    for (let i = 0; i < path.length - 1; i++) {
      current = current[path[i]];
    }
    current[path[path.length - 1]] = value;
    setData(newData);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-900"><Loader2 className="animate-spin w-8 h-8 text-primary" /></div>;
  }

  const tabs = Object.keys(data || {});

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-white border-r border-gray-200 p-6 flex flex-col gap-2">
        <h1 className="font-bold text-xl mb-6">CMS Dashboard</h1>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-left px-4 py-2 rounded-lg font-medium capitalize transition-colors ${activeTab === tab ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            {tab} Section
          </button>
        ))}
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
            <h2 className="text-3xl font-bold capitalize">{activeTab} Content</h2>
            <div className="flex items-center gap-4">
              {message && <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">{message}</span>}
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">
            {renderFields(data[activeTab], [activeTab], updateField, handleUpload)}
          </div>
        </div>
      </div>
    </div>
  );
}

function renderFields(obj: any, path: string[], updateField: any, handleUpload: any) {
  if (!obj) return null;

  return Object.keys(obj).map(key => {
    const value = obj[key];
    const currentPath = [...path, key];
    
    // Ignore internal ids for lists
    if (key === 'id') return null;

    if (Array.isArray(value)) {
      return (
        <div key={key} className="border-t border-gray-100 pt-6 mt-6 first:border-0 first:pt-0 first:mt-0">
          <h3 className="font-bold text-lg mb-4 capitalize">{key}</h3>
          <div className="space-y-6 pl-4 border-l-2 border-gray-100">
            {value.map((item, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-xl">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 block">Item {index + 1}</span>
                {typeof item === 'object' ? renderFields(item, [...currentPath, index.toString()], updateField, handleUpload) : 
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => updateField([...currentPath, index.toString()], e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                }
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (typeof value === 'object') {
      return (
        <div key={key} className="pl-4 border-l-2 border-gray-100">
          <h3 className="font-bold text-md mb-4 capitalize">{key}</h3>
          {renderFields(value, currentPath, updateField, handleUpload)}
        </div>
      );
    }

    // Media fields
    if (key.toLowerCase().includes('image') || key.toLowerCase().includes('video')) {
      const isVideo = key.toLowerCase().includes('video');
      return (
        <div key={key} className="mb-6">
          <label className="block text-sm font-bold text-gray-700 mb-2 capitalize">{key}</label>
          <div className="flex items-end gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={value}
                onChange={(e) => updateField(currentPath, e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none mb-2"
                placeholder="/uploads/..."
              />
              <div className="relative">
                <input
                  type="file"
                  accept={isVideo ? "video/*" : "image/*"}
                  onChange={(e) => handleUpload(e, currentPath)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium text-sm transition-colors">
                  {isVideo ? <Video className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                  Upload new {isVideo ? 'Video' : 'Image'}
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
            onChange={(e) => updateField(currentPath, e.target.checked)}
            className="w-4 h-4 text-primary rounded focus:ring-primary"
          />
          <label className="text-sm font-bold text-gray-700 capitalize">
            {key.replace(/([A-Z])/g, ' $1').trim()}
          </label>
        </div>
      );
    }

    // Text fields
    const isMultiline = value.length > 100 || key.includes('description') || key.includes('text');

    return (
      <div key={key} className="mb-6">
        <label className="block text-sm font-bold text-gray-700 mb-2 capitalize">
          {key.replace(/([A-Z])/g, ' $1').trim()}
        </label>
        {isMultiline ? (
          <textarea
            value={value}
            onChange={(e) => updateField(currentPath, e.target.value)}
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-y"
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => updateField(currentPath, e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          />
        )}
      </div>
    );
  });
}
