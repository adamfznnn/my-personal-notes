import React from 'react';

const TITLE_MAX = 50;

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',  // [Basic]
      body: '',   // [Basic]
      bodyError: '', // [Advanced]
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    // [Basic] controlled input; [Skilled] limit 50 karakter
    const value = event.target.value.slice(0, TITLE_MAX);
    this.setState({ title: value });
  }

  onBodyChangeEventHandler(event) {
    // [Basic] controlled textarea
    this.setState({ body: event.target.value, bodyError: '' });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    const { title, body } = this.state;

    // [Advanced] tolak jika body < 10 karakter
    if (body.trim().length < 10) {
      this.setState({ bodyError: 'Isi catatan minimal 10 karakter.' });
      return;
    }

    // [Basic] panggil addNote lalu reset form
    this.props.addNote({ title, body });
    this.setState({ title: '', body: '', bodyError: '' });
  }

  render() {
    const { title, body, bodyError } = this.state;
    // [Skilled] sisa karakter
    const remainingChars = TITLE_MAX - title.length;

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {/* [Advanced] pesan error body */}
        {bodyError && (
          <p className="note-input__feedback--error" data-testid="note-input-body-error">
            {bodyError}
          </p>
        )}

        <form
          onSubmit={this.onSubmitEventHandler}
          data-testid="note-input-form"
        >
          {/* [Skilled] sisa karakter dinamis */}
          <p
            className="note-input__title__char-limit"
            data-testid="note-input-title-remaining"
            style={{ color: remainingChars < 10 ? 'red' : undefined }}
          >
            Sisa karakter: {remainingChars}
          </p>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;
