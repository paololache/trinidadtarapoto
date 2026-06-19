import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, CheckCircle2, AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
// FASE 2 — Descomentar cuando se estabilice Supabase
// import { supabase } from "@/integrations/supabase/client";
import { specialties as localSpecialties } from "@/data/specialties";

const schema = z.object({
  patient_name: z.string().trim().min(3, "Mínimo 3 caracteres").max(100),
  patient_phone: z
    .string()
    .trim()
    .min(7, "Teléfono inválido")
    .max(20, "Teléfono inválido")
    .regex(/^[+\d\s()-]+$/, "Solo números y símbolos permitidos"),
  patient_email: z
    .string()
    .trim()
    .max(255)
    .email("Correo inválido")
    .optional()
    .or(z.literal("")),
  specialty: z.string().min(1, "Selecciona una especialidad"),
  preferred_date: z.date({ required_error: "Selecciona una fecha" }),
  preferred_shift: z.enum(["mañana", "tarde"], {
    required_error: "Selecciona un turno",
  }),
  notes: z.string().trim().max(300, "Máximo 300 caracteres").optional(),
});

type FormValues = z.infer<typeof schema>;

const SHIFT_LABELS: Record<FormValues["preferred_shift"], string> = {
  mañana: "Mañana 8am-1pm",
  tarde: "Tarde 2pm-6pm",
};

export default function AppointmentForm() {
  // Build the unique, sorted list of specialties from the doctors data so the
  // dropdown always matches the specialists we actually offer in /especialidades.
  const fallbackSpecialties = Array.from(
    new Set(localSpecialties.map((s) => s.name))
  )
    .sort((a, b) => a.localeCompare(b, "es"))
    .map((name) => ({ id: name, name }));

  const [specialties, setSpecialties] = useState<{ id: string; name: string }[]>(
    fallbackSpecialties
  );
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      patient_name: "",
      patient_phone: "",
      patient_email: "",
      specialty: "",
      notes: "",
    },
  });

  // FASE 2 — Descomentar cuando se estabilice Supabase
  // useEffect(() => {
  //   supabase
  //     .from("specialties")
  //     .select("id, name")
  //     .eq("is_active", true)
  //     .order("name")
  //     .then(({ data }) => {
  //       if (data && data.length > 0) setSpecialties(data);
  //     });
  // }, []);

  // FASE 2 — Descomentar cuando se estabilice Supabase
  const onSubmit = async (_values: FormValues) => {
    // const { error } = await supabase.from("appointment_requests").insert({
    //   patient_name: _values.patient_name,
    //   patient_phone: _values.patient_phone,
    //   patient_email: _values.patient_email || null,
    //   specialty: _values.specialty,
    //   preferred_date: format(_values.preferred_date, "yyyy-MM-dd"),
    //   preferred_shift: _values.preferred_shift,
    //   notes: _values.notes || null,
    // });
    // if (error) {
    //   setStatus("error");
    //   setErrorMsg("No pudimos enviar tu solicitud. Verifica tu conexión e inténtalo nuevamente.");
    //   return;
    // }
    //
    // const webhookUrl = import.meta.env.VITE_WEBHOOK_URL;
    // if (webhookUrl) {
    //   try {
    //     await fetch(webhookUrl, {
    //       method: "POST",
    //       headers: { "Content-Type": "application/json" },
    //       body: JSON.stringify({
    //         patient_name: _values.patient_name,
    //         patient_phone: _values.patient_phone,
    //         specialty: _values.specialty,
    //         preferred_date: format(_values.preferred_date, "dd/MM/yyyy"),
    //         preferred_shift: SHIFT_LABELS[_values.preferred_shift],
    //         notes: _values.notes || "Sin notas adicionales",
    //         submitted_at: new Date().toISOString(),
    //       }),
    //     });
    //   } catch (webhookError) {
    //     // noop
    //   }
    // }
    //
    // setStatus("success");
    // form.reset();
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-primary/20 bg-secondary/40 p-8 text-center space-y-4">
        <CheckCircle2 className="h-14 w-14 text-primary mx-auto" />
        <h3 className="text-2xl font-bold text-foreground">¡Solicitud enviada!</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Tu solicitud fue enviada. Te contactaremos en menos de 2 horas para confirmar tu cita.
        </p>
        <Button onClick={() => setStatus("idle")} variant="outline" className="rounded-full">
          Enviar otra solicitud
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {status === "error" && (
          <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            <AlertTriangle className="h-5 w-5 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="font-medium">Ocurrió un error</p>
              <p className="text-destructive/80">{errorMsg}</p>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="patient_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre completo *</FormLabel>
                <FormControl>
                  <Input placeholder="Ej: Juan Pérez" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="patient_phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Teléfono de contacto *</FormLabel>
                <FormControl>
                  <Input placeholder="+51 999 999 999" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="patient_email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Correo electrónico</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="tucorreo@ejemplo.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="specialty"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Especialidad *</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una especialidad" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {specialties.map((s) => (
                      <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferred_date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Fecha preferida *</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          "pl-3 text-left font-normal justify-start",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? format(field.value, "PPP", { locale: es })
                          : "Selecciona una fecha"}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-60" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(d) => {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        return d < today || d.getDay() === 0;
                      }}
                      initialFocus
                      locale={es}
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferred_shift"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Turno preferido *</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    value={field.value}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
                  >
                    {(["mañana", "tarde"] as const).map((v) => (
                      <label
                        key={v}
                        className={cn(
                          "flex items-center gap-3 rounded-lg border px-4 py-3 cursor-pointer transition-smooth",
                          field.value === v
                            ? "border-primary bg-secondary/60"
                            : "border-border hover:border-primary/40"
                        )}
                      >
                        <RadioGroupItem value={v} />
                        <span className="text-sm font-medium">{SHIFT_LABELS[v]}</span>
                      </label>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notas adicionales</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Cuéntanos brevemente el motivo de tu consulta (opcional)"
                  maxLength={300}
                  rows={4}
                  {...field}
                />
              </FormControl>
              <div className="flex justify-between text-xs text-muted-foreground">
                <FormMessage />
                <span>{(field.value?.length ?? 0)}/300</span>
              </div>
            </FormItem>
          )}
        />

        <div className="space-y-3">
          <Button
            type="button"
            size="lg"
            disabled
            aria-disabled="true"
            className="w-full md:w-auto bg-gradient-hero opacity-60 cursor-not-allowed rounded-full shadow-glow"
          >
            Próximamente disponible
          </Button>
          <p className="text-sm text-muted-foreground">
            Para agendar tu cita escríbenos por{" "}
            <a
              href="https://wa.me/51XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>
      </form>
    </Form>
  );
}
