import React from 'react';
import { showFormattedDate } from '../utils';

// [Skilled] komponen reusable untuk tombol aksi
function NoteActionButton({ variant, onClick, children, dataTestId }) {
  return (
    <button
      className={`note-item__${variant}-button`}
      type="button"
      onClick={onClick}
      data-testid={dataTestId}
    >
      {children}
    </button>
  );
}

// [Advanced] sorot kata kunci dalam teks
function highlight(text, keyword) {
  if (!keyword) return text;
  const regex = new RegExp(`(${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? <mark key={i}>{part}</mark> : part
  );
}

function NoteItem({ note, onDelete, onArchive, searchKeyword = '' }) {
  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note?.id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        {/* [Basic] judul; [Advanced] sorot keyword */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {highlight(note.title, searchKeyword)}
        </h3>
        {/* [Basic] tanggal menggunakan util */}
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(note.createdAt)}
        </p>
        {/* [Basic] isi catatan; [Advanced] sorot keyword */}
        <p className="note-item__body" data-testid="note-item-body">
          {highlight(note.body, searchKeyword)}
        </p>
      </div>
      <div className="note-item__action" data-testid="note-item-action">
        {/* [Basic] hapus; [Skilled] pakai NoteActionButton */}
        <NoteActionButton
          variant="delete"
          onClick={() => onDelete(note.id)}
          dataTestId="note-item-delete-button"
        >
          Delete
        </NoteActionButton>

        {/* [Advanced] tombol arsip */}
        <NoteActionButton
          variant="archive"
          onClick={() => onArchive(note.id)}
          dataTestId="note-item-archive-button"
        >
          {note.archived ? 'Pindahkan' : 'Arsipkan'}
        </NoteActionButton>
      </div>
    </div>
  );
}

export default NoteItem;
