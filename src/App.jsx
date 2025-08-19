import React, {useState} from 'react';
import './App.css';
import Button from './Button';

function App() {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [editedText, setEditedText] = useState("");

  const handleNoteAdd = () => {
    // 新しいノートを追加
    const newNote = {
      id: Date.now(),
      text: `新_${String(Date.now()).slice(-4)}`
    };
    console.log("新しいノートを追加:", newNote);
    setNotes([...notes, newNote]);
    setSelectedNote(newNote);
    setEditedText(newNote.text);
  }

  const handleSelect = (note) => {
    setSelectedNote(note);
    setEditedText(note.text);
  }

  const handleDelete = (noteId) => {
    // console.log("ノートを削除:", noteId);
    const filteredNotes = notes.filter(note => note.id !== noteId);
    setNotes(filteredNotes);

    if (selectedNote && selectedNote.id === noteId) {
      setSelectedNote(null);
      setEditedText("");
    }

    // if (filteredNotes.length > 0) {
    //   // 最初のノートを選択
    //   const lastNote = filteredNotes[filteredNotes.length - 1];
    //   setSelectedNote(lastNote);
    //   setEditedText(lastNote.text);
    // } else {
    //   // ノートがなくなった場合は選択を解除
    //   setSelectedNote(null);
    //   setEditedText("");
    // }
  }

  return (
    <div className="app-container">
      {/* sidebar */}
      <div className='sidebar'>
        <button id="create" onClick={handleNoteAdd}>ノート追加</button>
        <ul>
          {notes.map(note => (
            <li
              key={note.id}
              className={selectedNote && selectedNote.id === note.id ? 'selected' : ''}
              tabIndex="0" // キーボードでフォーカスできるように追加
              onKeyDown={(e) => {
                // スペースキーまたはエンターキーが押されたかチェック
                if (e.key === 'Enter' || e.key === ' ') {
                  handleSelect(note);
                }
              }}
            >
              <button className="delete" onClick={() => handleDelete(note.id)}>削除</button>
              <span onClick={() => handleSelect(note)}>{note.text}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* main */}
      <div className="main">
        {selectedNote ? (
          <>
            <h2>内容</h2>
            {/* <textarea name="" id="" defaultValue="選択されたノートの内容"></textarea> */}
            <textarea name="" id="" value={editedText}></textarea>
            <button className="save">保存</button>
          </>
        ) : (
          <h1>ノートを作成または選択してください</h1>
        )}
      </div>
    </div>
  );
}

export default App;
