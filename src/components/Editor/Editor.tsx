import React, { useRef } from "react";
import {
    BoldOutlined,
    ItalicOutlined,
    UnderlineOutlined,
    UnorderedListOutlined,
    OrderedListOutlined,
    PictureOutlined,
    TableOutlined,
    UndoOutlined,
    RedoOutlined,
} from "@ant-design/icons";
import "./editor.css";

interface EditorProps {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
}

export const Editor: React.FC<EditorProps> = ({
    value = "",
    onChange,
    placeholder = "Bắt đầu viết nội dung của bạn ở đây...",
}) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const historyRef = useRef<string[]>([value]);
    const historyIndexRef = useRef<number>(0);

    const applyFormatting = (before: string, after: string, defaultText: string = "Text") => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = value.substring(start, end) || defaultText;
        const beforeText = value.substring(0, start);
        const afterText = value.substring(end);

        const newValue = beforeText + before + selectedText + after + afterText;
        onChange?.(newValue);

        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(
                start + before.length,
                start + before.length + selectedText.length
            );
        }, 0);

        addToHistory(newValue);
    };

    const addToHistory = (newValue: string) => {
        historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
        historyRef.current.push(newValue);
        historyIndexRef.current = historyRef.current.length - 1;
    };

    const handleUndo = () => {
        if (historyIndexRef.current > 0) {
            historyIndexRef.current--;
            const newValue = historyRef.current[historyIndexRef.current];
            onChange?.(newValue);
        }
    };

    const handleRedo = () => {
        if (historyIndexRef.current < historyRef.current.length - 1) {
            historyIndexRef.current++;
            const newValue = historyRef.current[historyIndexRef.current];
            onChange?.(newValue);
        }
    };

    const handleBold = () => applyFormatting("**", "**", "Bold text");
    const handleItalic = () => applyFormatting("*", "*", "Italic text");
    const handleUnderline = () => applyFormatting("<u>", "</u>", "Underlined text");
    const handleUnorderedList = () => {
        const textarea = textareaRef.current;
        if (!textarea) return;
        const start = textarea.selectionStart;
        const beforeText = value.substring(0, start);
        const afterText = value.substring(start);
        const newValue = beforeText + "\n• Item 1\n• Item 2\n• Item 3\n" + afterText;
        onChange?.(newValue);
        addToHistory(newValue);
    };

    const handleOrderedList = () => {
        const textarea = textareaRef.current;
        if (!textarea) return;
        const start = textarea.selectionStart;
        const beforeText = value.substring(0, start);
        const afterText = value.substring(start);
        const newValue = beforeText + "\n1. Item 1\n2. Item 2\n3. Item 3\n" + afterText;
        onChange?.(newValue);
        addToHistory(newValue);
    };

    const handleImage = () => {
        const url = prompt("Nhập URL hình ảnh:");
        if (url) {
            applyFormatting("[Image: ", "](" + url + ")", "Image description");
        }
    };

    const handleTable = () => {
        const textarea = textareaRef.current;
        if (!textarea) return;
        const start = textarea.selectionStart;
        const beforeText = value.substring(0, start);
        const afterText = value.substring(start);
        const tableText = "\n| Cột 1 | Cột 2 | Cột 3 |\n|-------|-------|-------|\n| Dữ liệu 1 | Dữ liệu 2 | Dữ liệu 3 |\n";
        const newValue = beforeText + tableText + afterText;
        onChange?.(newValue);
        addToHistory(newValue);
    };

    return (
        <div className="editor">
            <div className="editor-toolbar">
                <button
                    className="toolbar-btn"
                    onClick={handleBold}
                    title="Bold (Ctrl+B)"
                >
                    <BoldOutlined />
                </button>
                <button
                    className="toolbar-btn"
                    onClick={handleItalic}
                    title="Italic (Ctrl+I)"
                >
                    <ItalicOutlined />
                </button>
                <button
                    className="toolbar-btn"
                    onClick={handleUnderline}
                    title="Underline (Ctrl+U)"
                >
                    <UnderlineOutlined />
                </button>
                <span className="toolbar-divider">|</span>
                <button
                    className="toolbar-btn"
                    onClick={handleUnorderedList}
                    title="Unordered List"
                >
                    <UnorderedListOutlined />
                </button>
                <button
                    className="toolbar-btn"
                    onClick={handleOrderedList}
                    title="Ordered List"
                >
                    <OrderedListOutlined />
                </button>
                <span className="toolbar-divider">|</span>
                <button
                    className="toolbar-btn"
                    onClick={handleImage}
                    title="Insert Image"
                >
                    <PictureOutlined />
                </button>
                <button
                    className="toolbar-btn"
                    onClick={handleTable}
                    title="Insert Table"
                >
                    <TableOutlined />
                </button>
                <span className="toolbar-divider">|</span>
                <button
                    className="toolbar-btn"
                    onClick={handleUndo}
                    title="Undo (Ctrl+Z)"
                >
                    <UndoOutlined />
                </button>
                <button
                    className="toolbar-btn"
                    onClick={handleRedo}
                    title="Redo (Ctrl+Y)"
                >
                    <RedoOutlined />
                </button>
            </div>

            <textarea
                ref={textareaRef}
                className="editor-textarea"
                placeholder={placeholder}
                value={value}
                onChange={(e) => {
                    onChange?.(e.target.value);
                    addToHistory(e.target.value);
                }}
                rows={10}
            />

            <div className="editor-footer">
                <span className="editor-time">Đã lưu lúc {new Date().toLocaleTimeString("vi-VN")}</span>
            </div>
        </div>
    );
};

export default Editor;
