"use client";

import { useCallback } from "react";

import { EditorContent, useEditor } from "@tiptap/react";

import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import StarterKit from "@tiptap/starter-kit";

import {
  Bold,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  UnderlineIcon,
  Undo2,
} from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

type ToolbarButtonProps = {
  onClick: () => void;
  active?: boolean;
  icon: React.ReactNode;
  label: string;
};

function ToolbarButton({
  onClick,
  active,
  icon,
  label,
}: ToolbarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm border transition-all duration-300 ${
        active
          ? "bg-[#b88a2f] text-black border-[#b88a2f]"
          : "bg-white/[0.04] text-white border-white/10 hover:bg-white/[0.08]"
      }`}
    >
      {icon}

      <span className="hidden sm:block">
        {label}
      </span>
    </button>
  );
}

export default function RichTextEditor({
  value,
  onChange,
}: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3],
        },
      }),

      Placeholder.configure({
        placeholder:
          "Start writing your blog content...",
      }),

      Underline,

      Link.configure({
        openOnClick: false,
        autolink: true,
      }),
    ],

    content: value,

    immediatelyRender: false,

    editorProps: {
      attributes: {
        class:
          "min-h-[350px] md:min-h-[500px] p-5 md:p-8 text-white focus:outline-none prose prose-invert max-w-none prose-p:text-white/80 prose-headings:text-white prose-a:text-[#d6a94b] prose-ul:list-disc prose-ul:pl-6 prose-ol:list-decimal prose-ol:pl-6 prose-li:text-white/90 prose-blockquote:border-l-4 prose-blockquote:border-[#b88a2f] prose-blockquote:pl-4",
      },
    },

    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  const addLink = useCallback(() => {
    if (!editor) return;

    const previousUrl =
      editor.getAttributes("link").href;

    const url = window.prompt(
      "Enter URL",
      previousUrl
    );

    if (url === null) {
      return;
    }

    if (url === "") {
      editor
        .chain()
        .focus()
        .unsetLink()
        .run();

      return;
    }

    editor
      .chain()
      .focus()
      .setLink({ href: url })
      .run();
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-xl">
      {/* TOOLBAR */}
      <div className="sticky top-0 z-20 flex flex-wrap gap-3 border-b border-white/10 bg-[#11110d]/90 p-4">
        <ToolbarButton
          label="Bold"
          icon={<Bold size={16} />}
          active={editor.isActive("bold")}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleBold()
              .run()
          }
        />

        <ToolbarButton
          label="Italic"
          icon={<Italic size={16} />}
          active={editor.isActive("italic")}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleItalic()
              .run()
          }
        />

        <ToolbarButton
          label="Underline"
          icon={<UnderlineIcon size={16} />}
          active={editor.isActive(
            "underline"
          )}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleUnderline()
              .run()
          }
        />

        <ToolbarButton
          label="H2"
          icon={<Heading2 size={16} />}
          active={editor.isActive(
            "heading",
            {
              level: 2,
            }
          )}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({
                level: 2,
              })
              .run()
          }
        />

        <ToolbarButton
          label="H3"
          icon={<Heading3 size={16} />}
          active={editor.isActive(
            "heading",
            {
              level: 3,
            }
          )}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({
                level: 3,
              })
              .run()
          }
        />

        <ToolbarButton
          label="Bullet"
          icon={<List size={16} />}
          active={editor.isActive(
            "bulletList"
          )}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleBulletList()
              .run()
          }
        />

        <ToolbarButton
          label="Numbered"
          icon={<ListOrdered size={16} />}
          active={editor.isActive(
            "orderedList"
          )}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleOrderedList()
              .run()
          }
        />

        <ToolbarButton
          label="Quote"
          icon={<Quote size={16} />}
          active={editor.isActive(
            "blockquote"
          )}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleBlockquote()
              .run()
          }
        />

        <ToolbarButton
          label="Link"
          icon={<Link2 size={16} />}
          active={editor.isActive("link")}
          onClick={addLink}
        />

        <div className="ml-auto flex gap-3">
          <ToolbarButton
            label="Undo"
            icon={<Undo2 size={16} />}
            onClick={() =>
              editor
                .chain()
                .focus()
                .undo()
                .run()
            }
          />

          <ToolbarButton
            label="Redo"
            icon={<Redo2 size={16} />}
            onClick={() =>
              editor
                .chain()
                .focus()
                .redo()
                .run()
            }
          />
        </div>
      </div>

      {/* EDITOR */}
      <EditorContent editor={editor} />
    </div>
  );
}