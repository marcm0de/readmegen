'use client';

import { useMemo } from 'react';
import { useReadmeStore } from '@/store/readme-store';
import { generateMarkdown } from '@/lib/templates';

function simpleMarkdownToHtml(md: string): string {
  let html = md;

  // Code blocks
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>');

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Headers
  html = html.replace(/^### (.*$)/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gm, '<h1>$1</h1>');

  // Bold and italic
  html = html.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Images
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />');

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // Blockquotes
  html = html.replace(/^> (.*$)/gm, '<blockquote>$1</blockquote>');

  // Unordered lists
  html = html.replace(/^- \[x\] (.*$)/gm, '<li>☑ $1</li>');
  html = html.replace(/^- \[ \] (.*$)/gm, '<li>☐ $1</li>');
  html = html.replace(/^[-*] (.*$)/gm, '<li>$1</li>');

  // Wrap consecutive <li> in <ul>
  html = html.replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>');

  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr />');

  // Paragraphs (simple: double newline)
  html = html.replace(/\n\n/g, '</p><p>');
  html = '<p>' + html + '</p>';

  // Clean up empty paragraphs
  html = html.replace(/<p>\s*<\/p>/g, '');
  html = html.replace(/<p>\s*(<h[1-6]>)/g, '$1');
  html = html.replace(/(<\/h[1-6]>)\s*<\/p>/g, '$1');
  html = html.replace(/<p>\s*(<ul>)/g, '$1');
  html = html.replace(/(<\/ul>)\s*<\/p>/g, '$1');
  html = html.replace(/<p>\s*(<pre>)/g, '$1');
  html = html.replace(/(<\/pre>)\s*<\/p>/g, '$1');
  html = html.replace(/<p>\s*(<blockquote>)/g, '$1');
  html = html.replace(/(<\/blockquote>)\s*<\/p>/g, '$1');
  html = html.replace(/<p>\s*(<hr \/>)/g, '$1');
  html = html.replace(/(<hr \/>)\s*<\/p>/g, '$1');
  html = html.replace(/<p>\s*(<div)/g, '<div');
  html = html.replace(/(<\/div>)\s*<\/p>/g, '</div>');
  html = html.replace(/<p>\s*(<details)/g, '<details');

  return html;
}

export default function MarkdownPreview() {
  const { data, activeTemplate } = useReadmeStore();
  const markdown = useMemo(() => generateMarkdown(data, activeTemplate), [data, activeTemplate]);
  const html = useMemo(() => simpleMarkdownToHtml(markdown), [markdown]);

  return (
    <div
      className="markdown-preview p-6 min-h-full"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
