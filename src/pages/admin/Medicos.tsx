import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { Loader2, Pencil, Plus } from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  schedule: string | null;
  photo_url: string | null;
  is_active: boolean;
}

const empty = { name: "", specialty: "", schedule: "", photo_url: "" };

export default function AdminMedicos() {
  const [rows, setRows] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Doctor | null>(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("doctors").select("*").order("name");
    setRows(data || []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const startCreate = () => { setEditing(null); setForm(empty); setOpen(true); };
  const startEdit = (d: Doctor) => {
    setEditing(d);
    setForm({ name: d.name, specialty: d.specialty, schedule: d.schedule ?? "", photo_url: d.photo_url ?? "" });
    setOpen(true);
  };

  const save = async () => {
    if (!form.name.trim() || !form.specialty.trim()) {
      toast.error("Nombre y especialidad son obligatorios");
      return;
    }
    setSaving(true);
    const payload = {
      name: form.name.trim(),
      specialty: form.specialty.trim(),
      schedule: form.schedule.trim() || null,
      photo_url: form.photo_url.trim() || null,
    };
    const { error } = editing
      ? await supabase.from("doctors").update(payload).eq("id", editing.id)
      : await supabase.from("doctors").insert({ ...payload, is_active: true });
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    toast.success(editing ? "Médico actualizado" : "Médico agregado");
    setOpen(false);
    load();
  };

  const toggleActive = async (d: Doctor) => {
    const { error } = await supabase.from("doctors").update({ is_active: !d.is_active }).eq("id", d.id);
    if (error) { toast.error(error.message); return; }
    setRows((rs) => rs.map((x) => (x.id === d.id ? { ...x, is_active: !x.is_active } : x)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Médicos</h1>
          <p className="text-sm text-muted-foreground">Gestión del cuerpo médico</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={startCreate}><Plus className="h-4 w-4 mr-1" /> Agregar médico</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? "Editar médico" : "Nuevo médico"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Field label="Nombre" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} />
              <Field label="Especialidad" value={form.specialty} onChange={(v) => setForm((f) => ({ ...f, specialty: v }))} />
              <Field label="Horario" value={form.schedule} onChange={(v) => setForm((f) => ({ ...f, schedule: v }))} placeholder="Lun-Vie 9am-1pm" />
              <Field label="URL de foto" value={form.photo_url} onChange={(v) => setForm((f) => ({ ...f, photo_url: v }))} placeholder="https://..." />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
              <Button onClick={save} disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Guardar"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Médico</TableHead>
              <TableHead>Especialidad</TableHead>
              <TableHead>Horario</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} className="text-center py-10"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></TableCell></TableRow>
            ) : rows.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center py-10 text-muted-foreground">Sin médicos registrados</TableCell></TableRow>
            ) : rows.map((d) => (
              <TableRow key={d.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    {d.photo_url ? (
                      <img src={d.photo_url} alt={d.name} className="h-10 w-10 rounded-full object-cover bg-muted" />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-muted grid place-items-center text-xs font-semibold">
                        {d.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                      </div>
                    )}
                    <span className="font-medium">{d.name}</span>
                  </div>
                </TableCell>
                <TableCell>{d.specialty}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{d.schedule ?? "—"}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={d.is_active ? "bg-green-100 text-green-800 border-green-300" : "bg-muted"}>
                    {d.is_active ? "Activo" : "Inactivo"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end items-center gap-3">
                    <Switch checked={d.is_active} onCheckedChange={() => toggleActive(d)} />
                    <Button size="sm" variant="outline" onClick={() => startEdit(d)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}
