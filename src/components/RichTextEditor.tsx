"use client";
import { useRef, useState } from 'react';

export default function RichTextEditor({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const command = (name: string, arg?: string) => { editorRef.current?.focus(); document.execCommand(name, false, arg); onChange(editorRef.current?.innerHTML || ''); };
  const link = () => { const url = window.prompt('Enter link URL'); if (url) command('createLink', url); };
  const image = () => { const url = window.prompt('Enter image URL'); if (url) command('insertImage', url); };
  return <div className={`rich-editor${fullscreen ? ' editor-fullscreen' : ''}`}><div className="editor-toolbar">
    <button type="button" title="Undo" onClick={() => command('undo')}>↶</button><button type="button" title="Redo" onClick={() => command('redo')}>↷</button><span className="toolbar-divider" />
    <select title="Text style" defaultValue="p" onChange={e => command('formatBlock', e.target.value)}><option value="p">Paragraph</option><option value="h1">Title</option><option value="h2">Heading 2</option><option value="h3">Heading 3</option><option value="pre">Code block</option></select>
    <button type="button" title="Bold" onClick={() => command('bold')}><b>B</b></button><button type="button" title="Italic" onClick={() => command('italic')}><i>I</i></button><button type="button" title="Underline" onClick={() => command('underline')}><u>U</u></button><button type="button" title="Strikethrough" onClick={() => command('strikeThrough')}><s>S</s></button><span className="toolbar-divider" />
    <button type="button" title="Bulleted list" onClick={() => command('insertUnorderedList')}>• List</button><button type="button" title="Numbered list" onClick={() => command('insertOrderedList')}>1. List</button><button type="button" title="Decrease indent" onClick={() => command('outdent')}>⇤</button><button type="button" title="Increase indent" onClick={() => command('indent')}>⇥</button><span className="toolbar-divider" />
    <button type="button" title="Align left" onClick={() => command('justifyLeft')}>≡</button><button type="button" title="Align center" onClick={() => command('justifyCenter')}>≡</button><button type="button" title="Align right" onClick={() => command('justifyRight')}>≡</button><button type="button" title="Block quote" onClick={() => command('formatBlock','blockquote')}>❝</button><span className="toolbar-divider" />
    <button type="button" title="Insert link" onClick={link}>Link</button><button type="button" title="Insert image URL" onClick={image}>Image</button><button type="button" title="Horizontal rule" onClick={() => command('insertHorizontalRule')}>—</button><button type="button" title="Superscript" onClick={() => command('superscript')}>x²</button><button type="button" title="Subscript" onClick={() => command('subscript')}>x₂</button><button type="button" title="Clear formatting" onClick={() => command('removeFormat')}>Clear</button><button type="button" title="Fullscreen" onClick={() => setFullscreen(!fullscreen)}>⛶</button>
  </div><div ref={editorRef} className="editor-content" contentEditable suppressContentEditableWarning onInput={e => onChange(e.currentTarget.innerHTML)} dangerouslySetInnerHTML={{__html:value}} data-placeholder="Write your article here…" /></div>;
}
