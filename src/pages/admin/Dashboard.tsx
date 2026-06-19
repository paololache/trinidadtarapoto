import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { CalendarClock, CheckCircle2, ClockAlert, History, Loader2, Phone, RefreshCw, ShieldAlert } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface StatusHistoryEntry {
  id: string;
  old_status: string | null;
  new_status: string;
  changed_by_email: string | null;
  changed_at: string;
}

type Status = "pending" | "confirmed" | "cancelled";

interface AppointmentRequest {
  id: string;
  created_at: string;
  patient_name: string;
  patient_phone: string;
  patient_email: string | null;
  specialty: string;
  preferred_date: string;
  preferred_shift: string;
  notes: string | null;
  status: string;
}

const STATUS_META: Record<string, { label: string; className: string }> = {
  pending:   { label: "Pendiente",  className: "bg-yellow-100 text-yellow-800 border-yellow-300" },
  confirmed: { label: "Confirmado", className: "bg-green-100 text-green-800 border-green-300" },
  cancelled: { label: "Cancelado",  className: "bg-red-100 text-red-700 border-red-300" },
};

const SHIFT_LABEL: Record<string, string> = {
  morning: "Mañana 8am-1pm",
  afternoon: "Tarde 2pm-6pm",
};

export default function AdminDashboard() {
  const [rows, setRows] = useState<AppointmentRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [permError, setPermError] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [specialtyFilter, setSpecialtyFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("");
  const [historyFor, setHistoryFor] = useState<AppointmentRequest | null>(null);
  const [history, setHistory] = useState<StatusHistoryEntry[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const openHistory = async (row: AppointmentRequest) => {
    setHistoryFor(row);
    setHistory([]);
    setHistoryLoading(true);
    const { data, error } = await supabase
      .from("appointment_status_history")
      .select("id, old_status, new_status, changed_by_email, changed_at")
      .eq("appointment_id", row.id)
      .order("changed_at", { ascending: false });
    setHistoryLoading(false);
    if (error) {
      toast.error("No se pudo cargar el historial");
      return;
    }
    setHistory(data || []);
  };


  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("appointment_requests")
      .select("*")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) {
      setPermError(true);
      return;
    }
    setPermError(false);
    setRows(data || []);
  };

  useEffect(() => { load(); }, []);

  const changeStatus = async (id: string, status: Status) => {
    const { error } = await supabase.from("appointment_requests").update({ status }).eq("id", id);
    if (error) {
      toast.error("No se pudo actualizar el estado");
      return;
    }
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
    toast.success("Estado actualizado");
  };

  const specialties = useMemo(
    () => Array.from(new Set(rows.map((r) => r.specialty))).sort(),
    [rows]
  );

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (specialtyFilter !== "all" && r.specialty !== specialtyFilter) return false;
      if (dateFilter && r.preferred_date !== dateFilter) return false;
      return true;
    });
  }, [rows, statusFilter, specialtyFilter, dateFilter]);

  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);
    return {
      today: rows.filter((r) => r.created_at.slice(0, 10) === todayStr).length,
      pending: rows.filter((r) => r.status === "pending").length,
      confirmedWeek: rows.filter(
        (r) => r.status === "confirmed" && new Date(r.created_at) >= weekStart
      ).length,
    };
  }, [rows]);

  if (permError) {
    return (
      <Card className="p-8 max-w-xl mx-auto text-center space-y-3">
        <ShieldAlert className="h-10 w-10 text-destructive mx-auto" />
        <h2 className="text-xl font-bold">Acceso restringido</h2>
        <p className="text-muted-foreground text-sm">
          Tu usuario no tiene rol de administrador. Pide a un admin que ejecute en la base de datos:
        </p>
        <pre className="text-xs bg-muted p-3 rounded text-left overflow-auto">
{`INSERT INTO user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users WHERE email = 'TU_EMAIL';`}
        </pre>
        <Button onClick={load} variant="outline"><RefreshCw className="h-4 w-4 mr-2" /> Reintentar</Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Solicitudes de cita y estadísticas</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<CalendarClock className="h-5 w-5 text-primary" />} label="Solicitudes hoy" value={stats.today} />
        <StatCard icon={<ClockAlert className="h-5 w-5 text-yellow-600" />} label="Pendientes" value={stats.pending} />
        <StatCard icon={<CheckCircle2 className="h-5 w-5 text-green-600" />} label="Confirmadas esta semana" value={stats.confirmedWeek} />
      </div>

      <Card className="p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-end">
          <div className="flex-1 min-w-[160px]">
            <label className="text-xs font-medium text-muted-foreground">Estado</label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="pending">Pendiente</SelectItem>
                <SelectItem value="confirmed">Confirmado</SelectItem>
                <SelectItem value="cancelled">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className="text-xs font-medium text-muted-foreground">Especialidad</label>
            <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {specialties.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className="text-xs font-medium text-muted-foreground">Fecha preferida</label>
            <Input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
          </div>
          <Button variant="outline" onClick={() => { setStatusFilter("all"); setSpecialtyFilter("all"); setDateFilter(""); }}>
            Limpiar
          </Button>
          <Button variant="outline" onClick={load}><RefreshCw className="h-4 w-4 mr-1" /> Recargar</Button>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Solicitud</TableHead>
                <TableHead>Paciente</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead>Especialidad</TableHead>
                <TableHead>Fecha / Turno</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={7} className="text-center py-10"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></TableCell></TableRow>
              ) : filtered.length === 0 ? (
                <TableRow><TableCell colSpan={7} className="text-center py-10 text-muted-foreground">Sin solicitudes</TableCell></TableRow>
              ) : filtered.map((r) => {
                const meta = STATUS_META[r.status] ?? STATUS_META.pending;
                return (
                  <TableRow key={r.id}>
                    <TableCell className="text-xs whitespace-nowrap">{format(new Date(r.created_at), "dd MMM yyyy HH:mm", { locale: es })}</TableCell>
                    <TableCell className="font-medium">{r.patient_name}</TableCell>
                    <TableCell>
                      <a href={`tel:${r.patient_phone}`} className="text-primary hover:underline inline-flex items-center gap-1">
                        <Phone className="h-3 w-3" /> {r.patient_phone}
                      </a>
                    </TableCell>
                    <TableCell>{r.specialty}</TableCell>
                    <TableCell className="text-sm whitespace-nowrap">
                      {format(new Date(r.preferred_date + "T00:00:00"), "dd MMM yyyy", { locale: es })}
                      <div className="text-xs text-muted-foreground">{SHIFT_LABEL[r.preferred_shift] ?? r.preferred_shift}</div>
                    </TableCell>
                    <TableCell><Badge variant="outline" className={meta.className}>{meta.label}</Badge></TableCell>
                    <TableCell className="text-right space-x-1 whitespace-nowrap">
                      {r.status !== "confirmed" && (
                        <Button size="sm" variant="outline" className="border-green-300 text-green-700 hover:bg-green-50" onClick={() => changeStatus(r.id, "confirmed")}>Confirmar</Button>
                      )}
                      {r.status !== "pending" && (
                        <Button size="sm" variant="outline" className="border-yellow-300 text-yellow-700 hover:bg-yellow-50" onClick={() => changeStatus(r.id, "pending")}>Pendiente</Button>
                      )}
                      {r.status !== "cancelled" && (
                        <Button size="sm" variant="outline" className="border-red-300 text-red-700 hover:bg-red-50" onClick={() => changeStatus(r.id, "cancelled")}>Cancelar</Button>
                      )}
                      <Button size="sm" variant="ghost" onClick={() => openHistory(r)} title="Historial de cambios">
                        <History className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>

      <Dialog open={!!historyFor} onOpenChange={(o) => !o && setHistoryFor(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Historial de cambios</DialogTitle>
          </DialogHeader>
          {historyFor && (
            <div className="text-sm text-muted-foreground mb-2">
              <span className="font-medium text-foreground">{historyFor.patient_name}</span> · {historyFor.specialty}
            </div>
          )}
          {historyLoading ? (
            <div className="py-6 text-center"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></div>
          ) : history.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">Aún no hay cambios registrados.</p>
          ) : (
            <ul className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {history.map((h) => {
                const oldMeta = h.old_status ? STATUS_META[h.old_status] : null;
                const newMeta = STATUS_META[h.new_status] ?? STATUS_META.pending;
                return (
                  <li key={h.id} className="border rounded-lg p-3 space-y-1">
                    <div className="flex items-center gap-2 text-xs flex-wrap">
                      {oldMeta ? <Badge variant="outline" className={oldMeta.className}>{oldMeta.label}</Badge> : <Badge variant="outline">—</Badge>}
                      <span className="text-muted-foreground">→</span>
                      <Badge variant="outline" className={newMeta.className}>{newMeta.label}</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {format(new Date(h.changed_at), "dd MMM yyyy HH:mm", { locale: es })}
                      {h.changed_by_email ? <> · por <span className="font-medium text-foreground">{h.changed_by_email}</span></> : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <Card className="p-5 flex items-center gap-4">
      <div className="h-11 w-11 rounded-lg bg-muted grid place-items-center">{icon}</div>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </Card>
  );
}
