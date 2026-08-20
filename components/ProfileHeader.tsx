'use client';

import { useRef } from 'react';
import { PROFILE, useApp } from '@/lib/store';

export default function ProfileHeader({ editing, onToggleEdit }: { editing: boolean; onToggleEdit: () => void }) {
  const { photo, setPhoto, strength } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);

  const pick = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <section className="hero">
      <div className="wrap row" style={{ justifyContent: 'space-between', alignItems: 'center', paddingTop: 32, paddingBottom: 32 }}>
        <div className="row" style={{ gap: 18, alignItems: 'center', flex: '1 1 320px' }}>
          <button
            onClick={() => fileRef.current?.click()}
            title="Change profile photo"
            className="avatar"
            style={{ width: 84, height: 84, fontSize: 27, border: '3px solid rgba(255,255,255,0.3)', cursor: 'pointer', padding: 0 }}
          >
            {photo ? <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : PROFILE.initials}
          </button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
          <div style={{ minWidth: 0 }}>
            <h1 style={{ fontSize: 28, marginBottom: 4 }}>{PROFILE.name}</h1>
            <p style={{ margin: '0 0 2px', color: '#9dbcf5' }}>{PROFILE.role}</p>
            <p style={{ margin: 0, fontSize: 14 }}>{PROFILE.city}</p>
          </div>
        </div>
        <div className="stack" style={{ gap: 8, flex: '0 0 auto', justifyItems: 'end' }}>
          <button className="btn btn-light" onClick={onToggleEdit}>{editing ? 'Done editing' : 'Edit Match Profile'}</button>
          <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.72)' }}>Match Profile strength {strength}%</p>
        </div>
      </div>
    </section>
  );
}
