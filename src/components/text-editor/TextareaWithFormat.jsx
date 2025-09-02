import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Bold from '@tiptap/extension-bold';
import Underline from '@tiptap/extension-underline';
import Italic from '@tiptap/extension-italic';
import Strike from '@tiptap/extension-strike';
import TextAlign from '@tiptap/extension-text-align';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import Heading from '@tiptap/extension-heading';
import { Controller } from 'react-hook-form';

// Composant pour la barre d'outils avec Bootstrap 5
const MenuBar = ({ editor }) => {
  if (!editor) {
    return null;
  }

  return (
    <div className="btn-toolbar mb-2 p-2 border-bottom bg-light" role="toolbar" aria-label="Outils de mise en forme">
      {/* Formatage du texte */}
      <div className="btn-group me-2" role="group" aria-label="Formatage du texte">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`btn btn-sm ${editor.isActive('bold') ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Gras"
        >
          <strong>G</strong>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`btn btn-sm ${editor.isActive('italic') ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Italique"
        >
          <em>I</em>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`btn btn-sm ${editor.isActive('underline') ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Souligné"
        >
          <u>S</u>
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`btn btn-sm ${editor.isActive('strike') ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Barré"
        >
          <s>B</s>
        </button>
      </div>

      {/* Alignement du texte */}
      <div className="btn-group me-2" role="group" aria-label="Alignement du texte">
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={`btn btn-sm ${editor.isActive({ textAlign: 'left' }) ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Aligner à gauche"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={`btn btn-sm ${editor.isActive({ textAlign: 'center' }) ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Centrer"
        >
          ↔
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={`btn btn-sm ${editor.isActive({ textAlign: 'right' }) ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Aligner à droite"
        >
          →
        </button>
      </div>

      {/* Listes */}
      <div className="btn-group me-2" role="group" aria-label="Listes">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`btn btn-sm ${editor.isActive('bulletList') ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Liste à puces"
        >
          •
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`btn btn-sm ${editor.isActive('orderedList') ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Liste numérotée"
        >
          1.
        </button>
      </div>

      {/* Titres et paragraphes */}
      <div className="btn-group me-2" role="group" aria-label="Structure du texte">
        <button
          type="button"
          onClick={() => editor.chain().focus().setParagraph().run()}
          className={`btn btn-sm ${editor.isActive('paragraph') ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Paragraphe"
        >
          P
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`btn btn-sm ${editor.isActive('heading', { level: 2 }) ? 'btn-secondary' : 'btn-outline-secondary'}`}
          title="Titre"
        >
          H
        </button>
      </div>

      {/* Autres fonctionnalités */}
      <div className="btn-group" role="group" aria-label="Autres outils">
        <button
          type="button"
          onClick={() => editor.chain().focus().setHardBreak().run()}
          className="btn btn-sm btn-outline-secondary"
          title="Saut de ligne"
        >
          ↵
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          className="btn btn-sm btn-outline-secondary"
          title="Annuler"
          disabled={!editor.can().undo()}
        >
          ↩
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          className="btn btn-sm btn-outline-secondary"
          title="Rétablir"
          disabled={!editor.can().redo()}
        >
          ↪
        </button>
      </div>
    </div>
  );
};

// Composant principal de l'éditeur
const SimpleEditor = ({ value, onChange, placeholder = "Écrivez ici..." }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Bold,
      Underline,
      Italic,
      Strike,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      BulletList,
      OrderedList,
      Heading.configure({
        levels: [1, 2, 3],
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      // Envoie le contenu HTML à notre fonction onChange
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'form-control min-h-150 p-3',
        style: 'min-height: 150px',
      },
    },
  });
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '', false);
    }
  }, [value, editor]);
  return (
    <div className="border rounded">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} placeholder={placeholder} />
    </div>
  );
};

// Utilisation avec React Hook Form
const TextareaWithFormat = ({ control, name, placeholder }) => {
  return (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <SimpleEditor 
            value={field.value || ''} 
            onChange={field.onChange} 
            placeholder={placeholder} 
          />
        )}
      />
  );
};

export default TextareaWithFormat;