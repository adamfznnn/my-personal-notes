import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, dataTestId = 'notes-list', searchKeyword = '' }) {
  // [Basic] validasi notes
  const hasNotes = Array.isArray(notes) && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* [Basic] pesan kosong */}
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan.
        </p>
      </div>
    );
  }

  // [Advanced] kelompokkan per bulan-tahun
  const groups = {};
  notes.forEach((note) => {
    const d = new Date(note.createdAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('id-ID', { year: 'numeric', month: 'long' });
    if (!groups[key]) groups[key] = { label, items: [] };
    groups[key].items.push(note);
  });

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {/* [Advanced] render tiap grup dalam section.notes-group */}
      {Object.entries(groups).map(([key, { label, items }]) => (
        <section key={key} className="notes-group" data-testid="notes-group">
          <h3 className="notes-group__title">{label}</h3>
          {/* [Basic] map NoteItem; [Skilled] NoteActionButton sudah ada di NoteItem */}
          {items.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onDelete={onDelete}
              onArchive={onArchive}
              searchKeyword={searchKeyword}
            />
          ))}
        </section>
      ))}
    </div>
  );
}

export default NotesList;
