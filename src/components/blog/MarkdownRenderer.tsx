import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import type { Components } from 'react-markdown'

const components: Components = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-bold text-white mt-12 mb-5 tracking-tight leading-tight">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-xl font-bold text-white mt-10 mb-4 tracking-tight pb-2 border-b border-[#27272a]">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-bold text-white mt-8 mb-3 tracking-tight">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-[#a1a1aa] leading-7 mb-5">{children}</p>
  ),
  strong: ({ children }) => (
    <strong className="text-white font-semibold">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-[#a1a1aa]">{children}</em>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#f08c00] hover:underline underline-offset-2"
    >
      {children}
    </a>
  ),
  code: ({ className, children, ...props }) => {
    const isBlock = /language-(\w+)/.test(className ?? '')
    if (isBlock) {
      return (
        <code className={`${className} text-sm font-mono`} {...props}>
          {children}
        </code>
      )
    }
    return (
      <code
        className="text-[#f08c00] bg-[#1e1e22] rounded px-1.5 py-0.5 text-[13px] font-mono"
        {...props}
      >
        {children}
      </code>
    )
  },
  pre: ({ children }) => (
    <pre className="bg-[#0d0d10] border border-[#27272a] rounded-xl p-5 overflow-x-auto my-6 text-sm leading-relaxed">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-[#f08c00] pl-5 my-6 text-[#71717a] italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-[#27272a] my-10" />,
  ul: ({ children }) => (
    <ul className="list-disc text-[#a1a1aa] mb-5 space-y-2 ml-5">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal text-[#a1a1aa] mb-5 space-y-2 ml-5">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-[#a1a1aa] leading-7 pl-1">{children}</li>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-8 rounded-xl border border-[#27272a]">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#0f0f12] border-b border-[#27272a]">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="text-left text-white font-semibold px-5 py-3">{children}</th>
  ),
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => (
    <tr className="border-b border-[#27272a]/50 last:border-0 hover:bg-[#0f0f12] transition-colors">
      {children}
    </tr>
  ),
  td: ({ children }) => (
    <td className="text-[#a1a1aa] px-5 py-3">{children}</td>
  ),
}

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
      components={components}
    >
      {content}
    </ReactMarkdown>
  )
}
