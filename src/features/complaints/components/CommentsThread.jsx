import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send } from "lucide-react";
import { Avatar } from "../../../components/common/Avatar";
import { Button } from "../../../components/common/Button";
import { relativeTime } from "../../../utils/formatDate";

export function CommentsThread({ comments, onAdd }) {
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSaving(true);
    const ok = await onAdd(text.trim());
    setSaving(false);
    if (ok) setText("");
  };

  return (
    <div data-testid="comments-thread">
      {comments.length === 0 && <p className="mb-4 text-sm text-muted">No comments yet. Start the conversation below.</p>}
      <ul className="mb-5 space-y-4">
        <AnimatePresence initial={false}>
          {comments.map((c) => (
            <motion.li key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3" data-testid="comment-item">
              <Avatar name={c.author} size="sm" />
              <div className="min-w-0 flex-1 rounded-panel rounded-tl-md bg-canvas px-4 py-3 shadow-neu-in">
                <p className="text-xs">
                  <span className="font-semibold text-ink">{c.author}</span> <span className="text-muted">· {c.role} · {relativeTime(c.at)}</span>
                </p>
                <p className="mt-1 text-sm text-ink/90">{c.message}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <form onSubmit={submit} className="flex items-end gap-2">
        <label htmlFor="comment-input" className="sr-only">Add a comment</label>
        <textarea id="comment-input" rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment for the technician or reporter…" className="field min-h-[48px] flex-1 resize-none" data-testid="comment-input" />
        <Button type="submit" icon={Send} loading={saving} disabled={!text.trim()} data-testid="comment-submit">Send</Button>
      </form>
    </div>
  );
}

export default CommentsThread;
