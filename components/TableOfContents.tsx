"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { playClickSound } from "./ClickSound";
import { smoothScrollToId } from "@/lib/smooth-scroll";

const tocItems = [
    { id: "installation", title: "Installation", level: 2 },
    { id: "ai-setup", title: "Set up with AI", level: 3 },
    { id: "quick-start", title: "Quick Start", level: 2 },
    { id: "add-the-editor", title: "Add the editor", level: 3 },
    { id: "editor-props", title: "Editor props", level: 3 },
    { id: "use-the-engine-directly", title: "Use the engine", level: 3 },
    { id: "render-theme-css-during-ssr", title: "Server rendering", level: 3 },
    { id: "share-an-engine", title: "Share an engine", level: 3 },
    { id: "presets", title: "Presets", level: 2 },
    { id: "generate-a-theme", title: "Generate a theme", level: 2 },
    { id: "theme-shape", title: "Theme Shape", level: 2 },
    { id: "import-and-export", title: "Import and Export", level: 2 },
    { id: "component-overrides", title: "Component Overrides", level: 2 },
    { id: "validation-and-qa", title: "Validation and QA", level: 2 },
];

export function TableOfContents() {
    const [activeId, setActiveId] = useState<string>("");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: "0% 0% -80% 0%" },
        );

        tocItems.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            tocItems.forEach((item) => {
                const element = document.getElementById(item.id);
                if (element) {
                    observer.unobserve(element);
                }
            });
        };
    }, []);

    const handleClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        id: string,
    ) => {
        e.preventDefault();
        smoothScrollToId(id);
        setActiveId(id);
    };

    return (
        <nav aria-label="On this page" className="sticky top-24">
            <ul className="space-y-1 text-sm">
                {tocItems.map((item) => (
                    <li
                        key={item.id}
                        className={cn(
                            "transition-all duration-300 ease-in-out border-l-2 pl-4",
                            item.level === 3 && "pl-8",
                            activeId === item.id
                                ? "border-primary text-primary font-medium"
                                : "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
                        )}
                        onClick={playClickSound}
                    >
                        <a
                            href={`#${item.id}`}
                            onClick={(e) => handleClick(e, item.id)}
                            className="block py-1"
                        >
                            {item.title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
