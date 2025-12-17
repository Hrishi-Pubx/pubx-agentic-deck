"use client";

import { useState } from "react";
import { motion, Reorder } from "framer-motion";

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

// Generate actual JSX code from elements
function generateJSX(elements: PageElement[]): string {
  const lines: string[] = [
    "export function GeneratedComponent() {",
    "  return (",
    "    <div className=\"space-y-4\">",
  ];

  for (const el of elements) {
    const styleObj: string[] = [];
    if (el.styles.fontSize) styleObj.push(`fontSize: "${el.styles.fontSize}"`);
    if (el.styles.fontWeight) styleObj.push(`fontWeight: "${el.styles.fontWeight}"`);
    if (el.styles.color) styleObj.push(`color: "${el.styles.color}"`);
    if (el.styles.backgroundColor) styleObj.push(`backgroundColor: "${el.styles.backgroundColor}"`);
    if (el.styles.padding) styleObj.push(`padding: "${el.styles.padding}"`);
    if (el.styles.borderRadius) styleObj.push(`borderRadius: "${el.styles.borderRadius}"`);

    const styleString = styleObj.length > 0 ? ` style={{ ${styleObj.join(", ")} }}` : "";

    switch (el.type) {
      case "heading":
        lines.push(`      <h2${styleString}>${el.content}</h2>`);
        break;
      case "text":
        lines.push(`      <p${styleString}>${el.content}</p>`);
        break;
      case "button":
        lines.push(`      <button${styleString}>${el.content}</button>`);
        break;
      case "card":
        lines.push(`      <div${styleString}>${el.content}</div>`);
        break;
      case "input":
        lines.push(`      <input type="text" placeholder="${el.content}"${styleString} />`);
        break;
    }
  }

  lines.push("    </div>");
  lines.push("  );");
  lines.push("}");

  return lines.join("\n");
}

// Generate Tailwind version
function generateTailwindJSX(elements: PageElement[]): string {
  const lines: string[] = [
    "export function GeneratedComponent() {",
    "  return (",
    "    <div className=\"space-y-4\">",
  ];

  for (const el of elements) {
    const classes: string[] = [];

    // Map styles to Tailwind classes
    if (el.styles.fontSize === "0.75rem") classes.push("text-xs");
    else if (el.styles.fontSize === "0.875rem") classes.push("text-sm");
    else if (el.styles.fontSize === "1rem") classes.push("text-base");
    else if (el.styles.fontSize === "1.25rem") classes.push("text-lg");
    else if (el.styles.fontSize === "1.5rem") classes.push("text-2xl");
    else if (el.styles.fontSize === "2rem") classes.push("text-3xl");
    else if (el.styles.fontSize === "2.5rem") classes.push("text-4xl");
    else if (el.styles.fontSize === "3rem") classes.push("text-5xl");

    if (el.styles.fontWeight === "bold") classes.push("font-bold");
    else if (el.styles.fontWeight === "600") classes.push("font-semibold");

    if (el.styles.color === "#18181b") classes.push("text-zinc-900");
    else if (el.styles.color === "#52525b") classes.push("text-zinc-600");
    else if (el.styles.color === "#ffffff") classes.push("text-white");
    else if (el.styles.color === "#8b5cf6") classes.push("text-violet-500");
    else if (el.styles.color === "#6366f1") classes.push("text-indigo-500");
    else if (el.styles.color === "#3b82f6") classes.push("text-blue-500");
    else if (el.styles.color === "#ef4444") classes.push("text-red-500");

    if (el.styles.backgroundColor === "#8b5cf6") classes.push("bg-violet-500");
    else if (el.styles.backgroundColor === "#6366f1") classes.push("bg-indigo-500");
    else if (el.styles.backgroundColor === "#3b82f6") classes.push("bg-blue-500");
    else if (el.styles.backgroundColor === "#f4f4f5") classes.push("bg-zinc-100");
    else if (el.styles.backgroundColor === "#ffffff") classes.push("bg-white");

    if (el.styles.padding === "0.5rem") classes.push("p-2");
    else if (el.styles.padding === "0.75rem") classes.push("p-3");
    else if (el.styles.padding === "1rem") classes.push("p-4");
    else if (el.styles.padding === "1.5rem") classes.push("p-6");
    else if (el.styles.padding === "2rem") classes.push("p-8");
    else if (el.styles.padding === "0.75rem 1.5rem") classes.push("px-6 py-3");

    if (el.styles.borderRadius === "0.25rem") classes.push("rounded");
    else if (el.styles.borderRadius === "0.5rem") classes.push("rounded-lg");
    else if (el.styles.borderRadius === "0.75rem") classes.push("rounded-xl");
    else if (el.styles.borderRadius === "1rem") classes.push("rounded-2xl");
    else if (el.styles.borderRadius === "9999px") classes.push("rounded-full");

    const classString = classes.length > 0 ? ` className="${classes.join(" ")}"` : "";

    switch (el.type) {
      case "heading":
        lines.push(`      <h2${classString}>${el.content}</h2>`);
        break;
      case "text":
        lines.push(`      <p${classString}>${el.content}</p>`);
        break;
      case "button":
        lines.push(`      <button${classString}>${el.content}</button>`);
        break;
      case "card":
        lines.push(`      <div${classString}>${el.content}</div>`);
        break;
      case "input":
        lines.push(`      <input type="text" placeholder="${el.content}"${classString} />`);
        break;
    }
  }

  lines.push("    </div>");
  lines.push("  );");
  lines.push("}");

  return lines.join("\n");
}

function DraggableElement({
  element,
  isSelected,
  onSelect,
}: {
  element: PageElement;
  isSelected: boolean;
  onSelect: () => void;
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
  const [showCode, setShowCode] = useState(false);
  const [codeFormat, setCodeFormat] = useState<"inline" | "tailwind">("tailwind");
  const [copied, setCopied] = useState(false);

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

  const generatedCode = codeFormat === "tailwind" ? generateTailwindJSX(elements) : generateJSX(elements);

  const copyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/20">
            <svg className="h-4 w-4 text-violet-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-violet-600 dark:text-violet-400">Visual Editor Demo</h3>
            <p className="mt-1 text-sm text-violet-600/80 dark:text-violet-400/80">
              Drag elements to reorder, click to select, double-click to edit content. Use the &quot;Export Code&quot; button to get real React/JSX code you can use in your project.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Canvas */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Canvas</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowCode(!showCode)}
                  className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    showCode
                      ? "bg-violet-500 text-white"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                  </svg>
                  {showCode ? "Hide Code" : "Export Code"}
                </button>
              </div>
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

          {/* Code Output */}
          {showCode && (
            <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-900 dark:border-zinc-800">
              <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-white">Generated JSX</span>
                  <div className="flex rounded-lg bg-zinc-800 p-0.5">
                    <button
                      onClick={() => setCodeFormat("tailwind")}
                      className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                        codeFormat === "tailwind" ? "bg-violet-500 text-white" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      Tailwind
                    </button>
                    <button
                      onClick={() => setCodeFormat("inline")}
                      className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                        codeFormat === "inline" ? "bg-violet-500 text-white" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      Inline Styles
                    </button>
                  </div>
                </div>
                <button
                  onClick={copyCode}
                  className="flex items-center gap-1 rounded-lg bg-violet-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-violet-600"
                >
                  {copied ? (
                    <>
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                      </svg>
                      Copy Code
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-64 overflow-auto p-4 text-xs text-green-400">
                <code>{generatedCode}</code>
              </pre>
            </div>
          )}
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
              Try: &quot;make it larger&quot;, &quot;blue&quot;, &quot;bold&quot;, &quot;more padding&quot;, &quot;rounded&quot;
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

          {/* Cursor Integration Tip */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              </svg>
              Use with Cursor
            </h4>
            <ol className="mt-2 space-y-1 text-xs text-amber-700 dark:text-amber-300">
              <li>1. Click &quot;Export Code&quot; and copy the JSX</li>
              <li>2. Paste into your React component</li>
              <li>3. Use Cursor&apos;s Browser tool for further edits</li>
              <li>4. Alt+Click elements in Browser to modify them</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
