import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export function CodeBlock({ code, language = "bash", title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast({
        title: "Copied to clipboard",
        description: "Code has been copied.",
        duration: 2000,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Failed to copy",
        description: "Please try again.",
      });
    }
  };

  return (
    <div className="rounded-lg overflow-hidden border border-border bg-[#0a0f0d] glow-box my-6">
      {/* Window Chrome */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#121815] border-b border-border">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          {title || language}
        </div>
        <button
          onClick={handleCopy}
          className="text-muted-foreground hover:text-white transition-colors p-1 rounded"
          aria-label="Copy code"
        >
          {copied ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
        </button>
      </div>
      
      {/* Code Area */}
      <div className="p-4 overflow-x-auto">
        <pre className="font-mono text-sm leading-relaxed">
          <code className="text-gray-300">
            {code.split('\n').map((line, i) => (
              <div key={i} className="table-row">
                <span className="table-cell text-right pr-4 text-muted-foreground/50 select-none">
                  {i + 1}
                </span>
                <span className="table-cell whitespace-pre">
                  {language === 'bash' && line.trim().startsWith('$') ? (
                    <>
                      <span className="text-primary select-none">$ </span>
                      <span className="text-gray-200">{line.replace(/^\$\s*/, '')}</span>
                    </>
                  ) : language === 'bash' && line.trim().startsWith('#') ? (
                    <span className="text-muted-foreground">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
