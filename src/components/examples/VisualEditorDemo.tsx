"use client";

import { useState, useRef } from "react";
import { motion, Reorder, useDragControls } from "framer-motion";

type ElementType = "heading" | "text" | "button" | "image" | "card" | "input";

type PageElement = {
  id: string;
  type: ElementType;
  content: string;
  styles: {
    backgroundColor?: string;
    color?: string;
    fontSize?: string;
    padding?: string;
    borderRadius?: string;
    fontWeight?: string;
  };
};

const DEFAULT_ELEMENTS: PageElement[] = [
  {
    id: "1",
    type: "heading",
    content: "Welcome to My App",
    styles: { fontSize: "2rem", fontWeight: "bold", color: "#18181b" },
  },
  {
    id: "2",
    type: "text",
    content: "This is a paragraph of text that you can edit. Click on any element to select it, then modify its properties in the panel on the right.",
    styles: { fontSize: "1rem", color: "#52525b" },
  },
  {
    id: "3",
    type: "button",
    content: "Get Started",
    styles: { backgroundColor: "#8b5cf6", color: "#ffffff", padding: "0.75rem 1.5rem", borderRadius: "0.5rem", fontWeight: "600" },
  },
  {
    id: "4",
    type: "card",
    content: "Feature Card - Drag me around!",
    styles: { backgroundColor: "#f4f4f5", padding: "1.5rem", borderRadius: "0.75rem", color: "#18181b" },
  },
  {
    id: "5",
    type: "input",
    content: "Enter your email...",
    styles: { padding: "0.75rem", borderRadius: "0.5rem", backgroundColor: "#ffffff" },
  },
];

const COLORS = [
  "#8b5cf6", "#6366f1", "#3b82f6", "#06b6d4", "#10b981",
  "#f59e0b", "#ef4444", "#ec4899", "#18181b", "#ffffff",
];

const FONT_SIZES = ["0.75rem", "0.875rem", "1rem", "1.25rem", "1.5rem", "2rem", "2.5rem", "3rem"];

const PADDING_OPTIONS = ["0", "0.5rem", "0.75rem", "1rem", "1.5rem", "2rem"];

const BORDER_RADIUS_OPTIONS = ["0", "0.25rem", "0.5rem", "0.75rem", "1rem", "9999px"];

function DraggableElement({
  element,
  isSelected,
  onSelect,
  onUpdate,
}: {
  element: PageElement;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<PageElement>) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);

  const renderElement = () => {
    const baseStyles = {
      ...element.styles,
      transition: "all 0.2s",
    };

    switch (element.type) {
      case "heading":
        return (
          <h2 style={baseStyles} className="outline-none" contentEditable={isEditing} suppressContentEditableWarning>
            {element.content}
          </h2>
        );
      case "text":
        return (
          <p style={baseStyles} className="outline-none" contentEditable={isEditing} suppressContentEditableWarning>
            {element.content}
          </p>
        );
      case "button":
        return (
          <button style={baseStyles} className="outline-none" contentEditable={isEditing} suppressContentEditableWarning>
            {element.content}
          </button>
        );
      case "card":
        return (
          <div style={{ ...baseStyles, border: "1px solid #e4e4e7" }} className="outline-none" contentEditable={isEditing} suppressContentEditableWarning>
            {element.content}
          </div>
        );
      case "input":
        return (
          <input
            type="text"
            placeholder={element.content}
            style={{ ...baseStyles, border: "1px solid #d4d4d8", width: "100%" }}
            className="outline-none focus:border-violet-500"
          />
        );
      case "image":
        return (
          <div style={{ ...baseStyles, backgroundColor: "#e4e4e7" }} className="flex h-32 items-center justify-center">
            <span className="text-zinc-500">Image Placeholder</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Reorder.Item
      value={element}
      id={element.id}
      className={`relative cursor-move ${isSelected ? "z-10" : ""}`}
      whileDrag={{ scale: 1.02, boxShadow: "0 10px 40px rgba(0,0,0,0.15)" }}
    >
      <motion.div
        onClick={onSelect}
        onDoubleClick={() => setIsEditing(true)}
        onBlur={() => setIsEditing(false)}
        className={`relative rounded-lg transition-all ${
          isSelected
            ? "ring-2 ring-violet-500 ring-offset-2"
            : "hover:ring-2 hover:ring-violet-500/30"
        }`}
        whileHover={{ scale: 1.01 }}
      >
        {renderElement()}
        {isSelected && (
          <div className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-violet-500 text-[10px] font-bold text-white">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
        )}
      </motion.div>
    </Reorder.Item>
  );
}

export function VisualEditorDemo() {
  const [elements, setElements] = useState<PageElement[]>(DEFAULT_ELEMENTS);
  const [selectedId, setSelectedId] = useState<string | null>("1");
  const [promptText, setPromptText] = useState("");

  const selectedElement = elements.find((e) => e.id === selectedId);

  const updateElement = (id: string, updates: Partial<PageElement>) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  };

  const updateElementStyles = (id: string, styleUpdates: Partial<PageElement["styles"]>) => {
    setElements((prev) =>
      prev.map((el) =>
        el.id === id ? { ...el, styles: { ...el.styles, ...styleUpdates } } : el
      )
    );
  };

  const addElement = (type: ElementType) => {
    const newElement: PageElement = {
      id: Date.now().toString(),
      type,
      content: type === "heading" ? "New Heading" : type === "button" ? "Click Me" : type === "input" ? "Placeholder text..." : "New content here...",
      styles: type === "button"
        ? { backgroundColor: "#8b5cf6", color: "#ffffff", padding: "0.75rem 1.5rem", borderRadius: "0.5rem" }
        : { padding: "0.5rem" },
    };
    setElements([...elements, newElement]);
    setSelectedId(newElement.id);
  };

  const deleteElement = (id: string) => {
    setElements((prev) => prev.filter((el) => el.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const applyPrompt = () => {
    if (!selectedId || !promptText) return;

    // Simulate AI applying changes based on prompt
    const prompt = promptText.toLowerCase();
    const updates: Partial<PageElement["styles"]> = {};

    if (prompt.includes("larger") || prompt.includes("bigger")) {
      updates.fontSize = "1.5rem";
    }
    if (prompt.includes("smaller")) {
      updates.fontSize = "0.875rem";
    }
    if (prompt.includes("blue")) {
      updates.color = "#3b82f6";
    }
    if (prompt.includes("red")) {
      updates.color = "#ef4444";
    }
    if (prompt.includes("purple") || prompt.includes("violet")) {
      updates.color = "#8b5cf6";
    }
    if (prompt.includes("bold")) {
      updates.fontWeight = "bold";
    }
    if (prompt.includes("rounded")) {
      updates.borderRadius = "1rem";
    }
    if (prompt.includes("more padding")) {
      updates.padding = "1.5rem";
    }

    if (Object.keys(updates).length > 0) {
      updateElementStyles(selectedId, updates);
    }
    setPromptText("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Canvas */}
      <div className="lg:col-span-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Canvas</h3>
            <span className="text-xs text-zinc-500">Drag to reorder, click to select, double-click to edit</span>
          </div>

          <Reorder.Group
            axis="y"
            values={elements}
            onReorder={setElements}
            className="space-y-4"
          >
            {elements.map((element) => (
              <DraggableElement
                key={element.id}
                element={element}
                isSelected={selectedId === element.id}
                onSelect={() => setSelectedId(element.id)}
                onUpdate={(updates) => updateElement(element.id, updates)}
              />
            ))}
          </Reorder.Group>

          {elements.length === 0 && (
            <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed border-zinc-300 dark:border-zinc-700">
              <p className="text-sm text-zinc-500">Add elements using the toolbar</p>
            </div>
          )}
        </div>

        {/* Add Elements Toolbar */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(["heading", "text", "button", "card", "input"] as ElementType[]).map((type) => (
            <button
              key={type}
              onClick={() => addElement(type)}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Properties Panel */}
      <div className="space-y-4">
        {/* AI Prompt */}
        <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-4">
          <h3 className="mb-2 text-sm font-semibold text-violet-600 dark:text-violet-400">
            Point-and-Prompt
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && applyPrompt()}
              placeholder="Make it larger and blue..."
              className="flex-1 rounded-lg border border-violet-300 bg-white px-3 py-2 text-sm placeholder-zinc-400 focus:border-violet-500 focus:outline-none dark:border-violet-700 dark:bg-zinc-900"
            />
            <button
              onClick={applyPrompt}
              className="rounded-lg bg-violet-500 px-3 py-2 text-sm font-medium text-white hover:bg-violet-600"
            >
              Apply
            </button>
          </div>
          <p className="mt-2 text-xs text-violet-600/70 dark:text-violet-400/70">
            Try: "make it larger", "blue", "bold", "more padding", "rounded"
          </p>
        </div>

        {selectedElement ? (
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                Properties
              </h3>
              <button
                onClick={() => deleteElement(selectedElement.id)}
                className="text-red-500 hover:text-red-600"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              {/* Content */}
              <div>
                <label className="text-xs font-medium text-zinc-500">Content</label>
                <input
                  type="text"
                  value={selectedElement.content}
                  onChange={(e) => updateElement(selectedElement.id, { content: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-violet-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
                />
              </div>

              {/* Text Color */}
              <div>
                <label className="text-xs font-medium text-zinc-500">Color</label>
                <div className="mt-1 flex flex-wrap gap-1">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => updateElementStyles(selectedElement.id, { color })}
                      className={`h-6 w-6 rounded-full border-2 ${
                        selectedElement.styles.color === color ? "border-violet-500" : "border-transparent"
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Background Color */}
              {(selectedElement.type === "button" || selectedElement.type === "card") && (
                <div>
                  <label className="text-xs font-medium text-zinc-500">Background</label>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {COLORS.map((color) => (
                      <button
                        key={color}
                        onClick={() => updateElementStyles(selectedElement.id, { backgroundColor: color })}
                        className={`h-6 w-6 rounded-full border-2 ${
                          selectedElement.styles.backgroundColor === color ? "border-violet-500" : "border-zinc-300"
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Font Size */}
              <div>
                <label className="text-xs font-medium text-zinc-500">Font Size</label>
                <div className="mt-1 flex flex-wrap gap-1">
                  {FONT_SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => updateElementStyles(selectedElement.id, { fontSize: size })}
                      className={`rounded px-2 py-1 text-xs ${
                        selectedElement.styles.fontSize === size
                          ? "bg-violet-500 text-white"
                          : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Padding */}
              <div>
                <label className="text-xs font-medium text-zinc-500">Padding</label>
                <div className="mt-1 flex flex-wrap gap-1">
                  {PADDING_OPTIONS.map((padding) => (
                    <button
                      key={padding}
                      onClick={() => updateElementStyles(selectedElement.id, { padding })}
                      className={`rounded px-2 py-1 text-xs ${
                        selectedElement.styles.padding === padding
                          ? "bg-violet-500 text-white"
                          : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {padding || "0"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Border Radius */}
              <div>
                <label className="text-xs font-medium text-zinc-500">Border Radius</label>
                <div className="mt-1 flex flex-wrap gap-1">
                  {BORDER_RADIUS_OPTIONS.map((radius) => (
                    <button
                      key={radius}
                      onClick={() => updateElementStyles(selectedElement.id, { borderRadius: radius })}
                      className={`rounded px-2 py-1 text-xs ${
                        selectedElement.styles.borderRadius === radius
                          ? "bg-violet-500 text-white"
                          : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {radius || "0"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-center text-sm text-zinc-500">
              Select an element to edit its properties
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
