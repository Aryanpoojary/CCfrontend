import { useState } from "react";
import toast from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Card, CardHeader } from "../../../components/common/Card";
import { Button } from "../../../components/common/Button";
import { ConfirmDialog, Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Skeleton } from "../../../components/common/Loader";
import { EmptyState, ErrorState } from "../../../components/common/States";
import { useAsync } from "../../../hooks/useAsync";
import { TAG_COLORS } from "../../../utils/constants";
import { cn } from "../../../utils/helpers";

function ColorPicker({ value, onChange }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold text-ink/80">Color tag</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Color tag">
        {TAG_COLORS.map((c) => (
          <button key={c} type="button" role="radio" aria-checked={value === c} aria-label={c} onClick={() => onChange(c)} data-testid={`color-${c.slice(1)}`} className={cn("h-8 w-8 rounded-full transition-transform hover:scale-110", value === c && "ring-2 ring-ink ring-offset-2 ring-offset-surface")} style={{ background: c }} />
        ))}
      </div>
    </div>
  );
}

// Generic CRUD list. `fields` describe the text inputs; `withColor` adds a color tag picker.
export function ListManager({ title, subtitle, entity, service, fields, withColor, renderMeta, blank, testId }) {
  const { data, loading, error, reload, setData } = useAsync(service.list, []);
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    const next = {};
    fields.forEach((f) => f.required && !String(editing[f.key] ?? "").trim() && (next[f.key] = `${f.label} is required`));
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      const saved = await service.save(editing);
      setData((list) => (editing.id ? list.map((x) => (x.id === saved.id ? saved : x)) : [...list, saved]));
      toast.success(`${entity} ${editing.id ? "updated" : "added"}`);
      setEditing(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await service.remove(toDelete.id);
      setData((list) => list.filter((x) => x.id !== toDelete.id));
      toast.success(`${entity} deleted`);
      setToDelete(null);
    } catch {
      toast.error(`Could not delete ${entity.toLowerCase()}`);
    } finally {
      setDeleting(false);
    }
  };

  const openEditor = (item) => {
    setErrors({});
    setEditing(item);
  };

  return (
    <Card data-testid={testId}>
      <CardHeader title={title} subtitle={subtitle} action={<Button size="sm" icon={Plus} onClick={() => openEditor({ ...blank })} data-testid={`${testId}-add`}>Add {entity.toLowerCase()}</Button>} />
      {loading ? (
        <div className="space-y-2">{Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-16 rounded-panel" />)}</div>
      ) : error ? (
        <ErrorState onRetry={reload} />
      ) : data.length === 0 ? (
        <EmptyState title={`No ${title.toLowerCase()} yet`} message={`Add your first ${entity.toLowerCase()} to get started.`} />
      ) : (
        <ul className="space-y-2.5">
          <AnimatePresence initial={false}>
            {data.map((item) => (
              <motion.li key={item.id} layout initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }} className="flex items-center gap-3 rounded-panel bg-canvas px-4 py-3 shadow-neu-sm" data-testid={`${testId}-item-${item.id}`}>
                {withColor && <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: item.color }} aria-hidden />}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                  <p className="truncate text-xs text-muted">{renderMeta(item)}</p>
                </div>
                <Button variant="ghost" size="icon-sm" icon={Pencil} aria-label={`Edit ${item.name}`} onClick={() => openEditor({ ...item })} data-testid={`${testId}-edit-${item.id}`} />
                <Button variant="ghost" size="icon-sm" icon={Trash2} aria-label={`Delete ${item.name}`} className="hover:text-danger" onClick={() => setToDelete(item)} data-testid={`${testId}-delete-${item.id}`} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.id ? `Edit ${entity.toLowerCase()}` : `Add ${entity.toLowerCase()}`}
        size="md"
        testId={`${testId}-modal`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button>
            <Button type="submit" form={`${testId}-form`} loading={saving} data-testid={`${testId}-save`}>Save</Button>
          </>
        }
      >
        {editing && (
          <form id={`${testId}-form`} onSubmit={save} noValidate className="space-y-4">
            {fields.map((f) => (
              <Input key={f.key} label={f.label} type={f.type || "text"} value={editing[f.key] ?? ""} error={errors[f.key]} onChange={(e) => setEditing((x) => ({ ...x, [f.key]: f.type === "number" ? Number(e.target.value) : e.target.value }))} data-testid={`${testId}-field-${f.key}`} />
            ))}
            {withColor && <ColorPicker value={editing.color} onChange={(color) => setEditing((x) => ({ ...x, color }))} />}
          </form>
        )}
      </Modal>

      <ConfirmDialog open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={confirmDelete} loading={deleting} title={`Delete ${toDelete?.name}?`} message={`This ${entity.toLowerCase()} will be removed. This cannot be undone.`} confirmLabel="Delete" testId={`${testId}-delete-dialog`} />
    </Card>
  );
}

export default ListManager;
